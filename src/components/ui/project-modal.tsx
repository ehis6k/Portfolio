"use client"

import * as React from "react"
import { ExternalLink, Github } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ProjectGalleryCarousel } from "@/components/ui/project-gallery-carousel"
import type { Project } from "@/data/types"
import { hasOwnImage } from "@/data/projects"
import { cn } from "@/lib/utils"

interface ProjectModalProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  if (!project) return null

  const pictured = hasOwnImage(project)
  const images = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.image]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("w-[95vw] h-[90vh] sm:h-auto max-h-[90vh] overflow-y-auto p-0 gap-0", pictured ? "max-w-6xl" : "max-w-2xl")}>
        <div className={cn("grid grid-cols-1 h-full", pictured && "lg:grid-cols-3 lg:h-[600px]")}>
          {/* Left Column: Text Content (1/3 width) */}
          <div className="col-span-1 flex h-full flex-col p-6 lg:overflow-y-auto lg:p-8">
            <DialogHeader className="p-0 mb-6 text-left">
              <DialogTitle className="pr-10 text-2xl">
                {project.name}
              </DialogTitle>
              <p className="mt-2 text-ink-2">{project.role}</p>
              <p className="text-sm text-muted" title={project.affiliation}>
                {project.status === "completed" ? "Completed" : "In Progress"}
                {project.affiliation && ", University project · KdG"}
              </p>
              <p className="text-sm text-muted">{project.tags.join(", ")}</p>
            </DialogHeader>

            <div className="flex-1 space-y-6">
              <div>
                <h4 className="mb-2 font-medium text-ink">
                  About
                </h4>
                <p className="text-ink-2">
                  {project.modalDetails || project.summary}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-medium text-ink">
                  Tech Stack
                </h4>
                <p className="text-ink-2">{project.stack.join(", ")}</p>
              </div>

              {project.caseStudy && (
                <div>
                   <h4 className="mb-2 font-medium text-ink">
                    Case Study
                  </h4>
                  <div className="space-y-3 text-ink-2">
                    <p>
                      <strong className="font-medium text-ink">Problem:</strong> {project.caseStudy.problem.substring(0, 100)}…
                    </p>
                    <p>
                      <strong className="font-medium text-ink">Architecture:</strong> {project.caseStudy.architecture.substring(0, 100)}…
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-rule flex flex-col sm:flex-row gap-3">
              {project.links.demo && (
                <Button asChild className="flex-1">
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.links.github && (
                <Button asChild variant="outline" className="flex-1">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github aria-hidden="true" />
                    View Code
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Right Column: Carousel (2/3 width) */}
          {pictured && (
            <div className="col-span-1 lg:col-span-2 p-6 lg:p-8 flex items-center justify-center bg-paper-2">
              <ProjectGalleryCarousel 
                images={images} 
                projectName={project.name} 
                className="h-full max-h-[500px]"
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
