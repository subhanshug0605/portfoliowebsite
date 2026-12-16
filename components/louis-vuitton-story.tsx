import { louisVuittonCaseStudy as study, louisVuittonProject as project } from "../content/louis-vuitton";
import styles from "./louis-vuitton-story.module.css";
import { FilmHero, GalleryItem } from "./project-gallery";

export function LouisVuittonStory() {
  const facts = [
    ["Project type", "Self-initiated spec work"],
    ["Subject", study.subject],
    ["Industry", project.industry],
    ["Listed deliverable", study.listedDeliverable],
  ];

  return (
    <div>
      <FilmHero film={project.film} cover={project.cover} title={project.title} subtitle={project.subtitle}
        playLabel={`Play film · ${study.filmDuration}`} />

      <dl className="project-facts">
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      <div className="detail-copy">
        <section>
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>
        <section>
          <h2>The challenge</h2>
          <p>{project.challenge}</p>
        </section>
      </div>

      <section className={`project-gallery ${styles.referenceSection}`} aria-labelledby="louis-vuitton-references">
        <h2 id="louis-vuitton-references">Reference sheets</h2>
        <div className={styles.references}>
          {project.gallery.map((media, index) => (
            <figure key={media.src}>
              <GalleryItem media={media} />
              <figcaption>{index === 0 ? "Handbag turnaround" : "Character and wardrobe turnaround"}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="detail-copy">
        <section>
          <h2>Tools and pipeline</h2>
          <ol className={styles.steps}>
            {study.pipeline.map(({ stage, tool, purpose }) => (
              <li key={stage}>
                <h3>{stage}</h3>
                <div>
                  <span className={styles.tool}>{tool}</span>
                  <p>{purpose}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Production process</h2>
          <ol className={styles.steps}>
            {project.process.map(({ title, text }) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Results</h2>
          <ul className={styles.results}>{study.results.map(result => <li key={result}>{result}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
