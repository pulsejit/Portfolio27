"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import { SmoothScroll } from "@/components/SmoothScroll";
import { KineticText } from "@/components/KineticText";
import { BlurReveal } from "@/components/BlurReveal";
import { ThemeToggle } from "@/components/ThemeToggle";

const THESES_AND_HOBBIES = [
  {
    index: "01",
    category: "Thesis",
    title: "Shipping Beats Planning",
    description:
      "Placeholder for your product & entrepreneurship thesis—why shipping daily, testing in public, and chasing real revenue compounds faster than endless decks.",
  },
  {
    index: "02",
    category: "Thesis",
    title: "AI as Leverage, Not a Crutch",
    description:
      "Placeholder for your perspective on building both with and without AI—using automation for speed while keeping taste, architecture, and user empathy sharp.",
  },
  {
    index: "03",
    category: "Hobby",
    title: "UI Micro-Interactions & Craft",
    description:
      "Placeholder for a hobby or side obsession—motion studies, hardware tinkering, photography, music, or whatever keeps your creative edge sharp.",
  },
  {
    index: "04",
    category: "Hobby",
    title: "Writing & Side Experiments",
    description:
      "Placeholder for your personal notes, reading list, or weekend builds.",
  },
];

export default function HobbiesPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] transition-colors duration-200">
        {/* Header */}
        <header className="hairline-b bg-[var(--bg-void)]">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-secondary)] hover:text-[var(--accent-cobalt)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.fullName}</span>
            </Link>

            <div className="flex items-center gap-4">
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
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-[1400px] px-4 sm:px-8 py-14 sm:py-20">
          <span className="glass-blue-tint inline-block rounded-full border border-[var(--border-cobalt)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cobalt)]">
            HOBBIES &amp; THESES
          </span>

          <KineticText
            as="h1"
            immediate
            text="Theses, obsessions, and things I explore outside client work."
            highlightWords={["Theses,", "obsessions,"]}
            className="mt-5 max-w-4xl text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {THESES_AND_HOBBIES.map((item, idx) => {
              const staggerDelays = [0, 0.145, 0.25, 0.355];
              return (
                <BlurReveal
                  key={item.index}
                  rise={14}
                  blur={8}
                  duration={0.5}
                  delay={staggerDelays[idx % staggerDelays.length]}
                >
                  <div className="glass-card h-full rounded-2xl hairline-all p-6 sm:p-8 transition-all duration-200 hover:border-[var(--accent-cobalt)]/50">
                    <div className="flex items-center justify-between">
                      <span className="glass-blue-tint rounded-full border border-[var(--border-cobalt)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cobalt)]">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.index}
                      </span>
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold tracking-tight">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </BlurReveal>
              );
            })}
          </div>
        </main>
      </div>
    </SmoothScroll>
  );
}
