# Audit

Audited on 2026-12-06 at commit `bd26b82`. Line numbers refer to that commit. Every file in the repo was read except the generated `package-lock.json`.

## Baseline

| Check | Result |
|---|---|
| `npm run lint` | passes |
| `npx tsc --noEmit` | passes |
| `npm run build` | passes, even when the TMDB request fails |
| Tests, CI | none |
| `npm audit` | 14 packages affected: 3 critical, 9 high, 2 moderate |
| Secrets in git history | none found: no `.env` file was ever committed, and no key-shaped string appears in any diff outside the lockfile |

## Findings

| # | File:line | Issue | Severity | Proposed fix | Status |
|---|---|---|---|---|---|
| 1 | `app/globals.css:1-3` | The file uses Tailwind v3 directives, but v4 is installed. The theme and base styles are never loaded, so classes such as `bg-red-500`, `text-5xl` and `rounded-2xl` are not generated. The live site is almost unstyled. | High | Replace the three lines with `@import "tailwindcss";`. | Fixed |
| 2 | `package.json:14` | `next` 15.5.9 has 35 known advisories, 3 of them critical (remote code execution). Not all apply: this app has no middleware, server actions or `next/image`. | High | Upgrade to 15.5.29 (same minor version), with `eslint-config-next` to match. | Fixed |
| 3 | `lib/tmdb.ts:33-36`, `components/MovieStack.tsx:43` | A failed TMDB request returns an empty list, which renders "All Done! You've rated all the movies". | High | Show an error with a retry link when there are no movies. | Fixed |
| 4 | `app/page.tsx:4-5` | The page is prerendered at build time. The movie list is frozen until the next deploy, and a TMDB failure during a build would be deployed as the finished-game screen from finding 3. | High | Render per request and cache the TMDB response for an hour. | Fixed |
| 5 | `lib/matchCalculator.ts:11-36,55-63` | The four "users" are hardcoded and their likes come from `Math.random()`. Every match percentage is noise and changes on "Start Over", but the UI presents it as real. | High | Label the results as a demo now. Replace them in Phase 3. | Labelled as a demo; replacement is Phase 3 |
| 6 | `README.md:3,9` | Claims "AI-powered recommendations", "social matching" and compatibility "with other users". None of these exist. | High | Describe only what the code does. | Fixed |
| 7 | `lib/tmdb.ts:1` | The TMDB key has a `NEXT_PUBLIC_` name, which tells Next.js to inline it into browser code. It does not leak today: a build with a dummy key put it in no browser file, because the only use is tree-shaken out. One client-side use of that constant would publish it. | Medium | Rename to the server-only `TMDB_API_KEY`. | Fixed |
| 8 | `components/MovieCard.tsx:27,31`, `components/MovieStack.tsx:24-34` | A drag reports its swipe 200 ms late, from a stale closure, while the buttons stay active. Dragging right and then pressing the pass button within 200 ms puts one movie in both lists. | Medium | Lock the card while it exits and use functional updates. These must land together: functional updates alone would make the late swipe skip the next movie. | Fixed |
| 9 | `components/MovieCard.tsx:82-87` | The cards behind the top one can also be dragged. Swiping one moves it off screen without counting it, so it is still off screen when it becomes the top card. | Medium | `drag={isTopCard}`. | Fixed |
| 10 | `lib/matchCalculator.ts:38-52` | The score ignores passes and divides by the longer list of likes, so lists of different lengths cap it. Liking all 20 movies scores at most 50% against a profile with 10 likes. | Medium | Compare likes and passes on the movies both people rated. | Fixed |
| 11 | `lib/matchCalculator.ts:59-61` | `.slice(0, 10)` after a 50% filter favours movies early in the list. | Low | Goes away when the mock users do. | Fixed |
| 12 | `lib/tmdb.ts:40` | Movies without a poster use `/placeholder-movie.png`, which is not in `public/`, so they show a broken image. | Medium | Add a placeholder image. | Fixed |
| 13 | `components/MovieCard.tsx:116` | The release year is parsed as UTC and read in local time. A movie released on 1 January shows the previous year in US time zones, and the server and browser can disagree (hydration mismatch). A missing date shows `NaN`. | Medium | Use the first four characters of `release_date`. | Fixed |
| 14 | `components/MovieStack.tsx:138-149` | The like and pass buttons contain only an icon and have no accessible name. There is no keyboard shortcut for swiping. | Medium | Add `aria-label`s and left/right arrow keys. | Fixed |
| 15 | repo | No tests and no CI. | Medium | Vitest for scoring and swipe state; GitHub Actions for lint, types, tests and build. | Fixed |
| 16 | `package-lock.json` | Thirteen transitive packages have advisories. Most are build or lint tools, not code that runs in production. | Medium | `npm audit fix` (no major upgrades). | Fixed, except `postcss` inside Next.js, which needs Next 16 |
| 17 | `lib/matchCalculator.ts:32` | A mock user has the name of a real actress, Emma Watson. | Low | Rename. | Fixed |
| 18 | `lib/tmdb.ts:21-25` | Only the first page of popular movies (20) is ever loaded. | Low | Load more pages. | Fixed |
| 19 | `app/layout.tsx:15-18` | The tab title is "Create Next App" and the description is the template's. | Low | Set real metadata. | Fixed |
| 20 | `README.md:34-46` | The clone line is `[your-repo-url]`, the code block is never closed, and there is no screenshot. | Low | Fix all three. | Fixed |
| 21 | `app/`, `README.md` | TMDB's API terms ask for an attribution notice. There is none in the app. | Low | Add the notice to a footer. | Fixed |
| 22 | `public/*.svg` | Five template SVGs are unused. | Low | Delete them. | Fixed |
| 23 | `eslint.config.mjs:26` | `no-explicit-any` is turned off, but the code has no `any`. | Low | Remove the override. | Fixed |
