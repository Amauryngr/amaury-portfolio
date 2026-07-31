/**
 * Single source of truth for every string rendered on the page.
 * English copy, impact-first, concrete verbs. No em-dashes (Taste Skill rule).
 * Career facts sourced from Amaury's CV and LinkedIn profile. Do not invent.
 *
 * The site is one continuous story: each chapter below is a scene the
 * visitor scrolls through while the Entity (WebGL particle organism)
 * morphs behind it.
 */

export const profile = {
  name: "Amaury Nogueira",
  firstName: "Amaury",
  lastName: "Nogueira",
  role: "EDHEC BBA · Marketing, Strategy & AI",
  location: "Lille · Paris · International",
  email: "amaury.nogueira@edhec.com",
  phone: "+33 7 81 43 52 86",
  phoneHref: "+33781435286",
  linkedin: "https://www.linkedin.com/in/amaury-nogueira",
  linkedinLabel: "linkedin.com/in/amaury-nogueira",
  cv: "/cv-amaury-nogueira.pdf",
  availability: "Open to a 6-month final internship from January 2027",
} as const;

/* ------------------------------------------------------------------ */
/* Scene 1 · Hero                                                      */
/* ------------------------------------------------------------------ */

export const hero = {
  headline: ["Amaury", "Nogueira"],
  sub: "I turn ideas into real projects.",
} as const;

/* ------------------------------------------------------------------ */
/* Scene 2 · Manifesto (pinned, scrubbed line by line)                 */
/* ------------------------------------------------------------------ */

export const manifesto = {
  lines: [
    "Everyone has ideas.",
    "Very few people ship them.",
  ],
  punch: "I ship.",
  coda: "Four proofs follow. All of them real.",
} as const;

/* ------------------------------------------------------------------ */
/* Scenes 3 to 6 · The four proofs                                     */
/* ------------------------------------------------------------------ */

export type Proof = {
  id: string;
  chapter: string;
  org: string;
  role: string;
  period: string;
  headline: string;
  story: string[];
  stats: { value: string; label: string }[];
  skills: string[];
};

export const proofs: readonly Proof[] = [
  {
    id: "build",
    chapter: "Build",
    org: "VitalityX",
    role: "Co-founder & Communication Lead",
    period: "Lille · 2023 to 2024",
    headline: "At 18, I co-founded a social venture from nothing.",
    story: [
      "VitalityX started as an idea between students: fight the critical isolation of elderly people through intergenerational events.",
      "I defined the concept and strategy, built the digital communication from zero, ran press and social media, and coordinated the teams and logistics of a large-scale solidarity event. The initiative was featured in La Voix du Nord.",
    ],
    stats: [
      { value: "100+", label: "volunteers mobilized" },
      { value: "80+", label: "isolated seniors reached" },
      { value: "11", label: "months from idea to impact" },
    ],
    skills: ["Project management", "Strategic communication", "Event operations", "Team leadership"],
  },
  {
    id: "train",
    chapter: "Train",
    org: "BBAIIFEV1",
    role: "AI model, built and fine-tuned",
    period: "Personal project",
    headline: "A business student who fine-tunes language models.",
    story: [
      "I did not stop at using AI. I built BBAIIFEV1, a large language model fine-tuned for educational applications, and optimized it until it ranked in the Top 100 of the Open LLM Leaderboard.",
      "That is the profile I bring: business strategy on one side, hands-on machine intelligence on the other.",
    ],
    stats: [
      { value: "Top 100", label: "Open LLM Leaderboard" },
      { value: "1", label: "model fine-tuned end to end" },
    ],
    skills: ["LLM fine-tuning", "Model evaluation", "Applied AI", "Data-driven thinking"],
  },
  {
    id: "scale",
    chapter: "Scale",
    org: "ORSYS",
    role: "Two roles, two summers",
    period: "Lille & Puteaux · 2024 and 2025",
    headline: "From cold calls to strategy for four European markets.",
    story: [
      "ORSYS, a leading European training provider, hired me twice. Summer one: junior business engineer, in the field. Summer two: international marketing, at headquarters, advising subsidiaries.",
    ],
    stats: [],
    skills: [],
  },
  {
    id: "explore",
    chapter: "Explore",
    org: "Kyungpook National University",
    role: "Exchange semester",
    period: "Daegu, South Korea · 2025 to 2026",
    headline: "I moved 9,000 km to learn how the world thinks.",
    story: [
      "One semester at Kyungpook National University in Daegu: international finance, marketing and Korean culture, a football club, and the SLANG association helping foreign students integrate.",
      "Living and studying in Asia rewired how I read markets, cultures and people.",
    ],
    stats: [
      { value: "9,000", label: "km from home" },
      { value: "5", label: "languages spoken" },
    ],
    skills: [],
  },
] as const;

