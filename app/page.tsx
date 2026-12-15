import { Artwork } from "../components/artwork";
import { Icon } from "../components/icon";
import { ShowreelLink } from "../components/showreel";
import { ProjectGrid } from "../components/project-grid";
import { ContactBand } from "../components/site-shell";
import { projects } from "../content/projects";
import { site } from "../content/site";

import { SelectedBrands } from "../components/selected-brands";

export default function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="home-title">
        <div className="hero-frame">
          {site.homeLoop ? (
            <video className="reel-background" src={site.homeLoop} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} />
          ) : <Artwork />}
          <div className="hero-content">
            <h1 id="home-title" className="hero-positioning">{site.positioning}</h1>
            <ShowreelLink />
          </div>
        </div>
      </section>
      <section className="wrap work-section" id="selected-work" aria-labelledby="selected-title">
        <div className="section-heading">
          <h2 id="selected-title">Selected Work<span>.</span></h2>
        </div>
        <ProjectGrid projects={projects.slice(0, 4)} />
        <div className="work-more">
          <a href="/work/" className="text-link"><Icon name="work" />Show more</a>
        </div>
      </section>
      <section className="practice-section">
        <div className="wrap practice-inner">
          <p className="eyebrow">About the practice</p>
          <div>
            <h2>Visual concept<br />to Delivery.</h2>
            <p>I work across motion design, CGI and visual communication, bringing together creative direction, design and technology to tell stories.</p>
            <p>I'm drawn to the decisions that shape a visual before production begins, from finding the right storytelling format to developing systems and workflows that carry an idea through delivery.</p>
            <a className="text-link" href="/about/">More about me<Icon name="right" /></a>
          </div>
        </div>
      </section>
      {site.credits.length > 0 && (
        <section className="wrap credits-section">
          <h2>Selected credits</h2>
          <ul className="credit-list">{site.credits.map((credit) => <li key={credit}>{credit}</li>)}</ul>
        </section>
      )}
      <SelectedBrands />
      <ContactBand />
    </>
  );
}
