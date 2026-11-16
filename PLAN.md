# Portafolio Sebastián Gutiérrez Martín — Plan maestro

> Estado: **v1 construida** (14 nov 2026). El sitio corre en local; falta tu revisión de textos y publicar.

## 0. Estado actual

**Hecho**
- Sitio completo en Next.js: inicio en 3 actos + 6 casos de estudio, en **español (`/es`) e inglés (`/en`)**. La raíz `/` redirige según el idioma del navegador.
- **Tema claro y oscuro automático** según el dispositivo (sin interruptor).
- Cinta curva 3D (scroll, arrastre, teclado, respaldo sin WebGL) y telón de persianas hacia el contacto.
- Contenido ceñido al CV: perfil, experiencia, formación, certificaciones, herramientas y contacto.
- Imágenes optimizadas y **anonimizadas** (nombres, correos, avatares y logo del cliente en Nexus tapados).

**Decisiones que cambiaron respecto al plan de abajo**
- CSS Modules en vez de Tailwind (cada efecto necesita estilos aislados; menos dependencias).
- Los casos de estudio siguen el tema del dispositivo, no van siempre en marfil.
- El carrete curvo (prompt 1) no se usó.
- Si el sistema del visitante pide «reducir movimiento», el sitio se muestra en versión calmada y ofrece un botón para activar las animaciones.

**Pendiente de ti**
1. Confirmar que puedes mostrar públicamente Bizp, CorenAI, Phylax, Nexus y UPIT.
2. Revisar los textos de cada proyecto en `content/projects.ts`: describen lo que se ve en pantalla; faltan tu rol, año, reto y resultado.
3. Confirmar el título de INCAP en español (en `content/site.ts` quedó «Comunicación Gráfica y Publicitaria», sin nivel).
4. Dominio y publicación en Vercel.

---

## 1. Concepto: «La sala»

El sitio no es una página con secciones, es **una función en tres actos dentro de un escenario oscuro**.
Tu marca ya lo trae: **grafito** (la sala apagada) + **ámbar** (la luz). Todo el sitio juega a eso: la luz ámbar
solo aparece donde hay algo que mirar.

| Acto | Qué cuenta | Cómo se siente | Pieza estrella |
|---|---|---|---|
| **I. Quién** | Presentación + manifiesto | Tipografía gigante, el monograma SG se arma solo | Monograma que se construye y revela tu foto |
| **II. Qué hago** | 6 proyectos | Hojas que pasan en una cinta curva 3D | **Cinta curva (ribbon)**, la animación que más te gustó |
| **III. Hablemos** | Contacto | Las persianas diagonales se cierran en ámbar y la sala se «enciende» | **Transición de persianas** que lleva a un contacto en ámbar |

Hilo conductor: **del diseño gráfico a la interfaz**. Vienes de comunicación gráfica y hoy haces UX/UI.
El sitio lo demuestra sin decirlo: lo gráfico (tipografía, identidad) abre, lo de producto (interfaces) es el centro.

### Cómo se reparten las 3 animaciones que trajiste

| Prompt | Uso propuesto | Por qué |
|---|---|---|
| **Cinta curva** (ribbon negro con piso de grilla) | **Sección Proyectos (Acto II)**, protagonista | Es tu favorita y encaja con la sala oscura |
| **Persianas diagonales** (shutters) | **Transición Proyectos → Contacto** (Acto II → III), con colores de marca | Necesita ir *entre dos secciones*; es el «telón» |
| **Carrete curvo** (coil sobre papel) | ❓ Opcional, fase 2: una sección «Identidad / Branding» en papel claro, o nada | Dos escenas WebGL pesan; mejor validar primero la cinta |

> Ajuste importante a la cinta: en el sitio completo **el scroll de la página mueve la cinta** (sección fija con
> recorrido de scroll), y el arrastre sigue libre. Así el usuario nunca queda «atrapado» en la sección.
> Las fórmulas de curva, sombreado y suavizado del prompt se respetan tal cual.

