"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import type { Media } from "../content/projects";
import { Icon } from "./icon";
import { Visual } from "./project-grid";
import styles from "./project-gallery.module.css";

export function useGalleryViewer(count: number, render: (index: number) => ReactNode, aspectRatio = 16 / 9) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function open(index: number) {
    setActive(index);
    dialog.current?.showModal();
  }
  function move(step: number) {
    setActive(index => ((index ?? 0) + step + count) % count);
  }
  const viewer = (
    <dialog ref={dialog} className={styles.viewer} aria-label="Project gallery" onClose={() => setActive(null)}
      onKeyDown={event => {
        if (count < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <button type="button" className={styles.close} aria-label="Close gallery" onClick={() => dialog.current?.close()}>
        <Icon name="close" />
      </button>
      <div className={styles.stage} style={{ aspectRatio }}>
        {active !== null && render(active)}
      </div>
      {count > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.previous} aria-label="Previous item" onClick={() => move(-1)}><Icon name="left" /></button>
          <span aria-live="polite" aria-atomic="true">{(active ?? 0) + 1} / {count}</span>
          <button type="button" className={styles.next} aria-label="Next item" onClick={() => move(1)}><Icon name="right" /></button>
        </div>
      )}
    </dialog>
  );
  return { active, open, viewer };
}

const GalleryContext = createContext<{ open: (src: string) => void; isOpen: boolean } | null>(null);

export function useProjectGallery() {
  const gallery = useContext(GalleryContext);
  if (!gallery) throw new Error("Gallery items need a ProjectGallery parent");
  return gallery;
}

export function ProjectGallery({ items, children, film }: { items: Media[]; children: ReactNode; film?: Media }) {
  // Reserve space for the tallest frame so navigation stays put between formats.
  const ratio = Math.min(16 / 9, ...items.map(item => item.width / item.height));
  const { open, active, viewer } = useGalleryViewer(items.length, index => {
    const media = items[index];
    return media.kind === "video" ? (
      <video key={media.src} src={media.src} autoPlay muted={media !== film} loop={media !== film} controls playsInline poster={media.poster}
        width={media.width} height={media.height} aria-label={media.alt}>
        {media.captions && <track default kind="captions" src={media.captions} srcLang="en" label="English" />}
      </video>
    ) : <Visual key={media.src} media={media} eager />;
  }, ratio);

  function openItem(src: string) {
    const index = items.findIndex(item => item.src === src);
    if (index >= 0) open(index);
  }

  return (
    <GalleryContext.Provider value={{ open: openItem, isOpen: active !== null }}>
      {children}
      {items.length > 0 && viewer}
    </GalleryContext.Provider>
  );
}

export function GalleryItem({ media, eager, children }: { media: Media; eager?: boolean; children?: ReactNode }) {
  const { open } = useProjectGallery();
  return (
    <button type="button" className="gallery-trigger" aria-haspopup="dialog" aria-label={"Expand " + media.alt}
      onClick={() => open(media.src)}>
      {children ?? <Visual media={media} eager={eager} />}
    </button>
  );
}

export function FilmHero({ film, cover, title, subtitle, playLabel = "Play full film" }: {
  film: Media; cover: Media; title?: ReactNode; subtitle?: string; playLabel?: string;
}) {
  const { open } = useProjectGallery();
  return (
    <header className="hero-frame case-hero still-hero">
      <button className="gallery-trigger" type="button" aria-label={"Play " + film.alt}
        aria-haspopup="dialog" onClick={() => open(film.src)}>
        <Visual media={cover} eager />
      </button>
      <div className="hero-content">
        <div>
          {title && <h1>{title}. {subtitle && <span className="tata-subtitle">{subtitle}</span>}</h1>}
        </div>
        <button type="button" className="button button-light" aria-haspopup="dialog" onClick={() => open(film.src)}>
          <Icon name="play" /> {playLabel}
        </button>
      </div>
    </header>
  );
}
