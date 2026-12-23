import type { Translations } from "@/i18n/translations";
import { Reveal } from "./Motion";
import { Section } from "./Section";
import { TagList } from "./TagList";

export function Skills({ t }: { t: Translations["skills"] }) {
  return (
    <Section id="skills" heading={t}>
      <div className="divide-y divide-line border-y border-line">
        {t.groups.map((group) => (
          <Reveal key={group.name} className="grid gap-4 py-6 md:grid-cols-[16rem_1fr] md:gap-10">
            <h3 className="font-mono font-semibold text-fg">{group.name}</h3>
            <TagList label={group.name} tags={group.items} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