---

## 2. Arquitectura de contenido

```
/                     Home: una sola función en 3 actos
  ├─ 00  Intro        Monograma SG se arma (≤1.5 s, se salta con scroll)
  ├─ 01  Hero         Nombre + rol + foto revelada
  ├─ 02  Manifiesto   Texto que se ilumina en ámbar al hacer scroll
  ├─ 03  Disciplinas  4 oficios; al pasar el cursor aparece un artefacto real
  ├─ 04  Proyectos    Cinta curva 3D con 6 proyectos
  ├─ 05  Telón        Persianas diagonales (grafito/ámbar)
  └─ 06  Contacto     Sala encendida en ámbar
/proyectos/[slug]     Caso de estudio (6 páginas, misma plantilla)
/404                  Sala vacía con humor («Esta escena se cortó en edición»)
CV                    PDF descargable (no página)
```

### 01 · Hero
- **Titular** (gigante, 2 líneas): `Sebastián Gutiérrez` / `diseña interfaces que se entienden.`
  (❓ o tu propia frase; propongo 3 opciones abajo)
- Subtítulo corto: *UX/UI Designer · Bogotá · remoto*
- Animación: la **S grafito** entra desde la izquierda y la **G ámbar** gira hasta encajar. El hueco de la G
  funciona como ventana que deja ver tu foto, y luego se abre a pantalla completa.
- Sin menú tradicional: solo el monograma SG arriba a la izquierda y un botón «Hablemos» arriba a la derecha.

Opciones de titular:
1. «Diseño interfaces que se entienden a la primera.»
2. «Vengo del diseño gráfico. Ahora diseño cómo se usan las cosas.»
3. «Buen diseño. Otras perspectivas.» (guiño al prompt del carrete)

### 02 · Manifiesto (sobre mí)
Un párrafo grande de 3–4 líneas. Al hacer scroll, cada palabra pasa de gris a blanco y las clave se encienden en ámbar.
Borrador (para que lo ajustes con tu voz):

> «Empecé en la **comunicación gráfica**: tipografía, color, marcas. Hoy diseño **producto digital**: flujos,
> sistemas y pantallas que la gente usa todos los días. En **BICODE** llevo desde 2021 convirtiendo ideas
> complejas, de IA a datos públicos, en **interfaces claras**.»

Debajo, una **línea de tiempo horizontal mínima**: 2021 BICODE → IQ Outsourcing → hoy. ❓ Faltan fechas y logros.

### 03 · Disciplinas
Lista tipográfica de 4 renglones gigantes. Al pasar el cursor por cada uno aparece flotando un artefacto **real tuyo**:

| Disciplina | Artefacto que aparece |
|---|---|
| UX/UI de producto | Pantalla de Bizp |
| Sistemas y dashboards | Mapa de UPIT |
| Identidad de marca | Logo Jericó |
| Web y motion | Clip corto ❓ (si tienes) |

En móvil: cada renglón se toca y muestra el artefacto debajo.

### 04 · Proyectos: la cinta
6 tarjetas (el prompt pide exactamente 6, y tienes 6 proyectos reales):

| # | Proyecto | Qué es | Tipo | Material que hay |
|---|---|---|---|---|
| 1 | **Bizp** | Plataforma con IA que guía la creación de planes de negocio | UX/UI + identidad | 8 pantallas + brandbook |
| 2 | **CorenAI** | Asistente de IA para consultar datos del negocio | UX/UI + identidad | 9 pantallas + brandbook |
| 3 | **Phylax** | App móvil de escritura y narrativa personal | UX/UI móvil | 20 pantallas |
| 4 | **Nexus** | Plataforma social: registro y verificación | UX/UI web | 6 pantallas (carpeta `cgr`) |
| 5 | **UPIT** | Gestión y seguimiento de proyectos públicos con mapa | Dashboard / BI UI | 2 pantallas + PDFs |
| 6 | **Jericó** | Identidad de marca completa | Branding | Brandbook + 15 mockups |

