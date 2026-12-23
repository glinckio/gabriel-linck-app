import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Certification } from "@/components/Certification";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { hasLocale } from "@/i18n/config";
import { translations } from "@/i18n/translations";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = translations[lang];

  return (
    <>
      <Navbar locale={lang} t={t.nav} />
      <main id="content">
        <Hero t={t.hero} />
        <About t={t.about} />
        <Experience t={t.experience} />
        <Projects t={t.projects} />
        <Certification t={t.certification} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
