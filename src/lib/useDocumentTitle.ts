import { useEffect } from "react";
import { pageDescriptions, pageTitles, siteUrl } from "../content";

export type PageKey = keyof typeof pageTitles;

const paths: Record<PageKey, string | null> = {
  home: "/",
  story: "/story",
  projects: "/projects",
  about: "/about",
  contact: "/contact",
  design: "/design",
  notFound: null,
};

function setMeta(selector: string, attr: "content" | "href", value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Sets the tab title, the Google description and the canonical link while a page shows.
 * The build already writes these into each page's HTML (scripts/prerender.mjs); this keeps
 * them right when a visitor moves between pages without a reload.
 */
export function useDocumentTitle(page: PageKey) {
  useEffect(() => {
    document.title = pageTitles[page];
    setMeta('meta[name="description"]', "content", pageDescriptions[page]);
    const path = paths[page];
    if (path) {
      setMeta('link[rel="canonical"]', "href", siteUrl + path);
      setMeta('meta[property="og:url"]', "content", siteUrl + path);
    }
  }, [page]);
}
