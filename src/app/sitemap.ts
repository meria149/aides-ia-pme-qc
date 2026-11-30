import type { MetadataRoute } from "next";
import { getProgrammes } from "@/lib/programmes";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const list = await getProgrammes();
  const now = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...list.map((p) => ({ url: `${SITE.url}/programmes/${p.slug}`, lastModified: new Date(p.verifie), changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${SITE.url}/suggerer`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE.url}/commanditaires`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE.url}/a-propos`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