/* The two ORSYS acts, rendered as a sticky stack inside scene 5 */
export const orsysActs = [
  {
    year: "2024",
    title: "Junior Business Engineer",
    place: "Lille",
    summary: "In the field, learning how revenue is actually made.",
    points: [
      "Portfolio of 150+ B2B clients",
      "70+ companies prospected per week",
      "Commercial negotiations, over 40% conversion",
      "KPI tracking and CRM optimization",
    ],
    stats: [
      { value: "150+", label: "B2B clients" },
      { value: "40%+", label: "conversion rate" },
    ],
  },
  {
    year: "2025",
    title: "International Marketing Intern",
    place: "Puteaux · HQ",
    summary: "One year later, back by invitation, this time on strategy.",
    points: [
      "Market and competitor audits across Spain, Switzerland and Belux",
      "Competitive intelligence on 20+ training providers",
      "Benchmark reports used by high-growth subsidiaries",
      "Lead generation on the AI training market",
    ],
    stats: [
      { value: "4", label: "European markets, ~5M€ scope" },
      { value: "20+", label: "competitors analyzed" },
    ],
  },
] as const;

export const languages = [
  { label: "French", level: "Native" },
  { label: "English", level: "C1" },
  { label: "Spanish", level: "B2" },
  { label: "Portuguese", level: "A2" },
  { label: "Korean", level: "A2" },
] as const;

/* ------------------------------------------------------------------ */
/* Scene 7 · Foundation (education + certifications)                   */
/* ------------------------------------------------------------------ */

export const foundation = {
  heading: "The foundation under the proofs",
  schools: [
    {
      name: "EDHEC Business School",
      detail: "International BBA · Data Analytics & Digital Strategy · 2023 to 2027",
    },
    {
      name: "HEC Paris",
      detail: "Entrepreneur du Changement program · 2024",
    },
    {
      name: "Kyungpook National University",
      detail: "Exchange semester, South Korea · 2025 to 2026",
    },
  ],
  certifications: [
    "Greenbelt Entrepreneur, HEC Paris",
    "TOSA Excel · 654/1000",
    "TOSA Word · 741/1000",
    "Certification PIX",
    "Inclusion & Equity for Workers with Disabilities",
  ],
} as const;

/**
 * Real brand logos (public/logos). The source files were screenshots with
 * baked-in backgrounds; they were keyed out and rendered as transparent white
 * marks so eight different brand palettes read as one system on the dark
 * canvas. Every organization here appears in the CV or LinkedIn profile.
 * The KNU crest and Greenbelt badge are intentionally absent: dense seals
 * turn to mud at this size, and both are credited in the Foundation copy.
 */
export const orbitLogos = [
  { name: "EDHEC Business School", src: "/logos/edhec.png" },
  { name: "ORSYS Formation", src: "/logos/orsys.png" },
  { name: "Ticket for Change, HEC Paris", src: "/logos/hec-ticket-for-change.png" },
  { name: "VitalityX", src: "/logos/vitalityx.png" },
  { name: "Gamekult", src: "/logos/gamekult.png" },
  { name: "Google Analytics", src: "/logos/google-analytics.png" },
  { name: "Microsoft Excel", src: "/logos/excel.png" },
  { name: "PIX", src: "/logos/pix.png" },
] as const;

/* ------------------------------------------------------------------ */
/* Scene 8 · The human behind the entity                               */
/* ------------------------------------------------------------------ */

export const human = {
  heading: "Behind the particles",
  portrait: "/portrait-amaury.png",
  portraitAlt: "Portrait of Amaury Nogueira",
  body: [
    "Curious about how the world works, from geopolitics to the way businesses adapt. I started writing for Gamekult, a major French gaming media, at 15.",
    "Football keeps me competitive. Travel keeps me humble. Video editing taught me that details are the story.",
  ],
  interests: ["Football & competition", "Geopolitics", "Travel & discovery", "Video production"],
} as const;

/* ------------------------------------------------------------------ */
/* Scene 9 · Vision & contact                                          */
/* ------------------------------------------------------------------ */

export const vision = {
  headline: "The next project is already forming.",
  body: "I am looking for the room where ambitious things get built: product, growth, strategy, or right hand to a founder. Sport, gaming, travel, media, AI.",
  roles: ["Product", "Growth", "Strategy", "Founder's right hand"],
} as const;

export const contact = {
  heading: "What if we meet?",
  sub: "A project, an internship, an ambitious idea. Pick whichever door you prefer.",
  ghost: "MEET",
} as const;
