import Link from "next/link";
import { HeroStrip } from "@/components/HeroStrip";
import { Cabinet } from "@/components/Cabinet";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/content/profile";
import { roles } from "@/content/roles";

export default function Home() {
  return (
    <>
      {/* Lit strip, four corners. The row is the one loud moment. */}
      <section className="flex min-h-[calc(100svh-6.5rem)] flex-col justify-start gap-7 py-6 md:min-h-[calc(100svh-4.5rem)] md:justify-between md:gap-0 md:py-10">
        {/* Hidden on a phone: the nav already carries the name and the sentence
            under the headline already says the role, so on a small screen this
            row is two lines of repetition above the one thing worth reading. */}
        <div className="mx-(--page-x) hidden items-baseline justify-between gap-6 md:flex">
          <p className="t-small font-medium">
            {profile.name}, {profile.role.toLowerCase()}
          </p>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="t-small hidden text-muted transition-colors hover:text-accent-text sm:inline"
          >
            GitHub
          </a>
        </div>

        <HeroStrip />

        <div className="mx-(--page-x) flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <h1 className="t-display max-w-[14ch]">{profile.line}</h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="t-body mt-6 max-w-[46ch] text-muted md:mt-8">
                {profile.blurb}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.24}>
            <Link
              href="/work"
              className="inline-flex min-h-12 shrink-0 items-center bg-accent px-6 text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              Open the cabinet
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The cabinet itself, the page's spine. */}
      <section className="py-16 md:py-28">
        <Reveal>
          <h2 className="t-head mx-(--page-x) mb-3 max-w-[18ch]">
            Six files, shipped
          </h2>
          <p className="t-body mx-(--page-x) mb-10 max-w-[52ch] text-muted">
            Banking, payments and customer conversations, for clients in Lagos and
            London. Pull a tab to open the file.
          </p>
        </Reveal>
        <Cabinet />
      </section>

      {/* Where he has worked, no dates. */}
      <section className="mx-(--page-x) py-16 md:py-28">
        <Reveal>
          <h2 className="t-head mb-10 max-w-[16ch]">Who I have built for</h2>
        </Reveal>
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r, i) => (
            <li key={r.company}>
              <Reveal delay={i * 0.05}>
                <h3 className="t-sub font-medium">{r.company}</h3>
                <p className="t-small mb-1 text-accent-text">{r.title}</p>
                <p className="t-body text-muted">{r.what}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <Link
            href="/about"
            className="t-body mt-10 inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition-colors hover:text-accent-text"
          >
            More about how I work
          </Link>
        </Reveal>
      </section>
    </>
  );
}
