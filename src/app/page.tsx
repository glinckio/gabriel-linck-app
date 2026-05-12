"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Smartphone,
  Globe,
  Link2,
  Settings2,
  LayoutDashboard,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageProvider } from "@/i18n/LanguageContext";

/* ──────────────────── helpers ──────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const SERVICE_ICONS = [Smartphone, Globe, Link2, Settings2, LayoutDashboard, Wrench];

/* ──────────────────── components ──────────────────── */

function Navbar() {
  const { t, locale, toggleLocale } = useLanguage();
  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.tech, href: "#tech" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: "rgba(10, 10, 11, 0.8)",
        backdropFilter: "blur(20px)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-mono font-bold text-lg tracking-tight"
          style={{ color: "var(--accent)" }}
        >
          linck<span style={{ color: "var(--text-secondary)" }}>.dev</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm tracking-wide transition-colors duration-200"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleLocale}
            className="font-mono text-xs px-3 py-1.5 rounded border transition-all duration-200"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            {locale === "en" ? "PT" : "EN"}
          </button>
          <a
            href="#contact"
            className="font-mono text-sm px-4 py-2 rounded transition-all duration-200"
            style={{
              background: "var(--accent)",
              color: "var(--bg-primary)",
              fontWeight: 600,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,136,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {t.nav.hireMe}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center pt-16 mesh-gradient"
    >
      <motion.div style={{ y, opacity }} className="max-w-6xl mx-auto px-6 py-20">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
          <motion.div
            variants={fadeUp}
            className="font-mono text-sm"
            style={{ color: "var(--text-tertiary)" }}
          >
            <span style={{ color: "var(--accent)" }}>$</span> {t.hero.whoami}
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-2">
            <h1
              className="font-mono font-bold leading-none tracking-tight glow-text"
              style={{
                fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                color: "var(--text-primary)",
              }}
            >
              {t.hero.title}
            </h1>
            <h2
              className="font-body font-light tracking-wide"
              style={{
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                color: "var(--text-secondary)",
              }}
            >
              {t.hero.subtitle}<span className="cursor-blink" />
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.hero.descPart1}<span style={{ color: "var(--accent)" }}>{t.hero.descHighlight1}</span>{t.hero.descPart2}
            <span style={{ color: "var(--accent)" }}>{t.hero.descHighlight2}</span>{t.hero.descPart3}
            <span style={{ color: "var(--accent)" }}>{t.hero.descHighlight3}</span>{t.hero.descPart4}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="font-mono text-sm px-8 py-4 rounded transition-all duration-300 glow"
              style={{
                background: "var(--accent)",
                color: "var(--bg-primary)",
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,136,0.4)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,136,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {t.hero.cta1}
            </a>
            <a
              href="#projects"
              className="font-mono text-sm px-8 py-4 rounded border transition-all duration-300"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              {t.hero.cta2}
            </a>
          </motion.div>
        </motion.div>

      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
      >
        <div className="scroll-indicator flex flex-col items-center gap-2">
          <span className="font-mono text-xs" style={{ color: "var(--text-tertiary)" }}>
            {t.hero.scroll}
          </span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" style={{ color: "var(--accent)" }}>
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2" fill="currentColor" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  const { t } = useLanguage();
  const stats = [
    { num: t.about.stat1Num, label: t.about.stat1Label },
    { num: t.about.stat2Num, label: t.about.stat2Label },
    { num: t.about.stat3Num, label: t.about.stat3Label },
  ];

  return (
    <section id="about" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeUp} className="mb-4 font-mono text-sm" style={{ color: "var(--accent)" }}>
            {t.about.sectionTag}
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-mono font-bold mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)" }}
          >
            {t.about.title}
            <span style={{ color: "var(--accent)" }}>{t.about.titleHighlight}</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {t.about.p1Part1}
                <span style={{ color: "var(--text-primary)" }}>{t.about.p1Highlight}</span>
                {t.about.p1Part2}
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {t.about.p2Part1}
                <span style={{ color: "var(--text-primary)" }}>{t.about.p2Highlight}</span>
                {t.about.p2Part2}
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-6">
              <div
                className="p-6 rounded-lg border"
                style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
              >
                <div className="font-mono text-sm mb-4" style={{ color: "var(--accent)" }}>
                  {t.about.factsTitle}
                </div>
                <div className="space-y-3 font-mono text-sm" style={{ color: "var(--text-secondary)" }}>
                  <p>
                    <span style={{ color: "var(--accent)" }}>&quot;focus&quot;</span>:{" "}
                    <span style={{ color: "var(--text-primary)" }}>&quot;{t.about.factsFocus}&quot;</span>,
                  </p>
                  <p>
                    <span style={{ color: "var(--accent)" }}>&quot;specialty&quot;</span>:{" "}
                    <span style={{ color: "var(--text-primary)" }}>&quot;{t.about.factsSpecialty}&quot;</span>,
                  </p>
                  <p>
                    <span style={{ color: "var(--accent)" }}>&quot;education&quot;</span>:{" "}
                    <span style={{ color: "var(--text-primary)" }}>&quot;{t.about.factsEducation}&quot;</span>,
                  </p>
                  <p>
                    <span style={{ color: "var(--accent)" }}>&quot;availability&quot;</span>:{" "}
                    <span style={{ color: "var(--accent)" }}>&quot;{t.about.factsAvailability}&quot;</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center p-4">
                    <div className="font-mono font-bold text-2xl mb-1" style={{ color: "var(--accent)" }}>
                      {stat.num}
                    </div>
                    <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative py-32" style={{ background: "var(--bg-secondary)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeUp} className="mb-4 font-mono text-sm" style={{ color: "var(--accent)" }}>
            {t.services.sectionTag}
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-mono font-bold mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)" }}
          >
            {t.services.title}<span style={{ color: "var(--accent)" }}>{t.services.titleHighlight}</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx];
              return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="group p-8 rounded-lg border transition-all duration-300"
                style={{ background: "var(--bg-primary)", borderColor: "var(--border)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Icon size={28} strokeWidth={1.5} style={{ color: "var(--accent)", marginBottom: 16 }} />
                <h3 className="font-mono font-semibold text-lg mb-3" style={{ color: "var(--text-primary)" }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {service.desc}
                </p>
                <div
                  className="mt-6 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: "var(--accent)" }}
                >
                  {t.services.learnMore}
                </div>
              </motion.div>
            );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeUp} className="mb-4 font-mono text-sm" style={{ color: "var(--accent)" }}>
            {t.projects.sectionTag}
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-mono font-bold mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)" }}
          >
            {t.projects.title}<span style={{ color: "var(--accent)" }}>{t.projects.titleHighlight}</span>
          </motion.h2>

          <div className="space-y-8">
            {t.projects.items.map((project, i) => (
              <motion.div
                key={project.title}
                variants={fadeUp}
                className="rounded-lg border overflow-hidden"
                style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
              >
                <div
                  className="h-48 md:h-64 relative mesh-gradient flex items-center justify-center"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <div className="text-center">
                    <div
                      className="font-mono text-sm px-3 py-1 rounded-full inline-block mb-4"
                      style={{
                        background: "var(--accent-glow)",
                        color: "var(--accent)",
                        border: "1px solid rgba(0,255,136,0.2)",
                      }}
                    >
                      {project.tag}
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <h3 className="font-mono font-bold text-2xl mb-4" style={{ color: "var(--text-primary)" }}>
                    {project.title}
                  </h3>
                  <p className="text-base leading-relaxed mb-6 max-w-3xl" style={{ color: "var(--text-secondary)" }}>
                    {project.desc}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div
                        className="font-mono text-xs mb-3 uppercase tracking-wider"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {t.projects.technologies}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-3 py-1 rounded"
                            style={{
                              background: "var(--bg-tertiary)",
                              color: "var(--accent)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div
                        className="font-mono text-xs mb-3 uppercase tracking-wider"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {t.projects.keyFeatures}
                      </div>
                      <ul className="space-y-1">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="font-mono text-sm flex items-center gap-2"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <span style={{ color: "var(--accent)" }}>▸</span> {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TechStack() {
  const { t } = useLanguage();

  return (
    <section id="tech" className="relative py-32" style={{ background: "var(--bg-secondary)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeUp} className="mb-4 font-mono text-sm" style={{ color: "var(--accent)" }}>
            {t.tech.sectionTag}
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-mono font-bold mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)" }}
          >
            {t.tech.title}<span style={{ color: "var(--accent)" }}>{t.tech.titleHighlight}</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {t.tech.categories.map((group) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                className="p-8 rounded-lg border"
                style={{ background: "var(--bg-primary)", borderColor: "var(--border)" }}
              >
                <h3 className="font-mono font-semibold text-lg mb-6" style={{ color: "var(--accent)" }}>
                  {group.category}
                </h3>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 font-mono text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.div variants={fadeUp} className="mb-4 font-mono text-sm" style={{ color: "var(--accent)" }}>
            {t.contact.sectionTag}
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-mono font-bold mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--text-primary)" }}
          >
            {t.contact.title}
            <span className="glow-text" style={{ color: "var(--accent)" }}>{t.contact.titleHighlight}</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-xl mx-auto text-lg mb-12"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.contact.description}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="mailto:gabriel.jobc13@gmail.com"
              className="font-mono text-sm px-8 py-4 rounded transition-all duration-300 glow"
              style={{
                background: "var(--accent)",
                color: "var(--bg-primary)",
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,136,0.4)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,136,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {t.contact.email}
            </a>
            <a
              href="https://wa.me/5551980420983"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm px-8 py-4 rounded border transition-all duration-300"
              style={{ borderColor: "var(--border)", color: "var(--text-secondary)", fontWeight: 500 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              {t.contact.whatsapp}
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex justify-center gap-8">
            {[
              { label: "GitHub", href: "https://github.com/glinckio" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/gabriel-linck" },
              { label: "Email", href: "mailto:gabriel.jobc13@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="font-mono text-sm transition-colors duration-200"
                style={{ color: "var(--text-tertiary)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="py-8 border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-mono text-sm" style={{ color: "var(--text-tertiary)" }}>
          © {new Date().getFullYear()} Linck. {t.footer.rights}
        </div>
        <div className="font-mono text-sm" style={{ color: "var(--text-tertiary)" }}>
          {t.footer.builtWith}<span style={{ color: "var(--accent)" }}>Next.js</span>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────── page ──────────────────── */

export default function Home() {
  return (
    <LanguageProvider>
      <main>
        <Navbar />
        <Hero />
        <div className="section-line" />
        <About />
        <div className="section-line" />
        <Services />
        <div className="section-line" />
        <Projects />
        <div className="section-line" />
        <TechStack />
        <div className="section-line" />
        <Contact />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
