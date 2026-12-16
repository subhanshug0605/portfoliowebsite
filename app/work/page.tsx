import type { Metadata } from "next";
import { ProjectFilters } from "../../components/project-filters";
import { ShowreelLink } from "../../components/showreel";
import { projects } from "../../content/projects";

export const metadata: Metadata = { title: "Selected Work", description: "Motion design for live events, product films, CGI and brand campaigns by Subhanshu Gajbhiye." };

export default function Work() {
  return (
    <section className="wrap inner-page">
      <header className="page-intro">
        <div className="section-heading">
          <h1>Selected Work<span>.</span></h1>
          <ShowreelLink />
        </div>
      </header>
      <ProjectFilters projects={projects} />
    </section>
  );
}
