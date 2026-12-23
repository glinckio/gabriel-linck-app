import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function Section({
  id,
  heading,
  alternate = false,
  children,
}: {
  id: string;
  heading: { tag: string; title: string; highlight: string };
  alternate?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative scroll-mt-16 py-20 md:py-28 ${alternate ? "bg-surface" : ""}`}
    >
      <div className="section-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12">
          <p className="mb-4 font-mono text-sm text-accent">{`// ${heading.tag}`}</p>
          <h2
            id={`${id}-title`}
            className="font-mono text-3xl font-bold text-balance text-fg md:text-5xl md:leading-tight"
          >
            {heading.title}
            <span className="text-accent">{heading.highlight}</span>
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
