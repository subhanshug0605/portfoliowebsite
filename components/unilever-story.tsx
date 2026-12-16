import type { Media } from "../content/projects";
import { doveFilm, doveVisuals, unileverProject as project, unileverSections } from "../content/unilever";
import { ProductLoop } from "./motion-story";
import { GalleryItem } from "./project-gallery";
import styles from "./unilever-story.module.css";

function ProductFilms({ films }: { films: (Media & { poster: string })[] }) {
  return (
    <div className={films.length === 1 ? styles.singleFilm : styles.grid}>
      {films.map(film => (
        <figure key={film.src}>
          <ProductLoop film={film} />
          <figcaption>{film.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function UnileverStory() {
  const [master] = doveVisuals;
  return (
    <div>
      <header className={`page-intro ${styles.heading}`}>
        <h1>{project.title}<span>.</span></h1>
      </header>

      <div className="detail-copy">
        <section>
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>
      </div>

      <section className={`project-gallery ${styles.section}`} aria-labelledby="unilever-dove">
        <h2 id="unilever-dove">Dove Acti-Shake!</h2>
        <ProductFilms films={[doveFilm]} />
        <figure className={styles.lead}>
          <GalleryItem media={master.media} eager />
          <figcaption>{master.label}</figcaption>
        </figure>
      </section>

      {unileverSections.map(({ id, title, media, films, loops }) => (
        <section key={id} className={`project-gallery ${styles.section}`} aria-labelledby={`unilever-${id}`}>
          <h2 id={`unilever-${id}`}>{title}</h2>
          {films && <ProductFilms films={films} />}
          <div className={loops ? styles.portraits : styles.grid}>
            {media.map(item => <GalleryItem key={item.src} media={item} />)}
          </div>
          {loops && (
            <div className={styles.portraits}>
              {loops.map(loop => <ProductLoop key={loop.src} film={loop} />)}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
