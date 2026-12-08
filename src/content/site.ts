/**
 * EverGlow website copy — sourced from "EverGlow Website Copywriting & Content Deck".
 * Keep wording in sync with the deck; components only read from here.
 */

export const SITE_URL = "https://www.everglow.lk";

export const brand = {
  name: "EverGlow",
  tagline: "Turning Concepts Into Iconic Events",
  footerTagline: "EverGlow — Turning Concepts Into Iconic Events.",
  location: "Colombo, Sri Lanka",
} as const;

/* ------------------------------------------------------------------ */
/* 01 · Hero                                                           */
/* ------------------------------------------------------------------ */

export const hero = {
  headline: "The Experience Begins Before The Event.",
  supporting:
    "We’re EverGlow — a Colombo-based creative event management and production house engineering iconic experiences for brands, weddings, concerts, and everything in between.",
  primaryCta: { label: "Let’s Build Something Iconic", href: "/contact" },
  secondaryCta: { label: "See Our Work", href: "/work" },
} as const;

/* ------------------------------------------------------------------ */
/* 02 · About                                                          */
/* ------------------------------------------------------------------ */

export const about = {
  story: [
    "Every great event begins the same way: as a feeling someone hasn’t found the words for yet. A brand that wants to be remembered. A couple that wants their day to feel like nowhere else. A company that wants its biggest night of the year to actually feel big. EverGlow exists to take that feeling and build a world around it.",
    "We are a creative event management and production house based in Colombo, working across concerts, weddings, corporate events, brand activations, dinner dances, sporting tournaments, and the kind of original, signature experiences most agencies never attempt. Strategy, design, production, and execution sit under one roof — which means nothing gets lost between the idea and the night it comes alive.",
    "Our name carries the philosophy. Ever — enduring, always present, built to last. Glow — the warmth, the light, the unmistakable feeling of standing at the centre of something extraordinary. Put together, that’s the only standard we work to: events that don’t fade the moment the lights come up.",
    "We’re a Sri Lankan company with an international outlook — built to deliver world-class production values without losing the cultural fluency that makes an event feel like it actually belongs to the people in the room.",
  ],
  name: {
    ever: "Enduring, always present, built to last.",
    glow: "The warmth, the light, the unmistakable feeling of standing at the centre of something extraordinary.",
    standard:
      "Put together, that’s the only standard we work to: events that don’t fade the moment the lights come up.",
  },
  mission:
    "To turn ambitious ideas into precisely produced, unforgettable experiences — engineering every detail, from the first concept sketch to the final note of the night, so our clients never have to choose between vision and execution.",
  vision:
    "To be the creative and production partner that brands, institutions, and individuals across Sri Lanka and beyond turn to first — not for events, but for the moments people are still talking about years later.",
} as const;

/* ------------------------------------------------------------------ */
/* 03 · Why EverGlow                                                   */
/* ------------------------------------------------------------------ */

