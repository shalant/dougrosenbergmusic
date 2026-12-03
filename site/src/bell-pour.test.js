import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BANDS,
  LINES,
  IDLE_LEVEL,
  RAMP_SECONDS,
  FADE_IN_SECONDS,
  FADE_OUT_SECONDS,
  bandBins,
  bandLevels,
  nextLevel,
  ribbonPoints,
  waveAt,
  smoothstep,
  tone,
} from './lib/bell-pour.js';

test('five bands, one per staff line, low to high', () => {
  assert.equal(LINES, 5);
  for (let i = 1; i < BANDS.length; i++) assert.ok(BANDS[i][0] >= BANDS[i - 1][0]);
});

test('Doug asked for the idle pour to be 75% muted, and for a slow start (2026-12-02)', () => {
  assert.equal(IDLE_LEVEL, 0.25);
  assert.ok(RAMP_SECONDS >= 3, 'the ribbons take a few seconds to reach full strength');
  assert.ok(FADE_IN_SECONDS >= 1.5, 'the audio fades in rather than starting at full volume');
  assert.ok(
    FADE_OUT_SECONDS >= 0.8 && FADE_OUT_SECONDS < FADE_IN_SECONDS,
    'pause and stop fade out, quicker than the fade in',
  );
});

test('bandBins: every band is at least one bin wide and starts above bin 0', () => {
  for (const [sr, fft] of [
    [44100, 2048],
    [48000, 2048],
    [48000, 1024],
  ]) {
    const bins = bandBins(sr, fft);
    assert.equal(bins.length, 5);
    for (const [a, b] of bins) assert.ok(a >= 1 && b > a);
  }
});

test('bandLevels: the mean of each band, scaled 0..1', () => {
  const freq = new Uint8Array(64).fill(0);
  freq.fill(255, 2, 6);
  const out = bandLevels(freq, [
    [2, 6],
    [6, 10],
  ]);
  assert.equal(out[0], 1);
  assert.equal(out[1], 0);
});

test('nextLevel: idle holds the floor, play eases to full, pause eases back and stops at the floor', () => {
  assert.equal(nextLevel(IDLE_LEVEL, null, 0.016), IDLE_LEVEL);
  assert.ok(
    Math.abs(nextLevel(0.5, 0, 0.016) - IDLE_LEVEL) < 1e-9,
    'a fresh press starts from idle, not from full',
  );
  const mid = nextLevel(0, RAMP_SECONDS / 2, 0.016);
  assert.ok(mid > IDLE_LEVEL && mid < 1);
  assert.equal(nextLevel(0, RAMP_SECONDS, 0.016), 1);
  assert.equal(nextLevel(0, RAMP_SECONDS * 5, 0.016), 1);
  assert.ok(nextLevel(1, null, 0.5) < 1 && nextLevel(1, null, 0.5) > IDLE_LEVEL);
  assert.equal(nextLevel(IDLE_LEVEL + 0.01, null, 5), IDLE_LEVEL);
});

test('smoothstep clamps and is monotone', () => {
  assert.equal(smoothstep(-1), 0);
  assert.equal(smoothstep(2), 1);
  assert.ok(smoothstep(0.3) < smoothstep(0.6));
});

test('ribbonPoints: starts at the rim of the bell, ends on the right edge, distance only grows', () => {
  const W = 1536;
  const H = 735;
  const mouth = { x: 460, y: 246, rx: 66, ry: 28, rot: -0.21 };
  for (let i = 0; i < 5; i++) {
    const { pts, len } = ribbonPoints(i, mouth, W, H);
    assert.ok(
      Math.hypot(pts[0].x - mouth.x, pts[0].y - mouth.y) <= Math.max(mouth.rx, mouth.ry) + 1,
      `ribbon ${i} leaves from the rim`,
    );
    assert.ok(pts[pts.length - 1].x >= W);
    assert.ok(len > W * 0.8);
    for (let s = 1; s < pts.length; s++) assert.ok(pts[s].d >= pts[s - 1].d);
    assert.equal(pts[0].st, false);
    assert.equal(pts[pts.length - 1].st, true);
  }
});

test('ribbonPoints: the five staff lines stack in order and stay inside the hero', () => {
  const W = 1536;
  const H = 735;
  const mouth = { x: 460, y: 246, rx: 66, ry: 28, rot: -0.21 };
  const ys = [0, 1, 2, 3, 4].map((i) => ribbonPoints(i, mouth, W, H).pts.at(-1).y);
  for (let i = 1; i < 5; i++) assert.ok(ys[i] > ys[i - 1]);
  assert.ok(ys[0] > H * 0.7 && ys[4] < H);
});

test('waveAt: still on the curve down from the bell, moves only on the staff', () => {
  assert.equal(waveAt({ st: false, u: 0.5 }, 0, 1, 1, 700), 0);
  assert.notEqual(waveAt({ st: true, u: 0.4 }, 0, 1, 1, 700), 0);
  assert.equal(waveAt({ st: true, u: 0.4 }, 0, 1, 0, 700), 0);
});

test('tone wraps around the six test-card colors', () => {
  assert.deepEqual(tone(0), tone(6));
  assert.equal(tone(1.5).length, 3);
});
