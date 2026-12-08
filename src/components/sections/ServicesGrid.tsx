import Link from "next/link";
import { services, servicesIntro } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./ServicesGrid.module.css";

export function ServicesGrid({ heading = true, exclude }: { heading?: boolean; exclude?: string }) {
  const list = exclude ? services.filter((s) => s.slug !== exclude) : services;

  return (
    <section className="section" id="services" aria-labelledby={heading ? "services-title" : undefined}>
      <div className="container">
        {heading ? (
          <SectionHeading id="services-title" eyebrow="Offering" title="Our" accent="Services" intro={servicesIntro} />
        ) : null}
        <ul className={styles.grid}>
          {list.map((service, i) => (
            <li key={service.slug} data-reveal suppressHydrationWarning style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}>
              <Link href={`/services/${service.slug}`} className={`card ${styles.card}`} data-spotlight suppressHydrationWarning>
                <span className={styles.top}>
                  <span className={styles.index}>{String(services.indexOf(service) + 1).padStart(2, "0")}</span>
                  <span className={styles.arrow}>
                    <ArrowUpRight />
                  </span>
                </span>
                <h3 className={`subtitle ${styles.title}`}>{service.title}</h3>
                <p className={styles.body}>{service.body}</p>
                <span className={styles.more}>Explore</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
