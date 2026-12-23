import type { Translations } from "@/i18n/translations";
import { Reveal } from "./Motion";
import { Section } from "./Section";

export function About({ t }: { t: Translations["about"] }) {
  return (
    <Section id="about" heading={t}>
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal className="space-y-6">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal className="rounded-lg border border-line bg-surface p-6 font-mono text-sm" delay={0.1}>
          <p className="mb-4 text-accent">{t.factsTitle}</p>
          <dl className="space-y-3">
            {t.facts.map((fact) => (
              <div key={fact.key} className="sm:flex sm:gap-2">
                <dt className="shrink-0 text-accent">{fact.key}:</dt>
                <dd className="text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
