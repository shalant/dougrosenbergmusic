// "Music pours out of the bell" (2026-12-02), from the ui-lab study
// hero-tune-in-bell-pour.html. Five light ribbons leave the rim of the horn,
// run down the photo, and become the five staff lines along the bottom,
// carrying beads of light. The pure parts (band maths, the ribbon path, the
// slow start-up curve) live here so they are unit-tested; createPour() holds the
// canvas drawing. BellPlayer.astro owns the loop and the audio.
//
// Decisions worth keeping:
//  - Idle shows nothing (2026-12-02). It was 25% of full strength for a few
//    hours (Doug: "75% muted"), then Doug found the whole hero too much and the
//    idle ribbons went entirely; they appear when play is pressed.
//  - Pressing play does not snap to full: the ribbons ease up over RAMP_SECONDS
//    (speed and opacity together), and BellPlayer fades the audio in over
//    FADE_IN_SECONDS (Doug, 2026-12-02).
//  - Desktop only, and only when motion is allowed. BellPlayer never starts it
//    on touch, in lite mode or under reduced motion.

export const BANDS = [
  [40, 160],
  [160, 500],
  [500, 1500],
  [1500, 4000],
  [4000, 10000],
];
export const LINES = BANDS.length;
export const IDLE_LEVEL = 0;
export const RAMP_SECONDS = 5;
export const FADE_IN_SECONDS = 2.5;
export const FADE_OUT_SECONDS = 1.2;

export const smoothstep = (x) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};

// FFT bin ranges for each band, at least one bin wide.
export function bandBins(sampleRate, fftSize, bands = BANDS) {
  const hz = sampleRate / fftSize;
  return bands.map(([lo, hi]) => {
    const a = Math.max(1, Math.floor(lo / hz));
    return [a, Math.max(a + 1, Math.ceil(hi / hz))];
  });
}

// Mean level (0..1) of each band from a byte frequency array.
export function bandLevels(freq, bins, out = new Float32Array(bins.length)) {
  for (let k = 0; k < bins.length; k++) {
    const [a, b] = bins[k];
    let s = 0;
    for (let i = a; i < b; i++) s += freq[i] || 0;
    out[k] = s / (b - a) / 255;
  }
  return out;
}

// The ribbons' overall strength. `since` is seconds since play was pressed
// (null when not playing). Idle is IDLE_LEVEL; after pressing play it eases to 1
// over RAMP_SECONDS; after pausing it eases back down (`current` is the level
// last frame, `dt` the frame time).
export function nextLevel(current, since, dt) {
  if (since != null) return IDLE_LEVEL + (1 - IDLE_LEVEL) * smoothstep(since / RAMP_SECONDS);
  return Math.max(IDLE_LEVEL, current - dt * 0.6);
}

// One ribbon: a cubic curve from the rim of the bell to the start of its staff
// line, then the staff line to the right edge. `mouth` is {x, y, rx, ry, rot}
// in hero pixels. Points carry the distance along the path (d) and whether they
// are on the straight staff part (st) with its position across the hero (u).
export function ribbonPoints(i, mouth, W, H, { steps = 70, base = 0.905, gap = 0.036 } = {}) {
  const stBase = (n, x) => H * base + (n - 2) * H * gap - (x - W / 2) * 0.02;
  const ang = Math.PI * (0.2 + 0.15 * i);
  const ex = Math.cos(ang) * mouth.rx;
  const ey = Math.sin(ang) * mouth.ry;
  const p0 = {
    x: mouth.x + ex * Math.cos(mouth.rot) - ey * Math.sin(mouth.rot),
    y: mouth.y + ex * Math.sin(mouth.rot) + ey * Math.cos(mouth.rot),
  };
  const qx = Math.max(W * 0.04, mouth.x - W * 0.11);
  const Q = { x: qx + i * W * 0.004, y: stBase(i, qx) };
  const c1 = { x: p0.x - W * 0.045 + (i - 2) * W * 0.006, y: p0.y + H * 0.2 };
  const c2 = { x: Q.x - W * 0.09, y: Q.y - H * 0.03 * (2 - i) };
  const pts = [];
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const u = 1 - t;
    pts.push({
      x: u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * Q.x,
      y: u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * Q.y,
      st: false,
      u: 0,
      d: 0,
    });
  }
  for (let s = 1; s <= steps; s++) {
    const x = Q.x + (W * 1.02 - Q.x) * (s / steps);
    pts.push({ x, y: stBase(i, x), st: true, u: x / W, d: 0 });
  }
  let len = 0;
  for (let s = 1; s < pts.length; s++) {
    len += Math.hypot(pts[s].x - pts[s - 1].x, pts[s].y - pts[s - 1].y);
    pts[s].d = len;
  }
  return { pts, len };
}

