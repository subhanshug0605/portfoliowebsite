"use client";

import { useState } from "react";
import { projectCategories, type ProjectCategory } from "../content/project-categories";
import type { Project } from "../content/projects";
import { ProjectGrid } from "./project-grid";

const filters = ["All", ...projectCategories] as const;

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const visible = active === "All" ? projects : projects.filter((project) => project.categories.includes(active));

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button className="text-link" type="button" key={filter} aria-pressed={active === filter}
            onClick={() => setActive(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <p role="status" className={visible.length ? "sr-only" : "project-filters-empty"}>
        {visible.length === 0 ? "No projects in this category yet." : `${visible.length} ${visible.length === 1 ? "project" : "projects"} shown`}
      </p>
      <ProjectGrid projects={visible} />
    </>
  );
}
