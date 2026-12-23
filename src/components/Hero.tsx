import type { Translations } from "@/i18n/translations";
import { site } from "@/site";
import { Reveal } from "./Motion";

export function Hero({ t }: { t: Translations["hero"] }) {
  return (
    <section id="top" className="mesh-gradient flex min-h-[85svh] items-center pt-16">
      <div className="mx-auto w-full max-w-6xl px-6 py-20">
        <Reveal className="space-y-6">
          <p aria-hidden="true" className="font-mono text-sm text-faint">
            <span className="text-accent">$</span> whoami
          </p>
          <h1 className="glow-text font-mono text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-bold tracking-tight text-fg">
            {site.name}
          </h1>
          <p className="cursor-blink text-lg font-light tracking-wide text-fg md:text-2xl">
            {t.role}
          </p>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{t.description}</p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="button-primary">
              {t.projects}
            </a>
            <a href="#contact" className="button-secondary">
              {t.contact}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
