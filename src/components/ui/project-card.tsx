"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Maximize2 } from "lucide-react";
import type { Project } from "@/data/types";
import { hasOwnImage } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
  onClick?: () => void;
}

export function ProjectCard({ project, className, onClick }: ProjectCardProps) {
  const statusLabel =
    project.status === "completed" ? "Completed" : "In Progress";

  return (
    <article
      className={cn("group flex cursor-pointer flex-col", className)}
      onClick={onClick}
    >
      {hasOwnImage(project) && (
        <div
          data-slot={project.slug}
          data-alt={project.imageAlt}
          className="mb-5 aspect-[4/3] rounded-card"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 64rem) 640px, (min-width: 48rem) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <h3 className="decoration-1 underline-offset-4 group-hover:underline">{project.name}</h3>
        {/* The click bubbles to the card, so keyboard users open it here */}
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Open ${project.name}`}
          className="-mt-2 -mr-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-card text-muted group-hover:text-ink active:bg-paper-3"
        >
          <Maximize2 className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-ink-2">{project.role}</p>
      <p className="text-sm text-muted" title={project.affiliation}>
        {statusLabel}
        {project.affiliation && ", University project · KdG"}
      </p>

      <p className="mt-4 max-w-[60ch] text-ink-2">{project.summary}</p>
      <p className="mt-3 text-sm text-muted">
        {project.stack.slice(0, 4).join(", ")}
        {project.stack.length > 4 && `, +${project.stack.length - 4} more`}
      </p>

      {(project.links.demo || project.links.github) && (
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {project.links.demo && (
            <Button
              asChild
              variant="outline"
              size="sm"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.name}`}
              >
                <ExternalLink aria-hidden="true" />
                Live Demo
              </a>
            </Button>
          )}
          {project.links.github && (
            <Button
              asChild
              variant="outline"
              size="sm"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub`}
              >
                <Github aria-hidden="true" />
                GitHub
              </a>
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
