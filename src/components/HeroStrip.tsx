"use client";

import { LitRow } from "./LitRow";
import { strip } from "@/content/strip";

/** The first screen's row of files. The signature move. */
export function HeroStrip() {
  return (
    <LitRow
      /* Taller on a phone than the row's default, using the space the hidden
         name row gave back, so the files read as the hero picture. */
      heightClass="h-[38svh] md:h-[34svh]"
      items={strip.map((s) => ({
        src: s.src,
        alt: s.alt,
        w: s.w,
        h: s.h,
        caption: s.title,
        href: s.href,
      }))}
    />
  );
}
