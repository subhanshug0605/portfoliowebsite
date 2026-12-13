"use client";

import { useRef, useState } from "react";

const filmTitle = "TATA Power - Modular Touch Switches";
const filmUrl = "https://player.vimeo.com/video/1254850181?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=1";

export function ProjectFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  function openFilm() {
    dialog.current?.showModal();
    setPlaying(true);
  }

  return (
    <>
      <header className="hero-frame case-hero">
        <video autoPlay muted loop className="reel-background" playsInline poster="/work/tata/automation.webp" src="/work/tata/tata_visualizating_atomation.mp4" aria-hidden="true" />
        <div className="hero-content">
          <div>
            <p className="eyebrow">Product film series</p>
            <h1>TATA Power<br />EZ Homes. <span className="tata-subtitle">Visual System</span></h1>
          </div>
          <button onClick={openFilm} type="button" className="button button-light" aria-haspopup="dialog">
            <span aria-hidden="true">▶</span> Play full film</button>
        </div>
      </header>
      <dialog ref={dialog} onClose={() => setPlaying(false)} className="film-preview" aria-label={filmTitle}>
        {playing && (
          <iframe
            src={filmUrl}
            title={filmTitle}
            width="1920"
            height="1080"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
        <form method="dialog">
          <span>{filmTitle}</span>
          <button className="button button-dark">Close</button>
        </form>
      </dialog>
    </>
  );
}
