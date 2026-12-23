import type { MetadataRoute } from "next";
import { languageTags, locales } from "@/i18n/config";
import { site } from "@/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [languageTags[locale], `${site.url}/${locale}`]),
  );

  return locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    alternates: { languages },
  }));
}
