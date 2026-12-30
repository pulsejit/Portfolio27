"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { FlagshipProject } from "@/data/projects";

interface CaseStudyDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-2xl overflow-y-auto bg-[var(--bg-obsidian)] hairline-l p-6 sm:p-10 text-[var(--text-primary)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 hairline-b">
              <div className="flex items-center gap-3 font-mono text-xs text-[var(--accent-cobalt)]">
                <span>CASE_STUDY // {project.index}</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-secondary)]">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:bg-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt-contrast)] hover:border-[var(--accent-cobalt)] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Title & Metric */}
            <div className="mt-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                {project.clientOrType}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
                {project.title}
              </h2>

              <div className="glass-blue-surface mt-6 grid grid-cols-2 gap-4 rounded-xl p-5 text-[var(--accent-cobalt-contrast)]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                    Key Outcome
                  </span>
                  <div className="mt-1 text-3xl font-semibold">
                    {project.metricValue}
                  </div>
                  <p className="text-xs opacity-85">
                    {project.metricLabel}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                    Scope
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-current/25 bg-black/10 px-2.5 py-0.5 font-mono text-[10px] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Placeholder Media Frame */}
            <div className="mt-8 aspect-video w-full rounded-xl hairline-all bg-[var(--bg-void)] swiss-grid-bg flex flex-col items-center justify-center p-6 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                [ Project Media / Interactive Demo Slot ]
              </span>
              <p className="mt-2 max-w-sm text-xs text-[var(--text-secondary)]">
                Drop high-res screenshots, product recordings, or live interactive
                embeds here when you share your projects.
              </p>
            </div>

            {/* Narrative */}
            <div className="mt-8 space-y-6">
              <div className="pb-6 hairline-b">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                  01 / The Challenge
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.challenge}
                </p>
              </div>

              <div className="pb-6 hairline-b">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                  02 / Design & Engineering Solution
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.solution}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                  03 / Deliverables
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action */}
            {project.liveUrl && (
              <div className="mt-10 pt-6 hairline-t flex justify-end">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-cobalt-contrast)] hover:bg-[var(--accent-cobalt-bright)] transition-colors"
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
