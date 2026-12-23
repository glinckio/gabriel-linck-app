import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import { MotionProvider } from "@/components/Motion";
import { hasLocale, languageTags, locales } from "@/i18n/config";
import { translations } from "@/i18n/translations";
import { site } from "@/site";
import "../globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, description } = translations[lang].meta;

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [languageTags[locale], `/${locale}`])),
        "x-default": "/",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/${lang}`,
      siteName: site.name,
      locale: lang === "pt" ? "pt_BR" : "en_US",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={languageTags[lang]}
      className={`${outfit.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="grain grid-bg min-h-screen">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
