import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { Translations } from "@/i18n/translations";
import { site } from "@/site";
import { Reveal } from "./Motion";
import { Section } from "./Section";

export function Certification({ t }: { t: Translations["certification"] }) {
  return (
    <Section id="certification" heading={t} alternate>
      <Reveal className="glow flex flex-col gap-8 rounded-lg border border-accent/40 bg-background p-6 md:flex-row md:items-center md:p-10">
        <BadgeCheck
          size={56}
          strokeWidth={1.25}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
        <div className="flex-1">
          <h3 className="font-mono text-xl font-bold text-fg md:text-2xl">{t.name}</h3>
          <p className="mt-1 text-muted">{t.issuer}</p>
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
            <div className="flex gap-2">
              <dt className="text-faint">{t.issuedLabel}:</dt>
              <dd className="text-fg">
                <time dateTime="2026-12-03">{t.issued}</time>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-faint">{t.expiresLabel}:</dt>
              <dd className="text-fg">
                <time dateTime="2027-12-03">{t.expires}</time>
              </dd>
            </div>
          </dl>
        </div>
        <a
          href={site.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary self-start md:self-center"
        >
          {t.verify}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}
