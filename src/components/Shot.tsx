import type { Project } from "@/assets/data/projects";

interface ShotProps {
  project: Project;
  eager?: boolean;
}

/** The picture of a project: a screenshot, a set of phone screens, or its name when there is neither. */
const Shot = ({ project, eager }: ShotProps) => {
  const loading = eager ? "eager" : "lazy";

  if (project.screens) {
    return (
      <span className={`shot shot-phones tone-${project.tone}`}>
        {project.screens.slice(0, 3).map((screen) => (
          <img key={screen} src={screen} alt="" width={410} height={736} loading={loading} />
        ))}
      </span>
    );
  }
  if (!project.image) {
    return (
      <span className={`shot shot-name tone-${project.tone}`} aria-hidden="true">
        {project.name}
      </span>
    );
  }
  return (
    <span className={`shot tone-${project.tone}`}>
      <img src={project.image} alt="" loading={loading} style={{ objectPosition: project.focus }} />
    </span>
  );
};

export default Shot;
