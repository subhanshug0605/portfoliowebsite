"use client";

import { useEffect, useRef, useState } from "react";
import type { Media, Project } from "../content/projects";
import { Icon } from "./icon";
import { ProjectCredits } from "./project-credits";
import { FilmHero, GalleryItem, useProjectGallery } from "./project-gallery";
import styles from "./meea-story.module.css";

function Foyer({ clips }: { clips: Media[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const { isOpen } = useProjectGallery();
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const element = grid.current!;
    const videos = Array.from(element.querySelectorAll("video"));
    const observer = new IntersectionObserver(([entry]) => {
      for (const video of videos) {
        if (!entry.isIntersecting || paused || isOpen) video.pause();
        else video.play().catch(() => {});
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [paused, isOpen]);

  return (
    <section>
      <div className={`copy ${styles.overview}`}>
        <h2>BEYOND THE STAGE</h2>
        <p>The foyer brought a different challenge. Guests could encounter the animation at any point in its cycle.</p>
        <p>The motion was structured around a repeating sequence of category titles, nominee identities and project photographs, maintaining enough context for someone joining halfway through.</p>
        <p>The same visual language adapted to a different screen, viewing distance and pace.</p>
      </div>
      <div className={styles.controls}>
        <span>Foyer wall · Four excerpts from the shortlist</span>
        <button type="button" className="text-link" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"} loops
        </button>
      </div>
      <div ref={grid} className={`media-pair ${styles.grid}`}>
        {clips.map(clip => (
          <GalleryItem key={clip.src} media={clip}>
            <video src={clip.src} poster={clip.poster} width={clip.width} height={clip.height}
              muted loop playsInline preload="none" aria-label={clip.alt} />
          </GalleryItem>
        ))}
      </div>
    </section>
  );
}

const cues = [
  [0, "Opening"], [8, "Category"], [26.96, "Nominees"], [40, "Shortlist"], [56, "Winner"], [76, "Reset"],
] as const;

const lowerScreen = [
  ["00:34", "The list grows with each announcement."],
  ["00:44", "All seven names stay up together."],
  ["01:05", "The sponsor takes over as the winner appears at centre stage."],
];

function Stage() {
  const player = useRef<HTMLVideoElement>(null);
  const { isOpen } = useProjectGallery();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (isOpen) player.current?.pause();
  }, [isOpen]);

  return (
    <section className="offset">
      <div className={`copy ${styles.overview}`}>
        <h2>DESIGNING FOR SCALE</h2>
        <p>A single award category is fairly straightforward to animate. Multiply that by 35, introduce varying name lengths, logos, photographs and last-minute revisions, and the production approach starts to matter as much as the design itself.</p>
        <p>Working within the established show structure and timings, I focused on repeatable animation behaviours, typography and visual hierarchy. The content could change with every category while the motion remained consistent.</p>
      </div>
      <video ref={player} className={styles.stage} width="1920" height="560" controls playsInline preload="none"
        aria-label="Best Employer of the Year, eight LED feeds arranged in a flat stage view"
        src="/work/meea/stage.mp4" poster="/work/meea/stage.webp"
        onTimeUpdate={event => {
          const time = event.currentTarget.currentTime;
          setActive(cues.filter(([start]) => time >= start).length - 1);
        }}>
        <track kind="captions" src="/work/meea/stage.vtt" srcLang="en" label="English" />
      </video>
      <div className={styles.controls}>
        <span>Best Employer of the Year · Eight LED screens</span>
        <div className={styles.cues} role="group" aria-label="Jump to a stage cue">
          {cues.map(([time, name], i) => (
            <button key={name} type="button" className="text-link" aria-pressed={active === i}
              onClick={() => {
                const video = player.current!;
                setActive(i);
                video.currentTime = time;
                video.play().catch(() => {});
              }}>{name}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MeeaStory({ project }: { project: Project }) {
  const { cover, film, gallery = [], roles, title, format } = project;
  const workflowPhoto = gallery[7];
  if (!cover || !film) return null;

  return (
    <div className={`tata-story ${styles.story}`}>
      <FilmHero film={film} cover={cover} title={title} format={format} playLabel="Play teaser" />
      <section className="brief-layout">
        <div className={`copy ${styles.overview}`}>
          <h2>OVERVIEW</h2>
          <p>35 award categories, 228 nominees and eight LED screens.</p>
          <p>I worked on the motion design, covering category titles, nominee and winner cards, sponsor loops and the foyer shortlist.</p>
          <p>The challenge was to develop a motion language that could accommodate hundreds of variations while maintaining consistency across the entire show.</p>
        </div>
        <aside className="project-credit" aria-label="My role">
          <span className="eyebrow">My role</span>
          {roles?.map(role => <strong key={role}>{role}</strong>)}
        </aside>
      </section>
      <Stage />
      <Foyer clips={gallery.slice(0, 4)} />
      <section>
        <div className={`copy ${styles.overview}`}>
          <h2>MOTION AS A SYSTEM</h2>
          <p>The graphics were built in HTML, with layouts driven by the event data. Typography adapted to different name lengths, while animation timing and transitions followed a common set of rules.</p>
          <p>This separated the motion behaviour from the content. A correction to a nominee's name or a sponsor replacement could be accommodated without rebuilding the animation or re-rendering the entire sequence.</p>
          <p>The graphics could be previewed directly in a browser, making revisions and visual checks part of the design process.</p>
        </div>
        <div className="media-pair products">
          {gallery.slice(4, 7).map((item, i) => (
            <figure key={item.src}>
              <GalleryItem media={item} />
              <figcaption className={styles.caption}>
                <span>{lowerScreen[i][0]}</span> {lowerScreen[i][1]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="offset">
        <div className={`copy ${styles.overview}`}>
          <h2>THE PRODUCTION WORKFLOW</h2>
          <p>AI-assisted development helped create the tools behind the production, automating repetitive tasks across hundreds of graphic variations.</p>
          <p>My focus remained on how the graphics moved, how long information stayed visible and how transitions carried the audience from a category announcement through to the winner reveal.</p>
        </div>
        {workflowPhoto && (
          <div className={styles.workflow}>
            <GalleryItem media={workflowPhoto} />
          </div>
        )}
      </section>
      <ProjectCredits entries={[
        ["Studio", "Hueman Creative"],
        ["Creative Direction", "Caje Afonso"],
        ["Creative Producer", "Sanket Wakudkar"],
        ["Motion Design", "Subhanshu Gajbhiye"],
        ["Motion Design and Show Systems", "Vrajesh Pithadiya"],
        ["3D Modelling", "Hardik Shukla"],
      ]} />
      <a className={`text-link ${styles.source}`} href="https://vrajesh.design/work/meea-2026/">
        Project footage via Vrajesh Pithadiya <Icon name="upRight" />
      </a>
    </div>
  );
}
