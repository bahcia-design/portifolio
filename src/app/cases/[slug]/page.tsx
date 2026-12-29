import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/components/CallToAction";
import PageTransition from "@/components/PageTransition";
import SmartImage from "@/components/SmartImage";
import type { Chapter, Shot } from "@/data/cases";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

// Mesma paleta e tipografia da vitrine (Espresso · Oat Milk · Clementine).
const BG = "#17100C";
const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";

// Só estes slugs existem; qualquer outro vira 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} · ${profile.name}`,
    description: project.subtitle,
    alternates: { canonical: `/cases/${slug}` },
  };
}

/** Parágrafo corrido. Trechos "[A PREENCHER: ...]" viram campos tracejados no meio do texto,
 *  para ninguém publicar sem querer o que ainda não foi confirmado. */
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/(\[A PREENCHER:[^\]]*\])/g).filter((p) => p.trim() !== "");
  return (
    <p>
      {parts.map((part, i) =>
        part.startsWith("[A PREENCHER") ? (
          <span
            key={i}
            className="my-1 mr-1 inline-block rounded-md border border-dashed px-3 py-2 text-sm leading-snug"
            style={{ borderColor: `${CLEMENTINE}99`, color: CLEMENTINE }}
          >
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{part} </span>
        ),
      )}
    </p>
  );
}

/** Uma tela com legenda: celular ou janela de navegador. */
function ShotFigure({ shot, title }: { shot: Shot; title: string }) {
  const desktop = shot.frame === "desktop" || shot.frame === "wide";
  return (
    <figure>
      <SmartImage
        src={shot.src}
        alt={`${title}: ${shot.caption}`}
        width={shot.frame === "wide" ? 1600 : desktop ? 1440 : 438}
        height={shot.frame === "wide" ? 1000 : desktop ? 1024 : 950}
        sizes={desktop ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 280px, 50vw"}
        className={
          shot.frame === "wide"
            ? "block aspect-[16/10] h-auto w-full rounded-xl object-cover object-top shadow-2xl ring-1 ring-white/10"
            : desktop
            ? "block aspect-[1440/1024] h-auto w-full rounded-xl object-cover object-top shadow-2xl ring-1 ring-white/10"
            : "block aspect-[438/950] h-auto w-full rounded-[1.75rem] object-cover object-top shadow-2xl ring-1 ring-white/10"
        }
        draggable={false}
      />
      <figcaption
        className="mt-3 text-[11px] uppercase tracking-[0.18em] opacity-60"
        style={{ fontFamily: MONO }}
      >
        {shot.caption}
      </figcaption>
    </figure>
  );
}

/** Coluna de telas: janelas web empilhadas; celulares lado a lado (4 viram 2 x 2). */
function Shots({ shots, title }: { shots: Shot[]; title: string }) {
  const phones = shots.filter((s) => s.frame !== "desktop" && s.frame !== "wide");
  const webs = shots.filter((s) => s.frame === "desktop" || s.frame === "wide");
  const cols = phones.length >= 4 ? 2 : phones.length;
  return (
    <div className="flex flex-col gap-8">
      {webs.map((s) => (
        <ShotFigure key={s.src} shot={s} title={title} />
      ))}
      {phones.length > 0 && (
        <div
          className="mx-auto grid w-full gap-5"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            maxWidth: cols === 1 ? 280 : cols === 2 ? 480 : undefined,
          }}
        >
          {phones.map((s) => (
            <ShotFigure key={s.src} shot={s} title={title} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Capítulo em duas colunas: texto corrido de um lado, telas do outro (lados alternados). */
function ChapterBlock({ chapter, index, title }: { chapter: Chapter; index: number; title: string }) {
  const shots = chapter.shots ?? [];
  const flip = index % 2 === 1;
  return (
    <section
      className="grid grid-cols-1 items-start gap-10 border-t py-16 md:grid-cols-2 md:gap-16 md:py-24"
      style={{ borderColor: `${CREAM}1F` }}
    >
      <div className={`flex flex-col gap-6 md:sticky md:top-28 ${flip && shots.length ? "md:order-2" : ""}`}>
        <p className="text-xs uppercase tracking-[0.22em]" style={{ color: CLEMENTINE, fontFamily: MONO }}>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="text-4xl leading-tight md:text-5xl" style={{ fontFamily: HEAD }}>
          {chapter.title}
        </h2>
        <div className="flex flex-col gap-5 text-lg leading-relaxed" style={{ color: `${CREAM}CC` }}>
          {chapter.paragraphs.map((p, i) => (
            <Paragraph key={i} text={p} />
          ))}
        </div>
      </div>
      {shots.length > 0 && (
        <div className={flip ? "md:order-1" : ""}>
          <Shots shots={shots} title={title} />
        </div>
      )}
    </section>
  );
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = project?.caseStudy;
  if (!project || !study) notFound();

  const { title, subtitle, sector, tags } = project;

  return (
    <PageTransition>
    <div className="min-h-screen" style={{ backgroundColor: BG, color: CREAM }}>
      {/* Topo */}
      <header
        className="sticky top-0 z-10 border-b backdrop-blur"
        style={{ backgroundColor: `${BG}E6`, borderColor: `${CREAM}1F` }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
          <Link
            href="/#projetos"
            transitionTypes={["desce"]}
            className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 transition-opacity hover:opacity-100"
          >
            ← Todos os projetos
          </Link>
          <p className="text-xs uppercase tracking-[0.18em] opacity-60" style={{ fontFamily: MONO }}>
            {profile.name}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Abertura */}
        <div className="flex flex-col gap-6 pb-16 pt-16 md:pt-24">
          <p className="text-xs uppercase tracking-[0.22em] opacity-60" style={{ fontFamily: MONO }}>
            {[sector, ...tags].filter(Boolean).join(" · ")}
          </p>
          <h1 className="text-6xl leading-[0.95] tracking-tight md:text-8xl" style={{ fontFamily: HEAD }}>
            {title}
          </h1>
          <p className="max-w-xl text-xl leading-snug opacity-80">{subtitle}</p>
        </div>

        {/* Capítulos */}
        <div className="pb-8">
          {study.chapters.map((c, i) => (
            <ChapterBlock key={c.title} chapter={c} index={i} title={title} />
          ))}
        </div>
      </main>

      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <CallToAction />
      </div>

      <footer className="border-t" style={{ borderColor: `${CREAM}1F` }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 md:px-12">
          <Link
            href="/#projetos"
            transitionTypes={["desce"]}
            className="inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider"
            style={{ color: CLEMENTINE }}
          >
            ← Voltar aos projetos
          </Link>
          <ul className="flex flex-wrap items-center gap-1">
            <li>
              <Link
                href="/sobre"
                transitionTypes={["sobe"]}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
              >
                Sobre
              </Link>
            </li>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
    </PageTransition>
  );
}
