"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { languageTags, type Locale } from "@/i18n/config";
import type { Translations } from "@/i18n/translations";

export function Navbar({ locale, t }: { locale: Locale; t: Translations["nav"] }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const other: Locale = locale === "en" ? "pt" : "en";

  const links = [
    { label: t.about, href: "#about" },
    { label: t.experience, href: "#experience" },
    { label: t.projects, href: "#projects" },
    { label: t.certification, href: "#certification" },
    { label: t.skills, href: "#skills" },
    { label: t.contact, href: "#contact" },
  ];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/90 backdrop-blur-xl">
      <a
        href="#content"
        className="sr-only font-mono text-sm focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-10 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        {t.skip}
      </a>
      <nav
        aria-label={t.label}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a href="#top" className="font-mono text-lg font-bold tracking-tight text-accent">
          linck<span className="text-muted">.dev</span>
        </a>

        <div className="flex items-center gap-3 lg:gap-6">
          <ul className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-sm text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={`/${other}`}
            hrefLang={languageTags[other]}
            lang={languageTags[other]}
            aria-label={`${other.toUpperCase()} – ${t.switchLanguage}`}
            className="flex h-10 min-w-10 items-center justify-center rounded border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {other.toUpperCase()}
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 cursor-pointer items-center justify-center rounded border border-line text-muted transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-background px-6 py-3 lg:hidden"
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
