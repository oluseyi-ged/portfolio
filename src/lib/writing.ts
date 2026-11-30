import { cacheLife } from "next/cache";
import { mergeFeeds } from "@/lib/merge-writing";
import {
  fallbackPosts,
  mediumPairs,
  overrides,
  type Post,
} from "@/content/writing";

const DEVTO = "https://dev.to/api/articles?username=royged&per_page=100";
const MEDIUM = "https://medium.com/feed/@oluseyi.ged";

type DevtoArticle = {
  title: string;
  description: string;
  url: string;
  published_at: string;
  cover_image: string | null;
  reading_time_minutes: number;
  tag_list: string[] | string;
};

const titleCase = (tag: string) =>
  tag.charAt(0).toUpperCase() + tag.slice(1);

function parseDevto(articles: DevtoArticle[]): Post[] {
  return articles.map((a) => {
    const tags = Array.isArray(a.tag_list)
      ? a.tag_list
      : String(a.tag_list || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);

    return {
      title: a.title,
      date: a.published_at.slice(0, 10),
      href: a.url,
      excerpt: (a.description || "").trim(),
      minutes: a.reading_time_minutes || 1,
      tags: tags.slice(0, 2).map(titleCase),
      cover: a.cover_image ?? undefined,
      source: "devto" as const,
    };
  });
}

const tag = (block: string, name: string) => {
  const m = new RegExp(`<${name}>([\\s\\S]*?)</${name}>`).exec(block);
  if (!m) return "";
  return m[1].replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
};

/** Medium has no API, only this feed, and it returns the latest ~10 posts. */
function parseMedium(xml: string): Post[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

  return items.map((item) => {
    const body = tag(item, "content:encoded");
    const words = body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean);
    const cover = /<img[^>]+src="([^"]+)"/.exec(body)?.[1];
    const categories = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)]
      .map((m) => m[1].replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim())
      .filter(Boolean);

    const published = tag(item, "pubDate");

    return {
      title: tag(item, "title"),
      date: new Date(published).toISOString().slice(0, 10),
      href: tag(item, "link").split("?")[0],
      excerpt: words.slice(0, 32).join(" ") + (words.length > 32 ? "…" : ""),
      minutes: Math.max(1, Math.round(words.length / 200)),
      tags: categories.slice(0, 2).map(titleCase),
      cover,
      source: "medium" as const,
    };
  });
}

async function get(url: string) {
  const res = await fetch(url, {
    headers: { "user-agent": "oluwaseyi-portfolio" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res;
}

/**
 * Both feeds, merged. Dev.to is canonical because it holds the whole archive;
 * a Medium post that also exists there becomes that post's `mirror` link, and
 * one that does not is listed on its own.
 *
 * Cached for five minutes, so a new post appears without a redeploy. An hour
 * was too long to wait to see something you just published, and the feeds are
 * cheap: at most one request each per five minutes however busy the page is.
 *
 * Revalidation is triggered by a request, so the first visit after the window
 * is served the previous list while the new one is fetched behind it.
 *
 * If a feed is unreachable the other still renders, and if both fail the
 * fallback list does.
 */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });

  const [devtoResult, mediumResult] = await Promise.allSettled([
    get(DEVTO).then((r) => r.json() as Promise<DevtoArticle[]>),
    get(MEDIUM).then((r) => r.text()),
  ]);

  const devto =
    devtoResult.status === "fulfilled" ? parseDevto(devtoResult.value) : [];
  const medium =
    mediumResult.status === "fulfilled" ? parseMedium(mediumResult.value) : [];

  if (!devto.length && !medium.length) return fallbackPosts;

  return mergeFeeds(devto, medium, mediumPairs, overrides);
}
