import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Frame from "@/components/Frame";
import SEO from "@/components/SEO";
import Shot from "@/components/Shot";
import SiteLink from "@/components/SiteLink";
import Stretchy from "@/components/Stretchy";
import { bySlug, kindLabel, projects, type Project } from "@/assets/data/projects";
import NotFound from "./NotFound";

/** The real site inside a frame you can resize. It only loads when someone asks for it. */
const LiveFrame = ({ project }: { project: Project }) => {
  const [running, setRunning] = useState(false);
  const [ready, setReady] = useState(false);
  const site = useRef<HTMLIFrameElement>(null);

  // The button that was pressed is gone, so hand its focus to the site.
  useEffect(() => {
    if (running) site.current?.focus({ preventScroll: true });
  }, [running]);

  return (
    <div className="live" data-reveal>
      <Frame label={project.name} phoneHeight={720} laptopHeight={760} openAt={running ? "fit" : undefined}>
        {running ? (
          <>
            <iframe
              ref={site}
              src={project.live}
              title={`${project.name}, running live`}
              allow="camera; microphone; clipboard-write"
              onLoad={() => setReady(true)}
            />
            {!ready && (
              <div className="opening" role="status">
                Opening {project.name}
              </div>
            )}
          </>
        ) : (
          <button type="button" className="poster" onClick={() => setRunning(true)}>
            <Shot project={project} eager />
            <span className="button">Use {project.name} here</span>
          </button>
        )}
      </Frame>
      <p className="live-note">
        {running
          ? "Pull the edge of the window to change its width. If it stays blank, "
          : "Loads the real site, at any width you like. Or "}
        <a href={project.live}>open it on its own</a>.
      </p>
    </div>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const project = bySlug(slug);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article key={project.slug} className={`project tone-${project.tone}`}>
      <SEO
        title={`${project.name} | Joshua Onyeka`}
        description={project.line}
        keywords={[project.name, ...project.stack]}
        url={`https://joshwebfolio.vercel.app/portfolio/${project.slug}`}
      />

      <div className="project-head">
        <h1 className="stretch-load">
          <Stretchy>{project.name}</Stretchy>
        </h1>
        <p>{project.line}</p>
      </div>

      {project.live && project.image ? (
        <LiveFrame project={project} />
      ) : project.screens ? (
        <ul className="screens" data-reveal aria-label={`Screens from ${project.name}`} tabIndex={0}>
          {project.screens.map((screen, index) => (
            <li key={screen}>
              <img
                src={screen}
                alt={`${project.name}, screen ${index + 1}`}
                width={410}
                height={736}
                loading={index > 3 ? "lazy" : "eager"}
              />
            </li>
          ))}
        </ul>
      ) : null}

      <div className="project-body">
        <div className="project-about">
          {project.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="project-links">
            {project.live && <a href={project.live}>Visit the site</a>}
            <a href={project.code}>Read the code</a>
          </p>
        </div>
        <dl>
          <div>
            <dt>Type</dt>
            <dd>
              {kindLabel[project.kind]}, {project.platform === "mobile" ? "mobile app" : "web"}
            </dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>

      <SiteLink to={`/portfolio/${next.slug}`} morph=".shot" className={`next tone-${next.tone}`}>
        <span className="next-label">Next project</span>
        <span className="next-name">{next.name}</span>
        <Shot project={next} />
      </SiteLink>
    </article>
  );
};

export default ProjectPage;
