import Link from "next/link";

// Rendered inside the [lang] layout. The language isn't available here, so it shows both.
export default function NotFound() {
  return (
    <main id="main" style={{ minHeight: "100svh", display: "grid", placeContent: "center", gap: 20, padding: "0 var(--gutter)" }}>
      <p className="mono" style={{ color: "var(--muted)" }}>404</p>
      <h1 style={{ fontSize: "clamp(2.4rem, 8vw, 7rem)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "-0.055em", maxWidth: "12em" }}>
        Esta escena se cortó en edición.
      </h1>
      <p style={{ color: "var(--muted)" }}>This scene was cut in the edit.</p>
      <p style={{ display: "flex", gap: 24, fontWeight: 700 }}>
        <Link href="/es">← Inicio</Link>
        <Link href="/en">← Home</Link>
      </p>
    </main>
  );
}
