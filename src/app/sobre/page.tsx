import type { Metadata } from "next";
import { about, type TimelineItem } from "@/data/about";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

// Mesma paleta e tipografia do resto do site (Espresso · Oat Milk · Clementine).
const BG = "#17100C";
const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const HEAD = "var(--font-instrument)";
const MONO = "var(--font-roboto-mono)";
const BRUSH = "var(--font-brush)";

export const metadata: Metadata = {
  title: `Sobre · ${profile.name}`,
  description: about.intro[0],
};

/* ---------- datas ---------- */

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "AAAA-MM" → número de meses desde o ano 0 (para fazer contas). */
const toMonths = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};
const nowMonths = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};
const label = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
/** Duração inclusiva, em português: "6 meses", "1 ano e 11 meses". */
const duration = (start: string, end?: string) => {
  const total = (end ? toMonths(end) : nowMonths()) - toMonths(start) + 1;
  const y = Math.floor(total / 12);
  const m = total % 12;
  const ys = y ? `${y} ${y === 1 ? "ano" : "anos"}` : "";
  const ms = m ? `${m} ${m === 1 ? "mês" : "meses"}` : "";
  return [ys, ms].filter(Boolean).join(" e ");
};

/* ---------- partes ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs uppercase tracking-[0.22em]" style={{ color: CLEMENTINE, fontFamily: MONO }}>
      {children}
    </p>
  );
}

function Stat({ value, caption }: { value: string; caption: string }) {
  return (
    <div className="flex flex-col gap-2 border-t pt-4" style={{ borderColor: `${CREAM}26` }}>
      <span className="text-6xl leading-none md:text-7xl" style={{ fontFamily: HEAD }}>
        {value}
      </span>
      <span
        className="text-[11px] uppercase leading-snug tracking-[0.18em] opacity-60"
        style={{ fontFamily: MONO }}
      >
        {caption}
      </span>
    </div>
  );
}

/** Régua do tempo proporcional: cada mês tem a mesma largura, de onde tudo começou até hoje. */
function Ruler({ items }: { items: TimelineItem[] }) {
  const first = Math.min(...items.map((i) => toMonths(i.start)));
  const last = nowMonths();
  const span = last - first + 1;
  const pos = (m: number) => ((m - first) / span) * 100;

  const work = items.filter((i) => i.kind === "trabalho");
  const study = items.filter((i) => i.kind === "estudo");

  const years: number[] = [];
  for (let y = Math.floor(first / 12); y <= Math.floor(last / 12); y++) years.push(y);

  return (
    <div className="relative">
      {/* Anos gigantes ao fundo */}
      <div className="pointer-events-none relative h-24 select-none md:h-36" aria-hidden>
        {years.map((y) => {
          const left = Math.max(0, pos(y * 12));
          return (
            <span
              key={y}
              className="absolute bottom-0 text-4xl leading-none sm:text-7xl md:text-[7.5rem]"
              style={{
                left: `${left}%`,
                fontFamily: HEAD,
                color: "transparent",
                WebkitTextStroke: `1px ${CREAM}40`,
              }}
            >
              {y}
            </span>
          );
        })}
      </div>

      {/* Trilha de meses */}
      <div className="relative mt-4 h-3">
        {Array.from({ length: span }, (_, i) => {
          const isYear = (first + i) % 12 === 0;
          return (
            <span
              key={i}
              className="absolute bottom-0 w-px"
              style={{
                left: `${(i / span) * 100}%`,
                height: isYear ? 12 : 6,
                backgroundColor: isYear ? `${CREAM}80` : `${CREAM}2E`,
              }}
            />
          );
        })}
      </div>

      {/* Trabalho: barras grossas */}
      <div className="relative mt-3 h-16">
        {work.map((w) => {
          const s = toMonths(w.start);
          const e = w.end ? toMonths(w.end) : last;
          return (
            <div
              key={w.place}
              className="absolute top-0 flex h-full flex-col justify-between"
              style={{ left: `${pos(s)}%`, width: `${((e - s + 1) / span) * 100}%` }}
            >
              <div
                className="h-3 rounded-full"
                style={{
                  backgroundColor: w.digital ? CLEMENTINE : CREAM,
                  backgroundImage: w.digital
                    ? undefined
                    : `linear-gradient(90deg, ${CREAM}, ${CREAM} calc(100% - 40px), ${CLEMENTINE})`,
                }}
              />
              <p className="truncate pr-2 text-sm leading-tight">
                <span style={{ fontFamily: HEAD }} className="text-xl">
                  {w.short}
                </span>
                <span className="ml-2 text-[11px] uppercase tracking-[0.14em] opacity-60" style={{ fontFamily: MONO }}>
                  {duration(w.start, w.end)}
                </span>
              </p>
            </div>
          );
        })}

        {/* Agora */}
        <span className="absolute -right-1 top-0 flex size-3 items-center justify-center" aria-hidden>
          <span className="sobre-pulse absolute size-3 rounded-full" style={{ backgroundColor: CLEMENTINE }} />
          <span className="relative size-3 rounded-full" style={{ backgroundColor: CLEMENTINE }} />
        </span>
      </div>

      {/* Estudo: marcos */}
      <div className="relative mt-4 h-8 border-t pt-3 md:h-14" style={{ borderColor: `${CREAM}1F` }}>
        {study.map((s, i) => (
          <div
            key={s.title}
            className="absolute flex -translate-x-1/2 flex-col items-center gap-1.5"
            style={{ left: `${pos(toMonths(s.start)) + 100 / span / 2}%`, top: i % 2 ? 26 : 10 }}
          >
            <span className="size-2.5 rotate-45" style={{ backgroundColor: CREAM }} />
            {/* No celular a régua fica estreita: só o marco; o nome está na lista logo abaixo. */}
            <span
              className="hidden whitespace-nowrap text-[10px] uppercase tracking-[0.16em] opacity-70 md:inline"
              style={{ fontFamily: MONO }}
            >
              {s.short} · {label(s.start)}
            </span>
          </div>
        ))}
      </div>

      <p
        className="mt-2 flex justify-between text-[10px] uppercase tracking-[0.18em] opacity-50"
        style={{ fontFamily: MONO }}
      >
        <span>{label(items.reduce((a, b) => (toMonths(a.start) < toMonths(b.start) ? a : b)).start)}</span>
        <span style={{ color: CLEMENTINE, opacity: 1 }}>agora</span>
      </p>
    </div>
  );
}

