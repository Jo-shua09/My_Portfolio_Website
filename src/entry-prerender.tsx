import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";
import { projects } from "./assets/data/projects";

export const routes = [
  "/",
  "/services",
  "/portfolio",
  "/about",
  "/contact",
  "/blog",
  ...projects.map((project) => `/portfolio/${project.slug}`),
];

export const render = (url: string) => {
  const context: { helmet?: HelmetServerState } = {};

  const markup = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>,
  );

  const { helmet } = context;
  const head = helmet ? [helmet.title, helmet.meta, helmet.link, helmet.script].map((part) => part.toString()).join("") : "";

  return { markup, head };
};
