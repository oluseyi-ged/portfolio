import { profile, social } from "@/content/profile";

/** A single quiet line: what this is, the links, where. No columns, no rule. */
export function SiteFooter() {
  return (
    <footer className="mx-(--page-x) grid gap-3 py-12 md:grid-cols-[1fr_auto_1fr] md:items-baseline md:py-16">
      <p className="t-small text-muted">Frontend and mobile, Lagos</p>

      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {social.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              className="t-small text-ink transition-colors hover:text-accent-text"
              target="_blank"
              rel="noreferrer noopener"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>

      <p className="t-small text-muted md:text-right">
        {profile.location} · {profile.timezone}
      </p>
    </footer>
  );
}
