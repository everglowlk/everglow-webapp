import { SITE_URL, brand } from "@/content/site";
import { campaign } from "@/content/media";
import { posterUrl, videoUrl } from "@/lib/cloudinary";
import { VideoGallery } from "@/components/media/VideoGallery";
import styles from "./Campaign.module.css";

/** Structured data so search engines can list the campaign films as videos. */
function CampaignJsonLd() {
  const data = campaign.films.map((film) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: film.title,
    description: film.caption,
    thumbnailUrl: posterUrl(film.id, film.poster, 1080),
    contentUrl: videoUrl(film.id, 1080),
    uploadDate: film.published,
    duration: `PT${film.duration}S`,
    publisher: { "@id": `${SITE_URL}/#organization`, name: brand.name },
  }));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Campaign() {
  return (
    <section id="campaign" className={`section ${styles.section}`} aria-labelledby="campaign-title">
      <div className={styles.aura} aria-hidden />
      <div className={`container ${styles.layout}`}>
        <div className={styles.text}>
          <p className="eyebrow" data-reveal suppressHydrationWarning>
            {campaign.eyebrow}
          </p>
          <h2 id="campaign-title" className="title" data-reveal suppressHydrationWarning>
            {campaign.title} <span className="accent">{campaign.accent}</span>
          </h2>
          <p className="lead" data-reveal suppressHydrationWarning>
            {campaign.intro}
          </p>
          <p className={styles.hint} data-reveal suppressHydrationWarning>
            <span className={styles.dot} aria-hidden />
            {campaign.hint}
          </p>
        </div>

        <VideoGallery films={campaign.films} layout="campaign" label="EverGlow campaign films" />
      </div>
      <CampaignJsonLd />
    </section>
  );
}
