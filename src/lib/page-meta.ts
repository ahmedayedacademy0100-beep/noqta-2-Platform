import { useEffect } from "react";

/**
 * Per-page metadata for public routes.
 *
 * The site is a single-page app, so without this every public URL would share
 * the landing page's title and description — poor for readers, and weak for
 * search engines and the crawler that reviews the site. Public pages are also
 * pre-rendered at build time (scripts/prerender.mjs), which writes the same
 * tags into static HTML for crawlers that do not run JavaScript.
 */
const SITE = "https://www.qatret-zahra.shop";
const DESCRIPTION_ID = "nq-page-description";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function removeMeta(attribute: "name" | "property", key: string) {
  document.head
    .querySelectorAll<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    .forEach((tag) => tag.remove());
}

function setDescription(content: string) {
  // Update the static description from index.html in place, so every public
  // route has exactly one meta description instead of two competing tags.
  let tag =
    document.head.querySelector<HTMLMetaElement>(`meta#${DESCRIPTION_ID}`) ??
    document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = "description";
    document.head.appendChild(tag);
  }
  tag.id = DESCRIPTION_ID;
  tag.content = content;
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

export function canonicalUrl(path?: string): string {
  const raw = path ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const clean = raw.split("?")[0].split("#")[0];
  if (!clean || clean === "/") return `${SITE}/`;
  return `${SITE}${clean.startsWith("/") ? clean : `/${clean}`}`.replace(/\/+$/, "");
}

export function usePageMeta(
  title: string,
  description?: string,
  options?: { path?: string; type?: "website" | "article"; noindex?: boolean },
) {
  useEffect(() => {
    const previousTitle = document.title;
    const url = canonicalUrl(options?.path);
    document.title = title;
    if (description) setDescription(description);
    setCanonical(url);
    upsertMeta("property", "og:title", title);
    if (description) upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:type", options?.type ?? "website");
    upsertMeta("name", "twitter:title", title);
    if (description) upsertMeta("name", "twitter:description", description);
    if (options?.noindex) {
      upsertMeta("name", "robots", "noindex, follow");
    } else {
      removeMeta("name", "robots");
      upsertMeta("name", "robots", "index, follow");
    }
    return () => {
      document.title = previousTitle;
    };
  }, [title, description, options?.path, options?.type, options?.noindex]);
}
