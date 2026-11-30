/**
 * Where you have worked, your role, and what you built there.
 * Deliberately no dates. This is a portfolio, not a CV.
 *
 * `caseStudy` links a role to a folder in the cabinet, where one exists.
 */

export type Role = {
  company: string;
  title: string;
  what: string;
  caseStudy?: string;
  href?: string;
};

export const roles: Role[] = [
  {
    company: "eBanqo",
    title: "Senior mobile developer",
    what: "The iOS and Android app customers use to reach the businesses they deal with: live chat, chatbot answers and issue tracking in one inbox.",
    caseStudy: "ebanqo",
    href: "https://ebanqo.com",
  },
  {
    company: "Jyro Technologies",
    title: "Lead, mobile app team",
    what: "Four branded React Native apps, for customers, agents, riders and cluster managers, all shipping from one monorepo of shared domain, API, auth, UI and permission packages.",
    caseStudy: "jyro",
  },
  {
    company: "Omnibiz",
    title: "Senior mobile developer",
    what: "The iOS and Android app Nigerian shops use to restock FMCG goods, pay later and earn points, and the rebuild of its interface.",
    caseStudy: "omnibiz",
    href: "https://omnibiz.com",
  },
  {
    company: "Fidelity Bank",
    title: "Lead mobile developer, contract",
    what: "Led the mobile team on a full React Native rebuild of the bank's app: architecture, sprint planning and delivery.",
    caseStudy: "fidelity-bank",
  },
  {
    company: "Interswitch",
    title: "Senior mobile developer, contract",
    what: "Secure payment flows for Quickteller against Interswitch APIs and backend microservices.",
    caseStudy: "quickteller",
  },
  {
    company: "Prospa",
    title: "Mobile developer",
    what: "Business banking, credit and expense card features for African SMEs, with a London-based product team.",
    caseStudy: "prospa",
  },
  {
    company: "Numa",
    title: "Junior backend developer",
    what: "NestJS services for a health platform connecting patients with verified Nigerian doctors: a chat system over WebSockets, and authentication.",
    href: "https://getnuma.net/",
  },
  {
    company: "The GIG Group",
    title: "Senior frontend developer, contract",
    what: "Frontend architecture for the XPad crypto banking suite: savings, trading, live market feeds and real-time wallets.",
    caseStudy: "gigxpad",
  },
  {
    company: "Ecobank",
    title: "Led mobile development",
    what: "MySME, a multi-country SME super app, with more than ten services integrated into one experience.",
    caseStudy: "mysme",
  },
];

/** Earlier contract and agency work, shown as a single compact line each. */
export const earlier: Role[] = [
  {
    company: "BlueChip Technologies",
    title: "Mobile developer",
    what: "Mobile features for enterprise client dashboards.",
  },
  {
    company: "Cousant",
    title: "Flutter developer",
    what: "An FCMB trading and investment platform.",
  },
  {
    company: "Zoja Technologies",
    title: "Mobile developer",
    what: "Screens and API integration for a digital banking product.",
  },
  {
    company: "Codehesion",
    title: "React Native developer",
    what: "Maintained several React Native apps on a shared architecture.",
  },
];