(Extra posible: presentaciones de BICODE.)

- Cada tarjeta lleva una **portada compuesta** 16:10 (pantallas en composición sobre el color del proyecto),
  con etiqueta pintada en la textura abajo a la izquierda: `Bizp — IA para emprender`.
- Al tocar la tarjeta central se abre su caso de estudio.
- Fondo negro con piso de grilla tenue, como pide el prompt.

### 05 · Telón (persianas)
- Recorrido de scroll de 400svh, grilla diagonal 4×3 (escritorio) / 3×4 (móvil), tal como el prompt.
- **Color principal: ámbar `#FFA400`** (el que se asienta), **acento: marfil `#F4EFE6`** (el que pasa).
- Pantalla base: el final de la cinta (negro). Pantalla final: el contacto en ámbar.

### 06 · Contacto
Fondo ámbar y tipografía grafito gigante:

```
¿HABLAMOS?
```
- **Email gigante** que se copia al tocarlo («Copiado. Te leo pronto.»).
- **Compositor de mensaje** en vez de formulario: eliges chips (`App` · `Web` · `Marca` · `Dashboard`) y
  (`Ya` · `Este mes` · `Explorando`), y se arma un mensaje que abre en **WhatsApp** o **correo**. No hace falta backend.
- Reloj vivo: «Son las 10:42 p. m. en Bogotá. Respondo en menos de 24 h.»
- LinkedIn · Behance/Dribbble ❓ · Descargar CV.

### Caso de estudio (`/proyectos/[slug]`)
Plantilla editorial sobre **marfil** (contraste con la sala oscura: «se prenden las luces» al entrar):
1. Portada: nombre gigante + pantalla principal
2. Ficha: rol · año · duración · herramientas · equipo
3. El reto (2–3 líneas)
4. Proceso (3–4 pasos con imagen)
5. Pantallas clave (galería con scroll horizontal)
6. Resultado / qué aprendí
7. «Siguiente proyecto»: la portada del siguiente, gigante, que al hacer scroll te lleva a él

---

## 3. Sistema visual

### Color (de tu logo)
| Token | Hex | Uso |
|---|---|---|
| `--stage` | `#0B0B0C` | Fondo de la sala (Actos I–II) |
| `--graphite` | `#222222` | Grafito del logo, texto sobre claro |
| `--amber` | `#FFA400` ❓ confirmar del `.ai` | Luz: acentos, contacto, foco |
| `--ivory` | `#F4EFE6` | Casos de estudio, acento del telón |
| `--mist` | `#8A8A8E` | Texto secundario |

Regla: el ámbar ocupa **menos del 10 %** de cualquier pantalla, excepto en Contacto, donde lo llena todo.

### Tipografía
| Rol | Fuente | Licencia |
|---|---|---|
| Display | **Montserrat** 800–900, tracking −4 % (la de tu logo) | OFL, gratis |
| Contraste editorial | **Instrument Serif** itálica, para palabras sueltas del manifiesto | OFL, gratis |
| Datos / fichas | **JetBrains Mono** 400 | OFL, gratis |

Escala fluida: titulares de `clamp(3.5rem, 11vw, 12rem)`, cuerpo de 18–20 px.

### Movimiento
- Una sola curva de easing en todo el sitio para lo que no especifican los prompts: `cubic-bezier(.2,.7,.1,1)`.
- Todo lo de scroll se **deriva del progreso** (reversible), sin animaciones por tiempo que «se disparen».
- `prefers-reduced-motion`: sin cinta animada (grilla estática), sin telón (corte directo) y sin intro.
- Cursor: el normal. Nada de cursores personalizados que estorben.

---

## 4. Stack técnico

