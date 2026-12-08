import type { ReactNode } from "react";
import { EGMark } from "@/components/ui/Logo";
import styles from "./PageHero.module.css";

type Props = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, accent, intro, children }: Props) {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden>
        <EGMark className={styles.mark} />
      </div>
      <div className={`container ${styles.inner}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>
        <h1 className={`display ${styles.title}`}>
          {title}
          {accent ? (
            <>
              {" "}
              <span className="accent-gradient">{accent}</span>
            </>
          ) : null}
        </h1>
        {intro ? <p className={`lead ${styles.intro}`}>{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
