export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[13px] leading-none text-[var(--accent-cobalt)]/75 ${className}`}
    >
      +
    </span>
  );
}
