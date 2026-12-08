import type { Metadata } from "next";
import { contact, footer, seo } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ClockIcon, GlobeIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: seo.contact.title,
  description: seo.contact.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: seo.contact.title, description: seo.contact.description, url: "/contact" },
};

export default function ContactPage() {
  const tel = contact.phone.replace(/\s/g, "");
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s Build Your Next" accent="Iconic Event." intro={contact.subtext} />

      <section className="section" aria-label="Enquiry">
        <div className={`container ${styles.layout}`}>
          <div className={`card ${styles.formCard}`} data-reveal suppressHydrationWarning>
            <h2 className={`subtitle ${styles.formTitle}`}>Tell us about your event</h2>
            <ContactForm />
          </div>

          <aside className={styles.details} data-reveal suppressHydrationWarning style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="eyebrow">Direct Contact</p>
            <ul className={styles.list}>
              <li>
                <MailIcon />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <PhoneIcon />
                <a href={`tel:${tel}`}>{contact.phone}</a>
              </li>
              <li>
                <PinIcon />
                <span>{contact.address}</span>
              </li>
              <li>
                <GlobeIcon />
                <span>{contact.website}</span>
              </li>
              <li>
                <InstagramIcon />
                <a href={footer.connect.instagram.href} target="_blank" rel="noreferrer">
                  {footer.connect.instagram.label}
                </a>
              </li>
            </ul>
            <p className={styles.note}>
              <ClockIcon /> {contact.responseNote}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
