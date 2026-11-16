// All site copy lives here. Facts (roles, dates, schools, tools, contact) come from the CV;
// don't add claims that aren't in it.

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export const CONTACT = {
  email: "sevargasm@gmail.com",
  whatsappHandle: "@sebas.vargasm",
  phoneDisplay: "+57 300 702 1081",
  phoneE164: "573007021081",
  linkedin: "https://www.linkedin.com/in/sebastian-gutierrez-martin/",
  cv: "/cv/Sebastian_Gutierrez_CV.pdf",
  city: "Bogotá, Colombia",
  timeZone: "America/Bogota",
} as const;

export const TOOLS = [
  "Figma",
  "Suite de Adobe",
  "WordPress",
  "Motion Graphics",
  "After Effects",
  "UX / UI",
  "Premiere",
  "Web Design",
] as const;

/** Manifesto: plain strings are words; { k } marks a highlighted phrase. */
export type ManifestoPart = string | { k: string };

type Job = { years: string; role: string; org: string; kind: string; points: string[] };
type Study = { years: string; title: string; org: string };
type Discipline = { name: string; text: string; image: "ux" | "brand" | "web" | "bi" | "social" };

export type Dict = {
  meta: { title: string; description: string };
  nav: { talk: string; home: string; skip: string };
  hero: { eyebrow: string; first: string; last: string; lead: string; scroll: string; photoAlt: string };
  manifesto: { label: string; parts: ManifestoPart[] };
  path: {
    label: string; title: string; jobs: Job[];
    eduLabel: string; studies: Study[];
    certLabel: string; certOrg?: string; certs: { date: string; name: string }[];
    langLabel?: string; langs?: string; toolsLabel: string;
  };
  disciplines: { label: string; title: string; items: Discipline[] };
  work: { label: string; title: string; hint: string; open: string; center: string; of: string; listLabel: string };
  curtain: { line1: string; line2: string; skip: string };
  contact: {
    title: string; photoAlt: string; lead: string; copy: string; copied: string;
    composerLabel: string; needLabel: string; needs: { id: string; chip: string; phrase: string }[];
    whenLabel: string; whens: { id: string; chip: string; phrase: string }[];
    message: (need: string, when: string) => string; subject: string;
    whatsapp: string; mail: string; clock: string; linkedin: string; cv: string; top: string; rights: string;
  };
  project: { back: string; scope: string; type: string; next: string; index: string; screens: string };
  notFound: { title: string; text: string; cta: string };
};

