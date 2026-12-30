import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");

// Drop the tags in index.html that each page's SEO component sets for itself.
const template = fs
  .readFileSync(path.join(distDir, "index.html"), "utf8")
  .replace(/<title>[\s\S]*?<\/title>/i, "")
  .replace(/<meta\s+(?:name|property)="(?:description|keywords|author|robots|language|og:[^"]*|twitter:[^"]*)"[^>]*>/gi, "")
  .replace(/<link\s+rel="canonical"[^>]*>/gi, "");

const { render, routes } = await import(pathToFileURL(path.join(ssrDir, "entry-prerender.js")).href);

for (const route of routes) {
  const { markup, head } = render(route);
  const outDir = path.join(distDir, route);
  fs.mkdirSync(outDir, { recursive: true });

  const html = template
    .replace("</head>", () => `${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${route}">${markup}</div>`);

  fs.writeFileSync(path.join(outDir, "index.html"), html);
}

const site = "https://joshwebfolio.vercel.app";
fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${site}${route}</loc></url>`).join("\n")}
</urlset>
`,
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes into dist/`);
