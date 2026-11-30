/**
 * The Dev.to / Medium merge, on its own and dependency-free so it can be run
 * straight from Node: `node --experimental-strip-types scripts/check-writing.mjs`.
 */

export type FeedPost = {
  title: string;
  date: string;
  href: string;
  mirror?: string;
  excerpt: string;
  minutes: number;
  tags: string[];
  cover?: string;
  source: "devto" | "medium";
};

/** The trailing segment of a Dev.to URL, which is how overrides are keyed. */
export const slugOf = (url: string) =>
  url.replace(/\/+$/, "").split("/").pop() ?? url;

/** Titles differ in punctuation and case between platforms; compare the letters. */
export const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Dev.to is canonical because it holds the whole archive. A Medium post joins
 * its Dev.to twin as a `mirror` when the pair is pinned by hand, or when the
 * two titles match exactly once punctuation and case are stripped. Anything
 * left over was published to Medium alone and gets its own row.
 *
 * Loose matching is deliberately avoided: "Reading List" and "Reading Lists"
 * are different pieces, and pairing them would hide one of them.
 */
export function mergeFeeds(
  devto: FeedPost[],
  medium: FeedPost[],
  pairs: Record<string, string>,
  overrides: Record<string, Partial<FeedPost>>,
): FeedPost[] {
  const pinned = new Set(Object.values(pairs));
  const devtoTitles = new Set(devto.map((p) => normalise(p.title)));

  const posts = devto.map((post) => {
    const slug = slugOf(post.href);
    const mirror =
      pairs[slug] ??
      medium.find(
        (m) =>
          !pinned.has(m.href) && normalise(m.title) === normalise(post.title),
      )?.href;

    return { ...post, mirror, ...overrides[slug] };
  });

  const paired = new Set(posts.map((p) => p.mirror).filter(Boolean));
  const mediumOnly = medium.filter(
    (m) => !paired.has(m.href) && !devtoTitles.has(normalise(m.title)),
  );

  return [...posts, ...mediumOnly].sort((a, b) => b.date.localeCompare(a.date));
}
