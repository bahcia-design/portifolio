import type { Metadata } from "next";
import {
  Geist_Mono,
  Cabin,
  Roboto,
  Roboto_Mono,
  Inter,
  Instrument_Serif,
  Nanum_Brush_Script,
} from "next/font/google";
import "./globals.css";
import { profile, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";

// Display editorial (capa / títulos)
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

// Toque à mão / pincel de tinta (grafismo pontual)
const brush = Nanum_Brush_Script({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: ["400"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Cabin: texto padrão do site (e do app bancário simulado)
const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.name} · ${profile.role}`,
  description: profile.tagline,
  openGraph: { type: "website", locale: "pt_BR", siteName: profile.name },
  twitter: { card: "summary_large_image" },
};

/* Roda antes do primeiro quadro: quem volta para /#projetos não vê a capa piscar. */
const HASHES = ["projetos", "design", ...projects.map((p) => p.slug)].join("|");
const OPEN_PANEL = `if(location.pathname==="/"){var m=location.hash.match(/^#(${HASHES})$/);if(m)document.documentElement.dataset.painel=m[1]}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistMono.variable} ${cabin.variable} ${roboto.variable} ${robotoMono.variable} ${inter.variable} ${instrument.variable} ${brush.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: OPEN_PANEL }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
