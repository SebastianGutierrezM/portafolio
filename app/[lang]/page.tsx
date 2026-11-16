import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Curtain from "@/components/Curtain";
import Disciplines from "@/components/Disciplines";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Path from "@/components/Path";
import Ribbon from "@/components/Ribbon";
import { isLang } from "@/content/site";

/** One page, three acts: who (hero, profile, path, crafts), what (ribbon), let's talk (curtain, contact). */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <main id="main">
      <Hero lang={lang} />
      <Manifesto lang={lang} />
      <Path lang={lang} />
      <Disciplines lang={lang} />
      <Ribbon lang={lang} />
      <Curtain lang={lang} />
      <Contact lang={lang} />
    </main>
  );
}
