"use client";

import { useEffect } from "react";

/**
 * Site-wide progressive enhancements:
 *  - scroll reveal for any element with [data-reveal]
 *  - cursor-following highlight for any element with [data-spotlight]
 */
export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // Tracked in memory: writing attributes here could land before React hydrates the segment.
    const observed = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };
    scan();

    // New routes mount new sections: pick them up as they appear.
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const e = lastEvent;
        if (!e) return;
        const el = (e.target as Element | null)?.closest?.("[data-spotlight]") as HTMLElement | null;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      if (frame) cancelAnimationFrame(frame);
      if (queued) cancelAnimationFrame(queued);
    };
  }, []);

  return null;
}
