"use client";

import type { Project } from "@/data/projects";

const CREAM = "#F6F1E8";

// Cor de cada card (a "cor do projeto"), sobre a qual o device aparece.
const CARD_COLOR: Record<string, string> = {
  "banco-white-label": "#0A2A28",
  "inspecao-trem": "#0D2340",
  "antecipacao-recebiveis": "#1E293B",
  "marketplace-veiculos-pesados": "#0F2A43",
  "plataforma-nutricao": "#33261E",
};

function thumbOf(p: Project): string | undefined {
  return (
    p.carousel?.images?.[0] ?? p.desktop?.src ?? p.responsive?.web ?? p.media?.src
  );
}

/** Seção "Projetos": todos os cases visíveis como cards coloridos com um
 *  device/print por cima. Clicar abre o case imersivo. */
export default function ProjectGrid({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (sectionIndex: number) => void;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-24 md:px-12">
      <p
        className="mb-8 font-[family-name:var(--font-roboto-mono)] text-xs uppercase tracking-[0.28em]"
        style={{ color: `${CREAM}66` }}
      >
        Projetos
      </p>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {projects.map((p, j) => {
          const thumb = thumbOf(p);
          return (
            <button
              key={p.slug}
              onClick={() => onOpen(j + 2)}
              className="group flex flex-col overflow-hidden rounded-2xl text-left shadow-xl ring-1 ring-white/5 transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: CARD_COLOR[p.slug] ?? "#1b1b1b" }}
            >
              <div className="aspect-[4/3] w-full overflow-hidden p-4 pb-0">
                <div className="h-full w-full overflow-hidden rounded-t-lg">
                  {thumb && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumb}
                      alt={p.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      draggable={false}
                    />
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <span className="flex items-center gap-2">
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: p.accent }}
                  />
                  <span
                    className="font-[family-name:var(--font-instrument)] text-base leading-tight"
                    style={{ color: CREAM }}
                  >
                    {p.title}
                  </span>
                </span>
                <span
                  className="line-clamp-2 text-xs leading-snug"
                  style={{ color: `${CREAM}99` }}
                >
                  {p.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
