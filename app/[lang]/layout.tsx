import type { Metadata, Viewport } from "next";
import { Montserrat, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import Header from "@/components/Header";
import { DICT, LANGS, isLang } from "@/content/site";
import "../globals.css";

const display = Montserrat({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = DICT[lang].meta;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: t.title, template: "%s — Sebastián Gutiérrez Martín" },
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: { es: "/es", en: "/en" } },
    openGraph: { title: t.title, description: t.description, images: ["/img/og.jpg"], locale: lang === "es" ? "es_CO" : "en_US", type: "website" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${display.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Script src="/motion-init.js" strategy="beforeInteractive" />
        <a className="skip-link" href="#main">{DICT[lang].nav.skip}</a>
        <Header lang={lang} />
        {children}
      </body>
    </html>
  );
}
