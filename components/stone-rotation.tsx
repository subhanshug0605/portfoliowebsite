"use client";

import { useEffect, useRef, useState } from "react";
import type { Media } from "../content/projects";
import { GalleryItem, useProjectGallery } from "./project-gallery";

export function StoneRotation({ media }: { media: Media }) {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  const { isOpen } = useProjectGallery();

  useEffect(() => {
    const video = player.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (isOpen || !entry.isIntersecting) video.pause();
      else if (!manualPause.current && !motion.matches) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [isOpen]);

  function toggle() {
    const video = player.current!;
    manualPause.current = !video.paused;
    if (video.paused) video.play().catch(() => { video.controls = true; });
    else video.pause();
  }

  return (
    <figure className="stone">
      <GalleryItem media={media}>
        <video ref={player} muted loop playsInline preload="none" poster={media.poster}
          src={media.src} width={media.width} height={media.height}
          aria-label={`${media.alt} rotating through 360 degrees`}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      </GalleryItem>
      <figcaption>
        {media.alt}
        <button type="button" className="eyebrow" onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} ${media.alt}`}>
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}