// Vertical wobble on the staff part only; the curve down from the bell is still.
export const waveAt = (pt, k, t, level, H) =>
  pt.st
    ? level *
      H *
      0.026 *
      Math.pow(Math.sin(Math.PI * Math.min(1, pt.u)), 0.8) *
      Math.sin(pt.u * (7 + 2 * k) * Math.PI - t * (2.4 + 0.7 * k))
    : 0;

const BAR = [
  [233, 237, 245],
  [127, 176, 255],
  [232, 191, 114],
  [82, 209, 166],
  [176, 140, 255],
  [224, 95, 106],
];
export const tone = (x) => {
  const m = ((x % 6) + 6) % 6;
  const i = Math.floor(m);
  const f = m - i;
  const a = BAR[i];
  const b = BAR[(i + 1) % 6];
  return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * f);
};
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

export function createPour() {
  let W = 0;
  let H = 0;
  let paths = [];
  let beads = Array.from({ length: LINES }, () => []);
  const peak = new Float32Array(LINES).fill(0.2);
  const sm = new Float32Array(LINES);
  let level = IDLE_LEVEL;
  let since = null;

  const posAt = (path, d, k, t) => {
    const p = path.pts;
    let lo = 0;
    let hi = p.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (p[m].d < d) lo = m;
      else hi = m;
    }
    const f = (d - p[lo].d) / Math.max(1e-6, p[hi].d - p[lo].d);
    return {
      x: p[lo].x + (p[hi].x - p[lo].x) * f,
      y: p[lo].y + (p[hi].y - p[lo].y) * f + waveAt(p[hi], k, t, level * sm[k], H),
    };
  };

  return {
    get level() {
      return level;
    },
    // Rebuild the paths (call when the hero resizes or the bell moves).
    layout(w, h, mouth, keepBeads = false) {
      W = w;
      H = h;
      paths = Array.from({ length: LINES }, (_, i) => ribbonPath(i, mouth, w, h));
      if (!keepBeads) beads = Array.from({ length: LINES }, () => []);
    },
    // `raw`: band levels 0..1, or null when there is no analyser (the ribbons
    // then breathe on a gentle fixed pattern).
    frame(ctx, { t, dt, playing, playedFor, raw, fade }) {
      ctx.clearRect(0, 0, W, H);
      if (!paths.length || fade <= 0) return;
      since = playing ? playedFor : null;
      level = nextLevel(level, since, dt);
      if (level <= 0.001 && !playing) return; // nothing to draw (canvas already cleared)
      for (let k = 0; k < LINES; k++) {
        const r = playing ? (raw ? raw[k] : 0.35 + 0.25 * Math.sin(t * (1.1 + 0.4 * k) + k)) : 0;
        peak[k] = Math.max(r, peak[k] * 0.9985);
        const n = playing ? Math.min(1, r / Math.max(peak[k], 0.14)) : 0;
        sm[k] += (n - sm[k]) * (n > sm[k] ? 0.5 : 0.1);
      }
      const amp = fade * level;
      // Speed accelerates with the same slow ramp as the opacity.
      const ramp = (level - IDLE_LEVEL) / (1 - IDLE_LEVEL);
      paths.forEach((P, i) => {
        const k = LINES - 1 - i;
        const ek = playing ? sm[k] : 0.14;
        const col = tone(i * 1.1 + t * 0.05);
        for (const [w, a] of [
          [7, 0.05],
          [1.3, 0.34],
        ]) {
          ctx.beginPath();
          P.pts.forEach((pt, j) => {
            const y = pt.y + waveAt(pt, k, t, level * sm[k], H);
            if (j) ctx.lineTo(pt.x, y);
            else ctx.moveTo(pt.x, y);
          });
          ctx.strokeStyle = rgba(col, (a + ek * (w > 3 ? 0.14 : 0.35)) * amp);
          ctx.lineWidth = w;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
        const rate = (0.5 + 3.2 * ek) * amp;
        if (Math.random() < rate * dt && beads[i].length < 40) beads[i].push(0);
        const speed = (50 + 330 * ek * (0.35 + 0.65 * ramp)) * (W / 1200) * (0.6 + 0.4 * ramp);
        beads[i] = beads[i].map((d) => d + speed * dt).filter((d) => d < P.len);
        for (const d of beads[i]) {
          const pt = posAt(P, d, k, t);
          const a = Math.min(1, d / 60, (P.len - d) / 120) * amp;
          const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 9);
          g.addColorStop(0, rgba(col, 0.5 * a));
          g.addColorStop(1, rgba(col, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 9, 0, 6.283);
          ctx.fill();
          ctx.fillStyle = `rgba(240,244,250,${0.9 * a})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.1, 0, 6.283);
          ctx.fill();
        }
      });
    },
  };
}

// Kept separate so the tests can call it without a canvas.
export const ribbonPath = ribbonPoints;