| Pieza | Elección | Motivo |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Ya lo usaste; rutas para casos de estudio, SEO, imágenes |
| Estilos | **Tailwind v4** + CSS Modules para las secciones animadas | Tokens globales; CSS aislado en efectos |
| 3D | **Three.js** directo (sin R3F) en un componente cliente | Los prompts son shaders y geometría a mano |
| Scroll | Nativo (sin secuestro), un `requestAnimationFrame` por efecto | Lo exigen los prompts |
| Contenido | `content/projects.ts` (un solo arreglo editable) | Sin CMS hasta que haga falta |
| Imágenes | WebP/AVIF a 3 tamaños, generadas con `sharp` | Las pantallas pesan hasta 7680 px |
| Hosting | **Vercel** + tu dominio ❓ (`sgutierrezm.com`?) | Gratis y con deploy en cada push |
| Analítica | Vercel Analytics o Plausible, sin cookies | Sin banner de cookies |

Presupuesto de rendimiento: LCP < 2.5 s en 4G, JS inicial < 200 KB (Three.js se carga solo al acercarse a Proyectos).

---

## 5. Plan de ejecución

| Fase | Entregable | Depende de ti |
|---|---|---|
| **F0 · Contenido** | Textos finales, datos de cada proyecto, permisos | ✅ Sí, ver lista abajo |
| **F1 · Base** | Proyecto Next.js, tokens, fuentes, pipeline de imágenes, `projects.ts` | No |
| **F2 · Portadas** | 6 portadas 16:10 compuestas con tus pantallas (anonimizadas) | Aprobar estilo |
| **F3 · Acto I** | Intro con monograma, hero, manifiesto, disciplinas | Aprobar titular |
| **F4 · Acto II** | Cinta curva 3D + respaldo sin WebGL + accesibilidad | No |
| **F5 · Casos** | Plantilla + 6 casos de estudio | Textos de F0 |
| **F6 · Acto III** | Telón de persianas + contacto | Canales de contacto |
| **F7 · Pulido** | Móvil/tablet, reduced motion, Lighthouse, OG images, SEO, 404 | No |
| **F8 · Lanzamiento** | Deploy en Vercel + dominio | Acceso al dominio |

Orden recomendado para ver algo pronto: **F1 → F2 → F4** (la cinta con tus proyectos reales es lo más
impactante y valida el concepto), luego F3, F6, F5, F7 y F8.

---

## 6. Lo que necesito de ti (F0)

**Imprescindible**
1. ❓ **Idioma**: ¿solo español, solo inglés, o ambos con selector? (Mi recomendación: ES + EN, porque buscas remoto.)
2. ❓ **Permisos/NDA**: ¿puedes mostrar públicamente Bizp, CorenAI, Phylax, Nexus y UPIT? Son de clientes de BICODE.
   Ojo: las pantallas muestran **nombres y correos reales** (p. ej., usuarios de ejemplo de bicode.co).
   Los voy a **anonimizar** en las portadas, salvo que me digas lo contrario.
3. Por cada proyecto: **tu rol, año, el reto en 1 frase y 1 resultado** (aunque sea cualitativo).
4. **Canales de contacto**: email real (el sitio anterior tenía uno de ejemplo), WhatsApp, LinkedIn, Behance/Dribbble.
5. **CV en PDF** actualizado.

**Deseable**
6. Titular del hero (elige una opción de la sección 2 o escribe la tuya).
7. Experiencia: empresas, fechas y 1 logro por cada una.
8. Si tienes **videos o clips** de prototipos (motion), suman muchísimo en Disciplinas y casos.
9. ¿Usamos el carrete curvo (prompt 1) para una sección de Branding, o lo dejamos fuera?

---

## 7. Fuera de alcance (a propósito)
- Blog, página de servicios con precios y testimonios inventados (el sitio anterior los tenía de relleno; mejor nada que falso).
- Formulario con backend, CMS y modo claro/oscuro con interruptor (la sala *es* el tema).
- Los elementos de demo de los prompts: modal de vista previa, «Copy prompt», `?gallery`, mensajes al iframe padre.
