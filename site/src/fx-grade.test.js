import { test } from 'node:test';
import assert from 'node:assert/strict';
import { judge, step } from './lib/fx-grade.js';

const frames = (n, ms) => Array.from({ length: n }, () => ms);
const run = (verdicts, cores) => verdicts.reduce((s, v) => step(s, v, cores), { level: 0, run: 0 }).level;

test('smooth, 30fps and nearly empty windows are all fine', () => {
  assert.equal(judge(frames(150, 16.7)), 'ok');
  assert.equal(judge(frames(75, 33.4)), 'ok');
  assert.equal(judge(frames(5, 400)), 'ok');
});

test('some long frames are choppy; mostly long frames are very choppy', () => {
  assert.equal(judge([...frames(70, 16), ...frames(30, 45)]), 'choppy');
  assert.equal(judge(frames(25, 100)), 'very');
});

test('a modest machine needs two bad windows in a row, a strong one three', () => {
  assert.equal(run(['choppy'], 4), 0);
  assert.equal(run(['choppy', 'choppy'], 4), 1);
  assert.equal(run(['choppy', 'choppy'], 16), 0);
  assert.equal(run(['choppy', 'choppy', 'choppy'], 16), 1);
  assert.equal(run(['choppy', 'ok', 'choppy'], 4), 0);
});

test('merely choppy never freezes the smoke; very choppy does, after "less"', () => {
  assert.equal(run(Array(20).fill('choppy'), 4), 1);
  assert.equal(run(Array(4).fill('very'), 4), 2);
});

test('it never steps back up', () => {
  assert.equal(run(['very', 'very', ...Array(20).fill('ok')], 4), 1);
});
