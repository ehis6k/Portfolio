"use client";

import { useState } from "react";
import { hasOwnImage, projects } from "@/data/projects";
import { H2, Lead } from "@/components/ui/typography";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectModal } from "@/components/ui/project-modal";
import type { Project } from "@/data/types";

export function ProjectArchiveSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const secondary = projects.filter((p) => !p.featured);

  if (!secondary.length) {
    return null;
  }

  // Two large, then rows of three. Projects without their own photo yet close the
  // section in type and move up by themselves once `image` points at a new file.
  const pictured = secondary.filter(hasOwnImage);
  const inType = secondary.filter((p) => !hasOwnImage(p));

  return (
    <section
      aria-labelledby="more-projects-heading"
      className="pt-(--section-gap-l) pb-(--section-gap)"
    >
      <div className="container">
        <div className="grid items-end gap-x-(--gap-columns) gap-y-6 lg:grid-cols-12">
          <H2 id="more-projects-heading" className="lg:col-span-7">More Projects</H2>
          <Lead className="lg:col-span-5">
            Backend APIs, frontends, ML, and cloud work beyond the featured case study.
          </Lead>
        </div>

        <div className="mt-16 grid gap-x-(--gap-columns) gap-y-16 lg:grid-cols-6">
          {pictured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {inType.length > 0 && (
          <div className="mt-16 grid gap-x-(--gap-columns) gap-y-12 lg:grid-cols-3">
            {inType.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                className="border-t border-ink pt-6"
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal 
        project={selectedProject} 
        open={!!selectedProject} 
        onOpenChange={(open) => !open && setSelectedProject(null)} 
      />
    </section>
  );
}
