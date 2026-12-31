import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";

const routes = ["/", "/services", "/portfolio", "/about", "/contact", "/blog"];
const distDir = path.resolve("dist");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-prerender.tsx");

  for (const route of routes) {
    const { markup, head } = render(route);
    const indexPath = path.join(distDir, route === "/" ? "index.html" : route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(indexPath), { recursive: true });

    let html = template;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, "");
    html = html.replace("</head>", `${head}\n  </head>`);
    html = html.replace(/<div id="root"><\/div>/, `<div id="root">${markup}</div>`);

    fs.writeFileSync(indexPath, html);
  }

  console.log(`Prerendered ${routes.length} routes into dist/`);
} finally {
  await vite.close();
}
