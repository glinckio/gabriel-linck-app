import type { Translations } from "@/i18n/translations";
import { Reveal } from "./Motion";
import { PointList } from "./PointList";
import { Section } from "./Section";
import { TagList } from "./TagList";

export function Projects({ t }: { t: Translations["projects"] }) {
  return (
    <Section id="projects" heading={t}>
      <h3 className="mb-6 font-mono text-lg font-semibold text-fg">{t.freelance}</h3>
      <div className="grid gap-6 lg:grid-cols-2">
        {t.items.map((project) => (
          <Reveal
            key={project.name}
            className="flex flex-col rounded-lg border border-line bg-surface p-6 md:p-8"
          >
            <h4 className="font-mono text-2xl font-bold text-fg">{project.name}</h4>
            <p className="mt-2 mb-6 text-accent">{project.summary}</p>
            <PointList points={project.points} />
            <div className="mt-auto pt-8">
              <TagList label={`${t.technologies}: ${project.name}`} tags={project.tech} />
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 mb-6 font-mono text-lg font-semibold text-fg">{t.personal}</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {t.personalItems.map((project) => (
          <Reveal key={project.name} className="rounded-lg border border-line p-6">
            <h4 className="mb-3 font-mono font-semibold text-fg">{project.name}</h4>
            <p className="leading-relaxed text-muted">{project.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
