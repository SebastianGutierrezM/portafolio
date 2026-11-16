// The single editable array of projects. Images come from scripts/build-assets.mjs
// (content/generated/images.json). Texts describe what the screens show; add role, year,
// challenge and results here once confirmed.
import images from "./generated/images.json";
import type { Lang } from "./site";

type L = Record<Lang, string>;
export type Shot = { src: string; w: number; h: number; kind: string };
export type Project = {
  slug: string;
  title: string;
  /** Brand colour used for accents on the case study page */
  color: string;
  tagline: L;
  type: L;
  scope: L;
  intro: L;
  /** One caption per screen, same order as the pipeline output */
  captions: L[];
  cover: { src: string; w: number; h: number };
  screens: Shot[];
};

type Manifest = Record<string, { cover: Project["cover"]; screens: Shot[] }>;
const M = images as unknown as Manifest;

const base: Omit<Project, "cover" | "screens">[] = [
  {
    slug: "bizp",
    title: "Bizp",
    color: "#0a66bd",
    tagline: { es: "IA para planes de negocio", en: "AI for business plans" },
    type: { es: "UX/UI · Identidad", en: "UX/UI · Identity" },
    scope: { es: "Aplicación web, landing e identidad de marca", en: "Web app, landing page and brand identity" },
    intro: {
      es: "Bizp es una herramienta de inteligencia artificial que acompaña la creación de un plan de negocio. La interfaz convierte un documento largo en una conversación guiada: progreso por capítulos a la izquierda, chat al centro y la vista previa del plan a la derecha.",
      en: "Bizp is an artificial intelligence tool that guides the creation of a business plan. The interface turns a long document into a guided conversation: chapter progress on the left, chat in the centre and the plan preview on the right.",
    },
    captions: [
      { es: "Espacio de trabajo: progreso, chat guiado y vista previa", en: "Workspace: progress, guided chat and preview" },
      { es: "Comentarios sobre el documento", en: "Comments on the document" },
      { es: "Historial de versiones", en: "Version history" },
      { es: "Landing del producto", en: "Product landing page" },
      { es: "Identidad aplicada: aviso exterior", en: "Applied identity: outdoor sign" },
      { es: "Identidad aplicada: sello", en: "Applied identity: badge" },
      { es: "Landing completa", en: "Full landing page" },
    ],
  },
  {
    slug: "coren",
    title: "CorenAI",
    color: "#1f5fa6",
    tagline: { es: "Pregúntale a tus datos", en: "Ask your data" },
    type: { es: "UX/UI · Identidad", en: "UX/UI · Identity" },
    scope: { es: "Aplicación web e identidad de marca", en: "Web app and brand identity" },
    intro: {
      es: "CorenAI es un asistente conversacional para consultar los datos de un negocio en lenguaje natural. El diseño es sobrio a propósito: lo importante es la pregunta. Las conversaciones se organizan por temas y las fuentes de datos se conectan paso a paso.",
      en: "CorenAI is a conversational assistant for querying business data in natural language. The design is deliberately quiet: the question is what matters. Conversations are organised by topic and data sources are connected step by step.",
    },
    captions: [
      { es: "Inicio: una sola pregunta al centro", en: "Home: a single question at the centre" },
      { es: "Conversación sobre ventas históricas", en: "Conversation about historical sales" },
      { es: "Conectar una fuente de datos", en: "Connecting a data source" },
      { es: "Conexión a una base SQL Server", en: "Connecting to a SQL Server database" },
      { es: "Temas y fuentes", en: "Topics and sources" },
    ],
  },
  {
    slug: "phylax",
    title: "Phylax",
    color: "#0d57ad",
    tagline: { es: "Recuerdos convertidos en aventura", en: "Memories turned into adventure" },
    type: { es: "UX/UI móvil", en: "Mobile UX/UI" },
    scope: { es: "Aplicación móvil", en: "Mobile app" },
    intro: {
      es: "Phylax es una app móvil que convierte relatos personales en una aventura ilustrada: personajes, un mapa por recorrer y memorias que se van guardando. Tipografía con serifa, azul profundo y dorado para que se sienta como un libro de cuentos de bolsillo.",
      en: "Phylax is a mobile app that turns personal stories into an illustrated adventure: characters, a map to travel and memories you keep along the way. Serif type, deep blue and gold make it feel like a pocket storybook.",
    },
    captions: [
      { es: "Ingreso", en: "Sign in" },
      { es: "Personaje", en: "Character" },
      { es: "Memoria de diez minutos", en: "Ten-minute memory" },
      { es: "Personaje", en: "Character" },
      { es: "Personaje", en: "Character" },
      { es: "Camino de memorias", en: "Memory path" },
      { es: "Mapa", en: "Map" },
      { es: "Elección de guía", en: "Choosing a guide" },
    ],
  },
  {
    slug: "nexus",
    title: "Nexus",
    color: "#4027c4",
    tagline: { es: "Analítica de redes sociales", en: "Social media analytics" },
    type: { es: "UX/UI · Tableros", en: "UX/UI · Dashboards" },
    scope: { es: "Plataforma web y tableros", en: "Web platform and dashboards" },
    intro: {
      es: "Nexus reúne en un solo lugar la analítica de varias redes sociales. Del ingreso a los tableros, cada pantalla responde una pregunta concreta: a qué red entrar, cómo se comporta la audiencia y qué contenido funciona.",
      en: "Nexus brings the analytics of several social networks into one place. From sign-in to dashboards, each screen answers one question: which network to open, how the audience behaves and which content works.",
    },
    captions: [
      { es: "Ingreso", en: "Sign in" },
      { es: "Selección de red social", en: "Choosing a social network" },
      { es: "Tablero de interacciones", en: "Interactions dashboard" },
      { es: "Tablero de impacto de audiencia", en: "Audience impact dashboard" },
      { es: "Perfil de audiencia con mapa", en: "Audience profile with map" },
    ],
  },
  {
    slug: "upit",
    title: "UPIT",
    color: "#d9703e",
    tagline: { es: "Seguimiento de proyectos de infraestructura", en: "Infrastructure project tracking" },
    type: { es: "UX/UI · Dashboard", en: "UX/UI · Dashboard" },
    scope: { es: "Plataforma web", en: "Web platform" },
    intro: {
      es: "Una plataforma para planear y seguir proyectos de infraestructura de transporte: avance físico y financiero, presupuesto y un mapa que ubica cada obra en el territorio. El trabajo visual fue ordenar muchos indicadores sin perder la vista general.",
      en: "A platform to plan and track transport infrastructure projects: physical and financial progress, budget and a map that places each project in the territory. The visual work was to organise many indicators without losing the overview.",
    },
    captions: [
      { es: "Inicio: indicadores, avance y mapa", en: "Home: indicators, progress and map" },
      { es: "Ingreso", en: "Sign in" },
    ],
  },
  {
    slug: "jerico",
    title: "Jerico",
    color: "#27407f",
    tagline: { es: "Identidad de marca", en: "Brand identity" },
    type: { es: "Branding", en: "Branding" },
    scope: { es: "Logo, manual de marca y aplicaciones", en: "Logo, brand book and applications" },
    intro: {
      es: "Sistema de identidad para Jerico: un símbolo circular en movimiento, una paleta de azul y rojo y su aplicación en fachada, oficina, uniformes y piezas de uso diario.",
      en: "Identity system for Jerico: a circular symbol in motion, a blue and red palette and its application on façades, offices, uniforms and everyday pieces.",
    },
    captions: [
      { es: "Aviso exterior", en: "Outdoor sign" },
      { es: "Logo", en: "Logo" },
      { es: "Sala de juntas", en: "Meeting room" },
      { es: "Fachada", en: "Storefront" },
      { es: "Vasos", en: "Cups" },
      { es: "Uniformes", en: "Uniforms" },
      { es: "Versión en negativo", en: "Reversed version" },
      { es: "Grabado en madera", en: "Wood engraving" },
    ],
  },
];

export const PROJECTS: Project[] = base.map((p) => ({ ...p, cover: M[p.slug].cover, screens: M[p.slug].screens }));
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

const personal = (images as unknown as { _personal: Record<string, { src: string; w: number; h: number }> })._personal;
export const PERSONAL = personal;
