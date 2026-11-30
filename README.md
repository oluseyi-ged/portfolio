# Portfolio — Oluwaseyi Komolafe

Next.js (App Router) + TypeScript + Tailwind v4 + Motion. Deploys to Vercel with
no configuration.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build + type check
npm run lint
```

## Editing the content

Every word on the site lives in `src/content/`. Nothing else needs touching to
change copy.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, hero line, contact details, links, skills, education |
| `work.ts` | The six case-study folders: role, body, metrics, stack, store links, screenshots |
| `roles.ts` | Every employer, role and what you built. `current: true` marks the current one |
| `playground.ts` | Ghost, DeckPlan, Selah, the deep-link library |
| `writing.ts` | Writing *corrections* only. The posts themselves are fetched live |
| `strip.ts` | The row of files that crosses the first screen |

### Writing is live

The Writing page fetches Dev.to and Medium every hour, so a new post appears
without a redeploy. Dev.to is canonical; a Medium post that also exists there
becomes that post's "Also on Medium" link, and a Medium-only post gets its own
row.

`src/content/writing.ts` holds only what the feeds cannot know or get wrong:

- `overrides` — Dev.to's tags are wrong on a few posts ("Highlight Text in
  React Native" is tagged streaming/watchlist). Anything not listed uses the
  feed as-is, so new posts need no edit.
- `mediumPairs` — the known Dev.to/Medium pairings. Titles drift between
  platforms, so these are pinned by hand; loose matching would risk pairing two
  different posts.
- `fallbackPosts` — shown only if both feeds are unreachable.

`npm run check:writing` tests the merge offline. Medium's RSS only returns your
latest ~10 posts, which is a Medium limitation.

Two rules the content files are built around:

- **Metrics only come from the CV.** Never add a number you cannot point at.
- **No dates anywhere.** This is a portfolio, not a CV. Roles show the company,
  the role and what was built.

## Images

- `public/work/` — App Store screenshots, pulled from each app's live listing.
- `public/icons/` — the real App Store icons.
- `public/play/` — Ghost (cropped out of its browser frame; the past-meetings
  shot has its real transcript titles blurred), Selah, DeckPlan.
- `public/writing/` — each post's own Dev.to cover.
- `public/me/` — the portrait.

## Design

The direction is "the dark room": one field top to bottom and, in it, lit
things. Folder tabs are the signature of the Work section. Tokens live at the
top of `src/app/globals.css` — one ground, one ink, one accent (poppy red, on
the live thing), powder blue as the field colour of an open folder. Light and
dark both ship; the toggle defaults to the system setting and only stores a
choice once someone makes one.

`accent` is the fill colour and `accent-text` the readable tint for small text,
which differ because poppy red cannot pass contrast both on paper and on black.
Use `bg-accent` + `text-accent-ink` for fills and `text-accent-text` for type.

Base element styles must stay inside `@layer base`, or they outrank Tailwind's
utilities and silently win.

## Before launch

- `NEXT_PUBLIC_SITE_URL` only needs setting once there is a custom domain. On
  Vercel the site derives its own URL from `VERCEL_PROJECT_PRODUCTION_URL`, so
  OG tags and canonicals are right with nothing configured.
- Update the CV PDF to drop "DevOps" before linking it from the site.
- Update the GitHub profile website field, which still points at the dead
  `bit.ly/roythedeveloper`.
