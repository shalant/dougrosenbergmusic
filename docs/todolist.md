# Todo List

**Current work is in "Open now" below.** The site is live at https://dougrosenberg.com.

This project is also the reference build behind `career-development/projects/SITE_BUILD_CHECKLIST.md`
and `career-development/docs/SITE_QUALITY_CHECKLIST.md` — those two are the master checklists (living
docs, updated centrally when a new practice surfaces). This file doesn't duplicate them; it tracks
this project's own custom items and where it stands against them.

## Open now (checked 2026-12-13)

This is the only checklist of open work. The dated sections below are history and detail.

**Needs Doug**
- [ ] **The "Chicago Tribune" quote on the live site has no located source** (`About.astro`).
      Find the article, remove the quote or reword the citation.
- [ ] Real-device check: scrolling on cellular, bell player (silent switch, lock screen,
      Save-Data), type and motion on an iPhone or Mac, haze smoothness, battery and frame rate.
- [ ] Decide: the floating "now playing" chips; `worksFor` in the schema; one headline across
      both sites; music or dev services as the primary goal; non-name searches to target; whether
      sheet-music PDFs should rank; this repo as a client case study.
- [ ] Turn on branch protection for `master` (confirmed off 2026-12-13).
- [ ] Source files for the 7 missing sheet-music pieces (`TODO.md`).
- [ ] Tell Goran and the other members about `/easternblok` (not recorded as done), and fill in
      missing show cities and calendar gaps.
- [ ] Align profiles, claim MusicBrainz and Discogs (`docs/entity-consistency-checklist.md`), then
      share the band pages and ask for links from pages that name Doug.
- [ ] Search Console: checked 2026-12-22 (Google and Bing, see the SEO section below). Nothing
      to fix on the site; the 404, 5xx and noindex groups are stale crawl results waiting on
      Google's re-crawl. Next: re-check in mid-January, and decide whether sheet-music PDFs
      should rank (they drive most of the search traffic).
- [ ] Monitoring: decide on a Cloudflare error-rate alert for the contact Worker.

**Claude can do when asked**
- [x] **Mobile speed: resolved as a measurement problem (2026-12-15).** PageSpeed Insights on
      the live site (Google's hardware, Moto G Power, slow 4G, Lighthouse 13.8.0, 22:45 CST):
      mobile performance 100, FCP 1.2s, LCP 1.2s, TBT 0ms, CLS 0, Speed Index 2.4s;
      accessibility, best practices and SEO also 100. No field data yet ("No Data").
      Local Lighthouse on Doug's laptop is **not a reliable baseline**: runs split at random
      into a fast mode (about 95, LCP 2.3s) and a slow mode (about 55, LCP 3.9s, TBT 1-9s,
      one unattributable ~2.8s main-thread task). That held with the SVG smoke filters removed,
      the title smoke removed, both, and `/?off=all` (every hero layer off), so the hero effects
      are not the cause and were left alone. About half of about 20 runs on the USB dock were
      slow; on the laptop's own charger 2 of 6 were slow and one degraded, so the dock makes it
      worse but is not the whole cause (background load, Defender, or thermals are suspects).
      **Use PageSpeed Insights, not local Lighthouse, for speed numbers.** The earlier figures
      above (85-92) were fast-mode runs and were never a stable baseline. PSI still lists small
      savings: render-blocking CSS ~150 ms, image delivery ~74 KiB, cache lifetimes ~24 KiB,
      legacy JavaScript ~21 KiB; none is needed at a score of 100. The first-visit tune-in was
      not separately tested.
      **Decision (Doug, 2026-12-15): add no extra motion on mobile.** A score of 100 measures
      one page load, not scrolling or battery, and the phone cuts in `HeroGraded.astro` (no
      photo drift, hue blobs, haze, title smoke or scanlines on touch devices) are deliberate,
      from real stutter on a Galaxy S21 in Firefox (2026-11-22). Treat them as binding; if
      mobile motion is revisited, use only `transform` and `opacity`, nothing that repaints,
      and check it on a real phone first.
- [x] Served the Recordings covers and About photo as right-sized WebP, and fixed the track
      buttons' `label-content-name-mismatch` (2026-12-13, branch `images-a11y-2026-12-13`). Run
      `node scripts/bake-photo-grades.mjs` after changing a cover or that photo.
- [x] `npm audit` (2026-12-22, branch `npm-audit-2026-12-22`): ran the non-breaking
      `npm audit fix` (lockfile only, `package.json` untouched). 33 findings fell to 26 and the
      critical `cross-spawn` one (dev only) is gone. Build, 128 unit tests, `astro check` and the
      full browser run (528 passed, 56 skipped, 0 failed) pass. **Left open on purpose:**
      (1) production, 5 (3 moderate, 2 high), all one chain `astro > svgo > css-select >
      css-what/domutils`, which Astro runs at build time on a static site; no visitor's request
      reaches it. npm's only offered fix is `astro@5.15.9`, a downgrade from 7.x, so it is not
      taken; re-run the audit after Astro's next releases. (2) dev, 21 more, nearly all under
      `@lhci/cli` (fix needs 0.14 to 0.18, a major bump) and not worth it while local Lighthouse
      is an unreliable baseline (see "Mobile speed" above).
- [x] **Live bug from that audit fix, repaired 2026-12-23** (branch `fix-csp-hashes-2026-12-23`):
      the lockfile bump moved Astro's compiler, which changed two inline scripts' output, so their
      sha256 hashes no longer matched `public/_headers` and the CSP blocked them in production
      (nav links stopped working after switching theme in the footer; Doug saw it live). CI's
      `verify-csp` step failed on the merge, but the PR was merged without checking CI, and the
      local pre-merge run covered build, unit and browser tests but not `npm run verify-csp`.
      Fixed with `npm run verify-csp -- --write`. **Rule from this:** after any dependency change
      (even lockfile-only), run `npm run verify-csp` and check CI is green before merging.
- [x] Full browser run: use `npx playwright test --workers=3` on this laptop. 2026-12-13: 523
      passed, 55 skipped, no failures (one run; the default worker count timed out on 2026-12-12).
- [ ] Press research leads and Wayback `archiveUrl`s (see the 2026-10-04 and 10-05 sections).
- [ ] Move the `press-archive` backup to private Azure Blob. Stopgap zip from 2026-11-24 is in
      OneDrive and is older than any later additions.
- [ ] Dev site (its own repo): per-post FAQs, question-led articles, recheck its 404 validation.
- [ ] Ongoing: keep facts and `dateModified` fresh; check AI-assistant and search mentions monthly.

## Stale browser tests (2026-12-12)

- [x] **Fixed two tests that failed even when run alone** (branch `fix-contact-portrait-test-2026-12-12`).
      `right-half.spec.ts` still expected the Contact portrait at 4:5, which was dropped on
      2026-12-05; `theme.spec.ts` read the phone menu's theme switch after the press had closed
      the menu (since 2026-11-22). Site code is unchanged.
- *(Open: tracked under "Open now".)* **The full run times out under load on this laptop.** 2026-12-12, default workers: 13
      failed; with `--workers=1` 12 of them passed (the 13th was the menu test above). Try
      `--workers=3`.

## Analytics check (2026-12-08)

- [x] **Stopped scroll from adding Cloudflare page views** (branch `cf-beacon-spa-off-2026-12-08`).
      `StaffNav.astro` rewrites the address with `replaceState` as sections scroll by, and the
      beacon's SPA tracking counted those changes (11 page views from one Android Firefox, 11
      referred by dougrosenberg.com, path `/`). The beacon now gets `spa: false`; added a test in
      `analytics-loader.test.js`. Page views recorded before this deploys are inflated, so compare
      visits, not page views, across that date. After deploying, scroll the live page once and
      confirm Cloudflare adds one page view.
- [x] **Removed GA4** (2026-12-12, branch `remove-ga4-2026-12-12`). `G-BGSJ1FWPTF` had no data
      in the property "doug rosenberg music" (551764190) although the live site sent hits that
      Google accepted (204). They were consent denied (`gcs=G100`) with no way to grant consent.
      Likely cause, not proved: Google uses such pings only for modeling, which needs far more
      traffic than this site has. Removed the tag, the `cta_click`, `generate_lead` and
      `sheet_music_download` events, and the Google hosts in the CSP. Don't re-add it without a
      consent decision.
- [x] **Scroll check on the live site** (2026-12-12): scrolling all 13 sections sent one
      Cloudflare reporting request, and the dashboard showed one page view at that time. Last 24
      hours, bots excluded: 4 page views, 4 visits. Page views from before the 2026-12-08 fix are
      inflated, so compare visits across that date.
- Where the stats are: Cloudflare > Web Analytics > `dougrosenbergmusic.doug-rosenberg.workers.dev`
  (the beacon token belongs to that entry; its hosts are `dougrosenberg.com` and `www`). The
  separate `dougrosenberg.com` entry shows 0, so don't read it as no traffic.
- [x] *Obsolete (checked 2026-12-13): nothing is sent to GA4 any more.* **GA4 property cleanup (Doug).** The "Internal Traffic" filter was left Inactive on
      2026-12-08. It no longer matters for this site now that nothing is sent.
- Cloudflare, 30 days to 2026-12-08, bots excluded: 270 visits (US 220, China 30; 260 direct, 10
  from github.com; 180 mobile). Some are Doug's own visits.

## PageSpeed Insights, live site (2026-11-25)

Doug ran pagespeed.web.dev on `https://dougrosenberg.com/` (about 1:40pm CT, Lighthouse 13.6.0).
One run each, no real-user field data ("No Data").

| | Mobile | Desktop |
|---|---|---|
| Performance | 76 | 96 |
| Accessibility / Best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| FCP | 1.1s | 0.3s |
| LCP | 4.7s | 1.2s |
| TBT | 220ms | 110ms |
| CLS | 0 | 0 |
| Speed Index | 4.4s | 0.8s |

Mobile is well above the "something in the 50s" predicted in the 2026-09-15 note below.

