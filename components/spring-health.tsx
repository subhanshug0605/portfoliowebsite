"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "../content/projects";
import { Icon } from "./icon";
import { ProjectCredits } from "./project-credits";
import { useGalleryViewer } from "./project-gallery";
import { Visual } from "./project-grid";
import styles from "./spring-health.module.css";

const base = "/work/springhealth/";
const rows = [
  ["loop-01", "loop-02"],
  ["image-01", "image-02", "image-03", "image-04"],
  ["loop-03", "loop-04"],
  ["image-05", "image-06", "image-07"],
  ["loop-05", "loop-06"],
  ["loop-07"],
  ["archive-01", "archive-02", "archive-03"],
];
const items = ["film", ...rows.flat()];
const descriptions: Record<string, string> = {
  "image-01": "Spring Health’s first therapy session in 2016 and the people helped since",
  "image-02": "Compassionate - We will never abandon anyone",
  "image-03": "Pragmatic - We are clear on how to address the challenges ahead",
  "image-04": "Purposeful - We find the way, confident in the value of our knowledge",
  "image-05": "Eight illustrated icons on coloured circles",
  "image-06": "Spring Health mobile website",
  "image-07": "Printed brand materials with the leaf symbol",
  "archive-01": "A white curved path surrounded by foliage",
  "archive-02": "Palm trees reflected in water beside the path",
  "archive-03": "Overhead view of the leaf-shaped garden",
};

function Frame({ name, expanded = false }: { name: string; expanded?: boolean }) {
  if (name === "film") return <iframe title="Spring Health brand reveal"
    src="https://player.vimeo.com/video/1082959509?autoplay=1&byline=0&title=0&portrait=0&dnt=1"
    allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />;
  if (name.startsWith("loop")) return <video src={base + name + ".mp4"} muted loop playsInline
    controls={expanded} autoPlay={expanded} preload="metadata" aria-label={"Motion excerpt " + name.slice(-2)} />;
  const width = name.startsWith("archive") ? 1920 : 3840;
  return <Visual eager={expanded} media={{ src: base + name + ".avif", alt: descriptions[name], width, height: width * 9 / 16 }} />;
}

export function SpringHealth({ project }: { project: Project }) {
  const { active, open, viewer } = useGalleryViewer(items.length, index =>
    <Frame key={index} name={items[index]} expanded />
  );
  const [paused, setPaused] = useState(false);
  const gallery = useRef<HTMLElement>(null);
  const hero = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const videos = gallery.current!.querySelectorAll("video");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !paused && active === null) video.play().catch(() => {});
        else video.pause();
      }
    });
    if (hero.current) observer.observe(hero.current);
    videos.forEach(video => observer.observe(video));
    return () => observer.disconnect();
  }, [paused, active]);

  const play = <span className="button button-light"><Icon name="play" />&nbsp; Play full film</span>;

  return <div className="tata-story">
    <header className="hero-frame case-hero still-hero">
      <button type="button" className="gallery-trigger" aria-haspopup="dialog" aria-label="Expand Spring Health motion excerpt"
        onClick={() => open(items.indexOf("loop-02"))}>
        <video ref={hero} className="block w-full h-auto" src={base + "loop-02.mp4"} poster={project.cover?.src}
          width="1920" height="1080" muted loop playsInline preload="auto" />
      </button>
      <div className="hero-content">
        <div>
          <h1>{project.title}. <span className="tata-subtitle">{project.subtitle ?? project.format}</span></h1>
        </div>
        <button aria-haspopup="dialog" onClick={() => open(0)}>{play}</button>
      </div>
    </header>
    <section id="overview" className={`brief-layout ${styles.overview}`}>
      <div className="copy">
        <h2>OVERVIEW</h2>
        <p>{project.overview}</p>
        <p>Spring Health is a US mental health benefits platform. The challenge was to convey care without making the film feel clinical or overly sentimental.</p>
        <p>Leaf-inspired forms and gentle typography carry the film from motion graphics into live footage. It closes with a montage of the people Spring Health serves.</p>
      </div>
      <aside className="project-credit" aria-label="My role">
        <span className="eyebrow">My role</span>
        {project.roles?.map(role => <strong key={role}>{role}</strong>)}
      </aside>
    </section>
    <section id="media" ref={gallery} className={styles.gallery}>
      <div className={styles.heading}>
        <h2>GALLERY</h2>
        <button className="eyebrow" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"} loops</button>
      </div>
      <button className={styles.film} aria-haspopup="dialog" onClick={() => open(0)}>
        <Frame name="archive-01" />{play}
      </button>
      {rows.map(row => <div key={row[0]} className={styles.row}>
        {row.map(name => <button key={name} className="gallery-trigger" aria-haspopup="dialog" onClick={() => open(items.indexOf(name))}
          aria-label={"Expand " + (descriptions[name] ?? "motion excerpt " + name.slice(-2))}><Frame name={name} /></button>)}
      </div>)}
    </section>
    <ProjectCredits
      entries={[
        ["Studio", "Eleven Eleven Studios"],
        ["Creative Producer", "Shreedhar Bhende"],
        ["Creative Direction", "Vrajesh Pithadiya"],
        ["Motion Design", "Vrajesh Pithadiya", "Subhanshu Gajbhiye"],
        ["CG Lead", "Ansh Chandpara"],
        ["3D Generalist", "Subhanshu Gajbhiye"],
      ]}
    />
    {viewer}
  </div>;
}