export const why = {
  intro: "What makes an EverGlow event different isn’t one thing. It’s six.",
  items: [
    {
      title: "Bold Vision",
      body: "We lean into ambition. If it hasn’t been done before in this market, that’s exactly why we’re the ones who’ll do it.",
    },
    {
      title: "Luminous Craft",
      body: "We obsess over every detail, from the first concept sketch to curtain call. Quality isn’t a finishing touch here — it’s non-negotiable.",
    },
    {
      title: "Iconic by Design",
      body: "We don’t build generic events. We build cultural moments — the kind that define a season, a career, or a brand.",
    },
    {
      title: "Enduring Impact",
      body: "The glow of a great event doesn’t end when the lights come down. We build for the morning after — for what people are still talking about months later.",
    },
    {
      title: "One Team, Start to Finish",
      body: "Concept, design, AV, talent, logistics, and live execution all sit under one roof. No handoffs, no gaps, no diluted accountability.",
    },
    {
      title: "Local Insight, Global Standard",
      body: "We produce with Sri Lankan cultural fluency and international production discipline — so every event feels world-class and unmistakably relevant to the people in the room.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* 04 · Services                                                       */
/* ------------------------------------------------------------------ */

export type CtaKey = "home" | "weddings" | "corporate" | "universal";

export type Service = {
  slug: string;
  title: string;
  /** Short label used in navigation, marquee and the enquiry dropdown. */
  short: string;
  body: string;
  cta: CtaKey;
  enquiry: string;
  meta: { title: string; description: string };
};

export const servicesIntro =
  "Eight disciplines, one creative team — every EverGlow service is built to work in concert, so nothing about your event feels assembled from separate parts.";

export const services: Service[] = [
  {
    slug: "corporate-events",
    title: "Corporate Events",
    short: "Corporate Events",
    body: "From shareholder meets to leadership summits, product reveals to milestone celebrations — we design corporate events that work as hard as the business behind them. Strategy-led, brand-true, and built to leave a lasting impression on every stakeholder in the room.",
    cta: "corporate",
    enquiry: "Corporate Events",
    meta: {
      title: "Corporate Event Management | EverGlow, Sri Lanka",
      description:
        "From leadership summits to product launches, EverGlow produces corporate events that reflect your brand and deliver impact in every detail.",
    },
  },
  {
    slug: "brand-activations",
    title: "Brand Activations",
    short: "Brand Activations",
    body: "We turn brand strategy into something people can walk into. Pop-ups, experiential campaigns, retail takeovers, and immersive launches — designed to make a brand felt, not just seen.",
    cta: "corporate",
    enquiry: "Brand Activations",
    meta: {
      title: "Brand Activations & Experiential Marketing | EverGlow",
      description:
        "EverGlow designs immersive brand activations and experiential campaigns that turn strategy into experiences people can walk into.",
    },
  },
  {
    slug: "musical-concerts",
    title: "Musical Concerts",
    short: "Concerts",
    body: "Full-scale concert production, from stage and sound design to artist logistics and crowd experience. We build the show around the music — and the moment around the crowd.",
    cta: "universal",
    enquiry: "Musical Concerts",
    meta: {
      title: "Concert & Live Event Production | EverGlow, Sri Lanka",
      description:
        "EverGlow delivers full-scale concert and live entertainment production — stage, sound, lighting, and artist logistics — built for unforgettable nights.",
    },
  },
  {
    slug: "weddings",
    title: "Weddings",
    short: "Weddings",
    body: "Your wedding is the one event you don’t get to rehearse. We plan, design, and run every detail — from the first vision board to the last dance — so the only thing you have to do on the day is be present in it.",
    cta: "weddings",
    enquiry: "Weddings",
    meta: {
      title: "Luxury Wedding Planning & Production | EverGlow",
      description:
        "EverGlow designs and produces luxury weddings across Sri Lanka — from concept and styling to flawless on-the-day execution. Your vision, engineered perfectly.",
    },
  },
  {
    slug: "dinner-dances",
    title: "Dinner Dances",
    short: "Dinner Dances",
    body: "The one night a year a company, school, or organisation gets to celebrate itself properly. We produce dinner dances and gala nights that feel like an occasion — not an obligation on the corporate calendar.",
    cta: "corporate",
    enquiry: "Dinner Dances",
    // Not in the deck's SEO section — written to match its pattern.
    meta: {
      title: "Dinner Dances & Gala Nights | EverGlow, Sri Lanka",
      description:
        "EverGlow produces dinner dances and gala nights for companies, schools, and organisations across Sri Lanka — nights that feel like an occasion.",
    },
  },
  {
    slug: "sports-leagues-tournaments",
    title: "Sports Leagues & Tournaments",
    short: "Sports & Tournaments",
    body: "From corporate sports days to multi-team tournaments, we manage the logistics, the production, and the energy — so the only thing anyone’s talking about afterward is the game.",
    cta: "corporate",
    enquiry: "Sports Leagues & Tournaments",
    // Not in the deck's SEO section — written to match its pattern.
    meta: {
      title: "Sports Leagues & Tournament Management | EverGlow",
      description:
        "From corporate sports days to multi-team tournaments, EverGlow manages the logistics, production, and energy of sporting events in Sri Lanka.",
    },
  },
  {
    slug: "audio-visual-production",
    title: "Audio & Visual Production",
    short: "AV Production",
    body: "Sound, lighting, staging, LED, and live streaming — the technical backbone behind every EverGlow production. We engineer the experience people feel before they consciously notice why.",
    cta: "universal",
    enquiry: "Audio & Visual Production",
    // Not in the deck's SEO section — written to match its pattern.
    meta: {
      title: "Audio & Visual Event Production | EverGlow, Sri Lanka",
      description:
        "Sound, lighting, staging, LED, and live streaming — EverGlow engineers the technical backbone behind iconic events across Sri Lanka.",
    },
  },
  {
    slug: "signature-experiences",
    title: "Signature Experiences & Lifestyle Events",
    short: "Signature Experiences",
    body: "Beyond client briefs, we build our own original event concepts — recurring, ticketed, and designed entirely in-house. The Cozy Canvas, our paint-and-sip social experience, is where that creative instinct lives loudest.",
    cta: "universal",
    enquiry: "Signature Experiences",
    // Not in the deck's SEO section — written to match its pattern.
    meta: {
      title: "Signature Experiences & Lifestyle Events | EverGlow",
      description:
        "Original, ticketed event concepts designed entirely in-house by EverGlow — including The Cozy Canvas, our paint-and-sip social experience.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/* ------------------------------------------------------------------ */
/* 05 · Process                                                        */
/* ------------------------------------------------------------------ */

export const process = {
  intro:
    "Every EverGlow production moves through the same five stages — built to take an idea from a feeling to a fully engineered experience.",
  steps: [
    {
      title: "Discovery",
      body: "Before a single idea gets sketched, we listen — to the brief, the brand, the budget, and the ambition behind all three. This is where we find the feeling we’re building toward.",
    },
    {
      title: "Planning",
      body: "Concept, creative direction, logistics, vendors, and timeline come together into a single, accountable plan — built around the result we agreed to deliver, not a generic template.",
    },
    {
      title: "Production",
      body: "This is where the world gets built: staging, AV, design elements, talent, permits, and every supplier coordinated to arrive on time, on brief, and on budget.",
    },
    {
      title: "Execution",
      body: "On the day, we run the room. Every cue, every transition, every unexpected variable is handled in real time — so our clients experience their own event as a guest, not a crisis manager.",
    },
    {
      title: "Experience",
      body: "The lights come down, but the work isn’t done. We close every project with a debrief and a record of what was built — because the experience should outlast the night it happened.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* 06 · Featured projects                                              */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  category: string;
  title: string;
  body: string;
  line?: string;
  services: string[];
  media:
    | { kind: "image"; src: string; alt: string; secondary?: { src: string; alt: string } }
    | { kind: "video"; src: string; poster: string; alt: string };
};

export const projectsIntro =
  "A small selection of concepts EverGlow has turned into iconic, real-world experiences.";

export const projects: Project[] = [
  {
    slug: "nexus-26",
    category: "Corporate & Institutional Series",
    title: "NEXUS 26’",
    body: "An original talk-and-panel series produced as the official event partner for NIBM City University, NEXUS 26’ brought together voices from business and culture for a live conversation on vision, execution, and ambition. EverGlow led the partnership end-to-end — concept, branding, staging, and on-the-day production — under the line that defined it: “Where Vision Meets Execution.”",
    line: "Where Vision Meets Execution.",
    services: ["corporate-events", "audio-visual-production"],
    media: {
      kind: "image",
      src: "/work/nexus-poster.jpg",
      alt: "NEXUS 26’ event poster — Where Vision Meets Execution",
      secondary: {
        src: "/work/nexus-concluded.jpg",
        alt: "NEXUS 26’ successfully concluded — speakers on stage",
      },
    },
  },
  {
    slug: "the-cozy-canvas",
    category: "Signature Lifestyle Experience",
    title: "The Cozy Canvas",
    body: "Paint. Sip. Unwind. The Cozy Canvas is EverGlow’s own original concept — a recurring, ticketed social experience that turns a simple evening into a guided creative escape. Built, branded, and produced entirely in-house, it now runs as a limited-seat series — proof that EverGlow doesn’t just produce events for other brands. We build our own.",
    line: "Paint. Sip. Unwind.",
    services: ["signature-experiences"],
    media: {
      kind: "video",
      src: "/video/cozy-canvas.mp4",
      poster: "/work/cozy-canvas.jpg",
      alt: "The Cozy Canvas — seasonal campaign reel",
    },
  },
  {
    slug: "national-moments",
    category: "Creative & Cultural Campaigns",
    title: "National Moments, EverGlow Craft",
    body: "From a tribute marking 78 years of independence to festive greetings for the Sinhala & Tamil New Year, EverGlow’s cultural campaigns extend the brand’s creative direction into digital storytelling — proof that the same precision we bring to a live stage shows up in a single, well-crafted frame.",
    services: ["brand-activations"],
    media: {
      kind: "image",
      src: "/work/independence-78.jpg",
      alt: "78 Years of Independence, Marked with Dignity — EverGlow tribute",
      secondary: {
        src: "/work/new-year.jpg",
        alt: "Happy Sinhala & Tamil New Year greeting from EverGlow",
      },
    },
  },
];

/* ------------------------------------------------------------------ */
/* 07 · Testimonials                                                   */
/* ------------------------------------------------------------------ */

/**
 * SAMPLE testimonials, per the copy deck: written for layout and design purposes.
 * Replace with verified client quotes before launch (see README).
 */
export const testimonialsIntro =
  "What it feels like to work with EverGlow — in the words of the people we’ve built it for.";

export const testimonials = [
  {
    quote:
      "We came to EverGlow with a concept and a deadline. They came back with a fully engineered experience — and somehow made the deadline feel like the easy part.",
    name: "Areesha Fernando",
    role: "Marketing Lead, a Colombo-based consumer brand",
  },
  {
    quote:
      "Our annual dinner dance had become routine. EverGlow rebuilt it from the ground up, and for the first time in years, people were still talking about it a month later.",
    name: "Dilshan Perera",
    role: "HR Director, a corporate services firm",
  },
  {
    quote:
      "I didn’t want a wedding planner. I wanted someone who understood exactly what we were trying to say without us having to explain it twice. That’s exactly what we got.",
    name: "Nethmi Wickramasinghe",
    role: "Bride",
  },
  {
    quote:
      "EverGlow doesn’t wait to be told what’s possible. They showed up with ideas we hadn’t considered and the production discipline to actually pull them off.",
    name: "Yasith Karunaratne",
    role: "Founder, an early-stage Sri Lankan startup",
  },
  {
    quote:
      "Concert production is unforgiving — one missed cue and the whole night feels it. EverGlow ran ours without a single one.",
    name: "Ruwanthi Jayasuriya",
    role: "Event Promoter",
  },
] as const;

/* ------------------------------------------------------------------ */
/* 08 · Calls to action                                                */
/* ------------------------------------------------------------------ */

export const ctas: Record<
  CtaKey,
  { headline: string; subtext?: string; button: string; href: string }
> = {
  home: {
    headline: "Your Next Event Doesn’t Have to Be Ordinary.",
    subtext: "Tell us what you’re building. We’ll tell you how iconic it can be.",
    button: "Start the Conversation",
    href: "/contact",
  },
  weddings: {
    headline: "Your Day. Engineered to Feel Effortless.",
    subtext:
      "Let’s design a wedding that feels entirely yours — and run it so flawlessly you never have to think about the details.",
    button: "Plan My Wedding",
    href: "/contact?type=weddings",
  },
  corporate: {
    headline: "Make Your Next Corporate Moment Impossible to Ignore.",
    subtext:
      "From boardroom briefs to brand activations, we build corporate experiences with the precision your business runs on.",
    button: "Talk to Our Team",
    href: "/contact?type=corporate-events",
  },
  universal: {
    headline: "Let’s Turn Your Concept Into an Iconic Event.",
    button: "Get in Touch",
    href: "/contact",
  },
};

/* ------------------------------------------------------------------ */
/* 09 · Contact                                                        */
/* ------------------------------------------------------------------ */

export const contact = {
  headline: "Let’s Build Your Next Iconic Event.",
  subtext:
    "Tell us about your vision, your date, and your ambition — the rest is what we do best.",
  categories: [
    "Corporate Events",
    "Brand Activations",
    "Weddings",
    "Musical Concerts",
    "Dinner Dances",
    "Sports Leagues & Tournaments",
    "Audio & Visual Production",
    "Signature Experiences",
    "General Enquiry",
  ],
  labels: {
    name: "Full Name",
    company: "Company / Organisation (optional)",
    email: "Email Address",
    phone: "Phone Number",
    type: "Event Type",
    date: "Preferred Event Date",
    vision: "Tell Us About Your Vision",
  },
  submit: "Send Enquiry",
  email: "events@everglow.com",
  phone: "+94 72 971 0162",
  address: "35,18A Sri Vivekarama Mawatha, Wellampitiya 10600",
  website: "www.everglow.lk",
  responseNote: "We respond to every enquiry within 24 hours.",
} as const;

/* ------------------------------------------------------------------ */
/* 10 · Footer                                                         */
/* ------------------------------------------------------------------ */

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export const footer = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/contact" },
  ],
  connect: {
    instagram: { label: "@everglow.lk", href: "https://www.instagram.com/everglow.lk" },
    email: "event.everglow@gmail.com",
    phone: "+94 76 408 7752",
    whatsapp: "https://wa.me/94764087752",
  },
  newsletter: {
    heading: "Stay in the Glow.",
    subtext: "Occasional updates on our latest productions — never spam.",
    button: "Subscribe",
  },
  copyright: "© 2026 EverGlow. All rights reserved.",
  madeIn: "Designed and produced in Colombo, Sri Lanka.",
} as const;

/* ------------------------------------------------------------------ */
/* 11 · SEO                                                            */
/* ------------------------------------------------------------------ */

export const seo = {
  home: {
    title: "EverGlow | Creative Event Management & Production, Sri Lanka",
    description:
      "EverGlow is a Colombo-based event management and production house turning ideas into iconic experiences — concerts, weddings, corporate events & brand activations.",
  },
  about: {
    title: "About EverGlow | Creative Event Production House, Colombo",
    description:
      "Discover the story, mission, and vision behind EverGlow — Sri Lanka’s creative event management and production house engineering iconic experiences.",
  },
  services: {
    title: "Event Management Services | EverGlow, Sri Lanka",
    description:
      "Explore EverGlow’s full range of event services — corporate events, weddings, concerts, brand activations, dinner dances, sports tournaments & AV production.",
  },
  work: {
    title: "Our Work | Featured Events by EverGlow",
    description:
      "See how EverGlow has turned concepts into iconic events — from NEXUS 26’ to The Cozy Canvas and national brand campaigns.",
  },
  contact: {
    title: "Contact EverGlow | Start Your Next Event",
    description:
      "Ready to build something iconic? Contact EverGlow, Sri Lanka’s creative event management and production house, to start your next project.",
  },
} as const;
