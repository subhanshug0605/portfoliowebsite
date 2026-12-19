"use client";

import { useEffect, useRef, useState } from "react";
import type { Media, Project } from "../content/projects";
import { FilmHero, GalleryItem, useProjectGallery } from "./project-gallery";
import { ProjectCredits } from "./project-credits";
import { Visual } from "./project-grid";

function useLoopGrid(paused?: boolean) {
  const grid = useRef<HTMLDivElement>(null);
  const { isOpen } = useProjectGallery();

  useEffect(() => {
    const videos = grid.current!.querySelectorAll("video");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !(paused ?? reduced.matches) && !isOpen) {
          video.play().catch(() => {}); // Keep the poster when autoplay is blocked.
        } else video.pause();
      }
    });
    function refresh() {
      observer.disconnect();
      videos.forEach(video => observer.observe(video));
    }
    refresh();
    reduced.addEventListener("change", refresh);
    return () => {
      reduced.removeEventListener("change", refresh);
      observer.disconnect();
      videos.forEach(video => video.pause());
    };
  }, [isOpen, paused]);
  return grid;
}

export function ProductLoop({ film }: { film: Media }) {
  const grid = useLoopGrid();
  return (
    <div ref={grid}>
      <video src={film.src} poster={film.poster} width={film.width} height={film.height}
        muted playsInline loop preload="metadata" aria-label={film.alt} />
    </div>
  );
}

export function FilmGallery({ items }: { items: Media[] }) {
  const [paused, setPaused] = useState<boolean>();
  const grid = useLoopGrid(paused);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  return (
    <section>
      <div className="section-heading">
        <h2>GALLERY</h2>
        <button type="button" className="eyebrow" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"} loops
        </button>
      </div>
      <div ref={grid} className="media-pair film-frames">
        {items.map(media => (
          <GalleryItem key={media.src} media={media}>
            {media.kind === "video" ? (
              <video src={media.src} poster={media.poster} width={media.width} height={media.height}
                muted playsInline loop preload="none" aria-label={media.alt} />
            ) : <Visual media={media} />}
          </GalleryItem>
        ))}
      </div>
    </section>
  );
}

