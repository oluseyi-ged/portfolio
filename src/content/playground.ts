/**
 * Things built because they were worth building. Descriptions and stacks come
 * from each repo's own README, not from memory.
 */

export type Play = {
  slug: string;
  name: string;
  /** One line, shown beside the panel when it is the lit one. */
  tagline: string;
  body: string;
  stack: string[];
  links: { label: string; href: string }[];
  shots: { src: string; alt: string }[];
  /** How the panel sits in the row: a desktop app, a phone, or a wide screen. */
  shape: "desktop" | "phone" | "wide";
};

export const playground: Play[] = [
  {
    slug: "ghost",
    name: "Ghost",
    tagline: "A desktop companion that listens to your meetings.",
    body: "Ghost sits in a small floating window, listens to the call, keeps a live transcript, answers questions while you are still in the meeting, and writes the meeting up afterwards. It reads your screen on request to explain a slide, an error or a chart. Five global shortcuts work from whatever app you are in, and only the Ask box takes focus. Everything stays on your own machine: the Groq and Gemini keys it needs are encrypted in the system keychain, never written to a file in readable form. Audio goes out in ten-second pieces with silence skipped, so a two-hour meeting fits inside a free tier.",
    stack: ["Electron", "TypeScript", "Groq", "Google Gemini"],
    links: [
      { label: "Download for macOS or Windows", href: "https://github.com/oluseyi-ged/ghost/releases" },
      { label: "Repo", href: "https://github.com/oluseyi-ged/ghost" },
    ],
    shots: [
      { src: "/play/ghost-main.png", alt: "Ghost's floating panel with a meeting selector, Start listening, an ask box and a Screen button" },
      { src: "/play/ghost-listen.png", alt: "Ghost explaining that speech becomes a timestamped transcript and End produces a write-up" },
      { src: "/play/ghost-ask.png", alt: "Ghost's guide to asking questions mid-meeting" },
      { src: "/play/ghost-screen.png", alt: "Ghost's guide to reading your screen" },
      { src: "/play/ghost-past.png", alt: "Ghost's past meetings list with search, open, copy, summarise and delete; meeting titles are blurred" },
      { src: "/play/ghost-settings.png", alt: "Ghost settings showing saved Groq and Gemini keys and the global keyboard shortcuts" },
    ],
    shape: "desktop",
  },
  {
    slug: "deckplan",
    name: "DeckPlan",
    tagline: "Block out a stage in 3D, then check it from the back row.",
    body: "A browser-based 3D stage and event layout tool. Block out a stage, LED walls, truss, seating and lighting, then check the layout from overhead in isometric or from the audience's point of view. Every object type is driven by a registry, so adding a truss or a speaker stack means one entry and a renderer; the palette, outliner, properties panel, undo and the transform gizmo all pick it up. Units are metres throughout, and an object's position is the bottom-centre of its footprint, so changing a height grows it upward and it stays on the floor. The scene autosaves to localStorage and exports as JSON; there is no backend at all.",
    stack: ["Next.js", "TypeScript", "React Three Fiber", "Zustand", "Tailwind CSS"],
    links: [
      { label: "Open DeckPlan", href: "https://deckplan-bay.vercel.app/" },
      { label: "Repo", href: "https://github.com/oluseyi-ged/deckplan" },
    ],
    shots: [
      { src: "/play/deckplan.png", alt: "The DeckPlan editor: a 3D stage with an LED wall and two blocks of seating, an object palette on the left" },
    ],
    shape: "wide",
  },
  {
    slug: "selah",
    name: "Selah",
    tagline: "Offline-first Bible study, sermon prep and a notebook.",
    body: "A study app for reading, taking notes and preparing sermons, built to work with no connection. Today shows prayer and fasting streaks, the verse of the week and recent notes. Capture offers reading notes, study, sermons heard, sermon prep, a quick capture, voice capture and a slide scan that reads text straight off a photograph. Harvest holds scraps of verses and thoughts until you fold them into a note or promote one into its own, with a web view that links what connects.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Expo Router"],
    links: [{ label: "Repo", href: "https://github.com/oluseyi-ged/Selah" }],
    shots: [
      { src: "/play/selah-today.jpg", alt: "Selah's Today screen with prayer and fasting streaks, the verse of the week and recent notes" },
      { src: "/play/selah-capture.jpg", alt: "Selah's Capture menu: reading, study, sermon heard, sermon prep, quick capture, voice and scan a slide" },
      { src: "/play/selah-harvest.jpg", alt: "Selah's Harvest screen holding scraps of verses and thoughts" },
    ],
    shape: "phone",
  },
  {
    slug: "deep-link-handler",
    name: "Deep Link Handler",
    tagline: "Deep linking for React Native that handles the awkward cases.",
    body: "A TypeScript-first library for deep linking in React Native: URL parsing, smart routing, cold and warm start handling, deferred links, and adapters for both React Navigation and Expo Router. It exists because the awkward parts of deep linking, a link that arrives before the navigator is ready or one that has to survive an install, are the parts every project reimplements badly.",
    stack: ["React Native", "TypeScript", "React Navigation", "Expo Router"],
    links: [
      { label: "Repo", href: "https://github.com/oluseyi-ged/react-native-deep-link-handler" },
    ],
    shots: [],
    shape: "phone",
  },
];
