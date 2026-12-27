import { site } from "./site";

/**
 * Titles and descriptions for every public route, in one place. Page files
 * read their metadata from here and the sitemap lists the indexable ones.
 */
export interface PageInfo {
  title: string;
  /** Rendered as is, without the " · Salih Camcı" suffix. */
  absolute?: boolean;
  description: string;
  /** False keeps the route out of search indexes and the sitemap. */
  index: boolean;
}

export const pages = {
  "/": {
    title: `${site.name} · Backend and data engineering`,
    absolute: true,
    description: site.description,
    index: true,
  },
  "/resume/": {
    title: "Resume",
    description:
      "Resume of Salih Camcı: experience at Crytek, PKF Teknoloji and BizMED, research projects, education and skills. Printable.",
    index: true,
  },
} satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof pages;
