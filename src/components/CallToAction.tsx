import { profile } from "@/data/profile";

const CREAM = "#F6F1E8";
const CLEMENTINE = "#E2572B";
const HEAD = "var(--font-instrument)";

const href = (label: string) => profile.socials.find((s) => s.label === label)?.href;

/** Fecho das páginas: convite para conversar. */
export default function CallToAction() {
  return (
    <aside
      className="flex w-full flex-col items-start justify-between gap-6 border-t py-14 md:flex-row md:items-center"
      style={{ borderColor: `${CREAM}1F` }}
    >
      <p className="text-3xl leading-tight md:text-5xl" style={{ fontFamily: HEAD }}>
        Gostou do meu trabalho?{" "}
        <span className="italic" style={{ color: CLEMENTINE }}>
          Vamos conversar.
        </span>
      </p>
      <div className="flex shrink-0 flex-wrap gap-3">
        <a
          href={href("Email")}
          className="inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold uppercase tracking-wider transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: CLEMENTINE, color: "#17100C" }}
        >
          Mandar e-mail →
        </a>
        <a
          href={href("LinkedIn")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold uppercase tracking-wider hover:bg-white/10"
          style={{ borderColor: `${CREAM}40` }}
        >
          LinkedIn
        </a>
      </div>
    </aside>
  );
}
