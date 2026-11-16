"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS } from "@/content/projects";
import { DICT, projectHref, type Lang } from "@/content/site";
import { isReduced } from "@/lib/motion";
import s from "./Ribbon.module.css";

/* ---- motion contract (from the ribbon spec) ---- */
const FOV = 53.4;
const CAM_Z = 41.18;
const CARD_ASPECT = 1.6;
const CARD_HEIGHT = 0.52; // of the visible world height
const CARD_MAX_WIDTH = 0.88; // of the viewport on narrow screens
const GAP_PX = 20;
const RADIUS_PX = 20;
const SMOOTHING = 7; // current += (target - current) * (1 - exp(-7 dt))
const STEP_SVH = 62; // page scroll per project while the section is pinned

const VERT = /* glsl */ `
  #define PI 3.141592653589793
  uniform float uHalfW;
  varying vec2 vUv;
  varying float vX;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vX = wp.x;
    float q = (wp.x / uHalfW) * 1.15 - 0.2;
    float g = exp(-q * q);
    float shape = sin(PI * q) * g;
    float deriv = (PI * cos(PI * q) - 2.0 * q * sin(PI * q)) * g;
    float bank = -0.16 * deriv / PI;
    float c = cos(bank), sn = sin(bank);
    float y = wp.y * c - wp.z * sn;
    float z = wp.y * sn + wp.z * c;
    z -= uHalfW * 0.2 * shape;
    float e = clamp(wp.x / uHalfW, -1.0, 1.0);
    z -= 0.12 * uHalfW * e * (1.5 - 0.5 * e * e);
    gl_Position = projectionMatrix * viewMatrix * vec4(wp.x, y, z, 1.0);
  }
`;

