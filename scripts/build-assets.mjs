// Asset pipeline: reads the original design files from the parent "portafolio" folder
// and writes optimized, anonymized images into public/img + a manifest in content/generated.
// Run: npm run assets
import sharp from "sharp";
import potrace from "potrace";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.resolve(ROOT, "..");
const OUT = path.join(ROOT, "public", "img");
const GEN = path.join(ROOT, "content", "generated");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(GEN, { recursive: true });

// sharp is given buffers (not paths): reading OneDrive placeholders by path can stall libvips.
const load = (rel) => fs.readFileSync(path.join(SRC, rel));
const img = (buf) => sharp(buf, { limitInputPixels: false });
const write = (rel, buf) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
};
/** First file in `dir` whose name contains `needle`. */
const find = (dir, needle) => {
  const hit = fs.readdirSync(path.join(SRC, dir)).find((f) => f.includes(needle));
  if (!hit) throw new Error(`No file containing "${needle}" in ${dir}`);
  return `${dir}/${hit}`;
};

/* ------------------------------------------------------------------ */
/* Anonymization: cover regions (fractions of the image) that show real */
/* names, emails, avatars or client logos with the surrounding colour. */
/* ------------------------------------------------------------------ */
async function anonymize(buf, masks = []) {
  if (!masks.length) return buf;
  const { width: W, height: H } = await img(buf).metadata();
  const overlays = [];
  for (const m of masks) {
    const sx = Math.round(m.sample[0] * W), sy = Math.round(m.sample[1] * H);
    const px = await img(buf).extract({ left: sx, top: sy, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
    const fill = m.fill ?? `rgb(${px[0]},${px[1]},${px[2]})`;
    const x = Math.round(m.x * W), y = Math.round(m.y * H);
    const w = Math.round(m.w * W), h = Math.round(m.h * H);
    const shape = m.circle
      ? `<circle cx="${w / 2}" cy="${h / 2}" r="${Math.min(w, h) / 2}" fill="${fill}"/>`
      : `<rect width="${w}" height="${h}" fill="${fill}"/>`;
    overlays.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${shape}</svg>`), left: x, top: y });
  }
  return img(buf).composite(overlays).png().toBuffer();
}

const BIZP_USER = [{ x: 0.882, y: 0.004, w: 0.086, h: 0.054, sample: [0.8, 0.03] }];
const COREN_USER = [{ x: 0.01, y: 0.926, w: 0.078, h: 0.054, sample: [0.105, 0.95] }];
const COREN_CHAT = [
  ...COREN_USER,
  { x: 0.7585, y: 0.058, w: 0.014, h: 0.03, sample: [0.6, 0.02], circle: true, fill: "#c9ced6" },
  { x: 0.7585, y: 0.303, w: 0.014, h: 0.03, sample: [0.6, 0.02], circle: true, fill: "#c9ced6" },
];
const NEXUS_CHROME = [
  { x: 0.004, y: 0.02, w: 0.108, h: 0.05, sample: [0.03, 0.012] }, // client logo
  { x: 0.87, y: 0.022, w: 0.115, h: 0.045, sample: [0.8, 0.045] }, // user
  { x: 0.36, y: 0.962, w: 0.3, h: 0.022, sample: [0.3, 0.972] }, // footer legal line
];
const UPIT_USER = [{ x: 0.008, y: 0.93, w: 0.152, h: 0.062, sample: [0.08, 0.9] }];

const UX = "proyectos UX";
const JER = "branding/jerico-manual-marca/imagenes/corregidas";
const BZB = "branding/bizp-manual-de-marca";

/** kind: "wide" (desktop), "phone", "long" (full page), "photo" (mockup) */
const PROJECTS = {
  bizp: [
    { src: `${UX}/Bizp/BIZP Plan.png`, masks: BIZP_USER, kind: "wide" },
    { src: `${UX}/Bizp/BIZP Plan-4.png`, masks: BIZP_USER, kind: "wide" },
    { src: `${UX}/Bizp/BIZP Plan-3.png`, masks: BIZP_USER, kind: "wide" },
    { src: `${UX}/Bizp/Construction-1.png`, kind: "wide" },
    { src: find(BZB, "outdoor billboard"), kind: "photo" },
    { src: find(BZB, "Round badge"), kind: "photo" },
    { src: `${UX}/Bizp/Group 1000009842.png`, kind: "long" },
  ],
  coren: [
    { src: `${UX}/Coren/Log - Intro.png`, masks: COREN_USER, kind: "wide" },
    { src: `${UX}/Coren/Log - Chat.png`, masks: COREN_CHAT, kind: "wide" },
    { src: `${UX}/Coren/Log - Intro-2.png`, masks: COREN_USER, kind: "wide" },
    { src: `${UX}/Coren/Log - Intro-3.png`, masks: COREN_USER, kind: "wide" },
    { src: `${UX}/Coren/Log - Intro-6.png`, masks: COREN_USER, kind: "wide" },
  ],
  phylax: [
    { src: `${UX}/Phylax/LogIn.png`, kind: "phone" },
    { src: `${UX}/Phylax/4.png`, kind: "phone" },
    { src: `${UX}/Phylax/Transition-12.png`, kind: "phone" },
    { src: `${UX}/Phylax/Transition-23.png`, kind: "phone" },
    { src: `${UX}/Phylax/Transition-4.png`, kind: "phone" },
    { src: `${UX}/Phylax/Transition-5.png`, kind: "phone" },
    { src: `${UX}/Phylax/Transition2.png`, kind: "phone" },
    { src: `${UX}/Phylax/Form-2.png`, kind: "phone" },
  ],
  nexus: [
    { src: `${UX}/cgr/Frame 6.png`, kind: "wide" },
    { src: `${UX}/cgr/Frame 7.png`, masks: NEXUS_CHROME, kind: "wide" },
    { src: `${UX}/cgr/Frame 10.png`, masks: NEXUS_CHROME, kind: "wide" },
    { src: `${UX}/cgr/Frame 11.png`, masks: NEXUS_CHROME, kind: "wide" },
    { src: `${UX}/cgr/Frame 8.png`, masks: NEXUS_CHROME, kind: "wide" },
  ],
  upit: [
    { src: `${UX}/upit/Home.png`, masks: UPIT_USER, kind: "wide" },
    { src: `${UX}/upit/Login.png`, kind: "wide" },
  ],
  jerico: [
    { src: find(JER, "outdoor wall billboard"), kind: "photo" },
    { src: "branding/jerico-manual-marca/imagenes/jerico-logo-02.png", kind: "logo" },
    { src: find(JER, "conference room"), kind: "photo" },
    { src: find(JER, "Store door"), kind: "photo" },
    { src: find(JER, "Two-color coffee"), kind: "photo" },
    { src: find(JER, "T-shirt logo mockup"), kind: "photo" },
    { src: find(JER, "black logo effect"), kind: "photo" },
    { src: find(JER, "Wood 3d"), kind: "photo" },
  ],
};

const manifest = {};

async function buildScreens() {
  for (const [slug, shots] of Object.entries(PROJECTS)) {
    manifest[slug] = { screens: [] };
    for (let i = 0; i < shots.length; i++) {
      const s = shots[i];
      let buf = await anonymize(load(s.src), s.masks);
      const maxW = s.kind === "phone" ? 780 : s.kind === "long" ? 1600 : 2000;
      let pipe = img(buf).resize({ width: maxW, withoutEnlargement: true });
      if (s.kind === "logo") pipe = pipe.extend({ top: 180, bottom: 180, left: 180, right: 180, background: "#ffffff" }).flatten({ background: "#ffffff" });
      const out = await pipe.webp({ quality: 84 }).toBuffer();
      const meta = await sharp(out).metadata();
      const rel = `projects/${slug}/${String(i + 1).padStart(2, "0")}.webp`;
      write(rel, out);
      manifest[slug].screens.push({ src: `/img/${rel}`, w: meta.width, h: meta.height, kind: s.kind });
      s.buf = buf; // keep anonymized source for covers
    }
    console.log("screens", slug, shots.length);
  }
}

/* ------------------------------------------------------------------ */
/* Covers: 1600x1000 compositions used as textures on the 3D ribbon.   */
/* ------------------------------------------------------------------ */
const CW = 1600, CH = 1000;
const bg = (a, b) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}">
  <defs><radialGradient id="g" cx="22%" cy="8%" r="95%"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/></svg>`);

async function card(buf, w, radius) {
  const resized = await img(buf).resize({ width: w }).png().toBuffer();
  const { height: h } = await sharp(resized).metadata();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${radius}" fill="#fff"/></svg>`);
  return { buf: await sharp(resized).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer(), w, h };
}
const shadow = (w, h, r, blur = 34, alpha = 0.42) => ({
  pad: blur * 2,
  buf: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w + blur * 4}" height="${h + blur * 4}">
  <defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
  <rect x="${blur * 2}" y="${blur * 2}" width="${w}" height="${h}" rx="${r}" fill="rgba(0,0,0,${alpha})" filter="url(#f)"/></svg>`),
});

async function coverWithCards(slug, colors, items) {
  const layers = [];
  for (const it of items) {
    const c = await card(it.buf, it.w, it.r ?? 16);
    const x = Math.round(it.x ?? (CW - c.w) / 2);
    const y = Math.round(it.y ?? (CH - c.h) / 2 - 36);
    const sh = shadow(c.w, c.h, it.r ?? 16);
    layers.push({ input: sh.buf, left: x - sh.pad, top: y - sh.pad + 26 });
    layers.push({ input: c.buf, left: x, top: y });
  }
  // compose on an oversized canvas so layers may overflow, then crop
  const PAD = 200;
  const canvas = await sharp({ create: { width: CW + PAD * 2, height: CH + PAD * 2, channels: 4, background: "#000" } })
    .composite([{ input: bg(...colors), left: PAD, top: PAD }, ...layers.map((l) => ({ ...l, left: l.left + PAD, top: l.top + PAD }))])
    .png()
    .toBuffer();
  const out = await sharp(canvas).extract({ left: PAD, top: PAD, width: CW, height: CH }).webp({ quality: 86 }).toBuffer();
  write(`covers/${slug}.webp`, out);
  manifest[slug].cover = { src: `/img/covers/${slug}.webp`, w: CW, h: CH };
}

async function buildCovers() {
  const P = PROJECTS;
  await coverWithCards("bizp", ["#003a73", "#0a66bd"], [{ buf: P.bizp[0].buf, w: 1260 }]);
  await coverWithCards("coren", ["#0b2747", "#1f5fa6"], [{ buf: P.coren[1].buf, w: 1300 }]);
  await coverWithCards("nexus", ["#12084d", "#4027c4"], [{ buf: P.nexus[2].buf, w: 1240 }]);
  await coverWithCards("upit", ["#a84a22", "#e8854f"], [{ buf: P.upit[0].buf, w: 1010 }]);
  const pw = 300, gap = 70, total = pw * 3 + gap * 2, x0 = (CW - total) / 2;
  await coverWithCards("phylax", ["#061f45", "#0d57ad"], [
    { buf: P.phylax[2].buf, w: pw, r: 34, x: x0, y: 190 },
    { buf: P.phylax[1].buf, w: pw, r: 34, x: x0 + pw + gap, y: 120 },
    { buf: P.phylax[3].buf, w: pw, r: 34, x: x0 + (pw + gap) * 2, y: 190 },
  ]);
  const jer = await img(P.jerico[0].buf).resize(CW, CH, { fit: "cover", position: "centre" }).webp({ quality: 86 }).toBuffer();
  write("covers/jerico.webp", jer);
  manifest.jerico.cover = { src: "/img/covers/jerico.webp", w: CW, h: CH };
  console.log("covers ok");
}

/* ------------------------------------------------------------------ */
/* Personal: portrait cutout, contact photo, Power BI sample            */
/* ------------------------------------------------------------------ */
async function buildPersonal() {
  const cut = await img(load("LinkedIn/foto-personal.png")).trim().resize({ height: 1700 }).webp({ quality: 86, alphaQuality: 90 }).toBuffer();
  const cm = await sharp(cut).metadata();
  write("me-cutout.webp", cut);
  const me = await img(load("new-web/fotos/foto-1.webp")).resize({ width: 1000 }).webp({ quality: 84 }).toBuffer();
  const mm = await sharp(me).metadata();
  write("me.webp", me);
  const so = await img(load(find(JER, "Ins Mobile Post"))).resize({ width: 1400 }).webp({ quality: 84 }).toBuffer();
  const sm = await sharp(so).metadata();
  write("social.webp", so);
  const bi = await img(load(`${UX}/bicode/Slide 16_9 - 4.png`)).resize({ width: 1600 }).webp({ quality: 84 }).toBuffer();
  const bm = await sharp(bi).metadata();
  write("powerbi.webp", bi);
  manifest._personal = {
    cutout: { src: "/img/me-cutout.webp", w: cm.width, h: cm.height },
    photo: { src: "/img/me.webp", w: mm.width, h: mm.height },
    powerbi: { src: "/img/powerbi.webp", w: bm.width, h: bm.height },
    social: { src: "/img/social.webp", w: sm.width, h: sm.height },
  };
  console.log("personal ok");
}

/* ------------------------------------------------------------------ */
/* Logo: trace the PNG monogram into two SVG paths (S and G)           */
/* ------------------------------------------------------------------ */
const tracePath = (png) =>
  new Promise((res, rej) => {
    const p = new potrace.Potrace({ turdSize: 40, optTolerance: 0.4, threshold: 128 });
    p.loadImage(png, (err) => (err ? rej(err) : res(/ d="([^"]+)"/.exec(p.getPathTag())[1])));
  });

async function buildLogo() {
  const SCALE = 3;
  const src = load("logos-identidad/SG - LOGO.png");
  const m0 = await sharp(src).metadata();
  const W = m0.width * SCALE, H = m0.height * SCALE;
  const raw = await sharp(src).ensureAlpha().resize(W, H, { kernel: "lanczos3" }).raw().toBuffer();
  const maskS = Buffer.alloc(W * H, 255), maskG = Buffer.alloc(W * H, 255);
  let ar = 0, ag = 0, ab = 0, an = 0;
  const box = { s: [W, H, 0, 0], g: [W, H, 0, 0] };
  const grow = (b, x, y) => { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
  for (let i = 0; i < W * H; i++) {
    const r = raw[i * 4], g = raw[i * 4 + 1], b = raw[i * 4 + 2], a = raw[i * 4 + 3];
    if (a < 128) continue;
    const x = i % W, y = (i / W) | 0;
    if (r > 160 && b < 120) { maskG[i] = 0; grow(box.g, x, y); if (a === 255 && r > 240) { ar += r; ag += g; ab += b; an++; } }
    else if (r < 120) { maskS[i] = 0; grow(box.s, x, y); }
  }
  const toPng = (mask) => sharp(mask, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
  const [dS, dG] = await Promise.all([tracePath(await toPng(maskS)), tracePath(await toPng(maskG))]);
  const hex = (v) => Math.round(v / an).toString(16).padStart(2, "0");
  const amber = `#${hex(ar)}${hex(ag)}${hex(ab)}`;
  fs.writeFileSync(
    path.join(GEN, "logo.ts"),
    `// Generated by scripts/build-assets.mjs from "SG - LOGO.png". Do not edit.\n` +
      `export const LOGO = ${JSON.stringify({ w: W, h: H, amber, boxS: box.s, boxG: box.g, s: dS, g: dG })} as const;\n`
  );
  // favicon + social image
  const mark = (fillS) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${dS}" fill="${fillS}" fill-rule="evenodd"/><path d="${dG}" fill="${amber}" fill-rule="evenodd"/></svg>`);
  const icon = async (size) => {
    const inner = await sharp(mark("#222222")).resize({ width: Math.round(size * 0.74) }).png().toBuffer();
    const plate = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#f4efe6"/></svg>`);
    return sharp(plate).composite([{ input: inner, gravity: "centre" }]).png().toBuffer();
  };
  fs.writeFileSync(path.join(ROOT, "app", "icon.png"), await icon(256));
  fs.writeFileSync(path.join(ROOT, "app", "apple-icon.png"), await icon(180));
  const ogMark = await sharp(mark("#f4efe6")).resize({ width: 520 }).png().toBuffer();
  const og = await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0b0b0c" } }).composite([{ input: ogMark, gravity: "centre" }]).jpeg({ quality: 88 }).toBuffer();
  write("og.jpg", og);
  console.log("logo ok", amber, box);
}

fs.mkdirSync(path.join(ROOT, "app"), { recursive: true });
await buildLogo();
await buildPersonal();
await buildScreens();
await buildCovers();
fs.writeFileSync(path.join(GEN, "images.json"), JSON.stringify(manifest, null, 2));
console.log("done");
