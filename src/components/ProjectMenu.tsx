"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { projects, type Project } from "@/data/projects";

// Mesma paleta e tipografia do resto do site (Espresso · Oat Milk · Clementine).
const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const INK = "#17100C";
const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";

/** Uma tela dentro da capa: celular ou janela de navegador, posicionada em % da capa. */
type Shot = {
  src: string;
  kind: "phone" | "browser";
  x: number; // % da largura da capa
  y: number; // % da altura da capa (pode passar de 100 para a tela "sair" cortada)
  w: number; // % da largura da capa
  rot?: number;
};

type CoverSpec = { bg: string; shots: Shot[] };

/** Capas montadas com as telas reais de cada projeto, sobre um fundo de cor. */
const COVERS: Record<string, CoverSpec> = {
  "banco-white-label": {
    bg: "#5E141B",
    shots: [
      { src: "/projects/banco-white-label/01-home.png", kind: "phone", x: 5, y: 16, w: 29, rot: -4 },
      { src: "/projects/banco-white-label/08-minimal-home.png", kind: "phone", x: 35.5, y: 6, w: 29 },
      { src: "/projects/banco-white-label/06-comprovante.png", kind: "phone", x: 66, y: 18, w: 29, rot: 4 },
    ],
  },
  "inspecao-trem": {
    bg: "#1E3F8F",
    shots: [
      { src: "/projects/inspecao-trem/03-mapa-pausar-inspecao.png", kind: "phone", x: 12, y: 12, w: 36, rot: -3 },
      { src: "/projects/inspecao-trem/02-mapa-campo.png", kind: "phone", x: 50, y: 24, w: 36, rot: 3 },
    ],
  },
  "antecipacao-recebiveis": {
    bg: "#BFE6DE",
    shots: [
      { src: "/projects/lince/02-dashboard.png", kind: "browser", x: 9, y: 13, w: 118 },
    ],
  },
  "marketplace-veiculos-pesados": {
    bg: "#F5851F",
    shots: [
      { src: "/projects/truckhaven/01-home.png", kind: "browser", x: 6, y: 10, w: 74 },
      { src: "/projects/truckhaven/02-comprar.png", kind: "browser", x: 30, y: 46, w: 66 },
    ],
  },
  "plataforma-nutricao": {
    bg: "#E9C58F",
    shots: [
      { src: "/projects/mealstudio-new/03-backoffice-receitas.png", kind: "browser", x: 6, y: 12, w: 76 },
      { src: "/projects/mealstudio-new/01-mobile-cardapio-aluno.png", kind: "phone", x: 62, y: 30, w: 26, rot: 3 },
    ],
  },
};

