import { useState } from "react";
import { flushSync } from "react-dom";
import SEO from "@/components/SEO";
import Shot from "@/components/Shot";
import SiteLink from "@/components/SiteLink";
import Stretchy from "@/components/Stretchy";
import { kindLabel, projects, type Project } from "@/assets/data/projects";

const filters: { name: string; keep: (project: Project) => boolean }[] = [
  { name: "Everything", keep: () => true },
  { name: "Client work", keep: (project) => project.kind === "client" },
  { name: "Hackathons", keep: (project) => project.kind === "hackathon" },
  { name: "My own", keep: (project) => project.kind === "personal" },
  { name: "Mobile", keep: (project) => project.platform === "mobile" },
];

/** Rows of three, without ever leaving one project alone on the last row. */
const toRows = (list: Project[]) => {
  const rows: Project[][] = [];
  let rest = list;
  while (rest.length > 0) {
    const take = rest.length === 4 || rest.length === 2 ? 2 : Math.min(3, rest.length);
    rows.push(rest.slice(0, take));
    rest = rest.slice(take);
  }
  return rows;
};

const Portfolio = () => {
  const [active, setActive] = useState(0);
  const shown = projects.filter(filters[active].keep);

  const choose = (index: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) setActive(index);
    else document.startViewTransition(() => flushSync(() => setActive(index)));
  };

  return (
    <>
      <SEO
        title="Portfolio | Joshua Onyeka - Software Engineer"
        description="Web and mobile projects by Joshua Onyeka: client sites, hackathon winners and products of my own. Open any of them and try it at phone or laptop width."
        keywords={["portfolio", "projects", "web applications", "mobile apps", "react projects", "flutter projects", "case studies"]}
        url="https://joshwebfolio.vercel.app/portfolio"
      />

      <div className="page-head">
        <h1 className="stretch-load">
          <Stretchy>Work</Stretchy>
        </h1>
        <div className="filters" role="group" aria-label="Show">
          {filters.map((filter, index) => (
            <button key={filter.name} type="button" aria-pressed={active === index} onClick={() => choose(index)}>
              {filter.name} <span>{projects.filter(filter.keep).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rows" role="list" aria-label={`${filters[active].name}, ${shown.length} projects`}>
        {toRows(shown).map((row, index) => (
          <div key={row[0].slug} className="row" data-wide={index % row.length} role="presentation">
            {row.map((project) => (
              <div key={project.slug} role="listitem" className="card" data-reveal>
                <SiteLink to={`/portfolio/${project.slug}`} morph=".shot">
                  <Shot project={project} eager={index === 0} />
                  <span className="card-name">{project.name}</span>
                  <span className="card-line">{project.line}</span>
                  <span className="card-kind">{project.platform === "mobile" ? "Mobile app" : kindLabel[project.kind]}</span>
                </SiteLink>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default Portfolio;
