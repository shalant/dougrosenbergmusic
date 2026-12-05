import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The 2026-12-04 fixes for what the bad-cop score charged for.
const src = (p) => readFileSync(new URL(p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('long phone lists collapse only on phones, only once the script runs', () => {
  const c = src('./components/ShowAll.astro');
  assert.match(c, /@media \(max-width: 700px\) \{\s*ul\[data-collapsed\] > li:nth-child\(n \+ 9\)/);
  assert.match(c, /aria-expanded="false" hidden/);
  assert.match(c, /min-height: 44px/);
  assert.match(src('./components/CareerHighlights.astro'), /<ShowAll list="school-list"/);
  assert.match(src('./components/Performance.astro'), /<ShowAll list="artist-list"/);
});

test('the bell shows at rest', () => {
  assert.match(src('./components/BellPlayer.astro'), /--floor: 0\.34;/);
});

test('the empty sheet-music viewer offers a way in, without loading anything by itself', () => {
  const c = src('./components/SheetMusicLibrary.astro');
  assert.match(c, /data-sheet-random>Open one at random/);
  assert.match(c, /querySelector\('\[data-sheet-random\]'\)\?\.addEventListener\('click'/);
});

test('the light wash is feathered and fades from the top', () => {
  const c = src('./components/HeroGraded.astro');
  assert.match(c, /rgba\(157, 185, 223, 0\.16\) 19% 24%/);
  assert.match(c, /mask-image: linear-gradient\(transparent, #000 28%/);
});
