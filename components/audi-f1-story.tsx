import type { Project } from "../content/projects";
import { Icon } from "./icon";
import styles from "./audi-f1-story.module.css";

export function AudiF1Story({ project }: { project: Project }) {
  return (
    <div className={styles.story}>
      <header className="page-intro">
        <a href="/work/" className="text-link"><Icon name="work" />All selected work</a>
        <h1>{project.title}. {project.subtitle && <span className={styles.subtitle}>{project.subtitle}</span>}</h1>
        <p>{project.overview}</p>
      </header>

      <section className={styles.film} aria-label="Final film">
        <video autoPlay muted loop playsInline preload="metadata" aria-label="Audi F1 Singapore Livery final film">
          <source src="/work/audi-f1/film.mp4" type="video/mp4" />
        </video>
        <div>
          <h2>Quiet. Until It Isn’t.</h2>
          <p>12 seconds · 9:16 · Spec film</p>
          <p>{project.challenge}</p>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="audi-process">
        <h2 id="audi-process">Process</h2>
        {project.process?.map(({ title, text, evidence }) => (
          <section className={styles.stage} key={title}>
            <h3>{title}</h3>
            <div>
              <p>{text}</p>
              {evidence && (
                <figure>
                  {evidence.src.endsWith(".mp4") ? (
                    <video autoPlay muted loop playsInline preload="metadata" aria-label={evidence.caption}>
                      <source src={evidence.src} type="video/mp4" />
                    </video>
                  ) : (
                    <a href={evidence.src} aria-label={`Open full-size image: ${evidence.caption}`}>
                      {/* These local sheets vary in size and open at the supplied resolution. */}
                      <img src={evidence.src} alt={evidence.caption} loading="lazy" decoding="async" />
                    </a>
                  )}
                  <figcaption>{evidence.caption}</figcaption>
                </figure>
              )}
            </div>
          </section>
        ))}
      </section>

      <p className={styles.note}>This is a private exploration and does not associate with Audi.</p>
    </div>
  );
}
