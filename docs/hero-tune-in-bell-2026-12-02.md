# Hero tune-in, bell ring and the pour (2026-12-02)

Branch `hero-tune-in-bell-2026-12-02`. Built from Doug's picks in the `ui-lab` studies
(`artifacts/dougrosenbergmusic/hero-exceptional-five-directions.html`, direction 1;
`hero-tune-in-bell-pour.html`; `hero-phone-tune-in.html`). Context: Doug felt the site was
not close to the award-winning portfolios in `career-development/docs/DESIGN_REFERENCE_PORTFOLIOS.md`
and wanted a distinctive first screen without losing phone performance.

## What shipped

| Piece | Where | Who sees it |
|---|---|---|
| **Tune-in.** Seven test-card strips (the logo colors) cover the hero and lift away. | `components/HeroTuneIn.astro` | Dark theme, first home-page view of the day in a browser |
| Desktop version: a small WebGL shader resolves the bars into the photo (about 4.3 s), then fades out. | `lib/tune-shader.js` | Mouse-and-screen, 900px and wider, WebGL available, not lite |
| Phone version: the same strips lifting by CSS (opacity and transform only, about 1.9 s). | `HeroTuneIn.astro` | Everyone else, and the desktop fallback |
| **Bell ring.** One ring when the picture settles. | `components/BellPlayer.astro` | Wherever the bell is visible |
| **Cover badge.** A play mark on the Better Than TV cover that plays track 1 through the bell player and mirrors its state. | `HeroGraded.astro` | Everyone, including phones (the bell often hides there) |
| **The pour.** Five ribbons leave the rim of the bell, run down the photo and become the staff lines along the bottom; five frequency bands of the real audio drive them. | `lib/bell-pour.js`, `BellPlayer.astro` | Mouse-and-screen only, dark theme, motion allowed |
| **Slow start and soft stop.** The audio fades in over 2.5 s; ribbon opacity and bead speed ease up over 5 s. Pause and stop fade the sound out over 1.2 s (the buttons and ribbons answer at once). | `bell-pour.js` (`RAMP_SECONDS`, `FADE_IN_SECONDS`, `FADE_OUT_SECONDS`), `BellPlayer.astro` | Mouse-and-screen for the ribbons; the audio fades everywhere |

The pour shows nothing until play is pressed (`IDLE_LEVEL = 0` in `lib/bell-pour.js`), and the loop stops drawing when it is idle.

## How it is gated

- An inline script in `BaseLayout.astro`'s `<head>` (home page only) decides before first paint
  and puts `tune-in` on `<html>`, so the strips are already covering the photo and nothing
  flashes. It skips: light theme, reduced motion, Save-Data or 3G-or-slower, a channel-change
  arrival, `localStorage.tune = "off"`, and a repeat view on the same day (`localStorage.tuned` holds
  today's date; Doug chose once a day, 2026-12-02, over once per session).
- **`?tune` on the address replays it** (`/?tune`).
- **Never use a backslash in that inline script.** Astro turns `\b` into a backspace character; a
  regex with it silently broke `?tune` until the e2e test caught it. `tune-in.test.js` pins this.
- Its sha256 is in `public/_headers` (`npm run verify-csp -- --write`). Done in this branch.
- The e2e suite sets `tune = "off"` for the older specs (`playwright.config.ts`);
  `e2e/tune-in.spec.ts` turns it back on for itself.

## Why it is safe for speed

- The real `<img>` stays in the page and the headline stays at full opacity underneath the
  strips, so the photo still loads, paints and counts as LCP exactly as before. (A fade on the
  photo or text would have delayed LCP; that is what PR #155 removed on phones.)
- If the script never runs, the strips lift by themselves after 3.4 s (`--tune-wait`).
- The shader bails to the end if the first 40 frames run slower than about 20 fps.
- The pour is desktop only: it needs the bell's position and the analyser, and it is skipped
  on touch, in `data-fx="lite"`, under reduced motion and in the light theme. Idle it draws at
  about 30 frames a second on one hero-sized canvas.
- Measured locally 2026-12-02 (Lighthouse, mobile profile, the strips path): performance 97,
  LCP 2.5 s, TBT 0, CLS 0; the recorded baseline was 96 to 97 and LCP 2.4 s (docs/todolist.md).
  **A live PageSpeed run after deploy is still to do.**

## Verified and not verified

- Verified: 115 unit tests, 520 end-to-end specs on desktop Chrome and Pixel 7 (64 skipped by
  design), lint, `astro check`, `verify-csp`; the tune-in, caption, ring, play, fade-in and pour
  looked at in desktop Chrome with the real audio.
- **Not verified:** a real phone (the CSS strips path, the cover badge, iOS silent switch), Firefox
  and Safari, the 30 s caption over a full cycle, WebGL on a weak GPU, and the live site.

## Deliberate decisions

- Beams (the stage-light version, stashed as "hero-stage-beams-2026-12-02") were judged too busy
  and dropped; Doug prefers the old color blobs, which are untouched.
- No cursor-reactive smoke. The smoke from the studies is not in the shader: the hero's own CSS
  smoke and haze stay underneath.
- The notes-as-light and smoke pour styles from the study were not built; the ribbons-into-staff
  style is the one that tells the story ("music leaves the horn and becomes notation").
- No pour on phones (the bell often sits off the photo and the analyser is skipped on iOS).

## Removed on 2026-12-02 ("this is a maximalist hero")

Doug found the hero too much. Removed, in order: **(1)** the "Press the horn to hear it" caption
(30 s fade cycle, hairline to the bell) and **(2)** the idle ribbons (they were first muted to 25%,
then removed: nothing shows until play). **(3)** The thin lit seam lines between the wash's bars were removed next; the faint color
tint stays. Still on the list if it is still too much: the scan lines. Kept: the tune-in, the bell ring, the cover badge, the pour on play.
`tune-in.test.js` pins the caption as removed.

## Open

- Real-phone check; live PageSpeed; the bell is very faint at rest and the caption that pointed at it is gone (the cover badge and the ring
  at the end of the tune-in are now its only hints); the ribbons cross Doug's hand (kept faint).

## Cover badge size (2026-12-02, after merge)

The live PageSpeed run flagged touch targets on mobile. The badge's 44px box covered the first cover link's
corner, leaving no 24px circle uncovered. The box is now 32px (the drawn disc is still 26px) and the unit and
e2e tests pin that. Local Lighthouse accessibility went from 0.96 to 1.00.

## Light theme (2026-12-02, next PR)

Light now has its own paper tune-in and settle: see `docs/light-tune-in-2026-12-02.md`. The dark-only wording above ("light unchanged") is out of date.
