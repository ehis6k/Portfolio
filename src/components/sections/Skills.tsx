import { skills } from "@/data/skills";
import { H2, Lead } from "@/components/ui/typography";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-paper-2 py-(--section-gap-s)"
    >
      <div className="container">
        <div className="grid items-end gap-x-(--gap-columns) gap-y-6 lg:grid-cols-12">
          <H2 id="skills-heading" className="lg:col-span-7">Skills in Context</H2>
          <Lead className="lg:col-span-5">
            Grouped by how they are used in real projects, not just a logo wall.
          </Lead>
        </div>

        <div className="mt-16">
          {skills.map((group) => (
            <div
              key={group.id}
              className="grid gap-x-(--gap-columns) gap-y-4 border-t border-muted py-10 last:pb-0 lg:grid-cols-12"
            >
              <h3 className="lg:col-span-3">{group.category}</h3>
              <p className="text-ink lg:col-span-4">{group.description}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-2 lg:col-span-5">
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
