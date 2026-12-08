/**
 * Video and photo content served from Cloudinary (folder "webapp" and "webapp/Campaign").
 * `id` is the Cloudinary public ID. To add a new upload, copy an entry and change the ID,
 * text, poster frame (seconds) and preview excerpt ([start, length] in seconds).
 *
 * NOTE: the headings, titles and captions here were written for the site from what the
 * footage shows; they are not from the copy deck. Review them before launch (see README).
 */

export type Film = {
  id: string;
  kicker: string;
  title: string;
  caption?: string;
  /** Length in seconds. */
  duration: number;
  /** Frame (seconds) used as the still before playback. */
  poster: number;
  /** Silent looping excerpt shown on the card: [start, length] in seconds. */
  preview: readonly [number, number];
  /** ISO date the film was published, for search engines. */
  published: string;
};

export const campaign = {
  eyebrow: "The Campaign",
  title: "Before the",
  accent: "Doors Open.",
  intro:
    "Two short films about the work no guest ever sees — the early venue walks, the last-minute decisions, and why we create experiences, not just events.",
  hint: "Tap a film to watch it with sound.",
  films: [
    {
      id: "Everglow_Video_2",
      kicker: "Film 01",
      title: "20 Minutes Before the Doors Open",
      caption: "The 6:00am venue walk. The cables. The flowers arriving. The decisions no guest ever sees.",
      duration: 36,
      poster: 0,
      preview: [0, 10],
      published: "2026-12-08",
    },
    {
      id: "Everglow_Video_4",
      kicker: "Film 02",
      title: "We Don’t Organize Events",
      caption: "Production, sound, light and story — every layer built into an experience people remember.",
      duration: 37,
      poster: 9,
      preview: [6, 10],
      published: "2026-12-08",
    },
  ] satisfies Film[],
};

export const reelsSection = {
  eyebrow: "Reels",
  title: "Moments in",
  accent: "Motion",
  intro:
    "Short reels from recent EverGlow productions — our own Cozy Canvas nights, community meetups and private celebrations.",
};

export const reels: Film[] = [
  {
    id: "74403235-2cee-40f8-a867-1f2ba9bc62ae",
    kicker: "The Cozy Canvas",
    title: "An Evening at Coffee Station",
    duration: 36,
    poster: 14,
    preview: [12, 10],
    published: "2026-12-08",
  },
  {
    id: "9aa6e82c-76ac-4eaf-bbfd-c867598a2a43",
    kicker: "The Cozy Canvas",
    title: "Halloween Edition",
    duration: 40,
    poster: 0,
    preview: [0, 10],
    published: "2026-12-08",
  },
  {
    id: "WhatsApp_Video_2026-12-08_at_16.36.12",
    kicker: "Community Meetup",
    title: "Brand New Day",
    duration: 31,
    poster: 15,
    preview: [14, 10],
    published: "2026-12-08",
  },
  {
    id: "WhatsApp_Video_2026-12-08_at_16.33.08",
    kicker: "Private Celebration",
    title: "A Rooftop Birthday",
    duration: 66,
    poster: 16,
    preview: [10, 10],
    published: "2026-12-08",
  },
];

export const featuredPhoto = {
  id: "Bd-2",
  width: 2048,
  height: 670,
  alt: "Attendees of Brand New Day, a Kubernetes Sri Lanka and Grafana Friends Colombo meetup, gathered for a group photo",
  kicker: "Community Meetup",
  caption: "Brand New Day — Kubernetes Sri Lanka × Grafana Friends Colombo",
};
