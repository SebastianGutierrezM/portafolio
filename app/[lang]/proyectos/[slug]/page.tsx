import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/content/projects";
import { DICT, LANGS, homeHref, isLang, projectHref } from "@/content/site";
import s from "./page.module.css";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => PROJECTS.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLang(lang)) return {};
  return {
    title: `${project.title} — ${project.tagline[lang]}`,
    description: project.intro[lang],
    alternates: { canonical: projectHref(lang, slug), languages: { es: projectHref("es", slug), en: projectHref("en", slug) } },
    openGraph: { title: project.title, description: project.intro[lang], images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLang(lang)) notFound();
  const t = DICT[lang].project;
  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  // phones are shown together in a grid, everything else full width
  const phones = project.screens.map((shot, i) => ({ shot, i })).filter(({ shot }) => shot.kind === "phone");
  const rest = project.screens.map((shot, i) => ({ shot, i })).filter(({ shot }) => shot.kind !== "phone");

  return (
    <main id="main" className={s.page} style={{ "--brand": project.color } as React.CSSProperties}>
      <header className={s.head}>
        <Link href={`${homeHref(lang)}#proyectos`} className={`mono ${s.back}`}>← {t.back}</Link>
        <p className={`mono ${s.index}`}>
          {t.index} {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
        </p>
        <h1 className={s.title}>{project.title}</h1>
        <p className={`serif ${s.tagline}`}>{project.tagline[lang]}</p>
      </header>

      <div className={s.cover}>
        <Image src={project.cover.src} width={project.cover.w} height={project.cover.h} alt="" sizes="100vw" priority />
      </div>

      <section className={s.about}>
        <dl className={s.facts}>
          <div>
            <dt className="mono">{t.type}</dt>
            <dd>{project.type[lang]}</dd>
          </div>
          <div>
            <dt className="mono">{t.scope}</dt>
            <dd>{project.scope[lang]}</dd>
          </div>
        </dl>
        <p className={s.intro}>{project.intro[lang]}</p>
      </section>

      <section className={s.shots} aria-label={t.screens}>
        {phones.length > 0 && (
          <div className={s.phones}>
            {phones.map(({ shot, i }) => (
              <figure key={shot.src} className={s.phone}>
                <Image src={shot.src} width={shot.w} height={shot.h} alt={project.captions[i]?.[lang] ?? ""} sizes="(max-width: 760px) 46vw, 23vw" />
                <figcaption className="mono">{project.captions[i]?.[lang]}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {rest.map(({ shot, i }) => (
          <figure key={shot.src} className={s.shot} data-kind={shot.kind}>
            <div className={s.shotFrame}>
              <Image src={shot.src} width={shot.w} height={shot.h} alt={project.captions[i]?.[lang] ?? ""} sizes="(max-width: 760px) 100vw, 92vw" />
            </div>
            <figcaption className="mono">
              <span>{String(i + 1).padStart(2, "0")}</span> {project.captions[i]?.[lang]}
            </figcaption>
          </figure>
        ))}
      </section>

      <Link href={projectHref(lang, next.slug)} className={s.next}>
        <span className={`mono ${s.nextLabel}`}>{t.next}</span>
        <span className={s.nextTitle}>{next.title} <span aria-hidden="true">→</span></span>
        <span className={s.nextCover}>
          <Image src={next.cover.src} width={next.cover.w} height={next.cover.h} alt="" sizes="100vw" loading="lazy" />
        </span>
      </Link>
    </main>
  );
}
