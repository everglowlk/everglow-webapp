"use client";

import { useEffect, useRef } from "react";
import { process } from "@/content/site";
import styles from "./Process.module.css";

/**
 * Desktop: the section pins while the five stages slide past horizontally, driven by scroll.
 * Mobile / reduced motion: a vertical timeline whose line fills as you scroll.
 */
export function Process() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const wide = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    let frame = 0;

    const measure = () => {
      if (wide.matches) {
        distance = Math.max(0, track.scrollWidth - track.clientWidth);
        // Pin long enough to scroll the whole track, plus a beat at each end.
        pin.style.height = `${window.innerHeight + distance + window.innerHeight * 0.35}px`;
      } else {
        distance = 0;
        pin.style.height = "";
        track.style.transform = "";
      }
      update();
    };

    const update = () => {
      frame = 0;
      const rect = pin.getBoundingClientRect();
      const vh = window.innerHeight;
      let progress: number;
      if (wide.matches) {
        const travel = rect.height - vh;
        progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
        track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
      } else {
        progress = Math.min(1, Math.max(0, (vh * 0.7 - rect.top) / rect.height));
      }
      pin.style.setProperty("--progress", progress.toFixed(4));
      const active = Math.min(process.steps.length - 1, Math.floor(progress * process.steps.length * 0.999));
      track.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) => {
        el.toggleAttribute("data-active", i <= active);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    wide.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.process} id="process" aria-labelledby="process-title">
      <div ref={pinRef} className={styles.pin}>
        <div className={styles.sticky}>
          <div className={`container ${styles.head}`}>
            <div className={styles.headText}>
              <p className="eyebrow">Methodology</p>
              <h2 id="process-title" className="title">
                Our <span className="accent">Process</span>
              </h2>
            </div>
            <p className={`lead ${styles.intro}`}>{process.intro}</p>
          </div>

          <div className={`container ${styles.viewport}`}>
            <div className={styles.rail} aria-hidden>
              <span className={styles.railFill} />
            </div>
            <ol ref={trackRef} className={styles.track}>
              {process.steps.map((step, i) => (
                <li key={step.title} className={styles.step} data-step>
                  <span className={styles.dot} aria-hidden />
                  <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.body}>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
