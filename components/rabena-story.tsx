import type { Media, Project } from "../content/projects";
import { GalleryItem, ProjectGallery } from "./project-gallery";
import { StoneRotation } from "./stone-rotation";

function clip(file: string, alt: string, width: number, height: number): Media {
  const base = "/work/rabena/adaptive/" + file;
  return { kind: "video", src: base + ".mp4", poster: base + ".jpg", alt, width, height };
}

const formats = [
  clip("exports/aquamarine-en-16x9", "16:9 landscape", 1920, 1080),
  clip("exports/aquamarine-en-4x3", "4:3", 1440, 1080),
  clip("exports/aquamarine-en-1x1", "1:1 square", 1080, 1080),
  clip("exports/aquamarine-en-9x16", "9:16 vertical", 608, 1080),
];
const languages = [
  clip("exports/peridot-en-1x1", "Peridot · English", 1080, 1080),
  clip("exports/peridot-fr-1x1", "Peridot · French", 1080, 1080),
  clip("exports/peridot-es-1x1", "Peridot · Spanish", 1080, 1080),
];
const stones = [
  clip("exports/pink-sapphire-en-16x9", "Pink Sapphire · English", 1920, 1080),
  clip("exports/ruby-en-16x9", "Ruby · English", 1920, 1080),
];
const automated = [
  clip("exports/raw-sapphire-fr-16x9", "Raw Sapphire · French · 16:9", 1920, 1080),
  clip("exports/amethyst-en-1x1", "Amethyst · English · 1:1", 1080, 1080),
  clip("exports/ruby-es-9x16", "Ruby · Spanish · 9:16", 608, 1080),
];
const bts = [clip("03-controls", "Essential Graphics controls", 1280, 720), clip("06-delivery", "Variation selection and render queue", 1280, 720)];

export function RabenaStory({ project }: { project: Project }) {
  const original = project.gallery ?? [];
  return <ProjectGallery items={[project.cover, ...original, ...formats, ...stones, ...languages, ...automated, ...bts]}>
    <div className="tata-story">
      <header className="hero-frame case-hero still-hero">
        <GalleryItem media={project.cover} eager />
        <div className="hero-content"><div><h1>{project.title}. <span className="tata-subtitle">Adaptive Visual System</span></h1></div></div>
      </header>
      <section className="brief-layout"><div className="copy"><h2>Overview</h2>
        <p>Rabena commissioned six rotating gemstones for social media. The pear-cut ruby catches light in sharp flashes. On the amethyst cluster, dozens of small faces catch it at once.</p>
        <p>I revisited the catalogue as an independent After Effects study in adaptable motion, lighting and automation. The system carries the original rotations into new layouts and generates the selected language and format variations.</p>
      </div><aside className="project-credit"><span className="eyebrow">Study focus</span><strong>Product CGI</strong><strong>Motion design</strong><strong>Pipeline automation</strong></aside></section>
      <section><h2>CG RENDERS</h2><div className="rabena-render-strip">{original.map(media => <StoneRotation key={media.src} media={media} />)}</div></section>
      <section><div className="copy"><h2>ONE STONE, FOUR FORMATS</h2>
        <p>The same Aquamarine film runs in 16:9, 4:3, 1:1 and 9:16. In the wide layout, the title and stone sit side by side. The other formats stack them and adjust the stone’s scale to fit the frame.</p></div>
        <div className="media-pair rabena-formats">{formats.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>
      <section><div className="copy"><h2>CHANGING THE PRODUCT</h2>
        <p>One selection in Essential Graphics switches the gemstone rotation, copy and button colour together. Pink Sapphire and Ruby share the same English landscape layout and animation timing.</p></div>
        <div className="media-pair">{stones.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>
      <section><div className="copy"><h2>LOCALISING THE COPY</h2>
        <p>These square editions keep the same Peridot rotation across English, French and Spanish. Switching language loads the gemstone name, description and call to action from the shared copy catalogue.</p></div>
        <div className="media-pair rabena-languages">{languages.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>

      <section><div className="copy"><h2>SCRIPTING THE EXPORTS</h2>
        <p>I set up the campaign in a single After Effects project and used four scripts to take the master comp through to delivery.</p></div>
        <ol className="rabena-script-steps">
          <li><h3>01 · Set up the master</h3>
            <p>Link the gemstone rotations and catalogue copy to Product, Language and Product Scale controls in Essential Graphics.</p></li>
          <li><h3>02 · Build the formats</h3>
            <p>Build the delivery comps and check the layout at custom sizes. The same timing carries across the formats.</p></li>
          <li><h3>03 · Check the variants</h3>
            <p>Cycle through the product and language combinations to check the footage, copy, button colour and label fit.</p></li>
          <li><h3>04 · Queue the exports</h3>
            <p>Create a comp per selected combination, name the output by gemstone, language, size and version, and send it to the Render Queue.</p></li>
        </ol>
        <div className="media-pair rabena-automation-renders">{automated.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>

      <section><div className="copy"><h2>BEHIND THE SCENES</h2>
        <p>Essential Graphics exposes the product, size, language, opening and background. The generation script creates only the selected combinations. Each gets its own composition and a render name containing its product, language, format, opening and version.</p></div>
        <div className="media-pair">{bts.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>
    </div>
  </ProjectGallery>;
}
