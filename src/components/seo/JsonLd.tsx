import { SITE_URL, brand, contact, footer, seo } from "@/content/site";

/** Organisation / local business structured data for search engines. */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    slogan: brand.tagline,
    description: seo.home.description,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/eg-mark.svg`,
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "35,18A Sri Vivekarama Mawatha",
      addressLocality: "Wellampitiya",
      postalCode: "10600",
      addressCountry: "LK",
    },
    areaServed: "Sri Lanka",
    sameAs: [footer.connect.instagram.href],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
