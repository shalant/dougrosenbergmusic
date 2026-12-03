import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TUNE_SECONDS, TUNE_FADE_MS, TUNE_FRAG } from './lib/tune-shader.js';

// Structure tests for the first-visit tune-in (2026-12-02). They read the source
// (CRLF normalized) the way hero-beams.test.js did, because the behavior lives
// in .astro files that node cannot import.
const src = (p) => readFileSync(new URL(p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const layout = src('./layouts/BaseLayout.astro');
const tune = src('./components/HeroTuneIn.astro');
const hero = src('./components/HeroGraded.astro');
const bell = src('./components/BellPlayer.astro');
const pw = readFileSync(new URL('../playwright.config.ts', import.meta.url), 'utf8');

test('the gate script runs only on the home page, before paint, and honors every opt-out', () => {
  const m = /\{home && <script is:inline>(.*?)<\/script>\}/s.exec(layout);
  assert.ok(m, 'an inline gate script wrapped in {home && ...}');
  const js = m[1];
  for (const needle of [
    'channel-arriving',
    "'tune'",
    "'off'",
    'prefers-reduced-motion',
    'saveData',
    "'tuned'",
    'tune-in',
  ]) {
    assert.ok(
      js.includes(needle) || js.includes(needle.replace(/'/g, '"')),
      `gate checks ${needle}`,
    );
  }
  assert.ok(
    js.indexOf('setItem') > js.indexOf('getItem'),
    'the session flag is set only after every opt-out has passed',
  );
  // Astro turns a backslash escape in an inline script into a control character (a word-boundary escape became a backspace and silently broke ?tune, 2026-12-02).
  assert.ok(
    !js.includes(String.fromCharCode(92)),
    'no backslash escapes in the inline gate script',
  );
  assert.ok(js.includes("location.search.indexOf('tune')"), '?tune replays it');
  assert.ok(
    js.includes('toDateString()') && js.includes('localStorage'),
    'once a day: the day is kept in localStorage, not sessionStorage',
  );
  assert.ok(!js.includes('sessionStorage'));
});

test('seven strips in the test-card colors, animated with opacity and transform only', () => {
  assert.equal((tune.match(/<i style="--i:\d"><\/i>/g) ?? []).length, 7);
  const kf = /@keyframes tune-strip \{([\s\S]*?)\n  \}\n/.exec(tune);
  assert.ok(kf, 'tune-strip keyframes');
  const props = new Set([...kf[1].matchAll(/^\s+([a-z-]+):/gm)].map((x) => x[1]));
  assert.deepEqual([...props].sort(), ['opacity', 'transform']);
  assert.ok(
    !/mix-blend-mode|filter:\s*blur|backdrop-filter/.test(tune),
    'no blend modes or blur in the tune-in',
  );
});

test('if the script never runs the strips still lift away by themselves', () => {
  assert.match(tune, /var\(--tune-wait, 3\.4s\)/);
  assert.match(tune, /html\.tune-go \{\s*--tune-wait: 0\.2s;/);
});

test('light gets a paper tune-in on the CSS path; reduced motion shows none', () => {
  // The gate no longer skips light (it did on 2026-12-02; light got its own on 2026-12-02).
  const gate = /\{home && <script is:inline>(.*?)<\/script>\}/s.exec(layout)[1];
  assert.ok(!gate.includes('dataset.theme'), 'the gate does not skip light');
  // Never the shader in light.
  assert.match(tune, /:root\[data-theme='light'\] \.hero__tune \{\s*display: none !important/);
  assert.match(tune, /html\.dataset\.theme !== 'light' &&\s*matchMedia/);
  // Seven paper inks.
  for (const c of ['#e4ddd0', '#9db9df', '#d6b676', '#7fbea3', '#b7a2dc', '#d98b92', '#3b4255'])
    assert.ok(tune.includes(c), c);
  assert.match(tune, /@keyframes tune-develop/);
  assert.match(tune, /html\.tune-done:root\[data-theme='light'\] \.hero__print::before/);
  assert.match(
    tune,
    /prefers-reduced-motion: reduce\) \{\s*\.hero__strips,\s*\.hero__tune \{\s*display: none !important/,
  );
});

test('the desktop path is gated, bails on a slow device, and announces itself', () => {
  assert.match(tune, /hover: hover\) and \(pointer: fine\)/);
  assert.match(tune, /innerWidth >= 900/);
  assert.match(tune, /slow > 12/);
  assert.match(tune, /hero:tuned/);
  assert.ok(TUNE_SECONDS > 3 && TUNE_SECONDS < 6);
  assert.ok(TUNE_FADE_MS >= 500);
  assert.match(TUNE_FRAG, /coverUV/);
  assert.match(TUNE_FRAG, /vec2\(0\.5, 0\.14\)/, 'the same crop as the hero photo');
});

test('the tune-in sits above the photo and below the headline, and the real image stays', () => {
  const i = hero.indexOf('<HeroTuneIn />');
  assert.ok(i > hero.indexOf('hero__scrim"'));
  assert.ok(i < hero.indexOf('<div class="hero__content wrap">'));
  assert.match(hero, /<img class="hero__photo"/);
});

test('the e2e suite switches the tune-in off for older specs', () => {
  assert.match(pw, /name: 'tune', value: 'off'/);
});

test('the cover badge exists only when the player does, and hands off to the bell', () => {
  assert.match(hero, /player\.length > 0/);
  assert.match(hero, /bellp:play/);
  assert.match(hero, /bellp:state/);
  // 32px, not 44px: a 44px box left no 24px circle of the cover link uncovered (Lighthouse touch-target, 2026-12-02).
  assert.match(hero, /\.hero__badge \{[^}]*width: 32px;[^}]*height: 32px;/s);
});

test('the bell: one ring on hero:tuned, no caption, audio fades in and out', () => {
  assert.match(bell, /'hero:tuned'/);
  // Doug found the hero too much (2026-12-02): the "Press the horn to hear it" caption is gone.
  assert.ok(!/bellp-cap|data-cap|startCap|Press the horn/.test(bell), 'the caption stays removed');
  assert.match(bell, /FADE_IN_SECONDS/);
  assert.match(bell, /if \(!playing\) fadeIn\(/);
  assert.match(bell, /fadeOutThen\(/);
  assert.ok(!/stopFade/.test(bell));
});

test('idle shows no ribbons and the pour loop stops until play is pressed', () => {
  assert.match(bell, /!playing && pour!\.level <= 0\.001/);
  assert.match(bell, /cancelAnimationFrame\(pourRaf\)/);
});

test('the pour never runs on touch, in lite mode, under reduced motion, or in the light theme', () => {
  assert.match(bell, /const pour = canHover \? createPour\(\) : null/);
  const ok = /function pourOk\(\) \{\s*return (.*?);\s*\}/s.exec(bell);
  assert.ok(ok);
  for (const n of [
    'canHover',
    '!calm()',
    'inView',
    '!document.hidden',
    "'light'",
    'data-off',
    'tune-in',
  ])
    assert.ok(ok[1].includes(n), n);
});

test('light: the wash settles in after the bars, faint, static, behind the type', () => {
  const m = /:global\(:root\[data-theme='light'\]\) \.hero__wash \{([\s\S]*?)\n {2}\}/.exec(hero);
  assert.ok(m, 'a light .hero__wash rule');
  assert.ok((m[1].match(/rgba\(/g) ?? []).length >= 6, 'six tints and a clear seventh');
  assert.match(m[1], /z-index: -2/);
  assert.ok(!/animation|mix-blend-mode|filter|backdrop/.test(m[1]), 'only an opacity transition');
  assert.match(m[1], /transition: opacity/);
  assert.ok(!/data-theme='light'\]\) \.hero__wash,/.test(hero), 'light no longer hides the wash');
});

test('the tuned-channel wash stays after the tune-in: static, seven colors, no seam lines', () => {
  const css = /\.hero__wash \{([\s\S]*?)\n  \}/.exec(hero);
  assert.ok(css, 'a .hero__wash rule');
  assert.match(hero, /<div class="hero__wash" aria-hidden="true"><\/div>/);
  assert.ok((css[1].match(/rgba\(/g) ?? []).length >= 6, 'the bar tints');
  assert.ok(
    !/repeating-linear-gradient/.test(css[1]),
    'no seam lines between the bars (removed 2026-12-02)',
  );
  assert.ok(
    !/animation|mix-blend-mode|filter|backdrop/.test(css[1]),
    'static: nothing to cost on a phone',
  );
});
