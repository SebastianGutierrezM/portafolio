"use client";

import { useEffect, useRef } from "react";
import { DICT, type Lang } from "@/content/site";
import { isReduced } from "@/lib/motion";
import s from "./Manifesto.module.css";

/** Profile paragraph: words light up with scroll progress (reversible, no timers). */
export default function Manifesto({ lang }: { lang: Lang }) {
  const t = DICT[lang].manifesto;
  const runway = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = runway.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (isReduced()) {
      words.forEach((w) => (w.dataset.on = "1"));
      return;
    }
    let raf = 0;
    let lit = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      // start lighting a little before the block pins, finish before it releases
      const p = Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.45) / (span + window.innerHeight * 0.25)));
      const n = Math.round(p * words.length);
      if (n === lit) return;
      lit = n;
      for (let i = 0; i < words.length; i++) words[i].dataset.on = i < n ? "1" : "0";
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={runway} className={s.runway} aria-labelledby="perfil-label">
      <div className={s.frame}>
        <p id="perfil-label" className={`mono ${s.label}`}>{t.label}</p>
        <p className={s.text}>
          {t.parts.map((part, i) =>
            typeof part === "string" ? (
              <span key={i} data-w data-on="0" className={s.word}>{part} </span>
            ) : (
              <span key={i} data-w data-on="0" className={`${s.word} ${s.key} serif`}>{part.k} </span>
            )
          )}
        </p>
      </div>
    </section>
  );
}
