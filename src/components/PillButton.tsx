"use client";

import React from "react";
import { RollText } from "@/components/KineticText";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  external?: boolean;
}

/**
 * Tactile pill button combining FinalFinal's ○ -> ● indicator inversion
 * with Recordly's .glass-btn specular highlight, rim shadow, and -2px hover lift.
 */
export function PillButton({
  children,
  href,
  onClick,
  variant = "outline",
  className = "",
  external = false,
}: PillButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-between gap-3 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-[0.08em] cursor-pointer select-none";

  const variantStyles = {
    primary: "glass-btn text-[var(--accent-cobalt-contrast)] border-0",
    outline:
      "bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] transition-all duration-200 hover:bg-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt-contrast)] hover:border-[var(--accent-cobalt)] hover:-translate-y-0.5",
    ghost:
      "bg-[var(--pill-bg)] text-[var(--text-primary)] border border-[var(--border-hairline)] backdrop-blur-sm transition-all duration-200 hover:bg-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt-contrast)] hover:border-[var(--accent-cobalt)] hover:-translate-y-0.5",
  };

  const indicator = (
    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
      <span
        className={`h-2 w-2 rounded-full border transition-all duration-200 ${
          variant === "primary"
            ? "border-[var(--accent-cobalt-contrast)] bg-[var(--accent-cobalt-contrast)]"
            : "border-current bg-transparent group-hover:bg-[var(--accent-cobalt-contrast)] group-hover:border-[var(--accent-cobalt-contrast)]"
        }`}
      />
    </span>
  );

  const combined = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={combined}
      >
        <RollText>{children}</RollText>
        {indicator}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combined}>
      <RollText>{children}</RollText>
      {indicator}
    </button>
  );
}
