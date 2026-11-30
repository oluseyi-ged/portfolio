"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  listeners.add(onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    listeners.delete(onChange);
  };
}

/**
 * The theme in force. A stored choice wins; with none the system decides, which
 * is why nothing is written to storage until someone actually picks one.
 */
function getSnapshot(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(QUERY).matches ? "dark" : "light";
}

/** The server cannot know, so the label waits for the client. */
function getServerSnapshot(): Theme | null {
  return null;
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice holds for this page only.
    }
    for (const notify of listeners) notify();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === "dark"
          ? "Switch to the light theme"
          : "Switch to the dark theme"
      }
      className="t-small inline-flex h-11 shrink-0 items-center pl-3 text-ink transition-colors hover:text-accent-text"
    >
      {/* Invisible until mounted so the server and client agree on first paint. */}
      <span className={theme ? "" : "invisible"}>
        {theme === "dark" ? "Light" : "Dark"}
      </span>
    </button>
  );
}