const es: Dict = {
  meta: {
    title: "Sebastián Gutiérrez Martín — Diseñador UX/UI, de marca y web",
    description:
      "Portafolio de Sebastián Gutiérrez Martín, diseñador UX/UI, de marca y web en Bogotá. Prototipos de sitios y aplicaciones, branding, WordPress y reportes en Power BI.",
  },
  nav: { talk: "Hablemos", home: "Inicio", skip: "Saltar al contenido" },
  hero: {
    eyebrow: "UX/UI · Branding · Web — Bogotá, Colombia",
    first: "Sebastián",
    last: "Gutiérrez",
    lead: "Diseño interfaces, marcas y sitios web.",
    scroll: "Desliza",
    photoAlt: "Retrato de Sebastián Gutiérrez Martín",
  },
  manifesto: {
    label: "Perfil",
    parts: [
      "Soy", { k: "diseñador UX/UI" }, "con", "experiencia", "en", "prototipos", "y", "mock-ups", "para",
      "sitios", "web", "y", "aplicaciones.", "Vengo", "de", "la", { k: "comunicación gráfica" }, "y", "por", "eso",
      "también", "hago", { k: "branding" }, "y", "diseño", "corporativo.", "Trabajo", "en", "Figma", "y", "la",
      "suite", "de", "Adobe,", "construyo", "sitios", "en", { k: "WordPress" }, "y", "tengo", "formación",
      "front-end", "en", "React", "y", "JavaScript.", "Hoy", "estudio", { k: "diseño digital." },
    ],
  },
  path: {
    label: "Recorrido",
    title: "Dónde he trabajado",
    jobs: [
      {
        years: "2023 — hoy", role: "Diseñador Gráfico", org: "BICODE", kind: "Tiempo completo · Bogotá",
        points: [
          "Motion graphics, edición de video y animación para campañas y medios digitales",
          "Creación de contenido visual y piezas multimedia con modelos de inteligencia artificial generativa",
          "Prototipado, interfaces interactivas y desarrollo ágil asistido por herramientas de código e IA (Codex, Claude Code)",
          "Creación de múltiples marcas con su respectivo branding y sistemas gráficos",
          "Diseño y desarrollo de sitios en WordPress",
          "Implementación de diseño en interfaces (UI) y reportes de Power BI",
        ],
      },
      { years: "2023", role: "Tutor de inglés", org: "Colegio Luis Concha Córdoba", kind: "Freelance · Bogotá", points: [] },
      {
        years: "2021 — 2023", role: "Diseñador Gráfico", org: "BICODE", kind: "Tiempo completo · Bogotá",
        points: [
          "Creación de múltiples marcas con su respectivo branding",
          "Diseño y desarrollo de sitios en WordPress",
          "Prototipos y mock-ups para sitios web y aplicaciones (UI)",
          "Implementación de diseño en reportes de Power BI",
          "Plantillas para documentación de proyectos",
          "Diseño gráfico de uso corporativo",
        ],
      },
      {
        years: "2021", role: "Diseñador Gráfico Junior", org: "IQ Outsourcing", kind: "Tiempo completo · Bogotá",
        points: [
          "Piezas gráficas para comunicaciones en distintos medios",
          "Desarrollo y diseño de cursos de formación e-learning",
          "Plantillas para documentación corporativa",
        ],
      },
    ],
    eduLabel: "Formación",
    studies: [
      { years: "2024 — hoy", title: "Profesional en Diseño Digital", org: "Politécnico Grancolombiano" },
      { years: "2019 — 2021", title: "Comunicación Gráfica y Publicitaria", org: "INCAP" },
      { years: "2018", title: "Animación, primer semestre", org: "Universidad Jorge Tadeo Lozano" },
    ],
    certLabel: "Certificaciones",
    certs: [
      { date: "Oct 2023", name: "Oracle Next Education Program F2 T5 Front-end" },
      { date: "Oct 2023", name: "React Training G5 - ONE" },
      { date: "Sep 2023", name: "Front End Training G5 - ONE" },
      { date: "May 2023", name: "Programming Training G5 - ONE" },
    ],
    toolsLabel: "Herramientas",
  },
  disciplines: {
    label: "Qué hago",
    title: "Cinco oficios, un mismo criterio",
    items: [
      { name: "Interfaces", text: "UX/UI, prototipos y mock-ups para sitios y aplicaciones", image: "ux" },
      { name: "Marcas", text: "Creación de marcas con su branding completo", image: "brand" },
      { name: "Sitios web", text: "Diseño y desarrollo en WordPress", image: "web" },
      { name: "Reportes", text: "Diseño de reportes en Power BI", image: "bi" },
      { name: "Piezas", text: "Gráfica corporativa y contenido para redes", image: "social" },
    ],
  },
  work: {
    label: "Proyectos",
    title: "Trabajo seleccionado",
    hint: "Desliza o arrastra para explorar",
    open: "Abrir proyecto",
    center: "Centrar proyecto",
    of: "de",
    listLabel: "Proyectos",
  },
  curtain: { line1: "¿El próximo", line2: "es el tuyo?", skip: "Saltar la animación e ir a contacto" },
  contact: {
    title: "Hablemos.",
    photoAlt: "Sebastián Gutiérrez sonriendo en su puesto de trabajo",
    lead: "Escríbeme directo. Toca el correo para copiarlo.",
    copy: "Copiar correo",
    copied: "Correo copiado",
    composerLabel: "O arma el mensaje en dos toques",
    needLabel: "Necesito",
    needs: [
      { id: "ui", chip: "Una interfaz", phrase: "el diseño de una interfaz" },
      { id: "web", chip: "Un sitio web", phrase: "un sitio web" },
      { id: "brand", chip: "Una marca", phrase: "una marca" },
      { id: "bi", chip: "Un reporte", phrase: "el diseño de un reporte en Power BI" },
      { id: "other", chip: "Otra cosa", phrase: "ayuda con un proyecto de diseño" },
    ],
    whenLabel: "Para",
    whens: [
      { id: "now", chip: "Ya", phrase: "lo antes posible" },
      { id: "month", chip: "Este mes", phrase: "este mes" },
      { id: "calm", chip: "Sin afán", phrase: "sin afán" },
    ],
    message: (need, when) => `Hola Sebastián, vi tu portafolio. Necesito ${need}, ${when}. ¿Hablamos?`,
    subject: "Proyecto de diseño",
    whatsapp: "Enviar por WhatsApp",
    mail: "Enviar por correo",
    clock: "En Bogotá son las",
    linkedin: "LinkedIn",
    cv: "Descargar CV",
    top: "Volver arriba",
    rights: "Diseñado en Bogotá",
  },
  project: { back: "Todos los proyectos", scope: "Alcance", type: "Tipo", next: "Siguiente proyecto", index: "Proyecto", screens: "Pantallas" },
  notFound: { title: "Esta escena se cortó en edición.", text: "La página que buscas no existe o cambió de lugar.", cta: "Volver al inicio" },
};

