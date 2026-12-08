import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, brand } from "@/content/site";
import { HeroScene } from "@/components/three/HeroScene";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./Hero.module.css";

const lines = [
  { words: ["The", "Experience"] },
  { words: ["Begins", "Before"] },
  { words: ["The", "Event."], accent: true },
];

export function Hero() {
  let index = 0;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden />
      <HeroScene className={styles.canvas} />

      <div className={`container ${styles.content}`} data-hero-content>
        <p className={`eyebrow ${styles.eyebrow}`}>{brand.tagline}</p>

        <h1 id="hero-title" className={`display ${styles.title}`} aria-label={hero.headline}>
          {lines.map((line) => (
            <span key={line.words.join(" ")} className={styles.line} aria-hidden>
              {line.words.map((word) => {
                const i = index++;
                return (
                  <span key={`${word}-${i}`} className={styles.wordMask}>
                    <span
                      className={`${styles.word} ${line.accent ? "accent-gradient" : ""}`}
                      style={{ "--w": i } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <p className={`lead ${styles.support}`}>{hero.supporting}</p>

        <div className={styles.actions}>
          <Link href={hero.primaryCta.href} className="btn btn--primary">
            {hero.primaryCta.label}
            <ArrowRight />
          </Link>
          <Link href={hero.secondaryCta.href} className="btn btn--ghost">
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>

      <div className={`container ${styles.meta}`} aria-hidden>
        <span>{brand.location}</span>
        <span className={styles.scroll}>
          Scroll
          <span className={styles.scrollLine} />
        </span>
      </div>
    </section>
  );
}
