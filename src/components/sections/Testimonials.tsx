"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials, testimonialsIntro } from "@/content/site";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import styles from "./Testimonials.module.css";

const INTERVAL = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const count = testimonials.length;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const autoplay = inView && !paused && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => go(1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [autoplay, index, go]);

  return (
    <section
      ref={sectionRef}
      className={`section ${styles.section}`}
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.head} data-reveal suppressHydrationWarning>
          <p className="eyebrow">Social Proof</p>
          <h2 id="testimonials-title" className="title">
            Client <span className="accent">Testimonials</span>
          </h2>
          <p className="lead">{testimonialsIntro}</p>
        </div>

        <div className={`card ${styles.stage}`} data-reveal suppressHydrationWarning>
          <span className={styles.quoteMark} aria-hidden>
            “
          </span>

          <div aria-live={autoplay ? "off" : "polite"} className={styles.slides}>
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={styles.slide}
                data-active={i === index || undefined}
                aria-hidden={i !== index}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
              >
                <blockquote className={styles.quote}>{t.quote}</blockquote>
                <figcaption className={styles.cite}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={styles.controls}>
            <div className={styles.dots} role="group" aria-label="Choose testimonial">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  className={styles.dot}
                  aria-label={`Show testimonial ${i + 1}: ${t.name}`}
                  aria-current={i === index || undefined}
                  onClick={() => setIndex(i)}
                >
                  <span
                    key={i === index ? `active-${index}` : "idle"}
                    className={styles.dotFill}
                    data-running={(i === index && autoplay) || undefined}
                    style={{ animationDuration: `${INTERVAL}ms` }}
                  />
                </button>
              ))}
            </div>
            <div className={styles.arrows}>
              <span className={styles.counter} aria-hidden>
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <button type="button" className={styles.arrow} onClick={() => go(-1)} aria-label="Previous testimonial">
                <ArrowLeft />
              </button>
              <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label="Next testimonial">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
