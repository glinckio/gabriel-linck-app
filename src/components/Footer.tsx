import type { Translations } from "@/i18n/translations";
import { site } from "@/site";

export function Footer({ t }: { t: Translations["footer"] }) {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-sm text-faint md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{t.builtWith}</p>
      </div>
    </footer>
  );
}
