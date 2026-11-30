/**
 * Checks the Dev.to / Medium merge without touching the network.
 *
 *   node scripts/check-writing.mjs
 *
 * The cases that matter: a pinned pair is linked, a Medium-only post survives,
 * a near-identical title pairs itself, and two merely similar titles do not.
 */
import assert from "node:assert/strict";
import { mergeFeeds } from "../src/lib/merge-writing.ts";

/** Kept in step with src/content/writing.ts by check 0 below. */
const mediumPairs = {
  "voicenotes-in-react-native-app-5890":
    "https://medium.com/@oluseyi.ged/voice-recording-and-playback-in-react-native-app-2a7bc822e346",
  "graphql-with-rtk-query-157o":
    "https://medium.com/@oluseyi.ged/i-am-a-huge-fan-of-the-rtkquery-and-how-it-works-with-the-fetchbasequery-for-calling-rest-apis-but-b555eb29f4e7",
};

const overrides = {
  "graphql-with-rtk-query-157o": { tags: ["GraphQL", "Redux"] },
};

const devPost = (title, slug, date = "2025-01-01") => ({
  title,
  date,
  href: `https://dev.to/royged/${slug}`,
  excerpt: "x",
  minutes: 1,
  tags: ["raw"],
  source: "devto",
});

const medPost = (title, id, date = "2025-01-01") => ({
  title,
  date,
  href: `https://medium.com/@oluseyi.ged/${id}`,
  excerpt: "x",
  minutes: 1,
  tags: [],
  source: "medium",
});

const PINNED_SLUG = "voicenotes-in-react-native-app-5890";
const PINNED_URL = mediumPairs[PINNED_SLUG];
assert.ok(PINNED_URL, "the Voicenotes pairing should still be pinned");

const devto = [
  devPost("Voicenotes in React Native App", PINNED_SLUG, "2023-06-23"),
  devPost("GraphQl with RTK Query", "graphql-with-rtk-query-157o", "2023-01-30"),
  devPost("Some Brand New Post", "some-brand-new-post-9xyz", "2026-05-01"),
  devPost("Reading Lists", "reading-lists-1a1a", "2024-02-02"),
];

const medium = [
  // The same piece, titled differently. Only the pin can catch this one, so
  // its href has to be exactly the URL that is pinned.
  medPost(
    "Voice Recording and Playback in React Native App",
    "voice-recording-and-playback-in-react-native-app-2a7bc822e346",
    "2023-06-23",
  ),
  // Identical once punctuation and case are stripped.
  medPost("Some Brand New Post!", "bbb", "2026-05-01"),
  // Published to Medium alone.
  medPost("A Medium Only Essay", "ccc", "2026-06-01"),
  // Similar to "Reading Lists" but a different piece: must not pair.
  medPost("Reading List", "ddd", "2024-02-02"),
];

const merged = mergeFeeds(devto, medium, mediumPairs, overrides);
const find = (t) => merged.find((p) => p.title === t);

// 1. The pinned pair wins even though the titles differ.
assert.equal(find("Voicenotes in React Native App").mirror, PINNED_URL);

// 2. A near-identical title pairs itself without a pin.
assert.equal(
  find("Some Brand New Post").mirror,
  "https://medium.com/@oluseyi.ged/bbb",
);

// 3. A Medium-only post gets its own row.
const only = find("A Medium Only Essay");
assert.ok(only, "the Medium-only post should be listed");
assert.equal(only.source, "medium");

// 4. "Reading List" is not "Reading Lists": no pairing, and it stands alone.
assert.equal(find("Reading Lists").mirror, undefined);
assert.ok(find("Reading List"), "a merely similar title must not be swallowed");

// 5. A pinned Medium URL is never reused as some other post's mirror.
assert.equal(find("GraphQl with RTK Query").mirror, mediumPairs["graphql-with-rtk-query-157o"]);
assert.notEqual(find("Some Brand New Post").mirror, PINNED_URL);

// 6. Hand-written tags beat the feed's.
assert.deepEqual(find("GraphQl with RTK Query").tags, ["GraphQL", "Redux"]);
assert.deepEqual(find("Some Brand New Post").tags, ["raw"], "untouched posts keep the feed's tags");

// 7. Newest first.
const dates = merged.map((p) => p.date);
assert.deepEqual(dates, [...dates].sort().reverse(), "posts should be newest first");

// 8. Nothing is lost or duplicated: 4 Dev.to + 2 Medium-only.
assert.equal(merged.length, 6, `expected 6 rows, got ${merged.length}`);
assert.equal(new Set(merged.map((p) => p.href)).size, merged.length, "no duplicates");

console.log(`writing merge: 8 checks passed, ${merged.length} rows`);
