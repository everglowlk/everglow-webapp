"use client";

import { useEffect, useRef } from "react";

/**
 * Words light up from dim to full as the paragraph travels through the viewport.
 * Reads the scroll position each frame Lenis (or native scroll) moves.
 */
export function ScrollText({ text, highlight = [], className }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the paragraph's top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end + rect.height);
      const lit = Math.max(0, Math.min(1, progress)) * spans.length;
      spans.forEach((s, i) => {
        const o = Math.max(0, Math.min(1, lit - i));
        s.style.opacity = String(0.16 + o * 0.84);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const marks = highlight.map((h) => h.toLowerCase());

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-word
          aria-hidden
          style={{
            opacity: 0.16,
            transition: "opacity 0.25s linear",
            color: marks.includes(word.replace(/[^\p{L}’']/gu, "").toLowerCase()) ? "var(--glow)" : undefined,
          }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