function Frame({ shot }: { shot: Shot }) {
  const common: React.CSSProperties = {
    left: `${shot.x}%`,
    top: `${shot.y}%`,
    width: `${shot.w}%`,
    transform: shot.rot ? `rotate(${shot.rot}deg)` : undefined,
    boxShadow: "0 24px 50px -18px rgba(0,0,0,0.55)",
  };
  if (shot.kind === "phone") {
    return (
      <div
        className="absolute aspect-[438/950] overflow-hidden rounded-[11%/5%] border-[5px] border-[#0b0b0c] bg-[#0b0b0c]"
        style={common}
      >
        <SmartImage src={shot.src} alt="" fill sizes="220px" loading="eager" className="object-cover object-top" draggable={false} />
      </div>
    );
  }
  return (
    <div className="absolute overflow-hidden rounded-lg bg-white" style={common}>
      <div className="flex h-3.5 items-center gap-1 bg-[#e9e7e2] px-2">
        <span className="size-1.5 rounded-full bg-[#c9c6bf]" />
        <span className="size-1.5 rounded-full bg-[#c9c6bf]" />
        <span className="size-1.5 rounded-full bg-[#c9c6bf]" />
      </div>
      <SmartImage
        src={shot.src}
        alt=""
        width={1440}
        height={1024}
        sizes="(min-width: 768px) 640px, 90vw"
        loading="eager"
        className="block aspect-[1440/1024] h-auto w-full object-cover object-top"
        draggable={false}
      />
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="border px-2 py-1 text-[10px] uppercase leading-none tracking-[0.16em]"
      style={{ borderColor: `${CREAM}40`, fontFamily: MONO }}
    >
      {children}
    </span>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const cover = COVERS[project.slug];
  return (
    <li className="h-full w-[min(82vw,520px)] shrink-0 snap-start">
      <Link
        href={project.caseStudy ? `/cases/${project.slug}` : `/#${project.slug}`}
        className="group flex h-full flex-col gap-4 outline-offset-4"
        transitionTypes={["sobe"]}
        draggable={false}
      >
        {/* Capa montada */}
        <div
          className="relative min-h-0 flex-1 overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-translate-y-1"
          style={{ backgroundColor: cover?.bg ?? "#2a211b" }}
        >
          {cover?.shots.map((s) => <Frame key={s.src} shot={s} />)}
          <span
            className="absolute left-4 top-4 border px-2 py-1 text-[10px] leading-none tracking-[0.16em]"
            style={{
              backgroundColor: INK,
              borderColor: `${CREAM}33`,
              color: CREAM,
              fontFamily: MONO,
            }}
          >
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Texto */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-2.5">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            <h3 className="text-3xl leading-[1.05] md:text-4xl" style={{ fontFamily: HEAD }}>
              {project.title}
            </h3>
            <p className="max-w-[40ch] text-sm leading-snug opacity-70">{project.subtitle}</p>
          </div>
          <span
            aria-hidden
            className="mb-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-lg transition-transform duration-300 group-hover:translate-x-1"
            style={{ backgroundColor: CLEMENTINE, color: INK }}
          >
            →
          </span>
        </div>
      </Link>
    </li>
  );
}

/** Vitrine de projetos: faixa horizontal de capas grandes, uma tela só, sem rolagem vertical.
 *  Arrasta com o mouse, desliza com o dedo, ou usa as setas. A roda do mouse é tratada
 *  pelo ProjectStage, que recebe a faixa por `onStrip`. */
export default function ProjectMenu({
  onStrip,
  onGraphic,
}: {
  onStrip: (el: HTMLUListElement | null) => void;
  onGraphic: () => void;
}) {
  const scroller = useRef<HTMLUListElement | null>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  const pad = "max(1.5rem, calc((100vw - 72rem) / 2 + 3rem))"; // alinha com o resto do site

  const scrollByCard = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.getBoundingClientRect().width ?? 520) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Setas ← → do teclado passam de projeto em projeto (só com o cardápio visível).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const el = scroller.current;
      if (!el || el.closest("[inert]")) return;
      e.preventDefault();
      scrollByCard(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex h-full w-full flex-col gap-6 pb-10 pt-10">
      {/* Cabeçalho */}
      <header
        className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"
        style={{ paddingLeft: pad, paddingRight: `max(3.5rem, ${pad})` }}
      >
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-4xl leading-none md:text-6xl" style={{ fontFamily: HEAD }}>
            Projetos
          </h2>
          <Chip>{projects.length} cases</Chip>
          <button
            type="button"
            onClick={onGraphic}
            className="ml-2 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            Design gráfico ↓
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="hidden text-[10px] uppercase tracking-[0.2em] opacity-60 sm:inline"
            style={{ fontFamily: MONO }}
          >
            [ arraste para explorar ]
          </span>
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => scrollByCard(dir)}
              aria-label={dir === 1 ? "Próximo projeto" : "Projeto anterior"}
              className="inline-flex size-11 items-center justify-center rounded-full border text-lg transition-colors hover:bg-white/10"
              style={{ borderColor: `${CREAM}40` }}
            >
              {dir === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </header>

      {/* Faixa de capas */}
      <ul
        ref={(el) => {
          scroller.current = el;
          onStrip(el);
        }}
        className="flex min-h-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden md:cursor-grab md:snap-none md:active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        style={{ paddingLeft: pad, paddingRight: pad, scrollPaddingLeft: pad, scrollbarWidth: "none" }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !scroller.current) return;
          drag.current = {
            down: true,
            startX: e.clientX,
            startLeft: scroller.current.scrollLeft,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down || !scroller.current) return;
          const dx = e.clientX - d.startX;
          if (Math.abs(dx) > 5) d.moved = true;
          scroller.current.scrollLeft = d.startLeft - dx;
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
        onClickCapture={(e) => {
          // Soltar depois de arrastar não pode abrir o case.
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {projects.map((p, i) => (
          <Card key={p.slug} project={p} index={i} />
        ))}
      </ul>
    </div>
  );
}
