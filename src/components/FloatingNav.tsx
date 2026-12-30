"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import { RollText } from "@/components/KineticText";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Hobbies", href: "/hobbies" },
];

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {scrolled && (
          <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-4 left-1/2 z-40 -translate-x-1/2 w-[calc(100%-2rem)] max-w-xl"
          >
            <div className="flex items-center justify-between rounded-full border border-[var(--border-cobalt)] bg-[var(--nav-glass)] px-4 py-2 backdrop-blur-[22px] shadow-[inset_0_1px_1px_var(--glass-card-rim),0_12px_40px_rgba(0,0,0,0.22)]">
              <Link
                href="/"
                className="font-mono text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] hover:text-[var(--accent-cobalt)] transition-colors"
              >
                {SITE_CONFIG.fullName}
              </Link>

              <nav className="hidden sm:flex items-center gap-5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] hover:text-[var(--accent-cobalt)] transition-colors"
                  >
                    <RollText>{link.label}</RollText>
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <ThemeToggle />

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="glass-btn group hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent-cobalt-contrast)]"
                >
                  <RollText>Let&apos;s Talk</RollText>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="sm:hidden inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-primary)]"
                >
                  <span>Menu</span>
                  <Menu className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Floating Blue Glass Menu Card */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-16 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: -12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: -12, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-blue-surface w-full max-w-md rounded-3xl p-6 text-[var(--accent-cobalt-contrast)] shadow-2xl"
            >
              <div className="flex items-center justify-between pb-6 border-b border-current/15">
                <span className="font-mono text-xs font-medium tracking-[0.12em]">
                  {SITE_CONFIG.brandMark} // NAV
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-current/25 px-3 py-1 font-mono text-[11px] uppercase tracking-wider hover:opacity-80 transition-opacity"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="my-6 flex flex-col gap-3">
                {NAV_LINKS.map((link, idx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between py-2 text-3xl font-semibold tracking-tight hover:translate-x-2 transition-transform"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs opacity-60">
                      0{idx + 1}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-current/15 flex items-center justify-end">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-void)] px-4 py-2 font-mono text-[11px] uppercase text-[var(--text-primary)]"
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
