import { ProjectCredits } from "./project-credits";
import { ProjectFilm } from "./project-film";
import { GalleryItem, ProjectGallery } from "./project-gallery";

const products = [
  "Smart Switch - SW07", "Microwave Sensor", "PIR Sensor - WiFi",
  "Dimmable Light Round", "Curtain Controller", "Light Dimmer",
  "16A Switch", "6M touch panel", "8M touch panel",
].map((alt, index) => ({
  src: `/work/tata/tataproductstatic_${String(index + 1).padStart(2, "0")}.webp`,
  width: 1920, height: 1080, alt,
}));
const storyboards = [
  { src: "/work/tata/tata_sb1.webp", width: 1708, height: 1250, alt: "Light Dimmer storyboard" },
  { src: "/work/tata/tata_sb2.webp", width: 1708, height: 1250, alt: "16A storyboard" },
];

export function TataStory() {
  const story = (
    <div className="tata-story">
      <ProjectFilm />
      <section className="brief-layout">
        <div className="copy">
          <h2>BRIEF</h2>
          <p>TATA Power EZ Homes is a smart home ecosystem spanning 5 product categories,<br />
            The brief was to introduce the full ecosystem to two audiences simultaneously: consumers discovering smart home for the first time, and retailers who needed to confidently communicate product value.<br />
            The core ask a clear way to communicate product value across retail, digital, and live event environments.</p>
        </div>
        <aside className="project-credit" aria-label="My role">
          <span className="eyebrow">My role</span>
          <strong>Creative Director<br />Motion Designer<br />Compositor<br />Editor</strong>
        </aside>
      </section>
      <section className="offset">
        <div className="copy">
          <h2>THE CHALLENGE</h2>
          <p>The ecosystem consisted of 17 products spread across modular touch switches, motion sensors, sensor-based lighting, converters, and touch panels.<br />
            The challenge was helping viewers understand where each product fits into everyday life.<br />
            The deeper problem was cognitive load. Smart home products are inherently feature-dense. Every product does multiple things, minimising feature overlap to avoid repetition.</p>
        </div>
      </section>
      <section>
        <div className="copy">
          <h2>STRATEGIC DIRECTION</h2>
          <h3>Start With the Human, Not the Product</h3>
          <p>Rather than leading with features, the creative direction anchored every film in a moment of daily life. Products appeared only when relevant to the situation.<br />
            This reframe changed everything downstream and shifted attention from features to usefulness.</p>
        </div>
        <video autoPlay muted loop playsInline src="/work/tata/startwithhuman.mp4" width="1920" height="1080" aria-label="Bedroom film" />
      </section>
      <section className="offset">
        <div className="copy">
          <h3>Solving Temporal Context</h3>
          <p>A timeline clock was designed to provide context without interrupting the story.<br />
            The system quietly communicated morning routines, workday automation, evening lighting, and night-time security scenarios.<br />
            Viewers understood when a product became relevant.</p>
        </div>
        <video autoPlay muted loop playsInline src="/work/tata/tata_eventclock.mp4" width="1920" height="450" aria-label="Timeline clock" />
      </section>
      <section>
        <div className="copy">
          <h3>Visualizing Automation</h3>
          <p>The challenge was making automation feel trustworthy.<br />
            A timeline-inspired visual treatment was developed to show actions executing over time, giving viewers confidence that scheduled events were working as intended.</p>
        </div>
        <video autoPlay muted loop poster="/work/tata/automation.webp" src="/work/tata/tata_visualizating_atomation.mp4" width="1039" height="584" playsInline aria-label="Scheduled automation" />
      </section>
      <section>
        <div className="copy">
          <h3>Making Products Easy To Identify</h3>
          <p>Retail viewers and online viewers consume information differently. To support both environments, a dual title system was designed.</p>
        </div>
        <div className="media-pair">
          <video autoPlay muted loop playsInline width="1920" height="1080" src="/work/tata/tatatitles_descriptivetext.mp4" aria-label="Expanded product title" />
          <video autoPlay muted loop playsInline width="1920" height="1080" src="/work/tata/tatatitles_shorttext.mp4" aria-label="Compact product title" />
        </div>
        <div className="media-pair products">
          {products.map(media => <GalleryItem key={media.src} media={media} />)}
        </div>
      </section>
      <section>
        <h3>Storyboards</h3>
        <div className="media-pair">
          {storyboards.map(media => <GalleryItem key={media.src} media={media} />)}
        </div>
      </section>
      <section>
        <h3>Behind the scenes</h3>
        <div className="media-pair">
          <video autoPlay muted loop poster="/work/tata/titles.webp" src="/work/tata/tata_text_bts.mp4" width="517" height="265" playsInline aria-label="Product title animation" />
          <video autoPlay muted loop poster="/work/tata/studio.webp" src="/work/tata/tata_3d_bts.mp4" width="517" height="265" playsInline aria-label="Bedroom scene setup" />
        </div>
      </section>
      <section className="offset">
        <div className="copy">
          <h3>What this project demonstrates</h3>
          <p>Systems thinking over one-off execution. A visual design system built to scale across 5 films without losing coherence or identity.<br />
            Cognitive load management deliberate decisions about what to show, when to show it, and what to leave out making complex technology feel accessible.<br />
            Motion design as animation and interface design used as storytelling tools.</p>
        </div>
      </section>
      <ProjectCredits
        entries={[
          ["Studio", "Pixel Grid Studios"],
          ["Creative Director", "Subhanshu Gajbhiye"],
          ["Storyboards", "Dwarkesh Bodana", "Krishna Kothari"],
          ["3D Generalist", "Akash Sawant", "Aditya Mengulkar", "Viswanathan"],
          ["Lead Designer", "Shrishti Chavan"],
          ["Motion Designer", "Subhanshu Gajbhiye"],
          ["2D/Illustrations", "Pratiksha Nighot"],
          ["CG Compositor/Editor", "Subhanshu Gajbhiye"],
        ]}
      />
    </div>
  );

  return <ProjectGallery items={[...products, ...storyboards]}>{story}</ProjectGallery>;
}
