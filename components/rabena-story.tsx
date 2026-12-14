import type { Media, Project } from "../content/projects";
import { GalleryItem, ProjectGallery } from "./project-gallery";
import { StoneRotation } from "./stone-rotation";

function clip(file: string, alt: string, width: number, height: number): Media {
  const base = "/work/rabena/adaptive/" + file;
  return { kind: "video", src: base + ".mp4", poster: base + ".jpg", alt, width, height };
}

const wide = clip("aquamarine-wide", "Aquamarine · landscape", 1920, 1080);
const tall = clip("aquamarine-vertical", "Aquamarine · vertical", 607, 1080);
const responsive = clip("04-responsive", "Product size across landscape, feed and vertical", 1920, 1080);
const language = [clip("peridot-fr", "Péridot · French", 1080, 1080), clip("peridot-es", "Peridoto · Spanish", 1080, 1080)];
const stones = [clip("pink-sapphire-es", "Zafiro rosa · pink sapphire", 1920, 1080), clip("ruby-es", "Rubí · ruby", 1920, 1080)];
const bts = [clip("03-controls", "Essential Graphics controls", 1280, 720), clip("06-delivery", "Variation selection and render queue", 1280, 720)];

export function RabenaStory({ project }: { project: Project }) {
  const original = project.gallery ?? [];
  return <ProjectGallery items={[project.cover, ...original, wide, tall, responsive, ...language, ...stones, ...bts]}>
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
      <section><div className="copy"><h2>ONE STONE, TWO LAYOUTS</h2>
        <p>In landscape, Aquamarine and its title sit side by side. In vertical, the title moves above the stone. Each layout gives the crystal and its title room as the product scale changes.</p></div>
        <div className="media-pair rabena-formats"><StoneRotation media={wide} /><StoneRotation media={tall} /></div>
      </section>
      <section><div className="copy"><h2>ONE CAMPAIGN, MANY VARIATIONS</h2>
        <p>The same rotation plays at different scales in landscape, feed and vertical layouts. Changing the stone, language or opening creates another campaign version with the same timing and visual identity.</p></div>
        <div className="rabena-single"><StoneRotation media={responsive} /></div>
      </section>
      <section><div className="copy"><h2>CHANGING THE PRODUCT</h2>
        <p>One product selection switches the footage, geometry, accent colour and copy. The opening, feature reveal and end card keep their timing. These two Spanish editions share the landscape master.</p></div>
        <div className="media-pair">{stones.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>
      <section><div className="copy"><h2>LOCALISING THE COPY</h2>
        <p>These square editions use the same peridot rotation. Switching language loads the product name, description and call to action from JSON. English, French and Spanish are sample campaign translations. Each language also has a replaceable voiceover slot.</p></div>
        <div className="media-pair">{language.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>

      <section><div className="copy"><h2>BEHIND THE SCENES</h2>
        <p>Essential Graphics exposes the product, size, language, opening and background. The generation script creates only the selected combinations. Each gets its own composition and a render name containing its product, language, format, opening and version.</p></div>
        <div className="media-pair">{bts.map(media => <StoneRotation key={media.src} media={media} />)}</div>
      </section>
    </div>
  </ProjectGallery>;
}
