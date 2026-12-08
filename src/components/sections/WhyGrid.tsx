import { why } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./WhyGrid.module.css";

export function WhyGrid() {
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading id="why-title" eyebrow="Positioning" title="Why" accent="EverGlow" intro={why.intro} />
        <ol className={styles.grid}>
          {why.items.map((item, i) => (
            <li
              key={item.title}
              className={`card ${styles.item}`}
              data-spotlight
              data-reveal suppressHydrationWarning
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}
            >
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="subtitle">{item.title}</h3>
              <p className="body">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
