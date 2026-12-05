import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// Hero gradient button (2026-12-04): mottled, still at rest, eased glide on hover.
const css = readFileSync(new URL('./styles/global.css', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const block = css.slice(css.indexOf('/* Hero gradient button'), css.indexOf('/* Heading reveal'));
const lum = (hex) => {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('every patch color keeps the label at 4.5:1, dark and light', () => {
  const sets = [...block.matchAll(/--cta-base: (#\w{6});\n {2}--cta-a: (#\w{6});\n {2}--cta-b: (#\w{6});\n {2}--cta-c: (#\w{6});/g)];
  assert.equal(sets.length, 2);
  for (const [label, set] of [['#0a0e17', sets[0]], ['#fffaf0', sets[1]]]) {
    for (const c of set.slice(1)) assert.ok(ratio(label, c) >= 4.5, `${c}: ${ratio(label, c).toFixed(2)}:1`);
  }
});

test('the glide is an eased transition of transform, not a loop', () => {
  assert.match(block, /transition: transform 1\.4s cubic-bezier/);
  assert.ok(!/animation|@keyframes/.test(block.replace(/\/\*[\s\S]*?\*\//g, '')));
  assert.match(block, /\.hero__ctas \.cta__arrow \{\n {2}transition: translate 0\.6s cubic-bezier/);
});

test('the magnetic effect stays removed', () => {
  assert.ok(!existsSync(new URL('./components/MagneticButtons.astro', import.meta.url)));
  assert.ok(!/--mx|--my\b/.test(css));
});