function TimelineRow({ item }: { item: TimelineItem }) {
  const isWork = item.kind === "trabalho";
  return (
    <li
      className="grid grid-cols-1 gap-4 border-t py-10 md:grid-cols-[220px_1fr] md:gap-12"
      style={{ borderColor: `${CREAM}1F` }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-[11px] uppercase tracking-[0.18em] opacity-60" style={{ fontFamily: MONO }}>
          {label(item.start)}
          {item.end !== item.start && <> — {item.end ? label(item.end) : "hoje"}</>}
        </p>
        {isWork && (
          <span
            className="w-fit border px-2 py-1 text-[10px] uppercase leading-none tracking-[0.16em]"
            style={{
              borderColor: item.digital ? CLEMENTINE : `${CREAM}40`,
              color: item.digital ? CLEMENTINE : undefined,
              fontFamily: MONO,
            }}
          >
            {duration(item.start, item.end)}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className={isWork ? "text-4xl leading-tight md:text-5xl" : "text-2xl leading-tight"} style={{ fontFamily: HEAD }}>
            {item.title}
          </h3>
          <p className="mt-1 text-sm opacity-60" style={{ fontFamily: MONO }}>
            {item.place}
          </p>
        </div>
        {item.points.length > 0 && (
          <ul className="flex max-w-2xl flex-col">
            {item.points.map((p) => (
              <li
                key={p}
                className="border-t py-3 text-base leading-relaxed first:border-t-0 first:pt-0"
                style={{ borderColor: `${CREAM}14`, color: `${CREAM}CC` }}
              >
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

/* ---------- página ---------- */

export default function AboutPage() {
  const firstStart = about.timeline.reduce((a, b) => (toMonths(a.start) < toMonths(b.start) ? a : b)).start;
  const years = Math.floor((nowMonths() - toMonths(firstStart) + 1) / 12);
  // Ordem de leitura: o que ainda está acontecendo primeiro, depois pelo fim mais recente.
  const endOf = (i: TimelineItem) => (i.end ? toMonths(i.end) : Infinity);
  const ordered = [...about.timeline].sort(
    (a, b) => endOf(b) - endOf(a) || toMonths(b.start) - toMonths(a.start),
  );
  const d = about.digital;

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG, color: CREAM }}>
      {/* Topo */}
      <header
        className="sticky top-0 z-10 border-b backdrop-blur"
        style={{ backgroundColor: `${BG}E6`, borderColor: `${CREAM}1F` }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 hover:opacity-100">
            ← Início
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#projetos"
            className="inline-flex min-h-11 items-center text-xs uppercase tracking-[0.18em] opacity-70 hover:opacity-100"
            style={{ fontFamily: MONO }}
          >
            Ver projetos →
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Abertura */}
        <section className="grid grid-cols-1 gap-12 pb-20 pt-16 md:grid-cols-[1.4fr_1fr] md:gap-20 md:pt-24">
          <div className="flex flex-col gap-6">
            <p className="flex items-baseline gap-3">
              <span className="text-3xl" style={{ color: CLEMENTINE, fontFamily: BRUSH }}>
                oi,
              </span>
              <span className="text-xs uppercase tracking-[0.22em] opacity-60" style={{ fontFamily: MONO }}>
                eu sou a Bárbara · Americana, SP
              </span>
            </p>
            <h1 className="text-5xl leading-[1] tracking-tight md:text-7xl" style={{ fontFamily: HEAD }}>
              Do fluxo à interface, com foco em <span className="italic" style={{ color: CLEMENTINE }}>clareza</span>{" "}
              e uso real.
            </h1>
            <div className="flex max-w-xl flex-col gap-4 text-lg leading-relaxed" style={{ color: `${CREAM}CC` }}>
              {about.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 self-end">
            <Stat value={`${years}+`} caption={years === 1 ? "ano em design" : "anos em design"} />
            <Stat value={String(projects.length)} caption="cases no portfólio" />
            <Stat value="2" caption="frentes: mídias digitais e produto" />
            <Stat value="AI" caption="fluxo AI-first no dia a dia" />
          </div>
        </section>

        {/* Régua do tempo */}
        <section className="border-t py-16 md:py-24" style={{ borderColor: `${CREAM}1F` }}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-3">
              <Eyebrow>Trajetória</Eyebrow>
              <h2 className="text-4xl leading-tight md:text-6xl" style={{ fontFamily: HEAD }}>
                Linha do tempo
              </h2>
            </div>
            <p className="max-w-xs text-sm opacity-60">
              Cada mês ocupa o mesmo espaço: dá para ver quanto tempo cada fase durou.
            </p>
          </div>
          <Ruler items={about.timeline} />
          <ol className="mt-16">
            {ordered.map((item) => (
              <TimelineRow key={item.title} item={item} />
            ))}
          </ol>
        </section>
      </main>

      {/* Mídias digitais: faixa invertida, para pesar na página */}
      <section style={{ backgroundColor: CREAM, color: BG }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-[1fr_1.3fr] md:gap-16 md:px-12 md:py-28">
          <div className="flex flex-col gap-6">
            <p className="text-xs uppercase tracking-[0.22em]" style={{ color: CLEMENTINE, fontFamily: MONO }}>
              Garlic Mídias Criativas · 2024
            </p>
            <h2 className="text-5xl leading-[1] md:text-7xl" style={{ fontFamily: HEAD }}>
              {d.title.split(": ")[0]}:{" "}
              <span className="italic" style={{ color: CLEMENTINE }}>
                {d.title.split(": ")[1]}
              </span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed opacity-80">{d.text}</p>
          </div>

          {/* Os formatos, desenhados na proporção real de cada um */}
          <div className="grid grid-cols-2 items-end gap-5">
            {d.formats.map((f) => (
              <div key={f.label} className="flex flex-col gap-2">
                <div
                  className="relative flex items-end overflow-hidden rounded-lg p-4"
                  style={{
                    aspectRatio: f.ratio,
                    backgroundColor: f.label === "Identidade visual" ? CLEMENTINE : "transparent",
                    border: f.label === "Identidade visual" ? "none" : `1.5px solid ${BG}`,
                    color: f.label === "Identidade visual" ? CREAM : BG,
                  }}
                >
                  <span className="text-2xl leading-none md:text-3xl" style={{ fontFamily: HEAD }}>
                    {f.label}
                  </span>
                  <span
                    className="absolute right-3 top-3 text-[10px] uppercase tracking-[0.16em] opacity-70"
                    style={{ fontFamily: MONO }}
                  >
                    {f.ratio.replace(" / ", ":")}
                  </span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.16em] opacity-60" style={{ fontFamily: MONO }}>
                  {f.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Habilidades */}
        <section className="py-16 md:py-24">
          <div className="mb-10 flex flex-col gap-3">
            <Eyebrow>Caixa de ferramentas</Eyebrow>
            <h2 className="text-4xl leading-tight md:text-6xl" style={{ fontFamily: HEAD }}>
              O que eu faço
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {about.skills.map((s) => (
              <div key={s.group} className="flex flex-col gap-4 border-t pt-4" style={{ borderColor: `${CREAM}26` }}>
                <h3 className="text-2xl leading-tight" style={{ fontFamily: HEAD }}>
                  {s.group}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <li
                      key={i}
                      className="border px-2 py-1 text-[11px] uppercase leading-none tracking-[0.12em]"
                      style={{ borderColor: `${CREAM}33`, fontFamily: MONO }}
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm opacity-60">
            <span className="mr-2 uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: CLEMENTINE }}>
              estudando agora
            </span>
            {about.studying.title} · {about.studying.detail.split(" · ")[0]}
          </p>
        </section>

        {/* Contato */}
        <section
          className="flex flex-col gap-8 border-t py-20 md:flex-row md:items-end md:justify-between"
          style={{ borderColor: `${CREAM}1F` }}
        >
          <h2 className="text-5xl leading-[1] md:text-7xl" style={{ fontFamily: HEAD }}>
            Vamos <span className="italic" style={{ color: CLEMENTINE }}>conversar?</span>
          </h2>
          <ul className="flex flex-wrap items-center gap-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition-colors hover:bg-white/10"
                  style={{ borderColor: `${CREAM}40` }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
