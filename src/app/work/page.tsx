import type { Metadata } from "next";
import Image from "next/image";
import { projects, projectsIntro, seo } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoGallery } from "@/components/media/VideoGallery";
import { CldImage } from "@/components/media/CldImage";
import { featuredPhoto, reels, reelsSection } from "@/content/media";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: seo.work.title,
  description: seo.work.description,
  alternates: { canonical: "/work" },
  openGraph: { title: seo.work.title, description: seo.work.description, url: "/work" },
};

const gallery = [
  { src: "/work/nexus-poster.jpg", alt: "NEXUS 26’ — Where Vision Meets Execution poster", w: 349, h: 916, tall: true },
  { src: "/work/turning-concepts.jpg", alt: "Turning Concepts Into Iconic “Events” — EverGlow brand artwork", w: 348, h: 438 },
  { src: "/work/independence-78.jpg", alt: "78 Years of Independence, Marked with Dignity", w: 348, h: 438 },
  { src: "/work/new-year.jpg", alt: "New beginnings, brighter moments — Happy Sinhala & Tamil New Year", w: 348, h: 439 },
  { src: "/work/nexus-concluded.jpg", alt: "NEXUS 26’ successfully concluded", w: 348, h: 439 },
];

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Our" accent="Work" intro={projectsIntro} />

      <section className="section" aria-label="Featured projects">
        <div className="container" style={{ display: "grid", gap: "clamp(5rem, 10vw, 8rem)" }}>
          {projects.map((project, i) => (
            <ProjectShowcase key={project.slug} project={project} index={i} detailed />
          ))}
        </div>
      </section>

      <section id="reels" className="section" aria-labelledby="reels-title">
        <div className="container">
          <SectionHeading
            id="reels-title"
            eyebrow={reelsSection.eyebrow}
            title={reelsSection.title}
            accent={reelsSection.accent}
            intro={reelsSection.intro}
          />

          <figure className={styles.banner} data-reveal="scale" suppressHydrationWarning>
            <CldImage
              src={featuredPhoto.id}
              alt={featuredPhoto.alt}
              width={featuredPhoto.width}
              height={featuredPhoto.height}
              sizes="(min-width: 1400px) 1320px, calc(100vw - 2.5rem)"
            />
            <figcaption className={styles.bannerCaption}>
              <span className="eyebrow">{featuredPhoto.kicker}</span>
              <span>{featuredPhoto.caption}</span>
            </figcaption>
          </figure>

          <VideoGallery films={reels} label="EverGlow event reels" />
        </div>
      </section>

      <section className="section" aria-labelledby="in-action-title">
        <div className="container">
          <div className="section-head" data-reveal suppressHydrationWarning>
            <p className="eyebrow">Social Media</p>
            <h2 id="in-action-title" className="title">
              In <span className="accent">Action</span>
            </h2>
            <p className="lead" style={{ maxWidth: "40rem" }}>
              A selection of EverGlow social media content showcasing the brand’s visual language, tone, and creative direction across digital platforms.
            </p>
          </div>
          <ul className={styles.gallery}>
            {gallery.map((item, i) => (
              <li
                key={item.src}
                className={`${styles.tile} ${item.tall ? styles.tall : ""}`}
                data-reveal="scale" suppressHydrationWarning
                style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
              >
                <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes="(min-width: 960px) 30vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBlock variant="home" />
    </>
  );
}
