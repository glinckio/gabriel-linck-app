# Gabriel Linck – Portfolio

Bilingual portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

`npm run build` also runs the TypeScript check.

## Structure

- `src/i18n/translations.ts`: all page content in English and Portuguese. Both languages share one type, so a missing field fails the build.
- `src/i18n/config.ts`: supported languages and browser language detection.
- `src/site.ts`: site URL, contact details and external links.
- `src/proxy.ts`: redirects `/` to `/en` or `/pt`.
- `src/app/[lang]/`: layout, metadata and page for each language.
- `src/components/`: page sections.
