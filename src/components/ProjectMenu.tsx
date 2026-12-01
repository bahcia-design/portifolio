"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

// Mesma paleta e tipografia do resto do site (Espresso · Oat Milk · Clementine).
const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";

/** Imagem de capa do card: a primeira tela do projeto. */
function thumb(p: Project): string | undefined {
  return p.carousel?.images[0] ?? p.desktop?.src ?? p.responsive?.mobile ?? p.media?.src;
}

/** Vitrine em formato de cardápio: todos os projetos numa tela só, sem rolagem.
 *  Em telas pequenas a grade empilha e rola dentro do próprio painel. */
export default function ProjectMenu({ scrollRef }: { scrollRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={scrollRef}
      className="flex h-full w-full flex-col overflow-y-auto lg:overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 pb-10 pt-10 md:px-12 lg:min-h-0">
        {/* Cabeçalho do cardápio */}
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pr-8">
          <div className="flex flex-wrap items-baseline gap-x-4">
            <h2 className="text-4xl leading-none md:text-5xl" style={{ fontFamily: HEAD }}>
              Projetos
            </h2>
            <p
              className="text-xs uppercase tracking-[0.22em]"
              style={{ color: `${CREAM}99`, fontFamily: MONO }}
            >
              {projects.length} cases · cada um prova uma coisa
            </p>
          </div>
          <ul className="-mr-3 flex flex-wrap items-center gap-1">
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
        </header>

        {/* Grade: 3 em cima e 2 embaixo no desktop, para caber tudo sem rolar */}
        <ul className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:min-h-0 lg:grid-cols-6 lg:grid-rows-2">
          {projects.map((p, i) => {
            const src = thumb(p);
            const wide = i >= 3; // os dois últimos ocupam metade da linha cada
            return (
              <li key={p.slug} className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link
                  href={p.caseStudy ? `/cases/${p.slug}` : `/#${p.slug}`}
                  className="group flex h-full min-h-[340px] flex-col overflow-hidden rounded-xl border transition-colors hover:border-[color:var(--accent)] focus-visible:border-[color:var(--accent)] lg:min-h-0"
                  style={
                    {
                      "--accent": p.accent,
                      borderColor: `${CREAM}1F`,
                      backgroundColor: `${CREAM}0A`,
                    } as React.CSSProperties
                  }
                >
                  <div className="relative min-h-[140px] flex-1 overflow-hidden bg-black/20">
                    {src && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={src}
                        alt=""
                        className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        draggable={false}
                      />
                    )}
                    <span
                      className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.18em]"
                      style={{ backgroundColor: "#17100CCC", color: CREAM, fontFamily: MONO }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 px-4 pb-4 pt-3">
                    <p
                      className="text-[11px] uppercase leading-snug tracking-[0.14em] opacity-60"
                      style={{ fontFamily: MONO }}
                    >
                      {p.tags.join(" · ")}
                    </p>
                    <h3 className="text-2xl leading-tight" style={{ fontFamily: HEAD }}>
                      {p.title}
                    </h3>
                    {p.caseStudy && (
                      <p className="text-sm leading-snug">
                        <span
                          className="mr-2 text-xl"
                          style={{ color: CLEMENTINE, fontFamily: "var(--font-brush)" }}
                        >
                          prova:
                        </span>
                        <span className="italic opacity-90">{p.caseStudy.argument}</span>
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
