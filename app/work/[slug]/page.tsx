import { SpringHealth } from "../../../components/spring-health";
import { MeeaStory } from "../../../components/meea-story";
import { FilmGallery, MotionStory, SummitStory } from "../../../components/motion-story";
import { FilmHero, GalleryItem, ProjectGallery } from "../../../components/project-gallery";
import { ProjectCredits } from "../../../components/project-credits";
import { TataStory } from "../../../components/tata-story";
import { RabenaStory } from "../../../components/rabena-story";
import { LouisVuittonStory } from "../../../components/louis-vuitton-story";
import { UnileverStory } from "../../../components/unilever-story";
import { AudiF1Story } from "../../../components/audi-f1-story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "../../../components/icon";
import { projects } from "../../../content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.overview ?? `${project.format} · ${project.industry}`,
    ...(project.kind === "candidate" && { robots: { index: false, follow: true } }),
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const isRabena = project.slug === "rabena";
  const lead = project.film ?? (project.motionStory ? undefined : project.cover);
  const items = [...(lead ? [lead] : []), ...(project.gallery ?? [])];
  const story = isRabena ? <RabenaStory project={project} /> :
    slug === "audi-f1-singapore-livery" ? <AudiF1Story project={project} /> :
    slug === "louis-vuitton-spec-ad" ? <LouisVuittonStory /> :
    slug === "unilever-beauty-wellbeing" ? <UnileverStory /> :
    slug === "springhealth" ? <SpringHealth project={project} /> :
    slug === "youtube-creator-summit" ? <SummitStory project={project} /> :
    project.motionStory ? <MotionStory project={project} /> :
    slug === "meea-2026" ? <MeeaStory project={project} /> :
    project.slug === "tata-power-ez-homes" ? <TataStory /> :
    project.film && project.cover ? (
      <div className="tata-story">
        <FilmHero film={project.film} cover={project.cover} title={project.title} subtitle={project.subtitle ?? project.format} />
        <section className="brief-layout">
          <div className="copy">
            <h2>OVERVIEW</h2>
            <p>{project.overview}</p>
            <p>{project.approach}</p>
          </div>
          <aside className="project-credit" aria-label="My role">
            <span className="eyebrow">My role</span>
            {project.roles?.map(role => <strong key={role}>{role}</strong>)}
          </aside>
        </section>
        {project.successMetric && (
          <section className="project-success" aria-label="Campaign results">
            <p>
              <strong>{project.successMetric.value}</strong>{" "}
              <span className="eyebrow">{project.successMetric.label}</span>
            </p>
            <a className="text-link" href={project.successMetric.sourceUrl}>
              {project.successMetric.sourceLabel} <Icon name="upRight" />
            </a>
          </section>
        )}
        {project.gallery && <FilmGallery items={project.gallery} />}
        {project.credits && <ProjectCredits entries={project.credits} />}
      </div>
    ) :
    project.slug === "realme-narzo" && project.cover ? (
      <div className="tata-story">
        <header className="hero-frame case-hero still-hero">
          <GalleryItem media={project.cover} eager />
          <div className="hero-content">
            <div>
              <h1>{project.title}. <span className="tata-subtitle">{project.subtitle ?? project.format}</span></h1>
            </div>
          </div>
        </header>
        <section className="brief-layout">
          <div className="copy">
            <h2>BRIEF</h2>
            <p>{project.overview}</p>
          </div>
          <aside className="project-credit" aria-label="My role">
            <span className="eyebrow">My role</span>
            {project.roles?.map(role => <strong key={role}>{role}</strong>)}
          </aside>
        </section>
        <section className="offset">
          <div className="copy">
            <h2>THE CHALLENGE</h2>
            <p>{project.challenge}</p>
          </div>
        </section>
        <section>
          <h2>FINAL KEY VISUALS</h2>
          <div className="media-pair narzo-finals">
            {items.map(media => <GalleryItem key={media.src} media={media} />)}
          </div>
        </section>
        <section className="offset">
          <div className="copy">
            <h2>TECHNICAL EXECUTION</h2>
            <p>{project.technicalExecution}</p>
          </div>
        </section>
      </div>
    ) : null;
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const sections = [
    ["Overview", project.overview],
    ["The challenge", project.challenge],
    ["Creative approach", project.approach],
    ["Role and contribution", project.contribution],
  ].filter(([, text]) => Boolean(text));

  const content = story ?? (
    <>
      <header className="page-intro">
        <a href="/work/" className="text-link"><Icon name="work" />All selected work</a>
        <h1>{project.title}<span>.</span></h1>
        {project.kind === "self-initiated" && <p className="draft-note">Self-initiated work</p>}
      </header>

      <div className="detail-visual">
        <GalleryItem media={project.cover} eager />
      </div>
      <dl className="project-facts">
        {[["Client", project.client], ["Industry", project.industry], ["Format", project.format], ["Year", project.year]]
          .filter(([, value]) => value)
          .map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="detail-copy">
        {sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        {Boolean(project.collaborators?.length) && <section><h2>Collaborators</h2><ul>{project.collaborators?.map((name) => <li key={name}>{name}</li>)}</ul></section>}
        {Boolean(project.process?.length) && (
          <section><h2>Process</h2>{project.process?.map(({ title, text }) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</section>
        )}
      </div>
      {Boolean(project.gallery?.length) && (
        <section className="project-gallery">
          <h2>Final execution</h2>
          {project.gallery?.map(media => <GalleryItem key={media.src} media={media} />)}
        </section>
      )}
      <div className="detail-copy">
        {project.outcome && <section><h2>Outcome</h2><p>{project.outcome}</p></section>}
        {project.reflection && <section><h2>Reflection</h2><p>{project.reflection}</p></section>}
      </div>
    </>
  );

  return (
    <article className={story ? "wrap film-page" : "wrap inner-page detail-page"}>
      {items.length && !isRabena && slug !== "springhealth" ? <ProjectGallery items={items} film={project.film}>{content}</ProjectGallery> : content}
      <nav className="project-pagination" aria-label="Project navigation">
        <a href={`/work/${previous.slug}/`}><span><Icon name="left" /> Previous project</span>{previous.title}</a>
        <a href={`/work/${next.slug}/`}><span>Next project <Icon name="right" /></span>{next.title}</a>
      </nav>
    </article>
  );
}
