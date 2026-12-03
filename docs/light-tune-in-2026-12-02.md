# Light-theme tune-in and settle (2026-12-02)

Doug picked options 1 and 4 from the ui-lab study `ui-lab/artifacts/dougrosenbergmusic/light-mode-five-options.html`: the paper tune-in, with the developing print as the settle. It makes the light "record sleeve" hero open the way dark does, without copying dark's glow.

## What it does (light theme, home page)

1. **Paper tune-in.** The same seven bars as dark, in soft paper inks (`#e4ddd0 #9db9df #d6b676 #7fbea3 #b7a2dc #d98b92 #3b4255`), cover the hero, hold, then lift away in the same stagger. Always the CSS path (never the WebGL shader), ~2 s.
2. **The print develops.** A sheet of paper over the framed photo fades off after the bars lift (opacity only).
3. **The wash settles in.** The bars stay behind the print as a very faint tint (six tints at 16 to 35% alpha, lower edge fading out), under the color blobs and the type. Static, with an opacity fade-in on a tune-in day. On a repeat visit it is simply there.
4. The feathered paper patch behind the headline waits until the bars have lifted, so it does not show as a cream card on top of them.

Once a day, `/?tune` replays, off for reduced motion, Save-Data, slow connections and `localStorage.tune = 'off'`, exactly as in dark. The bell ring after the tune-in still applies; the ribbon pour stays off in light.

## Where

- `BaseLayout.astro`: the gate script no longer skips the light theme.
- `HeroTuneIn.astro`: light strip colors, the paper sheet and `tune-develop`, the patch rule; `begin()` never takes the shader path in light.
- `HeroGraded.astro`: the light `.hero__wash` rule (it was `display: none`).
- Tests: `src/tune-in.test.js`, `e2e/tune-in.spec.ts` (light first visit, bars, print, wash, once a day).

## Performance and safety

The photo and headline stay at full opacity under the bars and the sheet, so LCP does not change. If the script never runs, the delayed `tune-develop` animation on `html.tune-in` lifts the sheet by itself. Local Lighthouse (phone profile, light first visit): performance 96, LCP 2.5 s, FCP 1.5 s, TBT 0, CLS 0, accessibility 100. Dark's recorded baseline is 96-97, LCP 2.4-2.7 s.

## Not verified

A real phone, Safari, Firefox, the live PageSpeed run. The sheet's cream is the page color, so a paper-grain mismatch is possible on some screens; look at it on a device.

## The page-wide blobs

Doug asked (2026-12-02) that light keep the background blobs down the page like dark. Nothing was removed: `AmbientHues.astro` is untouched and is stronger in light (strength 0.95 against 0.385) so it reads on paper.
