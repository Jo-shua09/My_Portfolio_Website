import { useState } from "react";
import Frame from "@/components/Frame";
import SEO from "@/components/SEO";
import Shot from "@/components/Shot";
import SiteLink from "@/components/SiteLink";
import { bySlug, featured } from "@/assets/data/projects";

const heroTiles = ["verdant", "streamview", "enforma"].map((slug) => bySlug(slug)!);

const wins = [
  { year: "2026", event: "YPIT Artificial Future Summit", project: "AreaHustle", slug: "areahustle" },
  { year: "2025", event: "CodeFest", project: "Vitalink", slug: "vitalink" },
  { year: "2025", event: "Aipreneur" },
  { year: "2025", event: "Cavista Technologies Hackathon", project: "Vitalink", slug: "vitalink" },
];

const Home = () => {
  const [open, setOpen] = useState(0);

  return (
    <>
      <SEO
        title="Joshua Onyeka | Software Engineer"
        description="Software engineer open to remote work worldwide. I build web apps with React and Next.js, and mobile apps with Flutter."
        keywords={["software engineer", "web developer", "react", "next.js", "typescript", "flutter", "mobile apps", "portfolio"]}
        url="https://joshwebfolio.vercel.app/"
      />

      <section className="hero">
        <Frame label="this page" phoneHeight={620} laptopHeight={700} fluid className="hero-frame">
          <div className="hero-page">
            <h1>
              I build <br className="when-narrow" />
              web <br className="when-wide" />
              and <br className="when-narrow" />
              mobile <br className="when-narrow" />
              apps.
            </h1>
            <div className="hero-tiles">
              {heroTiles.map((project) => (
                <SiteLink key={project.slug} to={`/portfolio/${project.slug}`} morph=".shot" className={`tile tone-${project.tone}`}>
                  <span className="tile-name">{project.name}</span>
                  <Shot project={project} eager />
                </SiteLink>
              ))}
            </div>
          </div>
        </Frame>
        <div className="hero-foot">
          <p>React and Next.js on the web, Flutter on mobile. Start with Verdant, a job-application assistant I built.</p>
          <SiteLink to="/portfolio" className="button">
            See my work
          </SiteLink>
        </div>
      </section>

      <section className="work" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title" className="stretch-in">
            Selected work
          </h2>
          <SiteLink to="/portfolio">All 16 projects</SiteLink>
        </div>
        <ul className="panels">
          {featured.map((project, index) => (
            <li key={project.slug} data-open={open === index || undefined} onPointerEnter={() => setOpen(index)}>
              <SiteLink to={`/portfolio/${project.slug}`} morph=".shot" onFocus={() => setOpen(index)}>
                <Shot project={project} />
                <span className="panel-name">{project.name}</span>
                <span className="panel-line">{project.line}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="wins" aria-labelledby="wins-title">
        <h2 id="wins-title" className="stretch-in">
          Seven hackathon wins
        </h2>
        <p>Built against the clock with a team, then demoed to judges. Four of the seven:</p>
        <ul>
          {wins.map((win) => (
            <li key={win.year + win.event}>
              <span className="win-year">{win.year}</span>
              <span className="win-event">{win.event}</span>
              {win.slug && (
                <SiteLink to={`/portfolio/${win.slug}`} aria-label={`${win.project}, the project that won ${win.event}`}>
                  {win.project}
                </SiteLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="does" aria-label="What I do">
        <div>
          <h2 className="does-web">Web apps</h2>
          <p>React, Next.js and TypeScript, from landing pages to full products with accounts, data and dashboards.</p>
        </div>
        <div>
          <h2 className="does-mobile">Mobile apps</h2>
          <p>Flutter and Dart, with Firebase for sign-in, data and sync. One codebase for Android and iOS.</p>
        </div>
        <SiteLink to="/services" className="button">
          What I can take on
        </SiteLink>
      </section>
    </>
  );
};

export default Home;
