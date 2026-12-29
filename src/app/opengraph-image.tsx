import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Imagem de prévia do link (WhatsApp, LinkedIn, Discord), gerada no build. */
export const alt = "Bárbara Cia, product designer e graphic designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Instrument Serif em TTF; se o Google Fonts não responder, usa a fonte padrão. */
async function instrument(style: 0 | 1) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@${style}`)).text();
    const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

const screen = async (path: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public", path))).toString("base64")}`;

export default async function Image() {
  const [regular, italic, left, right] = await Promise.all([
    instrument(0),
    instrument(1),
    screen("projects/banco-white-label/01-home.png"),
    screen("projects/banco-white-label/08-minimal-home.png"),
  ]);
  const fonts = [
    regular && { name: "Instrument", data: regular, style: "normal" as const },
    italic && { name: "Instrument", data: italic, style: "italic" as const },
  ].filter((f) => !!f);

  const phone = (src: string, top: number, rot: number) => (
    <div style={{ display: "flex", marginTop: top, transform: `rotate(${rot}deg)`, borderRadius: 28, overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={220} height={478} />
    </div>
  );

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#17100C", color: "#F6F1E8", fontFamily: "Instrument" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72, width: 660 }}>
          <div style={{ fontSize: 112, lineHeight: 1 }}>Bárbara Cia</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 52, fontStyle: "italic", color: "#E2572B" }}>product designer</div>
          <div style={{ display: "flex", fontSize: 40, fontStyle: "italic", opacity: 0.75 }}>& graphic designer</div>
          <div style={{ display: "flex", marginTop: 56, fontSize: 30, opacity: 0.6 }}>barbara-cia.design</div>
        </div>
        <div style={{ display: "flex", flex: 1, gap: 26, justifyContent: "center", background: "#5E141B", overflow: "hidden" }}>
          {phone(left, 110, -5)}
          {phone(right, 50, 5)}
        </div>
      </div>
    ),
    { ...size, ...(fonts.length ? { fonts } : {}) },
  );
}
