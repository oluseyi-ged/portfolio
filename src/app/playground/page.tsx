import type { Metadata } from "next";
import Image from "next/image";
import { LitRow } from "@/components/LitRow";
import { Reveal } from "@/components/Reveal";
import { playground } from "@/content/playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Things built because they were worth building: Ghost, DeckPlan, Selah and a React Native deep-linking library.",
};

/** Every screenshot across every pet project, for the row at the top. */
const allShots = playground.flatMap((p) =>
  p.shots.map((s) => ({
    src: s.src,
    alt: s.alt,
    w: p.shape === "wide" ? 1800 : p.shape === "desktop" ? 836 : 720,
    h: p.shape === "wide" ? 1125 : p.shape === "desktop" ? 1111 : 1600,
    caption: p.name,
    href: `#${p.slug}`,
  })),
);

export default function PlaygroundPage() {
  return (
    <>
      <section className="py-12 md:py-16">
        <Reveal>
          <h1 className="t-display mx-(--page-x) mb-5 max-w-[14ch]">
            Built because it was worth building
          </h1>
          <p className="t-body mx-(--page-x) mb-10 max-w-[56ch] text-muted">
            Nobody asked for these. They are the ones I use myself: a meeting
            companion, a stage planner, a study notebook, and the deep-linking
            library every React Native project ends up rewriting.
          </p>
          <a
            href="https://deckplan-bay.vercel.app/"
            target="_blank"
            rel="noreferrer noopener"
            className="mx-(--page-x) mb-10 inline-flex min-h-12 items-center bg-accent px-6 text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Open DeckPlan
          </a>
        </Reveal>
        <LitRow items={allShots} />
      </section>

      {playground.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          className={`scroll-mt-24 py-14 md:py-20 ${
            i % 2 === 1 ? "bg-surface" : ""
          }`}
        >
          <div className="mx-(--page-x) grid gap-8 md:grid-cols-12 md:gap-12">
            <Reveal className="md:col-span-5">
              <h2 className="t-head mb-3">{p.name}</h2>
              <p className="t-sub mb-5 text-accent-text">{p.tagline}</p>
              <p className="t-body mb-6 text-muted">{p.body}</p>

              <ul className="mb-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="t-small bg-surface-2 px-2.5 py-1">
                    {s}
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="t-body inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition-colors hover:text-accent-text"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
              {p.shots.length > 0 ? (
                <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
                  {p.shots.map((s) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      width={p.shape === "wide" ? 1800 : 900}
                      height={p.shape === "wide" ? 1125 : 1600}
                      sizes={p.shape === "wide" ? "(max-width: 768px) 92vw, 48vw" : "(max-width: 768px) 60vw, 22vw"}
                      className={
                        p.shape === "wide"
                          ? "w-full object-cover"
                          : "h-[46svh] w-auto shrink-0 object-cover"
                      }
                    />
                  ))}
                </div>
              ) : (
                /* No screenshots: a library is its API, so the words carry it. */
                <p className="t-sub max-w-[30ch] text-muted">
                  A library has no screen of its own. The README is the tour.
                </p>
              )}
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
