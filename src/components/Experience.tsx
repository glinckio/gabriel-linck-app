import type { Translations } from "@/i18n/translations";
import { Reveal } from "./Motion";
import { PointList } from "./PointList";
import { Section } from "./Section";

export function Experience({ t }: { t: Translations["experience"] }) {
  return (
    <Section id="experience" heading={t} alternate>
      <ol className="divide-y divide-line border-y border-line">
        {t.items.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <Reveal className="grid gap-4 py-8 md:grid-cols-[16rem_1fr] md:gap-10">
              <div>
                <p className="mb-2 font-mono text-sm text-accent">{job.period}</p>
                <h3 className="font-mono text-xl font-semibold text-fg">{job.company}</h3>
                <p className="mt-1 text-muted">{job.role}</p>
              </div>
              <PointList points={job.points} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
