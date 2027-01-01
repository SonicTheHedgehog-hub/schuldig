// Alle Regeln von „Schuldig!“. Ohne Netzwerk und Oberfläche, läuft auf dem Server und im Test.
import { FRAGEN, THEMEN, fid } from './fragen.js';
import { STRAFEN, NACHFRAGEN } from './texte.js';

export const MIN = 3, MAX = 20;
const fail = m => { throw new Error('!' + m); };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nid = () => Math.random().toString(36).slice(2, 8);
const text = (x, n) => String(x ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export const get = (S, id) => S.P.find(p => p.id === id);
const need = (S, id) => get(S, id) || fail('Diese Person gibt es nicht mehr.');

export const CFG = () => ({ stufe: 2, aus: [], mode: 'karten', ziel: 0, zeit: 0, opt: { raten: 1, strafe: 1, drei: 0, selbst: 0, offen: 0, haelfte: 0, nur: 0 } });
// Ziel 0 = automatisch: je mehr Leute, desto weniger Karten, damit es nicht ewig dauert
export const zielVon = (c, n) => c.ziel || (c.mode === 'mehrheit' ? 10 : n <= 7 ? 6 : n <= 10 ? 5 : 4);
export const newGame = (code, host, used = []) => ({ code, host, v: 0, ph: 'lobby', P: [], cfg: CFG(), used: (Array.isArray(used) ? used : []).filter(x => typeof x === 'string' && x.length < 10).slice(-600), eig: [], claims: [], rd: 0, ri: null, q: null, wahl: null, st: {}, res: null, g: {}, tm: null, hist: [], neben: [], sieger: [] });

/* ---------- Leute ---------- */
export function join(S, m, tok, extra = {}) {
  const n = text(m.name, 16); if (!n) fail('Bitte gib einen Namen ein.');
  if (S.P.length >= MAX) fail(`Mehr als ${MAX} Personen passen nicht in den Saal.`);
  if (S.ph === 'credits') fail('Der Abspann läuft gerade. Komm gleich zur nächsten Runde dazu.');
  if (S.P.some(p => p.n.toLowerCase() === n.toLowerCase())) fail('Den Namen gibt es schon. Nimm einen anderen.');
  const p = { id: nid(), n, tok, ph: 0, k: 0, ...extra }; S.P.push(p); return p;
}
export function claim(S, name, tok) {
  if (S.claims.some(c => c.tok === tok)) return; const p = S.P.find(q => q.n === name && !q.bot) || fail('Diese Person gibt es nicht.');
  if (S.claims.length > 20) S.claims.shift(); S.claims.push({ id: nid(), tok, pid: p.id });
}
const BOTS = ['Bot Berta', 'Bot Bruno', 'Bot Carla', 'Bot Dieter', 'Bot Elke', 'Bot Fritz', 'Bot Gisela', 'Bot Horst', 'Bot Inge', 'Bot Jürgen', 'Bot Karin', 'Bot Lothar', 'Bot Moni', 'Bot Norbert', 'Bot Olga', 'Bot Paul', 'Bot Rita', 'Bot Sepp', 'Bot Tina', 'Bot Uwe'];

/* ---------- Fragen ziehen ---------- */
// Stufe 4 „Nur lustig“ und 5 „Schon mal passiert?“ stehen für sich: keine Mischung mit den anderen, keine Themenauswahl
const passt = (S, f) => S.cfg.stufe > 3 ? f.s === S.cfg.stufe : f.s <= S.cfg.stufe && f.s >= S.cfg.stufe - 1 && !S.cfg.aus.includes(f.k);
export const vorrat = c => FRAGEN.filter(f => passt({ cfg: c }, f)).length;
function zieh(S, n = 1, ohne = []) {
  const out = [];
  while (out.length < n) {
    const weg = new Set([...S.used, ...ohne, ...out.map(f => f.id)]), eig = S.eig.filter(e => e.ok && !weg.has(e.id));
    if (eig.length && (S.cfg.opt.nur || Math.random() < .45)) { out.push({ id: eig[0].id, t: eig[0].t, d: '', s: 0 }); continue; }
    let pool = FRAGEN.filter(f => passt(S, f) && !weg.has(f.id));
    if (!pool.length) { const alt = new Set(FRAGEN.filter(f => passt(S, f)).map(f => f.id)); const jetzt = new Set([...S.hist.slice(-20).map(h => h.id), ...ohne, ...out.map(f => f.id)]); S.used = S.used.filter(x => !alt.has(x)); pool = FRAGEN.filter(f => passt(S, f) && !jetzt.has(f.id)); if (!pool.length) pool = FRAGEN.filter(f => passt(S, f)); }
    const hoch = pool.filter(f => f.s === S.cfg.stufe); out.push({ ...rnd(hoch.length && Math.random() < .7 ? hoch : pool) });
  }
  return out;
}

/* ---------- Ablauf ---------- */
function runde(S, now) {
  S.rd++; S.st = {}; S.res = null; S.g = {}; S.wahl = null; S.q = null; S.tm = null;
  const wer = S.P.some(p => !p.bot) ? S.P.filter(p => !p.bot) : S.P, i = S.P.findIndex(p => p.id === S.ri);
  S.ri = (S.P.slice(i + 1).find(p => wer.includes(p)) || wer[0]).id;
  if (S.cfg.opt.drei) { S.ph = 'wahl'; S.wahl = zieh(S, 3); } else frage(S, zieh(S)[0], now);
}
function frage(S, q, now) { S.q = q; S.wahl = null; S.st = {}; S.used.push(q.id); S.ph = 'vote'; S.tm = S.cfg.zeit ? now + S.cfg.zeit * 1000 : null; }
// Kurz halten: höchstens gut fünf Sekunden, egal wie viele abstimmen
export const VOR = 900, gap = n => Math.max(170, Math.min(650, 3200 / n));
export const dauer = n => VOR + n * gap(n) + 1000; // Trommelwirbel, Stimmen einzeln, Pause vor dem Gong
// Bei „schon mal“ dürfen die Verurteilten gestehen, abstreiten oder schweigen. Auch bei eigenen Fragen
const BEICHTE = /\bschon (ein)?mal\b|\bjemals\b/i;
function gestehen(S, p, w) { const r = S.res; if (S.ph !== 'auf' || !r.ge || !r.win.includes(p.id)) fail('Du bist gerade nicht dran.'); if (!['ja', 'nein', 'still'].includes(w)) fail('Unbekannte Anfrage.'); r.ge[p.id] = w; S.hist.at(-1).ge = { ...r.ge }; }
// Auf das iPad getippt: Auszählung überspringen
export function sofort(S, now) { if (S.ph === 'auf' && S.res.ende > now) S.res.ende = now; }
function stimme(S, p, t) {
  if (S.ph !== 'vote') fail('Die Abstimmung ist schon vorbei.'); need(S, t);
  if (t === p.id && !S.cfg.opt.selbst) fail('Für dich selbst darfst du nicht stimmen.');
  S.st[p.id] = t;
}
function auszaehlen(S, now) {
  const cnt = {}, V = Object.entries(S.st); if (!V.length) fail('Es hat noch niemand abgestimmt.');
  V.forEach(([, t]) => cnt[t] = (cnt[t] || 0) + 1);
  const top = Math.max(...Object.values(cnt)), best = Object.keys(cnt).filter(k => cnt[k] === top), zuWenig = !!S.cfg.opt.haelfte && top * 2 < V.length;
  // Reihenfolge fürs Aufdecken: gemischt, die letzte Stimme geht an jemanden, der vorne liegt
  const o = mix(V.map(([, t]) => t)), l = o.lastIndexOf(rnd(best)); o.push(...o.splice(l, 1));
  S.ph = 'auf'; S.tm = null; S.res = { cnt, ord: o, n: V.length, top, at: now, ende: now + dauer(V.length), ge: BEICHTE.test(S.q.t) ? {} : null, best, win: [], stich: false, frei: zuWenig, strafe: '', nach: rnd(NACHFRAGEN) };
  if (!zuWenig) { if (best.length > 1 && S.cfg.mode === 'karten') S.res.stich = true; else urteil(S, best); }
  if (S.cfg.opt.raten && !S.cfg.opt.offen) for (const id in cnt) S.g[id] = { left: cnt[id], hit: [], miss: [] };
  S.hist.push({ id: S.q.id, t: S.q.t, d: S.q.d, cnt, n: V.length, top, win: S.res.win, st: { ...S.st }, hits: [], ri: S.ri, stich: S.res.stich });
}
function urteil(S, ids) {
  const r = S.res, c = S.cfg; r.win = ids; r.stich = false; const h = S.hist.at(-1); if (h && h.id === S.q.id && h.stich) h.win = ids;
  if (c.opt.strafe && !r.ge) { let p = STRAFEN.filter(x => !S.neben.includes(x)); if (!p.length) { S.neben = []; p = STRAFEN; } r.strafe = rnd(p); S.neben.push(r.strafe); }
  if (c.mode === 'karten') ids.forEach(i => { const p = get(S, i); if (p) p.k++; });
  if (c.mode === 'mehrheit') for (const i in S.st) if (ids.includes(S.st[i])) { const p = get(S, i); if (p) p.k++; }
  if (c.mode !== 'spass') { const m = Math.max(...S.P.map(p => p.k)); S.sieger = m >= zielVon(c, S.P.length) ? S.P.filter(p => p.k === m).map(p => p.id) : []; }
}
function raten(S, p, t) {
  const g = S.g[p.id]; if (S.ph !== 'auf' || !g || g.left < 1) fail('Du kannst gerade nicht raten.');
  need(S, t); if (t === p.id && !S.cfg.opt.selbst) fail('Du selbst warst es nicht.'); if (g.hit.includes(t) || g.miss.includes(t)) fail('Diese Person hattest du schon.');
  g.left--; const ja = S.st[t] === p.id; g[ja ? 'hit' : 'miss'].push(t); if (ja) S.hist.at(-1).hits.push([p.id, t]);
  if (g.hit.length === S.res.cnt[p.id] || g.hit.length + g.miss.length >= S.P.length - (S.cfg.opt.selbst ? 0 : 1)) g.left = 0;
}
const alleDa = S => S.P.every(p => S.st[p.id]);
// Computerspieler handeln sofort. Danach wird geprüft, ob alle fertig sind.
export function lauf(S, now) {
  if (S.ph === 'wahl' && get(S, S.ri)?.bot) frage(S, rnd(S.wahl), now);
  if (S.ph === 'vote') { S.P.filter(p => p.bot && !S.st[p.id]).forEach(p => { const a = S.P.filter(q => q !== p), h = [...S.q.t].reduce((x, c) => x + c.charCodeAt(0), 0); S.st[p.id] = (Math.random() < .4 ? a[h % a.length] : rnd(a)).id; }); if (S.P.length && alleDa(S)) auszaehlen(S, now); }
  if (S.ph === 'auf') { if (S.res.stich && get(S, S.ri)?.bot) urteil(S, [rnd(S.res.best)]); if (S.res.ge) S.P.filter(p => p.bot && S.res.win.includes(p.id) && !S.res.ge[p.id]).forEach(p => gestehen(S, p, rnd(['ja', 'ja', 'nein', 'still']))); S.P.filter(p => p.bot && S.g[p.id]).forEach(p => { while (S.g[p.id].left > 0) raten(S, p, rnd(S.P.filter(q => q !== p && !S.g[p.id].hit.includes(q.id) && !S.g[p.id].miss.includes(q.id))).id); }); }
}
export function start(S, now) {
  if (S.P.length < MIN) fail(`Ihr braucht mindestens ${MIN} Personen.`); if (!vorrat(S.cfg)) fail('Mit diesen Themen bleibt keine Frage übrig. Schalte ein Thema wieder ein.');
  S.P.forEach(p => p.k = 0); S.rd = 0; S.hist = []; S.sieger = []; S.ri = rnd(S.P).id; S.neben = S.neben.slice(-20); runde(S, now);
}
function handeln(S, p, m, now) {
  if (m.do === 'vote') return stimme(S, p, m.t);
  if (m.do === 'raten') return raten(S, p, m.t);
  if (m.do === 'gest') return gestehen(S, p, m.w);
  if (m.do === 'genug') { if (S.g[p.id]) S.g[p.id].left = 0; return; }
  if (m.do === 'wahl') { if (S.ph !== 'wahl' || S.ri !== p.id) fail('Du bist gerade nicht dran.'); return frage(S, S.wahl.find(f => f.id === m.id) || fail('Diese Frage gibt es nicht.'), now); }
  if (m.do === 'stich') { if (S.ph !== 'auf' || !S.res.stich || S.ri !== p.id) fail('Du bist gerade nicht dran.'); if (!S.res.best.includes(m.t)) fail('Nur wer vorne liegt, kann verurteilt werden.'); return urteil(S, [m.t]); }
  fail('Unbekannte Anfrage.');
}
export function playerAct(S, p, m, now) {
  if (m.do === 'uebernehmen') { S.host = p.tok; S.hostNeu = (S.hostNeu || 0) + 1; return; } // Falls das Gerät der Leitung weg ist
  if (m.rd != null && m.rd !== S.rd) fail('Diese Runde ist schon vorbei.');
  if (m.do === 'weg') { if (S.ph !== 'vote') fail('Das geht nur vor dem Urteil.'); if (m.q !== S.q.id) return; return frage(S, zieh(S)[0], now); }
  if (m.do === 'eigen') {
    let t = text(m.t, 120); if (t.length < 8) fail('Die Frage ist zu kurz.'); if (!/^we[rm]\b/i.test(t)) fail('Die Frage muss mit „Wer“ oder „Wem“ beginnen.'); t = 'W' + t.slice(1); if (!/\?$/.test(t)) t = t.replace(/[.!…]*$/, '') + '?';
    if ((p.en || 0) >= 10) fail('Zehn eigene Fragen sind genug für einen Abend.'); if (S.eig.some(e => e.t === t)) fail('Diese Frage gibt es schon.'); p.en = (p.en || 0) + 1; S.eig = mix([...S.eig, { id: 'e' + fid(t), t, ok: 0 }]); return;
  }
  handeln(S, p, m, now);
}
function weg(S, id) {
  if (S.ph === 'auf') fail('Bitte erst nach diesem Urteil.');
  if (S.ph === 'vote' || S.ph === 'wahl') { if (S.P.length <= MIN) fail(`Weniger als ${MIN} Personen gehen nicht.`); delete S.st[id]; for (const k in S.st) if (S.st[k] === id) delete S.st[k]; }
  const i = S.P.findIndex(p => p.id === id); if (i < 0) return; S.P.splice(i, 1); S.claims = S.claims.filter(c => c.pid !== id); S.sieger = S.sieger.filter(x => x !== id);
  if (S.ri === id) S.ri = S.P.length ? S.P[i % S.P.length].id : null;
}
export function hostAct(S, m, now) {
  if (m.rd != null && m.rd !== S.rd) fail('Diese Runde ist schon vorbei.');
  switch (m.do) {
    case 'start': if (S.ph !== 'lobby') return; return start(S, now);
    case 'next': if (S.ph !== 'auf') fail('Erst muss abgestimmt werden.'); if (S.res.stich) fail('Erst muss der Gleichstand entschieden werden.'); if (S.sieger.length) { S.ph = 'credits'; return; } return runde(S, now);
    case 'force': if (S.ph === 'wahl') return frage(S, rnd(S.wahl), now); if (S.ph !== 'vote') return; return auszaehlen(S, now);
    case 'zeit': if (S.ph === 'vote' && S.tm && now >= S.tm - 800) { if (Object.keys(S.st).length) auszaehlen(S, now); else S.tm = now + S.cfg.zeit * 1000; } return;
    case 'sofort': return sofort(S, now);
    case 'weg': if (S.ph === 'wahl') { S.wahl = zieh(S, 3, S.wahl.map(f => f.id)); return; } if (S.ph !== 'vote') fail('Das geht nur vor dem Urteil.'); return frage(S, zieh(S)[0], now);
    case 'ende': if (S.ph === 'lobby') return; if (S.ph === 'auf' && S.res.stich) fail('Erst muss der Gleichstand entschieden werden.'); if (!S.hist.length) { S.ph = 'lobby'; return; } S.ph = 'credits'; S.tm = null; return;
    case 'neu': S.ph = 'lobby'; S.rd = 0; S.q = S.res = S.wahl = S.tm = null; S.st = {}; S.g = {}; S.P.forEach(p => p.k = 0); S.sieger = []; S.hist = []; return;
    case 'kick': return weg(S, m.id);
    case 'ohne': join(S, m, 'ohne-' + nid() + nid(), { ohne: 1 }); return;
    case 'bot': { const n = BOTS.find(b => !S.P.some(p => p.n === b)); join(S, { name: n }, 'bot-' + nid() + nid(), { bot: 1 }); return; }
    case 'for': { const p = need(S, m.id); if (!p.ohne) fail('Diese Person spielt am eigenen Handy.'); return handeln(S, p, { ...m, do: m.was, id: m.fid }, now); }
    case 'stich': { if (S.ph !== 'auf' || !S.res.stich) return; if (!S.res.best.includes(m.t)) fail('Nur wer vorne liegt, kann verurteilt werden.'); return urteil(S, [m.t]); }
    case 'eig': { const e = S.eig.find(x => x.id === m.id); if (!e) return; if (m.ok) e.ok = 1; else S.eig = S.eig.filter(x => x !== e); return; }
    case 'claim': { const c = S.claims.find(x => x.id === m.id); if (!c) return; S.claims = S.claims.filter(x => x !== c); if (m.ok) { const p = need(S, c.pid); if (p.tok === S.host) fail('Das ist die Leitung selbst.'); p.tok = c.tok; delete p.ohne; } return; }
    case 'leiter': { const p = need(S, m.id); if (p.bot || p.ohne) fail('Diese Person hat kein Handy im Spiel.'); S.host = p.tok; return; }
    case 'cfg': {
      const c = S.cfg, x = m.cfg || {}; if (x.stufe) c.stufe = Math.max(1, Math.min(5, +x.stufe | 0)); if (Array.isArray(x.aus)) c.aus = x.aus.filter(k => THEMEN[k]);
      if (['karten', 'mehrheit', 'spass'].includes(x.mode)) { if (x.mode !== c.mode && S.ph !== 'lobby') fail('Die Wertung lässt sich nur vor dem Start ändern.'); c.mode = x.mode; }
      if (x.ziel != null) c.ziel = Math.max(0, Math.min(20, +x.ziel | 0)); if (x.zeit != null) c.zeit = Math.max(0, Math.min(180, +x.zeit | 0)); if (x.opt) for (const k in c.opt) if (k in x.opt) c.opt[k] = x.opt[k] ? 1 : 0; return;
    }
  }
  fail('Unbekannte Anfrage.');
}

/* ---------- Titel für den Abspann ---------- */
export function abspann(S) {
  const Z = {}, H = S.hist; S.P.forEach(p => Z[p.id] = { st: 0, urt: 0, treffer: 0, erw: 0, akte: [], mehr: 0, ab: 0, zwei: 0, ja: 0, nein: 0, still: 0 });
  H.forEach(h => {
    for (const id in h.cnt) if (Z[id]) { Z[id].st += h.cnt[id]; if (!h.win.includes(id) && h.cnt[id] > 1) Z[id].zwei++; Z[id].akte.push({ d: h.d || h.t, t: h.t, a: h.cnt[id], n: h.n, w: h.win.includes(id) }); }
    h.win.forEach(id => Z[id] && Z[id].urt++); h.hits.forEach(([a, b]) => { if (Z[a]) Z[a].treffer++; if (Z[b]) Z[b].erw++; });
    for (const id in h.ge || {}) if (Z[id]) Z[id][h.ge[id]]++;
    for (const id in h.st) if (Z[id]) { Z[id].ab++; if (h.win.includes(h.st[id])) Z[id].mehr++; }
  });
  const T = [], voll = new Set(), frei = (id, n = 2) => T.filter(t => t.id === id).length < n;
  const best = (f, min, t, d, low) => { const L = S.P.filter(p => frei(p.id) && f(Z[p.id]) != null).map(p => [f(Z[p.id]), p.id]); if (!L.length) return; const w = (low ? Math.min : Math.max)(...L.map(x => x[0])); if (!low && w < min) return; const W = L.filter(x => x[0] === w); if (W.length > 2) return; W.forEach(([v, id]) => { voll.add(id); T.push({ id, t, d: d(v) }); }); };
  best(z => z.urt, 1, 'Hauptangeklagter des Abends', v => `${v} ${v === 1 ? 'Urteil' : 'Urteile'}`);
  H.filter(h => h.n >= 4 && h.top === h.n && h.win.length === 1).slice(0, 3).forEach(h => Z[h.win[0]] && frei(h.win[0]) && T.push({ id: h.win[0], t: 'Einstimmig verurteilt', d: h.d || h.t }));
  best(z => z.ja, 2, 'Hat alles gestanden', v => `${v}-mal „Stimmt!“`);
  best(z => z.still, 2, 'Schweigt wie ein Grab', v => `${v}-mal kein Kommentar`);
  best(z => z.nein, 2, 'Streitet alles ab', v => `${v}-mal „Stimmt nicht!“`);
  best(z => z.treffer, 2, 'Spürnase', v => `${v} Stimmen richtig zugeordnet`);
  best(z => z.erw, 2, 'Schlechtestes Pokerface', v => `${v}-mal beim Abstimmen ertappt`);
  best(z => z.urt ? null : z.zwei, 2, 'Ewig verdächtig', () => 'oft knapp davongekommen');
  best(z => z.st, 1, 'Unschuldslamm', v => v === 0 ? 'keine einzige Stimme' : `nur ${v} ${v === 1 ? 'Stimme' : 'Stimmen'}`, true);
  // Ohne Zahlen, damit niemand daraus geheime Stimmen ausrechnen kann
  if (H.length >= 6) { best(z => z.ab ? z.mehr / z.ab : null, .01, 'Volkes Stimme', () => 'am häufigsten auf der Seite der Mehrheit'); best(z => z.ab ? z.mehr / z.ab : null, 0, 'Querkopf', () => 'stimmt grundsätzlich anders', true); }
  const pers = {}; for (const id in Z) { const z = Z[id]; z.akte.sort((a, b) => b.w - a.w || b.a / b.n - a.a / a.n); pers[id] = { st: z.st, urt: z.urt, treffer: z.treffer, erw: z.erw, akte: z.akte.slice(0, 3) }; }
  const eind = H.filter(h => h.win.length === 1).sort((a, b) => b.top / b.n - a.top / a.n)[0];
  return { titel: T, pers, rd: H.length, eind: eind && Z[eind.win[0]] ? { t: eind.t, id: eind.win[0], a: eind.top, n: eind.n } : null };
}

/* ---------- Wer darf was sehen ---------- */
export function view(S, who, p, now = Date.now()) {
  const o = S.cfg.opt, r = S.res, V = { v: S.v, who, now, code: S.code, ph: S.ph, rd: S.rd, cfg: S.cfg, ri: S.ri, sieger: S.sieger, ziel: zielVon(S.cfg, S.P.length),
    P: S.P.map(q => ({ id: q.id, n: q.n, ph: q.ph, bot: q.bot, ohne: q.ohne, k: q.k, da: S.ph === 'vote' ? !!S.st[q.id] : undefined, rl: S.ph === 'auf' ? S.g[q.id]?.left || 0 : undefined })),
    host: S.P.find(q => q.tok === S.host)?.id || null, tm: S.tm };
  if (S.ph === 'vote' || S.ph === 'auf') V.q = { id: S.q.id, t: S.q.t, d: S.ph === 'auf' ? S.q.d : undefined, eig: !S.q.s };
  if (S.ph === 'auf') { V.res = { ...r, ende: r.ende || r.at + dauer(r.n) }; V.hits = S.hist.at(-1).hits; if (o.offen) V.offen = S.st; }
  if (S.ph === 'credits') V.ab = abspann(S);
  if (p) { V.me = { id: p.id, ph: p.ph, vote: S.ph === 'vote' ? S.st[p.id] || null : undefined, g: S.ph === 'auf' ? S.g[p.id] || null : undefined, en: p.en || 0 }; if (S.ph === 'wahl' && S.ri === p.id) V.wahl = S.wahl; }
  if (who === 'host') {
    V.eig = S.eig.filter(e => !e.ok); V.eigOk = S.eig.filter(e => e.ok && !S.used.includes(e.id)).length; V.claims = S.claims.map(c => ({ id: c.id, pid: c.pid })); V.used = S.used; V.vorrat = vorrat(S.cfg);
    V.fuer = {}; S.P.filter(q => q.ohne).forEach(q => V.fuer[q.id] = { vote: S.ph === 'vote' ? !!S.st[q.id] : undefined, g: S.ph === 'auf' ? S.g[q.id] || null : undefined }); if (S.ph === 'wahl' && get(S, S.ri)?.ohne) V.wahl = S.wahl;
  }
  return V;
}
export const gast = (S, tok) => ({ v: S.v, who: 'gast', ph: S.ph, code: S.code, pending: S.claims.some(c => c.tok === tok), names: S.P.filter(q => !q.bot && q.tok !== S.host).map(q => q.n) });
