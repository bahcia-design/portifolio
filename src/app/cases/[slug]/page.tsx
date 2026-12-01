import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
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
  };
}

/** Campo ainda não confirmado: aparece tracejado para ninguém publicar sem querer. */
const isSlot = (text: string) => text.startsWith("[A PREENCHER");

function Text({ children }: { children: string }) {
  if (isSlot(children)) {
    return (
      <span
        className="inline-block rounded-md border border-dashed px-3 py-2 text-sm leading-snug"
        style={{ borderColor: `${CLEMENTINE}99`, color: CLEMENTINE }}
      >
        {children.replace(/^\[|\]$/g, "")}
      </span>
    );
  }
  return <>{children}</>;
}

function Section({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      className="grid grid-cols-1 gap-4 border-t py-12 md:grid-cols-[200px_1fr] md:gap-12"
      style={{ borderColor: `${CREAM}1F` }}
    >
      <h2
        className="text-xs uppercase tracking-[0.22em]"
        style={{ color: CLEMENTINE, fontFamily: MONO }}
      >
        {label}
      </h2>
      <div className="flex max-w-2xl flex-col gap-5 text-base leading-relaxed" style={{ color: `${CREAM}CC` }}>
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            className="mt-[0.7em] size-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: CLEMENTINE }}
          />
          <span>
            <Text>{item}</Text>
          </span>
        </li>
      ))}
    </ul>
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
    <div className="min-h-screen" style={{ backgroundColor: BG, color: CREAM }}>
      {/* Topo */}
      <header
        className="sticky top-0 z-10 border-b backdrop-blur"
        style={{ backgroundColor: `${BG}E6`, borderColor: `${CREAM}1F` }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-12">
          {/* <a> comum de propósito: a vitrine lê o #projetos ao carregar a página. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#projetos"
            className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 transition-opacity hover:opacity-100"
          >
            ← Todos os projetos
          </a>
          <p className="text-xs uppercase tracking-[0.18em] opacity-60" style={{ fontFamily: MONO }}>
            {profile.name}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Abertura */}
        <div className="flex flex-col gap-6 pb-14 pt-16 md:pt-24">
          <p className="text-xs uppercase tracking-[0.22em] opacity-60" style={{ fontFamily: MONO }}>
            {[sector, ...tags].filter(Boolean).join(" · ")}
          </p>
          <h1
            className="text-6xl leading-[0.95] tracking-tight md:text-8xl"
            style={{ fontFamily: HEAD }}
          >
            {title}
          </h1>
          <p className="max-w-xl text-xl leading-snug opacity-80">{subtitle}</p>
          <p className="flex flex-wrap items-baseline gap-x-3">
            <span
              className="text-3xl"
              style={{ color: CLEMENTINE, fontFamily: "var(--font-brush)" }}
            >
              este case prova:
            </span>
            <span className="text-3xl italic md:text-4xl" style={{ fontFamily: HEAD }}>
              {study.argument}
            </span>
          </p>
        </div>

        {/* Telas: rolagem lateral nativa (teclado e toque funcionam) */}
        <div
          role="region"
          aria-label={`Telas do case ${title}`}
          tabIndex={0}
          className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:-mx-12 md:px-12"
        >
          {study.gallery.map((shot) => (
            <figure
              key={shot.src}
              className={
                shot.frame === "desktop"
                  ? "w-[85vw] max-w-[720px] shrink-0 snap-start"
                  : "w-[240px] shrink-0 snap-start md:w-[280px]"
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot.src}
                alt={`${title}: ${shot.caption}`}
                className={
                  shot.frame === "desktop"
                    ? "block aspect-[1440/1024] w-full rounded-xl object-cover object-top shadow-2xl ring-1 ring-white/10"
                    : "block aspect-[438/950] w-full rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/10"
                }
                draggable={false}
              />
              <figcaption
                className="mt-3 text-xs uppercase tracking-[0.18em] opacity-60"
                style={{ fontFamily: MONO }}
              >
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Narrativa */}
        <div className="pb-8 pt-8">
          <Section label="Contexto">
            <p>
              <Text>{study.context}</Text>
            </p>
          </Section>

          <Section label="Meu papel">
            <Bullets items={study.role} />
          </Section>

          <Section label="Restrições">
            <ul className="flex flex-col gap-6">
              {study.constraints.map((c) => (
                <li key={c.constraint} className="flex flex-col gap-2">
                  <p
                    className="text-2xl leading-tight"
                    style={{ color: CREAM, fontFamily: HEAD }}
                  >
                    {c.constraint}
                  </p>
                  <p>
                    <span
                      className="mr-2 text-xs uppercase tracking-[0.18em]"
                      style={{ color: `${CREAM}80`, fontFamily: MONO }}
                    >
                      decisão
                    </span>
                    <Text>{c.decision}</Text>
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section label="Alternativas">
            <ul className="flex flex-col gap-5">
              {study.alternatives.map((a, i) => (
                <li key={i} className="flex flex-col gap-1">
                  <p style={{ color: CREAM }}>
                    <Text>{a.option}</Text>
                  </p>
                  <p>
                    <span
                      className="mr-2 text-xs uppercase tracking-[0.18em]"
                      style={{ color: `${CREAM}80`, fontFamily: MONO }}
                    >
                      ficou de fora porque
                    </span>
                    <Text>{a.why}</Text>
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section label="A decisão">
            <p className="text-3xl leading-tight" style={{ color: CREAM, fontFamily: HEAD }}>
              <Text>{study.decision.chosen}</Text>
            </p>
            <p>
              <span
                className="mr-2 text-xs uppercase tracking-[0.18em]"
                style={{ color: `${CREAM}80`, fontFamily: MONO }}
              >
                porque
              </span>
              <Text>{study.decision.because}</Text>
            </p>
            <p>
              <span
                className="mr-2 text-xs uppercase tracking-[0.18em]"
                style={{ color: `${CREAM}80`, fontFamily: MONO }}
              >
                o custo
              </span>
              <Text>{study.decision.tradeoff}</Text>
            </p>
          </Section>

          <Section label="Entrega">
            <Bullets items={study.delivered} />
          </Section>

          <Section label="Evidência">
            <Bullets items={study.evidence} />
          </Section>

          <Section label="Aprendizado">
            <p>
              <Text>{study.learning}</Text>
            </p>
          </Section>
        </div>
      </main>

      <footer className="border-t" style={{ borderColor: `${CREAM}1F` }}>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10 md:px-12">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#projetos"
            className="inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider"
            style={{ color: CLEMENTINE }}
          >
            ← Voltar aos projetos
          </a>
          <ul className="flex flex-wrap items-center gap-1">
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
  );
}
