"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import type { Film } from "@/content/media";
import { posterUrl, previewUrl, videoUrl } from "@/lib/cloudinary";
import { ArrowLeft, ArrowRight, CloseIcon, PlayIcon } from "@/components/ui/Icons";
import styles from "./VideoGallery.module.css";

function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** Card with a silent looping excerpt that only plays while on screen. */
function FilmCard({
  film,
  paused,
  showMeta,
  onOpen,
}: {
  film: Film;
  paused: boolean;
  /** Overlay kicker + title on the card (off for films with burned-in captions). */
  showMeta: boolean;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && !paused) video.play().catch(() => {});
    else video.pause();
  }, [inView, paused]);

  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      aria-label={`Play “${film.title}” with sound (${formatDuration(film.duration)})`}
      aria-haspopup="dialog"
      data-plain={showMeta ? undefined : ""}
    >
      <video
        ref={videoRef}
        className={styles.preview}
        src={previewUrl(film.id, film.preview)}
        poster={posterUrl(film.id, film.poster, 540)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
      />
      <span className={styles.shade} aria-hidden />
      <span className={styles.duration} aria-hidden>
        {formatDuration(film.duration)}
      </span>
      <span className={styles.play} aria-hidden>
        <PlayIcon />
      </span>
      {showMeta ? (
        <span className={styles.meta} aria-hidden>
          <span className={styles.kicker}>{film.kicker}</span>
          <span className={styles.title}>{film.title}</span>
        </span>
      ) : null}
    </button>
  );
}

type Props = {
  films: Film[];
  layout?: "grid" | "campaign";
  /** Accessible name for the player when no film is loaded. */
  label: string;
  className?: string;
};

/**
 * Vertical films as preview cards, plus one shared full-screen player (native <dialog>:
 * focus trap, Escape to close, focus returns to the card). Playback with sound starts inside
 * the click itself, so mobile Safari allows it.
 */
export function VideoGallery({ films, layout = "grid", label, className }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const lenis = useLenis();

  const load = useCallback(
    (index: number) => {
      const player = playerRef.current;
      if (!player) return;
      const film = films[index];
      player.poster = posterUrl(film.id, film.poster);
      player.src = videoUrl(film.id);
      player.play().catch(() => {});
      setCurrent(index);
    },
    [films],
  );

  const open = (index: number) => {
    dialogRef.current?.showModal();
    load(index);
    lenis?.stop();
  };

  const step = (delta: number) => {
    if (current === null) return;
    load((current + delta + films.length) % films.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      const player = playerRef.current;
      if (player) {
        player.pause();
        player.removeAttribute("src");
        player.load();
      }
      setCurrent(null);
      lenis?.start();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [lenis]);

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    if (target === event.currentTarget || target.dataset.dismiss !== undefined) dialogRef.current?.close();
  };

  const onDialogKey = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (films.length < 2 || (event.target as HTMLElement).tagName === "VIDEO") return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const film = current === null ? null : films[current];
  // The campaign films carry burned-in subtitles near the bottom: keep our text off the picture.
  const captionsBelow = layout === "campaign";

  return (
    <>
      <ul className={[styles.list, layout === "campaign" ? styles.campaign : styles.grid, className].filter(Boolean).join(" ")}>
        {films.map((item, i) => (
          <li
            key={item.id}
            className={styles.item}
            data-reveal="scale"
            suppressHydrationWarning
            style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
          >
            <FilmCard film={item} paused={current !== null} showMeta={!captionsBelow} onOpen={() => open(i)} />
            {captionsBelow ? (
              <div className={styles.below}>
                <span className={styles.kicker}>{item.kicker}</span>
                <span className={styles.title}>{item.title}</span>
                {item.caption ? <p className={styles.caption}>{item.caption}</p> : null}
              </div>
            ) : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={film ? `${film.kicker}: ${film.title}` : label}
        onClick={onDialogClick}
        onKeyDown={onDialogKey}
      >
        <div className={styles.stage} data-dismiss>
          <figure className={styles.player}>
            <video
              ref={playerRef}
              className={styles.playerVideo}
              controls
              playsInline
              preload="none"
              aria-label={film?.title ?? label}
            />
            <figcaption className={styles.playerCaption}>
              <span className={styles.kicker}>{film?.kicker}</span>
              <span className={styles.playerTitle}>{film?.title}</span>
            </figcaption>
          </figure>

          {films.length > 1 ? (
            <div className={styles.stepper}>
              <button type="button" className={styles.round} onClick={() => step(-1)} aria-label="Previous film">
                <ArrowLeft />
              </button>
              <span className={styles.count} aria-live="polite">
                {current === null ? "" : `${current + 1} / ${films.length}`}
              </span>
              <button type="button" className={styles.round} onClick={() => step(1)} aria-label="Next film">
                <ArrowRight />
              </button>
            </div>
          ) : null}
        </div>

        <button type="button" className={`${styles.round} ${styles.close}`} onClick={() => dialogRef.current?.close()} aria-label="Close video" autoFocus>
          <CloseIcon />
        </button>
      </dialog>
    </>
  );
}
