import type { Translations } from "@/i18n/translations";
import { site } from "@/site";
import { Reveal } from "./Motion";
import { Section } from "./Section";

export function Contact({ t }: { t: Translations["contact"] }) {
  const external = [
    { label: "WhatsApp", href: site.whatsapp },
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
  ];

  return (
    <Section id="contact" heading={t} alternate>
      <Reveal>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted">{t.description}</p>
        <div className="flex flex-wrap gap-4">
          <a href={`mailto:${site.email}`} className="button-primary">
            {t.email}
          </a>
          {external.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
