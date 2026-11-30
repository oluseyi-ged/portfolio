"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { Reveal } from "./Reveal";
import { work, stacks, type Project } from "@/content/work";

const subscribeHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

const readHash = () => window.location.hash.replace(/^#/, "");

/**
 * Each folder wears its own product's colour, sampled from that app's real
 * App Store icon: Interswitch's teal, Prospa's pink, the GIGXPad X's red,
 * Ecobank's green, Fidelity's navy, eBanqo's blue.
 *
 * Each was then nudged in lightness only, keeping its hue, until it cleared
 * three things: 4.5:1 for its own ink, 2:1 against both the raven and the
 * paper ground so no folder disappears into either theme, and 1.7:1 against
 * the folder beside it so neighbours never merge.
 */
const FOLDERS: Record<string, { card: string; ink: string }> = {
  jyro: { card: "#e69f12", ink: "#0f0f12" },
  quickteller: { card: "#075975", ink: "#ffffff" },
  prospa: { card: "#fa518e", ink: "#0f0f12" },
  gigxpad: { card: "#b84040", ink: "#ffffff" },
  mysme: { card: "#6da330", ink: "#0f0f12" },
  "fidelity-bank": { card: "#2f437a", ink: "#ffffff" },
  omnibiz: { card: "#fa5d2f", ink: "#0f0f12" },
  ebanqo: { card: "#0070a8", ink: "#ffffff" },
};

const FALLBACK = { card: "#2f437a", ink: "#ffffff" };

const folderOf = (slug: string) => FOLDERS[slug] ?? FALLBACK;

/**
 * The filing cabinet. Each engagement is a folder; pulling a tab opens the file.
 *
 * Structurally this is an accordion, not a tab strip: each tab sits directly
 * above its own file rather than over a shared panel. So each tab is a button
 * with aria-expanded over a labelled region, and Up/Down/Home/End move between
 * them, which the accordion pattern allows.
 *
 * Only the open file's panel is in the DOM, so without JavaScript the first
 * file is readable and the rest show their name, client and one-line summary
 * on the closed band. Every project also has its own store link there.
 */
export function Cabinet() {
  const [picked, setPicked] = useState<string | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  // So that /work#gigxpad, which is how About links to a file, opens that file
  // rather than leaving the first one open.
  const hash = useSyncExternalStore(subscribeHash, readHash, () => "");
  const fromHash = work.some((p) => p.slug === hash) ? hash : null;
  const openSlug = picked ?? fromHash ?? work[0].slug;

  const shown = filter ? work.filter((p) => p.stack.includes(filter)) : work;

  /**
   * Layout position, ignoring transforms. The entrance animation leaves a
   * translate on the wrapper, so getBoundingClientRect would be off by it.
   */
  const layoutTop = (el: HTMLElement) => {
    let y = 0;
    let node: HTMLElement | null = el;
    while (node) {
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return y;
  };

  /**
   * Bring the opened folder's tab to the top of the screen.
   *
   * Measured after the close has finished rather than predicted before it:
   * closing a folder both removes its panel and puts its summary line back, so
   * the distance the target travels is not knowable up front. Motion also
   * restores the scroll position while it measures the panel's auto height, so
   * an earlier scroll would be undone anyway.
   */
  const scrollToFolder = (slug: string) => {
    const target = document.getElementById(slug);
    if (!target) return;

    const header = document.querySelector("header");
    const top = Math.max(
      0,
      layoutTop(target) - (header?.offsetHeight ?? 0) - 12,
    );

    window.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const pick = (slug: string) => {
    setPicked(slug);
    // The panel transition is 320ms; let it land, then scroll to the truth.
    window.setTimeout(() => scrollToFolder(slug), 360);
  };

  const setFilterAndKeepOpen = (next: string | null) => {
    setFilter(next);
    const list = next ? work.filter((p) => p.stack.includes(next)) : work;
    if (list.length && !list.some((p) => p.slug === openSlug)) {
      setPicked(list[0].slug);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();

    const last = shown.length - 1;
    const next =
      e.key === "ArrowDown"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowUp"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : last;

    pick(shown[next].slug);
    // pick() already scrolls; let the browser's own focus scroll stay out of it.
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div>
      {/* The live thing: re-file the cabinet by what a project was built with. */}
      <div className="mx-(--page-x) mb-8 flex flex-wrap items-baseline gap-2">
        <h3 className="t-small sr-only">Filter by stack</h3>
        <FilterChip
          label="Everything"
          active={filter === null}
          onClick={() => setFilterAndKeepOpen(null)}
        />
        {stacks.map((s) => (
          <FilterChip
            key={s}
            label={s}
            active={filter === s}
            onClick={() => setFilterAndKeepOpen(filter === s ? null : s)}
          />
        ))}
        <p className="t-small ml-auto text-muted" aria-live="polite">
          {shown.length} of {work.length} files
        </p>
      </div>

      <div className="flex flex-col">
        {shown.map((p, i) => (
          <Folder
            key={p.slug}
            project={p}
            open={p.slug === openSlug}
            index={i}
            baseId={baseId}
            onOpen={() => pick(p.slug)}
            onKeyDown={(e) => onKeyDown(e, i)}
            behind={i === 0 ? null : folderOf(shown[i - 1].slug).card}
            last={i === shown.length - 1}
            tabRef={(el) => {
              tabRefs.current[i] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`t-small inline-flex h-9 items-center px-3 transition-colors ${
        active
          ? "bg-accent text-accent-ink"
          : "bg-surface text-ink hover:bg-surface-2"
      }`}
    >
      {label}
    </button>
  );
}

function Folder({
  project,
  open,
  index,
  baseId,
  onOpen,
  onKeyDown,
  behind,
  last,
  tabRef,
}: {
  project: Project;
  open: boolean;
  index: number;
  baseId: string;
  onOpen: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  /** The card colour of the folder in front of this one, if any. */
  behind: string | null;
  /** The folder at the bottom of the drawer shows more of its face. */
  last: boolean;
  tabRef: (el: HTMLButtonElement | null) => void;
}) {
  const tabId = `${baseId}-tab-${project.slug}`;
  const panelId = `${baseId}-panel-${project.slug}`;
  const folder = folderOf(project.slug);

  // Tabs step across the drawer, the way a row of real folders does.
  const tabInset = `calc(var(--page-x) + ${index} * clamp(0.5rem, 3.2vw, 3.5rem))`;

  return (
    <section
      id={project.slug}
      className="scroll-mt-24"
      style={{ zIndex: index + 1, color: folder.ink }}
    >
      {/* The tab is cut from the same card as the folder, and meets it with
          no seam: one piece, not a label stuck on a slab. */}
      <Reveal
        className="flex items-end"
        style={{
          paddingLeft: tabInset,
          backgroundColor: behind ?? "transparent",
        }}
      >
        <h3 className="contents">
          <button
            ref={tabRef}
            id={tabId}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onOpen}
            onKeyDown={onKeyDown}
            className={`-mb-px inline-flex h-10 min-w-[10rem] max-w-[20rem] items-center rounded-t-[0.9rem] px-5 text-left transition-transform duration-300 md:h-12 md:px-7 ${
              open ? "" : "hover:-translate-y-0.5"
            }`}
            style={{ backgroundColor: folder.card, color: folder.ink }}
          >
            <span className="t-sub truncate font-(family-name:--font-fraunces)">
              {project.name}
            </span>
          </button>
        </h3>
      </Reveal>

      <div style={{ backgroundColor: folder.card }}>
        {/* Closed, a folder is a thin band: just enough to say what is inside. */}
        <Reveal
          className={`mx-(--page-x) flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-3 ${
            last && !open ? "pb-20 md:pb-28" : "pb-3"
          }`}
        >
          <p className="t-small font-medium">{project.client}</p>
          {!open && (
            <p className="t-small hidden min-w-0 flex-1 truncate opacity-80 sm:block">
              {project.summary}
            </p>
          )}
          <p className="t-small ml-auto opacity-80">{project.category}</p>
        </Reveal>

        {/* The file slides open. `animate` runs on mount, so the panel is
            visible even when the browser is told to skip the travel. */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              role="region"
              id={panelId}
              aria-labelledby={tabId}
              className="mx-(--page-x) overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <FolderContents project={project} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function FolderContents({ project }: { project: Project }) {
  const hero = project.shots[0];

  return (
    <div className="grid gap-8 pb-12 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-7">
        {hero ? (
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {project.shots.slice(0, 4).map((s) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                width={900}
                height={1600}
                sizes="(max-width: 768px) 50vw, 18vw"
                className="h-[42svh] w-auto shrink-0 object-cover md:h-[48svh]"
              />
            ))}
          </div>
        ) : (
          /* No public listing: the words carry it, at size. */
          <p className="t-head max-w-[14ch] font-(family-name:--font-fraunces)">
            {project.summary}
          </p>
        )}
      </div>

      <div className="md:col-span-5">
        <Reveal>
          <h3 className="t-sub mb-3 font-medium">{project.role}</h3>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="t-body mb-6">{project.body}</p>
        </Reveal>

        {project.metrics.length > 0 && (
          <Reveal delay={0.16}>
            <dl className="mb-6 flex flex-wrap gap-x-10 gap-y-4">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="t-head block font-(family-name:--font-fraunces) leading-none">
                      {m.value}
                    </span>
                    <span className="t-small block opacity-80">{m.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        <ul className="mb-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="t-small px-2.5 py-1"
              style={{
                backgroundColor:
                  "color-mix(in oklab, currentColor 14%, transparent)",
              }}
            >
              {s}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {project.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="t-body inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
