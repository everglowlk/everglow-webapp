import Link from "next/link";
import { projects, projectsIntro } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectShowcase } from "./ProjectShowcase";
import { ArrowRight } from "@/components/ui/Icons";

export function FeaturedProjects() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading id="work-title" eyebrow="Portfolio" title="Featured" accent="Projects" intro={projectsIntro} />
        <div style={{ display: "grid", gap: "clamp(5rem, 10vw, 8rem)" }}>
          {projects.map((project, i) => (
            <ProjectShowcase key={project.slug} project={project} index={i} />
          ))}
        </div>
        <div style={{ marginTop: "clamp(4rem, 8vw, 6rem)", display: "flex", justifyContent: "center" }} data-reveal suppressHydrationWarning>
          <Link href="/work" className="btn btn--ghost">
            See all work <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
