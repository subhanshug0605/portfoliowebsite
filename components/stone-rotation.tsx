"use client";

import { useEffect, useRef } from "react";
import type { Media } from "../content/projects";
import { GalleryItem, useProjectGallery } from "./project-gallery";

export function StoneRotation({ media }: { media: Media }) {
  const player = useRef<HTMLVideoElement>(null);
  const { isOpen } = useProjectGallery();

  useEffect(() => {
    const video = player.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (isOpen || !entry.isIntersecting) video.pause();
      else if (!motion.matches) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [isOpen]);


  return (
    <figure className="stone">
      <GalleryItem media={media}>
        <video ref={player} muted loop playsInline preload="none" poster={media.poster}
          src={media.src} width={media.width} height={media.height}
          aria-label={media.alt} />
      </GalleryItem>
      <figcaption>{media.alt}</figcaption>
    </figure>
  );
}
