/**
 * The filing cabinet. One folder per client engagement.
 *
 * Rules for editing:
 * - `metrics` are only ever numbers that already appear on the CV. Never add one
 *   you cannot point at.
 * - `shots` are the publisher's own App Store screenshots, pulled from the live
 *   store listing. Leave the array empty for work with no public listing.
 * - No dates anywhere. This is a portfolio, not a CV.
 */

export type Metric = { value: string; label: string };

export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  /** The real App Store icon, or null where there is no public listing. */
  icon: string | null;
  /** Shown on the folder tab. Keep it short enough to fit. */
  name: string;
  client: string;
  role: string;
  /** Right-aligned in the folder's visible strip. Two or three words. */
  category: string;
  /** One sentence, shown in the open folder beside the picture. */
  summary: string;
  /** Up to ~60 words. The body of the open folder. */
  body: string;
  stack: string[];
  metrics: Metric[];
  links: { label: string; href: string }[];
  shots: Shot[];
};

export const work: Project[] = [
  {
    slug: "quickteller",
    icon: "/icons/quickteller.jpg",
    name: "Quickteller",
    client: "Interswitch",
    role: "Senior mobile developer, contract",
    category: "Payments",
    summary:
      "The payments app millions of Nigerians use for airtime, bills and transfers.",
    body: "Interswitch processes a large share of Nigeria's card and bill payments, and Quickteller is the consumer face of it. I designed and built secure payment flows against Interswitch APIs and backend microservices, and worked on the bill-payment and wallet features that reach over 2,000 billers. Transaction performance improved by 30% through a reworked mobile architecture, tighter API handling and caching.",
    stack: ["React Native", "TypeScript", "REST APIs", "Microservices"],
    metrics: [
      { value: "30%", label: "faster transactions" },
      { value: "2,000+", label: "billers reachable" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/quickteller-payments-wallet/id1451802854",
      },
    ],
    shots: [
      {
        src: "/work/quickteller-1.png",
        alt: "Quickteller bill payment screen listing billers by category",
      },
      { src: "/work/quickteller-2.png", alt: "Quickteller app screen" },
      { src: "/work/quickteller-3.png", alt: "Quickteller app screen" },
      { src: "/work/quickteller-4.png", alt: "Quickteller app screen" },
    ],
  },
  {
    slug: "prospa",
    icon: "/icons/prospa.jpg",
    name: "Prospa",
    client: "Prospa",
    role: "Mobile developer",
    category: "Business banking",
    summary:
      "Banking for African SMEs, built with a London product team across time zones.",
    body: "Prospa is a CBN-licensed, NDIC-insured bank for Nigerian businesses. I built features and flows across business banking, credit and expense cards using React Native and Redux Toolkit, working remotely with a London-based product team on the journeys customers use most. Over twenty critical bugs were cleared during QA cycles, taking crash-free sessions up by 35%.",
    stack: ["React Native", "Redux Toolkit", "TypeScript"],
    metrics: [
      { value: "35%", label: "better crash-free sessions" },
      { value: "20+", label: "critical bugs cleared" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/prospa-business-account/id6739344740",
      },
      { label: "getprospa.com", href: "https://getprospa.com/" },
    ],
    shots: [
      {
        src: "/work/prospa-1.jpg",
        alt: "Prospa business account home screen showing balance and recent transactions",
      },
      { src: "/work/prospa-2.jpg", alt: "Prospa app screen" },
      { src: "/work/prospa-3.jpg", alt: "Prospa app screen" },
      { src: "/work/prospa-4.jpg", alt: "Prospa app screen" },
    ],
  },
  {
    slug: "gigxpad",
    icon: "/icons/gigxpad.jpg",
    name: "GIGXPad",
    client: "The GIG Group",
    role: "Senior frontend developer, contract",
    category: "Crypto banking",
    summary:
      "A multi-currency wallet for saving, trading and sending money across borders.",
    body: "I led the frontend architecture for GIG's crypto banking suite: savings, trading and investments. That meant secure authentication, live market feeds and real-time wallets over WebSocket and REST, and a standardised component library in Styled Components so the team could ship consistently. A reworked onboarding flow cut drop-off by 25%, and releases went out on time 90% of the time.",
    stack: ["React Native", "WebSocket", "REST APIs", "Styled Components"],
    metrics: [
      { value: "25%", label: "less onboarding drop-off" },
      { value: "90%", label: "on-time delivery" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/gigx-pad/id1589206329",
      },
    ],
    shots: [
      {
        src: "/work/gigxpad-1.png",
        alt: "GIGXPad multi-currency wallet screen",
      },
      { src: "/work/gigxpad-2.png", alt: "GIGXPad app screen" },
      { src: "/work/gigxpad-3.png", alt: "GIGXPad app screen" },
    ],
  },
  {
    slug: "mysme",
    icon: "/icons/mysme.jpg",
    name: "MySME App",
    client: "Ecobank",
    role: "Led mobile development",
    category: "SME super app",
    summary:
      "A multi-country SME platform: open an account, get paid, run the business.",
    body: "Ecobank operates across much of Africa, and MySME was built as one app for small businesses in every market it serves. I led mobile development and integrated more than ten services into a single experience: instant account opening, digital KYC upload, payments in and out, USSD and static QR collection, virtual accounts and statements.",
    stack: ["React Native", "TypeScript", "REST APIs"],
    metrics: [{ value: "10+", label: "services integrated" }],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/ecobank-business/id6741895228",
      },
    ],
    shots: [
      { src: "/work/mysme-1.jpg", alt: "Ecobank Business app screen" },
      { src: "/work/mysme-2.jpg", alt: "Ecobank Business app screen" },
      { src: "/work/mysme-3.jpg", alt: "Ecobank Business app screen" },
      { src: "/work/mysme-4.jpg", alt: "Ecobank Business app screen" },
    ],
  },
  {
    slug: "fidelity-bank",
    icon: "/icons/fidelity-bank.jpg",
    name: "Fidelity Bank",
    client: "Fidelity Bank",
    role: "Lead mobile developer, contract",
    category: "Retail banking",
    summary:
      "Leading the team rebuilding a retail bank's mobile app from the ground up.",
    body: "A full rebuild of Fidelity Bank's mobile banking app in React Native. I led the mobile team through architecture decisions, sprint planning and delivery, and worked with product stakeholders to turn business and compliance requirements into a roadmap the team could actually ship against. Clean architecture and CI/CD practices went in early, so stability and maintainability were properties of the build rather than an afterthought.",
    stack: ["React Native", "TypeScript", "Clean architecture", "CI/CD"],
    metrics: [],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/fidelity-online-banking/id1051038075",
      },
    ],
    /*
     * Captures from the rebuild, not the store listing: the screenshots on the
     * store are still the old app this replaces. Account names and numbers are
     * blurred, since these came off a real device.
     */
    shots: [
      {
        src: "/work/fidelity-1.jpg",
        alt: "The rebuilt Fidelity home screen: account card, term deposits at a glance, and a services grid",
      },
      {
        src: "/work/fidelity-2.jpg",
        alt: "Fidelity payments screen with quick pay billers and all services",
      },
      {
        src: "/work/fidelity-3.jpg",
        alt: "Fidelity transaction history with inflow and outflow for the month",
      },
      {
        src: "/work/fidelity-4.jpg",
        alt: "Fidelity profile screen with account settings and security",
      },
    ],
  },
  {
    slug: "ebanqo",
    icon: "/icons/ebanqo.jpg",
    name: "eBanqo Chat",
    client: "eBanqo",
    role: "Senior mobile developer",
    category: "Customer engagement",
    summary:
      "One app for talking to every business you deal with, instead of a dozen.",
    body: "eBanqo Chat is the app customers use to reach the businesses they bank, shop and travel with: ask a question, get an answer from a chatbot or a person, report a failed transaction and follow it until it is resolved. Several businesses run side by side in one inbox, with files, images and video in the thread, and favourites for the ones you contact often. I build the iOS and Android app. Load time came down 40% through lazy loading and leaner components, and the API integration layer got Jest coverage.",
    stack: ["React Native", "TypeScript", "Jest", "REST APIs"],
    metrics: [{ value: "40%", label: "faster load time" }],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/ebanqo-chat/id6446952077",
      },
    ],
    shots: [
      {
        src: "/work/ebanqo-1.png",
        alt: "eBanqo Chat profile setup, asking for a name and an optional photo",
      },
      { src: "/work/ebanqo-2.png", alt: "eBanqo Chat app screen" },
      { src: "/work/ebanqo-3.png", alt: "eBanqo Chat app screen" },
      { src: "/work/ebanqo-4.png", alt: "eBanqo Chat app screen" },
    ],
  },
];

/**
 * What the cabinet can be filtered by. Deliberately a short list of the things
 * worth asking about. Every entry must appear in at least one project's stack.
 */
export const stacks = [
  "React Native",
  "TypeScript",
  "REST APIs",
  "WebSocket",
  "Redux Toolkit",
].filter((s) => work.some((p) => p.stack.includes(s)));

export const getProject = (slug: string) => work.find((p) => p.slug === slug);
