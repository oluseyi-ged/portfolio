import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { formatDate } from "@/content/writing";
import { getPosts } from "@/lib/writing";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Posts on React Native, Redux Toolkit, iOS build errors and the small problems that eat an afternoon.",
};

export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <section className="py-12 md:py-20">
      <div className="mx-(--page-x) mb-14 grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <h1 className="t-display mb-5 max-w-[12ch]">Writing</h1>
          <p className="t-sub max-w-[40ch]">
            Notes on React Native, Redux and the small problems that eat an
            afternoon, written down so the next person loses less of one.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="t-body mb-4 text-muted">
            Published on Dev.to, several mirrored on Medium.
          </p>
          <a
            href={profile.links.devto}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-12 items-center bg-accent px-6 text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Read on Dev.to
          </a>
        </Reveal>
      </div>

      {/* A line-up at one type size: the fixed column starts do the organising. */}
      <ul className="mx-(--page-x)">
        {posts.map((post, i) => (
          <li key={post.href}>
            <Reveal delay={Math.min(i * 0.03, 0.18)}>
              <article className="py-6">
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group grid gap-x-6 gap-y-3 md:grid-cols-12 md:items-start"
                >
                  {post.cover ? (
                    <Image
                      src={post.cover}
                      alt=""
                      width={1000}
                      height={420}
                      sizes="(max-width: 768px) 100vw, 26vw"
                      className="aspect-1000/420 w-full object-cover md:col-span-3"
                    />
                  ) : (
                    <span className="aspect-1000/420 w-full bg-surface md:col-span-3" />
                  )}

                  <div className="md:col-span-4">
                    <h2 className="t-sub transition-colors group-hover:text-accent-text">
                      {post.title}
                    </h2>
                    <p className="t-body mt-1 max-w-[58ch] text-muted">
                      {post.excerpt}
                    </p>
                  </div>

                  <p className="t-small text-muted md:col-span-2">
                    {post.tags.join(", ")}
                  </p>
                  <p className="t-small text-muted md:col-span-2">
                    {post.minutes} min read
                  </p>
                  <p className="t-small tabular-nums text-muted md:col-span-1 md:text-right">
                    {formatDate(post.date)}
                  </p>
                </a>

                {post.mirror && (
                  <a
                    href={post.mirror}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="t-small inline-flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-accent-text md:ml-[26%]"
                  >
                    Also on Medium
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
