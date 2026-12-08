import Link from "next/link";
import { ctas, type CtaKey } from "@/content/site";
import { EGMark } from "@/components/ui/Logo";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./CtaBlock.module.css";

export function CtaBlock({ variant = "home", eyebrow = "Let’s talk" }: { variant?: CtaKey; eyebrow?: string }) {
  const cta = ctas[variant];
  return (
    <section className="section section--tight" aria-labelledby={`cta-${variant}`}>
      <div className="container">
        <div className={styles.panel} data-reveal="scale" suppressHydrationWarning>
          <div className={styles.aurora} aria-hidden />
          <EGMark className={styles.mark} />
          <div className={styles.content}>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id={`cta-${variant}`} className={`title ${styles.title}`}>
              {cta.headline}
            </h2>
            {cta.subtext ? <p className={`lead ${styles.sub}`}>{cta.subtext}</p> : null}
            <Link href={cta.href} className="btn btn--primary">
              {cta.button}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
