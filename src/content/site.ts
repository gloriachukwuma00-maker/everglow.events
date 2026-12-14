/**
 * All of the site's words, links and media live here.
 * Edit this file to change copy — no need to touch the components.
 *
 * Photos live in /public/images/work. Service wording comes from Everglow's
 * own "Our Services" Instagram carousel.
 */

export const site = {
  name: "Everglow Events",
  /** Brand split used in text wordmarks: "Everglow" + italic "events" */
  brand: { lead: "Everglow", accent: "events" },
  /** Leave empty until confirmed — it's hidden while empty. */
  founder: "",
  tagline: "Unforgettable moments by Everglow Events.",
  description:
    "Everglow Events is an event planner and decorator in Lagos and Abuja. Consultation, event styling, planning and project management, decoration and coordination, from intimate proposals and birthdays to grand weddings.",
  /** Leave empty until confirmed — it's hidden while empty. */
  email: "",
  phone: "+234 813 358 4561",
  /** WhatsApp number in international format, digits only (used for wa.me links). */
  whatsapp: "2348133584561",
  location: "Lagos & Abuja, Nigeria",
  cities: ["Lagos", "Abuja"],
  country: "NG",
  instagram: "https://www.instagram.com/everglow.events_",
  instagramHandle: "@everglow.events_",
  tiktok: "https://www.tiktok.com/@everglow.events_",
  tiktokHandle: "@everglow.events_",
  x: "https://x.com/everglow_events",
  xHandle: "@everglow_events",
  /** Custom domain, once bought (e.g. "https://www.everglowevents.com"). Empty = use the Vercel URL. */
  domain: "",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/#work" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Event planner & decorator · Lagos & Abuja",
  title: ["Moments that", "glow forever."],
  body: "From proposals and private dinners to grand weddings, we plan, style and decorate every detail so you can be fully present.",
  primary: { label: "Plan your event", href: "/contact#enquire" },
  secondary: { label: "Our services", href: "/services" },
  image: {
    src: "/images/work/rose-arch-couple.jpg",
    alt: "A couple embracing in front of a red rose arch, lit by candles",
  },
};

export const intro = {
  kicker: "Everglow Events",
  statement: "We bring your moodboard to life, with intention.",
  body: "Everglow Events plans, styles and decorates celebrations across Lagos and Abuja. Bring us an idea, a Pinterest board or just a date. We handle the planning, the vendors and the setup, and you get to enjoy the day.",
  link: { label: "About Everglow", href: "/about" },
};

export type Service = {
  id: string;
  title: string;
  /** One line for the home-page cards */
  short: string;
  /** Longer copy for the services page */
  body: string;
  image: string;
  imageAlt: string;
  meta: string;
  details: string[];
};

/** The five core services, in the order Everglow lists them. */
export const services: Service[] = [
  {
    id: "consultation",
    title: "Consultation",
    short: "Talk your idea through with us and leave with a clear plan.",
    body: "Not sure where to start? A consultation is where we listen to your idea, your guest list, your budget and your date, then shape it into a clear plan for the event you want.",
    image: "/images/work/birthday-dinner.jpg",
    imageAlt: "An intimate birthday dinner set-up with black balloons and a neon Happy Birthday sign",
    meta: "Where it starts",
    details: ["Ideas & budget", "Venue guidance", "A clear next step"],
  },
  {
    id: "styling",
    title: "Event Styling",
    short: "Your moodboard turned into one cohesive look.",
    body: "Considered styling that turns your moodboard into a cohesive look, with every element chosen on purpose: colours, florals, textures, signage and lighting all working together.",
    image: "/images/work/valentine-photobooth.jpg",
    imageAlt: "A red sequin photobooth with a neon Together Forever sign and silver balloon columns",
    meta: "Concept & theme",
    details: ["Concept & theme", "Moodboards", "Visual direction"],
  },
  {
    id: "planning",
    title: "Event Planning + Project Management",
    short: "Every detail, vendor and deadline managed for you.",
    body: "From intimate experiences to grand celebrations, we plan every detail: timelines, budgets, vendors and logistics, managed from the first call to the final guest leaving.",
    image: "/images/work/olive-dais.jpg",
    imageAlt: "An olive-green draped stage with armchairs and event lighting",
    meta: "Start to finish",
    details: ["Intimate gatherings", "Milestone celebrations", "Large-scale events"],
  },
  {
    id: "decoration",
    title: "Event Decoration",
    short: "Hands-on setup that transforms your venue.",
    body: "Hands-on decor and setup that bring your vision to life, from the first detail to the final touch. Rooms, gardens, beaches and halls, transformed.",
    image: "/images/work/balloon-suite.jpg",
    imageAlt: "A hotel suite decorated with a ceiling of red balloons, heart balloons and rose petals on the bed",
    meta: "Setup & decor",
    details: ["Table settings", "Floral & backdrops", "Venue transformation"],
  },
  {
    id: "coordination",
    title: "Event Coordination",
    short: "We run the day so you can be in it.",
    body: "On the day, we coordinate the vendors, the timings and the surprises, so everything runs to plan and you can be fully present with your people.",
    image: "/images/work/love-lives-here.jpg",
    imageAlt: "A couple dancing in front of red roses and candles",
    meta: "On the day",
    details: ["Vendor management", "Run of show", "Surprise reveals"],
  },
];

