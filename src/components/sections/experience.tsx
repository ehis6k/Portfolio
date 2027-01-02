import { ChevronDown } from "lucide-react";
import { experience } from "@/data/experience";
import type { ExperienceItem } from "@/data/types";
import { H2 } from "@/components/ui/typography";

function dates(item: Pick<ExperienceItem, "type" | "start" | "end">) {
  if (item.type === "work") return `${item.start} to ${item.end}`;
  return item.end !== "Present" ? `Class of ’${item.end.slice(-2)}` : item.end;
}

function Group({ title, items }: { title: string; items: ExperienceItem[] }) {
  return (
    <div className="mt-16 grid gap-x-(--gap-columns) gap-y-6 lg:grid-cols-12">
      <h3 className="lg:col-span-3 lg:pt-7">{title}</h3>
      <div className="border-b border-rule lg:col-span-9">
        {items.map(({ highlights: [lead, ...rest], ...item }) => (
          <details
            key={item.id}
            open={item.id === experience[0].id}
            className="group border-t border-rule"
          >
            <summary aria-labelledby={`role-${item.id}`} className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-7 transition-colors duration-200 hover:bg-paper-2 active:bg-paper-3 md:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_auto]">
              <div>
                <h4 id={`role-${item.id}`} className="font-display text-title leading-tight text-balance">{item.role}</h4>
                <p className="mt-2 text-ink-2">{item.company}</p>
                {item.location && <p className="text-sm text-muted">{item.location}</p>}
              </div>
              <p className="text-ink-2 tabular-nums max-md:col-start-1 md:pt-1">{dates(item)}</p>
              <ChevronDown
                className="size-6 transition-transform duration-200 ease-out group-open:rotate-180 max-md:col-start-2 max-md:row-start-1"
                aria-hidden="true"
              />
              <p className="col-span-full mt-4 max-w-[65ch] text-ink-2">{lead}</p>
            </summary>
            <ul className="max-w-[65ch] list-disc space-y-3 pb-8 pl-5 text-ink-2 marker:text-teal-ink">
              {rest.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-(--section-gap-s)"
    >
      <div className="container">
        <H2 id="experience-heading">Experience</H2>
        <Group title="Professional Experience" items={experience.filter((e) => e.type === "work")} />
        <Group title="Education" items={experience.filter((e) => e.type === "education")} />
      </div>
    </section>
  );
}
