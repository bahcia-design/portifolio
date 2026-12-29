import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import PageTransition from "@/components/PageTransition";
import { about, type TimelineItem } from "@/data/about";
import { profile } from "@/data/profile";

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
  alternates: { canonical: "/sobre" },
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

/* ---------- linha do tempo ---------- */

function Entry({ item }: { item: TimelineItem }) {
  const isWork = item.kind === "trabalho";
  const single = item.end === item.start;
  return (
    <li className="relative pb-14 pl-4 last:pb-0">
      {/* Marco na linha: cheio para trabalho, vazado para estudo */}
      <span
        className="absolute left-0 top-1.5 size-2.5 -translate-x-1/2 rounded-full"
        style={
          isWork
            ? { backgroundColor: CLEMENTINE }
            : { backgroundColor: BG, boxShadow: `inset 0 0 0 1.5px ${CREAM}99` }
        }
        aria-hidden
      />
      <p className="text-[11px] uppercase tracking-[0.18em] opacity-60" style={{ fontFamily: MONO }}>
        {label(item.start)}
        {!single && <> — {item.end ? label(item.end) : "hoje"}</>}
        {isWork && <> · {duration(item.start, item.end)}</>}
      </p>
      <h3 className={`mt-2 leading-tight ${isWork ? "text-2xl" : "text-lg"}`} style={{ fontFamily: HEAD }}>
        {item.title}
      </h3>
      <p className="mt-1 text-sm opacity-60">{item.place}</p>
      {item.points.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed" style={{ color: `${CREAM}CC` }}>
          {item.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* ---------- página ---------- */

export default function AboutPage() {
  // O que ainda está acontecendo primeiro, depois pelo fim mais recente.
  const endOf = (i: TimelineItem) => (i.end ? toMonths(i.end) : Infinity);
  const ordered = [...about.timeline].sort(
    (a, b) => endOf(b) - endOf(a) || toMonths(b.start) - toMonths(a.start),
  );

  return (
    <PageTransition>
    <div className="min-h-screen" style={{ backgroundColor: BG, color: CREAM }}>
      <header className="border-b" style={{ borderColor: `${CREAM}1F` }}>
        <div className="mx-auto flex max-w-[88rem] items-center justify-between px-6 py-4 md:px-10 lg:px-16">
          <Link href="/" transitionTypes={["desce"]} className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 hover:opacity-100">
            ← Início
          </Link>
          <Link
            href="/#projetos"
            transitionTypes={["desce"]}
            className="inline-flex min-h-11 items-center text-sm font-medium opacity-80 hover:opacity-100"
          >
            Ver projetos →
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[88rem] grid-cols-1 gap-16 px-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:justify-between md:gap-16 md:px-10 md:py-24 lg:grid-cols-[minmax(0,38rem)_26rem] lg:gap-24 lg:px-16">
        {/* Esquerda: sobre mim */}
        <section className="flex flex-col gap-10 md:sticky md:top-12 md:self-start">
          <div className="flex flex-col gap-5">
            <p className="text-3xl" style={{ color: CLEMENTINE, fontFamily: BRUSH }}>
              oi,
            </p>
            <h1 className="text-5xl leading-[1] tracking-tight md:text-6xl" style={{ fontFamily: HEAD }}>
              eu sou a Bárbara.
            </h1>
          </div>

          <div className="flex flex-col gap-6 text-lg leading-[1.75]" style={{ color: `${CREAM}CC` }}>
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="flex flex-col gap-4 border-t pt-8 text-sm leading-relaxed" style={{ borderColor: `${CREAM}1F` }}>
            {about.skills.map((s) => (
              <div key={s.group} className="grid grid-cols-1 gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] opacity-60" style={{ fontFamily: MONO }}>
                  {s.group}
                </dt>
                <dd style={{ color: `${CREAM}CC` }}>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 opacity-80 hover:opacity-100"
                  style={{ textDecorationColor: `${CREAM}4D` }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Direita: linha do tempo */}
        <section className="flex flex-col gap-8">
          <h2 className="text-[11px] uppercase tracking-[0.22em]" style={{ color: CLEMENTINE, fontFamily: MONO }}>
            Trajetória
          </h2>
          <ol className="relative ml-1 border-l" style={{ borderColor: `${CREAM}26` }}>
            {ordered.map((item) => (
              <Entry key={item.title} item={item} />
            ))}
          </ol>
        </section>
      </main>

      <div className="mx-auto max-w-[88rem] px-6 pb-4 md:px-10 lg:px-16">
        <CallToAction />
      </div>
    </div>
    </PageTransition>
  );
}