- *(Open: tracked under "Open now".)* **Mobile LCP is 4.7s** (Google's "good" is 2.5s or less). Reported savings, mobile: images
      308 KiB, unused JavaScript 74 KiB, cache lifetimes 45 KiB, legacy JavaScript 21 KiB,
      render-blocking requests 400ms.
      - **Investigated 2026-11-25** (local Lighthouse 12.1.0, mobile, against the live site; three
        runs per variant). The LCP element is the hero headline (`h1.hero__title`), not the photo.
        Blocking `gtag.js` (179 KB) took simulated LCP from 6.4-6.8s to 3.6-3.8s. Blocking the
        off-screen images or the italic font made no clear difference. The same batch ran slower
        than a first single run (4.7s), so compare within a batch only.
      - The headline registers as LCP at about 2.2s unthrottled, well after first paint (about
        0.9s). Likely its entrance animations (fade-up, "TV" flicker), but local A/B runs were too
        noisy to confirm. A late LCP lets `gtag.js` count against it in the simulation.
      - With real (devtools) throttling: LCP about 3.7s, first paint about 3.5s. So first paint is
        a second problem, not yet investigated.
      - **Fixed 2026-11-26 (branch `defer-gtag-2026-11-26`):** `gtag.js` now loads on the first
        interaction, or 3.5s after load. On a local build served under a non-localhost name, mobile
        score went from 70-79 to 93-95 and simulated LCP from 5.4-5.9s to 2.7-2.8s. Part of the gain
        is that the test ends before the script is requested. Trade-off: a visit under about 4s with
        no interaction isn't counted by GA4 (Cloudflare Web Analytics still loads at once).
      - dougrosenbergdev's idle-after-load loader was tried first and changed nothing here: idle
        came at about 0.7s, before the headline paints at about 1.9s.
- [x] *Done (checked 2026-12-13): Lighthouse re-run 2026-12-13; the GA4 half no longer applies.* After merge and deploy: re-run pagespeed.web.dev, and check GA4 still records visits.

### Trimming load animations one at a time (started 2026-11-26)

Live after PR #154 (`gtag.js` delay), 2026-11-26 about 9:35pm CT: desktop 100 (LCP 0.6s); mobile 83
(LCP 4.4s, headline render delay about 4.1s) on one run and 96 (LCP 2.7s) on the next. Doug's plan:
remove the least interesting animations one by one and measure each.

- [x] **Step 1: name and headline fade-up off at 1024px and below** (branch
      `hero-no-fade-mobile-2026-11-26`; desktop keeps it, TV flicker stays). Local build, light
      theme, simulated mobile, nine runs each: median unthrottled LCP 1.97s to 0.86s (every run
      improved); simulated LCP 2.7s and score 96 unchanged.
- [x] After merge: five live mobile PageSpeed runs, 2026-11-26 10:02-10:07pm CT. Scores 94, 96,
      99, 99, 96 (median 96); LCP 2.1-2.7s; FCP 1.1s every run; blocking time 0-40ms; CLS 0; Speed
      Index 1.2-4.5s. No run near the earlier 83, though five runs cannot rule one out.
- [x] After the hero tune-in merge (PR #157): one live PageSpeed run, 2026-12-02 10:50pm CT. Mobile:
      performance 96, LCP 2.7s, FCP 1.1s, TBT 0, CLS 0, accessibility 97, best practices 100, SEO 100.
      Desktop: 100 / 100 / 100 / 100, LCP 0.6s. No change from the 2026-11-26 median.
- [x] The one new finding, "Touch targets do not have sufficient size or spacing" (mobile accessibility
      97): the 44px cover play badge covered the first cover link's corner, so no 24px circle fit in the
      uncovered part (local Lighthouse reproduced it, accessibility 0.96). Fixed 2026-12-02 by making the
      badge's box 32px (disc still 26px); local Lighthouse accessibility is now 1.00. Confirm on the live
      site after deploy.
- [x] *Obsolete (checked 2026-12-13): not needed.* Step 2, only if needed: photo print fade-up (light theme). Not needed as of 2026-11-26.
- [x] *Obsolete (checked 2026-12-13): not needed; the flicker stays unless Doug says otherwise.* Step 3, only if needed: "TV" flicker (Doug leans to keep; tied to the title and logo).

## Bell player (2026-11-22)

- [x] **Built the hero's play button in the sax bell and its player bar** (branch
      `bell-player-2026-11-22`; details and decisions in `docs/bell-player-2026-11-22.md`).
      Verified: 76 unit tests, `astro check`, lint, CSP check, and the chromium and mobile-chrome
      e2e suite (`url-hash` "scrolling away" is timing-flaky under a full parallel run, passes alone).
- [x] **Three songs added 2026-11-22** (Better Than TV, Mato Grosso, Dirty Basement Jazz) from
      Doug's Amazon MP3 purchases, encoded to AAC with a low-bandwidth copy; "Get the album" link
      in the player bar. Optional later: swap in lossless masters under the same file names.
- [x] **Phone crop shifted right and down (2026-11-22, Doug's ask)** so the whole bell shows in the
      dark hero at 640px and under; see the doc for the trade-offs. Doug: check it on your phone.
- [x] **"Hear it" track list added to Recordings (2026-11-22)**: a plain list of the three tracks that drives
      the same player as the bell; see the doc. READMEs refreshed in the same branch.
- *(Open: tracked under "Open now".)* **Doug: real-device check** of the bell and bar (iOS silent switch, lock-screen controls,
      Save-Data) once the real files are in.

## Music-first direction (2026-10-25)

- [x] **Copy and metadata switched to musician first, web design as the quieter secondary line**
      (branch `music-first-copy-2026-10-25`). Supersedes the 2026-09-14 dev-services hero pivot
      recorded below. Changed: hero eyebrow/headline/CTAs ("Jazz saxophone, composed and played in
      Chicago."; "Listen to the music" and "Book lessons"; the four-item services list removed),
      Intro, FAQ (music questions first, web question fourth), `public/llms.txt`, page title and
      meta description, WebPage and WebSite schema, Person `jobTitle`. The Dev section moved from
      just under the hero to after Sheet Music, before the FAQ; StaffNav, the footer links and the
      scroll-spy lists follow that order. Updated the e2e assertions that quoted the old copy and
      regenerated the CSP hashes (`npm run verify-csp -- --write`) since StaffNav's inline script
      changed. Verified: 64 unit tests, `astro check`, build, CSP check, 155 e2e passing.
      Plan and remaining steps: `docs/music-first-plan-2026-10-25.md`. Not yet checked by eye:
      the hero headline's line breaks at the widths the old copy was tuned for (step 2).
- [x] **Nav, knob, light blobs, Contact photo (2026-11-21, branch `nav-polish-2026-11-21`).** Doug's
      notes: the channel knob's "1" and "2" touched the dial's outer arc, the navbar should be more
      see-through with no border, and the colored blobs were invisible in light mode on desktop.
      Fixed: numbers moved below the arc ends (`ThemeToggle.astro`); nav tint 55% to 30% and the
      border and inset highlights removed (`StaffNav.astro`); light-mode ambient strength 0.385 to
      0.95 (`AmbientHues.astro`). Also: Doug noticed the Contact photo had changed. It had, twice: on
      2026-11-19 Claude swapped `formal.jpg` for the Lake Bluff shot unasked, and on 2026-11-20 the
      grade was baked into a copy. Restored `formal.jpg` (now `formal-graded.jpg`), deleted the unused
      `lakebluff-graded.jpg`, and relaxed the test that forbade `formal.jpg`. The photo is Doug's call;
      do not change it without asking. Not checked on a real device.
- [x] **UI/UX re-score and fixes (2026-11-21, branch `rescore-2026-11-21`).** Good cop dark 94 / light 93
      (unchanged), bad cop dark 88 / light 90 (was 86 / 88); logged in `docs/ui-assessment-2026-10-24.md`.
      Raised the smallest body text to 14px and widened the Contact portrait to 420px, with
      `e2e/readable-text.spec.ts`. Then turned the Highlights school list and the artists list (name
      walls) into ruled column lists. Still open: the Contact column ending early, and everything that
      needs a real phone or laptop. Full e2e 458 passed, 0 failed.
- [x] **Twitchy scroll off the hero on a phone (2026-11-21, branch `hero-scroll-twitch-2026-11-21`).**
      Doug: scrolling is fine on his phone except the first scroll away from the hero. Two suspects,
      both removed without a device to measure on: the hero's `min-height: 100dvh` (dvh changes as the
      address bar collapses, so the hero was resized mid-scroll) is now `100svh`; and the scroll-driven
      photo drift (scale + shift of a full-screen photo every frame) now runs only on a mouse-and-screen
      device. Test in `e2e/wow-motion.spec.ts`; the desktop drift test skips on the touch-emulating
      project. Full e2e 459 passed. **Not confirmed on a real phone:** if it still twitches, the next
      suspects are the hero's blurred smoke layers and the photo fade-in (`data-photo`).
- [x] **Hero hierarchy, first pass (branch `music-first-hero-2026-10-25`, step 2 of the plan).**
      *Done, checked 2026-11-24: merged as PR #97; the hero has been reworked and re-scored several times since.*
      Confirmed first that the current hero is the Riff 14 port (PR #27, commit `538bc63`), not a
      stopgap, so this is a rework of the hierarchy rather than a swap. Changed in
      `HeroGraded.astro`: the headline is about 1.6x larger (`clamp(2.6rem, 5.4vw, 5rem)`) with
      explicit breaks so it sits on three lines at every width; the tiny all-caps eyebrow became
      "Doug Rosenberg" in brass Fraunces italic (the hero never named him); the four drifting track
      chips and the "listen now" terminal pill were replaced by one row of the four record covers,
      linking to the same Amazon pages. Fixed along the way: under reduced motion the chips sat at
      opacity 0, so those visitors never saw them. Added an e2e test for the record row under
      reduced motion (fails on the old hero, passes now). Verified: 64 unit tests, `astro check`,
      lint, CSP check, full e2e suite, screenshots at 1440/1024/768/390. Open for Doug: the
      first-pass look, and whether to iterate further before the PR.
      **Headline replaced the same day:** Doug found "Jazz saxophone, composed and played in
      Chicago." flat, and from ten variations chose "Better Than TV" (the debut album's title,
      which also names the TV logo and brand idea) over the subtitle "original music composed
      and improvised", both inside the `<h1>`. "Jazz", "saxophone" and "Chicago" left the
      headline but stay in the page title, meta description and schema. Re-verified: unit tests,
      `astro check`, lint, CSP check, e2e (156 passed; one nav test failed once in the full run
      and passed on three reruns, so flaky, not caused by this change), screenshots at all four
      widths.
      **Follow-up fixes the same day:** at 641-1024px the content block is bottom-anchored like
      the phone layout (it was centered, leaving the lower third of the 768x1024 frame as empty
      dark photo); at phone width the hero CTAs have tighter padding so both fit one row at
      390px (still over 44px tall; they still stack at 360px); a visible "The records" caption
      in Fraunces italic now names the cover row (and is its accessible name). Fixed a real bug
      found while screenshotting: the 1024px query re-declared the title's fade-up after the
      reduced-motion block, so reduced-motion visitors on tablets and phones still got the fade;
      the reduced-motion block now sits last. New e2e test for it fails on the previous hero and
      passes now. Verified: 64 unit tests, `astro check`, lint, CSP check, 159 e2e passing,
      screenshots at 1440x900, 1024x768, 1024x1366, 820x1180, 768x1024, 390x844 and 360x740.
      **Short and landscape screens, same day:** first check of sizes never screenshotted
      before. Fixed: on phones held sideways the hero text started under the fixed header and the
      headline ran into the hamburger (667x375; at 844x390 the name sat under it). A
      `(max-height: 500px) and (orientation: landscape)` block now clears the header and sizes
      the type by height, with an e2e test (fails on the previous hero, passes now). The desktop
      headline is also capped at 12vh so a 1280x600 window keeps clear of the nav pill. The hero
      covers load at low fetch priority so `hero.webp` isn't competing with them. Checked and fine
      as they were: 1920x1080, 2560x1440, 1366x768, 1280x720, cover hover and keyboard focus.
      Verified: 64 unit tests, `astro check`, lint, CSP check, full e2e suite.

## UI to 85 (2026-10-25)

Plan: `docs/ui-85-plan-2026-10-25.md`; re-score (about 78) in `docs/ui-assessment-2026-10-24.md`.

- [x] **Step 1, template chrome (branch `ui-template-chrome-2026-10-25`).** Removed the home
      page's section-level eyebrows (the staff dividers and headings already name each section);
      "Guest Artist / Visiting Instructor" became a lead-in to the Highlights school list, which
      is now body type in full-strength text instead of 0.78rem grey mono. In-section labels use a
      new global `.label` (Fraunces italic, muted). Intro left-aligned as a lede; contact is two
      columns from 900px. Fixed a regression this caused: phone menu jumps parked headings under
      the fixed logo (new `scroll-margin-top` below 860px, e2e test fails without it). Verified:
      64 unit tests, `astro check`, lint, CSP check, 162 e2e passing, full-page screenshots at
      1440px and 390px.

- [x] **Step 2, craft fixes (branch `ui-craft-fixes-2026-10-25`).** Global heading
      line-height and `text-wrap: balance` (headings inherited body's 1.55, which caused the Dev
      heading's orphaned "one." and the wide gaps in wrapped headings); gallery hint moved beside
      its heading and no longer claims "auto-playing" under reduced motion; `/press` missing-space
      typo fixed with a regression test; tag pills became a `.dot-list` line; album cards became
      uncarded covers; the empty sheet-music viewer is ruled like manuscript paper (auto-opening a
      piece was ruled out: the first is a 4.6MB PDF). Left alone on purpose: the Dev remote
      overlapping the preview, recorded in `DevServices.astro` as Doug's call. CSP hashes
      regenerated for the gallery's inline script. Verified: 64 unit tests, `astro check`, lint,
      CSP check, 164 e2e passing, section screenshots at 1440px and 390px.
      **Same branch, Doug's request:** dougrosenbergdev.com added as a seventh Dev channel
      (screenshot of the live site); the screen fills its column and both columns are
      bottom-aligned so the caption ends level with the CTAs (e2e test at 1440/1024/820px). Fixed
      the knock-on: seven lights pushed the remote's left arrow 32px off a 320px screen (test
      fails without the fix). Re-verified: 173 e2e passing.

## Hazy hero: ported (2026-10-29)

Doug approved the look on 2026-10-29 ("i like the new hazy hero") and asked for these settings:
Desktop view, Lean haze, strength 0.65, smoke blob on, headline shading on, drifting. Ported to
`site/src/components/HeroGraded.astro` on branch `hazy-hero-2026-10-29`. The preview source stays in
`docs/hero-haze-preview-2026-10-29.html` for comparison (it loads `site/public/images/hero.webp`).

- [x] **Haze:** four layers (orange glow, right teal glow, cool wisp, left teal patch), plain
      gradients, no blur filter, normal blending, no masks, strength 0.65 via `--haze-strength`.
- [x] **Grey blobs:** two SVG shapes, filter drawn once, transform and opacity only (36s and 47s).
- [x] **Headline shading:** three noise tiles clipped to "Better Than" (T and V keep their colors),
      28s loop, guarded with `@supports (background-clip: text)`.
- [x] **1024px and under:** drifting haze swapped for two static layers cross-fading over 40s, first
      blob frozen, second dropped, headline shading still. All still under reduced motion.
      **Superseded 2026-10-30** (see "Adaptive haze" below): the haze drifts on phones too.
- [x] **Tests:** `site/e2e/hero-haze.spec.ts` (desktop animates; resting tier at 1024, 768, 390;
      still under reduced motion at 1440 and 390). Fails on the old hero, passes now.
- [x] **Docs:** "Update, 2026-10-29" under "Hero motion" in `docs/DESIGN_NOTES.md`.
- [x] **Merged 2026-10-29 (PR #106), but Cloudflare did not build that merge.** Production stayed on
      the #105 merge (the dashboard showed no build for the #106 merge, and GitHub never got a
      Workers Builds check on it), so the haze was not live until a later master merge triggered a
      build. Confirm the haze is live by looking for `haze-blob` in the live page's CSS before
      calling it deployed.
- *(Open: tracked under "Open now".)* **Check on a real laptop and phone:** the frame rates below are headless Chromium with no
      GPU. If desktop feels choppy, lower the strength or drop a layer.
- *(Open: tracked under "Open now".)* **Still undecided:** the floating "now playing" chips from the sax bell (Doug liked them;
      he hasn't said whether to bring them back).
- Measured in headless Chromium with no GPU (relative numbers only): everything on 12 fps vs 43
  for the photo alone; the old seven-layer haze was 6-9 fps.

## Edge states (2026-10-31)

- [x] **Sheet-music edge states** (branch `edge-states-2026-10-31`). A search with no hits showed a
      blank list; it now says no piece matches and what to try. An image piece that fails to load
      showed an empty frame; it now shows a message pointing at "Open in new tab". A PDF that fails
      inside the iframe still can't be detected from the page (browsers fire `load` on error
      pages), so the "Open in new tab" link stays the fallback. 404 page checked: it links home,
      returns 404. Tests in `e2e/edge-states.spec.ts`.

## Cross-browser and interaction states (2026-10-30)

- [x] **Cross-browser pass** (branch `cross-browser-and-states-2026-10-30`). Suite run in Firefox,
      desktop WebKit and an iPhone WebKit profile: no product defects; fixed two tests that only
      failed in mobile WebKit; added `-webkit-backdrop-filter` to two rules. Opt-in
      `E2E_ENGINES=all` projects in `playwright.config.ts`. Details and the Windows-WebKit
      variable-font caveat in `docs/ui-assessment-2026-10-24.md`.
- *(Open: tracked under "Open now".)* **Check the type on a real iPhone or Mac.** Playwright's Windows WebKit ignores variable-font
      weights, so it cannot show how Safari draws Fraunces and Work Sans.
- [x] **Interaction-state pass:** hover cues on accordion rows, inline links and form fields; focus
      ring on the active Dev remote light; contact form marks invalid fields, focuses the first and
      checks the email format on the page. `e2e/interaction-states.spec.ts` and
      `e2e/contact-validation.spec.ts` fail on the old build.

## Adaptive haze (2026-10-30)

- [x] **Haze drifts on phones** (branch `hero-haze-mobile-2026-10-30`). Doug saw no haze motion on
      his phone: the 1024px-and-under tier froze it. Removed that tier and the `hero__rest` layers;
      headline shading still holds still at 1024px and below. Local Lighthouse with the full haze
      on a phone: 96 to 97, LCP 2.4s, TBT 0, CLS 0.
- [x] **Lite mode for weak devices and connections:** `data-fx="lite"` on Save-Data, 2G or 3G, 2 GB
      or less of memory, 2 cores or fewer, or a frame-rate check under about 20 fps in the first
      seconds. The drift also pauses when the hero is out of view or the tab is hidden.
      `?fx=lite` / `?fx=full` force either state. Checked with CPU throttling in headless Chromium:
      60 fps stays full at 4x; at 15x (18 fps) it switched to lite about 3s in.
- [x] **Frame-rate check no longer sticks (2026-11-14):** Doug's 16-core desktop was stuck in lite
      mode with frozen smoke. Now needs two bad windows, skips 8+ core machines, and isn't stored
      in `sessionStorage`. Three regression tests added. See DESIGN_NOTES, 2026-11-14 update.
- [x] **Color blobs on the left of the hero (2026-11-14):** three glows drift around the left half
      and cycle through the nav tones. Four tests added.
- [x] **Ambient glows behind the whole home page (2026-11-14):** `AmbientHues.astro`, a fixed layer
      of four blobs; sections made transparent or 78% opaque to show it; four tests added (155
      Chromium E2E pass). Mobile Lighthouse 97 / 100 / 100 / 100. TODO: look at a real phone, and
      decide whether the archive pages and 404 should get it too (needs the lite script shared).
- [x] **Tests:** `e2e/hero-haze.spec.ts` rewritten (drift at 1440/1024/768/390, lite via param,
      Save-Data, 3G, 2 GB, pause out of view, reduced motion); 9 of 13 fail on the old build.
- *(Open: tracked under "Open now".)* **Still to check on a real phone:** that the drift is smooth and the battery cost is fine.
      Try `?fx=lite` to see the fallback.

## Two fonts instead of three (2026-10-30)

- [x] **Dropped JetBrains Mono** (branch `drop-mono-font-2026-10-30`). Doug said the site had too
      many fonts and deferred the choice to Claude. Replaced all 49 `var(--font-mono)` uses with
      `var(--font-body)` (Work Sans), removed the two `@font-face` rules, the fallback face, the
      `--font-mono` token and `public/fonts/jetbrains-mono.woff2`. Size, tracking and uppercase on
      those labels are unchanged. Verified: `astro check` 0 errors, build, 64 unit tests, lint,
      CSP hashes, 217 e2e passing (29 skipped) including the layout-shift specs; looked at every
      home section at 1440px and 390px plus `/easternblok/press`. Not checked: Lighthouse after
      the change (CI runs it).
- [x] **Performance and Highlights lists restyled** (branch `lists-ruled-rows-2026-10-30`).
      Highlights credentials are ruled rows (role left, years right, 0.95rem, full-strength text)
      instead of 0.86rem grey bullets; "Artists performed with" names are 0.98rem full-strength
      text. No wording changed; the years were split out of the role text into their own span.
      `e2e/list-rows.spec.ts` fails on the old build. Verified: see the PR.
- [x] **Mobile refinement round** (branch `mobile-refinement-2026-10-30`). Raised 38 small
      `font-size` declarations to a 12px floor for tracked uppercase and 12.8px for read text (the
      mono-to-Work-Sans swap had made them look smaller); Send Message to 44px; the two Dev buttons
      to one full-width pair on a phone; the gallery hint to "swipe" on touch. Left alone on purpose:
      About photo frame, Dev remote overlap, press outlet link heights. `e2e/mobile-refinement.spec.ts`
      added. Details in `docs/ui-assessment-2026-10-24.md`, "Mobile refinement round, 2026-10-30".
      Still unverified on a real phone.
- [x] **Heading style rule decided 2026-10-30** (branch `heading-rule-and-housekeeping-2026-10-30`).
      Doug deferred the choice to Claude. Section labels are roman and full-sentence headings
      italic, so "On the Road" and "Sheet Music Library" went roman. Written in
      `docs/style-guide.md`; `e2e/heading-style.spec.ts` checks it and fails on the old styling.
- [x] **Housekeeping, same branch:** `playwright.config.ts` reads its port from `E2E_PORT`
      (default 4322) so a stray server on 4322 can't make local runs test the wrong site; README
      status line refreshed (was dated 2026-09-20).

## Order of operations

1. **Finish basic content/build items** — this project isn't feature-complete yet.
2. **Migrate deployment from GitHub Pages to Cloudflare.** The master checklist specs
   Astro + Cloudflare, not GitHub Pages — several QA items below (security headers via
   `public/_headers`, HTTPS/HSTS, Core Web Vitals against the real production URL, a custom 404)
   can only be verified for real once the site is on its actual target host. Do this before the
   checklist pass, not after, to avoid auditing GitHub Pages and then re-auditing post-move.
   - [x] Repo-side prep done: `site/wrangler.jsonc` added (assets-only, no worker script needed —
         Contact.astro is a plain `mailto:` link, unlike haxbyte's email-handling worker).
         `astro.config.mjs`'s `base`/`site` are now conditional on `DEPLOY_TARGET=gh-pages` (set in
         `.github/workflows/deploy.yml`) so GitHub Pages keeps its `/dougrosenbergmusic/` subpath
         while a plain `npm run build` (what Cloudflare's dashboard runs) serves from root. Verified
         both build modes produce correct asset URLs.
   - [x] Connected the repo in the Cloudflare dashboard (Workers & Pages → Create) — done
         2026-09-06. Used a dedicated `dougrosenbergmusic` deploy token rather than reusing
         haxbyte's build token (scoped separately on purpose). Root directory `site`, build
         command `npm run build`, deploy command `npx wrangler deploy`. Build succeeded, live at
         https://dougrosenbergmusic.doug-rosenberg.workers.dev — verified in-browser, root-path
         asset URLs and the DEV nav link both render correctly.
   - [x] Replaced the placeholder `cloudflareSite` URL in `astro.config.mjs` with the real
         workers.dev URL above.
   - [x] GitHub Pages retired 2026-09-06: removed `.github/workflows/deploy.yml`, simplified
         `astro.config.mjs` back to a single hardcoded Cloudflare `site`/`base` (no more
         `DEPLOY_TARGET` conditional — there's only one deploy target now). The GitHub Pages site
         itself (`shalant.github.io/dougrosenbergmusic/`) was disabled directly via the GitHub API,
         outside this PR, since that's a repo-settings action, not a code change.
   - [x] **Domain cutover to dougrosenberg.com — LIVE as of 2026-09-07 evening.** Decided to proceed
         (previously an open/undecided item). Live DNS check before starting confirmed: registrar
         is GoDaddy, current host is GitHub Pages (apex A-records to GitHub's 4 IPs, `www` CNAMEd to
         `shalant.github.io`), no MX record (no email hosted at the domain), one `_dmarc` TXT record
         to preserve. The old site's nav sub-paths (`/about`, `/contact`, `/education`, `/listen`)
         all 404 on direct load — Blazor client routes with no SPA fallback — so nothing is actually
         indexed there to redirect.
         Steps, in order:
         1. [x] Added `dougrosenberg.com` as a Cloudflare zone ("Connect a domain") — DNS records
                scanned/imported correctly (4 GitHub Pages A-records, `www`→`shalant.github.io`
                CNAME, the `_dmarc` TXT, plus two GoDaddy helper CNAMEs — `_domainconnect` and a
                `pay.` one for GoDaddy Payments, both harmless either way).
         2. [x] Nameservers changed at GoDaddy to `carrera.ns.cloudflare.com` /
                `charles.ns.cloudflare.com`, done 2026-09-07 — confirmed correct on GoDaddy's own
                Nameservers screen. Propagation confirmed complete same day via `nslookup -type=NS`
                against both `8.8.8.8` and `1.1.1.1`; zone active, no downtime during the wait.
         3. [x] **Custom Domain attached 2026-09-07 evening.** First attempt via
                `npx wrangler deploy` (added `routes` with `custom_domain: true` for both hosts to
                `site/wrangler.jsonc`) failed: `Hostname 'dougrosenberg.com' already has externally
                managed DNS records` — the imported GitHub Pages A-records were blocking Cloudflare
                from provisioning its own. Doug deleted the 4 apex A-records and the `www` CNAME
                (kept `_domainconnect`, `pay.`, and `_dmarc` — unrelated/still needed) via the
                dashboard's DNS tab; re-ran `wrangler deploy` and both hosts attached cleanly.
                `wrangler` here is authenticated as Doug's own Cloudflare account with sufficient
                token scope (`workers_routes: write`, `ssl_certs: write`) to do this from the
                terminal — no dashboard click-through needed once the conflicting records were gone.
         4. [x] Updated `astro.config.mjs`'s `site` from the `workers.dev` URL to
                `https://dougrosenberg.com`; rebuilt and redeployed. Verified via `curl`: canonical
                tag and `sitemap-index.xml` both now reference the real domain.
         5. [x] Verified live: `curl -I` confirms HSTS/CSP/security headers present on the real
                domain; a real Lighthouse run against `https://dougrosenberg.com/` (not just local
                `dist/`) scores 87 performance / 100 accessibility / 100 best-practices / 92 SEO.
                The SEO score is capped by one thing outside this repo's control — see the
                Cloudflare AI-bot item below. Full section-by-section + mobile spot-check not yet
                done (screenshots, not just Lighthouse).
         6. [x] Disabled the old GitHub Pages site (2026-09-07 night) — turned out this session
                does have admin access to `shalant/newMusicWebsiteJan26` (confirmed via `gh api`),
                so did it directly after a quick confirm rather than needing Doug. Deleted via
                `gh api -X DELETE repos/shalant/newMusicWebsiteJan26/pages`; verified both the
                Pages config and the live site itself now 404.
         7. [x] **Done (2026-09-07 night).** Doug chose URL-prefix verification with the HTML-file
                method. Real bug caught before he clicked "Verify": Cloudflare's static-assets
                binding auto-redirects any `*.html` URL to its extensionless form (307) by default —
                Google's verification fetcher doesn't follow redirects, so the file would have
                silently failed verification. Fixed by having `site/src/worker.js` serve that exact
                path directly (bypassing `env.ASSETS.fetch()` and its redirect) rather than disabling
                `html_handling` site-wide, which would've broken every other page's clean
                extensionless URLs. Domain verified successfully after the fix. Sitemap submitted;
                briefly showed "Couldn't fetch" (a timing artifact — Google's first fetch attempt
                landing before its crawl actually ran, confirmed by every manual check — plain
                `curl`, a spoofed Googlebot user-agent — coming back clean), then changed to
                "Success" on its own within the hour, as expected.
         **Separately decided, not coupled to the above:** eventually transfer domain
         *registration* itself from GoDaddy to Cloudflare Registrar too (wholesale pricing, free
         WHOIS privacy) — but that's an independent errand (unlock + EPP code + several-day ICANN
         wait), doesn't need to happen before or after the cutover above.
         **Now unblocked, not yet started:** a real contact form, same pattern as `haxbyte.com`'s (a
         Worker + Cloudflare's native `send_email` binding, see the Contact Form item below) — that
         binding needs Email Routing active on `dougrosenberg.com`. The domain is attached now, so
         this is technically unblocked, but standing up Email Routing is itself a mail-routing/
         integration change — held here for an explicit go-ahead rather than set up unasked, even
         though the wrangler token's scope (`email_routing: write`) could technically do it.
   - [x] **Cloudflare's auto-injected AI-crawler-blocking `robots.txt` block — resolved
         2026-09-07 night.** Discovered while investigating a Lighthouse `robots.txt is not valid`
         finding against the live domain: Cloudflare's zone-level "Manage AI bot access" feature
         (zone Overview page) was wrapping this repo's actual `public/robots.txt` (a plain
         `Allow: /`) with an injected block explicitly `Disallow`ing `GPTBot`, `ClaudeBot`,
         `Google-Extended`, `Applebot-Extended`, and `meta-externalagent` — exactly the crawlers
         that feed AI answer engines. Flagged rather than changed at the time, since it's a real
         content-licensing decision (allow AI training/citation or not), not a technical toggle —
         this session's wrangler token is zone-read-only anyway, so it couldn't have been changed
         from here regardless. **Doug decided to allow AI training/citation** and changed two
         separate dashboard settings himself: "Block AI training bots" → "Do not block (allow
         crawlers)", and "Manage your robots.txt" → "Disable robots.txt configuration" (the second
         one was necessary too — reputable crawlers like GPTBot/ClaudeBot actually respect
         `robots.txt`, so leaving the injected block in place would have kept them away even with
         the firewall-level block turned off). Verified via `curl`: `robots.txt` now serves exactly
         the repo's own clean version, no injected block. Re-ran Lighthouse: **SEO 92 → 100**,
         `robots-txt` audit now passes. Doug's own blog post on dougrosenbergdev.com (`Why GEO
         Doesn't Work in a Blazor WASM SPA`) covers this same class of problem on a different site.
   - [x] **SEO/GEO pass against the live domain (2026-09-07 evening).** Prompted by "implement SEO,
         GEO, and the easy items" while Doug was away — everything below is done without needing
         him, logged here rather than assumed obvious:
         - Fixed a stale `Sitemap:` URL in `public/robots.txt` (still pointed at the old
           `workers.dev` host).
         - Added `public/llms.txt`, following the same convention Doug already uses on
           dougrosenbergdev.com (`PortfolioNov25/src/BlazorApp/wwwroot/llms.txt`) — a plain-text
           orientation summary for AI systems, listing background, page sections, and contact info.
         - Added a `WebSite` JSON-LD block alongside the existing `Person` schema in
           `BaseLayout.astro`, matching the `Person`/`WebSite`/`SoftwareApplication` pattern his own
           portfolio site uses (no `SoftwareApplication` here — doesn't apply to a musician site).
         - Verified this site doesn't have the client-render-gating problem Doug's own GEO blog
           post found on his Blazor WASM portfolio: `curl`'d the live homepage directly and
           confirmed real content (bio text, venue names, album titles) is present in the plain
           HTML, not hidden behind JS hydration — Astro's static rendering already avoids that
           failure mode structurally.
         - Audited alt text on every `<img>` site-wide (About, Hero, Gallery, Listen, Sheet Music
           viewer) — all meaningful already, including the two dynamically-populated ones (gallery
           lightbox, sheet-music viewer image) which do get real alt text set via JS. No changes
           needed.
         - **Touch-target audit (`SITE_QUALITY_CHECKLIST.md`'s 44×44px minimum — an item `haxbyte`
           found and fixed on its own site but never checked here) found real gaps, measured, not
           assumed:** the hero's "Now Playing" pill (42px), `Gallery`'s category filter pills
           (30px), and `SheetMusicLibrary`'s list items (32px) were all under the minimum, on every
           breakpoint (none had a mobile-specific override, so the deficiency wasn't
           viewport-dependent). Bumped vertical padding on all three (`HeroGraded.astro`,
           `Gallery.astro`, `SheetMusicLibrary.astro`) until each measured ≥44px in a real browser —
           44–46px now, verified via `getBoundingClientRect()`, not eyeballed. Visually confirmed
           no layout regressions in the gallery filter row or the (43-item) sheet music list.
         - **Real bug found and fixed in the process, unrelated to SEO but caught while
           regenerating CSP hashes for the new `WebSite` script:** `public/_headers`'s CSP
           `script-src` hashes were stale from an *earlier* same-day StaffNav.astro edit (the
           logo-click preventDefault fix) that was deployed without ever regenerating hashes —
           meaning StaffNav's own script had been silently CSP-blocked in production since that
           deploy. Confirmed via direct DOM testing on the live site (an IntersectionObserver
           active-state check, not a click — this environment's browser automation doesn't support
           `scrollIntoView`/`scrollTo` with `behavior: 'smooth'` at all, which looked like a broken
           click at first and wasn't). Regenerated all 5 current hashes and redeployed; reconfirmed
           the active-state tracking now fires correctly on real scroll. Lesson: any StaffNav/
           Gallery/SheetMusicLibrary/BaseLayout script edit needs a hash regen before its next
           deploy, not just before merge — this one shipped without one.
         - Re-ran Lighthouse against the live domain after all fixes: best-practices 93 → 100
           (console-clean now); SEO reached 100 once the Cloudflare robots.txt item above was
           resolved (see that item).
         - **Cloudflare Web Analytics confirmed still tracking correctly (2026-09-07 night)** now
           that the site's actually served from `dougrosenberg.com` instead of the beacon's
           originally-registered `dougrosenbergmusic.doug-rosenberg.workers.dev` hostname — checked
           real network requests on the live domain: the beacon script loads (200) and its RUM POST
           fires (204), same as before the domain change. The token isn't hostname-gated for
           collection, so no dashboard change was needed.
         - **Not done, still needs Doug:** submitting the sitemap to Search Console (his Google
           account).
3. **Run the full checklist pass** against the live Cloudflare URL: `SITE_BUILD_CHECKLIST.md`
   §3–8 + all 68 items in `SITE_QUALITY_CHECKLIST.md`. Expect multiple rounds — items like
   contrast, `:focus-visible` states, and breakpoint gaps tend to surface fixes that need
   re-checking.
   - [x] **Round 1 (2026-09-06):**
     - Single `<main>` landmark added around every page's content (was missing entirely —
       `BaseLayout.astro` now wraps `<slot />`).
     - Real accessibility bug found and fixed: the primary desktop staff-nav had a `:hover` state
       but no `:focus-visible` state at all (same failure mode the checklist calls out from a
       prior project). Fixed in `StaffNav.astro` — then found a second-order bug while verifying
       it live: the *active* section's note has its own pulsing `breathe-active` animation that
       continuously redeclares `box-shadow` every frame, silently overriding the new focus ring
       whenever the active note was the one tabbed to. Fixed by disabling that animation on
       `:focus-visible`. Verified via direct DOM `.focus()` + computed-style checks in the
       browser, not just a code read.
     - Contrast-checked every accent color used as text (brass/orange/teal/purple/red/blue) against
       the dark background — all pass AA, 5.5:1–8.8:1. No dual-theme toggle exists (deliberate,
       per `docs/DESIGN_NOTES.md`), so only the one theme needed checking.
     - SEO foundation added: canonical tag, Open Graph + Twitter card tags, a real `og:image`
       cropped to 1200×630 from the hero photo (via ImageMagick, visually verified — not just
       trusted from the resize command), Person JSON-LD, `robots.txt`, and `sitemap.xml` via
       `@astrojs/sitemap`.
     - Custom `404.astro` page added (was the host's bare default before).
     - `public/_headers` added with HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy,
       and a CSP with sha256-pinned inline scripts (not `unsafe-inline`) — same pattern as
       haxbyte.com. Astro inlines every page's `<script>` bodies directly into the HTML, so each
       of the 4 unique inline scripts (Person JSON-LD, StaffNav, SheetMusicLibrary, Gallery) needed
       its own hash; verified by recomputing hashes against a fresh build and diffing against what
       shipped in `_headers`. Verified live post-deploy 2026-09-06 via `curl -sI` against the
       production URL — all headers present, CSP hashes match exactly, no console violations.
   - [x] **Round 2, part 1 (2026-09-06): font self-hosting.** Attempted a Performance audit first
         via the PageSpeed Insights API, but its public quota was exhausted for this environment
         (`429 rateLimitExceeded`) — fell back to manually inspecting real network requests
         instead. That surfaced the Google Fonts `@import` as an actual render-blocking
         cross-origin request (not just a checklist checkbox), so fixed it: downloaded the 4
         actual variable-font files Google serves for this family/weight/style set (verified via
         `getComputedStyle` across every element in the live DOM, including pseudo-elements — one
         "Work Sans italic" hit turned out to be a false positive from decorative empty `<i>` tags
         in `LeadSheetBarShape.astro`, not real rendered text), added them under
         `site/public/fonts/`, and replaced the `@import` with local `@font-face` rules in
         `global.css`. Dropped the now-unneeded `fonts.googleapis.com`/`fonts.gstatic.com`
         allowances from `_headers`'s CSP. Verified: build succeeds, all 4 CSP script hashes still
         match, no more cross-origin font requests (checked via live network-request capture),
         fonts render identically (screenshot-verified).
   - [x] **Round 2, part 2 (2026-09-06): static asset caching.** Manual performance check
         (PSI's quota still exhausted) via `curl -sI` against production found every asset -
         including `/_astro/*`'s content-hashed, provably-immutable bundles and the newly
         self-hosted font files - served with `Cache-Control: public, max-age=0, must-revalidate`.
         That's a Cloudflare Workers static-assets default, not anything this repo had set
         deliberately. Added explicit `Cache-Control` rules in `_headers`: `immutable`
         year-long caching for `/_astro/*` and `/fonts/*` (filenames change on content change, or
         I'd know to bump them), a more conservative week-long cache for `/images/*` and
         `/sheetmusic/*` (not content-hashed, could be swapped without a filename change).
         Also checked gallery/album image sizes while in there - all under 250KB, already
         lazy-loaded, no action needed.
   - [x] **Round 2, part 9 (2026-09-06): the rest of Interaction & Visual Polish, audited.**
         - Scroll-reveal animations: confirmed there are none anywhere on the site (only
           `IntersectionObserver` usage is `StaffNav`'s scroll-tracked nav highlighting, not
           content reveal; every `@keyframes`/`animation` is ambient/decorative — the nav-dot
           breathing pulse, the antenna signal blink, the REC dot, the scroll-cue bob). Not
           implementing any speculatively — adding fade-in/slide-up reveals is itself one of the
           more common generic-modern-site tells `docs/DESIGN_NOTES.md` explicitly tries to avoid,
           so whether to add them at all is a deliberate design call, not a default to reach for.
         - Shadow/depth consistency: audited every `box-shadow` declaration in the codebase. The
           variation that exists tracks real differences in scale (small buttons get tight
           shadows, the larger `staff-menu` dropdown gets a bigger one) and semantics (a static
           0.6-alpha ring for `:focus-visible` vs. a much fainter 0.14-alpha ring for the mobile
           menu's persistent "you are here" `is-active` dot vs. an animated pulsing ring for the
           desktop nav's active note) — no stray one-off found that doesn't trace back to an
           intentional distinction already documented in `docs/style-guide.md`.
         - Visual rhythm: `About` and `Performance` do run back-to-back on identical flat `--bg`
           with no staff-line texture or surface swap between them — the one real soft spot found.
           Not changed here: their content layouts (a photo+text grid vs. numeric stats/venue
           lists) already differ enough that this reads as a judgment call about the site's visual
           character, not an objective bug — the kind of decision this session's been deliberately
           leaving to a real design call rather than unilaterally reshuffling backgrounds.
   - [x] **Round 2, part 10 (2026-09-07): a real E2E test suite.** This closes out the last open
         round 2 item — Testing/QA now has both halves covered (Lighthouse CI = build+audit,
         this = does the interactive stuff actually work). Added `@playwright/test` +
         `site/e2e/*.spec.ts` (36 test cases across 2 browser projects: desktop Chrome + a
         Pixel 7 mobile profile) covering the site's real interactive surfaces: `StaffNav`
         scroll-jump + active-note tracking + the mobile hamburger menu, `Gallery`'s category
         filter + lightbox (open/close/Escape/arrow-key navigation), `SheetMusicLibrary`'s search
         + viewer, plus smoke tests (title, every section present, single `<main>`, the custom
         404, the Dev link's href). Runs against a real production build (`npm run build` +
         a static server), not the dev server. Wired into its own
         `.github/workflows/e2e.yml` (separate from `lighthouse.yml` so a slow/flaky E2E run never
         blocks the Lighthouse audit or vice versa).
         - Real bugs caught in the *tests themselves* while writing this, not the app: `astro
           preview` self-daemonizes in this Astro version (same as `astro dev` did all session) and
           exits immediately rather than staying in the foreground, which Playwright's `webServer`
           misreads as a startup failure - switched to a plain `http-server` static server instead
           (closer to production anyway, which is served by Cloudflare Workers static-assets, not
           `astro preview`). Also: `items.locator(':visible')` chained onto an existing locator
           searches for *descendants* matching `:visible`, not the items themselves filtered by
           visibility - a real locator-chaining mistake in the first draft of the search test that
           produced a false failure; fixed to a single compound selector
           (`.sheet-music__item:visible`) and re-verified the fix against a real debug script
           before trusting it. And an invalid test assumption: `StaffNav`'s nav notes only cover
           hero/listen/about/credibility/contact, not every section on the page (performance,
           sheet-music, and gallery have no corresponding nav note) - a test asserting an
           `[data-target="gallery"]` note existed was just wrong, not a real app bug.
         - `npm audit --omit=dev` still 0 vulnerabilities in production dependencies after adding
           `@playwright/test` and `http-server` as devDependencies.
   - [x] **Round 2, part 11 (2026-09-07): a final sweep against the master checklists while
         waiting on CI.** With the two master checklists mostly covered, swept the remaining
         un-verified items:
         - **Favicon at actual tab size** (`SITE_QUALITY_CHECKLIST.md`'s SEO category) — rendered
           `favicon.svg` through real Chromium with `page.emulateMedia()` actually forcing light
           and dark `prefers-color-scheme`, not just a differently-colored background (that
           distinction mattered: a first attempt without real color-scheme emulation made the
           dark-mode variant look broken/invisible, which was a flaw in the test, not the
           favicon). Confirmed clean and legible at 16px and 32px in both themes — the theme-aware
           `<style>`/`@media` trick inside the SVG works correctly in a real browser.
         - **No secrets committed** — grepped for API keys/secrets/passwords/tokens across
           `site/src` and config files; only hits were the word "secret" inside a code comment and
           an npm package name (`@azure/keyvault-secrets`, a transitive dependency), both harmless.
         - **No horizontal scroll on mobile** — measured `scrollWidth` vs. `clientWidth` at 300–428px
           via a real headless-browser check (not assumed). Found a real, small (6px) overflow at
           320px specifically: `.contact__cta`'s pill padding pushed the full email address past
           the viewport at that width. Fixed with a `@media (max-width: 360px)` override tightening
           the pill's padding/gap; re-verified 300–428px are all now overflow-free.
         - Re-verified after the fix: build succeeds, all 32 E2E tests still pass, Lighthouse CI
           assertions still pass.
   - [x] **Round 2, part 8 (2026-09-06): hover/focus-visible parity sweep.** Systematically
         cross-referenced every `:hover` selector against a matching `:focus-visible` across all
         components (round 1 only fixed this for `StaffNav`, never swept the rest of the site for
         the same gap). Found 6 more: `.contact__cta`, `.gallery__filter`, `.gallery__lightbox-nav`,
         `.now-playing`, `.album`, `.sheet-music__item` — all had `:hover` with zero
         `:focus-visible`. Fixed all 6: pill-shaped elements (`.contact__cta`, `.now-playing`,
         `.gallery__filter`) got a suppressed default outline + a custom ring matching `StaffNav`'s
         round 1 pattern; rectangular elements just mirror their existing `:hover` treatment onto
         `:focus-visible` since the browser's default outline already reads fine on them. Verified
         all 6 via direct DOM `.focus()` + computed-style checks — not just a code read. One,
         `.gallery__lightbox-nav`, initially looked broken (`:focus-visible` matched but `opacity`
         computed style didn't update) across several attempts; root cause was a stale
         computed-style artifact specific to testing a just-unhidden element in this browser
         automation session (`nav.matches(':focus-visible')` and its actual applied style
         genuinely diverged until a forced reflow via `offsetHeight`), not a real CSS bug — the
         rule itself was confirmed correctly written, correctly scoped, and correctly specific via
         direct CSSOM inspection throughout. Also re-verified: build succeeds, all 4 CSP hashes
         unaffected (CSS-only changes), Lighthouse CI assertions still pass.
   - [x] **Round 2, part 7 (2026-09-06): design-system doc.** Added `docs/style-guide.md` — colors
         (with the contrast-verification story, not just the values), typography (families,
         weights actually loaded, a real type scale table pulled from every `font-size: clamp(...)`
         in the codebase), spacing (`padding-block` scale), breakpoints (with a pointer back to the
         round 2 part 6 caveat about them being unverified live), and component patterns (pill/card/
         circle radii, the organic notehead-blob motif, shadow/focus-ring conventions, the
         staff-line background texture). Written from the actual current code, not aspirationally —
         explicitly says so, and to fix the doc rather than the code if they ever disagree.
   - [x] **Round 2, part 6 (2026-09-07): mobile breakpoint-gap check — actually verified this
         time, real bugs found and fixed.** The `resize_window`/`window.resizeTo()` limitation from
         the first attempt was real, but turned out to be specific to the interactive browser
         session — worked around it by using Puppeteer-core + chrome-launcher directly (both
         already installed as Lighthouse's own dependencies) to drive a separate headless Chrome
         with real device-metrics emulation, serving the built `dist/` via `http-server` locally.
         Captured real full-page and scroll-positioned screenshots at 375/390/639/641/768/822/861
         and a spread of desktop widths up to 1920px. Found two real, screenshot-verified bugs and
         fixed both:
         - **Gallery grid was effectively single-column on every phone width** —
           `repeat(auto-fill, minmax(200px, 1fr))`'s 200px floor never fits two columns below
           ~450px, turning 18 photos into ~8000px of single-file scrolling (measured: the gallery
           section alone was 48% of the entire page's height at 375px). Added a
           `@media (max-width: 480px)` override dropping the floor to 140px. Verified: gallery
           height at 390px dropped from 8166px to 2348px (71% reduction), now a real 2-column grid
           — screenshot-confirmed, not just measured.
         - **Sheet Music Library's empty-state viewer reserved a 420px-tall mostly-blank dashed
           box on mobile** — that height only exists to match the list column in the desktop
           side-by-side grid; stacked on mobile it's just wasted scroll before any content.
           Added a mobile override reducing `.sheet-music__viewer`'s min-height to 180px — doesn't
           affect the *active* viewer once a piece is picked, since its own frame's 380px
           min-height still grows the container as needed. Verified: 420px → 180px, confirmed
           both by direct measurement and screenshot.
         - **A third, bigger finding, not fixed here:** the desktop `StaffNav`/hero-photo
           composition was suspected to have a narrow "dead zone" around 861px (just above the nav
           breakpoint) where the fixed nav overlaps the subject's face. Actual measurement across
           861 through 1920px showed this isn't a narrow zone at all — the nav sits close to or
           directly over the face across nearly the *entire* range the desktop nav is visible,
           only clearly resolving at very wide (>1920px) viewports. This is a hero-composition
           issue (how `object-position` on the photo interacts with a right-anchored fixed nav),
           not a quick CSS tweak — needs real visual iteration, not a rushed fix. Flagged as its
           own item below rather than attempted under time pressure.
   - [x] **Round 2, part 3 (2026-09-06): analytics.** Enabled Cloudflare Web Analytics — same
         choice haxbyte made, for the same reason (zero-config, no cookie-consent overhead, unlike
         GA4). Registered `dougrosenbergmusic.doug-rosenberg.workers.dev` as a manual-setup site
         (it's a Workers subdomain, not a DNS zone, so automatic setup wasn't offered) via the
         Cloudflare dashboard, then added the resulting beacon `<script>` to `BaseLayout.astro`
         and allowed `static.cloudflareinsights.com`/`cloudflareinsights.com` in `_headers`'s CSP
         — same two allowances haxbyte's CSP carries. The beacon token isn't a secret; it's a
         public per-site ID meant to ship in every page's HTML. Verified: build succeeds, the
         script's external `src=` correctly excludes it from the inline-script hash set (still
         only 4 hashes), no code-level issues found. Verified live post-deploy 2026-09-06: beacon
         script loads (200) and its RUM POST fires (204), no CSP console violations.
   - [x] **Round 2, part 4 (2026-09-06): content basics + a real Lighthouse run.** Nav/footer/
         album link sweep — all clean; two Amazon links initially looked dead via `curl` but that
         was Amazon's bot detection (TLS reset), not real breakage — confirmed live in an actual
         browser. Copyright year is already computed via `new Date().getFullYear()`, never stale.
         Set up `@lhci/cli` locally (`site/lighthouserc.json`, modeled on haxbyte's config) to
         finally get a real Lighthouse audit, sidestepping PSI's exhausted API quota entirely —
         `staticDistDir` serves the built `dist/` locally, no external API needed. First real
         numbers: index.html 93 performance / 96 a11y / 96 best-practices / 100 SEO; 404.html
         98-99 / 100 / 96 / 100. Investigated the two dents: `errors-in-console` was a
         beacon-CORS artifact specific to testing against `localhost` (already confirmed clean on
         the real domain above, not a real bug); `color-contrast` was real — `--text-faint`
         (`.about__quote cite`'s attribution line, the sheet-music empty-state message) measured
         3.4:1 against its actual backgrounds, below the 4.5:1 AA minimum my earlier manual audit
         never caught (it only checked accent colors, not this token). Fixed by raising
         `--text-faint`'s alpha 0.4 → 0.52 in `global.css` (computed against `--bg`, `--surface`,
         and the gallery lightbox's overlay color — all land at 4.9-5.0:1 now, verified
         programmatically before touching the file).
   - [x] Re-ran `@lhci/cli` after the contrast fix — confirmed 100 a11y on both pages (the first
         rerun attempt hit a `staticDistDir` path-resolution issue, not a real regression: it
         resolves relative to whatever directory the `lhci` process actually runs from, and that
         run's shell command chain had ended back at the repo root instead of `site/`, so
         `./dist` pointed at a nonexistent folder one level up from the real build output).
         Final scores: index.html 93 performance / **100 a11y** / 96 best-practices / 100 SEO;
         404.html 99 / **100** / 96 / 100. The remaining 96 best-practices point on both pages is
         the beacon-CORS-on-localhost artifact, already confirmed clean on the real domain.
   - [x] **Round 2, part 5 (2026-09-06): Lighthouse CI wired into GitHub Actions.** Added
         `.github/workflows/lighthouse.yml` (PR + push on `master`, mirrors haxbyte's own
         Lighthouse CI workflow almost exactly) so every future PR gets this same audit
         automatically instead of relying on a manual local run. Installed `@lhci/cli@0.14.0` as a
         pinned devDependency (same version verified locally, matching haxbyte's pattern of
         pinning rather than an unversioned `npx` fetch in CI) — pulled in 15 vulnerabilities in
         its own transitive tree, but `npm audit --omit=dev` confirms 0 in production
         dependencies; this tool never ships in the built site, only runs standalone in CI/locally,
         same trade-off haxbyte already accepted for the identical tool. Added `.lighthouseci/` to
         `.gitignore` (local report artifacts, shouldn't be committed).

## SEO / GEO / AEO — goal: top notch (added 2026-09-29)

Context: 2026-09-29 Search Console review. Legacy-URL 404s fixed in PR #55 (old
`/sheetMusic/*.pdf`, `/photogallery.html`, etc. now 301); validation running on the 404, 5xx and
crawled-not-indexed groups. Already in place: `Person` + `WebSite` JSON-LD, detailed `llms.txt`,
semantic headings, title/meta description.

- *(Open: tracked under "Open now".)* **Search Console follow-through**
      - *(Open: tracked under "Open now".)* Check "Validate fix" results on the 404 / 5xx / crawled-not-indexed groups in 1-2 weeks
            (`/index.html` will stay "not indexed" by design — it 307s to `/`)
      - [x] "Request indexing" for `https://dougrosenberg.com/` (2026-09-29; URL was already indexed)
      - [x] "Validate fix" clicked on all three groups (2026-09-29); PR #55 is live and all 10
            reported 404 URLs, the Star Wars 5xx path and `ochristmastreecl.pdf` verified by `curl`
      - [x] Domain property `sc-domain:dougrosenberg.com` verified (2026-09-29), sitemap inherited
      - [x] Stray `google-site-verification=` TXT check — none; the one record has a full token (2026-09-29)
      - [x] 2026-10-07 Search Console "New reasons prevent pages from being indexed" email
            reviewed: 26 × 404 (mostly old `/sheetMusic/*.pdf`, already 301 since PR #55), 8 ×
            redirect, 1 × 5xx (`/sheetMusic/starwars.pdf`, crawled 2026-09-14 before the
            redirects; now 301 → 200), 1 × alternate canonical, 3 × crawled-not-indexed. Only
            `/bio.html`, `/contact.html`, `/teaching.html` still 404'd; added them to
            `LEGACY_REDIRECTS` in `worker.js` as 301 → `/` (Doug's call: home page, not the
            sections) with `src/legacy-redirects.test.js` (fails against the old worker.js).
            Verified with `wrangler dev` + `curl`. After deploy, `curl` of the three live URLs
            confirmed 301 → `/` on 2026-10-11 (also `/index.html` 307 → `/`, `/photogallery.html`
            301 → `/#gallery`). **Still to do:** "Validate fix" on the 404 group again (button
            in Search Console).
      - *(Open: tracked under "Open now".)* **2026-10-24 "Excluded by 'noindex' tag" email (1 page, first detected 2026-10-16):**
            the page is `https://www.dougrosenberg.com/press`, last crawled 2026-10-16 while it was
            still a `noindex` draft (out of draft 2026-10-23, PR #92 merged). Checked live: `/press`
            on both `www` and the apex returns 200 with no robots meta tag and no `X-Robots-Tag`
            header, and `/press` and `/easternblok/press` are in `sitemap-0.xml`. Canonicals and
            `og:url` on both hosts point at the apex; `www` is a second Worker custom domain and
            doesn't redirect (deliberate, not a gap). Doug clicked "Validate fix" 2026-10-24.
            **Still to do:** check the validation result email in 1-2 weeks; run URL Inspection on
            `/easternblok/press` and request indexing if it still shows the draft state.
      - [x] **2026-11-21 check (Claude, via Doug's signed-in Chrome):** Page indexing (last update
            2026-11-15): 5 indexed, 39 not. 404 (24), redirect (10), 5xx (1), alternate canonical (1)
            and discovered-not-indexed (2) all show validation "Not Started"; noindex (1, `/press` on
            `www`) is "Started" since 2026-10-24 and still running, so no result email yet. URL
            Inspection says `/easternblok/press` is unknown to Google ("no referring sitemaps",
            from before the sitemap was re-read); clicked Request indexing, accepted into the
            priority queue. Sitemap `sitemap-index.xml`: Success, 4 discovered pages, last read
            2026-11-15. **Still to do:** click "Validate fix" on the 404 group once the next Page
            indexing update lands (Doug's call; the earlier validations show as not started).
      - [x] Performance baseline 2026-11-21 (90 days from 2026-09-28): 26 clicks, 244 impressions,
            CTR 10.7%, average position 6.3. Top queries: "doug rosenberg" (2 clicks, 66
            impressions) and four "cornbread lee morgan lead sheet" variants (0 clicks, 37
            impressions in all). Re-check in a month.
      - [x] **2026-12-22 check (Claude, via Doug's signed-in Chrome; Page indexing last updated
            2026-12-17):** 6 indexed, 37 not, flat since late September. Opened every group:
            404 (23, validation started 2026-11-21) are pre-rebuild `/sheetMusic/*.pdf` files and
            `/bio.html`, last crawled July to September. 5xx (1, started 2026-11-26) is
            `/sheetMusic/starwars.pdf`, last crawled 2026-09-14; live it now 301s to
            `/sheetmusic/star-wars.pdf`. Noindex (1, started 2026-10-24) is `www.../press`, last
            crawled 2026-10-16; the apex `/press` returns 200 with no robots meta or
            `X-Robots-Tag` (the `www` host was not re-checked). Redirects (10), alternate canonical
            (1) and discovered-not-indexed (1) are unchanged and need no action. Nothing on the
            site needs fixing; Google has not re-crawled these URLs. Sitemap
            `sitemap-index.xml`: Success, 4 discovered, last read 2026-12-19. Core Web Vitals:
            no data on mobile or desktop (too little traffic). Performance, last 28 days (not
            comparable to the 90-day baseline above): 12 clicks, 222 impressions, CTR 5.4%,
            average position 9.5. "doug rosenberg" had 31 impressions and 0 clicks; the rest are
            sheet-music queries ("cornbread lead sheet" 1 click, "habanera pdf", "prelude bach
            notes"). The Pages tab of the performance report did not load, so it was not read.
            **Still to do:** re-check mid-January; the 90-day baseline comparison needs a 90-day
            pull.
      - [x] Confirm Manual actions and Security issues both clean — both "No issues detected"
            on the domain property (2026-10-11)
- *(Open: tracked under "Open now".)* **Bing Webmaster Tools** (dougrosenberg.com wasn't set up before 2026-09-29)
      - [x] Imported from Google Search Console (2026-09-29, Administrator role)
      - [x] `sitemap-index.xml` came in with the import (shows "Processing" 2026-09-30); recheck
            that it flips to Success with 1 URL discovered
      - [x] URL Submission for `https://dougrosenberg.com/` (2026-09-29)
      - [x] **2026-11-21 Bing dashboard (Doug signed in; Claude read it):** `sitemap-index.xml`
            Success, last crawled 2026-11-19, 1 URL discovered (Google found 4; the IndexNow run
            below was sent the same day, so re-check). AI Performance (Copilot and partners,
            2026-10-02 to 2026-11-19): 2 citations in total, both on 2026-10-28, 1 cited page; the
            grounding-query and page lists show no data (sample only). Up from 0 at 2026-09-29.
            **Still to do:** re-check the sitemap URL count in a week or two.
      - [x] **2026-12-22 Bing check (Doug signed in; Claude read it):** `sitemap-index.xml`
            Success, last crawled 2026-12-20, still 1 URL discovered (likely counts the index
            file; Google finds 4). Search Performance, 3 months: 3 clicks, 15 impressions, CTR
            20%. "doug rosenberg" 6 impressions, 1 click, average position 3.7; "eastern blok
            band" 2 impressions at position 4; the other clicks were sheet-music queries.
            Recommendations: 3 low-severity items, no high ones. "Titles too short" is the old
            PDF `/sheetmusic/spiderman-bb.pdf` (no title tag to fix); "insufficient content"
            and "img missing ALT" (1 page each) were not opened. Bing's site list also holds
            dougrosenbergdev.com, and its home page opens on that site first.
      - [x] 2026-11-21: ran `npm run indexnow` for `/`, `/easternblok`, `/easternblok/press` and
            `/press` (200); key URL returns 200.
      - [x] Check AI Performance report as a citation baseline (dougrosenbergdev.com: 0 citations
            at 2026-09-29)
      - [x] IndexNow (pings Bing when pages change) — code added 2026-10-11 on branch
            *Done, checked 2026-11-24: `npm run indexnow` was run 2026-11-21 (200). Not wired into deploy, on purpose.*
            `cloudflare-baseline-todo-2026-10-11`: key file `site/public/<key>.txt`,
            `site/scripts/indexnow.mjs` (`npm run indexnow`, `-- --dry-run` to preview), 4 unit
            tests. Submits the sitemap URLs (just `/`) to `api.indexnow.org`; Bing, Yandex, Seznam
            and Naver participate, Google doesn't. **Still to do after merge/deploy:** `curl` the
            key URL (`https://dougrosenberg.com/d9dfce984872d86601855f63a4980a65.txt` must return
            the key with a 200), then run `npm run build && npm run indexnow` and expect 200/202.
            Not wired into deploy on purpose: a manual run after meaningful content changes keeps
            it from pinging on every build. *2026-10-24: the key URL returns the key with a 200
            on the live site; whether `npm run indexnow` has been run since `/press` and
            `/easternblok/press` went public isn't recorded, so run it.*
- [x] **Direct-answer intro** — 30-60 word plain statement of who Doug is and what he does,
      near the top (h1 is currently the slogan "I make websites"). Copy needs Doug's approval.
      *Shipped; confirmed in the served page by the 2026-09-30 live check below. Checkbox
      ticked 2026-10-04 (it had been left unchecked).*
- [x] **FAQ section + `FAQPage` schema** — "Who is Doug Rosenberg?", "What web services does he
      offer?", "Does he teach saxophone in Chicago?"; conversational Q&A matching how people ask
      assistants. Consider whether the web-services FAQ belongs on dougrosenbergdev.com instead.
      *Shipped (`Faq.astro` emits the `FAQPage` JSON-LD); confirmed by the 2026-09-30 live
      check below. Checkbox ticked 2026-10-04. Rich Results Test run on the live URL
      2026-10-11: "No items detected", which is expected (the tool only lists types that unlock
      Google rich results, and Google stopped showing FAQ rich results for most sites in 2023).
      The Schema Markup Validator (validator.schema.org) on the live URL the same day: 0 errors,
      0 warnings, 8 items (WebPage, 4 MusicAlbum, WebSite, Person, FAQPage).*
- *(Open: tracked under "Open now".)* **Richer schema** — `Person`: `knowsAbout`, `alumniOf` (New England Conservatory), `image`,
      `worksFor`; `MusicAlbum` for the recordings; `dateModified`. `ProfessionalService` schema
      belongs on dougrosenbergdev.com. *Status 2026-10-11: `knowsAbout`, `alumniOf`, `image`,
      `MusicAlbum` and `WebPage.dateModified` were already shipped (this item was stale). Added
      stable `@id`s so the separate JSON-LD blocks link up: `WebSite.publisher`,
      `WebPage.isPartOf`/`mainEntity`/`about` and each album's `byArtist` now reference the one
      `#person` entity instead of anonymous stubs (e2e test added; CSP hashes regenerated, still
      11). **Not added:** `worksFor` — nothing on the site confirms an employer or organisation,
      so it needs Doug's call (e.g. whether to point it at dougrosenbergdev.com).*
- *(Open: tracked under "Open now".)* **Sheet-music PDFs as search content** — decide whether to make them rank ("Bach Arioso
      trombone" style queries): would need real titles/text around each file, not just links.
- *(Open: tracked under "Open now".)* **Off-site authority / entity consistency** — full checklist with profile URLs and the
      canonical bio in `docs/entity-consistency-checklist.md`. Manual steps: align every profile's
      bio + link, claim MusicBrainz/Discogs, collect third-party mentions, then add verified
      profiles to `sameAs` (BaseLayout + llms.txt).
- *(Open: tracked under "Open now".)* **Measure GEO/AEO monthly** — Bing AI Performance citations (dev site: 0 at 2026-09-29),
      Search Console name-query position, and a manual "who is Doug Rosenberg" check across a few
      assistants.
- *(Open: tracked under "Open now".)* **Dev-site content shaped for questions** — case studies / articles on dougrosenbergdev.com
      with a question as the heading and a direct answer first (e.g. what a band website costs),
      plus `Article`/`HowTo`/`Service` schema where it fits.
- [x] **Live check of intro/FAQ/schema deploy (2026-09-30)** — intro, FAQ, `FAQPage` JSON-LD and
      contact toast are in the served page; CSP header carries all 11 hashes. Still to do by hand:
      Rich Results Test on the live URL and a real send from a phone.
- [x] **Mobile contact form (2026-09-30)** — fixed header no longer covers the Name field,
      compact phone layout, success toast + scroll-to-top (shipped in PR #58).
- [x] **Contact form → customer-intake-backend Leads table (code done 2026-09-30, NOT yet
      *Done, checked 2026-11-24: the live check on 2026-10-03 (below) passed. `OriginSite` is still unconfirmed.*
      verified live).** Added `site/src/lead-forward.js`; `handleContact()` now runs a
      best-effort `POST https://admin.dougrosenbergdev.com/api/leads` alongside the email send
      (`Promise.allSettled`, 5s timeout, errors logged, never fatal — email stays the only
      channel the visitor's response depends on; same pattern as dougrosenbergdev's worker). No
      secret needed: a Worker fetch sends no Origin header, so the backend's CORS check doesn't
      apply. `source` follows the interest dropdown: `music` → `MusicBooking`, `web` →
      `DevServices` (the backend's only two `LeadSource` values); the interest is also
      prepended to the message because the backend Lead has no interest field. Added the repo's
      first unit tests (`npm test`, `node:test`, 6 tests) — they caught a real bug while
      written (`"__proto__" in obj` matching the prototype for the interest lookup; fixed with
      `Object.hasOwn`). Build, lint, `verify-csp`, `wrangler deploy --dry-run` and e2e (45
      passed) all green. **Still to do:** after merge/deploy, submit one real message from
      https://dougrosenberg.com and confirm it appears in the admin Leads table with the right
      Source (both a `music` and a `web` submission). Watch for 429s: the backend rate-limits
      5/min per `RemoteIpAddress`, which may be a shared Cloudflare/Azure egress IP.
      **Status 2026-10-03:** the forward itself was merged (PR #62) and deployed by
      2026-10-01 (seen in Cloudflare's Version History); the live submission check above is
      still not recorded as done.
      **Follow-up (2026-10-03, branch `worker-origin-site-2026-10-03`): record which site
      sent each lead.** The payload now also carries `originSite: "dougrosenberg.com"` (new
      `ORIGIN_SITE` constant), because the backend's `Source` is a business line, not a site,
      and this site sends both values. The backend (already live) validates it against an
      exact-match allowlist, so a typo would 400 the forward silently (logged only; the email
      still arrives). It is a self-reported label, not an auth check. Also fixed a length
      trap: the form accepted messages up to 5000 characters, but the backend now caps the
      stored `Message` at 4000 and the forward prepends an `[Interested in: ...]` tag (30
      characters for "Web Project"), so the form's cap is now `MAX_MESSAGE_LENGTH` = 3970,
      shared by `worker.js` and the tests. Added 2 unit tests (`originSite` for both
      interests; a message at the cap stays within 4000 after the tag) and confirmed the cap
      test fails with the naive cap of 4000 (`web: prefixed message is 4030 characters`).
      `npm test`: 11 pass, 0 fail; eslint clean (prettier already flags these files on
      `master`, unrelated). **Not yet merged or verified live:** after merge/deploy, submit a
      real `music` and `web` message and check `OriginSite = dougrosenberg.com` and the
      right `Source` in the Leads table.
      **Live check 2026-10-03 (after PR #67 merged):** submitted one `music` and one `web`
      message through the real form on https://dougrosenberg.com (both `POST /api/contact` →
      200, success toast shown) and both appeared in the admin Leads table
      (`admin.dougrosenbergdev.com/leads`) with the right `Source` — `web` → `DevServices`,
      `music` → `MusicBooking` — and the `[Interested in: Web Project]` tag in the message.
      The two test leads are named `TEST - Claude lead check (music|web) - delete`; delete them
      from the Leads table. **Still unconfirmed:** `OriginSite = dougrosenberg.com` — neither
      the Leads list nor the lead detail page displays that field, and `/api/leads/12` on the
      admin host returns the app's Not Found page, so it needs a look at the backend/database.
      The forward would have been rejected (400, logged only) on a bad value, but both leads
      arrived, which is consistent with it being accepted. Not confirmed that PR #67 itself is
      deployed to the live Worker (Cloudflare Version History not checked).
- [x] **Private Lessons section + nav note (2026-09-30; confirmed live 2026-10-24: `#lessons`,
      "Private lessons" and "Ask about lessons" are in the served page, and `llms.txt` lists it).** New `Lessons.astro` (`#lessons`, eyebrow "Teaching", h2 "Private lessons"),
      placed after Gallery and before Sheet Music, with its own divider and a sixth nav note
      (book icon, new `--note-lessons` blue). Subjects (saxophone, clarinet, flute, jazz
      improvisation, music theory) sit on a five-line staff; CTA "Ask about lessons" jumps to
      the contact form, which already defaults to the "music" interest. `StaffNav` widened
      380 → 456px (the value the 861–1010px `scale(0.74)` comment already assumed), six notes at
      76px spacing, `sectionIds` + mobile menu updated; the nav script changed so `_headers`'
      CSP hash was regenerated (`verify-csp --write`, still 11). Content is only what the site
      already said (former Career Highlights "Private Instructor & Clinician" block, moved here
      so it isn't duplicated; Highlights grid is now 2 columns). **Not on the page because
      nothing confirms it — needs Doug:** rates, in-person vs. online, studio location,
      availability. Also fixed `llms.txt`'s Highlights link (`#credibility` → `#career-highlights`)
      and added Lessons. Added e2e for the Lessons note + CTA and `lessons` in the smoke section
      list. Checked with Chromium screenshots at 1280/900/390px; not Safari/Firefox.
- [x] **Staff-divider micro-interaction + nav opacity (2026-09-30; shipped, the live CSS bundle
      contains `view-timeline` as of 2026-10-24. The education-section question below is still open).**
      Each `StaffDivider` note now stretches from a 64px circle into a pill and slides out its
      section name (Dev / Listen / About / Highlights / FAQ / Contact; new required `label`
      prop) as the divider scrolls toward the middle of the viewport, with a small
      squash-and-settle on the icon. Pure CSS scroll-driven animation (`view-timeline`), so no
      new inline script and no CSP hash change (`verify-csp` still 11); browsers without
      `animation-timeline` fall back to opening on hover; hover also tilts the icon;
      `prefers-reduced-motion` turns the animation off. Gotcha found while building: the build's
      minifier folded `animation-timeline` into the `animation` shorthand, which the browser
      then rejected entirely, so the timeline longhands live in separate, more specific rules.
      Checked with Playwright/Chromium screenshots at three scroll positions (width 64 → ~125px);
      not checked in Safari/Firefox. Also raised the nav pill and menu toggle background from
      `rgba(10,14,23,0.55)` to `0.65` (+10 points of alpha; Doug asked for "10% more opaque").
      **Open question:** whether to add a dedicated Education section — see Doug's decision;
      education currently lives under Career Highlights and the FAQ.
- [x] *Done (checked 2026-12-13): a PDF opened inline on the live site in Chrome, 2026-12-13.* **Sheet-music viewer didn't render PDFs inline (found 2026-09-30; fix in PR, NOT yet
      verified live).** Picking a piece showed a blocked/blank frame; the PDF only worked via
      "Open in new tab". Cause: `public/_headers`' global `X-Frame-Options: DENY` and CSP
      `frame-ancestors 'none'` also applied to `/sheetmusic/*`, so the browser refused the
      same-origin `<iframe>` (confirmed via `curl -I` on the live PDF; images were unaffected
      because they use `<img>`). Fix: the `/sheetmusic/*` rule now detaches both headers and sets
      `X-Frame-Options: SAMEORIGIN`; pages keep `DENY`. Verified locally with `wrangler dev` +
      `curl -I` (PDF: `SAMEORIGIN`, no CSP; `/`: `DENY` + CSP intact). Added `src/headers.test.js`
      (3 tests, fail against the old `_headers`). **Still to do:** after deploy, `curl -I` a PDF
      and open the viewer in a real browser (headless Chromium can't render PDFs, so no e2e).
      **2026-10-24:** live `curl -I` of `/sheetmusic/adagio-and-allegro-handel.pdf` returns 200
      with `x-frame-options: SAMEORIGIN`, and `/` still returns `DENY` + CSP, so the header fix
      is deployed. Only the real-browser check of the viewer is outstanding (Doug).
- *(Open: tracked under "Open now".)* **Freshness** — keep facts current, update `dateModified`, revisit periodically.
- *(Open: tracked under "Open now".)* **Same audit on dougrosenbergdev.com** — repair already shipped separately (PR #28 in that
      repo: 500s on unmatched URLs, robots.txt sitemap pointer); "Validate fix" started on Redirect
      error and Not found (404) in Search Console. Live check 2026-09-30: all 24 sitemap URLs
      return 200 with no redirects. Recheck validation ~2026-10-13.
- *(Open: tracked under "Open now".)* **Decide name + positioning, then align both sites** — found 2026-09-30: dougrosenbergdev.com
      says "Douglas Rosenberg — Full-Stack .NET Developer / ERP" (Person schema, meta author, titles);
      dougrosenberg.com says "Doug Rosenberg", web designer for musicians and small businesses. Two
      name forms and two headline jobs weakens entity resolution for search and AI assistants. Needs
      Doug's call on the canonical name and headline before any change (see
      `docs/entity-consistency-checklist.md`).
- *(Open: tracked under "Open now".)* **Dev-site blog: per-post FAQs + `dateModified`** — only 1 of 9 posts defines `faqs`, none has
      `dateModified` (schema code already supports both). FAQs are Doug's voice: draft for approval;
      set `dateModified` only when a post is actually revised.
- *(Open: tracked under "Open now".)* **Baseline metrics recorded 2026-09-30 (Google Search Console, last 28 days)** — recheck
      ~2026-10-13 for before/after:
      - dougrosenberg.com: 5 clicks, 78 impressions, avg position 5.9; only name queries
        ("doug rosenberg" 40 impressions, "douglas rosenberg" 1); Domain property still processing
      - dougrosenbergdev.com: 2 clicks, 11 impressions, avg position 9.3; only "doug rosenberg"
      - Bing: dougrosenberg.com "check back in 48 hours"; dougrosenbergdev.com AI citations 0
      - Reading: indexed and findable by name, but nothing yet for non-name queries ("jazz
        saxophone lessons Chicago", "website for my band") — expected this early.
      - **2026-10-10 check (read-only, via signed-in Chrome):**
        - Search Console, dougrosenberg.com Domain property (2026-09-28 to 2026-10-08): 3 clicks,
          28 impressions, 10.7% CTR, avg position 6.1; only query "doug rosenberg" (1 click, 11
          impressions). Same name-only pattern as the baseline.
        - Bing, dougrosenberg.com: 0 clicks/0 impressions 2026-10-01 to 2026-10-08. Sitemap index
          imported and crawled 2026-09-30 but only 1 URL discovered; Site Explorer shows 13
          indexed / 1 error / 27 warnings / 4 excluded, and the home page's last crawl is
          2026-06-09 (old Blazor site), so Bing hasn't recrawled the rebuild.
        - GA4 (property DougRosenbergDev, `G-BGSJ1FWPTF`; its page titles are dougrosenbergdev.com's
          pages, a separate repo, so this is the dev site's traffic and says nothing about
          dougrosenberg.com, which has one sitemap URL, `/`, already submitted to Bing
          2026-09-29), last 28 days: 5,383 users but 5.64%
          engagement rate and 0s avg engagement time. About 85% of users come from data-center
          cities (Flint Hill, Des Moines, San Jose, Phoenix, Boydton, Cheyenne, Moses Lake,
          Quebec City); 521 of 524 sessions in the last 7 days were "direct". Treat GA4 totals and
          key events (including the 2026-10-02/03 spikes) as bot traffic, not visitors. GA4 already
          filters known bots and its filters are IP-based, so use a city-exclusion comparison to
          read real traffic.
      - **2026-10-11 follow-up:**
        - **Superseded 2026-12-08:** `G-BGSJ1FWPTF` is now the stream of a separate
          dougrosenberg.com property; see "Analytics check (2026-12-08)".
        - GA4 has one web stream (`dougrosenbergdev.com`) and every page path in the 28-day report
          is a dev-site page. This repo's `BaseLayout.astro` loads the same `G-BGSJ1FWPTF` tag, so
          dougrosenberg.com hits may also land here; not confirmed (no hostname breakdown checked).
          Don't read GA4 as dougrosenberg.com's performance until that's confirmed.
        - Bing, dougrosenbergdev.com: sitemap index crawled 2026-10-07 (24 URLs discovered);
          6 indexed / 0 error / 1 warning / 1 excluded; home page last crawled 2026-10-05. The
          warning is an old `/portfolio` path that still 404s (not in the sitemap); the exclusion
          is the `http://` root (Bing logged a 301 in Aug, but a live check showed 200 on http, so
          the http-to-https redirect may be missing at the host; unchecked).
        - Submitted 5 dev-site URLs via Bing URL Submission on 2026-10-11 (`/services/`,
          `/musician-websites/`, `/chicago-web-design/`, `/webdesign/`, `/consulting/`; quota 100
          to 95). Recheck their indexing in Site Explorer in a few days.
        - GA4 city-exclusion comparison: building it by hand in the GA4 UI (Add comparison > City
          does not exactly match the 8 data-center cities, Apply, don't Save). Built and applied
          2026-10-11. Result: the exclusion works mechanically, but the remaining traffic
          still has the same bot-shaped spikes, and Chicago (616 users) shows the same profile as
          the data-center cities (6.47% engagement rate, 0.06 engaged sessions per user, 3s
          avg engagement). Across all cities, 6,350 users gave only 430 engaged sessions; best
          city engagement rate is 14%. Conclusion: no city filter recovers a real-visitor signal.
          Also, Consent Mode is denied site-wide (cookieless pings), so GA4 counts nearly every
          user as new (6,303 of 6,350) and engagement metrics may undercount real visitors, which
          makes an engagement-time comparison unreliable too. Decision: stop tuning GA4; judge
          performance from Search Console, Bing, and Cloudflare Web Analytics (beacon already in
          `BaseLayout.astro`), and treat GA4 as a rough check only.
        - Cloudflare Web Analytics (bots excluded), last 30 days as of 2026-10-11: the music site
          (dougrosenberg.com + www, tracked under the `dougrosenbergmusic.doug-rosenberg.workers.dev`
          site entry that the layout's beacon token belongs to) had 380 visits / 420 page views;
          dougrosenbergdev.com had 150 visits / 250 page views (GA4 showed about 6,400 views for
          the same site, roughly 25x more). The separate "dougrosenberg.com" automatic-setup entry
          shows 0 and can be ignored. These are the first usable human-traffic numbers for the
          music site; I did not check country or page breakdowns. Use these as the baseline for
          future rechecks alongside Search Console.
      - **2026-10-15 recheck (read-only, via signed-in Chrome):**
        - Search Console, dougrosenberg.com Domain property (2026-09-28 to 2026-10-13): 3 clicks,
          34 impressions, 8.8% CTR, avg position 6.6 (10-10 check: 3 / 28 / 10.7% / 6.1). Still one
          query, "doug rosenberg" (1 click, 17 impressions). Impressions crept up; nothing for
          non-name queries yet.
        - Cloudflare Web Analytics (bots excluded), music site entry: 400 visits / 440 page views
          over the last 30 days (10-11 baseline: 380 / 420). The last 24 hours alone had 78 visits /
          81 page views, about 20% of the 30-day total (+7.7k% vs the prior period), on
          `/easternblok`, `/`, `/press`, and a www `/sheetMusic/...` page. Cause not checked (no
          referrer or country breakdown pulled); the Eastern Blok and press pages are new, so a
          shared link is plausible but unconfirmed. Core Web Vitals: LCP 100% good (P75 785ms), CLS
          100% good, INP 83% good / 17% poor (10 hits on `html>body`, 2,792ms, likely slow-device
          taps); avg page load 1,024ms.
        - **Cloudflare visits breakdown (30 days, pulled later 2026-10-15; counts are rounded to
          the nearest 10): 210 of the 400 visits have host `localhost`, i.e. local dev traffic
          (the beacon fires from `npm run dev`). Real visits are about 190: `dougrosenberg.com` 160,
          `www.dougrosenberg.com` 30. So the 380 / 400 baselines above overstate human traffic by
          roughly half; filter Host to the two real hostnames for future rechecks. Sources: direct
          380, `l.facebook.com` 10, `scriblihelp.com` 10. Countries: US 340, China 40, Netherlands
          10, Canada 10 (the China visits may be bots that Cloudflare didn't exclude). Devices: 250
          desktop / 150 mobile; Chrome 240, ChromeMobile 90. Not broken down by host: the
          last-24-hour spike, so whether it is dev traffic (likely, given the branch work) is
          unconfirmed. Possible fix: skip the beacon when the host is `localhost` in
          `BaseLayout.astro` (not done).**
        - GA4 (28 days, 2026-09-17 to 10-14): about 7,400 views / 7,300 users, 1.02 views per user,
          ~0s engagement; every page title is a dougrosenbergdev.com page, same bot-shaped profile as
          10-10/10-11. GA4 flagged `/` views falling to 1 on 2026-10-09 (expected 151), all
          Safari/Apple; read as a bot wave ending, not verified. Still not usable for this site.
        - Bing, dougrosenberg.com (Site Explorer, after signing in): crawl info unchanged at 13
          indexed / 1 error / 20 warnings / 6 excluded (10-10: 13 / 1 / 27 / 4). The home page's
          last crawl is still 2026-06-09 (5.1KB document, the old Blazor site), so Bing has not
          recrawled the rebuild six days after the 10-10 check and about 2.5 weeks after the sitemap
          import. Search Performance on the Bing home page: 0 clicks / 0 impressions for 2026-09-07
          to 10-13. Site Explorer's 6-month view shows 5 clicks / 57 impressions, all from before
          the rebuild. Submitted `/`, `/easternblok` and `/press` through Bing URL Submission on
          2026-10-15 at 23:21 CT (Bing confirmed "3 URLs submitted"; `/` had also been submitted
          2026-09-29 with no recrawl since). Recheck Site Explorer in a few days for a new last-crawl
          date on `/`.
        - Bing, dougrosenbergdev.com: 7 indexed / 0 error / 1 warning / 1 excluded (10-11: 6 / 0 / 1
          / 1); home page recrawled 2026-10-11 (106.2KB, 200). I did not check whether the 5 URLs
          submitted 2026-10-11 are the new indexed one.

- *(Open: tracked under "Open now".)* **2026-10-15 — Getting more traffic (plan after the recheck above).** Real traffic is about
      190 visits / 30 days, nearly all direct or name searches. Off-site links and mentions
      will move that more than on-site tweaks. Status:
      - [x] **Stop counting localhost.** The Cloudflare beacon and gtag.js are now injected by the
            inline script in `BaseLayout.astro` only when the hostname isn't `localhost`,
            `127.0.0.1` or `[::1]`. Regenerated the CSP hashes (`npm run build && npm run
            verify-csp -- --write`; `verify-csp` passes, 12 hashes). Added two e2e tests in
            `e2e/smoke.spec.ts` (no analytics scripts on localhost; both injected on
            `site.localhost`); confirmed the localhost test fails against the pre-fix build and
            passes after. Unit tests (48) and the full e2e suite pass. Not live until merged and
            deployed; check Cloudflare's Host breakdown afterward to confirm `localhost` stops
            growing.
      - [x] **Google "Request indexing" for `/easternblok` was rejected (2026-10-15)**, correctly:
            `/press` and `/easternblok` are deliberate drafts (`noindex`, left out of the sitemap
            via `DRAFT_PAGES` in `astro.config.mjs`) until Doug's own text is in. Not changed,
            since it's recorded as deliberate. The 2026-10-15 Bing URL Submission of those two
            pages was therefore wasted (Bing will see `noindex`); `/` is the useful submission.
            Search Console's URL Inspection also says Google doesn't know `/easternblok` at all.
            **Don't request indexing for either until it is out of `DRAFT_PAGES`.**
            **Update 2026-10-16:** `/easternblok` is out of draft (PR #82, merged and deployed
            the same evening; checked live: no `noindex`, in `sitemap-0.xml`, new story text
            served): Doug's story text is in, `noindex` removed, page added to the sitemap.
            `/press` is still a draft. Submitted after the deploy, ~21:35 CT:
            - Google Search Console: "Request indexing" for `/easternblok` accepted ("added to a
              priority crawl queue"; the 10-15 request had been rejected for `noindex`).
            - Bing URL Submission: `/easternblok` accepted (quota 99 of 100 left).
            - IndexNow for `/` and `/easternblok`: `npm run indexnow` failed with `ECONNRESET`
              to `api.indexnow.org` (also from curl), so I POSTed the same payload to
              `https://www.bing.com/indexnow` instead, which returned 202 (accepted). The
              script's endpoint may be blocked from this machine; try it again from another
              network, or point `ENDPOINT` at the Bing one.
              **2026-10-24:** it failed the same way again (Node v26.7 `fetch` to
              `api.indexnow.org` gets `ECONNRESET`; Node GETs to `www.bing.com` and the site itself
              work, and curl to `api.indexnow.org` answers). `ENDPOINT` in
              `site/scripts/indexnow.mjs` now points at `https://www.bing.com/indexnow`.
              Doug ran `npm run indexnow` after that change (2026-10-24, evening) for `/`, `/easternblok`,
              `/easternblok/press` and `/press`: `IndexNow responded 200`.
            - Recheck in ~1 week: Search Console URL Inspection for `/easternblok` (indexed?)
              and Bing Site Explorer last-crawl dates for `/` and `/easternblok`.
      - [x] **Eastern Blok story written 2026-10-16.** Sources: the band's own 2007 bio (Wayback
            capture of `easternblok.net/bio.html`, 2007-07-09, saved in
            `../press-archive/easternblok-net-bio-2007/` outside git), the All About Jazz promo
            bio (2008) and Budd Kopman's *Folk Tales* review, the show list, and Doug's
            confirmations in chat on 2026-10-16: *Underwater* is 2011, don't say how the band
            ended, there was one lineup (Goran Ivanovic guitar, Doug saxophone/flute/clarinet,
            Matthew Ulery bass, Michael Caskey drums), include the LA Times and Time Out quotes.
            The page says those two quotes come from the 2007 bio and that the original articles
            haven't been found; still unsourced (same gap as the Tribune quote). The show count
            and state count in the story are computed from `eastern-blok-shows.json`. Still open:
            the "year to confirm" notes on the first two albums (some sources say 2005 for the
            first, All About Jazz lists 2008 for *Folk Tales*); they stay visible on the page.
      - *(Open: tracked under "Open now".)* **Share the new pages where people already are** (needs Doug; I can't post). Facebook
            already sent visits. Eastern Blok's own channels, Chicago/Balkan music groups, venues
            and bandmates linking to the show history. Blocked on `/easternblok` leaving draft,
            since it carries `noindex` (sharing the link still works, it just won't rank).
      - *(Open: tracked under "Open now".)* **Claim and align profiles** (needs Doug): same name, bio and site link on LinkedIn,
            GitHub, Bandcamp, Discogs, MusicBrainz, All About Jazz musician pages (the archive has
            AAJ pages for Eastern Blok and Goran Ivanovic whose bios may allow a website link).
      - *(Open: tracked under "Open now".)* **Pick 3-5 non-name searches to target.** Today only "doug rosenberg" shows up.
            Candidates: sheet music titles (the `/sheetMusic/` page already gets visits; the 7
            missing PDFs and the ranking decision are still open), "Eastern Blok Chicago",
            "jazz saxophone lessons Chicago", "website for my band".
      - *(Open: tracked under "Open now".)* **Turn the press archive into links** (needs Doug to send). The archive has 39
            entries; the ones worth asking for a link to dougrosenberg.com (or `/easternblok` once
            it's live) are live pages that name Doug: All About Jazz (reviews and the Eastern Blok
            musician page), Minor7th, WBEZ Morning Show, Chicago Reader, Sun-Times, Jazz Review.
            Nothing was sent. A published link on a review matters more than any on-site change.
            Also depends on deciding the `/press` page's draft status.
      - *(Open: tracked under "Open now".)* **Press for each Eastern Blok gig (started 2026-10-23).** Added 16 entries to
            `site/src/data/eastern-blok-press.json` (all `approved: false`), each with a
            `showDates` list: four World Music Central tour releases (2006-03, 2007-07, 2008-03,
            2008-09, band copy, 53 dates between them), All About Jazz on the 2009-08-28 St. Louis
            Art Museum show, the MSUM post for 2009-09-18, FLOOD for Mayne Stage 2010-12-08, DCist
            for Twins Jazz 2008-05-29, JazzNearYou for 2012-07-06, five Chicago Reader pages, The Tartan (CMU student paper) photo caption for 2008-03-22, and the Princeton Weekly Bulletin calendar for 2008-03-24. Campus and school papers: nothing else found; the Daily Illini (Illinois Digital Newspaper Collections) and Michigan Daily archives sit behind a Cloudflare "verify you are human" check and need Doug to run by hand.
            Six dates turned up that are not in `eastern-blok-shows.json` (plus 14 announced-only 2006 tour dates noted in the WMC entry): 2006-08-30 (HotHouse
            club tour), 2006-09-10 (Around the Coyote), 2008-10-13 (Omaha university), 2012-07-06
            (Thompson House, Newport KY), 2012-07-22 (Milwaukee Avenue Arts Festival), and the 2004
            Chase Cafe duo. They are flagged, not added to the log. **Still open:** the Reader's
            site holds only about a dozen pages naming the band, so most Chicago dates (Katerina's,
            Martyrs', Double Door, Metro, Hideout, Jazz Showcase) have no press found; the old
            Reader event pages are only in the Wayback Machine (offline during this session).
            Next: retry Wayback for `chicagoreader.com/chicago/*` event pages, ask Doug for any
            clippings, and check each campus paper's own archive. Fredonia 2011-04-12 is still
            Access Denied.
      - *(Open: tracked under "Open now".)* **Old easternblok.net second pass (2026-10-23).** The band's own 2008 Press and News
            pages (Wayback 2008-06-09 and 2008-08-28, saved in `press-archive/easternblok-net-site/`)
            list reviews the earlier sessions never saw. Added 14 more entries to
            `eastern-blok-press.json` (all `approved: false`, 60 in total): WSKG/Scott Hollis review
            of Binghamton 2008-03-27 (names Doug), Bi-Co News (Haverford student paper) review of
            2007-09-22, CS Magazine "Blok Party" feature (quotes Doug), PLAYBACK:stl and Phantom
            Tollbooth reviews of *Folk Tales*, Resident Media Pundit review of the first album,
            Radio Muse, ALARM 2007, the WBEZ 848 studio performance (unverified), a guestbook
            entry tying 12 fan comments to show dates, and others. Leads that could not be
            retrieved are in `unfetchedLeads`. **Doug's own non-Eastern-Blok dates** went into
            `press/candidates.json` (4 entries, `press.json` regenerated): the Reader's Critic's
            Choice by Neil Tesser on Bob Moses with Doug at the Velvet Lounge 2004-04-02/03, the
            Doug Rosenberg Trio's Friday/Saturday run at Montage in Naperville (about 48 weekly
            Reader listings, 2003-02 to 2004-01), the Keyon Harrold/Doug Rosenberg Quintet at
            Chase Cafe 2003-05-08, and the Doug Rosenberg Quartet at Around the Coyote 2006-09-08.
            **Missing from `/easternblok` vs the old site (not built):** audio (the old site's MP3s
            have no Wayback capture, so use the Internet Archive fan recordings or Doug's masters),
            track lists and personnel per album (*Folk Tales* lists Doug on tenor sax, clarinet,
            bass clarinet and flute, plus guest cellist Michael Freilich), the news timeline, the
            photo gallery (Gareth Glynn Ash's MCA 2007-09-19 and Copernicus 2007-11-24 shots need
            his permission), the campus "History of Balkan Music" program, the 2012 pledge drive
            (Fredonia residency, Vermont high school visit), and the guestbook.
            **Same day, third pass:** read the Amazon pages in Chrome (first album 3 customer
            reviews, one naming Doug; *Folk Tales* 1; *Underwater* none) and added 3 entries (63
            in `eastern-blok-press.json`). The Illinois Digital Newspaper Collections and Michigan
            Daily archives opened with no CAPTCHA and had no hits. Still not reachable:
            fredonia.edu (Access Denied), chamber-music.org (certificate error, not bypassed),
            the Wayback copy of the old Reader event pages (`chicagoreader.com/chicago/.../Event?oid=`;
            CDX found only Goran's trio and Fareed Haque pages). Ideas left: Doug's own press kit
            files, a library card for Tribune/Sun-Times/Daily Herald/Chicago Free Press archives,
            and asking Goran for clippings.
      - [x] **Live photos and video on `/easternblok` (2026-10-23, Doug asked for any that turned
            up).** Added three live portraits (Doug on sax, Goran on guitar, Matthew Ulery on bass)
            from the old site's 2007 pages, shown no wider than their own 233-313px, and a Video
            section (left out on purpose: a Katerina's clip (`82syl1nnedU`) titled "4-4-13", which
            would date it a year after the band's last logged show; add it back if Doug confirms
            the date) (`VideoLog.astro`, data in `src/data/eastern-blok-video.json`, 15 clips, test in
            `eastern-blok-video.test.js`). The lead clip is the fan video of the Rockford Waterfront
            Festival set closer with fireworks (YouTube `GSe24EvmetI`, confirmed by playing the last
            minute). Video is **linked, not embedded**: the CSP allows no third-party frames, and
            I did not loosen it; embedding means adding `frame-src https://www.youtube-nocookie.com`
            to `public/_headers`, Doug's call. The old site's other ~35 live photos (Gareth Glynn
            Ash's MCA, Copernicus, Rockford and HotHouse shots, plus Tijana's) are lost: Wayback
            saved only the six band-portrait files and Ash's gallery is offline everywhere I
            checked, so those need the originals from Doug, Goran or the photographers. Photo
            credits: Goran's carries Saverio Truglia on the image; Doug's and Matthew's photographers
            are unconfirmed. Clips that point at dates not in the show log, to add by hand in
            `press/easternblok-shows-overrides.json` if wanted: 2006-07-22 Wicker Park Fest,
            2009-03-13 Chicago Cultural Center World Music Series, and two titled 4-4-13 Katerina's
            (2013-04-04) and "BRVS 08.13.13" (2013-08-13), which are after the band's last logged
            show and may be a reunion or a mis-titled upload. The Mick's Omaha 2008-10-18 set
            exists as a full 1h08m video (YXcIRQrg7Iw).
      - [x] **Press archive page `/easternblok/press` (2026-10-23, Doug asked to publish everything
            found).** Approved 55 entries in `eastern-blok-press.json` (60 now show) and regenerated
            `press/press.json`. Not approved, on purpose: fan and forum comments (Amazon, Head-Fi,
            the old guestbook; private people's words) and the Live Music Archive recording (it is
            already in the show log). The page (`PressStrip`, `PressWall`, `PressYears`, data logic in
            `src/data/press-archive.js`, tests in `press-archive.test.js`) shows a 2004-2013 tick
            timeline, the 18 reviews and features as short quotes (split into those that name Doug
            and those that don't), and every other piece by year with its type, a link, an archived
            copy where one exists, and flags for band-issued, print-only and unconfirmed items.
            `/easternblok` links to it. It renders only `approved: true` entries, so un-approving
            one removes it. Quotes are capped at 30 words; band-issued bios never get a quote.
            Not checked on a phone (the browser window would not resize); desktop checked.
            Next: more searching (Tribune/Sun-Times archives, the print Reader, Snarky Puppy dates),
            and ask Doug to confirm the Montage and Chase Cafe entries are him.
      - *(Open: tracked under "Open now".)* **Snarky Puppy tours (2026-10-23).** Eastern Blok supported Snarky Puppy on at least two
            runs. 2008-10-28 Frequency, Madison and 2008-10-29 The Jazz Estate, Milwaukee are marked
            "with Snarky Puppy" on the band's old calendar (the show-log generator dropped those
            notes). The spring 2011 tour (Snarky Puppy's blog, "Spring Tour Dates!", 2011-03-13,
            Wayback) lists "w/ Eastern Blok" on 3/29 Mayne Stage Chicago, 3/30 Rudyard Kipling
            Louisville, 4/1 Hailey's Denton, 4/2 Prophet Bar Dallas, 4/6 Blue Nile New Orleans,
            4/7 and 4/8 Thirsty Hippo Hattiesburg, and Doug says every date around the Texas ones
            was with them. Both are recorded under `tours` in `eastern-blok-press.json`. **No press
            on any of these dates found yet** (searched local papers and student papers by the
            tool; Courier-Journal, Hattiesburg American, Journal Sentinel and Tribune are blocked to
            it). Next: Doug, Goran, Michael League or Zach Brock for clippings and photos; LEO
            Weekly and Daily Cardinal archives by hand; setlist.fm. **Done same day:** the show list now
            says "with Snarky Puppy" on 10 rows (the 9 above plus 2011-04-04 Artmosphere, Lafayette, which Doug confirmed 2026-10-23) and the summary counts them (new `with` field in
            `press/easternblok-shows-overrides.json`, copied through by `easternblok-shows.cjs`, shown by
            `ShowLog.astro`; show list regenerated, only those rows changed). Snarky Puppy's own list has a separate University of Louisiana date that
            night without Eastern Blok; Doug said that one is not marked.
      - *(Open: tracked under "Open now".)* **Decide the site's primary goal:** music (Eastern Blok, sheet music, lessons) or dev
            services. The audiences and search terms differ; traffic grows faster with one.
      - [x] *Obsolete (checked 2026-12-13): the one-week window passed; see Search Console under Open now.* **Recheck in ~1 week:** Bing Site Explorer last-crawl date for `/` (submitted
            2026-10-15 23:21 CT), Search Console, and Cloudflare filtered to the two real hostnames
            (`dougrosenberg.com`, `www.dougrosenberg.com`).

- [x] **2026-10-16 — Sheet Music Library fills its card on desktop.** The card was about 480px tall
      in a 868px window: the piece list was capped at 420px and the viewer floored at 420px, so
      both stopped well short of a PDF page. `.sheet-music__panel` is now
      `clamp(560px, 85vh, 860px)` tall with one stretched grid row; the list and the viewer (and
      the open PDF/image frame) fill its full inner height, and the list scrolls inside it. Below
      800px the layout is unchanged (stacked, list capped at 260px, frame min 380px). Also fixed a
      latent bug found on the way: the hidden `<img>` still took half the viewer (a global
      `img { display: block }` beats `[hidden]`), now `.sheet-music__frame[hidden]
      { display: none }`. Added an e2e test (1440x900: list bottom, viewer height and frame
      bottom all match the card's inner box; it failed before the fix). Checked by screenshot on
      desktop and mobile with a PDF and an image piece. Branch
      `sheet-music-full-height-2026-10-16`, not yet merged.

- [x] **2026-10-16 — URL hash follows the section in view.** Reported: clicking a CTA like "Let's
      Talk About Your Site" wrote `#contact` into the URL, and neither scrolling elsewhere nor the
      logo ever cleared or changed it (the screenshot showed `/#contact` while on the Sheet Music
      Library). Cause: the nav buttons and logo deliberately avoid the URL (`preventDefault` +
      `scrollIntoView`), but plain `href="#contact"` / `#listen` links (DevServices, Lessons, the
      hero terminal) do a native jump, and nothing updated the hash afterward. Fix in
      `StaffNav.astro`: a second IntersectionObserver over the 13 page sections
      (`hero`, `intro`, `dev`, ..., `contact`) calls `history.replaceState` (debounced 150ms, no
      new history entries) so the hash tracks the visible section and is removed at the hero. A
      deep link like `/#contact` is left alone until the page reaches that section or the visitor
      scrolls/presses a key (the browser's smooth jump passes through other sections first, which
      overwrote it in the first attempt). CSP hashes regenerated (12). New
      `e2e/url-hash.spec.ts` (4 tests x 2 projects; 3 fail against the old code, the deep-link one
      guards the regression the first attempt had); full e2e 86 passed, 6 skipped, plus lint,
      `astro check`, `verify-csp` and the 48 unit tests. Branch `anchor-hash-sync-2026-10-16`,
      not yet merged. Note: `/#intro` now appears in the URL just below the hero; that is
      intentional (every section id), say if you'd rather clear it too.

- [x] **2026-10-16 — UI round, part 1: mobile audit + first five fixes.** Audited the production
      build of `/` and `/easternblok` at 360/390/768px (screenshots, tap-target and overflow
      measurement; no page-level horizontal scroll at any width). Fixed:
      1. Intro read "debut album*Better Than TV*": the build dropped the line break before `<em>`
         (`Intro.astro`, now an explicit `{' '}`).
      2. Highlights' school list ended almost every wrapped line on phones with an orphan "·".
         The separator is now a `::before` in the gap ahead of each item, and the list is shifted
         left one gap and `clip-path`-clipped, so line-start dots fall outside the clip.
      3. "Artists performed with" split names across lines ("Bobby / Broom"). Now a `<ul>`, one
         `nowrap` item per name, same clipped-separator technique.
      4. Sheet Music rows rendered in the browser's button font (`font-family: inherit`).
      5. Fixed logo + hamburger sat over body text the whole way down on phones. At ≤860px they now
         slide up out of view while the visitor scrolls down and return on any scroll up (fade
         instead of slide under `prefers-reduced-motion`); always shown near the top, while the
         menu is open, and when keyboard-focused. Script in `Logo.astro` (so `/easternblok` gets it
         too) sets `html.chrome-hidden`. Only the visitor's own scrolling (touchmove, wheel,
         scroll keys) hides them: the first version also hid them during a CTA's smooth jump to
         `#contact`, leaving no menu button on arrival (caught by `url-hash.spec.ts`). Desktop
         unchanged. CSP hashes regenerated (13).
         **Removed 2026-10-17 (part 4)** at Doug's request: "I want the nav bar to remain fixed. I
         like the logo and hamburger always available."
      Tests: new `e2e/text-flow.spec.ts` (intro space, button font, dot lists at 360/390: rows
      start flush, no trailing dot, no wrapped name) and a header block in `nav.spec.ts`
      (hide/show on `/` and `/easternblok`, toggle stays while menu open, CTA jump keeps header,
      desktop ignores the class). All new tests except the CTA-jump guard fail against the old
      code. Full e2e 103 passed, 11 skipped; nav + url-hash specs 5× repeated with no flakes;
      lint, `astro check`, `verify-csp`, 48 unit tests. Chromium only, not Safari/Firefox or a
      real phone. Branch `ui-polish-mobile-2026-10-16`, not yet merged.
      **Part 2 (2026-10-17), tap targets:** `/easternblok` "Listen ↗" links grew from 57×18 to
      73×44px and the press outlet links (`QuoteLedger`) from ~15 to 32px tall, both with
      padding cancelled by negative margin (layout unchanged, checked by screenshot at 360px).
      Dev reel channel lights were already a deliberate 24×24 (WCAG 2.5.8; the audit's 26px was
      the remote's rotation); they now take taps across 24×44 via an invisible `::before`, so the
      focus ring and active glow stay circles. Left alone on purpose: the footer "See how it was
      rebuilt" link (in a sentence; `Footer.astro` documents it under the inline-link exception)
      and the remote overlapping the screenshot (recorded in `DevServices.astro` as Doug's call).
      New `e2e/tap-targets.spec.ts` (3 tests, all fail against the old code); full e2e 106
      passed, 14 skipped; lint, `astro check`, unit tests, `verify-csp` (13, no script change).
      **Part 3 (2026-10-17), layout touch-ups + micro-interactions** (branch
      `ui-polish-round2-2026-10-17`):
      - Reel "On air" and channel-count labels each sit on a dark on-screen-display chip, so
        they no longer print over each client site's own logo.
      - Recordings (home) and `/easternblok` albums are compact rows on phones (≤520px): a 112px
        cover beside the text instead of four full-width covers.
      - `/easternblok`: members are a grid (2×2 on phones down to 360px, one row on desktop; names
        scale slightly so none wrap); year labels have a fixed width so show counts line up.
      - FAQ divider has its own question-mark icon (`help`) instead of reusing About's person.
      - Dev and Contact are left-aligned on phones (≤760px) like every other section; desktop
        Contact stays centered as the closing section. DESIGN_NOTES lists centered stacks as an
        AI-site tell.
      - Micro-interactions, all CSS (no script, CSP unchanged at 13), all off under
        `prefers-reduced-motion`: FAQ questions and show years slide open (`::details-content` +
        `interpolate-size`; other browsers open instantly as before) with a "+" that rotates to
        "×" (the FAQ had no open/closed indicator at all: `display: flex` drops the marker);
        press timeline entries rise in on scroll (`animation-timeline: view()`, separate
        timeline rule per the StaffDivider minifier gotcha); Sheet Music rows get a press
        scale and a brass bar on the open piece.
      - Not changed: the About photo's narrower, offset frame is the asymmetric layout
        DESIGN_NOTES asks for, not a bug.
      New `e2e/polish.spec.ts` (12 tests; the layout and indicator ones fail on the old code,
      the press-visibility ones guard the new reveal, including under reduced motion). Full
      e2e 123 passed, 19 skipped; lint, `astro check`, unit tests, `verify-csp`. Screenshots
      at 390px; Chromium only, not Safari/Firefox or a real phone.
      **Part 4 (2026-10-17), fixed header back + hover feedback** (branch
      `nav-fixed-comments-hover-2026-10-17`):
      - Removed the hide-on-scroll header from part 1 (Doug wants the logo and hamburger always
        available). `Logo.astro` and `StaffNav.astro` are byte-for-byte back to their pre-#86
        versions; CSP back to 12 hashes. `nav.spec.ts` now asserts the logo and toggle stay in
        view through a real wheel scroll on `/` and `/easternblok` (fails against the hiding
        version).
      - Removed the internal dev comments from the live HTML (see the item below).
      - Micro-interactions, CSS only, all off under `prefers-reduced-motion`: the three arrow
        CTAs (hero primary, both Dev buttons) wrap "→" in an `aria-hidden` span that nudges 4px
        forward on hover/focus, so the link's accessible name is now just its words; every
        `.cta` presses in (scale 0.97) on tap; `.cta`'s `transition: all` is now a named list.
        Recordings covers push in (scale 1.04) inside the card on hover, and cards settle when
        pressed. The contact button's disabled state, used only while sending, now shows
        drifting diagonal stripes under "Sending..." instead of a static dimmed button (no
        script change). Desktop nav active state left as is: the current note already pulses
        at full opacity while the rest dim.
      New tests: 3 hover/progress tests in `polish.spec.ts` and the no-comments smoke tests,
      all failing on the old code. Full e2e 131 passed, 19 skipped; lint, `astro check`, unit
      tests, `verify-csp` (12). Hover states checked by screenshot at 1280px; Chromium only.
      **Part 5 (2026-10-17), motion pass** (branch `motion-pass-2026-10-17`). Doug asked what a
      good amount of micro-interaction is. The rule adopted: feedback motion (hover, tap, focus)
      on nearly everything interactive at 0.15-0.3s; scroll reveals once per section at most;
      looping ambient motion limited to 1-2 things per screen. Measured against that:
      - **Motion tokens** in `global.css` `:root`: `--ease-spring` (the overshoot curve used for
        icons/arrows/indicators), `--ease-out`, and `--dur-fast/base/med/slow` (0.15/0.2/0.3/
        0.45s). Every `transition:` in `src/` now uses them; 0.25s became 0.3s and 0.35-0.4s
        became 0.45s. Exception: Gallery's 0.5s reel slide (a carousel move, not feedback).
      - **Nav calmed down:** the six inactive desktop staff-nav notes no longer breathe forever
        (the nav is fixed, so they looped on every screen and drowned out the active note's
        pulse). They sit still and swell/tip on hover or focus instead (`scale`/`rotate`
        properties, so they stack on the active pulse's `transform`). The active note keeps
        its pulse. Hero haze, title shimmer, cursor and chips left as they are: the chips
        already show about two at a time, and tablet/phone already freeze the rest.
      - **Sticky hover on phones fixed:** every hover-driven *movement* (CTA lifts and arrow
        nudges, album lift + cover push-in, logo scale, Dev screen zoom and remote tilt, hero
        terminal, contact button lift, divider icon spin and the no-scroll-timeline divider
        fallback) is now inside `@media (hover: hover)`, with `:focus-visible` kept separate.
        On touch, `:hover` used to stick to the last tapped element. Colour-only hovers left
        as is. The logo also gained a press (`:active`) state and a reduced-motion rule (it
        had none).
      - **Lessons subjects:** they aren't links, so hovering no longer slides the row over like a
        menu item; only the little note-head dot tips and swells.
      - **Motion for the still sections:** a shared `.scroll-rise` reveal in `global.css`
        (`QuoteLedger` now uses it instead of its own copy; `--rise-range` tunes it, with a
        small stagger on second columns) on the Highlights blocks and school list and the
        Performance venue groups and artist list. About's brass frame slides out from behind the
        photo as it scrolls in. Each press-era bracket draws itself in top to bottom (left to
        right on phones, where it's a rule). Its link gets the CTA arrow nudge, with the arrow
        `aria-hidden`, so the accessible name is now "The archive" / "All press". Footer social
        underlines grow out from the middle. All scroll-driven (no script, CSP unchanged at 12),
        all off under reduced motion; browsers without scroll timelines show everything static.
      - **Divider comment corrected:** the pill reveal follows scroll both ways (it closes
        again if the divider sinks back toward the bottom edge). Kept on purpose; the comment
        used to say it "stays open".
      New `e2e/motion.spec.ts` (10 tests). The 7 that test new behaviour fail on the old code;
      the other 3 are guards (mouse hover still moves, the bracket ends fully drawn, reduced motion
      disables the reveals). Full e2e 145 passed, 25 skipped. One run had 3 "tearing down context"
      timeouts under load in contact/gallery specs; they passed on rerun and on a 2-worker full run.
      Lint, `astro check`, 48 unit tests, `verify-csp` (12). Screenshots at 1280px and Pixel 7,
      mid-reveal and hovered. Chromium only, not Safari/Firefox or a real phone.
      **Part 6 (2026-10-18), footer socials as icons** (same branch). Doug prefers icons to the
      text links, and wants more cross-links: the row is now five 44px round icon links
      (Lucide-style strokes, like the nav), each named by a visually hidden label with "(opens in
      a new tab)". The fifth is new: dougrosenbergdev.com, with the nav DEV note's `</>` mark and
      red. They lift on hover (mouse only) and press on tap. This replaces the grow-in underline
      from part 5. Five more layouts for the whole footer are on the "Footer Redesigns" canvas
      (https://claude.ai/artifact/RQPGm7f74mJm67m3rRmDtu), still undecided. `motion.spec.ts`
      checks names, order, the dev href and 44px targets; it fails on the old footer. Full e2e 147
      passed, 25 skipped; lint, `astro check`, `verify-csp` (12).

      **Part 7 (2026-10-18), "Liner notes" footer** (same branch). Doug picked concept 2 from the
      canvas. The canvas is also saved in ui-lab as
      `artifacts/dougrosenbergmusic/footer-redesigns/`. The footer is now an album back cover in a
      brass hairline frame: "Side A" numbers this page's six sections (01–06), "Side B" holds the
      cross-links (Eastern Blok archive, All press, dougrosenbergdev.com, the rebuild post), and
      "Personnel" has the part 6 icon row plus a credits line built from the About tags. The dev
      link from concept 3, "Two doors", was folded in as track 09, "Want a site like this one?",
      and the dev icon is now the one filled circle in the row. The old centered byline, which
      linked to the dev site, and the separate proof line moved into Side B and the credits. On
      hover a track title shifts with `translate` instead of padding, so the row doesn't reflow.
      Phones get 44px rows. The columns go 3 → 2 (Personnel spans the bottom) at 900px → 1 at
      560px. New `e2e/footer.spec.ts` checks that every Side A href resolves to a real section,
      the Side B hrefs, that Back to top points at `#hero`, that the phone layout is one column
      with 44px taps and no sideways scroll, and that hover doesn't reflow. Run against the old
      footer, all 8 tests that run there fail (2 are skipped per device). Full e2e 155 passed, 27 skipped; 48 unit tests; lint,
      `astro check`, `verify-csp` (12).

**Where this stands, 2026-10-04 (assessment, no new data pulled):** foundation is solid (schema,
`llms.txt`, FAQ, clean `robots.txt`/sitemap, Lighthouse SEO 100) but visibility and measurement are
near zero — GSC only shows name queries, Bing AI citations are 0, GA4/Cloudflare Web Analytics show
almost no visits. The baseline recheck is **2026-10-13**; nothing done before then will show up in
it. Doable without waiting: IndexNow, richer `Person` schema (`knowsAbout`/`alumniOf`/`image`/
`worksFor`/`dateModified`), Rich Results Test, GSC Manual actions/Security check, Bing sitemap
status. Needs Doug: entity-consistency profile claiming, sheet-music ranking decision plus the 7
missing PDFs, monitoring/alerting decision. **Correction:** `/api/contact` already has a rate
limit (5/60s per IP, `CONTACT_RATE_LIMITER`, fixed 2026-09-27); a handoff note from the
dougrosenbergdev repo claiming this site had the same gap was wrong.
- [x] **Done 2026-10-17:** the 7 comments in `BaseLayout`, `HeroGraded`, `DevServices` and
      `Contact` are now Astro `{/* */}` comments; no built page contains `<!--` (new smoke test
      covers `/`, `/easternblok`, `/press` and the 404). CSP hashes unchanged, as predicted.
      **Internal dev comments ship in the live HTML (found 2026-10-11, low priority)** — 7 HTML
      comments (BaseLayout's Cloudflare/GA4 notes, the hero/dev-screen/contact comments) are
      served to visitors and crawlers: 5,244 of 116,782 bytes (~4.5%, small after gzip). Harmless
      to SEO but it is internal reasoning on a public page. Fix: turn them into Astro `{/* */}`
      comments (stripped at build). `verify-csp` already strips HTML comments before hashing, so
      hashes shouldn't change, but re-run `npm run build && npm run verify-csp` to confirm.

## Custom items (this project specifically)

- *(Open: tracked under "Open now".)* **Sheet Music Library is missing 7 pieces** that exist on the live dougrosenberg.com
      (Blazor) site: Ferling #12 alla furioso, Ferling #6 G major, Ferling #8, Ferling #18 in Bb,
      New York, Spiderman (Cl), Super Mario (Bb). Need the source PDF/image for each before they
      can be added to `site/src/components/SheetMusicLibrary.astro`. (See also root `TODO.md`.)
- [x] **`site/public/sheetmusic/` is 88MB** — investigated 2026-09-06 overnight (PR #18,
      `optimize-sheetmusic-assets`). Built a verified recompress-and-diff script (PyMuPDF +
      Pillow): only accepts a recompressed file if it renders near-pixel-identical to the
      original. Result: most of the payload is PDFs whose embedded images are already
      JPEG-compressed, so there was nothing safe to win there without real PDF tooling
      (Ghostscript-style mask-aware resampling, not installed here) — also tried detecting
      fully-occluded duplicate images (a scan-export artifact) and the verification step
      correctly rejected the one candidate it found when removing the "duplicate" actually
      changed the render. 3 files did get verified, real reductions: `sleigh-ride.jpg` -44.5%,
      `aebersold-track-6.png` -10%, `g-blues.jpg` -5.4%. Remaining ~90MB needs either better
      tooling or accepting the payload as-is — not a rushed bulk pass either way.
- [x] **Hero photo / desktop nav composition overlap** — fixed 2026-09-06 overnight (PR #19,
      `fix-hero-nav-overlap`). Re-investigated with real Playwright screenshots at 12 widths
      (861-1920px): the earlier root-cause guess above (object-position drift) didn't hold up —
      the photo's framing was actually fine and consistent across the whole range. The real
      cause was `.staff-nav`'s fixed 456px width consuming a much bigger share of the viewport
      in the narrow 861-1010px band just above the mobile-hamburger breakpoint. Fixed by scaling
      the nav down from its own fixed top-right corner in that band only — every note's relative
      spacing comes along for free, no changes needed to the per-note pixel offsets or the photo.
      Verified clear at 861px (previously the worst case) and no jump/overlap at the 1010px
      transition boundary.
- [x] **UI/UX "clearly exceptional" pass (assessed 2026-10-24, deferred by Doug).** Scored 70/100
      *Done, checked 2026-11-24: done in later rounds; scores are in `docs/ui-assessment-2026-10-24.md` (good cop about 94 on 2026-11-21).*
      on desktop; mobile unverified. Ranked findings and a suggested order are in
      `docs/ui-assessment-2026-10-24.md`. Biggest levers: hero hierarchy, proof (a project
      preview) near the hero, nav/carousel overlap, repeated eyebrows, archive pages that don't
      match the home page. Check first whether the current hero is the "Riff 14" port.
- [x] **Light-mode refactor.** Site is currently dark-only by deliberate choice (see
      *Done, checked 2026-11-24: shipped in PR #126 and #127. The real-device check noted below is still open.*
      `docs/DESIGN_NOTES.md`) — no toggle, no `prefers-color-scheme` handling. Per
      `SITE_QUALITY_CHECKLIST.md`'s Design System category, dual-theme support (if added) needs to
      be a scoped decision up front — palette, toggle mechanism (manual override persisted to
      `localStorage`, applied via an inline blocking script before paint to avoid a flash-of-
      wrong-theme, per `SITE_BUILD_CHECKLIST.md` §3), and how far it extends across the site — not
      bolted on reflexively. Every accent color (`--note-*`, `--brass`, etc.) would need its own
      light-theme contrast check, same rigor as the dark-mode pass already done in round 1/round 2
      — a light background raises the AA bar for anything currently relying on a near-black
      backdrop.
      **Draft built 2026-11-15** on branch `light-mode-draft-2026-11-15` (not merged). It answers
      each scoping question above: the palette ("liner-notes paper", every accent measured AA on all
      three light surfaces), the toggle (localStorage plus an inline blocking script in
      `BaseLayout.astro`, CSP hash regenerated) and the reach (every page; footer and the Dev TV
      stay dark on purpose as `.theme-plate`; the hero re-composes as a sleeve front with the same
      photo, added the same day; the drifting color blobs and the smoke were brought back onto
      the paper behind it later that day at Doug's ask). `e2e/theme.spec.ts` checks it, including an AA
      sweep of every visible text on the light page. Research and reasoning are in
      `docs/DESIGN_NOTES.md` under "Light theme draft". **Merged in PR #126 (2026-11-15, evening Central).** Open
      items, status 2026-11-15 evening (branch `light-polish-2026-11-15`): (1) ~~default~~ decided:
      keep following the system; (2) ~~toggle placement~~ done: nav switch; (3) check on a real
      phone and laptop, **still open** (only emulators were used); (4) ~~Lighthouse in light~~ done:
      mobile performance 94 to 96, desktop 100, accessibility, best practices and SEO 100;
      (5) ~~404 has no toggle~~ it always had the nav's switch, now covered by a test; (6) ~~About
      repeats the hero photo~~ done: About uses `gallery/sepia.jpg`; (7) ~~empty right halves~~
      done for Quick answers and the archive headers (the Dev section was never empty).
- [x] **Contact form — built, deployed, and fully working as of 2026-09-07 night.**
      Adapted `haxbyte/site/src/worker.js` + `haxbyte/site/src/pages/contact.astro`'s pattern:
      `site/src/worker.js` (new) handles `POST /api/contact` via Cloudflare's native `send_email`
      binding, falling back to `env.ASSETS.fetch()` for everything else — same origin check,
      honeypot field, and server-side validation (length caps, email format). Rather than a
      separate page, the form was added directly into the existing `Contact.astro` section (this
      site is single-page, unlike haxbyte) below the existing mailto CTA, styled to match this
      site's own tokens (brass/mono/pill conventions), not haxbyte's. `wrangler.jsonc` gained
      `"main"` + a `send_email` binding; `_headers`' CSP hashes regenerated for the new inline
      script (6 hashes now — learned from the earlier StaffNav miss to always regen on any script
      change, not just before merge).
      - [x] Verified end-to-end on the live domain via `wrangler tail` while submitting a real
            test message: the API route runs correctly (no CSP block, no CORS/origin rejection,
            validation passes), and fails at the actual send with a precise error:
            `could not find domain config of sending domain` — **Email Routing is not yet enabled
            on the `dougrosenberg.com` zone.** This is a genuine Cloudflare-dashboard step (adds
            real MX/verification DNS records for the zone), not something attempted here even
            though this session's wrangler token happens to carry `email_routing: write` scope —
            it's a standing mail-configuration change for the whole domain, not just this form,
            and deserves an explicit ask rather than a silent side-effect of "build the contact
            form."
      - [x] **Doug enabled Email Routing and verified the destination address the same night.**
            Re-tested the same way — a real submission watched live via `wrangler tail` — and it
            now completes with a clean `Ok`, no `send_email error` line. No code changes were
            needed once those two dashboard steps were done, confirming the implementation itself
            was correct all along. Four test messages were sent to `doug.rosenberg@gmail.com`
            during this verification process (all clearly labeled as tests in the body) — safe to
            delete from the inbox.
      - **Known, not a bug:** the test messages landed in Gmail's Junk folder, not the inbox. The
            domain's DMARC policy is `p=quarantine`, and a brand-new sending domain with zero prior
            history commonly gets quarantined by Gmail on first contact even when SPF/DKIM pass —
            a deliverability-reputation characteristic, not a misconfiguration. Marking a message
            "Not Spam" trains Gmail's per-sender filter for future messages from
            `contact@dougrosenberg.com`. If this doesn't improve with real usage over time, revisit
            then — not something to chase further right now.
- *(Open: tracked under "Open now".)* **No branch protection on `master`** (checked 2026-09-07 via `gh api repos/.../branches/
      master/protection` — 404, confirmed off; re-checked and still off as of the 2026-09-16 full
      checklist pass below). A real `SITE_QUALITY_CHECKLIST.md` Security item,
      but deliberately not enabled here without asking first — the wrong rule (e.g. "require an
      approving review") would block solo merging on a single-contributor repo like this one.
      Worth deciding what protection actually makes sense here (e.g. "require status checks to
      pass" without requiring a review) rather than defaulting to GitHub's stricter presets.
- *(Open: tracked under "Open now".)* Once the checklist pass is clean, consider whether this project becomes an informal
      case-study reference for the client-musician-site pitch (`SITE_BUILD_CHECKLIST.md`'s whole
      reason for existing) — not a launch requirement, just worth deciding deliberately rather
      than defaulting either way.
- [x] **Dev-services hero pivot — branch `hero-riff-14`, merged to master 2026-09-14 night (PR #27).** See
      `docs/DESIGN_NOTES.md`'s new "Dev-services hero pivot" section for the full design narrative;
      this entry tracks the engineering side. `HeroGraded.astro` rewritten for a right-column,
      dev-services-copy layout (Riff 14 of a 14-riff exploration artifact), then iterated: photo
      panned left (a `scale()`+`translateX()` workaround for `object-position` having zero
      horizontal slack at this crop's aspect ratio), eyebrow shrunk, all 4 chips + both CTAs wired
      to real URLs, site's `--glow` token swapped powder blue → seafoam (picked a shade distinct
      from `--note-cred`'s identical-hex teal on purpose — see design notes), and a rotating typed
      "command line" element added (listen/lessons/private events/portfolio, vanilla-JS typewriter,
      pauses on hover/focus, static fallback under `prefers-reduced-motion`).
      - [x] **Two real regressions caught and fixed before calling this PR-ready, not just "the
            feature works":**
            - `e2e/smoke.spec.ts`'s `<h1>` assertion still checked for "Doug"/"Rosenberg" — broken
              by the new headline copy ("I make websites that sound like you"). Confirmed the
              failure with a real `npx playwright test` run first, then updated the assertion to
              match the new copy rather than assuming it was fine. Full suite re-run after: 16
              passed, 2 skipped (a mobile-only nav spec, expected under the chromium-only project
              used for this check), 0 failures.
            - `public/_headers`'s CSP `script-src` wasn't updated for the new inline script the
              terminal widget added — the exact silently-blocked-script failure mode this file's
              own comment warns about (and that already bit `StaffNav` once, see Round 1 above).
              Built `dist/`, recomputed sha256 hashes for every inline script on both `index.html`
              and `404.html` per the file's own regen instructions, diffed against the previous 6 —
              exactly one new hash, all 6 old ones unchanged. Added the new hash (7 total now).
      - **Decided (2026-09-15):** not a split — one page, deliberately. Doug: this stays a
        musician's site *and* is a billboard for dev services, with the hero's two CTAs + the
        DEV nav pill + the terminal's portfolio item as the fork's exit points for visitors who
        want dev work, while everyone else keeps scrolling into the musician content unchanged.
        GA4 (dormant since the rebuild, see below) shows dougrosenberg.com as the higher-traffic,
        more-human-engagement property of Doug's two sites, which is *why* this fork's execution
        matters — see the fork-conversion pass below.
      - [x] **Mobile/nav cleanup — branch `mobile-hero-nav-polish` (off `hero-riff-14`,
            2026-09-14 overnight), merged via `hero-fork-polish` 2026-09-15.** Doug flagged two things from a real
            screenshot at 448×487: the hero looked "totally cluttered" on mobile, and the
            hamburger dropdown was too translucent. Verified and fixed both with real headless-
            Chrome screenshots at 375/390/448/641/768/861/1010/1024px (`chrome-launcher` +
            `puppeteer-core`, same workaround this repo's own history already used for the
            `resize_window` limitation), not eyeballed:
            - **Dropdown translucency — root cause was `global.css`'s `--bg-elevated: #10162399`**
              (~60% opacity), shared by `StaffNav.astro`'s mobile dropdown panel and its desktop
              hover tooltip. Made it fully opaque (`#101623`) — screenshot-confirmed the dropdown
              now reads as a solid card instead of the hero photo/title bleeding straight through
              it.
            - **Hero clutter, two separate real bugs, not one:**
              1. `Logo.astro`'s fixed 104×104px mark had no mobile override, landing directly on
                 top of the eyebrow/title text on any short viewport where `.hero__content`'s
                 vertical centering pushed it up that far. Added a `≤640px` override matching the
                 hamburger's own 44×44px size (still clears the 44px touch-target minimum this
                 project already holds itself to elsewhere).
              2. `.hero__content` was vertically centered over the full-bleed photo at every
                 breakpoint including phone, putting the title/services list directly over Doug's
                 face instead of beside it. Anchored it to the bottom on `≤640px` instead (reuses
                 the scrim's already-strong bottom darkening, keeps the photo itself fully visible
                 above it) and strengthened that breakpoint's scrim gradient to stay dark from ~42%
                 down rather than ~55%, so it holds up regardless of how many lines the title wraps
                 to.
              - **A third, pre-existing bug found in the process, not part of Doug's original
                report:** the four "now playing" chips (percentage-positioned for the desktop
                absolute-overlay composition) landed squarely on top of the eyebrow text at 768px
                once `.hero__content` drops into normal flow at the existing `≤1024px` tablet
                breakpoint — confirmed via screenshot, not assumed. Moved the chips' existing
                `display: none` up into the `≤1024px` query (was `≤640px` only) rather than
                tuning per-breakpoint coordinates for four decorative elements already sacrificed
                on phone.
            - Verified: full build succeeds, all 32 non-skipped E2E tests pass (mobile-chrome
              project's hamburger-menu specs included), no CSP hash regen needed (style-only
              changes, no inline `<script>` content touched). The 861–1010px desktop-nav
              scale-down from the earlier `fix-hero-nav-overlap` work is unaffected — screenshot-
              checked at 861px, still clear of the subject.
      - [x] **SEO/GEO pass — branch `seo-geo-hero-fixes` (off `hero-riff-14`, 2026-09-14
            overnight), merged via `hero-fork-polish` 2026-09-15.** Title/meta/`personSchema`/
            `websiteSchema`/`llms.txt` all reworded to lead with web design/dev, matching the
            hero's own copy. Real bug fixed: the terminal widget's text shipped empty in
            server-rendered HTML (JS-only typewriter), invisible to non-JS crawlers — now
            pre-rendered with the first item's text and a `firstRun` flag so the client script
            doesn't re-type what's already there.
      - [x] **Scroll-overlap bug found and fixed, `hero-fork-polish` branch, 2026-09-15 —
            not from any prior branch.** `StaffNav.astro`'s `.staff-nav` panel is
            `position: fixed`, on screen through the entire scroll, with a translucent glass
            background (`rgba(19,26,38,0.38)` + blur) — confirmed via real screenshots that at
            several scroll depths it visually bled into body content (the About pull-quote, the
            "Professional Affiliations" heading, a Gallery photo) rather than reading as
            intentional UI. A prior fix (`fix-hero-nav-overlap`, PR #19) only addressed the nav
            overlapping the hero *photo* at narrow desktop widths, a different bug. Fixed by
            swapping the translucent background for the same solid `--bg-elevated` token
            `mobile-hero-nav-polish` already uses for the dropdown/tooltip, plus a real drop
            shadow — the panel still sits over content while scrolling (unavoidable for
            position:fixed chrome), but now unambiguously as solid UI, not a rendering glitch.
            Same treatment applied to `Logo.astro`'s fixed mark once mobile screenshots (a step
            further than the plan called for) showed the hero's own "See My Work" button
            visible behind/beside it mid-scroll — the mark's SVG plate doesn't fill its full
            bounding box, so untreated it had the same bleed-through problem at a smaller scale.
      - [x] **`LeadSheetBarShape.astro` cut, 2026-09-15 (Doug's call).** The decorative
            "Intro/A/B/C/Coda" song-form strip (`aria-hidden`, no scroll-tracking, no click
            behavior) collided visually with both the desktop `StaffNav` panel and, on mobile,
            the fixed logo/hamburger band, as it scrolled past — confirmed on both breakpoints
            via screenshot. Purely decorative and colliding with real nav chrome on two separate
            breakpoints wasn't worth restyling around. Archived (full markup/CSS + why-cut note)
            to `ui-lab/artifacts/dougrosenbergmusic/leadsheet-bar-divider.html` before removal,
            per this project's usual practice of not just deleting exploratory work. Its
            chord-symbol sibling, `LeadSheetBar.astro`, was already dead code (never wired into
            `index.astro`) — left alone, out of scope for this pass.
      - [x] **Fork-conversion pass, 2026-09-15 (Doug: "make it sing," target 9/10).** Four
            tactics, each independently acceptable/revertable:
            1. Footer now pairs the "this site is the proof" line with a real teaser link to
               the already-published case study (`Contact.astro`'s footer, previously just the
               copyright line) — the DEV nav pill was the only prior exit point and gave zero
               context before asking for a click.
            2. Hero's primary CTA reworded from generic agency copy ("Let's Build Something →")
               to reference the page the visitor is already on ("Like This Site? Let's Build
               Yours →") — flagged as a copy suggestion for Doug to keep/edit/revert, not a
               locked decision.
            3. **Real gap found while wiring click-tracking (tactic 4): GA4 (`G-BGSJ1FWPTF`,
               already configured against `dougrosenberg.com` in the dashboard) has collected
               no data since the Astro rebuild — no gtag code exists anywhere in this codebase.**
               The "dougrosenberg.com has real human engagement" claim made earlier this session
               was based on stale/pre-cutover data, not the current site — corrected with Doug
               directly. Reinstalled in `BaseLayout.astro` with Consent Mode v2 defaulted to
               `denied` for every storage type (no consent-collection UI exists on this site, so
               this preserves the original no-cookie-consent-overhead reasoning documented right
               above the Cloudflare Web Analytics tag — GA4 now runs in cookieless/modeled mode
               rather than setting `_ga`). `_headers` CSP updated: `www.googletagmanager.com`
               (script-src) and `www.google-analytics.com` + `*.google-analytics.com`
               (connect-src), plus one new inline-script hash for the consent bootstrap (8
               total now, comment block updated to match). All four fork exit points (both hero
               CTAs, the DEV pill, the terminal's portfolio item) are plain `<a>` tags to
               dougrosenbergdev.com, so GA4's own Enhanced Measurement "outbound click"
               auto-tracking covers all four with no custom event code needed.
            - Verified: full build + all 32 non-skipped E2E tests pass; every inline-script hash
              recomputed and cross-checked against `_headers`, exact match. GA4 script tag
              confirmed present in served HTML and Consent Mode's default-deny is Google's own
              documented pattern; local cookie-behavior verification was inconclusive
              (`localhost`'s cookie jar in this browser profile is contaminated by unrelated
              past projects) — real confirmation needs a check against production after deploy.
- [x] *Obsolete (checked 2026-12-13): superseded by the 2026-12-13 measurement; GTM is gone.* **Lighthouse mobile performance score investigation (2026-09-15) — deferred, not urgent.**
      Mobile score sat at 50/100 (desktop: 95/100) under Lighthouse's default *simulated*
      throttling. Chased it in order: froze the hero's continuous mobile/tablet animations (haze
      drift, title shimmer, terminal cursor blink) to their static resting frame in
      `HeroGraded.astro`'s `≤1024px` query, desktop's animated version untouched - measurably cut
      raw paint/composite cost (5.9s → 0.2s in the trace) but barely moved the score (50 → 51),
      proving that wasn't the real bottleneck. A controlled Puppeteer A/B test (native Long Tasks
      API, blocking fonts vs. GTM vs. both) then found GTM/gtag.js responsible for roughly 2x the
      blocking-time impact fonts had. Before acting on that, re-ran Lighthouse with
      `--throttling-method=devtools` (real, not simulated, throttling) and got **83-92/100** across
      3 runs. **Resolved: the 50 was overwhelmingly a Lighthouse simulation-model artifact, not a
      real site defect** - the animation freeze and the GTM/font findings were both real and valid,
      just not fixes for an actual bug (the animation freeze ships anyway, no harm). One real
      caveat: PageSpeed Insights, what an outside visitor or prospective client would actually
      check, uses the same simulated method by default - the public-facing number would likely
      still show something in the 50s despite the real experience being fast.
      - [x] *Obsolete (checked 2026-12-13): GTM is gone.* **If ever pursued:** move GTM off the main thread via Astro's official Partytown
            integration (`astro add partytown`; wrap the two GTM `<script>` tags with
            `type="text/partytown"`) - confirmed the single largest remaining *real* (not
            simulated) contributor. Estimated impact on the simulated score: modest, roughly
            +5-15 points, not transformative - the page is already fast for real users.
            **Deliberately not done 2026-09-27 night** despite being on that session's list -
            it directly touches the same GTM/gtag loading path as the still-open GA4
            investigation below (see the new 503-beacon finding), and changing that path
            mid-investigation would confound it further. Revisit once GA4 is actually resolved.
      - **Update, same night:** Doug pursued a different lever himself - branch
        `ga4-first-party-proxy` (pushed, not reviewed or merged from this session), one commit,
        "Proxy GA4 through worker.js as a first-party endpoint." Not evaluated here; noting its
        existence so it isn't lost track of.
      - **Update 2026-09-27 night — read in full, corrected the note above.** `ga4-first-party-proxy`
        and a `revert-ga4-proxy` branch are **both already merged into `master`** (verified via
        `git merge-base --is-ancestor`) — the "not evaluated, still unmerged" note above was wrong,
        this is settled history, not an open thread:
        1. The proxy commit itself confirms Doug independently hit the *exact same symptom* logged
           below on 2026-09-27 — gtag.js's own hits to `google-analytics.com` coming back
           blocked/altered while identical hits fired manually from the same page succeeded — back
           on 2026-09-15, via live network inspection. Real corroboration this isn't purely a
           one-off artifact of one session's browser profile, though it's unconfirmed whether that
           2026-09-15 testing was itself done through the same kind of browser-automation tooling
           or a real visitor browser.
        2. The fix built for it was clean: route both the `gtag.js` library load and every
           `/g/collect` hit through `worker.js` (`/gtm/gtag/js`, `/gtm/g/collect`) via gtag's own
           documented `transport_url` + `first_party_collection` config — same-origin, CSP no
           longer needed to allow the Google hosts at all.
        3. **Deployed, live-tested, and reverted the same night** — it traded one problem for a
           worse one. Every hit now originated from the Worker's own server-side `fetch()`, so
           Google saw Cloudflare's IP instead of the visitor's (no parameter in GA4's collect
           protocol can override this). Confirmed: a real visit's geolocation came back wrong, and
           this plausibly explains why Data Streams kept reporting "no data received" even after
           the proxy started returning clean 204s — Google's own bot/spam filtering is known to
           exclude traffic that looks like it's from a cloud/hosting IP range.
        4. Production has been back to direct-to-Google hits ever since (confirmed live 2026-09-27,
           matches the 503-beacon finding below) — **a naive Worker-side reverse proxy is a known
           dead end here, not something to re-attempt.** The revert commit names the actual correct
           path: **Cloudflare Zaraz's own Google tag integration**, purpose-built for this exact
           problem (edge-side tag execution, not a bare relay), explicitly flagged as "a separate,
           bigger piece of work to take on deliberately." Not investigated or touched here - Zaraz
           is a per-zone Cloudflare-dashboard feature to enable, same category as the Email Routing
           step earlier in this doc, Doug's call to make.
- [x] **`hero-fork-polish` deployed - PR #28 merged 2026-09-15 night, live and verified.** Branch
      consolidated `mobile-hero-nav-polish` + `seo-geo-hero-fixes` (both finished merges that had
      sat uncommitted) plus that night's own work into 7 commits: the DevServices/Channel Surf
      section + nav bleed-through fixes, the mobile-first hero pass, GA4 reinstall + contact-form
      interest field, GA4 click/conversion tracking, and this doc. Verified live, not just merged:
      `curl`'d `https://dougrosenberg.com/` directly and confirmed the new headline, the
      DevServices content, and the click-tracking code are actually present in the served HTML,
      and that the live CSP header's hashes match the final commit exactly.
- [x] **`ui-lab` design-artifact archive brought current, 2026-09-15 night.** Doug had ~15 Claude
      Artifact tabs open from the hero-exploration marathon and asked whether they were all backed
      up locally. They weren't - cross-referencing the full artifact list against what's actually
      in `ui-lab/artifacts/dougrosenbergmusic/` found 8 real gaps (mostly early hero mockups predating
      the site's real Fraunces/staff-nav system, plus the "Head Room" memo that directly diagnosed
      the shipped hero's headline-overlap bug, and "Dev Section Riffs," the exploration that became
      `DevServices.astro`). All 8 fetched and saved, `index.html` updated with matching entries
      (including 3 files from an earlier session that were saved but never linked), committed on
      the existing `archive-hero-smoke-and-guacamayo` branch and pushed - not yet merged to `main`.
      **Real gap found and fixed while at it: `ui-lab` had no `CLAUDE.md` at all, unlike
      `dougrosenbergmusic`/`haxbyte` - added one with the same "always a branch, never main"
      principle (no work-hours restriction, since this repo has no deploy cadence to protect).
- [x] *Done (checked 2026-12-13): the one item left, monitoring, is under Open now.* **Tech-debt / hygiene findings from a harsh code-quality + git-status review (2026-09-15),
      Doug asked for a cold grade — landed on a C+.** Not urgent, but real; parking here so they
      don't get lost. None of these were introduced by tonight's work, all pre-existing.
      - [x] **`"strict": true` in `tsconfig.json` is unenforced — fixed 2026-09-27 night**, branch
            `tech-debt-cleanup-2026-09-27`. Added `@astrojs/check` + `typescript` (devDeps), an
            `npm run check` script, and a new `.github/workflows/typecheck.yml` gate. Running it
            cold surfaced 11 real errors (`window.gtag`/`window.dataLayer` untyped, an unnarrowed
            `event.target.closest` in `BaseLayout.astro`'s delegated click handler) — not
            hypothetical, `astro check` would have caught real bugs the whole time it wasn't
            running. Added `src/env.d.ts` declaring the gtag globals and narrowed the event
            handler; `npm run check` is now 0 errors.
      - [x] **No lint/format tooling at all — partially fixed 2026-09-27 night.** Added ESLint 10
            (flat config, `eslint-plugin-astro` + `@typescript-eslint/parser` for TS-in-frontmatter)
            and Prettier (`prettier-plugin-astro`), `npm run lint`/`format`/`format:check` scripts,
            and a `.github/workflows/lint.yml` gate running `eslint .` (currently 0 errors).
            **Deliberately did not run a full-repo `prettier --write` pass** — checked first, and
            it reflows a lot of hand-tuned Astro template markup (multi-line-izing long `<a>` tags,
            inserting explicit `{' '}` whitespace nodes) into a ~32-file diff with no functional
            benefit. That's a real, separate decision for Doug to make deliberately, not something
            to bundle into a tech-debt pass silently — `format`/`format:check` are there whenever
            he wants to pull that trigger.
      - [x] **No rate limiting on `POST /api/contact` — fixed 2026-09-27 night.** Added Cloudflare's
            native per-Worker rate-limiting binding (`ratelimits` in `wrangler.jsonc`, no KV/external
            state needed) — 5 requests per 60s keyed on `CF-Connecting-IP`, returns 429 over the
            limit. Declarative in `wrangler.jsonc`, no Cloudflare-dashboard step needed (unlike Email
            Routing) — should Just Work on the next deploy, but only confirmable live after that.
      - [x] **CSP hash maintenance is fully manual — fixed 2026-09-27 night.** New
            `scripts/verify-csp-hashes.mjs` (`npm run verify-csp`, wired into `e2e.yml` right after
            the build step) rebuilds the real hash set from the built HTML and diffs it against
            `public/_headers`, failing CI on any mismatch instead of shipping a silently
            CSP-blocked script — exactly the Round-1 `StaffNav` failure mode this item describes.
            `--write` mode rewrites `_headers`' hash list in place. Caught immediately: this
            session's own `BaseLayout.astro` edit (see the tsconfig item above) changed that
            script's exact bytes, which changed its hash — verified the old/new hash sets, confirmed
            the other 7 scripts' hashes were untouched (so the Round-1 bug really was already fixed,
            not still silently live), and updated the one that changed.
      - [x] **Dead code: `site/src/components/LeadSheetBar.astro`** — re-checked 2026-09-27, already
            gone (`git log` shows it deleted in commit `7445650`, predates this session). No action
            needed; closing this out.
      - *(Open: tracked under "Open now".)* **No monitoring/alerting.** Investigated 2026-09-27 night — a real code-level fix here
            (a paged alert) needs an external notification channel (Slack webhook URL, a monitoring
            account, etc.) that only Doug can provide/authorize, same reasoning as the Email Routing
            dashboard step above; not something to wire up silently. Concrete zero-code option worth
            considering: Cloudflare dashboard → Notifications → add a "Workers" alert on this
            Worker's error rate — `handleContact`'s `send_email` failure path already returns a real
            502, which is exactly the signal that alert type keys on, so no code change is needed
            for it to work, just a dashboard decision.
      - [x] **`folk-tales.jpg` (album cover) has ~130KiB of easy savings — fixed 2026-09-27 night.**
            Native size was 982×1000 vs. its three sibling covers' ~500×500 — resized to 500px wide
            (matching the siblings) and recompressed (quality 85, stripped metadata): 231.8KB →
            71.3KB (-155KB, beats the original ~130KiB estimate). Visually verified side-by-side,
            no visible quality loss at its actual display size.
      - [x] **Branch/git hygiene, checked 2026-09-15:** 13 of the repo's 17 branches on `origin`
            *Done, checked 2026-11-24: 26 local and 129 remote merged branches deleted. Unmerged branches were kept.*
            are already fully merged into `master` (confirmed via `git merge-base --is-ancestor`
            against `origin/master` for every branch) and just sitting there stale — candidates
            for deletion: `case-study-draft`, `contact-form`, `docs/hero-smoke-exploration-notes`,
            `domain-cutover-custom-domain`, `fix-hero-nav-overlap`, `focus-visible-sweep`,
            `note-contact-form-deliverability`, `optimize-sheetmusic-assets`,
            `resolve-ai-bot-blocking`, `search-console-verification`, `seo-geo-pass`,
            `staff-nav-icons`, `update-todolist-domain-cutover-status`,
            `update-todolist-overnight-work`, plus `hero-riff-14` itself (merged via PR #27).
            Only `mobile-hero-nav-polish` and `seo-geo-hero-fixes` are genuinely outstanding, and
            both are being folded into `hero-fork-polish` tonight — see the fork-conversion pass
            above. Also noted: local `master` is 9 commits behind `origin/master` (never an issue
            in practice since work always branches from `origin/master` directly, but worth a
            `git checkout master && git pull` at some point). Nothing here is urgent; it's the
            kind of thing that's cheap to fix today and only gets more confusing to sort out later.
- [x] **Before/after case study draft written and published** (draft: 2026-09-06 overnight, PR #20
      `case-study-draft`, this repo). Decided on the dev-portfolio framing: published as a real
      blog post on **dougrosenbergdev.com** (separate repo, `shalant/PortfolioNov25`) —
      `/blog/rebuilding-musician-site-blazor-to-astro`, PR #55 (post) + PR #56 (added the 8
      old-site screenshots as a gallery, both merged 2026-09-07). Live and verified: renders on
      `/blog`, its own `/blog/{slug}` route, and `/blog/archive`; `sitemap.xml`/`llms.txt` updated
      to match. `docs/case-study-draft.md` + `docs/case-study-assets/` remain in *this* repo as the
      source material/backup, not duplicated content to maintain going forward.
- [x] **StaffNav abbreviations replaced with icons** (2026-09-07, PR #22 `staff-nav-icons`,
      merged): HE/LI/AB/CR/CO → home/music-note/user/award/mail line icons (DEV stays text).
      Also renamed the two labels that read oddly in the hover tooltip: "Hero" → "Home", "Credibility"
      → "Highlights" — grepped `site/src` first to confirm neither word appeared anywhere else on
      the page before renaming.
- [x] **Logo designed and shipped** (2026-09-07). `docs/style-guide.md` refinement deferred —
      the logo work ended up self-contained and didn't require a broader design-system pass first.
      Per `SITE_QUALITY_CHECKLIST.md`'s Design System item, ships as clean vector SVG source (real
      `<path>` geometry, not a raster export) — avoids `haxbyte`'s still-open "redraw logo SVGs
      from DALL-E reference" cautionary example.
      - [x] **Round 3 groundwork (2026-09-07):** tested whether the already-committed color-bar
            test-pattern strip (see `docs/DESIGN_NOTES.md`'s Brand direction) condenses into a
            standalone mark, rather than starting a new icon set. ~45 concepts explored in
            `ui-lab/artifacts/dougrosenbergmusic/logo-from-testcard.html` across several rounds —
            a bars roundel, a bare "DR" filled with the same five bars, a TV-silhouette screen
            showing the DR bars, and refinements on all three (favicon-scale tests, monochrome/
            print variants, antenna on/off, split-color letterforms).
      - [x] **Shipped (2026-09-07):** the winning direction — a TV silhouette with "DR" filling
            the screen, each letter split horizontally into two of the five section colors — is
            now the site's actual logo and favicon. `site/src/components/Logo.astro` (new): a
            fixed top-left home link, wrapping the mark; `site/public/favicon.svg`: same mark,
            tighter-cropped viewBox so it fills more of the tab icon. Both use **static vector
            `<path>` data for the D/R glyphs**, not live text — extracted directly from the site's
            own self-hosted Fraunces font (`site/public/fonts/fraunces-normal.woff2`, via a
            temporary `wawoff2` + `opentype.js` decode/parse script, not committed) so neither the
            favicon nor the logo depend on a webfont being loaded to render correctly, matching
            how the existing favicon.svg was already pure geometry with zero font dependency. Real
            bug caught and fixed before shipping: coloring the letters via plain vertical bands
            (agnostic to the glyph shapes) cut a color boundary straight through the R's stem, and
            since serif feet flare wider than the stem, they poked into the neighboring band as
            small disconnected fragments that read as a rendering glitch, not a color choice —
            fixed by using a **horizontal** split instead (crosses the stem at a constant width,
            no serif to flare into it), confirmed via a large-scale diagnostic render before
            trusting the fix at thumbnail size.
      - [x] **StaffNav's "Home" note removed** (2026-09-07): now redundant with the new logo/home
            link. Removed from both the desktop note row and the mobile dropdown, remaining notes
            (Listen/About/Highlights/Contact) and the Dev link re-flowed to close the gap, nav's
            fixed width shrunk to match (456px → 380px). The unused `home` icon and the now-dead
            `'hero'` entry in the scroll-tracking `sectionIds` list were removed too, and the
            hardcoded "first note defaults to active on load" behavior was dropped (verified via
            direct DOM inspection, not just a screenshot, that no note now falsely shows active
            while viewing the hero — nothing was relying on that default).
      - [x] **A separate, pre-existing decorative antenna on `HeroGraded.astro` removed**
            (2026-09-07): a CSS-only "rabbit ears" detail in the hero's own top-left corner,
            explicitly built (per its own code comment) to occupy the one corner the old
            right-anchored nav didn't reach — i.e. it was always a stand-in for a future logo.
            Once `Logo.astro` took that corner for real, the two visually collided; removed the
            `antenna` prop, the conditional markup, and the associated CSS/keyframes entirely
            rather than leaving a now-dead toggle.
      - All 36 E2E tests still pass; full build verified in a real browser (favicon at actual tab
        size, logo's home link click-through, hover/focus states) before/after each change.
- [x] **GA4 first-party proxy attempted, then reverted (2026-09-15/16, PRs #29/#30) — a real
      lesson, not just churn.** After confirming GA4 had collected zero data for 48 hours despite
      correct config, live network inspection found the actual `/g/collect` hits getting HTTP 503s
      in this environment while a manually-replayed identical request succeeded — pointed at
      hostname-based ad-blocker/security-software filtering in the browser, not a site bug. Tried
      routing both the `gtag.js` library and every hit through `worker.js` as a first-party proxy
      (`/gtm/gtag/js`, `/gtm/g/collect`) via `transport_url`/`first_party_collection`. **Reverted
      after deploy**, once live testing showed the proxy traded one problem for a worse one: every
      hit now originated from `worker.js`'s own server-side `fetch()`, so Google saw Cloudflare's
      IP as the source instead of the visitor's — broke geolocation for every hit (a real visit
      didn't show up under the visitor's own region) and plausibly explains why data still wasn't
      landing, since Google's bot/datacenter-IP filtering is known to exclude traffic that looks
      like it's coming from cloud/hosting-provider IPs. Back to direct browser-to-Google calls,
      accepting the narrower ad-blocker gap as the lesser problem. **A real fix, if pursued later:**
      Cloudflare Zaraz's built-in Google tag integration, designed to forward the real visitor IP
      correctly — bigger, deliberate work (dashboard-side config + rewriting `cta_click`/
      `generate_lead` against Zaraz's `zaraz.track()` API), not something to bolt on quickly.
- [x] **Full `SITE_QUALITY_CHECKLIST.md` 75-item pass (2026-09-16)** — first full pass against this
      project since the dev-services pivot/Cloudflare migration/GA4 saga above. Most of the 75
      passed (Security's headers/CSP/secrets-scan, all of SEO, Accessibility's contrast/landmark,
      the whole Design System category, most of Interaction & Polish, Testing/QA's real E2E+CI
      setup, Documentation). Two real, live bugs found and fixed same night (see below); the rest
      logged as open gaps rather than fixed on the spot, since none were urgent:
      - [x] **Contact form silently showed a false "Something went wrong" error on every successful
            submission — a regression from the fork-conversion pass above. Took two PRs to actually
            fix, logging both rather than just the final state.** The `generate_lead` gtag call
            added there threw `gtag is not defined`: Astro wraps every inline `<script>` as its own
            ES module, so BaseLayout's `function gtag(){}` was scoped to that module, never actually
            attached to `window` — a separate script (Contact's) calling bare `gtag(...)` couldn't
            see it. The `ReferenceError` was swallowed by the surrounding `catch {}` and overwrote
            the real success message. The email always sent correctly; visitors just had no way to
            know it worked.
            - **PR #32's fix (window.gtag instead of a bare module-scoped function) was necessary
              but not sufficient.** A live retest on production immediately after merging
              reproduced the *exact same bug* — confirmed via the status element's className
              carrying both `--success` and `--error` at once, proving it entered the success
              branch and then still threw. Root cause this time: a browser extension (ad blocker/
              privacy tool) can strip `window.gtag` sometime after page load — `dataLayer` already
              had entries proving `gtag` ran fine at load, but `typeof window.gtag` was `undefined`
              by the time the async submit handler tried to call it seconds later.
            - **PR #33, same night, is the real fix:** wrapped the `generate_lead` call (and
              `BaseLayout`'s `cta_click` listener, for the same reason) in its own `try/catch`, so a
              tracking failure — for any reason, including this one — can never touch the real
              success message. **Verified live on production after deploy:** resubmitted the real
              form; status showed cleanly as "Message sent — thanks!..." with only the `--success`
              class, even with `window.gtag` still `undefined` in that browser session at the time.
              This is the one item in this whole audit that was actually confirmed working
              end-to-end against production, not just at the source level.
      - [x] **Every 404 on the live site showed Cloudflare's raw error 1101 instead of the custom
            404 page — pre-existing, not from this session's work.** `wrangler.jsonc`'s `assets`
            block had no `"binding": "ASSETS"`, so `env.ASSETS` was `undefined` at runtime and
            `worker.js`'s fallback `env.ASSETS.fetch(request)` threw for any path that wasn't an
            exact static-file match. Real pages were unaffected (Cloudflare serves exact matches
            before the Worker runs), so this only ever showed up on genuinely broken links. **Fixed**
            by adding `"binding": "ASSETS"`. Verified via a clean local `wrangler dev`: a nonexistent
            path now returns a real `404` status with the actual built 404 page content instead of
            throwing, and `env.ASSETS` now appears in wrangler's own startup binding list (it didn't
            before). Root page and `/api/contact`'s method gate re-confirmed unaffected.
      - **Local-dev-only quirk found while verifying the above, worth remembering next time:**
        `wrangler dev` synthesizes the `Origin` header as `http://<first configured custom_domain
        route>` (here, `http://dougrosenberg.com`) regardless of what a real client actually sends
        — confirmed via a temporary debug `console.log` of the received header. Not a bug in this
        repo's code; it made every attempt to test the contact form's success path against
        `127.0.0.1` fail with "Invalid origin" until temporarily allowlisting that synthesized
        value locally (reverted before commit, `ALLOWED_ORIGINS` is back to just the two real
        production origins). If a local success-path test is needed again, allowlist
        `http://dougrosenberg.com` in `worker.js` temporarily rather than trying real-port origins.
      - **Real gaps found, not fixed this session (logged for later, none urgent):**
        - **14 of 112 interactive elements measured under the 44×44px touch-target minimum** —
          hero "now playing" chips (28px), `DevServices`' channel-surf remote buttons (41×41, 3px
          short), Contact footer social links (~24px/17px tall), `SheetMusicLibrary`'s search input
          (38px) and interest `<select>` (42px tall). No sweep done on these specific elements since
          they were built (the 2026-09-07 SEO/GEO pass fixed three *different* elements — the hero's
          old "Now Playing" pill, `Gallery`'s filter pills, `SheetMusicLibrary`'s list items — this
          is a fresh, non-overlapping set found on a fresh pass).
        - **GA4 has no Key Events marked** (checked Admin → Events → Key Events: only unused GA4
          template suggestions like `purchase`/`qualify_lead` are listed, neither `cta_click` nor
          `generate_lead` marked) **and no internal-traffic filter exists** — relevant context: Doug
          asked whether he'd accidentally blacklisted his own IP after not seeing a test visit show
          up: he hadn't, there's just no filter configured either way.
        - **4 outbound CTAs (2 Hero, 2 DevServices) plus Contact's mailto + real form** — worth a
          deliberate audit against the checklist's "exactly one clear primary contact/booking path
          per page" item, though Hero/DevServices arguably serve genuinely different funnels (music
          booking vs. dev-services leads) rather than actually competing for the same ask.
      - **Marked UNVERIFIED, not confirmed gaps** — tooling limits in this session, not known
        problems: real Core Web Vitals/PageSpeed against the live URL, cross-browser favicon
        rendering (only checked in this session's Chrome), true mobile-viewport rendering (this
        session's `resize_window` tool didn't take effect — prior sessions' `chrome-launcher` +
        `puppeteer-core` workaround, see the mobile-hero-nav-polish entry above, wasn't re-run this
        time), and a full nav/footer 404 link sweep (only spot-checked).
      - **Next up, not started yet (paused here for the night, 2026-09-16 ~3:30am CT):** the three
        real gaps logged above, in no particular order — the 14 touch targets, GA4 Key Events +
        internal-traffic filter, and the multi-CTA audit. Nothing blocking; just picking back up
        whenever Doug's next back at this.
- [x] *Obsolete (checked 2026-12-13): GA4 removed 2026-12-12.* **GA4 shows almost no real traffic — needs a clean-browser check before trusting the numbers
      (found 2026-09-16 evening).** Checked the live property (`doug rosenberg music`,
      `G-BGSJ1FWPTF`) directly in GA4: Realtime overview showed 0 active users in the last 30 min
      and last 5 min, map empty, every breakdown "No data available." The Home snapshot's last-7-days
      card (Sep 9–15) was just as bare — 0 active users (↓100%), 0 views (↓100%), 0 key events, only
      **2 total events all week** — with GA4's own anomaly-warning icon lit next to it.
      - **Confound found in the same session, not yet ruled out:** loading dougrosenberg.com through
        Claude's browser-automation Chrome profile reproduces a client-side tracking failure —
        `window.gtag` comes back `undefined` and `window.dataLayer` only holds stub `gtm.dom`/
        `gtm.load` entries instead of the site's real `consent`/`js`/`config` pushes, so no
        `/collect` request ever fires. This is the same "extension strips `window.gtag`" failure
        mode already logged in the entry above (2026-09-16 checklist pass), except it repro'd on
        *every* load this time, not intermittently. A stray console error from an unrelated
        extension (`chrome-extension://necmnahhpjieeknfddniaagcnhlglgoa`) in that profile is the
        likely culprit.
      - **Not yet answered: is the 2-events/7-days number real, or is it the same extension
        artifact showing up in whatever browser(s) generated that traffic?** Tried to settle this
        with an incognito, extension-free load, but Claude's browser extension doesn't run inside
        incognito windows (Chrome disables extensions there by default), so it couldn't drive or
        read one. Two ways to close this out:
        1. Doug opens a real incognito window himself, visits the site, and watches GA4 Realtime —
           fastest, needs no setup.
        2. Enable "Allow in Incognito" for the Claude extension in `chrome://extensions`, so a
           future session can drive this check directly.
      - **Why this matters before acting on anything else GA4-related:** the already-open "GA4 Key
        Events + internal-traffic filter" item above assumes GA4 is receiving real hits to filter/
        mark in the first place. Worth confirming that before spending time on it.
      - [x] **Resolved 2026-09-20 — the extension confound was a real, separate issue, but not the
            actual root cause.** See the CSP hash-regen bug entry below: GA4's consent-mode
            bootstrap script (the one that defines `window.gtag` and pushes `consent`/`js`/`config`
            to `dataLayer`) had been silently CSP-blocked on production since GA4 was reinstalled
            2026-09-15, in every browser, extension or not. Fixed and confirmed via a clean
            Playwright probe against production: `window.gtag` is now a real function, `dataLayer`
            carries the actual `consent`/`js`/`config` pushes (not just GTM's stub `gtm.dom`/
            `gtm.load` entries), and a real hit fired to `google-analytics.com/g/collect` with the
            correct `tid=G-BGSJ1FWPTF`. **Not yet confirmed: real data actually landing in the GA4
            dashboard itself** — needs Doug's own login to check Realtime/reports after a few days
            of live traffic now that hits are actually leaving the browser.
      - [x] *Obsolete (checked 2026-12-13): GA4 removed 2026-12-12.* **New finding, 2026-09-27 night — the real pageview beacon gets HTTP 503, not 204.**
            Loaded the live production site (`https://dougrosenberg.com`) in Claude's browser-
            automation profile and captured network traffic directly (not just console state, this
            time). `window.gtag`/`window.dataLayer` are correct this session (not stripped — the
            extension confound above doesn't reproduce every time). The real GTM-fired pageview
            beacon to `https://www.google-analytics.com/g/collect?...&en=page_view` **consistently
            returns HTTP 503**, reproduced on 2 separate page loads with different client IDs. But a
            manual `fetch()` from that same page's console to the identical `/g/collect` endpoint
            (different query params, `en=test_direct_fetch`) got a clean **204**, with normal-looking
            GA response headers (`cache-control: no-cache...`, `expires: Fri, 01 Jan 1990...`) — so
            the endpoint itself is reachable and not rejecting this browser/IP outright. The pattern
            (real gtag-initiated beacon fails, manual `fetch()` to the same endpoint succeeds)
            strongly suggests something is intercepting the specific mechanism gtag.js uses to send
            the beacon (likely `navigator.sendBeacon`) — consistent with the same
            `chrome-extension://necmnahhpjieeknfddniaagcnhlglgoa` already implicated in the earlier
            `window.gtag`-stripping confound, doing something different this time rather than a
            server-side or site-config problem.
            - **Not yet confirmed: does this reproduce in a real visitor's browser**, i.e. is this
              actually why GA4 shows near-zero traffic, or is it once again specific to Claude's
              automation profile? Same unresolved gap as the 2026-09-16 entry above — needs Doug (or
              a real extension-free browser) to check DevTools → Network → filter `collect` on a
              real page load and confirm the pageview beacon returns `200`/`204`, not `503`.
            - **If Doug confirms this is real** (not just an automation-profile artifact): **do not
              re-attempt a naive Worker-side reverse proxy** — see the corrected
              `ga4-first-party-proxy` note above, that exact approach was already tried 2026-09-15,
              confirmed to break visitor geolocation (Google sees Cloudflare's IP, not the
              visitor's, with no collect-protocol parameter to override it), and reverted the same
              night. The revert commit's own recommended path is **Cloudflare Zaraz's Google tag
              integration** (edge-side, not a bare relay) — a real, separate piece of work, not a
              quick fix.
            - **Follow-up same night — narrowed to Google specifically, not analytics broadly.**
              Captured a full page load's network requests: Cloudflare's own RUM beacon
              (`cloudflareinsights.com/cdn-cgi/rum`) returned a clean **204** on the very same page
              load where `google-analytics.com/g/collect` returned its usual **503**. Rules out "all
              client-side analytics is broken here" - whatever this is, it's hostname-targeted at
              Google's domains specifically, the classic signature of an ad-blocker/privacy-list rule
              (`google-analytics.com`/`googletagmanager.com` are the most commonly blocklisted
              analytics hosts on the internet; Cloudflare's beacon is newer and far less commonly
              targeted).
            - **Follow-up, cross-checked against Cloudflare Web Analytics (the actual apples-to-apples
              comparison to GA4 - both require real browser JS execution, unlike the zone-level
              "Unique Visitors" overview, which counts every bot/crawler/scanner hitting the edge over
              raw HTTP with no JS requirement at all).** Doug checked it: **0 visits, 0 page views**
              over the last 7 days - same near-zero picture as GA4, not the 1.13k the zone overview
              showed for the same window. That 1.13k was overwhelmingly not human traffic.
            - **Conclusion, Doug's call, 2026-09-27 night: likely just low real traffic, not (mainly) a
              tracking bug.** For a personal site with no active marketing push yet, near-zero real
              visitors is a perfectly reasonable actual state - not something to keep chasing via an
              ad-blocker hunt. **Not closing the `503` finding as resolved, though** - it's still a
              real, confirmed defect (reproduced 4 times total across two sessions) that will silently
              undercount whatever real traffic does show up, including once the dev-services pivot's
              SEO/marketing work (if pursued) starts driving real visitors. Deprioritized, not fixed;
              revisit if/when traffic volume becomes worth the investigation cost again.
- [x] **2026-09-20 session — gallery work, a real hash-regen tooling bug found and fixed, nav
      redesign, and a section rename.** Session started from console errors pasted after deploying
      the new gallery photos; ended up surfacing a bug that had been live since 2026-09-15.
      - [x] **Gallery: 9 live-performance photos added, grid replaced with a horizontal parallax
            reel** (drift/autoplay, coverflow-style tilt, click-to-open lightbox, thumbnail
            filmstrip) — PR #36, merged before this session's CSP-fix work started.
      - [x] **CSP script-src hash fixes, PR #37/#38** — the reel rewrite changed Gallery's inline
            script content (and a follow-up fix changed it again), each time needing `_headers`'
            hash regenerated per its own documented process. **A stranded-commit lesson learned
            the hard way:** the first fix landed on `add-gallery-photos-band-shots`, whose PR (#36)
            had *already merged* the day before — GitHub doesn't reopen a merged PR for new
            commits, so it just sat there unmerged and unnoticed until caught. Re-landed via a
            fresh branch + PR #37; the original stray commit's later PR (#39) was closed, not
            merged, once it went stale/conflicting against master's moved-on `_headers`.
      - [x] **Gallery bug: page auto-scrolled itself to the gallery section on every load/reload,
            PR #38.** Root cause: `updateStack()` called `thumb.scrollIntoView({ block: 'nearest' })`
            whenever the active thumbnail changed, including the very first animation frame after
            load (`activeIndex` flipping from `-1` to `0` before any user interaction) —
            `scrollIntoView()` walks every scrollable ancestor including the document, so with the
            gallery below the fold (always, on load) it pulled the whole page down to it. Fixed by
            scrolling only the thumbnail strip's own container instead.
      - [x] **Nav redesign, PR #40:** made `StaffNav`'s desktop pill and mobile dropdown genuinely
            glassy (translucent + blur) again, by explicit request — this reverses a prior decision
            (see Round-1-era history above) that went solid specifically because translucent chrome
            was bleeding into body content. Doug: wants the floating-glass look even with that
            tradeoff. Also removed `header-scrim`, a separate full-width bar behind the nav/logo
            that flipped opaque once the hero scrolled out of view (almost immediately, since "For
            businesses" is the very next section) — it was sitting directly behind the translucent
            pill and made the nav read as solid again for the rest of the page, defeating the
            point. Also gave the "Highlights" section (`Credibility.astro` at the time) a real
            `<h2>` heading — it previously had none, just an eyebrow line straight into a wall of
            school names, so jumping to it from the nav landed with no visible confirmation of
            where you'd arrived. Also swapped Gallery and SheetMusicLibrary's order (gallery first).
      - [x] **`Credibility` renamed to `Career Highlights` everywhere, PR #40 (component) — Doug
            disliked the word "credibility" specifically.** `Credibility.astro` →
            `CareerHighlights.astro`, section id, every `.credibility__*` BEM class, the nav's
            internal `tone: 'cred'` → `'highlights'`, the shared `--note-cred` CSS variable (also
            consumed by `DevServices`/`Contact`) → `--note-highlights`, e2e selectors, and the two
            living design docs (`DESIGN_NOTES.md`, `style-guide.md`). Left the dated journal-style
            entries in this file and `case-study-draft.md` un-renamed — historical record, not
            living documentation.
      - [x] **Both READMEs updated, PR #41** — root README's status line still said "substantially
            built, not deployed"; site README's structure diagram listed a `TestPatternBar`
            component that no longer exists and called the highlights section by its old name.
      - [x] **Real, previously-hidden bug found while just checking the Lighthouse score, PR #43 —
            the exact CSP violation pasted into this session's very first message was never stale
            cache or a browser extension; it was a genuine bug that's been live since 2026-09-15.**
            `_headers`' own documented hash-regen snippet scans for `<script>` tags with a regex
            that never strips HTML comments first. `BaseLayout.astro`'s own comment explaining why
            the GA4 script needs `type="module"` contains the literal prose "every inline
            `<script>`" — the un-stripped regex read that as a real opening tag and captured
            everything from there through the *actual* GA4 script's closing tag as one garbled
            blob, hashing that instead of the real script. The real script's true hash was never
            produced by this process, so it was never in `_headers`, so GA4's consent-mode
            bootstrap script — and therefore GA4 entirely, plus the delegated `data-cta` click
            tracking — was silently CSP-blocked on every page load. Every "regenerate and verify"
            pass done earlier in this same session looked clean only because verification re-ran
            the same broken regex against its own output. Fixed by stripping HTML comments
            (`.replace(/<!--[\s\S]*?-->/g, '')`) before the regex runs. Confirmed fixed via
            Lighthouse (Best Practices 93 → 100, zero console errors) and a clean Playwright probe
            (see the GA4 entry above).
      - [x] **Gallery performance fix, PR #44 — found while re-checking the Lighthouse score after
            the CSP fix.** Gallery's `requestAnimationFrame` loop (drift/tilt/autoplay) started
            unconditionally at page load regardless of whether the gallery was anywhere near the
            viewport, and runs forever once started, touching all 37 panels' styles every 3rd
            frame. Lighthouse's `bootup-time` audit measured this page's own main-thread cost
            during load at 8,208ms total / 1,236ms scripting; deferring the loop's start behind a
            one-shot `IntersectionObserver` (200px `rootMargin`) on the gallery's stage dropped that
            to 1,892ms total / 81ms scripting — over a 4x cut. Full e2e suite (33 tests) still
            passes; thumbnail clicks and window resizing are unaffected since the existing
            `ResizeObserver`s already set `maxScroll` correctly regardless of whether the loop has
            started.
      - **Net Lighthouse movement, live production:** Best Practices 93 → 100 (confirmed, console-
        clean). Performance stayed roughly flat (71-77 across noisy local devtools-throttled runs)
        despite the Gallery fix's large *measured* main-thread win — GA4 going from completely
        CSP-blocked (0ms of its own cost) to actually running legitimately adds back real cost
        (~400ms) that wasn't there before purely because it was broken; that's a correct trade; not
        a regression to chase.
      - **Not done this session, still worth deciding on purpose:** the branch-hygiene item from
        2026-09-15 above is worse now — 7 more fully-merged branches accumulated on top of the 14
        already flagged (`fix-csp-gallery-reel-hash`, `fix-gallery-thumb-scroll`,
        `nav-glass-highlights-heading-gallery-order`, `update-readmes`, `fix-gallery-caption-mendes`,
        `fix-csp-comment-regex-bug`, `defer-gallery-animation-loop`), plus `add-gallery-photos-
        band-shots` (merged) and its stray unmerged/closed PR #39. None urgent; cheap to clean up
        whenever.
- [x] **2026-09-27 session — mobile nav redesign (several rounds of real feedback) and a new
      section-divider motif, PR #49 merged into master.** Picked up from two commits
      (`9d37c21`/`73b4131`, Lighthouse a11y fixes + a second round of real-phone feedback) that had
      landed on `mobile-polish-pass` *after* its first PR (#48) already merged — stranded with no PR
      of their own, same pattern as the `mobile-hero-nav-polish` lesson from 2026-09-14. Opened PR
      #49 to cover them, then kept iterating in the same PR as Doug reviewed:
      - **Real CSP bug found while regenerating hashes for an unrelated change:** `73b4131` had
        already changed StaffNav/Gallery inline script content without regenerating `_headers`'
        sha256 hashes — the same silent-script-block failure mode this project has now hit three
        separate times (see the 2026-09-20 entry above for the first two in one session).
        Regenerated the full set; confirmed live post-deploy that the new hash is actually present
        in production's CSP header, not just committed.
      - **Mobile hamburger menu redesigned across four real rounds**, each driven by direct
        feedback rather than guessed in one shot:
        1. Doug: expanded menu "too small... seems like common practice means this should expand a
           lot more," and asked about integrating manuscript staff lines. Rebuilt as a full-screen
           takeover: each item's colored notehead sits on a *vertical* five-line staff running the
           list's height — the desktop nav's own horizontal staff-and-note layout, rotated to fit a
           stacked mobile list.
        2. Doug: "very cool, but... more compact and more transparent." Full-screen had
           overcorrected — dropped back to an anchored top-right card, but the first transparency
           pass left the hero headline/CTA legibly readable through it (confirmed via screenshot,
           the same bleed-through class of bug `nav-dropdown-opacity` fixed back in the round-2
           entry above, just rediscovered at full-screen scale). Retuned per-context: full-screen
           needed near-opaque (0.96 alpha/34px blur) to read as a soft glow rather than legible
           text; the smaller anchored card could go much lower (0.42 alpha/14px blur) since there's
           far less high-contrast content behind a small corner footprint.
        3. Doug: "i want halfway between the two... full width but not full height." Widened the
           card to the same 20px side gutter the logo/toggle already sit inside of, keeping height
           sized to content rather than the viewport.
        - Verified at every round via real Playwright screenshots (Pixel 7 viewport, and a
          mid-scroll shot on `CareerHighlights` specifically to confirm the transparency actually
          shows the current section through the panel, which was the point of round 2's ask) — not
          just described from the CSS. Full e2e suite (33 non-skipped tests) re-run and passing
          after every round.
      - **New `StaffDivider.astro` component**, added after Doug asked whether "a full staff with
        the nav icon" would work as a section divider. Flagged the real precedent first — this site
        already tried and cut almost exactly this (`LeadSheetBarShape.astro`, September) because a
        full-width strip collided with the fixed logo/nav chrome while scrolling past. Prototyped a
        narrower version (a single centered notehead on a full-width staff, rather than a wide
        strip) on one section boundary first, screenshot-tested at the worst-case scroll position
        (directly under the fixed logo/toggle on mobile, and under the fixed nav pill on desktop) on
        both viewports before wiring it in anywhere else — centering the note means it structurally
        can't collide with the corner-anchored controls regardless of scroll position, unlike the
        old strip. Confirmed clean, then wired into exactly the five section boundaries `StaffNav`
        itself tracks (dev/listen/about/career-highlights/contact) — deliberately not into
        Performance/Gallery/SheetMusicLibrary, which have no nav note of their own, so the page's
        visual section breaks now match the nav's own definition of a "section" rather than every
        visual gap in the page.
      - **Post-merge cleanup:** local `master` was 10 commits behind (the stale-local-master item
        flagged back in the 2026-09-15 branch-hygiene entry) — fast-forwarded. `mobile-polish-pass`
        deleted both locally and on origin now that PR #49 is merged, so it doesn't join the pile of
        stale merged branches already flagged twice above as not-yet-cleaned-up.
      - **Not done this session:** the standing branch-hygiene backlog (now ~21 stale merged
        branches across the last three flags) is still untouched — still not urgent, still cheap to
        clean up whenever someone decides to.
- [x] **2026-09-27 night — tech-debt cleanup pass, branch `tech-debt-cleanup-2026-09-27`.** Doug
      asked to work through the 2026-09-15 C+ code-quality review's findings plus the deferred
      Partytown item and the open GA4 loose end. Full detail is inline on each item above (search
      "2026-09-27 night"); summary:
      - [x] Type-checking (`@astrojs/check` + CI gate — caught 11 real pre-existing errors, all fixed)
      - [x] Lint/format tooling (ESLint + Prettier configured and CI-gated; full-repo format pass
            deliberately deferred as Doug's own call, not run silently)
      - [x] Rate limiting on `/api/contact` (Cloudflare's native binding, 5/60s per IP)
      - [x] CSP hash maintenance automated (`npm run verify-csp`, `--write` mode, CI-gated)
      - [x] `folk-tales.jpg` recompressed (-155KB)
      - [x] Dead-code item confirmed already resolved (predates this session)
      - *(Open: tracked under "Open now".)* Monitoring/alerting — investigated, needs a Doug decision (dashboard notification or an
            external channel), not something to wire up unilaterally
      - **Deliberately not done:** GTM → Partytown migration — touches the same code path as the
        still-open GA4 investigation, would confound it further
      - **New finding, not a fix:** the live production GA4 pageview beacon returns HTTP 503 in
        Claude's browser-automation profile while a manual `fetch()` to the identical endpoint
        returns 204 — see the dated entry under "GA4 shows almost no real traffic" above for full
        detail and the still-open question of whether this reproduces for real visitors.
      - All local gates green before handing back: `npm run check`, `npm run lint`, `npm run build`,
        `npm run verify-csp`, and the full Playwright suite (33 passed, 5 skipped as expected).
- *(Open: tracked under "Open now".)* **2026-10-04 — Eastern Blok / Goran Ivanovic Group press archive, branch
      `eastern-blok-press-2026-10-04`.** Added `site/src/data/eastern-blok-press.json`: 12 items
      (album reviews, previews, interviews, one fan concert recording), pull quotes only, each with
      a `verified` flag and accessed date. Not yet wired into any page; nothing on the site reads it.
      - [x] Found and read: AllAboutJazz reviews of *Goran Ivanovic Group* (2006) and *Folk Tales*
            (2008), Scene Point Blank, WYCE, Obscure Sound, CityBeat, AnnArbor.com
      - *(Open: tracked under "Open now".)* No independent *Underwater* (2011) review found; no post-show concert reviews found
      - *(Open: tracked under "Open now".)* LA Times / Downbeat / Acoustic Guitar / Minor 7th quotes exist only in the band's own
            2008 bio on AllAboutJazz; locate the originals before publishing them as verified
      - *(Open: tracked under "Open now".)* Still unsearched: AllMusic (403), Amazon/CD Baby customer reviews, Chicago Reader and
            Time Out Chicago archives, Doug's own press-kit files
      - *(Open: tracked under "Open now".)* Folk Tales year conflict: reviews date from 2007, AllAboutJazz lists 2008. Confirm
      - [x] Decide whether and how to show a "Press" section (the 6/10 Scene Point Blank review
            is part of the honest record). Decided 2026-10-15, see "Press on the site" below
      - [x] 2026-10-05: grew to 28 entries (added Chicago Reader, Minor 7th, Guitar One, DownBeat
            2006, a 29-show gig log from Internet Archive recordings, and 2008 tour stops); moved the
            file to the shared press schema (`kind`, `outlet`, `about`, `namesDoug`, `approved`,
            `archive`; ids aligned with the other session's index). A dry-run merge with
            `press/candidates.json` gave 36 entries and 0 warnings. Full-page copies of 14 verified
            entries are in `../press-archive/` (outside git); all entries stay `approved: false`.
      - [x] 2026-10-05 (branch `eastern-blok-press-2-2026-10-05`): read the remaining leads and added
            3 entries (31 total): AllMusic review of the *Goran Ivanovic Group* album by Chris
            Nickson, the 2017 EuroCircle profile, and the AllAboutJazz musician bio. Opened the
            JazzPRESS October 2012 PDF: it is an interview with Matt Ulery (not a review) that
            discusses Eastern Blok and *Underwater*, so the entry is now `verified`. Saved copies of
            4 more entries; 24 of 31 now have an `archive`. Dry-run merge with `press/candidates.json`:
            39 entries, 0 warnings.
      - *(Open: tracked under "Open now".)* Still open: the Fredonia release (Access Denied in Chrome too), the three Amazon pages
            (customer reviews; blocked to the tools, check by hand), chamber-music.org (certificate
            error, not bypassed). No save for Bennington (404), the Head-Fi post (no exact page), or
            the AllAboutJazz musician bio (404).
      - *(Open: tracked under "Open now".)* Local-paper searches for the 2008 tour cities and the student-paper archives for the
            campus stops are still to do
- *(Open: tracked under "Open now".)* **2026-10-05 — Press and review archive for Doug (the CD *Better Than TV*, sideman work, live
      shows), branches `better-than-tv-reviews-2026-10-04` and `press-json-regen-2026-10-05`.**
      Started from "collect every review of *Better Than TV* in one place." Everything lives in
      `press/`: `candidates.json` (this session's index), `site/src/data/eastern-blok-press.json`
      (the Eastern Blok session's index), the generated `press/press.json`, `SCHEMA.md`,
      `merge-press.cjs` and `save-page.cjs`. Full-page copies are in `../press-archive/` (outside
      git; the repo is public and the pages are the publishers' copyright). Nothing on the site
      reads any of it yet.
      - [x] Swept: Wayback Machine for dougrosenberg.com (press, music, bio, products, 2013-2017),
            CD Baby (2014, 2016), Bandcamp, the Chicago Reader's own site search (36 hits, 31 weekly
            gig listings 2003-2004), HotHouse, and several rounds of web search
      - [x] Result: **no review of *Better Than TV* has been found.** What exists is sideman and
            band coverage, listings and promo copy, each tagged `about` (`this-cd`, `other-album`,
            `person`) so none is mistaken for a CD review
      - *(Open: tracked under "Open now".)* Find the original Chicago Tribune article behind the bio quote ("fearlessness of spirit
            and a robustness of tone..."). It was already in use by 2013-11-03, so it predates the
            CD and is not a review of it. Chicago Public Library card gives free Tribune and
            Sun-Times archives; try 2008-2013
      - *(Open: tracked under "Open now".)* Gmail search for reviews and press clips: the connector signed in but every search
            failed with "Insufficient scope". Disconnect and reconnect in `/mcp`, and if that fails
            remove the app at myaccount.google.com/permissions and re-consent with every box ticked
      - *(Open: tracked under "Open now".)* Doug's own concert reviews (Bob Moses; Ernest Dawkins' Live the Spirit) and the
            reviews of a Robert "Baabe" Irving III album. Web search found nothing that names Doug
            (the AllAboutJazz Irving piece mentions Marlene Rosenberg, not Doug; he is not on the
            *Our Space in Time* personnel). Needs links or files from Doug
      - *(Open: tracked under "Open now".)* Open leads are in `press/press.json` under `unfetchedLeads` (Constellation 404,
            Chicago Collections is a JavaScript page, AAJ Eastern Blok artist page, others)
      - *(Open: tracked under "Open now".)* 29 of the 31 Reader weekly-listing pages were only matched by name, not read; the
            saved pages are in `../press-archive/chireader-trg-listings-2003-2004/pages/`
      - *(Open: tracked under "Open now".)* Print-era coverage that web search can't reach: Chicago Reader print archive, local
            and student papers, anything Doug has as scans or press-kit files
      - *(Open: tracked under "Open now".)* **Back up `../press-archive/`.** Only on this disk (about 13 MB and growing). Plan: a
            private Azure Blob container, `az login` or a SAS token scoped to that one container,
            no storage account keys. Pick the storage account first. A copy into a cloud-synced
            folder works as a stopgap
      - *(Open: tracked under "Open now".)* Photos: `save-page.cjs` saves `images.txt` (URLs only), no images. Pick the ones that
            matter (band shots, album art) and save them into `press-archive/<id>/images/`
      - *(Open: tracked under "Open now".)* No entry has an `archiveUrl` of its own yet. Submitting URLs to the Wayback Machine's
            Save Page Now is an outward action; do it with Doug's OK
      - [x] Every entry is `approved: false`. Doug needs to choose which can be used publicly and
            *Done, checked 2026-11-24: Doug: all press is approved. 81 of 85 entries are `approved: true`; the other 4 are listener comments and a concert recording, which the site never shows.*
            how much quoting is acceptable before any of it reaches the site
      - [x] Decide whether and how to show a "Press" section (shared with the Eastern Blok item
            above). The merged `press.json` is built to feed it. Decided 2026-10-15, see "Press on
            the site" below
      - [x] Housekeeping: open or skip a PR for `press-json-regen-2026-10-05`; remove the extra
            *Done, checked 2026-11-24: extra worktrees removed and merged branches deleted, local and on GitHub.*
            worktrees (`dougrosenbergmusic-press`, `dougrosenbergmusic-eb2`) with
            `git worktree remove`; delete merged remote press branches
      - **Deliberate rule for this archive:** several other Rosenbergs show up in results (bassist
        Marlene, guitarist Jimmy, reedist Scott). Check the text names Doug before adding an
        entry, and record collisions under `rejected`. Quotes stay short and attributed.
- [x] *Done (checked 2026-12-13): the home section, `/press` and `/easternblok` are live.* **2026-10-15 — Press on the site: a home-page section, an Eastern Blok archive page, maybe a
      `/press` page.** Decided with Doug 2026-10-15. Of the 39 entries in `press/press.json`, 31 are
      about Eastern Blok or the Goran Ivanovic Group and 8 are about Doug alone; 18 name Doug. So
      the band page is the natural home for most of the press, and a separate `/press` page would
      mostly repeat it. Search position on the page doesn't matter for SEO/GEO/AEO (crawlers read
      the whole page); the value is in short attributed quotes, links to the sources, and schema
      tying each review to Doug and the band. Steps, in order:
      - [x] **1. Approve entries.** Go through the entries that name Doug with their pull quotes;
            *Done, checked 2026-11-24: all showable entries are approved (Doug confirmed).*
            Doug sets `approved: true` on the ones that can be shown. Nothing reaches the site
            before this. Regenerate `press/press.json` after
      - [x] 2026-10-15: Doug approved six entries (All About Jazz 2006 and 2008, DownBeat 2006,
            jazzreview.com 2004, Chicago Reader 2007, Minor 7th 2007)
      - [x] 2026-10-23: **`/press` is out of draft and shows Doug's own press** (15 entries in
            the new `site/src/data/doug-press.json`, same schema and same components as
            `/easternblok/press`; `DRAFT_PAGES` in `astro.config.mjs` is now empty). Moved nine
            personal entries out of `press/candidates.json` into it and added six: four
            *chi.now&then* calendar pages from Chicago Rash Audio Potential (`savagesound.com/archives`
            2003b, 2003c, 2003d, 2004b, copies in `press-archive/savagesound-chinowthen-2003-2004`)
            and two Reader TRG listings (Velvet Lounge, Nov 8 2002 and Jan 31 2003). They cover the
            May 7 and 8, 2003 shows with Keyon Harrold and Robert Glasper (Jazz Record Mart 5 PM,
            Velvet Lounge 9 PM, Chase Cafe 7 PM), Velvet Lounge Jul 17 and Aug 27 2003 ("Douglas
            Rosenberg Quintet"), Hungry Brain Nov 16 2003, and Bob Moses Apr 2-3 2004. Added the
            "big, firm sound, a la Wayne Shorter and David Liebman" line from the jazzreview.com
            piece. Still open, ask Doug: (1) who wrote the Chicago Tribune quote in his bio
            ("fearlessness of spirit and a robustness of tone...", in use by 2013-11-03) and
            roughly when, since it reads like a review of an early gig and is the likeliest "other
            review" he remembered; (2) which St. Louis dates he meant (nothing Doug-led or with
            Harrold found; the band's are 2007-11-03, 2008-10-11, 2009-08-28); (3) whether the
            "Douglas Rosenberg" Velvet Lounge and Montage listings and the May 17 2003 Green Mill
            "Live the Spirit Band" listing are him. No independent *Better Than TV* review found
            after another search (Reader, WBEZ, All Souls, Boo Boo, Proteus, retail pages).
            **Update 2026-10-23 (evening):** a research roundup (`press/better-than-tv-reviews-2026-10-23.md`)
            turned up the one review: Chicagoist, Chris Bentley, 2013-12-09 (live URL now 404; read from
            the Wayback copy). Doug approved it plus the DNAinfo 2014-05-12 listing, a Wilmette Life
            2005-11-24 notice and a 2017 Fulton Street clip, all now in `doug-press.json` and on `/press`.
            Wilmette (403 to automated fetches) and the YouTube clip are `verified: false` and show
            "not confirmed"; open them by hand to confirm. Still unapproved in `candidates.json`: the
            Tribune quote (no source) and five band-side items
      - [x] **2. Home-page timeline section.** Decided 2026-10-15: a short career timeline with a
            *Done, checked 2026-11-24: shipped 2026-10-15 (`PressTimeline.astro`, see below).*
            few approved quotes and links, using the "Era bracket" Ledger variation (rows grouped
            by project, a bracket per group with a one-line history and one link to its page).
            Outlet links go to the original review; the Eastern Blok bracket links to
            `/easternblok`. **This section is the only way to reach `/easternblok` for now**: no
            links from Listen, About, FAQ, the nav or the footer yet. Prototypes are in two
            private claude.ai artifacts ("Press Section Options", "Press Ledger Variations").
            Placed after `CareerHighlights` (with the music credibility material, not between FAQ
            and Contact). No carousel or auto-scroll: hidden quotes go unread and are weaker for
            AI engines. Needs a `StaffDivider`, a nav decision, schema for the reviews, CSP hash
            regen if any inline script or JSON-LD changes, and an e2e test
      - [x] *Done (checked 2026-12-13): `/easternblok` is live and indexable; member notice is under Open now.* **3. Eastern Blok archive page** at `/easternblok` (path chosen by Doug 2026-10-15;
            this is the next step): the band's story, members, albums
            (*Folk Tales*, *Underwater*; *Folk Tales* year conflict above), photos, and its press.
            The band ended in 2012. **The Goran Ivanovic Group became Eastern Blok** (confirmed by
            Doug 2026-10-15), so the Goran Ivanovic Group press and album belong on this page as
            its early chapter, not on `/press`. Needs Doug's own account of the band first; nothing gets
            invented, and anything unconfirmed is marked on the page. Tell Goran and the other
            members before it goes live (it will show up in searches for the band; they may also
            have photos and corrections). Photos only if Doug owns them or has permission. Schema:
            `MusicGroup` with members, `dissolutionDate`, albums, and reviews linked to the album
            they cover. This is the strongest SEO/GEO piece here: the band's coverage online is
            thin and decaying, so a sourced page could become the main reference for it
      - [x] **2026-10-18, branch `motion-pass-2026-10-17`: added a Photos section to
            `/easternblok`** (Doug asked for it in chat). Two band photos pulled from the Wayback
            captures of the band's old site: the 2011 four-person studio portrait
            (`hugeebnew.jpg`, captured 2011-10-13, converted to WebP) and the 2007 Goran Ivanovic
            Group shot (`ebbysaverio.jpg`, captured 2010-12-22; the image carries a "Saverio
            Truglia" credit, which the caption repeats). Files are in
            `site/public/images/easternblok/`. Doug confirmed 2026-10-18 that all the photos are
            fine to publish and asked for Saverio Truglia to be credited (done on the 2007
            caption). Open: the 2011 photo has no credit anywhere, so its photographer is
            unconfirmed; and Goran, Matt and Michael still haven't been told about the page.
      - [x] **2026-10-18: Nov 5, 2009 show is now Alchemia, Krakow, Poland** (was just
            "Poland"). Jazz Forum's "Grażyna Auguścik & Eastern Blok on tour" item lists the Nov
            2009 Poland tour: 4.11 Bytom (charity concert), 5.11 Kraków (Alchemia), 6.11 Jazz
            Cafe in Łomianki, 8.11 Toruń, 9.11 Lublin, 11.11 Słupsk, 12.11 Gdańsk. Source:
            https://jazzforum.com.pl/main/news_old/64 (item has no printed date). Added a
            `newVenue` field to the overrides in `press/easternblok-shows.cjs` (the venue is the
            match key, so a rename needed its own field) with a test, and regenerated
            `eastern-blok-shows.json` (only that row changed). City is spelled "Krakow" to match
            "Torun" and "Gdansk" in the list. Not added: the Nov 4 Bytom charity concert (Doug
            only asked for Nov 5). Verified: press tests (29 pass, the new `newVenue` test failed
            before the fix), build, verify-csp (12), check, lint, `npm test` (48 pass), and
            `test:e2e` 155 pass / 27 skipped. **E2E gotcha:** the config reuses whatever is
            already listening on port 4322, and a stray `http-server` from the
            `dougrosenbergdev` repo was there, so the first e2e runs failed on the home page
            (the same specs failed on the untouched branch). Check `netstat -ano | findstr :4322`
            first; I ran the suite on another port with a temporary config instead.
      - [x] **2026-10-15, branch `press-timeline-section-2026-10-15`: home timeline plus generic
            `/press` and `/easternblok` pages.** `PressTimeline.astro` (section `#press`, after
            `CareerHighlights`) shows the six approved quotes in two eras with bracket links;
            `QuoteLedger.astro` renders the rows for all three places. Quotes live in
            `src/data/press-timeline.js`; `src/press-timeline.test.js` fails if a quote isn't
            approved in `press/press.json`, isn't word for word, or links somewhere else. The two
            pages use `ArchiveLayout.astro` (no StaffNav, logo links to `/`, "Back" goes to
            `/#press`) and mark missing text with `Placeholder.astro`. `/easternblok` has the
            three albums (year conflicts shown as "Year to confirm"), Goran and Doug as members,
            the five band quotes, and `MusicGroup` JSON-LD tied to `#person`. `/eastern-blok`
            301s to `/easternblok` (worker). Build now uses `format: 'file'` so pages serve
            without a trailing slash; `BaseLayout` strips `.html` from the canonical (the home
            page canonical stays `/`). `verify-csp` now reads every built page (12 hashes).
            Verified: build, check, lint, `npm test` (40 pass), `npm run test:e2e` (64 pass,
            6 skipped as before; 18 new), screenshots at 1280px and Pixel 7
      - [x] **2026-10-15, branch `easternblok-shows-2026-10-15`: show history on
            `/easternblok`.** Doug asked to recreate the concert list from the band's old site,
            easternblok.net (now a spam blog). Pulled the 14 Wayback snapshots of its calendar
            (past-dates tables from 2007-07, 2008-12 and 2012-01, ten "upcoming" pages, one RSS
            feed) into `../press-archive/easternblok-net-calendar/` (outside git) and wrote
            `press/easternblok-shows.cjs` to parse and merge them with the Internet Archive
            fan-recording log. Result, `site/src/data/eastern-blok-shows.json`: 253 shows,
            2005-03-27 to 2012-06-23 (214 on the band's own past-dates lists, 18 only ever
            announced, 21 known only from a recording; 29 link to a recording). Capitalization
            and state names are tidied; the original text is kept in `raw`. One typo fixed and
            labeled: Restaurant Magnus listed as "Madison, IL" twice, the site's other listings
            say WI. New `ShowLog.astro` replaces the Shows placeholder with one expandable list
            per year (all rows in the HTML), "announced" tags, "Listen" links, and a note on
            sources and gaps. Also added a unit-test step to `.github/workflows/e2e.yml`: CI
            had only run the E2E suite, so `site/src/*.test.js` and `press/*.test.cjs` had only
            run locally. Fixed a spacing bug found in screenshots (Astro dropped the space where
            a line break met `{expr}` or a link; "Poland.29 have") and added an e2e check for it.
            Verified: build, verify-csp (12), check, lint, `npm test` (48 pass), press tests
            (26 pass), `npm run test:e2e` (72 pass, 6 skipped as before), screenshots
      - [x] 2026-10-15: Doug confirmed the seven 2012 shows (only ever announced on the old
            site) happened. Recorded in `press/easternblok-shows-overrides.json` with a
            `confirmed` note; counts are now 221 played, 11 announced, 21 recording-only
      - *(Open: tracked under "Open now".)* **Missing cities (Doug):** 16 shows still have no city (Doug filled in 49 of 65 on
            2026-10-15; "City, ST" typed into `city` is split automatically). The old site
            listed only the venue. They're listed with `"city": null` in
            `press/easternblok-shows-overrides.json`; fill in city and region, then run
            `node press/easternblok-shows.cjs --out site/src/data/eastern-blok-shows.json`
      - *(Open: tracked under "Open now".)* **Show history gaps:** no calendar was saved for December 2008 to mid-June 2009,
            and pre-2007 Goran Ivanovic Group shows are known only from recordings (the 2003-04
            Chicago Reader listings in `press/candidates.json` aren't merged in yet). Doug's
            flyers, emails or a gig spreadsheet could fill these
      - [x] **Before the two pages go public:** both are `draft` (noindex, left out of the
            sitemap via `DRAFT_PAGES` in `astro.config.mjs`). When Doug's text replaces the
            placeholders: drop `draft`, remove the path from `DRAFT_PAGES`, add the pages to
            `llms.txt`, update the e2e noindex/sitemap assertions, then run IndexNow after deploy.
            *Done: `/easternblok` out of draft 2026-10-16, `/press` 2026-10-23, `DRAFT_PAGES` is
            empty. 2026-10-24 tidy-up found the e2e suite had been failing since
            `/easternblok/press` landed (16 failures across chromium and mobile-chrome): (1)
            `http-server` 302s `/easternblok` to the `easternblok/` directory (no index), so every
            `/easternblok` test hit the 404 page; switched the Playwright web server to `serve`
            (`http-server` removed); (2) `/press` still asserted `noindex` and one result row; (3)
            the sitemap test still said `/press` must be absent. All three updated; e2e is 155
            passed, 27 skipped, and `npm test` 64 pass.*
      - [x] *Obsolete (checked 2026-12-13): PR #78 merged.* **Merge note:** PR #78 (IndexNow, JSON-LD `@id` links) also changes the CSP hash
            list and `index.astro`'s schema; whichever merges second needs
            `npm run build && npm run verify-csp -- --write`
      - [x] *Done (checked 2026-12-13): `/press` is live.* **4. Decide on `/press`** after the band page exists: build it only if enough isn't
            already on the band page. If both exist, each entry lives in one place (band press on
            the band page, `/press` links to it) so there aren't two copies to maintain
      - [x] **Multi-page groundwork (needed for 3 and 4).** Done 2026-10-15 in the branch above
            (layout, nav, canonicals, sitemap filter, CSP checker, e2e); `llms.txt` and IndexNow
            wait until the pages leave draft. Original note: the site was one page plus `404.astro`.
            New pages need: nav that works off the home page (`StaffNav` links are in-page
            anchors), shared layout/meta per page, sitemap entries, per-page JSON-LD and CSP
            hashes, `llms.txt` update, e2e coverage, and an IndexNow run after deploy
      - *(Open: tracked under "Open now".)* **The live "Chicago Tribune" quote** in `site/src/components/About.astro` has no
            located source (see the Tribune item above). Doug to choose: find the article, remove
            the quote, or reword the citation so it doesn't read as a review of the CD. Settle it
            before the Press section goes up next to sourced quotes
