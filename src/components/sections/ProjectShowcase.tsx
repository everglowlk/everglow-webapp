import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/site";
import { Parallax } from "@/components/ui/Parallax";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./ProjectShowcase.module.css";

export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { media } = project;

  if (media.kind === "video") {
    return (
      <div className={`${styles.media} ${styles.mediaVideo}`}>
        <div className={styles.videoFrame}>
          <InViewVideo src={media.src} poster={media.poster} label={media.alt} className={styles.video} />
        </div>
        <span className={styles.badge}>In-house concept</span>
      </div>
    );
  }

  return (
    <div className={`${styles.media} ${media.secondary ? styles.mediaPair : ""}`}>
      <Parallax speed={0.06} className={styles.primary}>
        <Image src={media.src} alt={media.alt} width={700} height={900} sizes="(min-width: 960px) 30vw, 60vw" priority={priority} />
      </Parallax>
      {media.secondary ? (
        <Parallax speed={0.16} className={styles.secondary}>
          <Image src={media.secondary.src} alt={media.secondary.alt} width={700} height={880} sizes="(min-width: 960px) 22vw, 45vw" />
        </Parallax>
      ) : null}
    </div>
  );
}

export function ProjectShowcase({ project, index, detailed = false }: { project: Project; index: number; detailed?: boolean }) {
  return (
    <article id={project.slug} className={`${styles.project} ${index % 2 ? styles.flip : ""}`} aria-labelledby={`${project.slug}-title`}>
      <div className={styles.visual} data-reveal="scale" suppressHydrationWarning>
        <div className={styles.glow} aria-hidden />
        <ProjectMedia project={project} />
      </div>

      <div className={styles.text} data-reveal suppressHydrationWarning>
        <span className={styles.count}>{String(index + 1).padStart(2, "0")} / 03</span>
        <p className="eyebrow">{project.category}</p>
        <h3 id={`${project.slug}-title`} className={`title ${styles.title}`}>
          {project.title}
        </h3>
        {project.line ? <p className={styles.line}>“{project.line}”</p> : null}
        <p className="body">{project.body}</p>
        {detailed ? null : (
          <Link href={`/work#${project.slug}`} className="text-link">
            View project <ArrowRight />
          </Link>
        )}
      </div>
    </article>
  );
}
