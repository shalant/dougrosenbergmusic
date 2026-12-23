# Design Notes

**Status (2026-08-28):** the layout/type/color/motif constraints below are locked and built — see "Current build" for what actually exists. A second layer, a brand concept built around the debut album's own title, is mid-exploration and explicitly not locked yet — see "Brand direction."

## Why this rebuild exists

Two honest, separate reasons (2026-08-28):
1. Wanted to build with Astro again after enjoying it on haxbyte.com.
2. Want to move fully away from the typical "AI-produced" UI look and do more deliberate custom work.

This is an exploration/craft project, not a "the site needs this" project — no pressure to ship on a timeline, but also don't let it eat time that should go to higher-leverage things (freelance leads, the day-job architect track) while it's still in the "wanted to build something" phase.

## The thing to actually avoid

The common AI-generated-site tells, named specifically so they're checkable, not just vibed:
- Centered hero + tagline + two buttons
- Glassmorphism / gradient-mesh backgrounds as the default "premium" treatment
- Default system-ui/Inter-everywhere typography
- Every card using the same rounded-corner + soft-shadow treatment
- Perfectly safe, symmetric spacing with no real visual rhythm

## Current build (2026-08-28)

Page order, top to bottom: Hero → color-bar divider (see Brand direction) → Listen (recordings) → About → Performance (venues, artists performed with) → Career Highlights (guest-artist schools, New Trier High School, affiliations, degrees) → Photo Gallery → Private Lessons (added 2026-09-30; subjects on a five-line "staff," `--note-lessons` blue, nav note + divider) → Sheet Music Library (private-student practice pieces) → Contact. Performance, the fuller Career Highlights content, Sheet Music Library, and Gallery were ported over from the live Blazor site's content — the original constraints below only covered Hero/Listen/About/Career Highlights/Contact.

**Nav:** a corner "staff" element, not a traditional bar. Desktop (>860px): a single-row horizontal staff of five colored note-blobs (one per section: Hero/Listen/About/Career Highlights/Contact), scroll-tracked so the current section's note glows and the rest dim. Went through several size passes before landing here — started at 3x scale with a rising-diagonal layout (too large, interfered with the hero photo), flattened to one row, then a further size reduction. Below 860px the desktop staff hides entirely (hover-to-reveal doesn't work on touch, and it's genuinely optional per the "secondary to the scroll" rule) and a small hamburger toggle opens a dropdown list reusing the same five colors and section labels.

## Brand direction — exploratory, not locked

A second design layer beyond the constraints below: the debut album is called *Better Than TV*, and the track list ("Dirty Basement Jazz," "The Comeback," "A Higher Standard," "Forged Stability") has a specific wry, unpretentious voice that generic saxophone/notation iconography couldn't carry. Two pieces of this are live in the actual build:

- **Color-bar divider** — the five section colors already used in the corner nav, reused as a TV test-pattern strip between Hero and Listen, with staff hairlines etched through it and a brief "tuning in" flicker on load. Gives the five colors an actual reason to exist instead of being arbitrary.
- **On Air** — the "Now Playing" pill in the hero now shows a pulsing red dot and "ON AIR" instead of a waveform. The hero scroll cue is labeled "CH +" (channel up, not scroll down).

A wider set of ideas — a channel-dial badge, a TV-guide-style listing for Listen, a VHS timestamp, the track titles used as real page copy (section cues, a footer sign-off, a ticker) — were explored but not committed; see `ui-lab/artifacts/dougrosenbergmusic/better-than-tv-brand.html` for the full pass with a read on which ones are worth pursuing versus which are novelty. An earlier, wider 23-mark logo/icon exploration (`brand-riff.html`) and a favicon-legibility test (`favicon-concepts.html`) are archived there too — the icon-based direction was explicitly rejected as too generic before landing on the album-title concept above.

