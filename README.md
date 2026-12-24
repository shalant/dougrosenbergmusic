# dougrosenbergmusic

The site for Doug Rosenberg, a Chicago jazz saxophonist, composer and educator: [dougrosenberg.com](https://dougrosenberg.com). It is an Astro **rebuild**, not a migration of the old Blazor code, started as a deliberate exploration: work in Astro again after enjoying it on haxbyte.com, and move away from generic AI-default UI patterns toward custom, considered design.

**Status (2026-12-05):** live on Cloudflare Workers (static assets plus a small Worker for the contact form's email), deployed automatically from `master`. Musician first, web design as the quieter second line (since 2026-10-25). Two themes, dark and light, switched with the channel knob in the nav. Ongoing work happens on feature branches merged into `master` by pull request. See `docs/todolist.md` for what is in flight and `docs/DESIGN_NOTES.md` for the design record.

## What is on the site

- **Hero:** Doug's graded portrait with a drifting haze (still on phones and weak devices), the album title "Better Than TV" as the headline, and a row of the record covers. In the light theme it re-composes as a print on paper. The first home-page visit of the day opens with a **tune-in**: seven test-card bars in the logo colors lift away to reveal the photo (a shader on desktop dark, CSS elsewhere; soft paper inks in light), then a faint wash of the bars settles in behind it. `?tune` replays it. See `docs/hero-tune-in-bell-2026-12-02.md` and `docs/light-tune-in-2026-12-02.md`.
- **Music player:** a play button in the mouth of the saxophone in the hero photo, a player bar that stays while you scroll, and a **"Hear it" track list** in the Recordings section. Three tracks from *Better Than TV* are self-hosted as AAC in `site/public/audio/` (with a low-bandwidth copy for data-saver and slow connections). A play badge on the Better Than TV cover is a fourth control. One audio engine drives them all, fading in and out. On desktop, ribbons pour from the horn into the staff lines while a track plays. See `docs/bell-player-2026-11-22.md`.
- **Recordings, About, Performance history, Career highlights, Press timeline, Gallery, Lessons, Sheet music library, Dev (web design), FAQ, Contact** on one scroll-tracked page, plus separate Press and Eastern Blok pages. On phones the long school and artist lists start short, with a "Show every ..." button; the empty sheet-music viewer offers "Open one at random".
- **Buttons:** brass pills in the light theme (green in dark); the hero's main button is mottled (teal and violet in dark, ink in light) and its colors glide on hover or keyboard focus.
- **Phone smoothness:** the page keeps a documented budget on touch devices (no scroll-linked animation, no endless loops, cheap glow and bell). On computers that keep dropping frames the effects step down in two stages (`?fx=less`, then `?fx=lite`, preview either), and `?off=...` switches single hero layers off for diagnosis (see `site/README.md`).

## If this stops being maintained (written 2026-12-24)

The site keeps running without anyone touching it, and without Claude. It is a static Astro build on Cloudflare; no visitor request calls an AI service. What can still stop it, in order of risk:

1. **The domain lapsing.** Registrar is GoDaddy, paid through 2027-06-19 (checked 2026-11-04; details and the open question of whose GoDaddy account it is are in `career-development/docs/SITE_OPS_REGISTRY.md`). DNS is on Cloudflare. Keep auto-renew on and the registrar's emails going to an inbox that is read.
2. **The Cloudflare account** (hosting, DNS, deploys, the contact form's email routing). Keep its login email current and the 2FA recovery codes outside this laptop.
3. **The contact form's inbox.** Messages go through Cloudflare's own `send_email` binding to a verified destination address (see `site/wrangler.jsonc`). If that inbox changes, re-verify the new address under Email Routing. Each message is also forwarded, best-effort, to `customer-intake-backend`; if that service disappears, the form still works.
4. **The code.** The only copies are GitHub (`shalant/dougrosenbergmusic`) and the laptop. Clone it somewhere else now and then.

How it deploys: a push to `master` triggers the Cloudflare Workers build (root `site/`, `npm run build`, `npx wrangler deploy`). If a build fails, the live site stays on the last good version; it just stops updating.

To change anything later, no Claude is needed: `cd site && npm ci && npm run build`, tests with `npm test` and `npm run test:e2e`. One trap: **after any dependency change, even lockfile-only, run `npm run verify-csp` (and `-- --write` if it fails) and check CI is green before merging.** A stale hash list makes the browser block the site's inline scripts in production while every page still renders (this broke the nav on 2026-12-22; see `docs/todolist.md`). `docs/todolist.md` lists what is in flight and `docs/DESIGN_NOTES.md` the design decisions.

## Structure

- `site/`: the Astro app (`npm run dev` from there). Its own `README.md` covers commands, structure, adding songs and the diagnostic switches.
- `docs/`: design decisions and plans, the style guide (`docs/style-guide.md`, tokens and rules, each with its test), the to-do list, and dated notes for bigger changes (bell player, dark-hero smoothness, hero tune-in, UI assessments).
- `press/`: the press and review index behind the Press page.

## How work is done here

- **Branch, then pull request.** Never commit to `master`. Push a feature branch and open a PR; Doug merges. Cloudflare builds and deploys from `master`, so a merge is a deploy.
- **No commits 8:30am to 5pm CT, Monday to Friday** (Doug's day-job hours). Work and stage freely; hold the commit until after hours or the weekend.
- **Tests before "done":** `npm test` (unit), `npm run lint`, `npm run build` then `npm run verify-csp`, and `npm run test:e2e` from `site/`. Changing any inline script changes its CSP hash; regenerate with `npm run verify-csp -- --write`.
- **Docs travel with the change:** update the relevant doc in the same branch.

## Design intent

Avoid the common AI-generated-site tells (centered hero plus two buttons, glassmorphism and gradient mesh, default system fonts, uniform rounded cards, safe symmetric spacing). Two typefaces only (Fraunces and Work Sans). Decisions recorded as deliberate in the docs are binding: raise them before reversing one.
