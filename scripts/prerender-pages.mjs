import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "vite";

const root = process.cwd();
const dist = join(root, "dist");
const { origin, routes } = JSON.parse(readFileSync(join(root, "src/seo-routes.json"), "utf8"));
const vite = await createServer({
  mode: "production",
  resolve: {
    alias: [
      {
        find: /^react-router-dom$/,
        replacement: join(root, "scripts/react-router-dom-ssr-adapter.mjs"),
      },
    ],
  },
  server: { middlewareMode: true },
  appType: "custom",
});

const decodeEntities = (value) =>
  value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const toText = (html) =>
  decodeEntities(
    html
      .replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<\/(h[1-6]|p|li|tr|section|article|div|ul|ol|table|br)[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[\t\r ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const records = [];
try {
  const { renderStaticRoute } = await vite.ssrLoadModule("/src/ssr.tsx");

  for (const route of routes) {
    const outputPath = route.path === "/" ? join(dist, "index.html") : join(dist, route.path, "index.html");
    const pathname = route.path === "/" ? "/" : `${route.path}/`;
    const html = readFileSync(outputPath, "utf8");
    const rendered = renderStaticRoute(pathname);
    const rootPattern = /<div id="root"><\/div>/;
    if (!rootPattern.test(html)) throw new Error(`Expected empty root element in ${outputPath}`);
    const output = html.replace(rootPattern, `<div id="root">${rendered}</div>`);
    writeFileSync(outputPath, output, "utf8");

    const main = rendered.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? rendered;
    records.push(`# ${route.title}\n\nURL: ${new URL(pathname, origin).href}\n\n${toText(main)}`);
  }

  writeFileSync(join(dist, "llms-full.txt"), `${records.join("\n\n---\n\n")}\n`, "utf8");
  console.log(`prerender-pages: wrote ${routes.length} HTML routes and llms-full.txt`);
} finally {
  await vite.close();
}
