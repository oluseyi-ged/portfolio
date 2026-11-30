"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type LitItem = {
  src: string;
  alt: string;
  w: number;
  h: number;
  caption: string;
  href?: string;
};

/**
 * A row of files wider than the screen that you pull sideways: native scrolling
 * with snap, no carousel library, no arrows, no dots. The frame nearest the
 * centre is the lit one; the rest sit back.
 *
 * Only pictures dim, never text. Keyboard users tab through the frames and the
 * browser scrolls each into view, which moves the lit frame with the focus.
 */
export function LitRow({
  items,
  heightClass = "h-[32svh] md:h-[34svh]",
  onActiveChange,
}: {
  items: LitItem[];
  heightClass?: string;
  onActiveChange?: (index: number) => void;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0;
    let bestGap = Infinity;
    for (let i = 0; i < rail.children.length; i++) {
      const el = rail.children[i] as HTMLElement;
      const gap = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
      if (gap < bestGap) {
        bestGap = gap;
        best = i;
      }
    }
    setActive((prev) => {
      if (prev !== best) onActiveChange?.(best);
      return best;
    });
  }, [onActiveChange]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  return (
    <div>
      {/* The lit frame's title. Above the row, so it never reads as a kicker
          for the heading that follows. */}
      <p className="t-small mb-3 px-(--page-x) text-muted" aria-live="polite">
        {items[active]?.caption}
      </p>

      <ul
        ref={railRef}
        className="hide-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain px-(--page-x) py-1"
      >
        {items.map((item, i) => {
          const lit = i === active;
          const frame = (
            <Image
              src={item.src}
              alt={item.alt}
              width={item.w}
              height={item.h}
              priority={i < 3}
              sizes={item.w / item.h > 1 ? "(max-width: 768px) 70vw, 36vw" : "(max-width: 768px) 34vw, 14vw"}
              className="h-full w-auto object-cover transition-[filter,transform] duration-500 ease-out"
              style={{
                filter: lit ? "brightness(1)" : "brightness(0.55)",
                transform: lit ? "scale(1)" : "scale(0.97)",
              }}
            />
          );

          return (
            <li key={`${item.src}-${i}`} className={`${heightClass} shrink-0 snap-center`}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="block h-full w-auto"
                  aria-label={`Open ${item.caption}`}
                >
                  {frame}
                </Link>
              ) : (
                <div className="h-full w-auto">{frame}</div>
              )}
            </li>
          );
        })}
      </ul>

    </div>
  );
}
