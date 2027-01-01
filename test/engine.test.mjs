import { newGame, join, hostAct, playerAct, lauf, view, gast, MIN } from '../engine.js';
import assert from 'node:assert';
const R = a => a[Math.floor(Math.random() * a.length)]; let runden = {}, spiele = 0, beicht = 0;
for (let k = 0; k < 1500; k++) {
  const n = 3 + k % 13, S = newGame('ABC', 'HOSTTOK', []); let now = 1e6;
  join(S, { name: 'Chef' }, 'HOSTTOK'); for (let i = 1; i < n; i++) i % 5 === 4 ? hostAct(S, { do: 'ohne', name: 'O' + i }, now) : i % 5 === 3 ? hostAct(S, { do: 'bot' }, now) : join(S, { name: 'P' + i }, 'TOK' + i);
  const mode = ['karten', 'mehrheit', 'spass'][k % 3], opt = Object.fromEntries(['raten', 'strafe', 'drei', 'selbst', 'offen', 'haelfte', 'nur'].map(x => [x, k < 300 ? (x === 'raten' ? 1 : 0) : Math.random() < .5]));
  hostAct(S, { do: 'cfg', cfg: { stufe: 1 + (k >> 1) % 5, mode, opt, zeit: k % 2 ? 30 : 0, aus: k % 4 ? [] : ['p', 'l'] } }, now);
  playerAct(S, S.P[0], { do: 'eigen', t: 'wer testet hier eigentlich' }, now); hostAct(S, { do: 'eig', id: S.eig[0].id, ok: 1 }, now);
  hostAct(S, { do: 'start' }, now); lauf(S, now); const seen = new Set(); let steps = 0, urt = 0, richtig = 0;
  const pruef = () => { // Geheimnisse
    const ges = JSON.stringify([view(S, 'board', null, now), ...S.P.map(p => view(S, 'player', p, now)), view(S, 'host', S.P[0], now), gast(S, 'x')]);
    assert(!/TOK|bot-|ohne-/.test(ges), 'Schlüssel sichtbar');
    for (const [w, p] of [['board'], ['host', S.P[0]], ...S.P.slice(1).map(p => ['player', p])]) { const v = view(S, w, p, now); assert(v.st === undefined && v.hist === undefined); if (S.ph === 'vote') { const { me, ...rest } = v; assert(!rest.res && !rest.offen); if (rest.fuer) Object.values(rest.fuer).forEach(f => assert(typeof f.vote === 'boolean')); assert(rest.q.d === undefined); } if (S.ph === 'auf' && !S.cfg.opt.offen) assert(!v.offen); if (S.ph === 'wahl' && w !== 'host' && p?.id !== S.ri) assert(!v.wahl); if (p && v.me.g) assert(v.me.g === S.g[p.id]); }
  };
  while (S.ph !== 'credits' && steps++ < 4000) {
    pruef(); now += 5000; const hand = p => p.ohne ? m => hostAct(S, { do: 'for', id: p.id, was: m.do, ...m, do: 'for', was: m.do, fid: m.id2 }, now) : m => playerAct(S, p, { ...m, id: m.id2 }, now);
    if (S.ph === 'wahl') { const p = S.P.find(p => p.id === S.ri); hand(p)({ do: 'wahl', id2: R(S.wahl).id }); }
    else if (S.ph === 'vote') { if (Math.random() < .03) { const a = S.q.id; playerAct(S, S.P[0], { do: 'weg', q: a }, now); }
      const p = R(S.P.filter(p => !S.st[p.id])); const ziel = R(S.P.filter(q => q !== p)); hand(p)({ do: 'vote', t: ziel.id }); if (S.cfg.zeit && Math.random() < .02) hostAct(S, { do: 'force' }, now); }
    else if (S.ph === 'auf') {
      if (S.res.stich) hand(S.P.find(p => p.id === S.ri))({ do: 'stich', t: R(S.res.best) });
      assert.equal(Object.values(S.res.cnt).reduce((a, b) => a + b, 0), S.res.n); assert.equal(S.res.ord.length, S.res.n); assert(S.res.best.includes(S.res.ord.at(-1)));
      if (S.res.ge) S.res.win.forEach(id => { const p = S.P.find(p => p.id === id); if (!p.bot && Math.random() < .8) hand(p)({ do: 'gest', w: R(['ja', 'nein', 'still']) }); if (!p.bot) beicht++; });
      for (const p of S.P) while (S.g[p.id]?.left > 0) hand(p)({ do: 'raten', t: R(S.P.filter(q => (q !== p || S.cfg.opt.selbst) && !S.g[p.id].hit.includes(q.id) && !S.g[p.id].miss.includes(q.id))).id });
      S.hist.at(-1).hits.forEach(([a, b]) => assert.equal(S.st[b], a)); assert(!seen.has(S.q.id) || S.rd > 25, 'Wiederholung'); seen.add(S.q.id); pruef();
      urt += S.res.win.length; richtig += Object.entries(S.st).filter(([, t]) => S.res.win.includes(t)).length;
      if (mode === 'karten') assert.equal(S.P.reduce((a, p) => a + p.k, 0), urt); if (mode === 'mehrheit') assert.equal(S.P.reduce((a, p) => a + p.k, 0), richtig);
      if ((mode === 'spass' || opt.haelfte) && S.rd > 15 + (mode === 'spass' ? 0 : 60)) hostAct(S, { do: 'ende' }, now); else hostAct(S, { do: 'next' }, now);
    }
    lauf(S, now); if (steps % 50 === 0) Object.assign(S, JSON.parse(JSON.stringify(S)));
  }
  assert.equal(S.ph, 'credits', 'endet nicht ' + JSON.stringify(S.cfg)); const v = view(S, 'board'); v.ab.titel.forEach(t => assert(S.P.some(p => p.id === t.id)));
  spiele++; if (mode === 'karten' && k < 300) (runden[n] ||= []).push(S.rd);
}
console.log(beicht, 'Geständnisse möglich,', spiele, 'Partien fertig. Runden im Schnitt bei rein zufälligen Stimmen:', Object.fromEntries(Object.entries(runden).map(([n, a]) => [n, Math.round(a.reduce((x, y) => x + y) / a.length)])));
