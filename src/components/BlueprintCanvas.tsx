"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

/**
 * Interactive Swiss blueprint coordinate canvas for the hero right column.
 * Tracks pointer position inside the 1px grid and highlights architectural nodes.
 */
export function BlueprintCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setCoords({ x: Math.round(x), y: Math.round(y) });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative h-[300px] sm:h-[360px] w-full overflow-hidden bg-[var(--bg-midnight)]/75 swiss-grid-bg hairline-all group cursor-crosshair"
    >
      {/* Subtle radial cobalt glow following pointer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0.45,
          background: `radial-gradient(280px circle at ${coords.x}% ${coords.y}%, var(--glow-cobalt), transparent 70%)`,
        }}
      />

      {/* Dynamic tracking crosshair lines */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--accent-cobalt)]/35 transition-opacity duration-200"
        style={{ left: `${coords.x}%`, opacity: isHovering ? 1 : 0.25 }}
      />
      <div
        className="pointer-events-none absolute left-0 right-0 h-px bg-[var(--accent-cobalt)]/35 transition-opacity duration-200"
        style={{ top: `${coords.y}%`, opacity: isHovering ? 1 : 0.25 }}
      />

      {/* Top metadata bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 hairline-b bg-[var(--canvas-bar)] backdrop-blur-sm">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)]">
          SYS // ARCHITECTURAL_VIEWPORT
        </span>
        <span className="font-mono text-[11px] text-[var(--accent-cobalt)]">
          X:{String(coords.x).padStart(3, "0")} Y:{String(coords.y).padStart(3, "0")}
        </span>
      </div>

      {/* Central kinetic geometric specimen */}
      <div className="relative z-10 flex h-[calc(100%-86px)] flex-col items-center justify-center p-6 text-center">
        <motion.div
          animate={{
            rotate: isHovering ? (coords.x - 50) * 0.15 : 0,
            scale: isHovering ? 1.02 : 1,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="glass-blue-tint relative flex h-36 w-36 items-center justify-center rounded-full border border-[var(--border-cobalt)]"
        >
          <div className="h-20 w-20 rounded-full border border-dashed border-[var(--accent-cobalt)]/55 flex items-center justify-center">
            <div className="glass-blue-surface h-3.5 w-3.5 rounded-full shadow-[0_0_20px_var(--accent-cobalt)]" />
          </div>
          <span className="glass-blue-surface absolute -top-2.5 rounded-full px-2 py-0.5 font-mono text-[10px] text-[var(--accent-cobalt-contrast)]">
            10+
          </span>
        </motion.div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          Design Systems · Full-Stack · Ventures
        </p>
      </div>

      {/* Bottom status bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-2.5 hairline-t bg-[var(--canvas-bar)] font-mono text-[11px] text-[var(--text-muted)]">
        <span>MOVE POINTER TO INSPECT</span>
        <span className="text-[var(--accent-cobalt)]">READY FOR WORK</span>
      </div>
    </div>
  );
}
