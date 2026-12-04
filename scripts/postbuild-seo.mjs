// Writes dist/<route>/index.html for every route in src/seo-routes.json so that
// crawlers that do not run JavaScript still receive the correct title, description,
// canonical and Open Graph tags. Also regenerates dist/sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const { origin, routes } = JSON.parse(readFileSync("src/seo-routes.json", "utf8"));
const base = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const swap = (html, re, replacement) => {
  if (!re.test(html)) throw new Error(`postbuild-seo: pattern not found ${re}`);
  return html.replace(re, () => replacement);
};

for (const r of routes) {
  const canonicalPath = r.path === "/" ? "/" : `${r.path}/`;
  const url = origin + canonicalPath;
  let html = base;
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(r.description)}"`);
  html = swap(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  html = swap(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
  html = swap(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(r.title)}"`);
  html = swap(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(r.description)}"`);
  if (r.path !== "/") {
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: r.name, item: url },
      ],
    };
    const script = `<script id="route-breadcrumb" type="application/ld+json">${JSON.stringify(breadcrumb).replace(/</g, "\\u003c")}</script>`;
    html = html.replace("</head>", `${script}\n  </head>`);
  }
  if (r.path === "/") {
    writeFileSync(join(dist, "index.html"), html);
  } else {
    const dir = join(dist, r.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }
}

const urls = routes
  .map(
    (r) => {
      const canonicalPath = r.path === "/" ? "/" : `${r.path}/`;
      return `  <url>\n    <loc>${origin}${canonicalPath}</loc>\n    <priority>${r.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`;
    }
  )
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

let notFoundHtml = base;
notFoundHtml = swap(notFoundHtml, /<title>[\s\S]*?<\/title>/, "<title>Page not found | TravelSafe Clinic</title>");
notFoundHtml = swap(
  notFoundHtml,
  /<meta name="description" content="[^"]*"/,
  '<meta name="description" content="This page does not exist. Return to the TravelSafe Clinic home page."'
);
notFoundHtml = notFoundHtml.replace(/<link rel="canonical" href="[^"]*"\s*\/?>\s*/i, "");
notFoundHtml = notFoundHtml.replace("</head>", '  <meta name="robots" content="noindex,follow" />\n  </head>');
notFoundHtml = notFoundHtml.replace(
  '<div id="root"></div>',
  '<div id="root"><main class="max-w-2xl mx-auto px-4 py-32 text-center"><h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900">Page not found</h1><p class="mt-4 text-slate-600">The page you are looking for does not exist or has moved.</p><a href="/" class="inline-block mt-8 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold">Back to home</a></main></div>'
);
writeFileSync(join(dist, "404.html"), notFoundHtml);

console.log(`postbuild-seo: wrote ${routes.length} route pages, 404.html, and sitemap.xml`);
