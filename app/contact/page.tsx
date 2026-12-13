import type { Metadata } from "next";
import { SocialLinks } from "../../components/site-shell";
import { Icon } from "../../components/icon";
import { site } from "../../content/site";

export const metadata: Metadata = { title: "Contact", description: "Collaborate with Subhanshu on creative work, brand partnerships and senior creative opportunities." };

export default function Contact() {
  return (
    <section className="contact-page">
      <div className="wrap inner-page contact-layout">
        <header className="page-intro">
          <h1>Let’s work<br />together.</h1>
          <p>I’m Subhanshu Gajbhiye. I’m open to senior motion design and CGI roles, and collaborations with studios, agencies and brands.</p>
        </header>
        <div className="contact-details">
          <h2>Get in touch</h2>
          <p>For a project, send a short brief, timeline and budget range. For a role, share the team, responsibilities and working hours.</p>
          {site.location && <p>{site.location}</p>}
          {site.email
            ? <a href={`mailto:${site.email}`} className="button button-dark contact-email"><Icon name="mail" />{site.email}</a>
            : !site.mobile && !Object.values(site.socials).some(Boolean) && <p className="contact-pending">Contact details are pending confirmation.</p>}
          {site.mobile && <a className="text-link" href={`tel:${site.mobile.replace(/\s/g, "")}`}><Icon name="phone" />{site.mobile}</a>}
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
