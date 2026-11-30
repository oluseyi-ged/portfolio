import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ShippedIcons } from "@/components/ShippedIcons";
import { profile, skills, education } from "@/content/profile";
import { roles, earlier } from "@/content/roles";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.role} in Lagos. Frontend and mobile first, backend second. ${profile.availability}`,
};

export default function AboutPage() {
  return (
    <>
      {/* Inset panel, shaped portrait. */}
      <section className="px-2.5 pt-2.5 md:px-5 md:pt-5">
        <div className="overflow-hidden bg-surface">
          <div className="grid gap-10 p-7 md:grid-cols-12 md:gap-12 md:p-14">
            {/* The statement runs the panel's full width, so it never loses a
                third line to the column beside it. */}
            <h1 className="t-display max-w-[22ch] md:col-span-12">
              I build where money moves
            </h1>

            <div className="md:col-span-7">
              <Link
                href="/contact"
                className="mb-8 inline-flex min-h-12 items-center bg-accent px-6 text-accent-ink transition-transform duration-200 hover:-translate-y-0.5 lg:hidden"
              >
                Get in touch
              </Link>

              <Image
                src="/me/portrait.jpg"
                alt="Oluwaseyi Komolafe"
                width={800}
                height={800}
                priority
                sizes="(max-width: 768px) 86vw, 38vw"
                className="w-[86vw] max-w-none object-cover md:w-[38vw]"
                style={{ clipPath: "ellipse(50% 50% at 50% 50%)" }}
              />
            </div>

            <div className="flex flex-col gap-10 md:col-span-4 md:col-start-9">
              <div>
                <h2 className="t-sub mb-3 font-medium">What I do</h2>
                <p className="t-body text-muted">
                  I have spent more than five years building apps people trust
                  with their money: payments, business banking, crypto wallets
                  and the customer conversations around them. Most of that is
                  React Native and TypeScript, with React and Next.js on the web.
                </p>
              </div>

              <div>
                <h2 className="t-sub mb-3 font-medium">And the backend</h2>
                <p className="t-body text-muted">
                  Second, and junior, and I would rather say so. At Numa I worked
                  in NestJS, building a chat system over WebSockets and handling
                  authentication. It is enough to hold a sensible conversation
                  with the people who own the API, and to take a service on when
                  a team needs it.
                </p>
              </div>

              <Link
                href="/contact"
                className="hidden min-h-12 w-fit items-center bg-accent px-6 text-accent-ink transition-transform duration-200 hover:-translate-y-0.5 lg:inline-flex"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Where he has worked. No dates. */}
      <section className="mx-(--page-x) py-16 md:py-24">
        <Reveal>
          <h2 className="t-head mb-10 max-w-[16ch]">Where I have worked</h2>
        </Reveal>
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {roles.map((r, i) => (
            <li key={r.company}>
              <Reveal delay={Math.min(i * 0.04, 0.2)}>
                <h3 className="t-sub font-medium">
                  {r.company}
                  {r.current && (
                    <span className="t-small ml-2 bg-accent px-2 py-0.5 align-middle text-accent-ink">
                      Currently
                    </span>
                  )}
                </h3>
                <p className="t-small mb-1 text-accent-text">{r.title}</p>
                <p className="t-body text-muted">{r.what}</p>
                {r.caseStudy && (
                  <Link
                    href={`/work#${r.caseStudy}`}
                    className="t-small mt-1 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent-text"
                  >
                    Open the file
                  </Link>
                )}
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <h3 className="t-sub mt-14 mb-5 font-medium">Earlier</h3>
          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {earlier.map((r) => (
              <li key={r.company} className="t-body text-muted">
                <span className="text-ink">{r.company}</span>, {r.what}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Skills, as a field of colour rather than a card grid. */}
      <section className="bg-field py-16 text-field-ink md:py-24">
        <div className="mx-(--page-x)">
          <Reveal>
            <h2 className="t-head mb-10 max-w-[16ch]">What I build with</h2>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.08}>
                <h3 className="t-sub mb-3 font-medium">{group.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="t-small bg-field-ink/10 px-2.5 py-1">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h3 className="t-sub mt-14 mb-5 font-medium">What I have shipped</h3>
            <div className="max-w-md">
              <ShippedIcons />
            </div>
          </Reveal>

          <Reveal>
            <h3 className="t-sub mt-14 mb-2 font-medium">Studied</h3>
            <p className="t-body">
              {education.degree}, {education.school}, {education.place}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
