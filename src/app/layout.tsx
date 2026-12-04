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
  title: "Portfolio",
  description: "Personal portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${cabin.variable} ${roboto.variable} ${robotoMono.variable} ${inter.variable} ${instrument.variable} ${brush.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
