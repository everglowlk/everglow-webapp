import type { Metadata } from "next";
import { seo } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Campaign } from "@/components/sections/Campaign";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { WhyGrid } from "@/components/sections/WhyGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Campaign />
      <AboutTeaser />
      <WhyGrid />
      <ServicesGrid />
      <Process />
      <FeaturedProjects />
      <Testimonials />
      <CtaBlock variant="home" />
      <OrganizationJsonLd />
    </>
  );
}
