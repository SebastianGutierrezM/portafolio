"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/content/site";
import { MOTION_KEY } from "@/lib/motion";
import s from "./MotionToggle.module.css";

const COPY = {
  es: { reduce: "Tu sistema pide menos animación", on: "Activar animaciones", full: "Animaciones activas", off: "Reducirlas" },
  en: { reduce: "Your system asks for less motion", on: "Turn animations on", full: "Animations on", off: "Reduce them" },
} as const;

/**
 * Only appears when the device asks for reduced motion. The site honours that by default
 * (static ribbon steps, no shutters) and this lets the visitor opt in for the session.
 */
export default function MotionToggle({ lang }: { lang: Lang }) {
  const [state, setState] = useState<"reduce" | "full" | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState(document.documentElement.dataset.motion === "full" ? "full" : "reduce");
  }, []);

  if (!state) return null;
  const t = COPY[lang];
  const toggle = () => {
    try {
      sessionStorage.setItem(MOTION_KEY, state === "reduce" ? "full" : "reduce");
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.delete("motion");
    window.location.replace(url);
  };

  return (
    <p className={`mono ${s.toggle}`}>
      <span>{state === "reduce" ? t.reduce : t.full}</span>
      <button type="button" onClick={toggle}>{state === "reduce" ? t.on : t.off}</button>
    </p>
  );
}
