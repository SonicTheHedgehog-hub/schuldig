// Geräusche und Musik. Alles wird live erzeugt, ohne fremde Dateien.
let c, master, mus, fx, buf, on = false, an = false, timer = null, takt = 0;
export const vol = { music: .5, fx: .8 };
const g = (v, to) => { const x = c.createGain(); x.gain.value = v; x.connect(to); return x; };
function tone(f, t, d, type, v, to = fx) { if (!on) return; const o = c.createOscillator(), a = c.createGain(), n = c.currentTime + t; o.type = type; o.frequency.setValueAtTime(f[0], n); f.slice(1).forEach((x, i) => o.frequency.linearRampToValueAtTime(x, n + d * (i + 1) / (f.length - 1))); a.gain.setValueAtTime(0, n); a.gain.linearRampToValueAtTime(v, n + Math.min(.02, d * .2)); a.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(a).connect(to); o.start(n); o.stop(n + d + .05); }
function burst(t, d, freq, v, q = 1, to = fx) { if (!on) return; const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(), n = c.currentTime + t; s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; a.gain.setValueAtTime(v, n); a.gain.exponentialRampToValueAtTime(.0001, n + d); s.connect(f).connect(a).connect(to); s.start(n, Math.random() * 2); s.stop(n + d); }
export function start() {
  try { c = c || new (window.AudioContext || window.webkitAudioContext)(); c.resume(); } catch { return false; }
  if (!master) { master = g(.9, c.destination); mus = g(vol.music, master); fx = g(vol.fx, master); buf = c.createBuffer(1, c.sampleRate * 4, c.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  on = true; const m = an; an = false; musik(m); return true;
}
export function stop() { on = false; clearTimeout(timer); timer = null; if (c) c.suspend(); }
export const isOn = () => on;
export function level() { if (!master) return; mus.gain.setTargetAtTime(vol.music, c.currentTime, .1); fx.gain.setTargetAtTime(vol.fx, c.currentTime, .1); }
export const wirbel = d => { for (let t = 0; t < d; t += .055) burst(t, .07, 190 + Math.random() * 60, .1 + .28 * t / d, .9); };
export const stimme = i => { burst(0, .12, 230, .7, .8); tone([140, 78], 0, .16, 'triangle', .5); tone([330 * 2 ** (Math.min(i, 18) / 12)], .02, .22, 'triangle', .12); };
export const hammer = () => [0, .26, .62].forEach((t, i) => { burst(t, .09, 900, i === 2 ? 1 : .6, 1.4); burst(t, .2, 170, i === 2 ? 1.1 : .7, .8); tone([210, 95], t, .18, 'triangle', .55); });
export const gong = () => { tone([146, 144], .7, 3.5, 'triangle', .35); tone([221, 219], .7, 2.5, 'sine', .15); };
export const ziege = () => { const f = []; for (let i = 0; i < 22; i++) f.push(i % 2 ? 455 : 385); tone(f, 0, .85, 'sawtooth', .13); };
export const glocke = () => { tone([660, 658], 0, 1.6, 'sine', .22); tone([1320, 1318], 0, .9, 'sine', .08); };
export const treffer = () => [523, 659, 784].forEach((f, i) => tone([f], i * .09, .4, 'triangle', .2));
export const applaus = (d = 2.6) => { for (let t = 0; t < d; t += .035) burst(t + Math.random() * .04, .07, 900 + Math.random() * 1500, .16 * Math.min(1, t * 3 + .3) * Math.min(1, (d - t) * 1.2 + .1), .9); };
// Schleichende Gerichtsmusik: gezupfter Bass mit Fagott-Ton
const B = [[98, 147, 117, 147], [87, 131, 104, 131], [78, 117, 98, 117], [73, 110, 92, 110]], M = [[392, 0, 466, 440], [349, 0, 415, 392], [311, 349, 392, 0], [294, 370, 440, 0]];
export function musik(x) {
  if (x === an && (timer || !x)) return; an = x; clearTimeout(timer); timer = null; if (!x || !on) return;
  const go = () => { const k = takt++ % 8, b = B[k % 4], m = M[k % 4], L = 2.6; b.forEach((f, i) => tone([f, f * .995], i * L / 4, .5, 'triangle', .34, mus)); if (k > 3) m.forEach((f, i) => f && tone([f / 2, f / 2 * 1.003], i * L / 4 + L / 8, .42, 'square', .05, mus)); if (k % 2) burst(L * .75, .05, 2600, .06, 2, mus); timer = setTimeout(go, L * 1000); };
  go();
}
