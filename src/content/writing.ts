/**
 * Writing: the hand-held part.
 *
 * The posts themselves are fetched live from Dev.to and Medium (see
 * `src/lib/writing.ts`). This file holds only what a feed cannot know or gets
 * wrong, plus a fallback list so the page is never empty on a cold build.
 */

export type Post = {
  title: string;
  /** ISO date. Shown as "Jan 2025". Never invent one. */
  date: string;
  href: string;
  mirror?: string;
  excerpt: string;
  minutes: number;
  tags: string[];
  /** The post's own cover image, served by the platform that hosts it. */
  cover?: string;
  source: "devto" | "medium";
};

/**
 * Corrections, keyed by Dev.to slug. Dev.to's own tags are wrong on a few:
 * "Highlight Text in React Native" is tagged streaming/watchlist, and
 * "GraphQl with RTK Query" is tagged cryptocurrency/blockchain. Anything not
 * listed here is used exactly as the feed returns it.
 */
export const overrides: Record<string, Partial<Post>> = {
  "no-copilot-no-problem-get-free-ai-in-vscode-now-1a1g": {
    tags: ["VS Code", "Tooling"],
  },
  "how-to-build-a-centered-input-field-for-amounts-in-react-native-583d": {
    tags: ["React Native", "Fintech"],
  },
  "value-is-unavailable-introduced-in-ios-120-xcode-error-in-react-native-37l9":
    {
      tags: ["React Native", "iOS"],
      excerpt:
        "When working with React Native on iOS, you might hit an error about a value being unavailable before iOS 12. Here is what causes it and how to clear it.",
    },
  "mastering-inactivity-logout-in-react-native-2hk3": {
    tags: ["React Native", "Security"],
    excerpt:
      "Logging a user out after a spell of inactivity is a requirement in every banking app. Here is a way to do it that survives backgrounding.",
  },
  "voicenotes-in-react-native-app-5890": {
    tags: ["React Native", "Audio"],
    excerpt:
      "Adding voice recording and playback to a React Native app, from permissions through to the waveform.",
  },
  "redux-toolkit-better-than-realm-database-2g48": {
    tags: ["Redux", "React Native"],
  },
  "highlight-text-in-react-native-but-with-a-twist-2nic": {
    tags: ["React Native", "UI"],
    excerpt:
      "I came across this problem and thought it worth sharing once I got past it: highlighting matched text without breaking the layout around it.",
  },
  "graphql-with-rtk-query-157o": {
    tags: ["GraphQL", "Redux"],
    excerpt:
      "RTK Query and fetchBaseQuery are a pleasure for REST APIs. Here is how to point the same machinery at a GraphQL endpoint.",
  },
  "get-data-from-store-for-rtk-queries-5boe": {
    tags: ["Redux", "React"],
    excerpt:
      "Redux took me a while to warm to. This is the pattern that made reading from the store inside a query click.",
  },
  "chrome-devtools-port-forwarding-allows-localhost-urls-to-work-on-mobile-3kmo":
    {
      tags: ["DevTools", "Debugging"],
    },
};

/**
 * Dev.to slug to Medium URL, pinned by hand. The titles differ enough between
 * platforms that matching them loosely would risk pairing two different posts:
 * "Voicenotes in React Native App" is "Voice Recording and Playback in React
 * Native App" on Medium. Anything not pinned pairs only on a near-exact title
 * match, and is otherwise listed on its own.
 */
export const mediumPairs: Record<string, string> = {
  "no-copilot-no-problem-get-free-ai-in-vscode-now-1a1g":
    "https://medium.com/@oluseyi.ged/tired-of-relying-on-paid-tools-like-copilot-cursor-ai-or-chatgpt-e14fce7547fe",
  "how-to-build-a-centered-input-field-for-amounts-in-react-native-583d":
    "https://medium.com/@oluseyi.ged/how-to-build-a-centered-input-field-for-amounts-in-react-native-c5bf3a9633b4",
  "value-is-unavailable-introduced-in-ios-120-xcode-error-in-react-native-37l9":
    "https://medium.com/@oluseyi.ged/value-is-unavailable-introduced-in-ios-12-0-45ac35bc3884",
  "mastering-inactivity-logout-in-react-native-2hk3":
    "https://medium.com/@oluseyi.ged/mastering-inactivity-logout-in-react-native-d07ed202a6b5",
  "voicenotes-in-react-native-app-5890":
    "https://medium.com/@oluseyi.ged/voice-recording-and-playback-in-react-native-app-2a7bc822e346",
  "redux-toolkit-better-than-realm-database-2g48":
    "https://medium.com/@oluseyi.ged/redux-toolkit-better-than-realm-database-21ac71442ad4",
  "graphql-with-rtk-query-157o":
    "https://medium.com/@oluseyi.ged/i-am-a-huge-fan-of-the-rtkquery-and-how-it-works-with-the-fetchbasequery-for-calling-rest-apis-but-b555eb29f4e7",
};

/** Shown only if both feeds fail, so the page is never blank. */
export const fallbackPosts: Post[] = [
  {
    title: "No Copilot? No Problem! Get Free AI in VSCode Now",
    date: "2025-01-13",
    href: "https://dev.to/royged/no-copilot-no-problem-get-free-ai-in-vscode-now-1a1g",
    excerpt:
      "Tired of relying on paid tools like Copilot, Cursor AI, or ChatGPT? Here's how you can integrate a free AI assistant directly into VSCode.",
    minutes: 2,
    tags: ["VS Code", "Tooling"],
    source: "devto",
  },
  {
    title: "How to Build a Centered Input Field for Amounts in React Native",
    date: "2025-01-07",
    href: "https://dev.to/royged/how-to-build-a-centered-input-field-for-amounts-in-react-native-583d",
    excerpt:
      "A clean, centered input field for entering amounts is a small but significant part of any financial app.",
    minutes: 3,
    tags: ["React Native", "Fintech"],
    source: "devto",
  },
  {
    title: "Mastering Inactivity Logout in React Native",
    date: "2024-01-21",
    href: "https://dev.to/royged/mastering-inactivity-logout-in-react-native-2hk3",
    excerpt:
      "Logging a user out after a spell of inactivity is a requirement in every banking app. Here is a way to do it that survives backgrounding.",
    minutes: 2,
    tags: ["React Native", "Security"],
    source: "devto",
  },
];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
