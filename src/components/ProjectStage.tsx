"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Cover from "@/components/Cover";
import GraphicSection from "@/components/GraphicSection";
import ProjectMenu from "@/components/ProjectMenu";
import { projects } from "@/data/projects";

const BG = "#17100C";
const FG = "#F6F1E8";

const IDLE_MS = 90; // sem roda por este tempo = gesto terminou
const GESTURE_GAP_MS = 350; // pausa que separa um gesto novo da inércia do anterior
const WHEEL_TRAVEL = 0.35; // quanto de tela de roda abre a cortina inteira (menor = abre com menos rolagem)
const COMMIT_AT = 0.08; // andou 8% no sentido do gesto: completa sozinha
const FOLLOW = 0.16; // suavização: fração do caminho que a cortina anda por quadro (maior = mais "presa")

/** Home em "cortina": o painel de projetos sobe por cima da capa, colado na roda ou no dedo.
 *  progresso 0 = só a capa; 1 = painel aberto. Ao soltar, assenta no lado mais perto
 *  (com tendência para o lado em que a pessoa estava indo). */
export default function ProjectStage() {
  const coverRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLUListElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null); // painel: cases em cima, design gráfico embaixo

  const progress = useRef(0);
  const lastDir = useRef<1 | -1>(1);
  const anim = useRef<number | null>(null);
  const idle = useRef<number | null>(null);
  const lastStripMove = useRef(0);
  const lastWheel = useRef(0);
  const [open, setOpen] = useState(false); // painel aberto (para foco, leitores de tela e bolinhas)
  const [below, setBelow] = useState(false); // rolou até o design gráfico
  const setStrip = useCallback((el: HTMLUListElement | null) => {
    stripRef.current = el;
  }, []);

  // Desenha o estado atual direto no DOM (sem re-render a cada frame).
  const paint = useCallback(() => {
    const p = progress.current;
    const cover = coverRef.current;
    const panel = panelRef.current;
    if (cover) {
      cover.style.transform = `scale(${1 - 0.07 * p}) translateY(${-3 * p}vh)`;
      cover.style.filter = `brightness(${1 - 0.6 * p})`;
    }
    if (panel) {
      panel.style.transform = `translateY(${(1 - p) * 100}%)`;
      const r = 28 * (1 - p);
      panel.style.borderTopLeftRadius = `${r}px`;
      panel.style.borderTopRightRadius = `${r}px`;
    }
    setOpen((was) => (p > 0.5) !== was ? p > 0.5 : was);
  }, []);

  // A cortina sempre persegue um alvo (`goal`) com suavização exponencial:
  // a roda e o dedo mexem o alvo, e o desenho chega lá macio, sem degraus.
  const goal = useRef(0);
  const run = useCallback(() => {
    if (anim.current) return;
    const tick = () => {
      const diff = goal.current - progress.current;
      if (Math.abs(diff) < 0.001) {
        progress.current = goal.current;
        paint();
        anim.current = null;
        return;
      }
      progress.current += diff * FOLLOW;
      paint();
      anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
  }, [paint]);

  const stop = () => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
  };

  /** Rola o painel até os cases (false) ou o design gráfico (true). */
  const showGraphic = useCallback((show: boolean) => {
    const sheet = sheetRef.current;
    sheet?.scrollTo({ top: show ? sheet.clientHeight : 0, behavior: "smooth" });
  }, []);

  const animateTo = useCallback(
    (target: 0 | 1) => {
      if (target === 0) sheetRef.current?.scrollTo({ top: 0 });
      goal.current = target;
      run();
    },
    [run],
  );

  /** Move o alvo da cortina por uma fração da tela. */
  const nudge = useCallback(
    (fraction: number) => {
      if (fraction !== 0) lastDir.current = fraction > 0 ? 1 : -1;
      goal.current = Math.min(1, Math.max(0, goal.current + fraction));
      run();
    },
    [run],
  );

  const settle = useCallback(() => {
    const g = goal.current;
    if (g === 0 || g === 1) return;
    // Um empurrãozinho no sentido do gesto já basta para completar.
    const target = lastDir.current === 1 ? (g > COMMIT_AT ? 1 : 0) : g < 1 - COMMIT_AT ? 0 : 1;
    animateTo(target);
  }, [animateTo]);

  useEffect(() => {
    const scheduleSettle = () => {
      if (idle.current) window.clearTimeout(idle.current);
      idle.current = window.setTimeout(settle, IDLE_MS);
    };

    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const newGesture = now - lastWheel.current > GESTURE_GAP_MS;
      lastWheel.current = now;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();

      const strip = stripRef.current;

      // Painel aberto: a roda anda a faixa e, no fim dela, desce para o design gráfico.
      // No início de tudo, um gesto NOVO para cima desce a cortina.
      const sheet = sheetRef.current;
      if (goal.current === 1 && progress.current > 0.97 && strip && sheet) {
        const atStart = strip.scrollLeft <= 0;
        const atEnd = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 1;
        if (sheet.scrollTop > 0 || (delta > 0 && atEnd)) {
          sheet.scrollTop += delta;
          lastStripMove.current = now;
          return;
        }
        if (delta > 0 || !atStart) {
          strip.scrollLeft += delta;
          lastStripMove.current = now;
          return;
        }
        if (!newGesture && now - lastStripMove.current < GESTURE_GAP_MS) return;
      }

      // Só o eixo vertical mexe a cortina.
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      nudge(e.deltaY / (window.innerHeight * WHEEL_TRAVEL));
      scheduleSettle();
    };

    const onKey = (e: KeyboardEvent) => {
      const down = ["ArrowDown", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === " " && (tag === "A" || tag === "BUTTON")) return; // espaço em botão = clique
      e.preventDefault();
      const sheet = sheetRef.current;
      if (sheet && goal.current === 1 && (down || sheet.scrollTop > 0)) {
        showGraphic(down);
        return;
      }
      lastDir.current = down ? 1 : -1;
      animateTo(down ? 1 : 0);
    };

    // Toque: arrastar na vertical puxa a cortina junto com o dedo.
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let axis: "x" | "y" | "sheet" | null = null;
    const onTouchStart = (e: TouchEvent) => {
      goal.current = progress.current; // "pega" a cortina onde ela está
      startX = e.touches[0].clientX;
      startY = lastY = e.touches[0].clientY;
      axis = null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      if (!axis) {
        if (Math.abs(x - startX) < 6 && Math.abs(y - startY) < 6) return;
        axis = Math.abs(y - startY) > Math.abs(x - startX) ? "y" : "x";
        // Com o painel aberto, arrastar para cima (ou já lá embaixo) é a rolagem normal do painel.
        const sheet = sheetRef.current;
        if (axis === "y" && sheet && progress.current > 0.97 && (y < startY || sheet.scrollTop > 0)) axis = "sheet";
      }
      if (axis !== "y") return; // horizontal e rolagem do painel são nativas
      e.preventDefault();
      nudge((lastY - y) / window.innerHeight);
      lastY = y;
    };
    const onTouchEnd = () => {
      if (axis === "y") settle();
      axis = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      if (idle.current) window.clearTimeout(idle.current);
      stop();
    };
  }, [animateTo, nudge, settle, showGraphic]);

  // Voltando de um case (/#projetos ou /#slug), abre direto com o painel aberto.
  // Antes do primeiro quadro, para a capa não piscar.
  useLayoutEffect(() => {
    const hash = window.location.hash.slice(1);
    const openPanel = hash === "projetos" || hash === "design" || projects.some((p) => p.slug === hash);
    progress.current = goal.current = openPanel ? 1 : 0;
    paint();
    delete document.documentElement.dataset.painel; // o script do layout já pode soltar
    const sheet = sheetRef.current;
    if (hash === "design" && sheet) sheet.scrollTop = sheet.clientHeight;
  }, [paint]);

  // Trava o scroll da página (some a barra de scroll).
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: "#0b0806", color: FG }}>
      {/* Capa: fica parada atrás, encolhendo e escurecendo enquanto a cortina sobe */}
      <div
        ref={coverRef}
        className="absolute inset-0 flex origin-top items-center will-change-transform"
        style={{ backgroundColor: BG }}
        aria-hidden={open}
        inert={open}
      >
        <Cover projects={projects} onOpen={() => animateTo(1)} />
      </div>

      {/* Cortina: painel de projetos */}
      <div
        ref={panelRef}
        data-cortina
        className="absolute inset-0 overflow-hidden border-t will-change-transform"
        style={{
          backgroundColor: BG,
          borderColor: `${FG}1F`,
          transform: "translateY(100%)",
          boxShadow: "0 -30px 80px rgba(0,0,0,0.55)",
        }}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          ref={sheetRef}
          className="h-full w-full overflow-y-auto [scrollbar-width:none]"
          onScroll={(e) => setBelow(e.currentTarget.scrollTop > e.currentTarget.clientHeight / 2)}
        >
          <div data-cases className="flex h-full items-center">
            <ProjectMenu onStrip={setStrip} onGraphic={() => showGraphic(true)} />
          </div>
          <GraphicSection />
        </div>
      </div>

      {/* Bolinhas: capa / projetos / design gráfico */}
      <nav className="fixed right-6 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-3">
        {(["Início", "Projetos", "Design gráfico"] as const).map((label, i) => {
          const isActive = i === (!open ? 0 : below ? 2 : 1);
          return (
            <button
              key={label}
              onClick={() => {
                animateTo(i === 0 ? 0 : 1);
                if (i > 0) showGraphic(i === 2);
              }}
              aria-label={`Ir para ${label}`}
              aria-current={isActive}
              className="rounded-full transition-all duration-300"
              style={{
                width: 8,
                height: isActive ? 24 : 8,
                backgroundColor: isActive ? FG : `${FG}59`,
              }}
            />
          );
        })}
      </nav>
    </div>
  );
}
