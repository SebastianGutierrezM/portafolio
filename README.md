# Portafolio — Sebastián Gutiérrez Martín

Sitio personal en Next.js (App Router) + TypeScript + Three.js. Español en `/es`, inglés en `/en`.
El tema claro u oscuro sigue al dispositivo.

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Textos del sitio (ES/EN), datos de contacto, herramientas | `content/site.ts` |
| Proyectos: nombre, descripción, pies de foto | `content/projects.ts` |
| Colores y tema claro/oscuro | `app/globals.css` (bloque `:root`) |
| Qué pantallas se usan y qué zonas se tapan | `scripts/build-assets.mjs` |
| CV descargable | `public/cv/Sebastian_Gutierrez_CV.pdf` |

## Imágenes

Los originales viven en la carpeta superior (`../proyectos UX`, `../branding`, `../logos-identidad`, …).
`npm run assets` los lee y genera en `public/img` las versiones optimizadas, las portadas de la cinta,
el logo vectorizado (`content/generated/logo.ts`) y el favicon. Vuelve a correrlo cuando cambies una pantalla.

## Animaciones

- `components/Ribbon.tsx`: cinta curva 3D de proyectos. El scroll de la página la mueve; también arrastre, flechas e Inicio.
- `components/Curtain.tsx`: persianas diagonales entre Proyectos y Contacto.
- Movimiento reducido: `public/motion-init.js` pone `data-motion` en `<html>`. Para forzar un modo al probar:
  `?motion=full` o `?motion=reduce` en la URL.

## Publicar

Funciona tal cual en Vercel. Define `NEXT_PUBLIC_SITE_URL` con el dominio final para las URLs de redes sociales.
