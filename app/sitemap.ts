import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { projectHref, type Lang } from "@/content/site";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
// The static export serves every page with a trailing slash, same as the canonical URLs.
const url = (path: string) => `${base}${path}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Record<Lang, string>[] = [
    { es: url("/es"), en: url("/en") },
    ...PROJECTS.map((p) => ({ es: url(projectHref("es", p.slug)), en: url(projectHref("en", p.slug)) })),
  ];
  return pages.flatMap((languages) => [
    { url: languages.es, alternates: { languages } },
    { url: languages.en, alternates: { languages } },
  ]);
}