/** Occasions — the "Intimate to grand" and "Wedding planning" slides. */
export const occasions = {
  kicker: "Intimate to grand",
  title: ["Every occasion,", "the same care."],
  body: "We curate intimate experiences and grand wedding celebrations with the same care and intention.",
  groups: [
    {
      title: "Intimate",
      items: ["Proposals", "Private dinners", "Surprise birthdays", "Room & suite decor"],
    },
    {
      title: "Weddings",
      items: ["Proposal setup", "Traditional marriage", "Civil wedding", "Church wedding"],
    },
    {
      title: "Celebrations",
      items: ["Birthdays & milestones", "Valentine's & photobooths", "Corporate & sports days", "Large-scale events"],
    },
  ],
  image: "/images/work/beach-proposal.jpg",
  imageAlt: "A couple kissing in front of a white floral arch at a beachside proposal at night",
};

export const feature = {
  kicker: "Love lives here",
  title: "Every love story deserves a perfect beginning.",
  body: "Proposals are close to our hearts. We plan the surprise, build the setting and keep the secret.",
  image: "/images/work/marry-me-arch.jpg",
  imageAlt: "A gold hoop arch of red roses around a neon Will You Marry Me sign",
};

export type VideoItem = {
  title: string;
  /** Small label under the title, e.g. "Reel" */
  length: string;
  poster: string;
  /** Local file in /public/media, e.g. "/media/proposal.mp4" */
  src?: string;
  /** Or an embed URL — YouTube, Vimeo or an Instagram reel ("https://www.instagram.com/reel/CODE/embed/") */
  embed?: string;
  /** Portrait player, for Instagram reels */
  vertical?: boolean;
};

export const videos: VideoItem[] = [
  {
    title: "POV: you walked into a decorated room",
    length: "Reel",
    poster: "/images/work/balloon-suite.jpg",
    embed: "https://www.instagram.com/reel/DgiB86kO2_k/embed/",
    vertical: true,
  },
  {
    title: "A beautiful beginning",
    length: "Proposal · Reel",
    poster: "/images/work/rose-arch-couple.jpg",
    embed: "https://www.instagram.com/reel/Df7unoIulqq/embed/",
    vertical: true,
  },
  {
    title: "Beachside proposal",
    length: "Proposal · Reel",
    poster: "/images/work/beach-proposal.jpg",
    embed: "https://www.instagram.com/reel/DH1ResTIIFo/embed/",
    vertical: true,
  },
  {
    title: "A surprise birthday",
    length: "Birthday · Reel",
    poster: "/images/work/surprise-birthday.jpg",
    embed: "https://www.instagram.com/reel/DGyANjYNZ7_/embed/",
    vertical: true,
  },
];