**Hero smoke/motion: wide exploration, not decided (2026-09-09).** The hero's existing ambient haze (`hero__haze` in `HeroGraded.astro`) was the starting point for a much longer pass on making the header's smoke and motion do more — see `ui-lab/artifacts/dougrosenbergmusic/hero-smoke-exploration.html` for the full 35-round set. Threads explored: ambient haze refinements and a directional gust; the "Now Playing" pill visually emitted from the bell (a signal line, then a cartoon dialogue-bubble trail); a full text-right redesign (name raised into the photo's empty half instead of overlaid bottom-left); the name's own letters color-shifted or "smoke-lit" via `background-clip: text`, including a version sourced from the actual photo's baked-in haze pixels via a masked crop rather than a synthetic gradient; per-letter proximity tracking (a script tints each letter individually by live distance to the moving smoke); and a `perspective`/`preserve-3d` depth rig (photo, bell, and text each at their own simulated distance, swaying slowly) merged with the photo-smoke orbit so it moves through a real Z-axis. Two real bugs found and fixed along the way, worth knowing if this gets picked back up: `padding-top: %` on a flex container resolves against the containing block's *width*, not height, which silently broke an "aligned" layout that looked identical on paper; and `offset-path`/`offset-distance` (the "correct" CSS way to animate something along a circular path) didn't actually animate when tested live, so circular motion has to go through a plain `translate()` keyframe loop instead. Leaning toward extracting 2–3 of the strongest elements rather than shipping the fully combined final round, given the accumulated JS cost (continuous per-letter tracking + a 3D rig is the heaviest combination tried) — not decided yet.

**Logo: designed and shipped (2026-09-07).** `docs/todolist.md`'s "refine the design system, then develop a meaningful logo" item — rather than another icon set, tested whether the one system-level idea above (the color-bar test-pattern strip) condenses into an actual standalone mark, since that's specific to this brand in a way the shelved sax/notation icons never were. ~45 concepts explored across several rounds in `ui-lab/artifacts/dougrosenbergmusic/logo-from-testcard.html` (a bars roundel, a bare "DR" filled with the same five bars, a TV-silhouette screen showing the DR bars, plus refinements of each — favicon-scale tests, monochrome/print variants, antenna on/off, split-color letterforms). The winner: a TV silhouette (leaning fully into the "Better Than TV" idea above, not just the test-pattern strip) with "DR" filling the screen, each letter split horizontally into two of the five section colors — literally the letters as the test card, inside the TV the whole brand joke is about. Now the site's actual logo (`site/src/components/Logo.astro`, a fixed top-left home link) and favicon (`site/public/favicon.svg`). Both use static vector `<path>` data for the D/R glyphs extracted directly from the site's own self-hosted Fraunces font — not live text — so neither depends on a webfont loading correctly, matching how the favicon was already pure geometry before. `StaffNav`'s "Home" note was removed as redundant once the logo covered that job, and a separate pre-existing decorative antenna on `HeroGraded.astro` (built as an explicit stand-in for a future logo in that exact corner) was removed once the real logo took its place. See `docs/todolist.md`'s custom-items log for the fuller build/bug-fix history.

> **Superseded 2026-10-25:** the site went back to musician first, with web design as a quieter
> secondary line (see `docs/music-first-plan-2026-10-25.md`). The layout below still describes the
> hero structure; its dev-pitch copy and services list were removed. The same day, a hierarchy
> pass enlarged the headline, turned the eyebrow into Doug's name, and replaced the "now playing"
> chips and the terminal pill with a row of the four record covers.

## Dev-services hero pivot — exploratory, branch `hero-riff-14`, not yet merged (2026-09-15)

A third design layer, separate from both the locked musician-bio hero above and the TV/"Better Than TV" brand layer: pitches Doug's own web-design/dev practice from the hero itself, rather than only via the `DEV` nav link out to dougrosenbergdev.com. **Supersedes, for this hero variant only:** the "On Air" pill and "CH +" scroll cue described under Brand direction above are gone from the current `HeroGraded.astro` markup — replaced by the elements below. The musician-bio copy/constraints section further down is unchanged and still describes the locked baseline this branch diverges from.

Originated from a 14-riff exploration artifact (right-column content block, left-aligned text overlapping the subject rather than hugging the frame edge, dev-services copy). Riff 14 specifically — the photo's own baked-in smoke animated in place, rather than inventing new smoke elsewhere — was the one ported into the real component. Iterated further from there, in order:

- **Photo panned left.** `object-position`'s X axis turned out to have zero slack at this crop's aspect ratio (the box is wider than the photo, so `cover` is already width-bound — only the Y axis has room). Worked around with a small `scale()` + `translateX()` on `.hero__photo`, which needed `object-position`'s Y value pulled back too so the scale's symmetric crop didn't eat into the hat brim's headroom.
- **Eyebrow shrunk** (0.72rem → 0.62rem) — kept for context, de-emphasized rather than removed.
- **Every chip and CTA wired to a real destination**: the four "now playing" chips (pulled from `Listen.astro`'s track list) each link to their actual Amazon album page; the CTA buttons point at dougrosenbergdev.com and dougrosenbergdev.com/webdesign.
- **`--glow` flipped from powder blue (`#7fb0ff`) to a seafoam sibling of `--note-highlights`'s teal (`#52d1a6`, vs. `--note-highlights`'s `#4fb894`)** — Doug preferred the seafoam from the original artifact; picked a close-but-distinct shade rather than the exact same hex so the hero/career-highlights rows in the mobile staff-menu stay visually distinguishable. Site-wide token, so this also recolors the nav's "hero" note and the Intro segment of `LeadSheetBarShape`. `Logo.astro`'s two-tone mark (hardcoded `#7fb0ff` + `#4fb894`, independent of the token) was already pairing both hues and didn't need to change.
- **A rotating typed "command line" element added** — a skewed, dark terminal-style pill in the empty lower-left of the frame, separate from the CTA buttons (additive, not a replacement — Doug was explicit about keeping both). A vanilla-JS typewriter cycles through four destinations not otherwise surfaced in the hero (listen / lessons / private events / portfolio) at ~10s each, pausing on hover/focus so the link text can't change under a mid-click or mid-read, and collapsing to a static first item under `prefers-reduced-motion`. Lessons and private events both point at `#contact` — neither has its own page yet, so real inquiries for either go through that form.

**Housekeeping done alongside the design work, not yet on `master`:** `e2e/smoke.spec.ts`'s hero-copy assertion updated to match the new headline (the old one checked for "Doug"/"Rosenberg" in the `<h1>`, which the pivoted copy no longer contains); `public/_headers`'s CSP `script-src` gained the hash for the new terminal-widget inline script (7 hashes now — see that file's own regen instructions, and `docs/todolist.md`'s "Round 1" entry for why this is a recurring gotcha, not a one-off).

**Not yet decided:** whether this hero replaces the locked musician-bio one, coexists as some kind of split, or stays a parked exploration. This section is a snapshot of what's built on the branch, not a decision record.

## Concrete constraints — locked in and built (2026-08-28)

- [x] **Layout:** sound-driven, single continuous scroll. Full-bleed hero photo with glowing name overlay → a "Now Playing" player/waveform strip near the top (not buried behind a Listen nav click) → About, asymmetric (photo offset, text runs alongside, not centered/stacked) → upcoming shows/press → a real, prominent "Book Me" contact CTA (not a footer icon). No traditional top-nav-with-six-equal-tabs; nav (if any) is minimal/secondary to the scroll itself.
- [x] **Signature motif:** sheet music / staff lines. Thin horizontal staff-line texture used structurally (section backgrounds, dividers), with content deliberately breaking the "notes" metaphor here and there — ties to "composer" specifically, distinct from the current live site's tremolo-slash nav marks.
- [x] **Type (my call, easy to override):** Fraunces (expressive serif with real character and a genuine italic, good for the name treatment and editorial-style pull quotes — liner-notes energy) paired with Work Sans for body/UI (quiet, legible, lets Fraunces carry the personality) and JetBrains Mono for small utility labels (track numbers, meta) — deliberately not IBM Plex Mono, to avoid echoing haxbyte's pairing. **Update, 2026-10-30:** JetBrains Mono was dropped (Doug found three families too many); those labels now use Work Sans. See `docs/style-guide.md`, Typography.
- [x] **Color (my call, easy to override):** keep the existing site's dark/moody/cinematic base (deep near-black navy) and its glowing blue for the name treatment specifically, carrying that mood forward per the "riff on, don't blank-slate" instruction — but add a warm brass/amber accent tied to the actual instrument (the saxophone itself) as a second color, used for the staff-line motif and CTA, so the palette isn't just a single blue note.

## Hero motion: taken out, not decided (2026-10-28)

Two pieces of hero motion were removed during the UI-to-85 work, and Doug is **not settled** on
whether they should stay gone. Treat both as open, not as deliberate removals.

- **Floating "now playing" chips from the saxophone bell** (removed 2026-10-25, music-first plan
  step 2, PR #97). Four drifting chips linking to the four records were replaced by a static row
  of record covers. The stated reasons were that the chips sat at opacity 0 under reduced motion
  (so those visitors never saw them) and that they only repeated the records' Amazon links. Both
  are fixable without removing the chips. Doug likes them. They are in git history before that
  date and archived in `ui-lab` (`hero-terminal-widget.html`).
- **Headline shimmer** (removed 2026-10-28, UI plan step 5). The headline's slow 16-second green
  gradient sweep is gone on every screen size; the headline is solid text with "TV" in the logo's
  test-card colors and a one-time flicker. Removed to stop the sweep leaving arbitrary letters
  green, but it also took out the continuous motion, which was not Doug's call. Options if it
  returns: a light sweep across "Better Than" with T and V fixed, or a shifting glow inside T and V
  only. Keep it off or frozen at 1024px and below (the old mobile Lighthouse hit came from
  continuous repainting).

### Update, 2026-10-29: smoke and headline shading added

Doug approved the animated smoke from `docs/hero-haze-preview-2026-10-29.html` and it shipped in
`HeroGraded.astro` ("Lean haze", strength 0.65, smoke blob on, headline shading on). That brings
back continuous hero motion in a different form from the shimmer: noise clipped to "Better Than"
drifts grey to near-white on a 28s loop while T and V keep their test-card colors, over four
drifting haze layers and two torn grey smoke shapes. The shimmer itself stays gone.

What moves now: on desktop, the four haze layers (13 to 26s loops), the two smoke shapes (36s and
47s) and the headline shading (28s). At 1024px and below the drifting haze is replaced by two
static layers cross-fading over 40s, one smoke shape sits still, and the headline shading holds
still. Under `prefers-reduced-motion` all of it is still at every width. Plus the fade-up on load
and the one-time TV flicker. The sax-bell chips are still undecided.

(2026-11-26: at 1024px and below the fade-up on the name and headline is off, to bring the largest
paint forward. Desktop keeps it, and the TV flicker stays at every width.)

### Update, 2026-10-30: the haze drifts on phones, with a lite mode for weak devices

Doug looked at the site on a phone and saw no haze motion: the 1024px-and-under tier from
2026-10-29 swapped the drifting haze for two near-still layers. That tier was a guard from the old
mobile Lighthouse hit, which came from filter-based layers; the current layers animate only
transform and opacity, and a local Lighthouse run with the full haze on a phone scored 96 to 97
(LCP 2.4s, TBT 0, CLS 0), so the guard was removed. The headline shading still holds still at
1024px and below because it repaints text.

Weak devices and connections get a still hero instead, through `data-fx="lite"` on the hero
(`HeroGraded.astro`, script at the bottom of the file). Lite is chosen when the browser reports
Save-Data, a 2G or 3G connection, 2 GB of memory or less, or 2 cores or fewer, or when a frame-rate
check in the first seconds sees more than 40% of frames over 50ms (a stand-in for under about 20
fps). Lite keeps the smoke in place but frozen: haze layers hold their starting positions, smoke
shape a is frozen, b is dropped. The verdict is remembered for the tab session. The drift also
pauses (`data-live="false"`) while the hero is scrolled out of view or the tab is hidden.
`?fx=lite` and `?fx=full` force either state, for checking by eye and for tests (headless Chromium
has no GPU and would trip the frame-rate check). The resting layers (`hero__rest`) are gone.
The hero image is only 41 KB, so a poor connection costs little; the lite mode is about CPU and GPU.
Limits: the frame-rate check can misread a busy first few seconds (a big scroll right after load)
as a weak device, and the result is a still hero, not a broken one. Not measured on a real phone.

### Update, 2026-11-14: the frame-rate check no longer sticks

Doug's own desktop (16 cores, 32 GB, 4g, `deviceMemory` 32) had `sessionStorage.fx = "lite"` and no
moving smoke; `?fx=full` brought it back. Hardware and connection checks were clean, so the
frame-rate check had tripped on one bad 2.5s window after load, and the verdict was remembered for
the whole tab. Changes in `HeroGraded.astro`: two bad windows in a row are needed; a frame gap over
1s (throttled tab) restarts the window; the check is skipped on 8 or more cores; and a frame-rate
verdict applies to that page view only (only the device and connection checks are stored). Why it
tripped is not known; it was not reproduced on real hardware, only with faked slow frames.
Regression tests in `e2e/hero-haze.spec.ts` (all three failed against the old code).

### Update, 2026-11-14: color blobs on the left of the hero

Doug asked for subtle blobs moving around the left of the screen, slowly passing through all the
nav colors. Added three soft radial glows in `HeroGraded.astro` (`.hero__hues`, left 52% of the
hero, strength 0.7). Each cycles through the seven `--note-*` tones in nav order (hero green,
listen brass, about orange, highlights green, lessons blue, contact purple, dev red) over 84s, 98s
and 112s, started at different offsets, while drifting on irregular keyframe paths of 47s, 61s and
73s. Nothing is random at runtime (no JS); the uneven stops and mismatched lengths make it read
that way. The color is a registered `@property --hue`, so the gradient repaints each blob's own
small layer per frame; the rest is transform only. Where `@property` is unsupported a blob holds
its first tone. Lite mode, reduced motion and the off-screen pause treat the blobs like the haze.
Checked by eye in two screenshots 20s apart on a 1440px build (green wash, then blue and amber).

Later the same day, after seeing it on the dev server, Doug asked for the blobs to be 50% less
visible: the hero blobs went from strength 0.7 to 0.35 and the page-wide glows from 0.5 to 0.25
(the figures quoted below are the original ones). He also found the dev server "twitchy"; see the
measurement note at the end of the next section. After a look on desktop he then asked for them
slightly more visible, so the final values are 0.45 for the hero blobs and 0.35 for the page-wide
glows (set 2026-11-14). On 2026-11-17 Doug asked for the page-wide glows 10% more visible, so
`--ambient-strength` in `AmbientHues.astro` went from 0.35 to 0.385 (the hero blobs stay at 0.45).

Same day, Doug said the other pages felt like "plain charcoal and cream." Moved `<AmbientHues />`
from `index.astro` into `BaseLayout.astro` so Press, Eastern Blok and its Press get the glows, and
gave dark theme a grain (`--paper-grain` was `none` there; now the light tile retinted pale at 6%
alpha). Light's grain is unchanged at 7%. Not yet checked by eye on a real device; the dark grain
strength is a first guess to tune.

After Doug looked at it on the dev server (liked it) he said the darker panels had less texture
than the rest, in both themes. Cause: About, Highlights and In Frame are 78% opaque and the footer
is fully opaque, so the page grain (and the glows) reach them at 22% or not at all. Fix: each of
those four paints its own grain; the footer uses a new `--grain-on-dark` tile (pale, never
overridden by light) so it shows on the dark plate in light theme too. The glows still only show
through the bands at 22%; not changed.

Then Doug said light mode's panels felt like they had less texture and liked the texture. Light's
panels hadn't lost any (the band grain was added in both themes); the likely cause is that dark's
new pale grain made light's faint 7% look flat by comparison. Raised light's grain alpha from 7% to
12%, and lengthened the channel-knob static from 0.44s to 0.64s. Dev-server look only.

CSP note, 2026-11-14: PR #121 (the blobs) reached `master` without regenerating the script-src hash
for the hero's inline script, which the blobs change had edited (the line that mirrors `data-fx` to
`<html>`). Live, the browser therefore blocked that script: lite mode, the frame-rate watchdog and
the off-screen pause did not run on dougrosenberg.com, while all the CSS animation still did.
Found by comparing the live page's inline-script hashes with its `Content-Security-Policy` header;
fixed in the following branch by regenerating with `npm run verify-csp -- --write`. Run
`npm run build && npm run verify-csp` before merging any change to an inline script.

### Update, 2026-11-14: the same glows across the whole page background

Doug found the plain charcoal background a little boring and asked for the blobs over the entire
viewport at any scroll position. Added `AmbientHues.astro` (home page only): a fixed layer behind
the page with four larger, fainter blobs (strength 0.5, 36 to 50vw with a pixel floor for phones),
each on its own uneven path (67 to 89s) and color cycle (91 to 117s, offset). The hero keeps its
own left-side blobs over the photo (the photo is opaque, so the fixed layer is hidden behind it).
`@property --hue` and `@keyframes hue-cycle` moved to `global.css` so the two layers share one
color timeline.

To let the layer show, section backgrounds that were opaque `--bg` (Intro, Listen, Performance,
Lessons, Sheet Music, Dev, FAQ) are `transparent`; they were the body color anyway, so nothing
else changes. The raised bands (About, Career Highlights, Gallery) are 78% opaque so they keep
their band look and let a hint through. Contact's fade into the footer now starts from transparent
(an opaque start left a hard seam under FAQ, caught in a screenshot). The hero photo and the footer
stay opaque on purpose. Lite mode reaches the fixed layer through `data-fx="lite"` on `<html>`
(set by the hero script); reduced motion stills it; a hidden tab is paused by the browser.

Limits: home page only. The archive pages, Eastern Blok pages and 404 keep the plain background,
because the lite/watchdog script lives in the hero and would need to be shared first. The glows sit
behind text, so Lighthouse's contrast check can't see them; at strength 0.5 the brightest spot is
about 16% tone over the charcoal, which I judged by eye from screenshots at three scroll positions,
not by measured contrast. Mobile Lighthouse on the production build: performance 97, accessibility
100, best practices 100, SEO 100 (LCP 2.4s, TBT 0, CLS 0), the same as before the layer. Not looked
at on a real phone.

Twitchiness (Doug, dev server, same day): not reproduced, cause not confirmed. Headless Chromium
here has no GPU, so everything runs at about 15 to 20 fps and absolute numbers mean nothing; the
relative cost while scrolling the production build for 8s (frames drawn: more is better) was 181 with
no blobs, 164 with only the hero blobs, 138 with the page-wide layer but color cycling off, 136 with
everything on. So the page-wide layer is the costly part, and the animated color is not. Two
suspects remain, neither tested on real hardware: (1) every path uses `ease-in-out` per keyframe
segment, so each blob slows to a near stop and speeds up again at each of its four or five stops,
which reads as surging; (2) the dev server injects styles late and hot-reloads, which restarts
animations. Possible fix for (1), not done: animate x, y and scale as separate properties with
different periods and `alternate`, instead of multi-stop paths.

## Light theme draft (2026-11-15, branch `light-mode-draft-2026-11-15`, not merged)

Doug asked for a light version drafted on a branch, informed by current musician sites and 2027
design trends. The token values and rules are in `docs/style-guide.md` under "Themes"; this is
the why.

**What working musicians' sites do (sampled 2026-11-15 by pulling each homepage's CSS).** Most
current jazz-artist sites are light or mixed, not dark: Kamasi Washington (white and `#fafafa`
with `#272727` blocks), Joshua Redman (white), Jacob Collier (white with black bands), Immanuel
Wilkins (white with `#222` sections), Makaya McCraven and Nubya Garcia (black and white, photo
led). The closest to this site is saxophonist Melissa Aldana: a near-white `#fcfcff` page with a
warm amber accent (`#ed9c35`). The common pattern is a light page where photos and album art
carry the color, and dark used in blocks for pictures. A small sample, read from stylesheets
rather than screenshots, so treat it as a direction rather than a survey.