const FRAG = /* glsl */ `
  #define PI 3.141592653589793
  uniform sampler2D uMap;
  uniform vec2 uSizePx;
  uniform float uRadius;
  uniform float uHalfW;
  uniform vec3 uShade;
  uniform float uShadeK;
  varying vec2 vUv;
  varying float vX;
  void main() {
    // rounded corners, independent of the deformation
    vec2 p = (vUv - 0.5) * uSizePx;
    vec2 d = abs(p) - (uSizePx * 0.5 - vec2(uRadius));
    float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - uRadius;
    float alpha = clamp(0.5 - sd / max(fwidth(sd), 1e-4), 0.0, 1.0);
    if (alpha <= 0.0) discard;

    vec3 col = texture2D(uMap, vUv).rgb;

    // analytic depth and slope of the shared surface (no interpolated chords)
    float q = (vX / uHalfW) * 1.15 - 0.2;
    float g = exp(-q * q);
    float shape = sin(PI * q) * g;
    float deriv = (PI * cos(PI * q) - 2.0 * q * sin(PI * q)) * g;
    float e = clamp(vX / uHalfW, -1.0, 1.0);
    float depth = 0.2 * shape + 0.12 * e * (1.5 - 0.5 * e * e);
    float dzdx = -(0.23 * deriv + 0.18 * (1.0 - e * e));
    float bank = -0.16 * deriv / PI;

    vec3 n = normalize(vec3(-dzdx, -sin(bank), 1.0));
    vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
    float diffuse = max(dot(n, L), 0.0);
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float gloss = pow(max(dot(n, H), 0.0), 48.0) * 0.35;

    col *= 0.88 + 0.12 * diffuse / 0.842;
    col += vec3(gloss) * 0.35;
    col = mix(col, uShade, uShadeK * smoothstep(-0.04, 0.34, depth));

    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

type Api = { centerOn: (i: number) => void; selected: () => number };

export default function Ribbon({ lang }: { lang: Lang }) {
  const t = DICT[lang].work;
  const items = useMemo(
    () => PROJECTS.map((p) => ({ slug: p.slug, title: p.title, tagline: p.tagline[lang], cover: p.cover, href: projectHref(lang, p.slug) })),
    [lang]
  );
  const n = items.length;

  const runway = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hits = useRef<(HTMLAnchorElement | null)[]>([]);
  const api = useRef<Api | null>(null);
  const [selected, setSelected] = useState(0);
  const [mode, setMode] = useState<"pending" | "webgl" | "fallback">("pending");

  useEffect(() => {
    const runwayEl = runway.current!, frameEl = frame.current!, canvasEl = canvas.current!;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvasEl, alpha: true, antialias: true, powerPreference: "high-performance" });
      } catch {
        setMode("fallback");
        return;
      }
      renderer.setClearColor(0x000000, 0);

      const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 2000);
      camera.position.z = CAM_Z;
      const halfH = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAM_Z;

      const shared = {
        uHalfW: { value: 1 },
        uSizePx: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: RADIUS_PX },
        uShade: { value: new THREE.Color() },
        uShadeK: { value: 0.8 },
      };
      const fog = new THREE.Fog(0x000000, CAM_Z * 0.7, CAM_Z * 2.5);
      scene.fog = fog;

      const geometry = new THREE.PlaneGeometry(1, 1, 64, 40);
      const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
      blank.needsUpdate = true;
      const textures: import("three").Texture[] = [blank];
      const meshes = items.map(() => {
        const material = new THREE.ShaderMaterial({
          uniforms: { uMap: { value: blank }, ...shared },
          vertexShader: VERT,
          fragmentShader: FRAG,
          transparent: true,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        mesh.renderOrder = 1;
        scene.add(mesh);
        return mesh;
      });

      let grid: import("three").GridHelper | null = null;
      let W = 1, H = 1, halfW = 1, wuPerPx = 1, cardW = 1, cardH = 1, pitch = 1, total = 1, stepPx = 1, yOff = 0;
      let current = 0, dirty = true, last = 0, raf = 0, running = false, sel = 0, visible = true;

      const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      const applyTheme = () => {
        shared.uShade.value.set(css("--shade") || "#0f0f0f");
        shared.uShadeK.value = parseFloat(css("--shade-strength")) || 0.8;
        fog.color.set(css("--stage") || "#000");
        if (grid) (grid.material as import("three").LineBasicMaterial).color.set(css("--grid-line") || "#333");
        dirty = true;
      };

      const layout = () => {
        W = frameEl.clientWidth;
        H = frameEl.clientHeight;
        if (!W || !H) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        halfW = halfH * camera.aspect;
        wuPerPx = (2 * halfH) / H;
        cardH = CARD_HEIGHT * 2 * halfH;
        cardW = cardH * CARD_ASPECT;
        const maxW = CARD_MAX_WIDTH * 2 * halfW;
        if (cardW > maxW) { cardW = maxW; cardH = cardW / CARD_ASPECT; }
        pitch = cardW + GAP_PX * wuPerPx;
        total = n * pitch;
        stepPx = (runwayEl.offsetHeight - H) / Math.max(1, n - 1);
        shared.uHalfW.value = halfW;
        shared.uSizePx.value.set(cardW / wuPerPx, cardH / wuPerPx);
        yOff = camera.aspect < 1 ? 0 : -halfH * 0.07; // on wide screens sit slightly below centre, leaving room for the title
        for (const m of meshes) { m.scale.set(cardW, cardH, 1); m.position.y = yOff; }

        if (grid) { scene.remove(grid); grid.geometry.dispose(); (grid.material as import("three").Material).dispose(); }
        const size = Math.max(halfW, halfH) * 10;
        grid = new THREE.GridHelper(size, 72, 0xffffff, 0xffffff);
        const gm = grid.material as import("three").LineBasicMaterial;
        gm.vertexColors = false;
        gm.transparent = true;
        gm.opacity = 0.55;
        gm.depthWrite = false;
        gm.needsUpdate = true;
        grid.position.set(0, yOff - cardH / 2 - halfH * 0.16, -size * 0.3);
        grid.renderOrder = 0;
        scene.add(grid);
        applyTheme();
      };

      const wrap = (x: number) => ((((x + total / 2) % total) + total) % total) - total / 2;
      const target = () => {
        const span = runwayEl.offsetHeight - H;
        const p = span > 0 ? Math.min(1, Math.max(0, -runwayEl.getBoundingClientRect().top / span)) : 0;
        return p * (n - 1) * pitch;
      };

      // JS mirror of the vertex shader, used to keep the focusable hit regions on the ribbon
      const v = new THREE.Vector3();
      const project = (x: number, y: number) => {
        const q = (x / halfW) * 1.15 - 0.2, g = Math.exp(-q * q);
        const shape = Math.sin(Math.PI * q) * g;
        const deriv = (Math.PI * Math.cos(Math.PI * q) - 2 * q * Math.sin(Math.PI * q)) * g;
        const bank = (-0.16 * deriv) / Math.PI;
        const e = Math.min(1, Math.max(-1, x / halfW));
        v.set(x, y * Math.cos(bank), y * Math.sin(bank) - halfW * 0.2 * shape - 0.12 * halfW * e * (1.5 - 0.5 * e * e)).project(camera);
        return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H] as const;
      };
      const placeHits = () => {
        for (let i = 0; i < n; i++) {
          const el = hits.current[i];
          if (!el) continue;
          const cx = meshes[i].position.x;
          let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
          for (let k = 0; k <= 4; k++) {
            const x = cx - cardW / 2 + (cardW * k) / 4;
            for (const y of [yOff + cardH / 2, yOff - cardH / 2]) {
              const [px, py] = project(x, y);
              if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
            }
          }
          const on = x1 > 8 && x0 < W - 8;
          el.dataset.on = on ? "1" : "0";
          if (!on) continue;
          el.style.transform = `translate3d(${x0.toFixed(1)}px, ${y0.toFixed(1)}px, 0)`;
          el.style.width = `${(x1 - x0).toFixed(1)}px`;
          el.style.height = `${(y1 - y0).toFixed(1)}px`;
        }
      };

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const goal = target();
        const delta = goal - current;
        if (Math.abs(delta) > 1e-4) {
          current = isReduced() ? goal : current + delta * (1 - Math.exp(-SMOOTHING * dt));
          if (Math.abs(goal - current) < 1e-4) current = goal;
          dirty = true;
        }
        if (!dirty) return;
        dirty = false;
        for (let i = 0; i < n; i++) meshes[i].position.x = wrap(i * pitch - current);
        renderer.render(scene, camera);
        placeHits();
        const next = Math.min(n - 1, Math.max(0, Math.round(current / pitch)));
        if (next !== sel) { sel = next; setSelected(next); }
      };
      const start = () => {
        if (running || document.hidden || !visible) return;
        running = true;
        last = performance.now(); // resume without a time jump
        raf = requestAnimationFrame(tick);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      /* ---- input: the page scroll is the single source of truth ---- */
      const scrollWorld = (world: number, smooth = false) =>
        window.scrollBy({ top: (world / pitch) * stepPx, behavior: smooth && !isReduced() ? "smooth" : "instant" });
      const centerOn = (i: number) => {
        const top = runwayEl.getBoundingClientRect().top + window.scrollY + i * stepPx;
        window.scrollTo({ top, behavior: isReduced() ? "instant" : "smooth" });
      };
      api.current = { centerOn, selected: () => sel };

      type Drag = { id: number; x: number; y: number; lastX: number; lastDx: number; lastT: number; active: boolean };
      let drag: Drag | null = null;
      let swallowClick = false;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastDx: 0, lastT: 0, active: false };
      };
      const onMove = (e: PointerEvent) => {
        if (!drag || e.pointerId !== drag.id) return;
        if (!drag.active) {
          const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
          if (dx < 6 || dx < dy) return; // capture is deferred so plain clicks stay native
          drag.active = true;
          drag.lastX = e.clientX;
          frameEl.setPointerCapture(e.pointerId);
          frameEl.dataset.dragging = "1";
        }
        const dx = e.clientX - drag.lastX;
        drag.lastX = e.clientX;
        drag.lastDx = dx;
        drag.lastT = performance.now();
        scrollWorld(-dx * wuPerPx);
      };
      const endDrag = (e: PointerEvent, cancelled: boolean) => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag;
        drag = null;
        if (!d.active) return;
        if (frameEl.hasPointerCapture(e.pointerId)) frameEl.releasePointerCapture(e.pointerId);
        delete frameEl.dataset.dragging;
        if (cancelled) return;
        swallowClick = true;
        setTimeout(() => (swallowClick = false), 80);
        if (performance.now() - d.lastT < 100) scrollWorld(-d.lastDx * 6 * wuPerPx, true);
      };
      const onUp = (e: PointerEvent) => endDrag(e, false);
      const onCancel = (e: PointerEvent) => endDrag(e, true);
      const onClickCapture = (e: MouseEvent) => {
        // ignore only the synthetic pointer click after a drag; keyboard activation has detail 0
        if (swallowClick && e.detail !== 0) { e.preventDefault(); e.stopPropagation(); }
        swallowClick = false;
      };
      const onWheel = (e: WheelEvent) => {
        if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // keep pinch zoom and vertical scroll native
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? W : 1;
        scrollWorld(e.deltaX * unit * 0.8 * wuPerPx);
      };

      frameEl.addEventListener("pointerdown", onDown);
      frameEl.addEventListener("pointermove", onMove);
      frameEl.addEventListener("pointerup", onUp);
      frameEl.addEventListener("pointercancel", onCancel);
      frameEl.addEventListener("click", onClickCapture, true);
      frameEl.addEventListener("wheel", onWheel, { passive: false });

      const onVisibility = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVisibility);
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
      io.observe(frameEl);
      const ro = new ResizeObserver(() => { layout(); dirty = true; });
      ro.observe(frameEl);
      ro.observe(runwayEl);
      darkQuery.addEventListener("change", applyTheme);

      layout();
      current = target();
      setMode("webgl");
      start();

      /* ---- textures: cover + label + arrow painted together so they bend with the card ---- */
      const paint = async () => {
        await document.fonts.ready;
        const family = getComputedStyle(document.body).fontFamily;
        const maxAniso = renderer.capabilities.getMaxAnisotropy();
        await Promise.all(
          items.map(async (item, i) => {
            const img = new window.Image();
            img.decoding = "async";
            img.src = item.cover.src;
            try { await img.decode(); } catch { return; }
            if (disposed) return;
            const c = document.createElement("canvas");
            c.width = 1600;
            c.height = 1000;
            const ctx = c.getContext("2d")!;
            const scale = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight); // aspect-preserving cover
            const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
            ctx.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
            const grad = ctx.createLinearGradient(0, c.height * 0.52, 0, c.height);
            grad.addColorStop(0, "rgba(0,0,0,0)");
            grad.addColorStop(1, "rgba(0,0,0,0.62)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, c.height * 0.52, c.width, c.height * 0.48);
            ctx.fillStyle = "#fff";
            ctx.textBaseline = "alphabetic";
            ctx.font = `800 64px ${family}`;
            ctx.fillText(item.title, 64, c.height - 104);
            ctx.font = `500 31px ${family}`;
            ctx.globalAlpha = 0.86;
            ctx.fillText(item.tagline, 66, c.height - 58);
            ctx.globalAlpha = 1;
            // corner arrow
            const ax = c.width - 108, ay = c.height - 108;
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(ax, ay, 38, 0, Math.PI * 2);
            ctx.stroke();
            ctx.lineWidth = 4;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(ax - 12, ay + 12);
            ctx.lineTo(ax + 12, ay - 12);
            ctx.moveTo(ax - 6, ay - 12);
            ctx.lineTo(ax + 12, ay - 12);
            ctx.lineTo(ax + 12, ay + 6);
            ctx.stroke();

            const tex = new THREE.CanvasTexture(c);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = maxAniso;
            textures.push(tex);
            (meshes[i].material as import("three").ShaderMaterial).uniforms.uMap.value = tex;
            dirty = true;
          })
        );
      };
      paint();

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        darkQuery.removeEventListener("change", applyTheme);
        document.removeEventListener("visibilitychange", onVisibility);
        frameEl.removeEventListener("pointerdown", onDown);
        frameEl.removeEventListener("pointermove", onMove);
        frameEl.removeEventListener("pointerup", onUp);
        frameEl.removeEventListener("pointercancel", onCancel);
        frameEl.removeEventListener("click", onClickCapture, true);
        frameEl.removeEventListener("wheel", onWheel);
        api.current = null;
        geometry.dispose();
        for (const m of meshes) (m.material as import("three").Material).dispose();
        for (const tex of textures) tex.dispose();
        if (grid) { grid.geometry.dispose(); (grid.material as import("three").Material).dispose(); }
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [items, n]);

  const go = (i: number) => {
    const next = Math.min(n - 1, Math.max(0, i));
    api.current?.centerOn(next);
    hits.current[next]?.focus({ preventScroll: true });
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const now = api.current?.selected() ?? selected;
    if (e.key === "ArrowRight") { e.preventDefault(); go(now + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(now - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
  };

  if (mode === "fallback") {
    return (
      <section id="proyectos" className={s.fallback} aria-labelledby="proyectos-title">
        <p className={`mono ${s.label}`}>{t.label}</p>
        <h2 id="proyectos-title" className={s.title}>{t.title}</h2>
        <ul className={s.grid}>
          {items.map((item) => (
            <li key={item.slug}>
              <Link href={item.href} className={s.gridCard}>
                <Image src={item.cover.src} width={item.cover.w} height={item.cover.h} alt="" sizes="(max-width: 760px) 92vw, 46vw" />
                <strong>{item.title}</strong>
                <span>{item.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      id="proyectos"
      ref={runway}
      className={s.runway}
      style={{ height: `calc(100svh + ${(n - 1) * STEP_SVH}svh)` }}
      aria-labelledby="proyectos-title"
    >
      <div ref={frame} className={s.frame} data-ready={mode === "webgl"}>
        <header className={s.head}>
          <p className={`mono ${s.label}`}>{t.label}</p>
          <h2 id="proyectos-title" className={s.title}>{t.title}</h2>
        </header>

        <canvas ref={canvas} className={s.canvas} aria-hidden="true" />

        <div className={s.hits} role="group" aria-label={t.listLabel} onKeyDown={onKeyDown}>
          {items.map((item, i) => (
            <Link
              key={item.slug}
              href={item.href}
              ref={(el) => { hits.current[i] = el; }}
              className={s.hit}
              data-on="0"
              data-current={i === selected}
              tabIndex={i === selected ? 0 : -1}
              draggable={false}
              aria-label={`${item.title} — ${item.tagline}. ${i === selected ? t.open : t.center}`}
              onClick={(e) => {
                if (i !== (api.current?.selected() ?? selected)) {
                  e.preventDefault();
                  go(i);
                }
              }}
            />
          ))}
        </div>

        <p className={`mono ${s.counter}`} aria-hidden="true">
          <span>{String(selected + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
        </p>
        <p className={`mono ${s.hint}`}>{t.hint}</p>
        <p className="sr-only" aria-live="polite">
          {items[selected].title} — {items[selected].tagline}, {selected + 1} {t.of} {n}
        </p>
      </div>
    </section>
  );
}
