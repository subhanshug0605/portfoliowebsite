import type { Metadata } from "next";
import { ContactBand } from "../../components/site-shell";
import { Icon } from "../../components/icon";
import { site } from "../../content/site";

export const metadata: Metadata = { title: "About", description: site.intro };

const interests = [
  "Creative direction and visual communication",
  "Creative leadership and collaboration",
  "Design systems and modular motion frameworks",
  "AI-assisted creative production",
  "Procedural workflows and automation",
  "Scalable content production",
  "Creative technology and experimentation",
];

export default function About() {
  return (
    <>
      <article className="wrap inner-page">
        <header className="page-intro">
          <h1>About<span>.</span></h1>
          <nav className="career-nav" aria-label="About sections">
            <a className="text-link" href="#capabilities"><Icon name="work" />Capabilities</a>
            <a className="text-link" href="#employment"><Icon name="briefcase" />Employment</a>
            <a className="text-link" href="#education"><Icon name="education" />Education</a>
            <a className="text-link" href="#languages"><Icon name="globe" />Languages</a>
          </nav>
        </header>
        <div className="about-body">
          <section>
            <h2>Me</h2>
            <p>I’m Subhanshu Gajbhiye, a multidisciplinary motion designer, 3D artist and creative lead with over eight years of experience across design, animation and visual communication.</p>
            <p>I’m drawn to the decisions that shape a visual before production begins, from choosing the right storytelling format to finding a process a team can carry through delivery.</p>
            <p>My work spans creative direction, visual development, CGI, animation and compositing across product films, brand campaigns, entertainment and live experiences. I enjoy working where design, technology and storytelling meet.</p>
          </section>
          <section>
            <h2>Professional Interests</h2>
            <ul>{interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
          </section>
          <section id="qualifications" className="career-section">
            <h2 id="capabilities" className="career-section">Capabilities</h2>
            <div className="qualification-groups">
              <section>
                <h3><span>01 /</span> Creative &amp; Production</h3>
                <ul>
                  <li>Creative direction</li>
                  <li>Motion design</li>
                  <li>Visual development</li>
                  <li>Product visualisation</li>
                  <li>Animation</li>
                  <li>Compositing</li>
                  <li>Creative team leadership</li>
                </ul>
              </section>
              <section>
                <h3><span>02 /</span> Technical Stack</h3>
                <div className="technical-groups">
                  {site.qualifications.technical.map(({ group, tools }) => (
                    <div key={group}>
                      <h4>{group}</h4>
                      <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <h3><span>03 /</span> Adaptable Visual Systems</h3>
                {site.qualifications.adaptableVisualSystems.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            </div>
          </section>
          <section id="employment" className="career-section">
            <h2>Employment</h2>
            {site.journey.length > 0 ? (
              <ol className="career-history">
                {site.journey.map(({ organisation, period, roles }) => (
                  <li key={organisation}>
                    <h3>{organisation}</h3>
                    <span className="career-period">{period}</span>
                    <ol className="role-timeline">
                      {roles.map((role) => (
                        <li key={role.title}>
                          <h4>{role.title}</h4>
                          {"period" in role && <span className="career-period">{role.period}</span>}
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ol>
            ) : <p className="career-pending">Employment details are pending confirmation.</p>}
          </section>
          <section id="education" className="career-section">
            <h2>Education</h2>
            <div className="qualification-groups">
              <section>
                <h3>{site.qualifications.education.institution}</h3>
                <p>{site.qualifications.education.degree}</p>
                <p className="career-period">{site.qualifications.education.year}</p>
              </section>
            </div>
          </section>
          <section id="languages" className="career-section">
            <h2>Languages</h2>
            <p>{site.qualifications.languages.join(" · ")}</p>
          </section>
          {site.credits.length > 0 && (
            <section><h2>Selected credits</h2><ul>{site.credits.map((credit) => <li key={credit}>{credit}</li>)}</ul></section>
          )}
        </div>
      </article>
      <ContactBand />
    </>
  );
}
