"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

const pages = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/playground", label: "Playground" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

/** A plain bar: wordmark, a few links, the theme switch. No chrome, no pill. */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-bg">
      {/* A phone gets two rows, so every page is reachable without a sideways
          scroll that hides half of them. From md it collapses to one row. */}
      <nav
        aria-label="Main"
        className="mx-(--page-x) flex flex-wrap items-center gap-x-4 py-2 md:flex-nowrap md:gap-x-6 md:py-4"
      >
        <Link
          href="/"
          /* Deliberately not a flex container: flex blockifies its children,
             which collapses the space before the surname and stacks it on its
             own line. Padding gives the same 44px target. */
          className="t-small inline-block shrink-0 py-3 font-medium tracking-tight text-ink transition-colors hover:text-accent-text"
        >
          {profile.shortName}
          <span className="hidden sm:inline"> Komolafe</span>
        </Link>

        <div className="ml-auto md:order-last md:ml-0">
          <ThemeToggle />
        </div>

        <ul className="flex w-full items-center justify-between gap-x-3 md:w-auto md:flex-1 md:justify-start md:gap-x-5">
          {pages.map((p) => {
            const active = pathname === p.href || pathname.startsWith(p.href + "/");
            return (
              <li key={p.href} className="shrink-0">
                <Link
                  href={p.href}
                  aria-current={active ? "page" : undefined}
                  className={`t-small inline-flex h-11 shrink-0 items-center transition-colors hover:text-accent-text ${
                    active ? "text-accent-text" : "text-muted"
                  }`}
                >
                  {p.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
