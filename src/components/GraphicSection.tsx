import { graphicWorks, workId } from "@/data/graphic";

const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";
const CLEMENTINE = "#E2572B";

/** Segunda tela do painel: os projetos de design gráfico, logo abaixo dos cases. */
export default function GraphicSection() {
  return (
    <section
      aria-labelledby="titulo-design"
      className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center gap-8 px-6 py-16 md:px-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="titulo-design" className="text-4xl leading-none md:text-6xl" style={{ fontFamily: HEAD }}>
          Design <span className="italic" style={{ color: CLEMENTINE }}>gráfico</span>
        </h2>
        <a
          href="/design-grafico"
          className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 opacity-80 hover:opacity-100"
        >
          Ver tudo →
        </a>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-5">
        {graphicWorks.map((w) => {
          const cover = w.pieces[w.cover ?? 0];
          return (
            <li key={w.title}>
              <a href={`/design-grafico#${workId(w)}`} className="group flex flex-col gap-2">
                <span className="block aspect-[4/3] overflow-hidden rounded-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover.src}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="text-xl leading-tight" style={{ fontFamily: HEAD }}>
                  {w.title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] opacity-60" style={{ fontFamily: MONO }}>
                  {w.meta.split(" · ")[0]}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
