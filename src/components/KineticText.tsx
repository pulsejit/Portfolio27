"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

interface KineticTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  highlightWords?: string[];
  /** Set true for above-the-fold hero headings so they animate immediately on mount */
  immediate?: boolean;
}

/**
 * FinalFinal-inspired masked word-by-word scroll reveal fused with
 * Recordly's linear rack-focus blur (blur(6px) -> blur(0px)).
 */
export function KineticText({
  text,
  className = "",
  as: Tag = "p",
  delay = 0,
  highlightWords = [],
  immediate = false,
}: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.15 });
  const shouldShow = immediate || inView;

  const words = text.split(" ");
  const highlightSet = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[.,!?]/g, ""))
  );

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, "");
          const isHighlighted = highlightSet.has(cleanWord);
          const wordDelay = delay + idx * 0.022;

          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
            >
              <motion.span
                className={`inline-block will-change-transform ${
                  isHighlighted ? "text-[var(--accent-cobalt)]" : ""
                }`}
                initial={{ y: "115%", opacity: 0, filter: "blur(6px)" }}
                animate={
                  shouldShow
                    ? { y: "0%", opacity: 1, filter: "blur(0px)" }
                    : { y: "115%", opacity: 0, filter: "blur(6px)" }
                }
                transition={{
                  y: { duration: 0.68, delay: wordDelay, ease: EXPO_OUT },
                  opacity: { duration: 0.56, delay: wordDelay, ease: EXPO_OUT },
                  filter: { duration: 0.52, delay: wordDelay, ease: "linear" },
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

interface KineticCharsProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Character-by-character masked rise for oversized display wordmarks (FinalFinal footer style).
 */
export function KineticChars({
  text,
  className = "",
  delay = 0,
}: KineticCharsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <div ref={containerRef} className={className} aria-label={text}>
      {text.split("").map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0 }}
            animate={
              inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }
            }
            transition={{
              duration: 0.72,
              delay: delay + idx * 0.035,
              ease: EXPO_OUT,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

/**
 * Vertical double-layer text roll on hover for nav links and pill CTAs.
 */
export function RollText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block overflow-hidden align-middle leading-[1.2] ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
