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
  const { film, cover, title, format, gallery } = project;
  if (!film || !gallery) return null;
  const [outline, light, stage, blocking, curtains, paired, left, right, guidelines, actions, counter, closing] = gallery;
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
      <header className="page-intro">
        <p className="eyebrow">{format}</p>
        <h1>{title}<span>.</span></h1>
      </header>
      <section className="brief-layout">
        <div className="copy">
          <h2>THE IDEA</h2>
          <p>{project.approach}</p>
        </div>
        <aside className="project-credit" aria-label="My role">
          <span className="eyebrow">My role</span>
          {project.roles?.map(item => <strong key={item}>{item}</strong>)}
        </aside>
      </section>
      <FilmHero film={film} cover={cover} format="Full film · 01:43" />
      <section>
        <div className="copy">
          <h2>PROCESS</h2>
          <h3>Building the 3D stage</h3>
          <p>The opening introduces the building in stages. Red lines establish its silhouette. Light moves across the dome and columns, drawing the eye to the centre before the puppets pull our attention out towards the wings.</p>
        </div>
        <div className="summit-frames">
          {[outline, light, stage].map((frame, index) => (
            <figure key={frame.src}>
              <GalleryItem media={frame} />
              <figcaption className="eyebrow">{["00:10 · Silhouette", "00:16 · Lighting", "00:33 · Open stage"][index]}</figcaption>
            </figure>
          ))}
        </div>
        <h3>Behind the scenes in Blender</h3>
        <p className="copy">The final film keeps the camera facing the building head-on. This clay render moves around the original Blender set to show how far the balconies curve back and how the staircase winds through the right wing.</p>
        {clip(blocking)}
        <h3>Opening the stage</h3>
        <p className="copy">The puppets give the scene change a physical cue. As they pull the curtains apart, the folds in the fabric lead into the curves of the balconies, opening up space for the next story.</p>
        {clip(curtains)}
      </section>
      <section>
        <div className="copy">
          <h2>INTEGRATING AI VIDEO</h2>
          <p>In the sari sequence, the first view is close enough to follow the woman’s hands as she folds the fabric. The second pulls back to include the phone and the creator behind it. The warm light and the orange sari connect the two AI-generated views across the columns.</p>
        </div>
        {clip(paired)}
        <h3>Details from the left and right wings</h3>
        <div className="media-pair">{clip(left)}{clip(right)}</div>
      </section>
      <section>
        <div className="summit-reference">
          <div>
            <p>I worked within YouTube’s motion guidelines. In the reference film, video frames tilt and slide past one another, and the playback bar follows the action.</p>
            <p>For the Summit, the building had to stay in place. I used the ledge beneath the dome as a track for the playback bar and kept the quicker transitions inside the wings.</p>
          </div>
          <figure>
            {clip(guidelines)}
            <figcaption className="eyebrow">Brand reference · YouTube motion system</figcaption>
          </figure>
        </div>
        <h3>Motion in the Summit film</h3>
        <p className="copy">The cricket shot continues on the left while the performance on the right gives way to a quick sequence of Share, Like and Subscribe icons.</p>
        {clip(actions)}
        <p className="copy">For the counter sequence, the two wings become one continuous display. A ribbon of images travels behind the columns, then the spaces between them become slots for the rolling digits.</p>
        {clip(counter)}
        <h3>Returning to the opening frame</h3>
        <p className="copy">The puppets return as the light recedes. The building settles back into a red outline, leaving the play button at the centre.</p>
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
              <p className="eyebrow">{story.disciplines}</p>
              <h1>{project.title}.</h1>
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
