import type { SVGProps } from "react";
import { EG_MARK_PATHS, EG_MARK_VIEWBOX } from "@/content/brand-mark";

/** The EverGlow "EG" icon mark. Inherits colour from `currentColor`. */
export function EGMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox={`0 0 ${EG_MARK_VIEWBOX.width} ${EG_MARK_VIEWBOX.height}`}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {EG_MARK_PATHS.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </svg>
  );
}

/** Icon + stacked EVER / GLOW wordmark, as in the brand's full lockup. */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: compact ? "0.55em" : "0.6em" }}>
      <EGMark style={{ height: compact ? "1.9em" : "2.4em", width: "auto", color: "var(--ink)" }} />
      <span
        aria-label="EverGlow"
        style={{
          display: "grid",
          fontFamily: "var(--font-display)",
          lineHeight: 0.86,
          fontSize: compact ? "1.02em" : "1.3em",
          letterSpacing: "0.02em",
        }}
      >
        <span aria-hidden>EVER</span>
        <span aria-hidden style={{ color: "var(--glow)" }}>GLOW</span>
      </span>
    </span>
  );
}
