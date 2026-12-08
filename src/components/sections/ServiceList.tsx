import Link from "next/link";
import { services } from "@/content/site";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./ServiceList.module.css";

/** Editorial, full-width list of all eight disciplines (Services overview page). */
export function ServiceList() {
  return (
    <section className="section" aria-label="All services">
      <div className="container">
        <ol className={styles.list}>
          {services.map((s, i) => (
            <li key={s.slug} data-reveal suppressHydrationWarning>
              <Link href={`/services/${s.slug}`} className={styles.row}>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className={styles.title}>{s.title}</h2>
                <p className={styles.body}>{s.body}</p>
                <span className={styles.arrow} aria-hidden>
                  <ArrowUpRight />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
