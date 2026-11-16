"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Logo from "./Logo";
import { DICT, homeHref, switchLangPath, type Lang } from "@/content/site";
import s from "./Header.module.css";

/**
 * Fixed header. It switches to "ink" colours while it sits over an amber area:
 * any element carrying [data-tone-zone] that crosses the header line.
 */
export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const t = DICT[lang].nav;
  const other = switchLangPath(pathname);
  const isHome = pathname === homeHref(lang);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = header.offsetHeight / 2;
      let ink = false;
      for (const zone of document.querySelectorAll("[data-tone-zone]")) {
        const r = zone.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) { ink = true; break; }
      }
      header.dataset.tone = ink ? "ink" : "auto";
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <header ref={ref} className={s.header} data-tone="auto">
      <Link href={homeHref(lang)} className={s.brand} aria-label={`Sebastián Gutiérrez Martín — ${t.home}`}>
        <Logo className={s.logo} />
      </Link>
      <nav className={s.nav} aria-label={lang === "es" ? "Principal" : "Main"}>
        <div className={s.langs}>
          <span aria-current="true" className={s.langOn}>{lang.toUpperCase()}</span>
          <a href={other.href} hrefLang={other.lang} lang={other.lang} className={s.lang}
             aria-label={other.lang === "en" ? "Switch to English" : "Cambiar a español"}>
            {other.lang.toUpperCase()}
          </a>
        </div>
        <a href={isHome ? "#contacto" : `${homeHref(lang)}#contacto`} className={s.cta}>{t.talk}</a>
      </nav>
    </header>
  );
}
