"use client";

import { useEffect, useRef, useState } from "react";
import Cover from "@/components/Cover";
import ProjectMenu from "@/components/ProjectMenu";
import { projects } from "@/data/projects";

const FADE = 450; // ms — duração de cada fase (sai / entra)
const DELAY = 380; // ms — o conteúdo que entra espera o que sai limpar (sem ghosting)
const EASE = "ease";
const CYCLE = FADE + DELAY; // duração total da troca

// Duas telas, sem rolagem: 0 = capa, 1 = cardápio com todos os projetos.
const COUNT = 2;
const BG = "#17100C";
const FG = "#F6F1E8";
const LABELS = ["Início", "Projetos"];

export default function ProjectStage() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const lockRef = useRef(false);

  // Troca de tela, com trava pra ignorar a inércia do trackpad.
  // Devolve true se de fato trocou.
  const goTo = (index: number) => {
    if (lockRef.current) return false;
    const next = Math.min(Math.max(index, 0), COUNT - 1);
    if (next === activeRef.current) return false;
    activeRef.current = next;
    lockRef.current = true;
    setActive(next);
    window.setTimeout(() => {
      lockRef.current = false;
    }, CYCLE + 120);
    return true;
  };

  useEffect(() => {
    const step = (dir: 1 | -1) => goTo(activeRef.current + dir);

    const onWheel = (e: WheelEvent) => {
      // Gesto horizontal (trackpad) é da faixa de projetos, não troca de tela.
      if (Math.abs(e.deltaY) < 8 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      step(e.deltaY > 0 ? 1 : -1);
    };

    const onKey = (e: KeyboardEvent) => {
      const down = ["ArrowDown", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      // Espaço em botão/link continua sendo clique.
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === " " && (tag === "A" || tag === "BUTTON")) return;
      if (step(down ? 1 : -1)) e.preventDefault();
    };

    let touchStartX = 0;
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = touchStartY - e.changedTouches[0].clientY;
      const dx = touchStartX - e.changedTouches[0].clientX;
      // Só troca de tela em gesto mais vertical que horizontal.
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) step(dy > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  // Voltando de um case (/#projetos ou /#slug), abre direto no cardápio.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash !== "projetos" && !projects.some((p) => p.slug === hash)) return;
    const id = window.requestAnimationFrame(() => {
      activeRef.current = 1;
      setActive(1);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Trava o scroll da página (some a barra de scroll).
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ backgroundColor: BG, color: FG }}
    >
      {Array.from({ length: COUNT }, (_, i) => {
        const isActive = i === active;
        return (
          <div
            key={i}
            className="absolute inset-0 flex items-center"
            style={{
              opacity: isActive ? 1 : 0,
              transition: `opacity ${FADE}ms ${EASE}`,
              transitionDelay: isActive ? `${DELAY}ms` : "0ms",
              pointerEvents: isActive ? "auto" : "none",
            }}
            aria-hidden={!isActive}
            inert={!isActive}
          >
            {i === 0 ? (
              <Cover projects={projects} onOpen={() => goTo(1)} />
            ) : (
              <ProjectMenu />
            )}
          </div>
        );
      })}

      {/* Bolinhas de navegação (capa + cardápio) */}
      <nav className="fixed right-6 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-3">
        {Array.from({ length: COUNT }, (_, i) => {
          const isActive = i === active;
          return (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ir para ${LABELS[i]}`}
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
