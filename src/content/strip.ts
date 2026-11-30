/**
 * The row of files that crosses the first screen. Reorder or trim freely;
 * keep at least eleven so the row runs off both edges on a desktop.
 *
 * `w` and `h` are the real pixel dimensions of the file, used to reserve space.
 */

export type StripItem = {
  src: string;
  alt: string;
  w: number;
  h: number;
  title: string;
  /** Where the frame sends you. */
  href: string;
};

export const strip: StripItem[] = [
  {
    src: "/work/jyro-1.jpg",
    alt: "The Jyro customer app",
    w: 900,
    h: 1948,
    title: "Jyro",
    href: "/work#jyro",
  },
  {
    src: "/work/quickteller-1.png",
    alt: "Quickteller's bill payment screen listing billers by category",
    w: 900,
    h: 1600,
    title: "Quickteller, Interswitch",
    href: "/work#quickteller",
  },
  {
    src: "/work/prospa-1.jpg",
    alt: "Prospa's business account home screen",
    w: 900,
    h: 1955,
    title: "Prospa",
    href: "/work#prospa",
  },
  {
    src: "/play/ghost-main.png",
    alt: "Ghost's floating meeting panel",
    w: 836,
    h: 1111,
    title: "Ghost",
    href: "/playground#ghost",
  },
  {
    src: "/work/gigxpad-1.png",
    alt: "GIGXPad's multi-currency wallet",
    w: 900,
    h: 1600,
    title: "GIGXPad, The GIG Group",
    href: "/work#gigxpad",
  },
  {
    src: "/play/selah-today.jpg",
    alt: "Selah's Today screen",
    w: 720,
    h: 1600,
    title: "Selah",
    href: "/playground#selah",
  },
  {
    src: "/work/mysme-1.jpg",
    alt: "Ecobank Business app screen",
    w: 900,
    h: 1955,
    title: "MySME, Ecobank",
    href: "/work#mysme",
  },
  {
    src: "/play/deckplan.png",
    alt: "The DeckPlan 3D stage editor",
    w: 1800,
    h: 1125,
    title: "DeckPlan",
    href: "/playground#deckplan",
  },
  {
    src: "/work/omnibiz-1.png",
    alt: "The rebuilt Omnibiz home screen",
    w: 596,
    h: 1414,
    title: "Omnibiz",
    href: "/work#omnibiz",
  },
  {
    src: "/work/ebanqo-1.png",
    alt: "eBanqo Chat profile setup",
    w: 900,
    h: 1600,
    title: "eBanqo Chat",
    href: "/work#ebanqo",
  },
  {
    src: "/work/quickteller-3.png",
    alt: "Quickteller app screen",
    w: 900,
    h: 1600,
    title: "Quickteller, Interswitch",
    href: "/work#quickteller",
  },
  {
    src: "/play/selah-harvest.jpg",
    alt: "Selah's Harvest screen",
    w: 720,
    h: 1600,
    title: "Selah",
    href: "/playground#selah",
  },
  {
    src: "/work/prospa-3.jpg",
    alt: "Prospa app screen",
    w: 900,
    h: 1955,
    title: "Prospa",
    href: "/work#prospa",
  },
  {
    src: "/play/ghost-settings.png",
    alt: "Ghost's settings, with saved keys and global shortcuts",
    w: 836,
    h: 1111,
    title: "Ghost",
    href: "/playground#ghost",
  },
  {
    src: "/work/mysme-3.jpg",
    alt: "Ecobank Business app screen",
    w: 900,
    h: 1955,
    title: "MySME, Ecobank",
    href: "/work#mysme",
  },
  {
    src: "/work/gigxpad-2.png",
    alt: "GIGXPad app screen",
    w: 900,
    h: 1600,
    title: "GIGXPad, The GIG Group",
    href: "/work#gigxpad",
  },
];
