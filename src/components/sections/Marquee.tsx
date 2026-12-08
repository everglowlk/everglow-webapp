import { services } from "@/content/site";
import { EGMark } from "@/components/ui/Logo";
import styles from "./Marquee.module.css";

export function Marquee() {
  const items = services.map((s) => s.short);
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((label, i) => (
        <li key={label} className={styles.item}>
          <span className={i % 2 ? styles.outline : undefined}>{label}</span>
          <EGMark className={styles.mark} />
        </li>
      ))}
    </ul>
  );

  return (
    <section className={styles.marquee} aria-label="What we produce">
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
