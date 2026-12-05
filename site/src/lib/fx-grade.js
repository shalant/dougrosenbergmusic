// Graded effects (2026-12-04). The live site's smoke twitched on a busy 16-core
// desktop that the old check never judged: it looked only at the first seconds,
// and skipped machines with 8+ cores. Now frames are sampled for as long as the
// page is visible, and the effects step down, never up:
//   0 full  -  everything
//   1 less  -  smoke and button stay; scan lines, color cycling, haze drift stop
//   2 lite  -  the smoke holds still
// A strong machine needs one more bad window in a row than a modest one, since
// a slow stretch there is more likely a blip (a false freeze, 2026-11-14).

export const WINDOW_MS = 2500;
export const REST_MS = 4000;
export const NAMES = [null, 'less', 'lite'];

// Judge one window of frame gaps, in ms.
export function judge(gaps) {
  if (gaps.length < 10) return 'ok';
  const share = (ms) => gaps.filter((g) => g > ms).length / gaps.length;
  if (share(50) > 0.4) return 'very';
  // 40ms, so a steady 30fps (battery saver) is not counted against anyone.
  if (share(40) > 0.2) return 'choppy';
  return 'ok';
}

// The next state after a verdict. Reaching "less" takes choppy windows in a
// row; going on to "lite" takes very choppy ones, counted afresh.
export function step({ level, run }, verdict, cores) {
  const need = cores >= 8 ? 3 : 2;
  const counts = level === 0 ? verdict !== 'ok' : verdict === 'very';
  const next = counts ? run + 1 : 0;
  if (level < 2 && next >= need) return { level: level + 1, run: 0 };
  return { level, run: next };
}
