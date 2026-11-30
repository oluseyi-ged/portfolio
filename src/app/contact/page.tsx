import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ShippedIcons } from "@/components/ShippedIcons";
import { profile, social } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `${profile.availability} Write to ${profile.email}.`,
};

export default function ContactPage() {
  return (
    <section className="bg-field py-12 text-field-ink md:py-16">
      <div className="mx-(--page-x) grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="t-sub mb-6 max-w-[34ch] font-medium">
            Hiring, a contract, or a second pair of hands on something mobile.
            All welcome.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-4 md:col-start-9">
          <Image
            src="/me/portrait.jpg"
            alt="Oluwaseyi Komolafe"
            width={800}
            height={800}
            priority
            sizes="(max-width: 768px) 50vw, 20vw"
            className="w-[50vw] max-w-60 object-cover md:ml-auto md:w-full"
            style={{ clipPath: "ellipse(50% 50% at 50% 50%)" }}
          />
        </Reveal>
      </div>

      {/* The address, as display type, running the width of the page. */}
      <Reveal delay={0.12}>
        <h1
          className="mx-(--page-x) py-10 leading-[0.95] tracking-tight md:py-14"
          style={{ fontSize: "clamp(2rem, 8.2vw, 7rem)" }}
        >
          <a
            href={`mailto:${profile.email}`}
            className="block transition-colors hover:text-accent-text"
          >
            oluseyi.ged
            <wbr />
            @gmail.com
          </a>
        </h1>
      </Reveal>

      <div className="mx-(--page-x) grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="t-body font-medium">
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="transition-colors hover:text-accent-text"
            >
              {profile.phone}
            </a>
          </p>
          <Reveal delay={0.04}>
            <p className="t-body">
              {profile.location} · {profile.timezone}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="t-body max-w-[40ch] opacity-80">
              {profile.availability}
            </p>
          </Reveal>

          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="t-body inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition-colors hover:text-accent-text"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-5 md:col-start-8">
          <h2 className="t-sub mb-4 font-medium">What I have shipped</h2>
          <ShippedIcons />
        </Reveal>
      </div>
    </section>
  );
}
