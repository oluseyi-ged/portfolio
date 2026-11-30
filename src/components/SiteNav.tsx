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
      {/* One row at every width: on a phone the links scroll rather than wrap,
          so the nav never steals a second line from the first screen. */}
      <nav
        aria-label="Main"
        className="mx-(--page-x) flex items-center gap-x-4 py-3 md:gap-x-6 md:py-4"
      >
        <Link
          href="/"
          className="t-small shrink-0 font-medium tracking-tight text-ink transition-colors hover:text-accent-text"
        >
          {profile.shortName}
          <span className="hidden sm:inline"> Komolafe</span>
        </Link>

        <ul className="hide-scrollbar flex flex-1 items-center gap-x-4 overflow-x-auto md:gap-x-5">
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

        <ThemeToggle />
      </nav>
    </header>
  );
}
