import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { siteUrl } from "@/lib/siteUrl";

export const dynamic = "force-static";

/** Every indexable route. Empty until SITE_URL is set (see docs/DEPLOYMENT.md). */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl;
  if (!origin) return [];
  return Object.entries(pages)
    .filter(([, p]) => p.index)
    .map(([path]) => ({ url: new URL(path, origin).href }));
}
