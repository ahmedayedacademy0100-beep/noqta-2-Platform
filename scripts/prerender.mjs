/**
 * Pre-render the public routes after `vite build`.
 *
 * For every public URL this writes a static HTML file (for example
 * dist/practice.html and dist/practice/arabic-prep-1.html) that contains the
 * route's own title, description, canonical URL, social tags, JSON-LD and a
 * readable text shell inside <div id="root">. The single-page app replaces the
 * shell when it mounts. Crawlers that do not run JavaScript — including the
 * AdSense review bot and social previews — see the real page instead of the
 * generic home-page HTML.
 */
import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const bundlePath = path.join(root, "node_modules", ".cache", "prerender-data.mjs");
const SITE = "https://www.qatret-zahra.shop";

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceMeta(html, attribute, key, content) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content="[^"]*"\\s*/?>`,
  );
  const tag = `<meta ${attribute}="${key}" content="${esc(content)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `  ${tag}\n</head>`);
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
}

function setCanonical(html, url) {
  return html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
  );
}

function addJsonLd(html, jsonLd) {
  if (!jsonLd) return html;
  const script = `  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>\n`;
  return html.replace("</head>", `${script}</head>`);
}

function staticShell(page) {
  const nav = [
    ["/", "الرئيسية"],
    ["/practice", "اختبارات مجانية"],
    ["/games", "ألعاب مجانية"],
    ["/guide", "دليل التعلّم"],
    ["/faq", "الأسئلة الشائعة"],
    ["/contact", "اتصل بنا"],
  ]
    .map(([href, label]) => `<a href="${href}">${esc(label)}</a>`)
    .join(" · ");
  return `<div style="max-width:960px;margin:0 auto;padding:24px;font-family:system-ui,'Noto Sans Arabic',sans-serif;line-height:1.9;direction:rtl;text-align:right">
<header><nav aria-label="القائمة الرئيسية">${nav}</nav></header>
<main><h1>${esc(page.heading)}</h1><p>${esc(page.intro)}</p>${page.bodyHtml}</main>
<footer><p><a href="/">Bayyina Academy | أكاديمية بيّنة</a> — اختبارات تدريبية وألعاب تعليمية ودليل تعلّم مجاني لكل الأعمار.</p></footer>
</div>`;
}

async function main() {
  await mkdir(path.dirname(bundlePath), { recursive: true });
  await build({
    entryPoints: [path.join(root, "scripts", "prerender-data.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: bundlePath,
    alias: { "@": path.join(root, "src") },
    logLevel: "warning",
  });
  const data = await import(`${pathToFileURL(bundlePath).href}?t=${Date.now()}`);
  const pages = data.buildPages();
  const template = await readFile(path.join(dist, "index.html"), "utf8");

  // Static shell styling is inline on the wrapper, so nothing extra is needed
  // in <head>; the React app clears #root as soon as it renders.
  for (const page of pages) {
    let html = template;
    const url = page.path === "/" ? `${SITE}/` : `${SITE}${page.path}`;
    html = setTitle(html, page.title);
    html = replaceMeta(html, "name", "description", page.description);
    html = replaceMeta(html, "property", "og:title", page.title);
    html = replaceMeta(html, "property", "og:description", page.description);
    html = replaceMeta(html, "property", "og:url", url);
    html = replaceMeta(html, "property", "og:type", page.type ?? "website");
    html = replaceMeta(html, "name", "twitter:title", page.title);
    html = replaceMeta(html, "name", "twitter:description", page.description);
    html = setCanonical(html, url);
    html = addJsonLd(html, page.jsonLd);
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${staticShell(page)}</div>`,
    );
    const target = path.join(dist, `${page.path.replace(/^\//, "")}.html`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
  }

  await rm(bundlePath, { force: true });
  console.log(`Pre-rendered ${pages.length} public routes into dist/`);
}

main().catch((error) => {
  console.error("Pre-render failed:", error);
  process.exit(1);
});
