import Image from "next/image";
import { Icon } from "./icon";
import type { Media, Project } from "../content/projects";

export function Visual({ media, eager = false }: { media: Media; eager?: boolean }) {
  if (media.kind === "video") {
    return (
      <video autoPlay muted loop aria-label={media.alt} playsInline preload="metadata" poster={media.poster}>
        <source src={media.src} />
        {media.captions && <track default kind="captions" src={media.captions} srcLang="en" label="English" />}
      </video>
    );
  }
  return (
    <Image
      src={media.src} alt={media.alt} width={media.width} height={media.height}
      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 90vw, 70vw"
      loading={eager ? "eager" : "lazy"}
    />
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" data-project={project.slug} key={project.slug}>
          <a className="project-link" href={`/work/${project.slug}/`}>
            <div className="project-media">
              <Visual media={project.thumbnail ?? (project.cover.kind === "video" && project.cover.poster
                ? { ...project.cover, src: project.cover.poster, kind: "image" }
                : project.cover)} />
            </div>
            <div className="project-caption">
              <div>
                <h3>
                  {project.title} <Icon name="upRight" />
                  {project.slug === "rabena" && <span className="project-subtitle">Adaptive Visual System</span>}
                  {project.slug === "tata-power-ez-homes" && (
                    <span className="project-subtitle">Visual System</span>
                  )}
                </h3>
                <p>{project.format}{project.kind === "self-initiated" && " · Self-initiated"}</p>
                <p>{project.cardDescription}</p>
              </div>
              {project.year && <span className="project-year">{project.year}</span>}
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
