import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import Gallery from "@/components/Gallery";
import PageTransition from "@/components/PageTransition";
import { graphicWorks, workId, type GraphicWork } from "@/data/graphic";
import { profile } from "@/data/profile";

const BG = "#17100C";
const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";

export const metadata: Metadata = {
  title: `Design gráfico · ${profile.name}`,
  description: "Projetos de design gráfico: sinalização, marca, anúncios, folder, fotografia e 3D.",
  alternates: { canonical: "/design-grafico" },
};

/** Texto à esquerda, peças à direita. As imagens aparecem inteiras, sem corte, e ampliam no clique. */
function Work({ work }: { work: GraphicWork }) {
  const single = work.pieces.length === 1;
  const tall = single && work.pieces[0].h > work.pieces[0].w;
  return (
    <section
      id={workId(work)}
      className="grid grid-cols-1 gap-8 border-t py-16 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-16"
      style={{ borderColor: `${CREAM}1F` }}
    >
      <div className="flex flex-col gap-4 md:sticky md:top-12 md:self-start">
        <p className="text-[11px] uppercase tracking-[0.18em] opacity-60" style={{ fontFamily: MONO }}>
          {work.meta}
        </p>
        <h2 className="text-3xl leading-tight md:text-4xl" style={{ fontFamily: HEAD }}>
          {work.title}
        </h2>
        {work.text && (
          <p className="leading-[1.75]" style={{ color: `${CREAM}CC` }}>
            {work.text}
          </p>
        )}
      </div>
      <Gallery
        pieces={work.pieces}
        screens={work.screens}
        className={
          work.screens
            ? "grid grid-cols-2 items-start gap-4 sm:grid-cols-4"
            : `grid items-start gap-4 ${single ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} ${tall ? "max-w-sm" : ""}`
        }
      />
    </section>
  );
}

export default function GraphicDesignPage() {
  return (
    <PageTransition>
    <div className="min-h-screen" style={{ backgroundColor: BG, color: CREAM }}>
      <header className="border-b" style={{ borderColor: `${CREAM}1F` }}>
        <div className="mx-auto flex max-w-[88rem] items-center justify-between px-6 py-4 md:px-10 lg:px-16">
          <Link href="/" transitionTypes={["desce"]} className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 hover:opacity-100">
            ← Início
          </Link>
          <Link href="/#projetos" transitionTypes={["desce"]} className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 hover:opacity-100">
            Ver cases →
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[88rem] px-6 md:px-10 lg:px-16">
        <div className="py-16 md:py-20">
          <h1 className="text-5xl leading-none md:text-6xl" style={{ fontFamily: HEAD }}>
            Design <span className="italic" style={{ color: CLEMENTINE }}>gráfico</span>
          </h1>
        </div>
        {graphicWorks.map((w) => (
          <Work key={w.title} work={w} />
        ))}
        <CallToAction />
      </main>
    </div>
    </PageTransition>
  );
}
