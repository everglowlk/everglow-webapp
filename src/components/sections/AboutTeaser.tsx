import Link from "next/link";
import { about } from "@/content/site";
import { ScrollText } from "@/components/ui/ScrollText";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./AboutTeaser.module.css";

const [opening, ...rest] = about.story[0].split(": ");
const statement = `${opening}: ${rest.join(": ").split(". ")[0]}.`;
const follow = about.story[0].slice(statement.length).trim();

export function AboutTeaser() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <p className="eyebrow" data-reveal suppressHydrationWarning>
          About EverGlow
        </p>
        <h2 id="about-title" className="sr-only">
          About EverGlow
        </h2>

        <ScrollText text={statement} highlight={["feeling"]} className={styles.statement} />

        <div className={styles.grid}>
          <div className={styles.copy} data-reveal suppressHydrationWarning>
            <p className="lead">{follow}</p>
            <p className="body">{about.story[1]}</p>
            <Link href="/about" className="text-link">
              Read our story <ArrowRight />
            </Link>
          </div>

          <div className={styles.name}>
            <article className={`card ${styles.word}`} data-spotlight data-reveal suppressHydrationWarning>
              <span className={styles.wordTitle}>Ever</span>
              <p>{about.name.ever}</p>
            </article>
            <article className={`card ${styles.word} ${styles.glow}`} data-spotlight data-reveal suppressHydrationWarning style={{ ["--reveal-delay" as string]: "120ms" }}>
              <span className={`${styles.wordTitle} accent`}>Glow</span>
              <p>{about.name.glow}</p>
            </article>
            <p className={styles.standard} data-reveal suppressHydrationWarning>
              {about.name.standard}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
