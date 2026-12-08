import Link from "next/link";
import { brand, ctas, footer, services } from "@/content/site";
import { Wordmark } from "@/components/ui/Logo";
import { ArrowRight, ArrowUpRight, InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import styles from "./Footer.module.css";

export function Footer() {
  const mini = ctas.universal;

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden />
      <div className="container">
        <div className={styles.top}>
          <div className={styles.cta}>
            <Wordmark />
            <p className={styles.tagline}>{brand.footerTagline}</p>
            <h2 className={`subtitle ${styles.ctaTitle}`}>{mini.headline}</h2>
            <Link href={mini.href} className="btn btn--primary">
              {mini.button}
              <ArrowRight />
            </Link>
          </div>

          <div className={styles.newsletter}>
            <h2 className={`subtitle ${styles.newsTitle}`}>{footer.newsletter.heading}</h2>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.columns}>
          <nav aria-labelledby="footer-company">
            <h3 id="footer-company" className={styles.colTitle}>
              Company
            </h3>
            <ul className={styles.list}>
              {footer.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services" className={styles.servicesCol}>
            <h3 id="footer-services" className={styles.colTitle}>
              Services
            </h3>
            <ul className={`${styles.list} ${styles.twoCol}`}>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={styles.colTitle}>Connect</h3>
            <ul className={styles.list}>
              <li>
                <a href={footer.connect.instagram.href} target="_blank" rel="noreferrer" className={styles.contact}>
                  <InstagramIcon /> {footer.connect.instagram.label}
                  <ArrowUpRight className={styles.ext} />
                </a>
              </li>
              <li>
                <a href={`mailto:${footer.connect.email}`} className={styles.contact}>
                  <MailIcon /> {footer.connect.email}
                </a>
              </li>
              <li>
                <a href={`tel:${footer.connect.phone.replace(/\s/g, "")}`} className={styles.contact}>
                  <PhoneIcon /> {footer.connect.phone}
                </a>
              </li>
              <li>
                <a href={footer.connect.whatsapp} target="_blank" rel="noreferrer" className={styles.contact}>
                  <WhatsAppIcon /> WhatsApp
                  <ArrowUpRight className={styles.ext} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className={styles.giant} aria-hidden>
          EVER<span>GLOW</span>
        </p>

        <div className={styles.bottom}>
          <p>{footer.copyright}</p>
          <p>{footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
