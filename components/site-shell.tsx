import { site } from "../content/site";
import { PrimaryNav } from "./primary-nav";
import { Icon } from "./icon";

export function Header() {
  return (
    <header className="site-header wrap">
      <a href="/" className="wordmark">SUBHANSHU<span>.</span></a>
      <PrimaryNav />
    </header>
  );
}

export function SocialLinks() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return socials.length ? (
    <ul className="social-links" aria-label="Social profiles">
      {socials.map(([label, url]) => {
        const icon = label === "Instagram" ? "instagram" : label === "LinkedIn" ? "linkedin" : label === "Behance" ? "behance" : "upRight";
        return <li key={label}><a href={url}><Icon name={icon} />{label}</a></li>;
      })}
    </ul>
  ) : null;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-profile">
          <a href="/" className="wordmark">SUBHANSHU<span>.</span></a>
          <p>{site.positioning}</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <p className="eyebrow">Navigation</p>
          <a className="text-link" href="/work/"><Icon name="work" />Work</a>
          <a className="text-link" href="/about/"><Icon name="person" />About</a>
          <a className="text-link" href="/contact/"><Icon name="mail" />Contact</a>
        </nav>
        <div className="footer-links">
          <p className="eyebrow">Contact</p>
          <a className="text-link" href={`mailto:${site.email}`}><Icon name="mail" />Email</a>
          <a className="text-link" href={`tel:${site.mobile.replace(/\s/g, "")}`}><Icon name="phone" />Call</a>
          <a className="text-link" href="/about/#employment"><Icon name="briefcase" />CV</a>
        </div>
        <div className="footer-links">
          <p className="eyebrow">Social</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

export function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div className="wrap contact-band-inner">
        <div>
          <h2 id="contact-band-title">Let’s work<br />together.</h2>
        </div>
        <div>
          <p>For creative collaborations, brand partnerships and creative opportunities.</p>
          <a className="button button-dark" href="/contact/"><Icon name="mail" />Get in touch</a>
        </div>
      </div>
    </section>
  );
}
