"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const RECORDLY_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical rise in px (Recordly uses 12px for cards, 16-24px for hero) */
  rise?: number;
  /** Initial blur radius in px (Recordly uses 9px for cards/text, 4px for large media) */
  blur?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay in seconds (e.g. Recordly stagger: 0, 0.145, 0.25, 0.355) */
  delay?: number;
  /** Animate immediately on mount for above-the-fold hero items */
  immediate?: boolean;
}

/**
 * Recordly-inspired decoupled rack-focus reveal:
 * opacity + translateY use ease-out, while filter: blur() uses linear timing
 * so sharpness resolves smoothly without snapping early.
 */
export function BlurReveal({
  children,
  className = "",
  rise = 12,
  blur = 9,
  duration = 0.56,
  delay = 0,
  immediate = false,
}: BlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -48px 0px" });
  const shouldShow = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        y: rise,
        filter: `blur(${blur}px)`,
      }}
      animate={
        shouldShow
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: rise, filter: `blur(${blur}px)` }
      }
      transition={{
        opacity: { duration, delay, ease: RECORDLY_EASE },
        y: { duration, delay, ease: RECORDLY_EASE },
        filter: { duration, delay, ease: "linear" },
      }}
    >
      {children}
    </motion.div>
  );
}
