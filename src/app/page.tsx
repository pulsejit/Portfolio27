"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  SITE_CONFIG,
  FLAGSHIP_PROJECTS,
  NDA_WORK,
  FlagshipProject,
} from "@/data/projects";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FloatingNav } from "@/components/FloatingNav";
import { KineticText, KineticChars, RollText } from "@/components/KineticText";
import { BlurReveal } from "@/components/BlurReveal";
import { PillButton } from "@/components/PillButton";
import { Crosshair } from "@/components/Crosshair";
import { BlueprintCanvas } from "@/components/BlueprintCanvas";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";

const SOCIAL_ICONS = {
  instagram: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  twitter: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

export default function Home() {
  const [activeProject, setActiveProject] = useState<FlagshipProject | null>(
    null
  );

  const aiPrompt = encodeURIComponent(
    `Tell me about ${SITE_CONFIG.fullName} — a builder of 10+ products shipping code and products daily to drive revenue.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] transition-colors duration-200">
        <FloatingNav />

        {/* CLEAN ARCHITECTURAL HEADER */}
        <header className="hairline-b bg-[var(--bg-void)]">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="flex items-center justify-between py-4">
              <Link
                href="/"
                className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] hover:text-[var(--accent-cobalt)] transition-colors"
              >
                {SITE_CONFIG.fullName}
              </Link>

              <div className="flex items-center gap-5 sm:gap-6">
                <nav className="flex items-center gap-5 sm:gap-6">
                  <a
                    href="#work"
                    className="group font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] hover:text-[var(--accent-cobalt)] transition-colors"
                  >
                    <RollText>Work</RollText>
                  </a>
                  <Link
                    href="/hobbies"
                    className="group font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] hover:text-[var(--accent-cobalt)] transition-colors"
                  >
                    <RollText>Hobbies</RollText>
                  </Link>
                </nav>

                <ThemeToggle />

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="glass-btn hidden sm:inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent-cobalt-contrast)]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* HERO: 2-COLUMN SWISS ARCHITECTURAL GRID */}
        <section className="hairline-b bg-[var(--bg-void)]">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="relative grid grid-cols-1 lg:grid-cols-12">
              <Crosshair className="hidden lg:block absolute left-1/2 -top-[7px] -translate-x-1/2 z-10" />

              {/* Left Column: Positioning, CTAs & Social Icons */}
              <div className="lg:col-span-6 py-8 sm:py-10 lg:py-12 lg:pr-10 lg:hairline-r flex flex-col justify-between">
                <div>
                  <KineticText
                    as="h1"
                    immediate
                    text={SITE_CONFIG.heroHeadline}
                    highlightWords={["10+", "products,", "revenue."]}
                    className="text-4xl sm:text-5xl xl:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]"
                  />

                  <BlurReveal immediate rise={16} blur={9} duration={0.56} delay={0.22}>
                    <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                      {SITE_CONFIG.heroSubtext}
                    </p>
                  </BlurReveal>

                  <BlurReveal immediate rise={10} blur={6} duration={0.5} delay={0.34}>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <PillButton href="#work" variant="primary">
                        See My Works
                      </PillButton>
                      <PillButton href="#contact" variant="outline">
                        Connect with Me
                      </PillButton>
                    </div>
                  </BlurReveal>

                  {/* Social Handles */}
                  <BlurReveal immediate rise={8} blur={4} duration={0.45} delay={0.42}>
                    <div className="mt-6 flex items-center gap-2.5">
                      {SITE_CONFIG.socials.map((social) => {
                        const Icon = SOCIAL_ICONS[social.key];
                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            title={social.label}
                            className="glass-blue-tint inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-cobalt)] text-[var(--accent-cobalt)] hover:-translate-y-0.5 transition-transform"
                          >
                            <Icon />
                          </a>
                        );
                      })}
                    </div>
                  </BlurReveal>
                </div>

                {/* Bottom KPI Row */}
                <div className="mt-10 pt-6 hairline-t grid grid-cols-3 gap-4">
                  {SITE_CONFIG.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {kpi.value}
                      </div>
                      <div className="mt-1 font-mono text-[11px] leading-snug text-[var(--text-muted)]">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive Blueprint Specimen */}
              <div className="lg:col-span-6 py-8 lg:py-12 lg:pl-10 flex flex-col justify-center hairline-t lg:border-t-0">
                <BlurReveal immediate rise={20} blur={4} duration={0.64} delay={0.28}>
                  <BlueprintCanvas />
                </BlurReveal>
              </div>
            </div>
          </div>
        </section>

        {/* WORK: FLAGSHIP CASE STUDIES */}
        <section id="work" className="hairline-b bg-[var(--bg-void)]">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="py-12 hairline-b flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="glass-blue-tint inline-block rounded-full border border-[var(--border-cobalt)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cobalt)]">
                  01 // WORK
                </span>
                <KineticText
                  as="h2"
                  text="Selected Products & Builds"
                  className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight"
                />
              </div>
              <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                Shipped public products and ongoing builds. Click any card to
                inspect the full architectural breakdown.
              </p>
            </div>

            <div className="divide-hairline-y">
              {FLAGSHIP_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="relative grid grid-cols-1 lg:grid-cols-12 py-12 lg:py-16 gap-8 lg:gap-0"
                >
                  {/* Sticky Left Column */}
                  <div className="lg:col-span-5 lg:pr-10 lg:hairline-r">
                    <div className="lg:sticky lg:top-24">
                      <div className="flex items-center gap-3 font-mono text-xs text-[var(--accent-cobalt)]">
                        <span className="glass-blue-tint rounded-full border border-[var(--border-cobalt)] px-2.5 py-0.5">
                          {project.index}
                        </span>
                        <span className="text-[var(--text-muted)]">/</span>
                        <span className="text-[var(--text-secondary)]">
                          {project.year}
                        </span>
                      </div>

                      <KineticText
                        as="h3"
                        text={project.title}
                        className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                      />

                      <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                        {project.clientOrType}
                      </p>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--border-hairline)] bg-[var(--pill-bg)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <PillButton
                          onClick={() => setActiveProject(project)}
                          variant="outline"
                        >
                          Inspect Case Study
                        </PillButton>
                        {project.liveUrl && (
                          <PillButton
                            href={project.liveUrl}
                            external
                            variant="ghost"
                          >
                            Live Product
                          </PillButton>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Scrolling Right Column: Specular Glass Card */}
                  <div className="lg:col-span-7 lg:pl-10">
                    <BlurReveal rise={16} blur={4} duration={0.56}>
                      <div
                        onClick={() => setActiveProject(project)}
                        className="glass-card group cursor-pointer overflow-hidden rounded-2xl hairline-all transition-all duration-300 hover:border-[var(--accent-cobalt)]/50"
                      >
                        <div className="relative aspect-[16/10] w-full swiss-grid-bg flex flex-col items-center justify-center p-8 text-center">
                          <div className="glass-blue-surface h-24 w-24 rounded-2xl flex items-center justify-center shadow-[0_0_50px_var(--glow-cobalt)] group-hover:scale-105 transition-transform duration-300">
                            <span className="font-mono text-lg font-semibold text-[var(--accent-cobalt-contrast)]">
                              {project.index}
                            </span>
                          </div>
                          <span className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                            {project.liveUrl
                              ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                              : "IN ACTIVE DEVELOPMENT"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between px-6 py-4 hairline-t bg-[var(--bg-obsidian)]">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                              IMPACT
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-semibold text-[var(--accent-cobalt)]">
                                {project.metricValue}
                              </span>
                              <span className="text-xs text-[var(--text-secondary)]">
                                {project.metricLabel}
                              </span>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-[var(--text-secondary)] group-hover:text-[var(--accent-cobalt)] transition-colors inline-flex items-center gap-1">
                            Open <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </BlurReveal>
                  </div>
                </article>
              ))}
            </div>

            {/* MULTIDISCIPLINARY NDA ORGANIZATIONAL WORK */}
            <div className="py-12 lg:py-16 hairline-t">
              <BlurReveal rise={14} blur={8} duration={0.52}>
                <div className="glass-card rounded-2xl hairline-all p-6 sm:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
                    <div>
                      <span className="glass-blue-tint inline-block rounded-full border border-[var(--border-cobalt)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cobalt)]">
                        {NDA_WORK.count} // MULTIDISCIPLINARY
                      </span>
                      <KineticText
                        as="h3"
                        text={NDA_WORK.title}
                        className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                      />
                    </div>
                    <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {NDA_WORK.description}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {NDA_WORK.disciplines.map((item, idx) => (
                      <div
                        key={item.role}
                        className="rounded-xl hairline-all bg-[var(--bg-void)]/60 p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-cobalt)]">
                            0{idx + 1}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]" />
                        </div>
                        <h4 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                          {item.role}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurReveal>
            </div>
          </div>
        </section>

        {/* FOOTER: SPECULAR BLUE GLASS BLOCK + ASK AI BAR */}
        <footer
          id="contact"
          className="glass-blue-surface text-[var(--accent-cobalt-contrast)]"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-16 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-current/15">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-[0.12em] opacity-75">
                  02 // CONNECT
                </span>
                <KineticText
                  as="h2"
                  text="Have an ambitious product or revenue goal?"
                  className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]"
                />
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-void)] px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-primary)] hover:opacity-90 transition-opacity"
                  >
                    <span>{SITE_CONFIG.email}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-65">
                      Pages
                    </span>
                    <ul className="mt-3 space-y-2 text-sm font-medium">
                      <li>
                        <a href="#work" className="hover:underline">
                          Work
                        </a>
                      </li>
                      <li>
                        <Link href="/hobbies" className="hover:underline">
                          Hobbies &amp; Theses
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-65">
                      Socials
                    </span>
                    <ul className="mt-3 space-y-2 text-sm font-medium">
                      {SITE_CONFIG.socials.map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <span>{s.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Ask AI Bar */}
                <div className="rounded-2xl bg-black/15 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium">
                    <Sparkles className="h-4 w-4" />
                    <span>Ask AI about {SITE_CONFIG.fullName}:</span>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                    <a
                      href={`https://chatgpt.com/?q=${aiPrompt}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--bg-void)] px-3 py-1 text-[var(--text-primary)] hover:opacity-85 transition-opacity"
                    >
                      ChatGPT ↗
                    </a>
                    <a
                      href={`https://claude.ai/new?q=${aiPrompt}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--bg-void)] px-3 py-1 text-[var(--text-primary)] hover:opacity-85 transition-opacity"
                    >
                      Claude ↗
                    </a>
                    <a
                      href={`https://www.perplexity.ai/search?q=${aiPrompt}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--bg-void)] px-3 py-1 text-[var(--text-primary)] hover:opacity-85 transition-opacity"
                    >
                      Perplexity ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Oversized Edge-to-Edge Wordmark */}
            <div className="py-8 overflow-hidden select-none">
              <KineticChars
                text={SITE_CONFIG.brandMark}
                className="text-[13vw] leading-[0.85] font-bold tracking-[-0.04em] text-center"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-current/15 font-mono text-[11px] opacity-80">
              <span>© 2026 {SITE_CONFIG.fullName}</span>
              <span>BUILT WITH NEXT.JS · SWISS GRID × KINETIC TYPE</span>
            </div>
          </div>
        </footer>

        <CaseStudyDrawer
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
