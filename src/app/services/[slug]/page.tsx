import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, projects, services } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import styles from "./service.module.css";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.meta.title,
    description: service.meta.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.meta.title, description: service.meta.description, url: `/services/${service.slug}` },
  };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // The slug is URL data: read it inside Suspense so client navigations share one instant App Shell.
  // Every slug is still fully prerendered at build time via generateStaticParams.
  return (
    <Suspense fallback={<ServiceFallback />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

function ServiceFallback() {
  return <section className={styles.fallback} aria-busy="true" aria-label="Loading service" />;
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const number = services.indexOf(service) + 1;
  const related = projects.filter((p) => p.services.includes(service.slug));
  const prev = services[(number - 2 + services.length) % services.length];
  const next = services[number % services.length];

  return (
    <>
      <PageHero eyebrow={`Service ${String(number).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`} title={service.title} intro={service.body}>
        <div className={styles.heroActions}>
          <Link href={`/contact?type=${service.slug}`} className="btn btn--primary">
            Enquire about {service.short}
            <ArrowRight />
          </Link>
          <Link href="/services" className="btn btn--ghost">
            All services
          </Link>
        </div>
      </PageHero>

      {related.length ? (
        <section className="section" aria-label="Related work">
          <div className="container" style={{ display: "grid", gap: "clamp(4rem, 8vw, 6rem)" }}>
            <p className="eyebrow" data-reveal suppressHydrationWarning>
              From our work
            </p>
            {related.map((project) => (
              <ProjectShowcase key={project.slug} project={project} index={projects.indexOf(project)} />
            ))}
          </div>
        </section>
      ) : null}

      <Process />
      <CtaBlock variant={service.cta} />

      <nav className={`container ${styles.pager}`} aria-label="More services">
        <Link href={`/services/${prev.slug}`} className={styles.pagerLink}>
          <span className={styles.pagerLabel}>
            <ArrowLeft /> Previous
          </span>
          <span className={styles.pagerTitle}>{prev.title}</span>
        </Link>
        <Link href={`/services/${next.slug}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
          <span className={styles.pagerLabel}>
            Next <ArrowRight />
          </span>
          <span className={styles.pagerTitle}>{next.title}</span>
        </Link>
      </nav>

      <ServicesGrid heading={false} exclude={service.slug} />
    </>
  );
}
