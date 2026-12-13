import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Icon } from "../../components/icon";
import { site } from "../../content/site";

export const metadata: Metadata = {
  title: "Showreel",
};

export default function ShowreelPage() {
  if (!site.reel) notFound();
  return (
    <section className="wrap inner-page showreel-page">
      <header className="page-intro section-heading">
        <h1>Showreel<span>.</span></h1>
        <a className="text-link" href="/work/"><Icon name="work" />Work index</a>
      </header>
      <video autoPlay muted loop src={site.reel} playsInline aria-label="Showreel" />
    </section>
  );
}