const en: Dict = {
  meta: {
    title: "Sebastián Gutiérrez Martín — UX/UI, Branding & Web Designer",
    description:
      "Portfolio of Sebastián Gutiérrez Martín, UX/UI, branding and web designer based in Bogotá. Prototypes for websites and apps, branding, WordPress and Power BI report design.",
  },
  nav: { talk: "Let's talk", home: "Home", skip: "Skip to content" },
  hero: {
    eyebrow: "UX/UI · Branding · Web — Bogotá, Colombia",
    first: "Sebastián",
    last: "Gutiérrez",
    lead: "I design interfaces, brands and websites.",
    scroll: "Scroll",
    photoAlt: "Portrait of Sebastián Gutiérrez Martín",
  },
  manifesto: {
    label: "Profile",
    parts: [
      "I'm", "a", { k: "UX/UI designer" }, "with", "experience", "in", "prototyping", "and", "mock-up", "design",
      "for", "websites", "and", "applications.", "I", "come", "from", { k: "graphic communication," }, "so", "I",
      "also", "do", { k: "branding" }, "and", "corporate", "design.", "I", "work", "in", "Figma", "and", "the",
      "Adobe", "suite,", "build", "sites", "in", { k: "WordPress" }, "and", "have", "front-end", "training", "in",
      "React", "and", "JavaScript.", "Currently", "studying", { k: "digital design." },
    ],
  },
  path: {
    label: "Path",
    title: "Where I've worked",
    jobs: [
      {
        years: "2023 — now", role: "Graphic Designer", org: "BICODE", kind: "Full-time · Bogotá",
        points: [
          "Motion graphics, video editing and animation for digital campaigns and social media",
          "Visual and multimedia content creation leveraging generative AI models",
          "Prototyping, interactive interfaces and agile web development assisted by AI coding tools (Codex, Claude Code)",
          "Brand creation with comprehensive identity systems and branding guidelines",
          "Design and development of WordPress websites",
          "User interface design (UI) and design implementation in Power BI reports",
        ],
      },
      { years: "2023", role: "English Tutor", org: "Luis Concha Córdoba School", kind: "Freelance · Bogotá", points: [] },
      {
        years: "2021 — 2023", role: "Graphic Designer", org: "BICODE", kind: "Full-time · Bogotá",
        points: [
          "Creation of multiple brands with their respective branding",
          "Design and development of WordPress websites",
          "Prototyping and mock-up design for websites and applications (UI)",
          "Design implementation in Power BI reports",
          "Templates for project documentation",
          "Graphic design for corporate use",
        ],
      },
      {
        years: "2021", role: "Junior Graphic Designer", org: "IQ Outsourcing", kind: "Full-time · Bogotá",
        points: [
          "Design of graphic pieces for communications across different media",
          "Development and design of e-learning training courses",
          "Templates for corporate documentation",
        ],
      },
    ],
    eduLabel: "Education",
    studies: [
      { years: "2024 — now", title: "Professional Bachelor's in Digital Design", org: "Politécnico Grancolombiano" },
      { years: "2019 — 2021", title: "Associate Degree in Graphic and Advertising Communication", org: "INCAP" },
      { years: "2018", title: "Animation, first semester", org: "Universidad Jorge Tadeo Lozano" },
    ],
    certLabel: "Certifications",
    certs: [
      { date: "Oct 2023", name: "Oracle Next Education Program F2 T5 Front-end" },
      { date: "Oct 2023", name: "React Training G5 - ONE" },
      { date: "Sep 2023", name: "Front End Training G5 - ONE" },
      { date: "May 2023", name: "Programming Training G5 - ONE" },
    ],
    toolsLabel: "Tools",
  },
  disciplines: {
    label: "What I do",
    title: "Five crafts, one eye",
    items: [
      { name: "Interfaces", text: "UX/UI, prototypes and mock-ups for websites and apps", image: "ux" },
      { name: "Brands", text: "Brand creation with complete branding", image: "brand" },
      { name: "Websites", text: "Design and development in WordPress", image: "web" },
      { name: "Reports", text: "Power BI report design", image: "bi" },
      { name: "Pieces", text: "Corporate graphics and social media content", image: "social" },
    ],
  },
  work: {
    label: "Projects",
    title: "Selected work",
    hint: "Scroll or drag to explore",
    open: "Open project",
    center: "Center project",
    of: "of",
    listLabel: "Projects",
  },
  curtain: { line1: "Is yours", line2: "next?", skip: "Skip the animation and go to contact" },
  contact: {
    title: "Let's talk.",
    photoAlt: "Sebastián Gutiérrez smiling at his desk",
    lead: "Write to me directly. Tap the email to copy it.",
    copy: "Copy email",
    copied: "Email copied",
    composerLabel: "Or build the message in two taps",
    needLabel: "I need",
    needs: [
      { id: "ui", chip: "An interface", phrase: "an interface design" },
      { id: "web", chip: "A website", phrase: "a website" },
      { id: "brand", chip: "A brand", phrase: "a brand" },
      { id: "bi", chip: "A report", phrase: "a Power BI report design" },
      { id: "other", chip: "Something else", phrase: "help with a design project" },
    ],
    whenLabel: "For",
    whens: [
      { id: "now", chip: "Now", phrase: "as soon as possible" },
      { id: "month", chip: "This month", phrase: "this month" },
      { id: "calm", chip: "No rush", phrase: "with no rush" },
    ],
    message: (need, when) => `Hi Sebastián, I saw your portfolio. I need ${need}, ${when}. Can we talk?`,
    subject: "Design project",
    whatsapp: "Send via WhatsApp",
    mail: "Send via email",
    clock: "In Bogotá it's",
    linkedin: "LinkedIn",
    cv: "Download CV",
    top: "Back to top",
    rights: "Designed in Bogotá",
  },
  project: { back: "All projects", scope: "Scope", type: "Type", next: "Next project", index: "Project", screens: "Screens" },
  notFound: { title: "This scene was cut in the edit.", text: "The page you're looking for doesn't exist or has moved.", cta: "Back to home" },
};

export const DICT: Record<Lang, Dict> = { es, en };

export const homeHref = (lang: Lang) => `/${lang}`;
export const projectHref = (lang: Lang, slug: string) => (lang === "es" ? `/es/proyectos/${slug}` : `/en/projects/${slug}`);
/** Same page in the other language. */
export const switchLangPath = (pathname: string): { lang: Lang; href: string } => {
  if (pathname.startsWith("/en")) return { lang: "es", href: pathname.replace(/^\/en/, "/es").replace("/projects/", "/proyectos/") || "/es" };
  return { lang: "en", href: pathname.replace(/^\/es/, "/en").replace("/proyectos/", "/projects/") || "/en" };
};
