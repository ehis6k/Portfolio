import Image from "next/image";
import { projects } from "@/data/projects";
import { H2, H3, Lead } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const listClass = "mt-4 list-disc space-y-2 pl-5 text-ink-2 marker:text-teal-ink";

export function FeaturedProjectSection() {
  const featured = projects.find((p) => p.featured);

  if (!featured || !featured.caseStudy) {
    return null;
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="pt-(--section-gap)"
    >
      <div className="container">
        <H2 id="projects-heading">Asset Management System</H2>
        <div className="mt-12 grid gap-x-(--gap-columns) gap-y-10 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div
              data-slot="featured"
              data-alt={featured.imageAlt}
              className="aspect-[4/3] rounded-card lg:aspect-[16/10]"
            >
              {/* This photo file is mirrored (its screens read backwards): drop the flip with a new file */}
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(min-width: 64rem) 864px, 100vw"
                className="-scale-x-100 object-cover object-[50%_62%]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">Featured Case Study</figcaption>
          </figure>

          <div className="flex flex-col gap-10 lg:col-span-4 lg:self-center">
            <Lead>{featured.summary}</Lead>
            <div>
              <H3>Problem</H3>
              <p className="mt-4 text-ink-2">{featured.caseStudy.problem}</p>

              {(featured.links.demo || featured.links.github) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {featured.links.demo && (
                    <Button asChild variant="primary">
                      <a href={featured.links.demo} target="_blank" rel="noopener noreferrer">
                        View Live
                        <ExternalLink aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  {featured.links.github && (
                    <Button asChild variant="outline">
                      <a href={featured.links.github} target="_blank" rel="noopener noreferrer">
                        <Github aria-hidden="true" />
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-x-(--gap-columns) gap-y-12 lg:grid-cols-3">
          <div className="border-t border-ink pt-6">
            <H3>Constraints</H3>
            <ul className={listClass}>
              {featured.caseStudy.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-ink pt-6">
            <H3>Stack & Architecture</H3>
            <p className="mt-4 text-ink-2">{featured.caseStudy.architecture}</p>
            <p className="mt-4 text-sm text-muted">{featured.stack.join(", ")}</p>
          </div>

          <div className="border-t border-ink pt-6">
            <H3>Results</H3>
            <ul className={listClass}>
              {featured.caseStudy.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