**What the 2027 trend pieces agree on** (agency blogs, so opinion, not data): warm off-whites
instead of pure white, with charcoal instead of black; editorial type (a serif display face
paired with a grotesque, big scale contrast), which this site already has with Fraunces and Work
Sans; visible human craft and analog texture over polished generic surfaces; motion only where it
explains something; accessibility as a baseline; and glassmorphism, decorative gradients and
motion on every surface fading as differentiators. Several predict "ambient" design that follows
the visitor's context, which the follow-the-system default does in its simplest form.

**How the draft applies it:**
- **Paper, not white.** `#f4efe6` is an LP-sleeve stock, close to the off-whites the trend pieces
  name. The ink is a warm charcoal, `#1f1b16`.
- **Accents deepened, not swapped.** Each nav tone keeps its hue and drops in lightness until it
  clears AA as text on all three light surfaces, so the six-color system still reads as itself.
  Brass becomes a dark ochre and seafoam a deep green.
- **Dark plates.** The footer and the Dev TV stay dark. This matches the "dark blocks for
  pictures" pattern on the artist sites; the footer reads as the sleeve's dark back cover.
- **The hero as a sleeve front (same day, Doug's ask: "re-compose the hero to match the light
  theme", keeping the same photo).** The first draft kept the hero as a dark plate. Doug wanted it
  to belong to the light page, so in light it is re-composed instead: the photo, cropped portrait
  around him, becomes a print with the About photo's offset brass frame, and the headline is set
  in ink beside it, like the front of a record sleeve. The overlay effects (haze, smoke, scrim) are
  off in light because they only work over the full-bleed dark frame, and the photo is no longer
  under the text, so nothing needs a scrim. The dark hero is untouched. Trade-off: light loses the
  cinematic full-screen opening for an editorial one. Known repetition: the About section directly
  below uses the same photo with the same frame; a different About photo would fix it (Doug's
  call, not changed here).
- **Motion back on paper (same day, Doug's ask: he missed the drifting color blobs and asked for
  smoke on the right).** The hue blobs and the smoke SVGs return in light, but behind the print
  and the type rather than over them, so the photo stays clean and the blobs glow out around its
  edges like light leaking past a print. The cool grey smoke read as a smudge on cream, so light
  re-inks it a warm sepia grey. At its thickest it darkened the paper behind the headline to
  luma 180, taking the small brass and green lines to about 3.5:1, so a feathered patch of paper
  sits behind the text block and the smoke curls around the type instead (measured afterwards:
  the darkest pixel behind those lines is the paper grain itself, at five viewport sizes). The
  weak-device and reduced-motion rules already cover both layers.
- **Craft over polish.** A static paper grain (one SVG noise tile, no animation) on the light page
  only. The page-wide color glows stay on: on paper they read as faint watercolor washes.
- **Channel knob (2026-11-15, Doug's ask: the sun/moon toggle was "very conventional", asked for
  five ways to use the TV theme).** A Claude artifact mocked five live options in a miniature of
  the nav and hero: channel knob, power button with a CRT collapse, rabbit ears with a vertical-hold
  roll, a color-bar test pattern, and a remote with channel up and down. Doug took the
  recommendation: the knob, with the remote's on-screen label. Reasons: it fits the slot the
  sun/moon icon used (the nav pill keeps its width), it reads as something you turn with two fixed
  stops, the static is short enough to repeat, and the label (CH 02 / DAY) answers which way is
  which and doubles as the screen-reader announcement. The others each give something up: the
  power button reads as off and takes a second, the ears are hard to read at 44px, the test
  pattern hides its state, the remote doubles the width. The mock used VT323 for the label; the
  site has no pixel font and adding one for a 1.8s label wasn't worth a font download, so the real
  label uses the system monospace stack. One real-site change from the mock: the static cuts in
  at full strength instead of fading in, with the theme swapped in the same frame, so the swap is
  never visible and the page's state is already right when the press returns.
- **Toggle in the site's voice.** "Lights up" / "Lights down", a stage-lights switch with a brass
  dot, in the footer and beside the back link on the archive pages. Added to the nav the same day
  at Doug's request: on desktop a sun (dark page) or moon (light page) icon button past a hairline
  at the end of the staff (the pill grew from 456px to 526px; at 861-1010px it still scales to
  0.74 and stays clear of the hero subject, checked in a 900px screenshot), and on phones a
  "Lights up" pill under the section list in the hamburger menu.

**Merged 2026-11-15 (PR #126, evening Central), then polished the same night** (`light-polish-2026-11-15`): the
default stays system-following; Lighthouse in light measured (mobile performance 94 to 96 against
96 in dark, desktop 100, accessibility, best practices and SEO 100 in both); About swapped to
`gallery/sepia.jpg` so the hero photo is no longer repeated one screen down; Quick answers and
the archive headers use their empty right halves; the 404 page already had the nav's switch, so
the open item saying otherwise was stale. Still open: a look on a real phone and laptop (only
emulators and Playwright's Chromium were used). Tracked in `docs/todolist.md`'s "Light-mode
refactor" item.

## Reference

- Existing live site: dougrosenberg.com (current Blazor build, code in `newMusicWebsiteJan26`) — the current visual mood (dark/cinematic/glowing type) is a real asset worth carrying forward in spirit, even in a fully custom rebuild.
- `ui-lab` repo — local archive of UI experiments; check there first for anything reusable. This project's nav and brand explorations are archived under `artifacts/dougrosenbergmusic/`, including ideas that didn't make the cut (see Brand direction above).
- **Pre-launch quality checklist:** before calling this site done, check it against the canonical checklist in the `career-development` repo — not duplicated here on purpose (it's a living doc that gets updated independently; a copy would drift stale). Local: `../career-development/docs/SITE_QUALITY_CHECKLIST.md`. Remote: https://github.com/shalant/career-development/blob/main/docs/SITE_QUALITY_CHECKLIST.md

## Micro-interactions, 2026-11-17 (branch `micro-interactions-2026-11-17`)

Doug asked for "a little extra motion to show this app is really cool", explicitly not jarring.
A survey found hover and tap feedback already on nearly everything; the gap was entrances. Only
Highlights, Performance and the quote ledger had a scroll reveal. Added `.scroll-rise` to About,
Recordings, Lessons (two columns, the staff trailing), FAQ, In Frame's heading and the Contact
form, so every home section now has exactly one. Also: a press squeezes the "+" on the four
accordions (FAQ, Show log, Video log, Press years) and the reel thumbnails; the Contact status
message eases in; links ease their underline color and thickness.

Same day, Doug: "I barely notice any change. I want this site to be WOW." The first pass was too
timid (1.25rem of travel on tall blocks that finished early). Second pass: the shared reveal now
travels 2.75rem and scales from 0.96; Recordings, Lessons subjects and FAQ rows reveal one by one
and cascade; the album covers tilt toward the pointer with a glare and a deeper shadow
(`Listen.astro`, a small script writing CSS variables, so it added one CSP hash). Seen in
screenshots (mid-scroll cascade, tilted cover); not felt on a real device.

The full suite then caught what that pass broke (run on a separate port; an earlier run had hit the
dev server by mistake). The scale-up shrank the Contact submit to 42.2px (44 x 0.96) and shifted
the Highlights list's measured rows, and the 2.75rem shift made the Contact form land 44px high
when scrolled into view, which in real use would put a focused field under the fixed header. Fix:
the shared reveal is translate and fade only; the Contact form has no reveal at all; only the
album covers keep a scale (`album-scroll-rise` in `Listen.astro`).

Changed from what I first proposed: links do not "draw" left to right. The press and ledger links
wrap across lines or rely on padded tap targets with negative margins, and a background-gradient
underline would sit in the wrong place on both. The existing underline eases instead. Reveals are
scroll-driven CSS with no script (no CSP hash), and browsers without scroll timelines show the
content. Seen on the dev server only; not on a real phone.

### Bigger motion round (branch `wow-motion-2026-11-17`)

Doug asked to try magnetic buttons, a hero parallax drift and line-by-line headings. Built all
three: `.cta` buttons lean toward a nearby pointer (script plus a global `translate` rule, no
layout change); the dark hero photo lags the page by 9vh with a 1.12 grow so no gap shows
(scroll timeline, no script); five section headings clip-and-rise. Headings rise as one block:
true line-by-line needs a script to split lines, which I did not add. First version of the heading
reveal used an `entry` range and was a snap (a 50px heading has ~35px of scroll to play in);
caught by reading computed opacity at three scroll positions, then moved to a `cover` range, and
the FAQ and Lessons rows (also short) got the same fix. Seen in screenshots, not felt on a device.

### Page change as a channel change (branch `page-channel-2026-11-19`)

Doug, on his phone with a weak connection: pressing a nav link was "an unglamorous twitch" (the old
page froze, flashed blank, the next one popped in), and asked whether the theme switch's static
and channel label could serve every nav link. Built it for links to another page: the press cuts
to static, the browser navigates under it, the new page opens with the static up and clears it
once loaded. The static doubles as the loading state, which is the real fix for the slow
connection. The hand-off is a sessionStorage timestamp plus a tiny blocking head script (new CSP
hash). Not done on purpose: the in-page section jumps (hamburger and staff notes) keep their
smooth scroll; static there is a possible next step but would replace the scroll with an instant
cut. Seen in tests and on the dev server, not yet on a real phone or a throttled connection.

### The three cheapest bad-cop points (branch `polish-three-2026-11-19`)

From the 2026-11-19 re-score: the Contact portrait repeated the first In Frame photo and About's pose; the Recordings rows had hollows under short blurbs; Lessons was left-weighted with a gap. Doug asked for all three and for the Contact portrait to come from his gallery. Chose `lakebluff.jpg` (1440px, smiling, outdoors) over the Jazz Gallery shot (only 396px wide, too soft at 2x) and the Andy's shot (dark and blurry). Recordings: text columns now stretch to the cover height with a "Listen on Amazon" cue at the bottom; first try hid the cue because a default `display: none` came later in the file than the desktop rule (seen in a screenshot, fixed by scoping the hide to under 760px). Lessons: bigger list, less bottom padding. Seen in screenshots only.

### Four more bad-cop points (branch `polish-four-2026-11-19`)

From the second 2026-11-19 re-score. Lessons and Sheet Music now sit close (the library is the lessons' own practice material), the phone Lessons rows are compact again (my desktop sizes had carried over by mistake), On the Road's national list fills the Chicago list's height, and the Eastern Blok story gets a pull quote. For the pull quote I used the All About Jazz review because it has a live link and is already in the ledger; the 2007 bio quotes are unverified (the page says so), so they stay in the paragraph text. Seen in screenshots only. Real-device check still open.

### Phone smoothness (branch `mobile-smooth-2026-11-19`)

Doug on his phone: "honestly it is twitchy on mobile. nothing is smooth." Emulation and the dev toolbar had hidden it, so I measured with the browser's own task timer (Chrome DevTools Protocol `Performance.getMetrics`, `TaskDuration`) on a Pixel 7 profile. Frame-time measurements were too noisy on this machine (the same page read 2% and 33% slow frames in three runs); main-thread busy time was steady.

Findings, at rest: the page kept the main thread about 17% busy mid-page (hero off-screen) and 20% to 30% at the top, doing nothing. The ambient glow's `hue-cycle` repaints four big gradients every frame, and looping the individual `translate`, `rotate` and `scale` properties (the glow, the hero smoke) also ran on the main thread; the same motion written as `transform` cost 0.1%. The headline shimmer was already held still on phones. While scrolling: about 45 scroll-linked (`view()`) animations were alive at once and cost about 7 points of main-thread time (15.8% against 9.1% with them off, 6.1% with every animation off). Rewriting them as `transform` barely helped (17.3% to 15.2%): the cost is the count, not the property.

Fixes: the ambient and hero blobs and the hero smoke now drift with `transform` (same paths and timings); the color cycle is kept only on a mouse-and-screen device (`hover: hover` and `pointer: fine`), and touch devices give each blob its own tone; the scroll-linked reveals, the press bracket, the About frame and the staff dividers run only on a mouse-and-screen device, and on touch the content just shows (divider labels are displayed). Result on the Pixel 7 profile: main thread busy 0.1% at rest (was 17% to 30%), 6.7% while scrolling (was about 23%, with a floor of about 6% for a page with no animation), and at 4x CPU throttle 0 to 1% slow frames over five runs (was 34% to 41%).

Trade-offs: phones lose the rise-in on scroll and the color-cycling glow; the drift, the smoke and the page-change static stay. The rise-in came back on 2026-11-20 as a separate phone scheme (below). A laptop still spends about 6% to 11% at rest on the color cycle; dropping it there too would save that. Not verified on a real phone: the numbers come from emulation with a throttled CPU, which is a proxy for a slow phone, not a measurement of it.

#### Phone motion scheme (2026-11-20)

Doug: "seems like the motion should have a completely separate mobile scheme than desktop." Phones now have their own, built on one rule: motion happens on a tap or once as content arrives, never continuously and never tied to scroll position. `TouchReveal.astro` (rendered by BaseLayout) holds every `.scroll-rise` and `.heading-reveal` block that starts below the fold a little low and clear, and an IntersectionObserver lets each one rise in once (0.55s, staggered by `--i`) when it first comes into view; then it drops its classes, so nothing stays alive while scrolling. Blocks already in view at load are never hidden. It does not run on a mouse-and-screen device, under reduced motion, or on a weak device. Press feedback on `.cta` and `.album` (`:active`) already existed. Tests: `phone-smooth.spec.ts` (a block rises once; no scroll-linked animations; nothing hidden under reduced motion). Not verified on a real phone.


#### Firefox on a Samsung S21, and the footer (2026-11-20)

Doug tried PR #136 in Firefox and Chrome on a Galaxy S21: still twitchy; `?fx=lite` helped but was not smooth; the hero was slow to load and scrolling slow. He also reported that light mode "does not go" there: the footer is a dark plate and the toggle sits in it, so pressing it changed nothing around him. He said the footer should have a light version: done (kraft `--footer-bg: #e5dbc9`, paper grain, the footer is no longer a `.theme-plate`; the Contact section now fades into it).

Measured in Firefox (desktop engine, 412px viewport, a scripted 3s scroll, mean time per frame; software paint makes it a stand-in for a weak phone): base about 58ms; with every CSS `filter` off about 25ms. The hero photo's own filter (sepia, saturate, brightness, contrast on a full-bleed scrolling image) was the single largest cost; the ambient glow's four drifting layers next (about 60ms to 28ms with them hidden in full mode); live `backdrop-filter` third (about 60 to 40). Fixes: the hero, About and Contact photo grades are baked into `hero-graded.webp`, `sepia-graded.jpg` and `lakebluff-graded.jpg` (`site/scripts/bake-photo-grades.mjs`, same maths as the CSS filters, mean difference about 1 of 255 against the live filter); touch holds the ambient glow and the hero smoke still (same rules as lite, but the page-change and theme static stay); touch drops the live `backdrop-filter` on the menu button, the menu and the secondary button for a more opaque tint. Result: mean frame time about 25ms in both full and lite (from about 58ms). Trade-off: phones lose the drifting glow and smoke; they keep the glow, the one-shot reveals, the page-change static. Not verified on the real S21; the hero's slow load was not separately measured (the hero image is 39 KB; the live filter on it was the likely cost).


#### Hero load (2026-11-20)

Doug, after PR #137: footer great, scrolling better, hero load still janky. Measured the first load on a Pixel 7 profile with the CPU slowed 4x and a 200 KB/s link. Findings: the hero's 64px record row loaded the four full album covers (190 KB, three times the hero photo) alongside the photo; the two main fonts were only requested after the stylesheet (about 0.75s in) and arrived about 2.4s in, then re-flowed the page; layout was the heaviest first-load work (about 1.4s of 2.2s of main-thread time, 10 layouts). Fixes: 160px WebP covers for the record row (18 KB in all, made by `scripts/bake-photo-grades.mjs`); the two main fonts are preloaded from `BaseLayout.astro` (now arriving about 1.3s to 1.6s in); the photo fades in if it has not loaded when the script runs (data-photo="wait", never hides anything without script); and `TouchReveal.astro` reads all positions before writing (the read-write loop forced a layout per element: layout count 42 to 10). The hero photo arrived at about 1.2s (was 1.5s). Not fixed: the first layout of the whole page is still heavy on a slowed CPU; `content-visibility: auto` on the lower sections cut it in one run and not in another (1.4s to 0.8s to 1.4s), and it risks jumpy in-page jumps, so it was left out. Numbers are an emulated phone, not the S21.

### Hero tune-in, bell caption and the pour (2026-12-02, branch `hero-tune-in-bell-2026-12-02`)

Doug picked direction 1 ("tune in") from the studies and asked for the bell to be easier to find, music "pouring" from the horn, an idle state 75% muted, and a slow start. Built: seven test-card strips that lift away on the first home view of the day (WebGL shader on desktop, CSS on phones), one bell ring, a play badge on the Better Than TV cover, and five ribbons from the bell into the staff lines driven by the real audio (desktop only). The audio fades in over 2.5 s and the ribbons ease up over 5 s; pause and stop fade it out over 1.2 s. The photo and headline stay at full opacity under the strips so LCP is unchanged. Full write-up, gating rules and open items: `docs/hero-tune-in-bell-2026-12-02.md`. The stage-beams experiment was dropped as too busy. Doug then called the hero "maximalist" and the caption and the idle ribbons were removed the same day (see the doc).

## 2026-12-02: light-theme tune-in and settle

Light gets the same tune-in as dark, as paper: seven soft-ink bars lift away, the print develops up through a sheet of paper, and a very faint wash of the bars settles in behind. Doug picked options 1 + 4 of five studies. Chosen over the riso, calibration-strip and ink-pour options because it is the closest sibling to dark and costs only opacity and transform. The ink pour was left out of light on purpose (light-on-dark effect, desktop only). See `docs/light-tune-in-2026-12-02.md`.

## 2026-12-04: polish from the bad-cop score

Feathered the light wash, brightened the bell at rest, added "Open one at random" to the empty sheet-music viewer,
and collapsed the two long name lists on phones. See `docs/ui-assessment-2026-10-24.md`.

## 2026-12-04: hero gradient button, magnetic lean removed

Doug was not keen on the two hero buttons and found the magnetic lean weird. The hero primary is now mottled: teal, blue and violet in dark; ink (navy, teal, a touch of brass) in light, picked over green, plum and brass after seeing a burnt-orange first try. The patches glide on hover or keyboard focus and glide back, an eased transition rather than a loop, and the arrow eases the same way. "Book lessons" stays plain. `MagneticButtons.astro` is gone, so no button leans.

Nav notes, same day: on hover a second tone washes in, the blob turns a little further than before (a shape change was tried and dropped as too much), and the label is italic Fraunces under the note with a rule in the note color. Hover only; the idle loop removed on 2026-10-17 stays removed.

## 2026-12-04: graded effects for slower machines

The smoke twitched on the live site on a heavily loaded 16-core desktop. The old check could not help: it looked only at the first seconds and skipped machines with 8+ cores. Frames are now sampled for as long as the page is visible (2.5s windows, 4s apart) and effects step down, never up: full, then "less" (smoke and button stay; scan lines off, haze glows and color cycling frozen in place), then "lite" (smoke still). Strong machines need three bad windows in a row instead of two, which replaces the 2026-11-14 rule that never judged them. It reacts after choppiness starts, so a busy computer still twitches for a while first, and the thresholds are untuned on real hardware. Rules in `site/src/lib/fx-grade.js`; preview with `?fx=less` or `?fx=lite`.

## 2026-12-22: the page glows sway with scrolling

Doug saw no motion on desktop while scrolling down the home page. The glows do drift on timed
loops, but those run 67 to 89s at low strength, and the layer is fixed, so scrolling changed
nothing behind the content. Added a scroll-linked sway: the four blobs sit in two groups that move
opposite ways by up to about 6vw and 14vh, a few times down the page. Two scroll animations, not
four or more, because the count of live ones is what cost main-thread time on 2026-11-19. Mouse and
screen only; lite mode (which the frame watchdog can choose on a busy desktop) and reduced motion
stay still. Browsers without scroll timelines keep only the timed drift.
