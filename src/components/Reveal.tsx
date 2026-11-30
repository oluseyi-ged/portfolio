"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

/**
 * An entrance for one part of a section.
 *
 * Content is visible by default. The hidden starting state lives in CSS behind
 * both `prefers-reduced-motion: no-preference` and a flag this component sets
 * on <html> once it mounts, so the reduced-motion page and the no-JavaScript
 * page are the finished page rather than an empty one.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.reveal = "on";

    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.dataset.shown = "";
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.shown = "";
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal-item=""
      style={{ ...style, transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