export function SummitStory({ project }: { project: Project }) {
  const loops = useLoopGrid();
  const { film, cover, gallery } = project;
  if (!film || !gallery) return null;
  const [outline, light, stage, blocking, curtains, paired, left, right, actions, counter, closing, venue] = gallery;
  function clip(media: Media) {
    return (
      <GalleryItem media={media}>
        <video src={media.src} poster={media.poster} width={media.width} height={media.height}
          muted playsInline loop preload="none" aria-label={media.alt} />
      </GalleryItem>
    );
  }
  return (
    <div className="tata-story summit-story" ref={loops}>
      <FilmHero film={film} cover={cover} title={<>YouTube Creator<br />Summit 2026</>} subtitle={project.subtitle ?? project.format} />
      <section className="brief-layout">
        <div className="copy">
          <h2>OVERVIEW</h2>
          <p>{project.overview}</p>
          <p>{project.approach}</p>
          <p>The participating creators had a combined subscriber base of over <a className="summit-inline-source" href="https://in.linkedin.com/in/priyanka-shahane-03194814" target="_blank" rel="noreferrer">740 million</a>.</p>
          {project.source && <a className="text-link summit-source" href={project.source.url} target="_blank" rel="noreferrer">{project.source.credit} ↗</a>}
        </div>
        <aside className="project-credit" aria-label="My role">
          <span className="eyebrow">My role</span>
          {project.roles?.map(item => <strong key={item}>{item}</strong>)}
        </aside>
      </section>
      <section>
        <div className="copy">
          <h2>DESIGNING FOR ARCHITECTURE</h2>
          <p>{project.challenge}</p>
          <h3>Building the 3D stage</h3>
          <p>The sequence begins by tracing the architecture with red outlines. Light reveals the dome and columns, establishing the building before the curtains open to turn its two wings into stages.</p>
        </div>
        <div className="summit-frames">
          {[outline, light, stage].map((frame, index) => (
            <figure key={frame.src}>
              <GalleryItem media={frame} />
              <figcaption className="eyebrow">{["00:10 · Silhouette", "00:16 · Lighting", "00:33 · Open stage"][index]}</figcaption>
            </figure>
          ))}
        </div>
        <figure className="summit-venue">
          <GalleryItem media={venue} />
          <figcaption className="eyebrow">Projection mapping at Raffles Udaipur</figcaption>
        </figure>
        <h3>Behind the scenes in Blender</h3>
        <p className="copy">The virtual set creates the impression of depth within a fixed frontal projection. This clay render from the original Blender scene reveals the geometry behind that illusion, including the curved balconies and staircase.</p>
        {clip(blocking)}
        <h3>Opening the stage</h3>
        <p className="copy">Traditional puppetry connects the film to its Indian setting. As the puppets draw back the curtains, the façade becomes a theatre for the creators’ stories.</p>
        {clip(curtains)}
      </section>
      <section>
        <div className="copy">
          <h2>FROM EVERYDAY STORIES TO CONTENT</h2>
          <p>AI-generated video helped bring human stories into the 3D set. In the sari sequence, one wing shows a woman folding fabric while the other reveals someone filming her. The two perspectives show how an everyday skill can be shared with an audience. Matching the light, colour and framing connects the two views across the façade.</p>
        </div>
        {clip(paired)}
        <h3>Details from the left and right wings</h3>
        <div className="media-pair">{clip(left)}{clip(right)}</div>
      </section>
      <section>
        <div className="copy">
          <h2>YOUTUBE IN MOTION</h2>
          <p>Working within YouTube’s motion guidelines, we translated familiar platform behaviours into architectural graphics. The playback bar runs along the building’s ledge. Share, Like and Subscribe become part of the performance, connecting the act of creating with the community around it.</p>
        </div>
        {clip(actions)}
        <p className="copy">The film then shifts from individual stories to the collective reach of creators. A ribbon of images travels across the building, followed by rolling digits that take over the spaces between its columns.</p>
        {clip(counter)}
        <h3>Returning to the opening frame</h3>
        <p className="copy">The puppets return to close the theatre, and the architecture fades back to a red outline. The play button remains at the centre, bringing the story back to where every creator begins.</p>
        {clip(closing)}
      </section>
      {project.credits && <ProjectCredits entries={project.credits} />}
    </div>
  );
}

export function MotionStory({ project }: { project: Project }) {
  const story = project.motionStory;
  const hero = project.gallery?.find(media => media.src === story?.heroClip);
  const loops = useLoopGrid();

  if (!story) return null;
  return (
    <div ref={loops} className="tata-story">
      {hero && (
        <header className="hero-frame case-hero still-hero motion-hero">
          <GalleryItem media={hero}>
            <video className="block w-full h-auto" src={hero.src} poster={hero.poster}
              width={hero.width} height={hero.height} muted loop playsInline preload="auto" aria-label={hero.alt} />
          </GalleryItem>
          <div className="hero-content">
            <div>
              <h1>{project.title}. <span className="tata-subtitle">{project.subtitle ?? project.format}</span></h1>
            </div>
          </div>
        </header>
      )}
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
      <section>
        <h2>MOTION DESIGN</h2>
        <div className="media-pair">
          {project.gallery?.map(media => (
            <GalleryItem key={media.src} media={media}>
              <video src={media.src} poster={media.poster} width={media.width} height={media.height}
                muted playsInline loop preload="none" aria-label={media.alt} />
            </GalleryItem>
          ))}
        </div>
      </section>
      <ProjectCredits entries={[["Client", project.client], ...story.credits]} />
    </div>
  );
}
