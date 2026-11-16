"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PERSONAL, PROJECTS } from "@/content/projects";
import { DICT, type Lang } from "@/content/site";
import { isReduced } from "@/lib/motion";
import s from "./Curtain.module.css";

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const sineIn = (t: number) => 1 - Math.cos((t * Math.PI) / 2);
const sineInOut = (t: number) => (1 - Math.cos(t * Math.PI)) / 2;

/**
 * Scroll-driven transition between Projects and Contact: a skewed grid of amber panels
 * (with an accent layer sweeping ahead of them) closes like slanted shutters and reveals
 * the contact screen. Everything derives from scroll progress, so it reverses exactly.
 */
export default function Curtain({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  const runway = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const primary = useRef<HTMLDivElement>(null);
  const accent = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState({ cols: 4, rows: 3 });

  useEffect(() => {
    const runwayEl = runway.current!, frameEl = frame.current!;
    const grids = [primary.current!, accent.current!];
    // captured here: refs are already null if a frame fires between unmount and effect cleanup
    const nextEl = next.current!, headEl = heading.current!, photoEl = photo.current!;
    const { cols, rows } = shape;

    // stagger outward from the bottom-right corner (GSAP's fractional from: [1, 1])
    const dist: number[] = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dist.push(Math.hypot(c - (cols - 0.5), r - (rows - 0.5)));
    const min = Math.min(...dist), max = Math.max(...dist);
    const delays = dist.map((d) => (3 * (d - min)) / (max - min));
    const fillsA = Array.from(grids[0].querySelectorAll<HTMLElement>("i"));
    const fillsB = Array.from(grids[1].querySelectorAll<HTMLElement>("i"));

    let raf = 0;
    const measure = () => {
      const V = frameEl.clientWidth;
      const wanted = V >= 1024 ? { cols: 4, rows: 3 } : { cols: 3, rows: 4 };
      if (wanted.cols !== cols) { setShape(wanted); return; } // rebuild across the breakpoint
      const cellW = V / (cols - 1);
      for (const g of grids) {
        g.style.width = `${V + cellW}px`; // oversized so the skew never exposes the side edges
        g.style.left = `${-cellW / 2}px`;
      }
      request();
    };
    const update = () => {
      raf = 0;
      if (isReduced()) {
        nextEl.style.opacity = headEl.style.transform = photoEl.style.transform = "";
        return;
      }
      const span = runwayEl.offsetHeight - frameEl.clientHeight;
      const p = span > 0 ? clamp01(-runwayEl.getBoundingClientRect().top / span) : 0;
      for (let i = 0; i < delays.length; i++) {
        const local = p * 5 - delays[i];
        const yA = 110 * (1 - sineIn(clamp01(local - 1))); // settles from below
        const yB = 110 - 220 * sineInOut(clamp01(local / 2)); // passes from below to above
        fillsA[i].style.transform = `translate3d(0, ${yA.toFixed(3)}%, 0)`;
        fillsB[i].style.transform = `translate3d(0, ${yB.toFixed(3)}%, 0)`;
      }
      const reveal = (1 - Math.cos(clamp01((p - 0.5) / 0.5) * Math.PI)) / 2;
      nextEl.style.opacity = reveal.toFixed(4);
      headEl.style.transform = `translate3d(0, ${(28 * (1 - reveal)).toFixed(2)}px, 0)`;
      photoEl.style.transform = `translate3d(0, ${(42 * (1 - reveal)).toFixed(2)}px, 0) scale(${(1.04 - 0.04 * reveal).toFixed(4)})`;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frameEl);
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [shape]);

  const cells = Array.from({ length: shape.cols * shape.rows });
  const gridStyle = { gridTemplateColumns: `repeat(${shape.cols}, 1fr)`, gridTemplateRows: `repeat(${shape.rows}, 1fr)` };

  return (
    <>
      <a className={`skip-link ${s.skip}`} href="#contacto">{t.curtain.skip}</a>
      <section ref={runway} className={s.runway} aria-labelledby="contacto-title">
        <div ref={frame} className={s.frame}>
          {/* base: the last look at the work */}
          <div className={s.base}>
            <div className={s.collage} aria-hidden="true">
              {PROJECTS.map((p) => (
                <Image key={p.slug} src={p.cover.src} width={p.cover.w} height={p.cover.h} alt="" sizes="(max-width: 1023px) 50vw, 34vw" loading="lazy" />
              ))}
            </div>
            <p className={s.question}>
              <span>{t.curtain.line1}</span>
              <span>{t.curtain.line2}</span>
            </p>
          </div>

          <div ref={primary} className={`${s.grid} ${s.primary}`} style={gridStyle} aria-hidden="true">
            {cells.map((_, i) => <span key={i} className={s.cell}><i /></span>)}
          </div>
          <div ref={accent} className={`${s.grid} ${s.accent}`} style={gridStyle} aria-hidden="true">
            {cells.map((_, i) => <span key={i} className={s.cell}><i /></span>)}
          </div>

          {/* next screen: transparent, the settled amber tiles are its background */}
          <div ref={next} className={s.next}>
            <h2 ref={heading} id="contacto-title" className={s.heading}>{t.contact.title}</h2>
            <div className={s.photoWrap}>
              <div ref={photo} className={s.photo}>
                <Image src={PERSONAL.photo.src} width={PERSONAL.photo.w} height={PERSONAL.photo.h} alt={t.contact.photoAlt} sizes="(max-width: 1023px) 80vw, 40vw" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
        <div className={s.toneZone} data-tone-zone aria-hidden="true" />
      </section>
    </>
  );
}
