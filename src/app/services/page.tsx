import type { Metadata } from "next";
import { seo, servicesIntro } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceList } from "@/components/sections/ServiceList";
import { Process } from "@/components/sections/Process";
import { CtaBlock } from "@/components/sections/CtaBlock";

export const metadata: Metadata = {
  title: seo.services.title,
  description: seo.services.description,
  alternates: { canonical: "/services" },
  openGraph: { title: seo.services.title, description: seo.services.description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Offering" title="Our" accent="Services" intro={servicesIntro} />
      <ServiceList />
      <Process />
      <CtaBlock variant="home" />
    </>
  );
}
