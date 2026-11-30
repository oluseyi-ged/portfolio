"use client";

import { LitRow } from "./LitRow";
import { strip } from "@/content/strip";

/** The first screen's row of files. The signature move. */
export function HeroStrip() {
  return (
    <LitRow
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