/** Recent Instagram posts shown in the "From Instagram" grid. */
export const instagramPosts = [
  { image: "/images/work/balloon-suite.jpg", href: "https://www.instagram.com/reel/DgiB86kO2_k/", alt: "Hotel suite with a balloon ceiling and rose petals" },
  { image: "/images/work/services-1.jpg", href: "https://www.instagram.com/p/DgahUjMiG2k/", alt: "Our Services: bringing your moodboard to life" },
  { image: "/images/work/rose-arch-couple.jpg", href: "https://www.instagram.com/reel/Df7unoIulqq/", alt: "A couple under a red rose arch" },
  { image: "/images/work/olive-dais.jpg", href: "https://www.instagram.com/reel/DeM_8SdoaEd/", alt: "An olive-green draped stage" },
  { image: "/images/work/valentine-photobooth.jpg", href: "https://www.instagram.com/reel/DUxqy0CiIt6/", alt: "Valentine backdrop photobooth" },
  { image: "/images/work/marry-me-arch.jpg", href: "https://www.instagram.com/p/DJuhxd0O8Se/", alt: "Will You Marry Me rose arch" },
];

/**
 * Real reviews only — shown on the home page when this list has entries.
 * Add them from the "Reviews" highlight on Instagram. `detail` is optional.
 */
export const testimonials: { quote: string; name: string; detail?: string }[] = [];

export const pillars = [
  { title: "Intentional", body: "Every element is chosen on purpose, so the whole room tells one story." },
  { title: "Every detail", body: "Vendors, timings, florals and finishing touches, all handled." },
  { title: "Be present", body: "We carry the stress so you can enjoy the moment with your people." },
  { title: "Intimate to grand", body: "A dinner for two or a wedding for hundreds, with the same care." },
];

export const steps = [
  { title: "Consult", body: "Tell us the occasion, the date, the vibe and the budget." },
  { title: "Style", body: "We turn your ideas into a moodboard and a clear concept." },
  { title: "Plan", body: "Vendors, timelines and logistics, managed for you." },
  { title: "Glow", body: "We set up, coordinate the day and you enjoy every minute." },
];

export const cta = {
  title: "Let's start the conversation.",
  body: "We look forward to planning every detail, so you can be present.",
  primary: { label: "Plan your event", href: "/contact#enquire" },
};

export const about = {
  title: ["Unforgettable", "moments."],
  lead: "Everglow Events is an event planning and decoration studio working across Lagos and Abuja. We design celebrations that feel personal, look beautiful and run smoothly.",
  blocks: [
    {
      title: "What we do",
      body: "Consultation, event styling, planning and project management, decoration and on-the-day coordination. Take one service or let us carry the whole event.",
    },
    {
      title: "Who we plan for",
      body: "Partners planning a proposal, families throwing a surprise, couples getting married and brands hosting a crowd. From intimate experiences to grand celebrations.",
    },
    {
      title: "How it should feel",
      body: "Like walking into your moodboard. Calm, because every detail has been handled, and present, because you're not the one running it.",
    },
  ],
  closing: "From the first yes to the last dance, we guide every stage of your celebration.",
  cta: { label: "Plan with us", href: "/contact#enquire" },
  portrait: "/images/work/marry-me-arch.jpg",
  portraitAlt: "A gold hoop arch of red roses around a neon Will You Marry Me sign",
  wide: "/images/work/olive-dais.jpg",
  wideAlt: "An olive-green draped stage with armchairs",
  stats: [
    { value: "5", label: "Services, start to finish" },
    { value: "2", label: "Cities: Lagos & Abuja" },
    { value: "∞", label: "Moments worth remembering" },
  ],
};

export const footer = {
  groups: [
    {
      title: "Services",
      links: [
        { label: "Consultation", href: "/services#consultation" },
        { label: "Event styling", href: "/services#styling" },
        { label: "Planning", href: "/services#planning" },
        { label: "Decoration", href: "/services#decoration" },
        { label: "Coordination", href: "/services#coordination" },
      ],
    },
    {
      title: "Everglow",
      links: [
        { label: "About", href: "/about" },
        { label: "Our work", href: "/#work" },
        { label: "Contact", href: "/contact" },
        { label: "Plan your event", href: "/contact#enquire" },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
};
