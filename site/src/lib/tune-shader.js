// The desktop "tune-in" (2026-12-02), from the ui-lab study
// hero-tune-in-bell-pour.html: seven test-card bars resolve column by column
// into the hero photo, with a few tear lines and scanlines. It plays once per
// session, on top of the real photo (which stays in the page, so the image
// still loads and paints as normal), then fades away to reveal the live hero.
// The smoke from the study is not here: the hero's own CSS smoke and haze
// stay underneath and carry on.
//
// coverUV replicates the hero photo's CSS (object-fit: cover, object-position
// center 14%, scale(1.08) translateX(-5%)) so the picture does not jump when
// the canvas goes. The scrim is repeated so the two frames match.

export const TUNE_SECONDS = 4.3;
export const TUNE_FADE_MS = 800;

export const TUNE_FRAG = `
precision highp float;
uniform vec2 u_res; uniform sampler2D u_tex; uniform vec2 u_img; uniform float u_t0;
vec2 coverUV(vec2 st){
  st = (st - 0.5) / 1.08 + 0.5 + vec2(0.046, 0.0);
  float ca = u_res.x / u_res.y, ia = u_img.x / u_img.y;
  vec2 s = ca > ia ? vec2(1.0, ia / ca) : vec2(ca / ia, 1.0);
  vec2 o = (1.0 - s) * vec2(0.5, 0.14);
  return o + st * s;
}
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 barCol(float i){
  if (i < 1.0) return vec3(0.91, 0.93, 0.96);
  if (i < 2.0) return vec3(0.50, 0.69, 1.0);
  if (i < 3.0) return vec3(0.83, 0.67, 0.33);
  if (i < 4.0) return vec3(0.32, 0.82, 0.65);
  if (i < 5.0) return vec3(0.69, 0.55, 1.0);
  if (i < 6.0) return vec3(0.88, 0.37, 0.42);
  return vec3(0.10, 0.13, 0.20);
}
void main(){
  vec2 st = vec2(gl_FragCoord.x / u_res.x, 1.0 - gl_FragCoord.y / u_res.y);
  float tt = u_t0;
  float bar = floor(st.x * 7.0);
  float thr = 0.9 + bar * 0.28 + (hash(vec2(bar, 3.0)) - 0.5) * 0.3;
  float r = smoothstep(0.0, 0.55, tt - thr - st.y * 0.5);
  float row = floor(st.y * u_res.y / 3.0);
  float tear = hash(vec2(row, floor(tt * 14.0))) - 0.5;
  vec2 sst = st + vec2(tear * 0.05 * sin(r * 3.14159), 0.0);
  vec3 ph = texture2D(u_tex, clamp(coverUV(sst), 0.0, 1.0)).rgb;
  vec3 bars = barCol(bar) * (0.78 + 0.22 * hash(gl_FragCoord.xy + floor(tt * 30.0)));
  bars *= 0.92 + 0.08 * sin(gl_FragCoord.y * 2.1);
  bars *= smoothstep(0.0, 0.25, tt);
  vec3 c = mix(bars, ph, r);
  float a = st.y < 0.55 ? mix(0.1, 0.25, st.y / 0.55) : mix(0.25, 0.85, (st.y - 0.55) / 0.45);
  float d = length((st - vec2(0.68, 0.52)) / vec2(0.62, 0.58));
  float ra = 0.6 * (1.0 - smoothstep(0.0, 0.72, d));
  vec3 scrim = vec3(10.0, 14.0, 23.0) / 255.0;
  c = mix(c, scrim, a * r);
  c = mix(c, scrim, ra * r);
  c *= 0.97 + 0.03 * sin(gl_FragCoord.y * 2.1);
  gl_FragColor = vec4(c, 1.0);
}`;
