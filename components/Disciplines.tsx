"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PERSONAL, PROJECTS } from "@/content/projects";
import { DICT, type Lang } from "@/content/site";
import { isReduced } from "@/lib/motion";
import s from "./Disciplines.module.css";

const pick = (slug: string, i: number) => PROJECTS.find((p) => p.slug === slug)!.screens[i];
const IMAGES = {
  ux: pick("bizp", 0),
  brand: PROJECTS.find((p) => p.slug === "jerico")!.cover,
  web: pick("bizp", 3),
  bi: PERSONAL.powerbi,
  social: PERSONAL.social,
} as const;

/**
 * What I do: a typographic list. With a mouse, a real piece of work follows the cursor
 * over the hovered row; on touch screens each row shows its piece inline.
 */
export default function Disciplines({ lang }: { lang: Lang }) {
  const t = DICT[lang].disciplines;
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = list.current;
    const box = preview.current;
    if (!el || !box) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = isReduced();
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0, started = false;
    const tick = () => {
      const k = reduced ? 1 : 0.16;
      x += (tx - x) * k;
      y += (ty - y) * k;
      const lean = reduced ? 0 : Math.max(-6, Math.min(6, (tx - x) * 0.04));
      box.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${lean}deg)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!started) { x = tx; y = ty; started = true; }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={s.section} aria-labelledby="oficios-title">
      <header className={s.head}>
        <p className={`mono ${s.label}`}>{t.label}</p>
        <h2 id="oficios-title" className={s.title}>{t.title}</h2>
      </header>

      <ol ref={list} className={s.list} onPointerLeave={() => setActive(-1)}>
        {t.items.map((item, i) => {
          const img = IMAGES[item.image];
          return (
            <li key={item.name} className={s.item} data-active={active === i} onPointerEnter={() => setActive(i)}>
              <span className={`mono ${s.num}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.name}>{item.name}</span>
              <span className={s.text}>{item.text}</span>
              <span className={s.inline}>
                <Image src={img.src} width={img.w} height={img.h} alt="" sizes="92vw" loading="lazy" />
              </span>
            </li>
          );
        })}
      </ol>

      <div ref={preview} className={s.preview} data-show={active >= 0} aria-hidden="true">
        <div className={s.previewBox}>
          {t.items.map((item, i) => {
            const img = IMAGES[item.image];
            return (
              <Image key={item.name} src={img.src} width={img.w} height={img.h} alt="" sizes="36vw" loading="lazy" data-on={active === i} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
