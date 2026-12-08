import type { Metadata } from "next";
import { about, seo } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { WhyGrid } from "@/components/sections/WhyGrid";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { ScrollText } from "@/components/ui/ScrollText";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: seo.about.title,
  description: seo.about.description,
  alternates: { canonical: "/about" },
  openGraph: { title: seo.about.title, description: seo.about.description, url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Company" title="About" accent="EverGlow" intro={about.story[0]} />

      <section className="section" aria-labelledby="story-title">
        <div className={`container ${styles.story}`}>
          <div className={styles.storyLabel} data-reveal suppressHydrationWarning>
            <p className="eyebrow">Our Story</p>
            <h2 id="story-title" className="title">
              Built under <span className="accent">one roof</span>
            </h2>
          </div>
          <div className={styles.storyBody}>
            <p className="lead" data-reveal suppressHydrationWarning>
              {about.story[1]}
            </p>
            <p className="lead" data-reveal suppressHydrationWarning>
              {about.story[3]}
            </p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.nameSection}`} aria-labelledby="name-title">
        <div className="container">
          <p className="eyebrow" data-reveal suppressHydrationWarning>
            The Name
          </p>
          <h2 id="name-title" className="sr-only">
            Our name carries the philosophy
          </h2>
          <div className={styles.names}>
            <div className={styles.nameRow} data-reveal suppressHydrationWarning>
              <span className={styles.nameWord}>Ever</span>
              <p>{about.name.ever}</p>
            </div>
            <div className={styles.nameRow} data-reveal suppressHydrationWarning>
              <span className={`${styles.nameWord} accent-gradient`}>Glow</span>
              <p>{about.name.glow}</p>
            </div>
          </div>
          <ScrollText text={about.name.standard} highlight={["fade"]} className={styles.standard} />
        </div>
      </section>

      <section className="section" aria-label="Mission and vision">
        <div className={`container ${styles.mv}`}>
          <article className={`card ${styles.mvCard}`} data-spotlight data-reveal suppressHydrationWarning>
            <p className="eyebrow">Mission</p>
            <p className={styles.mvText}>{about.mission}</p>
          </article>
          <article className={`card ${styles.mvCard} ${styles.mvGlow}`} data-spotlight data-reveal suppressHydrationWarning style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="eyebrow">Vision</p>
            <p className={styles.mvText}>{about.vision}</p>
          </article>
        </div>
      </section>

      <WhyGrid />
      <CtaBlock variant="home" />
    </>
  );
}
