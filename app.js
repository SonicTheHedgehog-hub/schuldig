import { API, KEY } from './config.js';
import { THEMEN } from './fragen.js';
import { SPRUCH } from './texte.js';
import { MIN, gap, VOR, CFG } from './engine.js';
import * as T from './ton.js';
import { saal, ziege, siegel } from './zeichnung.js';
import { SAAL, URTEIL, ABSPANN, ZIEGE } from './bilder.js';

const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('sd-' + k)); localStorage.setItem('sd-' + k, JSON.stringify(v)); } catch { return null; } };
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
const base = location.origin + location.pathname.replace(/index\.html$/, '');
const mz = (n, a, b) => `${n} ${n === 1 ? a : b}`;

let role = null, code = null, tok = null, V = null, off = 0, chan = null, busy = false, gone = false, ui = {};
const now = () => Date.now() + off;

/* ---------- Verbindung ---------- */
async function api(m) {
  const r = await fetch(API + '/functions/v1/schuldig', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ code, tok, ...m }) }).catch(() => { throw new Error('Keine Verbindung zum Server.'); });
  const j = await r.json().catch(() => ({ error: 'Keine Verbindung zum Server.' })); if (j.error) throw new Error(j.error); return j;
}
function toast(x) { const t = $('#toast'); t.textContent = x; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3200); }
let syncing = false, again = false;
async function sync(force) {
  if (!code || gone) return; if (syncing) { again = true; return; } syncing = true; const c = code;
  try { const j = await api({ a: 'view', board: role === 'board', since: force || !V ? undefined : V.v }); if (c === code) { if (!j.same) take(j); else off = j.now - Date.now(); } }
  catch (e) { if (/gibt es nicht mehr/.test(e.message)) closed(); else if (!V) { app.dataset.k = 'fehler'; app.innerHTML = `<main><h1>Keine Verbindung</h1><p>${esc(e.message)}</p><div class="row"><button class="go" data-a="retry">Noch einmal</button><button data-a="home">Zum Start</button></div></main>`; } }
  syncing = false; if (again) { again = false; sync(); }
}
function take(j) { if (V && j.v < V.v && j.who === V.who) return; if (j.now) off = j.now - Date.now(); const o = V; V = j; if (j.used) store('used', j.used); render(o); }
async function send(m) { if (busy) return false; busy = true; app.classList.add('busy'); try { const j = await api(m); if (j.closed) closed(); else take(j); return true; } catch (e) { toast(e.message); if (/gibt es nicht mehr/.test(e.message)) closed(); else sync(true); return false; } finally { busy = false; app.classList.remove('busy'); } }
const host = (d, x = {}) => send({ a: 'host', do: d, ...x }), act = (d, x = {}) => send({ a: 'act', do: d, rd: V.rd, ...x });
function closed() { gone = true; V = null; T.stop(); credStop(); if (dlg.open) dlg.close(); try { localStorage.removeItem('sd-last'); } catch { } app.dataset.k = 'ende'; document.body.className = 'quiet'; app.innerHTML = '<main><h1>Die Sitzung ist geschlossen</h1><p>Alle Fotos und Stimmen dieses Spiels wurden gelöscht.</p><div><button class="go" data-a="home">Zum Start</button></div></main>'; }
let sb = null;
function connect() {
  history.replaceState(null, '', base + '?c=' + code + (role === 'board' ? '&t=1' : '')); store('last', { code, role }); gone = false; V = null; ui = {}; sync(true);
  if (KEY !== 'x') try { sb = sb || window.supabase.createClient(API, KEY, { auth: { persistSession: false } }); if (chan) sb.removeChannel(chan); chan = sb.channel('sd:' + code).on('broadcast', { event: 'v' }, p => p.payload?.closed ? closed() : sync()).subscribe(x => { const neu = x === 'SUBSCRIBED'; if (neu && !signal) sync(); signal = neu; }); } catch { /* Abfrage im Takt reicht als Ersatz */ }
  navigator.wakeLock?.request('screen').catch(() => {});
}
// Normalerweise kommt ein Signal. Steht die Verbindung dafür nicht, wird öfter nachgefragt
let signal = false, zuletzt = 0;
setInterval(() => { const t = Date.now(); if (document.hidden || t - zuletzt < (KEY === 'x' ? 400 : !signal || role === 'board' || V?.who === 'host' ? 1900 : 3900)) return; zuletzt = t; sync(); }, 500);
document.addEventListener('visibilitychange', () => { if (!document.hidden && code) { sync(); navigator.wakeLock?.request('screen').catch(() => {}); } });
function myTok() { const a = store('tok') || {}; if (!a[code]) { a[code] = token(); const k = Object.keys(a); if (k.length > 12) delete a[k[0]]; store('tok', a); } return a[code]; }

/* ---------- Bausteine ---------- */
const P = id => V.P.find(p => p.id === id) || { id, n: 'Jemand', ph: 0 }, nm = id => esc(P(id).n);
const und = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a.at(-1);
const pics = {}, want = new Set(); let offen_ = [];
// Sammelt alle fehlenden Fotos und holt sie mit einer einzigen Anfrage
function holen() { const L = offen_; offen_ = []; if (!L.length || !code) return; api({ a: 'photos', ids: L.map(x => x[1]) }).then(j => { L.forEach(([k, id]) => { if (j.data?.[id]?.startsWith('data:image/jpeg')) pics[k] = j.data[id]; }); if (V) render(V); }).catch(() => L.forEach(x => want.delete(x[0]))); }
function photo(p, cls = 'ph') {
  const k = code + p.id + '-' + p.ph; if (p.ph && pics[k]) return `<img class="${cls}" src="${pics[k]}" alt="">`;
  if (p.ph && !want.has(k)) { want.add(k); offen_.push([k, p.id]); clearTimeout(holen.t); holen.t = setTimeout(holen, 25); }
  const c = ['#b5432f', '#2f7d78', '#a8721f', '#55579a', '#56803f', '#8d4470'][[...p.n].reduce((a, c) => a + c.charCodeAt(0), 0) % 6];
  return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true"><path fill="${c}" d="M0 0h60v60H0z"/><path d="M30 11a12.500 13 0 0 1 0 26 12.500 13 0 0 1 0-26zM8 60q1-21 22-21t22 21z" fill="#18242c"/><text x="30" y="31" text-anchor="middle" font-size="17" font-weight="800" fill="#ece3cf" font-family="Alegreya,sans-serif">${esc([...p.n.replace(/^Bot /, '')][0]?.toUpperCase())}</text></svg>`;
}
const qr = () => { const q = window.qrcode(0, 'M'); q.addData(base + '?c=' + code); q.make(); return `<div class="qr">${q.createSvgTag({ scalable: true, margin: 0 })}</div>`; };
const last = {};
function put(id, html) { const e = document.getElementById(id); if (!e || last[id] === html) return false; const f = document.activeElement, fi = f?.id, s = f?.selectionStart, val = f?.value; last[id] = html; const T0 = [...e.querySelectorAll('input[type=text],textarea')].map(x => [x.id, x.value]); e.innerHTML = html; T0.forEach(([i, v]) => { const n = document.getElementById(i); if (n && v) n.value = v; }); if (fi && fi !== id) { const n = document.getElementById(fi); if (n && e.contains(n)) { if (n.type === 'text' || n.tagName === 'TEXTAREA') n.value = val; n.focus(); try { n.setSelectionRange(s, s); } catch { } } } return true; }
function shell(k, html) { if (app.dataset.k === k) return; app.dataset.k = k; for (const i in last) if (i !== 'dlgin') delete last[i]; app.innerHTML = html; hoch(); }
// Nur <main> scrollt, nie die ganze Seite. Sonst verrutschen auf dem iPad Balken und Satz
function hoch() { const m = $('main'); if (m) m.scrollTop = 0; scrollTo(0, 0); }
// Nach dem Schließen der Tastatur lässt iOS die Seite manchmal verschoben stehen
document.addEventListener('focusout', () => setTimeout(() => { if (!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) scrollTo(0, 0); }, 120));
let wecker;
const aufgedeckt = () => V.ph === 'auf' && now() >= V.res.ende;
function render(o) {
  if (gone || !V) return;
  if (o && o.who === 'host' && V.who !== 'host' && role !== 'board') toast('Jemand anderes leitet jetzt das Spiel.');
  if (o && o.q && V.q && o.ph === 'vote' && V.ph === 'vote' && o.q.id !== V.q.id && o.rd === V.rd) toast('Neue Frage. Die alte wurde übersprungen.');
  // Während der Auszählung gilt der alte Punktestand, sonst wäre das Urteil verraten
  if (V.ph === 'auf' && !aufgedeckt()) V.P?.forEach(p => { p.kw ??= p.k; p.k = ui.ks?.[p.id] ?? ''; }); else if (V.P) { V.P.forEach(p => { if (p.kw != null) p.k = p.kw; }); ui.ks = Object.fromEntries(V.P.map(p => [p.id, p.k])); }
  clearTimeout(wecker); if (V.ph === 'auf' && !aufgedeckt()) wecker = setTimeout(() => V && render(V), V.res.ende - now() + 30);
  const br = role === 'board' || (ui.schau && V.who === 'host' && V.ph === 'credits');
  document.body.className = br ? 'gross ' + V.ph : 'quiet'; kulisse(br);
  if (V.ph !== 'credits') { credStop(); ui.schau = false; }
  if (V.who === 'gast') guest(); else if (br) board(o); else spieler(o);
  dialog(); uhr();
}
function kulisse(br) {
  const s = $('#scene'), L = !br ? SAAL.slice(0, 1) : V?.ph === 'credits' ? ABSPANN : V?.ph === 'auf' && aufgedeckt() && V.res.win.length && URTEIL.length ? URTEIL : SAAL, src = L.length ? L[(V?.rd || 0) % L.length] : '';
  // Alle Bilder liegen geladen übereinander und blenden weich um. Handys laden nur den Saal
  if (!SAAL.length) { if (!s.firstChild) s.innerHTML = saal; } else for (const u of br ? [...SAAL, ...URTEIL, ...ABSPANN] : [SAAL[0]]) if (!s.querySelector(`[src="${u}"]`)) { const i = new Image(); i.src = u; i.alt = ''; s.append(i); }
  s.querySelectorAll('img').forEach(i => i.classList.toggle('da', i.getAttribute('src') === src)); s.classList.toggle('gemalt', !!SAAL.length); s.dataset.b = V?.ph === 'credits' ? 'abspann' : L === URTEIL ? 'urteil' : 'saal'; s.classList.toggle('dunkel', br && ['vote', 'auf', 'wahl'].includes(V?.ph));
}
// Restzeit. Läuft sie ab, schließt das Gerät der Leitung die Abstimmung
function uhr() { const l = V?.tm && V.ph === 'vote' ? Math.max(0, Math.ceil((V.tm - now()) / 1000)) : null; document.querySelectorAll('.uhr').forEach(e => { e.textContent = l == null ? '' : `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`; e.classList.toggle('knapp', l != null && l < 11); }); if (l === 0 && V.who === 'host' && !busy && uhr.k !== V.tm) { uhr.k = V.tm; host('zeit', { rd: V.rd }); } }
setInterval(uhr, 500);

/* ---------- Start und Beitritt ---------- */
function home() {
  role = code = tok = V = null; gone = false; ui = {}; credStop(); T.stop(); history.replaceState(null, '', base); document.body.className = 'quiet'; const l = store('last'); kulisse(); app.dataset.k = 'home';
  app.innerHTML = `<main class="start"><div class="marke"><h1 class="logo">Schuldig!</h1><p>Das Gericht der Freunde tagt. Ihr stimmt geheim ab, wer es war.</p></div>
  ${l ? `<div class="pan"><h3>Letztes Spiel: ${esc(l.code)}</h3><div><button class="go" data-a="resume">Weiterspielen</button></div></div>` : ''}
  <div class="pan"><h3>Mitspielen</h3><input type="text" id="code" autocapitalize="characters" autocomplete="off" maxlength="6" placeholder="Code, z. B. K7MWQ2" aria-label="Spielcode"><div class="row"><button class="${l ? '' : 'go'}" data-a="joincode">Beitreten</button><button data-a="boardcode">Als großer Bildschirm</button></div></div>
  <div class="pan"><h3>Neues Spiel</h3><p class="soft">Du leitest und kannst selbst mitspielen. Dein Gerät sieht keine geheimen Stimmen.</p><div><button data-a="create">Spiel eröffnen</button></div></div></main>`;
}
const DATENSCHUTZ = 'Nur diese Runde sieht das Foto. Es wird gelöscht, sobald das Spiel beendet wird, spätestens nach etwa sieben Stunden ohne Aktivität. Dein Handy merkt sich Name und Foto fürs nächste Mal.';
function formular(knopf) {
  if (ui.name == null) { const i = store('ich') || {}; ui.name = i.n || ''; ui.photo = i.photo || null; }
  return `<label for="name"><h3>Wie heißt du?</h3></label><input type="text" id="name" maxlength="16" autocomplete="given-name" value="${esc(ui.name)}"><div class="row">${ui.photo ? `<img class="ph" src="${ui.photo}" alt="Dein Foto">` : ''}<button data-a="snap">${ui.photo ? 'Neues Foto' : 'Foto aufnehmen'}</button><button data-a="gal">Aus Fotos wählen</button>${ui.photo ? '<button class="leise" data-a="nophoto">Ohne Foto</button>' : ''}</div><p class="soft klein">${DATENSCHUTZ}</p><div><button class="go" data-a="enter">${knopf}</button></div>`;
}
function guest() {
  const run = V.ph !== 'lobby'; shell('gast', '<main><h1 class="logo">Schuldig!</h1><div id="g" class="stapel"></div></main>');
  if (V.pending) return put('g', '<div class="pan"><h3>Einen Moment</h3><p>Die Leitung muss bestätigen, dass du es bist.</p></div>');
  put('g', `<div class="pan">${formular(run ? 'Noch dazukommen' : 'Beitreten')}</div>${run && V.names.length ? `<div class="pan"><h3>Warst du schon dabei?</h3><p class="soft">Tippe auf deinen Namen. Die Leitung bestätigt dich dann.</p><div class="row">${V.names.map(n => `<button data-a="back" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>` : ''}`);
}
const fileIn = document.createElement('input'); fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.id = 'cam'; fileIn.hidden = true; document.body.append(fileIn);
function kamera(selfie, id) { ui.pfor = id || null; if (selfie) fileIn.setAttribute('capture', 'user'); else fileIn.removeAttribute('capture'); fileIn.click(); }
fileIn.onchange = async () => {
  const f = fileIn.files[0]; fileIn.value = ''; if (!f) return;
  try {
    const u = URL.createObjectURL(f), i = new Image(); await new Promise((a, b) => { i.onload = a; i.onerror = b; i.src = u; }); const s = Math.min(i.naturalWidth, i.naturalHeight), c = document.createElement('canvas'); c.width = c.height = 260; c.getContext('2d').drawImage(i, (i.naturalWidth - s) / 2, (i.naturalHeight - s) / 3, s, s, 0, 0, 260, 260); URL.revokeObjectURL(u); const data = c.toDataURL('image/jpeg', .78);
    if (ui.pfor) { const id = ui.pfor; ui.pfor = null; if (await send({ a: 'setphoto', id, data })) toast('Foto gespeichert'); return; }
    ui.photo = data; store('ich', { ...(store('ich') || {}), photo: data }); if (V?.me) { if (await send({ a: 'setphoto', data })) toast('Foto gespeichert'); } else render(V);
  } catch { toast('Das Foto konnte nicht gelesen werden.'); }
};

/* ---------- Handy: Spielen und Leiten ---------- */
const H = () => V.who === 'host';
const STUFE = { 5: ['Schon mal passiert?', 'Peinliche Erlebnisse. Wer verurteilt wird, darf gestehen oder schweigen.'], 4: ['Nur lustig', 'Reiner Quatsch. Niemand wird bloßgestellt.'], 1: ['Harmlos', 'Geht auch mit Oma und Kindern.'], 2: ['Frech', 'Mit Seitenhieben, aber jugendfrei.'], 3: ['Ab 18', 'Anzüglich, nur für Erwachsene.'] };
function raster(d, { ohne = [], weg = [], an, x = '' } = {}) { const L = V.P.filter(p => !ohne.includes(p.id)); return `<div class="raster ${L.length > 9 ? 'eng' : ''}">${L.map(p => `<button class="kopf ${an === p.id ? 'an' : ''}" data-a="${d}" data-v="${p.id}" ${x} ${weg.includes(p.id) ? 'disabled' : ''}>${photo(p)}<span>${esc(p.n)}</span></button>`).join('')}</div>`; }
function spieler() {
  shell('sp' + (V.ph === 'lobby' ? 'l' : ''), `<main class="${H() ? 'leitet' : ''}"><div id="oben"></div><div id="mitte" class="stapel"></div></main><div id="leiste"></div>`);
  put('oben', `<header class="kopfzeile"><b class="logo">Schuldig!</b>${V.ph !== 'lobby' && V.ph !== 'credits' ? `<span>Fall ${V.rd}</span>` : ''}<span class="uhr"></span>${V.me ? `<span class="ich">${photo(P(V.me.id))}${V.cfg.mode !== 'spass' && V.ph !== 'lobby' && P(V.me.id).k !== '' ? `<b>${P(V.me.id).k}</b>` : ''}</span>` : ''}</header>`);
  const k = V.rd + V.ph + (V.q?.id || ''); if (ui.k !== k) { ui.k = k; ui.aendern = false; ui.sure = null; hoch(); }
  put('mitte', { lobby, wahl, vote, auf, credits: finale }[V.ph]() + uebernahme()); put('leiste', H() ? leiste() : '');
}
// Jeder kann die Leitung übernehmen, falls das leitende Gerät weg ist. Zweimal tippen, damit es nicht aus Versehen passiert
const uebernahme = () => H() || !V.me ? '' : V.ph === 'credits' ? `<div class="pan"><h3>Noch eine Runde?</h3><p class="soft">${V.host ? nm(V.host) + ' leitet.' : 'Ein anderes Gerät leitet.'} Du kannst die Leitung übernehmen und mit denselben Leuten neu starten.</p><div><button class="go" data-a="uebern">${ui.sure === 'uebern' ? 'Ja, ich leite jetzt' : 'Leitung übernehmen'}</button></div></div>` : `<div><button class="leise klein" data-a="uebern">${ui.sure === 'uebern' ? 'Wirklich? Dann steuerst du das Spiel' : 'Leitung übernehmen'}</button></div>`;
const anfragen = () => H() ? V.claims.map(c => `<div class="pan rot"><h3>Neues Gerät: Ist das ${nm(c.pid)}?</h3><div class="row"><button class="go" data-a="claim" data-v="${c.id}" data-ok="1">Ja, bestätigen</button><button data-a="claim" data-v="${c.id}">Nein</button></div></div>`).join('') : '';
function lobby() {
  const n = V.P.length, liste = `<div class="pan"><h3>Im Saal: ${n}</h3>${n ? `<div class="raster eng ruhig">${V.P.map(p => `<div class="kopf">${photo(p)}<span>${esc(p.n)}</span></div>`).join('')}</div>` : '<p class="soft">Noch ist niemand da.</p>'}</div>`;
  if (!H()) return `<h1>Du bist dabei, ${nm(V.me.id)}</h1><p>Gleich geht es los. Bis dahin kannst du dir schon überlegen, wem du alles zutraust.</p><div class="row"><button data-a="snap">${V.me.ph ? 'Neues Foto' : 'Foto aufnehmen'}</button><button data-a="d" data-v="eigen">Eigene Frage vorschlagen</button></div>${liste}`;
  const c = V.cfg, neu = V.eig.length;
  return `${anfragen()}<div class="pan einladung">${qr()}<div><p class="soft">Alle scannen den Code oder geben ihn ein:</p><p class="code">${code}</p><button class="small" data-a="boardlink">Bildschirm in der Mitte</button></div></div>
  ${V.me ? '' : `<div class="pan">${ui.nichtmit ? '<div class="row"><span class="grow">Du leitest, ohne mitzuspielen.</span><button class="small" data-a="domit">Doch mitspielen</button></div>' : `${formular('Ich spiele mit')}<div><button class="leise" data-a="nichtmit">Ich leite nur</button></div>`}</div>`}
  <div class="kacheln"><button data-a="d" data-v="leute"><b>Leute</b><span>${mz(n, 'Person', 'Personen')}</span></button><button data-a="d" data-v="spiel"><b>Spiel</b><span>${STUFE[c.stufe][0]}, ${{ karten: 'Karten sammeln', mehrheit: 'Mehrheit treffen', spass: 'ohne Punkte' }[c.mode]}</span></button><button data-a="d" data-v="fragen"><b>Fragen</b><span>${neu ? mz(neu, 'neuer Vorschlag', 'neue Vorschläge') : `${V.vorrat} im Stapel`}</span></button><button data-a="d" data-v="regeln"><b>Regeln</b><span>in einer Minute</span></button></div>${liste}`;
}
const GEST = { ja: n => `„Stimmt!“ ${n}, erzähl!`, nein: n => `„Stimmt nicht!“ Glaubt ihr ${n}?`, still: n => `${n}: „Kein Kommentar.“ Das sagt alles` };
const frage = () => `<p class="frage">${esc(V.q.t)}</p>`;
function wahl() {
  if (!V.wahl) return `<div class="mitte">${photo(P(V.ri), 'ph gr')}<h2>${nm(V.ri)} wählt die Anklage</h2><p class="soft">Wer richtet, liest die Frage gleich laut vor.</p></div>`;
  const f = V.ri !== V.me?.id; return `<h2>${f ? `${nm(V.ri)} wählt` : 'Du richtest. Welche Anklage?'}</h2><div class="stapel">${V.wahl.map(q => `<button class="karte" data-a="wahl" data-v="${q.id}">${esc(q.t)}</button>`).join('')}</div>`;
}
function vote() {
  const fehlt = V.P.filter(p => !p.da).length, me = V.me, kick = V.ri === me?.id ? '<p class="amt">Du richtest: Lies die Frage laut vor.</p>' : `<p class="soft">${nm(V.ri)} liest vor</p>`;
  if (!me) return `${anfragen()}${kick}${frage()}<p>${warten(fehlt)}</p>`;
  const uebersprung = ui.sure === 'weg' ? '<div class="row"><button data-a="weg">Ja, überspringen</button><button class="leise" data-a="sure" data-v="">Doch nicht</button></div><p class="soft klein">Niemand erfährt, dass du es warst.</p>' : '<button class="leise" data-a="sure" data-v="weg">Frage still überspringen</button>';
  if (me.vote && !ui.aendern) return `${anfragen()}${kick}${frage()}<div class="pan mitte abgegeben">${siegel}<h2>Stimme versiegelt</h2><p>${warten(fehlt)}</p><button data-a="aendern">Stimme ändern</button></div><div>${uebersprung}</div>`;
  return `${anfragen()}${kick}${frage()}${raster('vote', { ohne: V.cfg.opt.selbst ? [] : [me.id] })}<div>${uebersprung}</div>`;
}
const warten = n => n ? `Es ${n === 1 ? 'fehlt' : 'fehlen'} noch ${mz(n, 'Stimme', 'Stimmen')}.` : 'Alle haben abgestimmt.';
const delikt = () => V.q.d ? `<p class="delikt">${esc(V.q.d)}</p>` : '';
function ergebnis(rate) {
  const r = V.res, L = Object.entries(r.cnt).sort((a, b) => b[1] - a[1]);
  return `${r.frei ? '<h2>Freispruch</h2><p>Niemand bekam die Hälfte der Stimmen.</p>' : r.win.length ? `<div class="urteil"><div class="row nw">${r.win.slice(0, 3).map(i => photo(P(i), 'ph mi')).join('')}<div><p class="stempel">Schuldig!</p><h2>${und(r.win.map(nm))}</h2></div></div>${delikt()}</div>` : ''}${rate}<div class="balken">${L.map(([i, n]) => `<div class="${r.win.includes(i) ? 'w' : ''}"><span>${nm(i)}</span><i style="width:${n / r.top * 100}%"></i><b>${n}</b></div>`).join('')}</div>`;
}
const trefferText = () => V.hits.slice(-6).map(([a, b]) => `<p class="treffer">${nm(a)} hat ${nm(b)} enttarnt.</p>`).join('');
const offen = () => V.offen ? `<div class="pan"><h3>Wer für wen</h3>${Object.entries(V.offen).map(([a, b]) => `<p>${nm(a)} für ${nm(b)}</p>`).join('')}</div>` : '';
function auf() {
  if (!aufgedeckt()) return `${frage()}<div class="mitte"><h2>Das Gericht zählt aus</h2><p class="soft">Augen auf den großen Bildschirm.</p></div>`;
  const r = V.res, me = V.me, g = me?.g, ich = V.ri === me?.id;
  if (r.stich) return `${frage()}<h2>Gleichstand</h2>${ich || (H() && P(V.ri).ohne) ? `<p>${ich ? 'Du richtest' : nm(V.ri) + ' richtet'}. Wer ist schuldig?</p>${raster('stich', { ohne: V.P.map(p => p.id).filter(i => !r.best.includes(i)) })}` : `<p>${nm(V.ri)} entscheidet zwischen ${und(r.best.map(nm))}.</p>`}`;
  let rate = '', gest = '';
  // Geständnis: am eigenen Handy, für Personen ohne Handy bei der Leitung
  if (r.ge) { const frag = (id, w) => `<div class="pan gest"><h3>${w ? nm(id) + ', s' : 'S'}timmt das?</h3><div class="gk"><button class="go" data-a="gest" data-p="${w ? id : ''}" data-v="ja">Stimmt!</button><button data-a="gest" data-p="${w ? id : ''}" data-v="nein">Stimmt nicht!</button><button data-a="gest" data-p="${w ? id : ''}" data-v="still">Kein Kommentar</button></div></div>`; gest = r.win.map(i => r.ge[i] ? `<p class="antwort ${r.ge[i]}">${GEST[r.ge[i]](nm(i))}</p>` : i === me?.id ? frag(i) : H() && P(i).ohne ? frag(i, 1) : `<p class="soft">${nm(i)} überlegt, ob das stimmt.</p>`).join(''); }
  if (g && (g.left || g.hit.length || g.miss.length)) rate = `<div class="pan">${g.left ? `<h3>Du hast ${mz(r.cnt[me.id], 'Stimme', 'Stimmen')} bekommen. Von wem?</h3><p class="soft">Noch ${mz(g.left, 'Versuch', 'Versuche')}. Nicht Erratenes bleibt für immer geheim.</p>` : '<h3>Deine Ermittlung ist beendet</h3>'}${g.hit.length ? `<p class="ja">Erwischt: ${und(g.hit.map(nm))}</p>` : ''}${g.miss.length ? `<p class="soft">Nicht dabei: ${und(g.miss.map(nm))}</p>` : ''}${g.left ? raster('raten', { ohne: V.cfg.opt.selbst ? [] : [me.id], weg: [...g.hit, ...g.miss] }) + '<div><button class="leise" data-a="genug">Ich will es nicht wissen</button></div>' : ''}</div>`;
  return `${anfragen()}<p class="frage kl">${esc(V.q.t)}</p>${ergebnis(gest + rate)}${trefferText()}${offen()}${V.sieger.length ? `<div class="pan rot"><h2>${und(V.sieger.map(nm))} ${V.sieger.length > 1 ? 'haben' : 'hat'} das Ziel erreicht</h2><p>Gleich kommt der Abspann.</p></div>` : ''}<div><button class="leise" data-a="d" data-v="eigen">Eigene Frage vorschlagen</button></div>`;
}
function finale() {
  const z = V.me && V.ab.pers[V.me.id];
  return `<h1>Die Verhandlung ist beendet</h1>${z ? `<div class="pan"><div class="row nw">${photo(P(V.me.id), 'ph mi')}<div><h2>${nm(V.me.id)}</h2><p>${V.ab.titel.filter(t => t.id === V.me.id).map(t => esc(t.t)).join(', ') || 'Ohne Titel, aber mit Würde'}</p></div></div>${z.akte.length ? `<h3>Deine Akte</h3>${z.akte.map(a => `<p>${esc(a.d)} <span class="soft">(${a.a} von ${a.n})</span></p>`).join('')}` : '<p>Deine Akte ist leer. Verdächtig.</p>'}</div>` : ''}${tabelle()}`;
}
function tabelle() {
  const A = V.ab, L = [...V.P].sort((a, b) => b.k - a.k || A.pers[b.id].st - A.pers[a.id].st), pk = V.cfg.mode !== 'spass';
  return `<table class="tab"><thead><tr><th>${mz(A.rd, 'Fall', 'Fälle')}</th>${pk ? `<th>${V.cfg.mode === 'karten' ? 'Karten' : 'Punkte'}</th>` : ''}<th>Stimmen</th>${V.cfg.opt.raten ? '<th>Enttarnt</th>' : ''}</tr></thead><tbody>${L.map(p => `<tr><td>${photo(p)}<span>${esc(p.n)}</span></td>${pk ? `<td><b>${p.k}</b></td>` : ''}<td>${A.pers[p.id].st}</td>${V.cfg.opt.raten ? `<td>${A.pers[p.id].treffer}</td>` : ''}</tr>`).join('')}</tbody></table>`;
}
/* Leiste der Leitung: immer unten, immer nur ein großer Knopf */
function leiste() {
  const ph = V.ph, mehr = '<button data-a="d" data-v="menu" aria-label="Mehr">Mehr</button>'; let info = '', b = '';
  if (ph === 'lobby') { const z = MIN - V.P.length; info = z > 0 ? `Noch ${mz(z, 'Person', 'Personen')} nötig` : ''; b = `<button class="go" data-a="h" data-v="start" ${z > 0 ? 'disabled' : ''}>Sitzung eröffnen</button>`; return `<div class="leiste"><span>${info}</span><button data-a="d" data-v="ton">Ton</button>${b}</div>`; }
  const ohne = V.P.filter(p => p.ohne && (ph === 'vote' ? !V.fuer[p.id].vote : ph === 'auf' && aufgedeckt() && V.fuer[p.id].g?.left));
  if (ph === 'wahl') { info = `${nm(V.ri)} wählt`; b = '<button data-a="h" data-v="force">Zufällig wählen</button>'; }
  if (ph === 'vote') { const f = V.P.filter(p => !p.da); info = f.length > 3 ? warten(f.length) : `Es ${f.length === 1 ? 'fehlt' : 'fehlen'} ${und(f.map(p => esc(p.n)))}`; b = ohne.length ? '<button class="go" data-a="d" data-v="fuer">Eintragen</button>' : f.length < V.P.length ? '<button data-a="h" data-v="force">Jetzt auszählen</button>' : ''; }
  if (ph === 'auf') { if (!aufgedeckt()) { info = 'Stimmen werden gezählt'; b = '<button data-a="h" data-v="sofort">Sofort zeigen</button>'; } else if (V.res.stich) info = `${nm(V.ri)} entscheidet`; else { const r = V.P.filter(p => p.rl); info = ohne.length ? `<button class="small" data-a="d" data-v="fuer">Eintragen</button>` : r.length ? `${r.length === 1 ? esc(r[0].n) + ' rät' : r.length + ' raten'} noch` : ''; b = `<button class="go" data-a="h" data-v="next">${V.sieger.length ? 'Zum Abspann' : 'Nächster Fall'}</button>`; } }
  if (ph === 'credits') { info = `<button class="small" data-a="schau">Abspann zeigen</button>`; b = '<button class="go" data-a="h" data-v="neu">Neue Runde</button>'; }
  return `<div class="leiste"><span>${info}</span>${mehr}${b}</div>`;
}

/* ---------- Dialoge ---------- */
const OPT = { raten: ['Stimmen erraten', 'Wer Stimmen bekam, darf pro Stimme einmal raten, von wem sie war.'], strafe: ['Strafmaß', 'Zu jedem Urteil gibt es eine erfundene Strafe.'], drei: ['Aus drei Fragen wählen', 'Wer richtet, sucht die Anklage selbst aus.'], selbst: ['Selbstanzeige', 'Man darf auch für sich selbst stimmen.'], haelfte: ['Nur mit Hälfte der Stimmen', 'Sonst gibt es Freispruch. Ab acht Personen passiert das oft.'], offen: ['Offen abstimmen', 'Nach dem Urteil sehen alle, wer für wen war.'], nur: ['Eigene Fragen zuerst', 'Eure Vorschläge kommen vor allen anderen Fragen dran.'] };
const WERT = { karten: ['Karten sammeln', 'Wer die meisten Stimmen hat, bekommt die Karte.'], mehrheit: ['Mehrheit treffen', 'Einen Punkt gibt es, wenn deine Stimme bei der schuldigen Person lag. Dadurch sieht man auch, wer so gestimmt hat.'], spass: ['Nur zum Spaß', 'Keine Punkte. Ihr hört auf, wann ihr wollt.'] };
const wahlknopf = (a, k, an, [t, d], dis) => `<button class="option ${an ? 'an' : ''}" data-a="${a}" data-v="${k}" aria-pressed="${!!an}" ${dis ? 'disabled' : ''}><b>${t}</b><span>${d}</span></button>`;
const D = {
  regeln: () => `<h2>So läuft es</h2><ol class="regeln"><li>Jemand richtet und liest die Frage laut vor.</li><li>Alle stimmen am Handy geheim ab, zu wem sie am besten passt.</li><li>Die Stimmen werden einzeln aufgedeckt. Die meisten bringen das Urteil und eine Karte. Bei Gleichstand entscheidet, wer richtet.</li><li>Wer Stimmen bekam, darf raten, von wem. Bei einem Treffer erfahren es alle.</li><li>Heißt die Frage „schon mal …“, darf die verurteilte Person gestehen, abstreiten oder schweigen. Wer gesteht, erzählt die Geschichte.</li><li>Wer zuerst ${V.ziel} ${V.cfg.mode === 'mehrheit' ? 'Punkte' : 'Karten'} hat, gewinnt. Ob das ein Sieg ist, muss jeder selbst wissen.</li></ol><p class="soft">Eine Frage passt euch nicht? Jeder kann sie still überspringen. Niemand erfährt, wer es war.</p>`,
  eigen: () => `<h2>Eigene Frage</h2><p class="soft">Sie muss mit „Wer“ oder „Wem“ beginnen. Bei „schon mal“ darf die Person danach gestehen. Die Leitung gibt sie frei und sieht dabei keinen Namen.</p><textarea id="eig" rows="3" maxlength="120" placeholder="Wer hat schon mal …?" aria-label="Deine Frage"></textarea><div><button class="go" data-a="eigen">Einreichen</button></div>`,
  leute: () => `<h2>Leute</h2>${V.P.map(p => `<div class="person">${photo(p)}<b>${esc(p.n)}<small>${p.bot ? 'Computer' : p.ohne ? 'ohne Handy' : p.id === V.host ? 'leitet' : ''}</small></b>${p.bot ? '' : `<button class="small" data-a="fotofuer" data-v="${p.id}">Foto</button>`}${!p.bot && !p.ohne && p.id !== V.host ? `<button class="small" data-a="sicher" data-d="leiter" data-v="${p.id}">${ui.sure === 'leiter' + p.id ? 'Wirklich?' : 'Leitung geben'}</button>` : ''}<button class="small leise" data-a="sicher" data-d="kick" data-v="${p.id}">${ui.sure === 'kick' + p.id ? 'Wirklich?' : 'Entfernen'}</button></div>`).join('') || '<p class="soft">Noch ist niemand da.</p>'}<h3>Jemand ohne Handy</h3><div class="row nw"><input type="text" id="oname" maxlength="16" placeholder="Name" aria-label="Name der Person"><button data-a="ohne">Dazu</button></div><p class="soft klein">Du trägst dann für diese Person ein.</p><h3>Zum Ausprobieren</h3><div><button data-a="h" data-v="bot">Computerspieler dazu</button></div>`,
  spiel: () => { const c = V.cfg, L = V.ph === 'lobby'; return `<h2>Spiel</h2><h3>Welche Fragen?</h3><div class="opts drei">${[4, 5, 1, 2, 3].map(s => wahlknopf('stufe', s, c.stufe === s, STUFE[s])).join('')}</div>${c.stufe === 3 ? '<p class="hinweis">Bitte nur, wenn alle in der Runde volljährig sind.</p>' : ''}<h3>Wertung</h3><div class="opts">${Object.keys(WERT).map(k => wahlknopf('mode', k, c.mode === k, WERT[k], !L && c.mode !== k)).join('')}</div>
    ${c.mode === 'spass' ? '' : `<div class="zeile"><b>Ziel<small>${c.ziel ? 'selbst gewählt' : 'automatisch nach Gruppengröße'}</small></b><button class="small" data-a="ziel" data-v="-1" aria-label="weniger">−</button><b class="zahl">${V.ziel}</b><button class="small" data-a="ziel" data-v="1" aria-label="mehr">+</button>${c.ziel ? '<button class="small leise" data-a="ziel" data-v="0">Auto</button>' : ''}</div>`}
    <h3>Zeit zum Abstimmen</h3><div class="row">${[[0, 'Ohne Uhr'], [30, '30 s'], [60, '60 s'], [90, '90 s']].map(([z, t]) => `<button class="small ${c.zeit === z ? 'an' : ''}" data-a="zeit" data-v="${z}">${t}</button>`).join('')}</div><h3>Extras</h3><div class="opts">${Object.keys(OPT).map(k => `<label class="schalter"><input type="checkbox" data-a="opt" data-v="${k}" ${c.opt[k] ? 'checked' : ''}><span><b>${OPT[k][0]}</b><small>${OPT[k][1]}</small></span></label>`).join('')}</div><p class="soft klein">Dieses Gerät merkt sich alles fürs nächste Mal.</p>`; },
  fragen: () => `<h2>Fragen</h2>${V.eig.length ? `<h3>Vorschläge aus der Runde</h3>${V.eig.map(e => `<div class="pan hell"><p>${esc(e.t)}</p><div class="row"><button class="small go" data-a="eig" data-v="${e.id}" data-ok="1">Freigeben</button><button class="small" data-a="eig" data-v="${e.id}">Ablehnen</button></div></div>`).join('')}` : ''}${V.eigOk ? `<p>${mz(V.eigOk, 'eigene Frage wartet', 'eigene Fragen warten')} im Stapel.</p>` : ''}${V.cfg.stufe > 3 ? `<p class="soft">${V.vorrat} Fragen im Stapel. Bei „${STUFE[V.cfg.stufe][0]}“ gibt es keine Themenauswahl.</p>` : `<h3>Themen</h3><p class="soft">${V.vorrat} Fragen passen zu eurer Auswahl. Tippe an, was wegbleiben soll.</p><div class="row">${Object.entries(THEMEN).map(([k, t]) => `<button class="small ${V.cfg.aus.includes(k) ? 'aus' : 'an'}" data-a="thema" data-v="${k}" aria-pressed="${!V.cfg.aus.includes(k)}">${t}</button>`).join('')}</div>`}${V.me ? '<h3>Selbst eine schreiben</h3><div><button data-a="d" data-v="eigen">Eigene Frage vorschlagen</button></div>' : ''}`,
  ton: () => `<h2>Ton</h2><p class="soft">Am besten nur auf dem großen Bildschirm einschalten.</p><div class="row"><button class="${T.isOn() ? 'an' : 'go'}" data-a="mute">${T.isOn() ? 'Ton ist an' : 'Ton einschalten'}</button><button data-a="full">Vollbild</button></div><label>Musik<input type="range" id="vm" min="0" max="100" value="${T.vol.music * 100}"></label><label>Geräusche<input type="range" id="vf" min="0" max="100" value="${T.vol.fx * 100}"></label>`,
  menu: () => `<h2>Mehr</h2><div class="menu">${V.ph === 'vote' || V.ph === 'wahl' ? '<button data-a="hz" data-v="weg">Andere Frage ziehen</button>' : ''}${V.ph === 'vote' && V.P.some(p => p.ohne) ? '<button data-a="d" data-v="fuer">Für jemanden eintragen</button>' : ''}<button data-a="hz" data-v="undo">Einen Schritt zurück</button><button data-a="d" data-v="spiel">Spiel einstellen</button><button data-a="d" data-v="fragen">Fragen${V.eig.length ? ` (${V.eig.length} neu)` : ''}</button><button data-a="d" data-v="leute">Leute</button><button data-a="d" data-v="einladen">Einladen</button><button data-a="d" data-v="ton">Ton</button><button data-a="d" data-v="regeln">Regeln</button>${V.ph !== 'credits' ? `<button data-a="sicher" data-d="ende" data-v="">${ui.sure === 'ende' ? 'Wirklich zum Abspann?' : 'Schluss machen und Abspann zeigen'}</button>` : ''}<button class="leise" data-a="sicher" data-d="close" data-v="">${ui.sure === 'close' ? 'Wirklich alles löschen?' : 'Spiel beenden und alles löschen'}</button></div>`,
  einladen: () => `<h2>Einladen</h2><div class="einladung">${qr()}<div><p class="soft">Code</p><p class="code">${code}</p><button class="small" data-a="boardlink">Bildschirm in der Mitte</button></div></div>`,
  bildschirm: () => `<h2>Bildschirm in der Mitte</h2><ol class="regeln"><li>Am iPad diese Adresse öffnen:<br><b class="adr">${esc(base.replace(/^https?:\/\//, ''))}</b></li><li>Den Code <b>${code}</b> eingeben.</li><li>„Als großer Bildschirm“ antippen und dort den Ton einschalten.</li></ol><p class="soft">Es geht auch ganz ohne: Alle Ergebnisse stehen auch auf den Handys.</p>`,
  fuer: () => {
    const L = V.P.filter(p => p.ohne && (V.ph === 'vote' ? 1 : V.ph === 'auf' && V.fuer[p.id].g?.left)), p = L.find(x => x.id === ui.fuer) || L.find(x => V.ph === 'auf' || !V.fuer[x.id].vote); if (!L.length || !p) return '<h2>Alles eingetragen</h2>';
    const g = V.fuer[p.id].g; return `<h2>Für ${esc(p.n)}</h2>${L.length > 1 ? `<div class="row">${L.map(x => `<button class="small ${x === p ? 'an' : ''}" data-a="fuerwen" data-v="${x.id}">${esc(x.n)}</button>`).join('')}</div>` : ''}<p>${V.ph === 'vote' ? `Gib ${esc(p.n)} kurz das Gerät. ${esc(V.q.t)}` : `Von wem kam die Stimme? Noch ${mz(g.left, 'Versuch', 'Versuche')}.${g.hit.length ? ' Erwischt: ' + und(g.hit.map(nm)) + '.' : ''}`}</p>${raster('fuer', { ohne: V.cfg.opt.selbst ? [] : [p.id], weg: g ? [...g.hit, ...g.miss] : [], x: `data-p="${p.id}"` })}${g ? `<div><button class="leise" data-a="fuergenug" data-p="${p.id}">Nicht weiter raten</button></div>` : ''}`;
  }
};
function dialog() {
  if (!ui.d) { if (dlg.open) dlg.close(); return; } if (V.who === 'gast' || (!H() && !['regeln', 'eigen', 'ton'].includes(ui.d))) { ui.d = null; return dialog(); }
  if (!dlg.firstChild) dlg.innerHTML = '<div id="dlgin"></div><div class="dfuss"><button class="go" data-a="dzu">Fertig</button></div>';
  if (ui.d === 'fuer' && !['vote', 'auf'].includes(V.ph)) { ui.d = null; return dialog(); }
  const t = $('#dlgin'), neu = ui.dlast !== ui.d; if (neu) { delete last.dlgin; ui.dlast = ui.d; } put('dlgin', D[ui.d]()); if (!dlg.open) dlg.showModal(); if (neu) t.scrollTop = 0;
}
dlg.addEventListener('close', () => { ui.d = ui.dlast = ui.sure = null; });
const cfg = async c => { if (await host('cfg', { cfg: c })) store('cfg', V.cfg); };

/* ---------- Großer Bildschirm ---------- */
function board(o) {
  shell('board', '<div id="tafel"><header id="kopf"></header><section id="buehne"></section><div id="ziege"></div><footer id="bank"></footer></div>');
  const cr = V.ph === 'credits', da = aufgedeckt(), r = V.res;
  put('kopf', cr ? '' : `<b class="logo">Schuldig!</b>${V.ph === 'lobby' ? '' : `<span>Fall ${V.rd}</span>`}<span class="uhr"></span><span class="grow"></span>${V.ph === 'lobby' ? '' : `<span class="soft">Mitspielen: ${code}</span>`}<button data-a="d2" class="small">${T.isOn() ? 'Ton' : 'Ton einschalten'}</button>`);
  T.musik(['lobby', 'wahl', 'vote'].includes(V.ph));
  if (cr) { put('bank', ''); put('ziege', ZIEGE ? `<img class="ziege" src="${ZIEGE}" alt="">` : ziege(14, 0)); $('#ziege').classList.toggle('foto', !!ZIEGE); return credits(); }
  $('#ziege').className = ''; put('ziege', V.ph === 'lobby' || SAAL.length ? '' : ziege(V.rd - 1, Math.max(0, 9 - V.rd)));
  const n = V.P.length, quer = innerWidth > innerHeight, sp = quer || n <= 8 ? n : Math.ceil(n / 2); $('#bank').style.setProperty('--sp', sp);
  put('bank', V.ph === 'lobby' ? '' : V.P.map(p => `<div class="sitz ${V.ph === 'vote' && p.da ? 'da' : ''} ${da && r.win.includes(p.id) ? 'w' : ''}" data-id="${p.id}">${photo(p)}${V.ph === 'vote' && p.da ? siegel : ''}<span>${esc(p.n)}</span><i class="st"></i>${V.cfg.mode !== 'spass' && p.k ? `<b class="k">${p.k}</b>` : ''}</div>`).join(''));
  if (V.ph === 'lobby') put('buehne', `<div class="lob"><div><h1 class="logo riesig">Schuldig!</h1><div class="einl">${qr()}<div><p>Handy zücken, Code scannen</p><p class="code">${code}</p><p class="soft adr">${esc(base.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</p></div></div></div><div class="saalliste"><h2>${n ? `Im Saal: ${n}` : 'Der Saal ist noch leer'}</h2><div class="koepfe" style="--c:${n > 12 ? 5 : n > 6 ? 4 : 3}">${V.P.map(p => `<div>${photo(p)}<span>${esc(p.n)}</span></div>`).join('')}</div></div></div>`);
  if (V.ph === 'wahl') put('buehne', `<div class="mitte">${photo(P(V.ri), 'ph gr')}<h2>${nm(V.ri)} wählt die Anklage</h2></div>`);
  if (V.ph === 'vote') { const f = V.P.filter(p => !p.da).length; put('buehne', `<div class="mitte"><p class="vor">${photo(P(V.ri))}<span>${nm(V.ri)} liest vor${V.q.eig ? '. Frage aus eurer Runde' : ''}</span></p><p class="gf">${esc(V.q.t)}</p><p class="fehlt">${warten(f)}</p></div>`); }
  if (V.ph === 'auf') { if (!da) put('buehne', `<div class="mitte"><p class="gf kl">${esc(V.q.t)}</p><p class="fehlt">Das Gericht zählt aus</p></div>`); else urteilstafel(); zaehlen(); }
  if (o && o.ph !== V.ph && V.ph === 'vote' || o && o.q?.id !== V.q?.id && V.ph === 'vote') T.glocke();
  if (o?.res?.ge && V.res?.ge && da && Object.keys(V.res.ge).length > Object.keys(o.res.ge).length) Object.values(V.res.ge).at(-1) === 'ja' ? T.applaus(1.6) : T.ziege();
  if (o?.hits && V.hits && V.hits.length > o.hits.length && da) T.treffer();
  passe();
}
function urteilstafel() {
  const r = V.res; let h;
  if (r.stich) h = `<div class="mitte"><p class="gf kl">${esc(V.q.t)}</p><h2 class="gross2">Gleichstand!</h2><div class="stichl">${r.best.map(i => `<div>${photo(P(i), 'ph gr')}<span>${nm(i)}</span></div>`).join('')}</div><p>${nm(V.ri)} richtet und entscheidet.</p></div>`;
  else if (r.frei) h = `<div class="mitte"><p class="gf kl">${esc(V.q.t)}</p><h2 class="gross2">Freispruch!</h2><p>Niemand bekam die Hälfte der Stimmen. Das Gericht ist enttäuscht.</p></div>`;
  else { const viele = r.win.length > 1, w = r.win[0]; h = `<div class="spruch"><div class="steckbrief ${viele ? 'viele' : ''}">${r.win.slice(0, 4).map(i => photo(P(i), 'ph')).join('')}</div><div class="akte"><p class="gf mini">${esc(V.q.t)}</p><p class="stempel ${ui.st === V.rd ? '' : 'knall'}">Schuldig!</p><h2>${und(r.win.map(nm))}</h2>${delikt()}<p class="soft">${r.top === r.n && r.n > 2 ? `Einstimmig mit ${r.n} Stimmen` : `${r.top} von ${mz(r.n, 'Stimme', 'Stimmen')}`}</p>${r.strafe ? `<p class="strafe"><b>Strafe:</b> ${esc(r.strafe)}</p>` : ''}</div></div>`; }
  const hits = V.hits.slice(-2).map(([a, b]) => `<span class="treffer">${nm(a)} hat ${nm(b)} enttarnt</span>`).join(''), sg = V.sieger.length && !r.stich ? `<span class="sieg">${und(V.sieger.map(nm))} ${V.sieger.length > 1 ? 'haben' : 'hat'} ${V.ziel} ${V.cfg.mode === 'karten' ? 'Karten' : 'Punkte'} und gewinnt</span>`.replace(/(haben .*) gewinnt/, '$1 gewinnen') : '';
  const ge = r.ge && r.win.length ? r.win.map(i => r.ge[i] ? `<span class="antwort ${r.ge[i]}">${GEST[r.ge[i]](nm(i))}</span>` : '').join('') || (sg ? '' : `<span class="nach">${und(r.win.map(nm))}, stimmt das?</span>`) : '';
  const nach = !ge && r.win.length && !hits && !sg ? `<span class="nach">${r.nach.replaceAll('{n}', und(r.win.map(nm)))}</span>` : '', off_ = V.offen ? `<span class="off">${Object.entries(V.offen).map(([a, b]) => `${nm(a)} für ${nm(b)}`).join(', ')}</span>` : '';
  put('buehne', `<div class="voll">${h}<div class="unten">${ge}${sg}${hits}${nach}${off_}</div></div>`); if (r.win.length) ui.st = V.rd;
}
// Deckt die Stimmen einzeln auf. Rechnet nach der Uhr, damit auch ein neu geladener Bildschirm richtig einsteigt
function zaehlen() {
  clearTimeout(zaehlen.t); const r = V?.res; // now() >= ende: übersprungen oder fertig, dann alles zeigen
  if (!r || V.ph !== 'auf' || !document.getElementById('bank')) return; const g = gap(r.n), t = now() - r.at, i = now() >= r.ende ? r.n : Math.max(0, Math.min(r.n, Math.floor((t - VOR) / g) + 1)), k = V.rd + '-' + r.at;
  if (ui.zk !== k) { ui.zk = k; ui.zi = i; ui.ziel = false; if (i < r.n) T.wirbel(Math.max(.3, (r.ende - now()) / 1000 - .9)); }
  const c = {}; r.ord.slice(0, i).forEach(x => c[x] = (c[x] || 0) + 1); const mx = Math.max(1, ...Object.values(c));
  document.querySelectorAll('#bank .sitz').forEach(e => { const x = c[e.dataset.id] || 0, s = e.querySelector('.st'); if (s.textContent !== String(x || '')) s.textContent = x || ''; e.classList.toggle('null', !x && i > 0); e.style.setProperty('--h', x / mx); if (i > ui.zi && r.ord[i - 1] === e.dataset.id) { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } });
  if (i > ui.zi) { ui.zi = i; T.stimme(c[r.ord[i - 1]]); }
  if (now() >= r.ende) { if (!ui.ziel) { ui.ziel = true; if (now() - r.ende < 2500) { if (r.stich) T.ziege(); else { T.hammer(); T.gong(); if (r.frei) T.ziege(); } } } if (ui.stw !== r.win.join() && ui.stk === k && r.win.length) T.hammer(); ui.stk = k; ui.stw = r.win.join(); return; }
  zaehlen.t = setTimeout(zaehlen, Math.max(30, i < r.n ? VOR + i * g - (now() - r.at) + 10 : r.ende - now() + 40));
}
// Passt der Inhalt nicht, wird die Schrift kleiner, bis alles ohne Scrollen sichtbar ist
function passe() {
  const b = $('#buehne'); if (!b) return; const k = innerWidth + 'x' + innerHeight + (b.querySelector('.akt') ? Math.random() : last.buehne) + (document.fonts?.status || '') + $('#bank').offsetHeight; if (passe.k === k) return; passe.k = k;
  b.classList.add('mess'); let z = Math.min(innerWidth / (innerWidth > innerHeight ? 46 : 32), innerHeight / 32); b.style.fontSize = z + 'px';
  for (let i = 0; i < 40 && (b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1); i++) { z *= .96; b.style.fontSize = z + 'px'; }
  b.classList.remove('mess'); // Bewegung war nur beim Messen angehalten
}
addEventListener('resize', () => V && $('#buehne') && (render(V), passe()));
document.fonts?.ready.then(() => $('#buehne') && passe());

/* ---------- Abspann ---------- */
let cred = null;
function credStop() { if (cred) clearTimeout(cred.t); cred = null; document.querySelectorAll('.abgang').forEach(e => e.remove()); }
function zufall(seed) { let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; return () => (h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32; }
function szenen() {
  const A = V.ab, rn = zufall(code + A.rd), misch = a => a.map(x => [rn(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), topf = { viel: misch(SPRUCH.viel), null: misch(SPRUCH.null), mittel: misch(SPRUCH.mittel) };
  const wer = [...V.P].sort((a, b) => A.pers[a.id].urt - A.pers[b.id].urt || A.pers[a.id].st - A.pers[b.id].st), mu = Math.max(...wer.map(p => A.pers[p.id].urt));
  // Jeder Spruch nur einmal. Ist ein Topf leer, hilft der große mittlere aus
  const spr = wer.map(p => { const z = A.pers[p.id], k = z.urt === 0 ? 'null' : z.urt === mu && mu > 1 ? 'viel' : 'mittel'; return topf[k].shift() || topf.mittel.shift() || ''; });
  return [`<div class="akt titel"><p>Das Gericht zeigt</p><h1 class="logo riesig">Die Schuldigen</h1><p>Eine Verhandlung in ${mz(A.rd, 'Fall', 'Fällen')} mit ${V.P.length} Verdächtigen</p></div>`,
    ...wer.map((p, i) => { const z = A.pers[p.id], T1 = A.titel.filter(t => t.id === p.id), za = [mz(z.st, 'Stimme', 'Stimmen'), mz(z.urt, 'Urteil', 'Urteile')]; if (z.treffer) za.push(`${z.treffer} enttarnt`); if (z.erw) za.push(`${z.erw}-mal erwischt`);
      return `<div class="akt"><div class="steckbrief">${photo(p)}</div><div class="akte"><h1>${esc(p.n)}</h1><p class="witz">${esc(spr[i])}</p>${z.akte.length ? `<div class="register"><h3>${z.urt ? 'Strafregister' : 'Unter Verdacht'}</h3>${z.akte.slice(0, 3).map(a => `<p>${esc(a.d)}</p>`).join('')}</div>` : ''}<p class="za">${za.map(x => `<span>${x}</span>`).join('')}</p>${T1.map(t => `<p class="orden"><b>${esc(t.t)}</b> ${esc(t.d)}</p>`).join('')}</div></div>`; }),
    `<div class="akt titel"><h1 class="logo riesig">Applaus!</h1>${V.sieger.length ? `<p class="gewinn">${und(V.sieger.map(nm))} ${V.sieger.length > 1 ? 'gewinnen' : 'gewinnt'} mit ${mz(P(V.sieger[0]).k, V.cfg.mode === 'karten' ? 'Karte' : 'Punkt', V.cfg.mode === 'karten' ? 'Karten' : 'Punkten')}</p>` : ''}${A.eind ? `<p>Klarster Fall: ${esc(A.eind.t)} <b>${nm(A.eind.id)}</b>, ${A.eind.a} von ${A.eind.n}</p>` : ''}<div class="alle">${wer.map(p => photo(p)).join('')}</div></div>`,
    `<div class="akt stat">${tabelle()}</div>`];
}
function credits() {
  if (cred) return; const S = szenen(), lauf = cred = { i: 0, t: 0, S };
  const show = async () => {
    if (cred !== lauf || !V) return; clearTimeout(cred.t); const n = cred.i++; if (!S[n]) { cred.i = S.length; return; }
    const frisch = szenen()[n] || S[n], x = document.createElement('div'); x.innerHTML = frisch; const neu = x.firstElementChild;
    await Promise.race([Promise.all([...neu.querySelectorAll('img')].map(b => b.decode().catch(() => {}))), new Promise(f => setTimeout(f, 900))]);
    const e = $('#buehne'); if (!e || cred !== lauf || cred.i !== n + 1) return; delete last.buehne;
    const alt = e.querySelector('.akt'), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches; document.querySelectorAll('.abgang').forEach(a => a.remove());
    if (alt && !ruhig) { const w = document.createElement('div'); w.className = 'abgang'; const q = e.getBoundingClientRect(); w.style.cssText = `left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px;font-size:${e.style.fontSize}`; w.append(alt); document.body.append(w); setTimeout(() => w.remove(), 2250); }
    $('#ziege').classList.toggle('klein', n >= S.length - 2); e.replaceChildren(neu); passe(); if (alt && !ruhig) neu.classList.add('rein'); if (n) T.applaus(n === S.length - 2 ? 5 : 2.4); if (n === S.length - 2) T.ziege();
    cred.t = cred.i < S.length ? setTimeout(show, n ? 10500 : 5500) : 0;
  };
  cred.show = show; show();
}

/* ---------- Eingaben ---------- */
const val = id => (document.getElementById(id)?.value || '').trim();
async function enter() {
  const name = val('name'); if (!name) return toast('Bitte gib deinen Namen ein.'); ui.name = name; const ph = ui.photo; store('ich', { ...(store('ich') || {}), n: name });
  if (await send({ a: 'join', name }) && ph && V?.me) await send({ a: 'setphoto', data: ph });
}
const A = {
  retry: () => sync(true), home, enter, resume: () => { const l = store('last'); if (!l) return home(); code = l.code; role = l.role; tok = role === 'board' ? '' : myTok(); connect(); },
  joincode: () => { const c = val('code').toUpperCase(); if (c.length !== 6) return toast('Der Code hat sechs Zeichen.'); code = c; role = 'ich'; tok = myTok(); connect(); },
  boardcode: () => { const c = val('code').toUpperCase(); if (c.length !== 6) return toast('Gib zuerst den Code ein.'); T.start(); code = c; role = 'board'; tok = ''; connect(); },
  create: async () => { if (busy) return; busy = true; const t = token(); try { tok = t; code = null; const j = await api({ a: 'create', used: store('used') || [] }); code = j.code; const a = store('tok') || {}; a[code] = t; store('tok', a); role = 'ich'; busy = false; const c = store('cfg'); if (c) await api({ a: 'host', do: 'cfg', cfg: { ...c, opt: { ...CFG().opt, ...c.opt } } }).catch(() => {}); connect(); } catch (e) { toast(e.message); } finally { busy = false; } },
  uebern: async () => { if (ui.sure !== 'uebern') { ui.sure = 'uebern'; return render(V); } ui.sure = null; if (await send({ a: 'act', do: 'uebernehmen' })) toast('Du leitest jetzt. Die Knöpfe sind unten.'); },
  snap: () => kamera(true), gal: () => kamera(false), nophoto: () => { ui.photo = null; ui.name = val('name') || ui.name; const i = store('ich') || {}; delete i.photo; store('ich', i); render(V); }, back: v => send({ a: 'join', back: v }),
  nichtmit: () => { ui.nichtmit = true; render(V); }, domit: () => { ui.nichtmit = false; render(V); }, boardlink: () => { ui.d = 'bildschirm'; render(V); },
  d: v => { ui.d = v; ui.sure = null; render(V); }, d2: () => { if (!T.isOn()) { T.start(); T.glocke(); delete last.kopf; render(V); } else tonDlg(); }, dzu: () => { dlg.close(); },
  h: v => host(v, ['next', 'force'].includes(v) ? { rd: V.rd } : {}), hz: async v => { ui.d = null; dlg.close(); if (await host(v) && v === 'undo') toast('Einen Schritt zurückgegangen'); },
  claim: (v, e) => host('claim', { id: v, ok: !!e.dataset.ok }), eig: (v, e) => host('eig', { id: v, ok: !!e.dataset.ok }),
  vote: async v => { if (await act('vote', { t: v })) { ui.aendern = false; render(V); } }, aendern: () => { ui.aendern = true; render(V); }, sure: v => { ui.sure = v || null; render(V); }, weg: () => { ui.sure = null; act('weg', { q: V.q.id }); },
  wahl: v => V.ri === V.me?.id ? act('wahl', { id: v }) : host('for', { id: V.ri, was: 'wahl', fid: v }), stich: v => V.ri === V.me?.id ? act('stich', { t: v }) : host('stich', { t: v }),
  gest: (v, e) => e.dataset.p ? host('for', { id: e.dataset.p, was: 'gest', w: v, rd: V.rd }) : act('gest', { w: v }), raten: async v => { const n = V.me.g.hit.length, nameV = P(v).n; if (await act('raten', { t: v })) toast(V.me.g?.hit.length > n ? `Treffer! ${nameV} muss es zugeben.` : `${nameV} war es nicht.`); }, genug: () => act('genug'),
  eigen: async () => { const t = val('eig'); if (await send({ a: 'act', do: 'eigen', t })) { $('#eig').value = ''; dlg.close(); toast('Eingereicht. Danke für die Vorlage.'); } },
  fotofuer: v => kamera(false, v), ohne: async () => { const n = val('oname'); if (await host('ohne', { name: n })) { const e = $('#oname'); if (e) e.value = ''; } },
  sicher: async (v, e) => { const d = e.dataset.d, k = d + v; if (ui.sure !== k) { ui.sure = k; return render(V); } ui.sure = null; if (['ende', 'close'].includes(d)) { ui.d = null; dlg.close(); } await host(d, { id: v }); },
  fuerwen: v => { ui.fuer = v; render(V); }, fuer: async (v, e) => { const id = e.dataset.p, was = V.ph === 'vote' ? 'vote' : 'raten', n = V.fuer[id].g?.hit.length; if (!await host('for', { id, was, t: v, rd: V.rd })) return; if (was === 'vote') { ui.fuer = null; const w = V.ph === 'vote' && V.P.some(p => p.ohne && !V.fuer[p.id].vote); toast('Stimme versiegelt'); if (!w) { ui.d = null; dlg.close(); } } else { toast(V.fuer[id]?.g?.hit.length > n ? 'Treffer!' : 'Falsche Spur.'); if (!V.fuer[id]?.g?.left) { ui.d = null; dlg.close(); } } },
  fuergenug: (v, e) => { ui.d = null; dlg.close(); host('for', { id: e.dataset.p, was: 'genug' }); },
  stufe: v => cfg({ stufe: +v }), mode: v => cfg({ mode: v }), zeit: v => cfg({ zeit: +v }), ziel: v => cfg({ ziel: +v ? Math.max(1, Math.min(20, V.ziel + +v)) : 0 }), opt: (v, e) => cfg({ opt: { [v]: e.checked ? 1 : 0 } }), thema: v => cfg({ aus: V.cfg.aus.includes(v) ? V.cfg.aus.filter(x => x !== v) : [...V.cfg.aus, v] }),
  mute: () => { T.isOn() ? T.stop() : (T.start(), T.glocke()); role === 'board' ? tonDlg() : dialog(); }, full: () => { const d = document.documentElement; document.fullscreenElement ? document.exitFullscreen() : (d.requestFullscreen || d.webkitRequestFullscreen)?.call(d); },
  schau: () => { ui.schau = true; T.start(); render(V); }, dzub: () => dlg.close()
};
function tonDlg() { dlg.innerHTML = `<div>${D.ton()}</div><div class="dfuss"><button class="go" data-a="dzub">Fertig</button></div>`; if (!dlg.open) dlg.showModal(); dlg.addEventListener('close', () => { dlg.innerHTML = ''; }, { once: true }); }
const klick = e => { const b = e.target.closest('[data-a]'); if (!b) { if (role === 'board' && e.type === 'click' && V?.ph === 'auf' && !aufgedeckt() && e.target.closest('#tafel')) { api({ a: 'sofort' }).then(() => sync(true)).catch(() => {}); return; } if (cred && e.type === 'click' && e.target.closest('#buehne') && cred.i < cred.S.length) cred.show(); return; } if (b.disabled) return; if ((b.type === 'checkbox') !== (e.type === 'change')) return; A[b.dataset.a]?.(b.dataset.v, b); };
document.addEventListener('click', klick); document.addEventListener('change', klick);
document.addEventListener('input', e => { if (e.target.id === 'vm') { T.vol.music = e.target.value / 100; T.level(); } if (e.target.id === 'vf') { T.vol.fx = e.target.value / 100; T.level(); } if (e.target.id === 'name') ui.name = e.target.value; });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'code') A.joincode(); if (e.key === 'Enter' && e.target.id === 'name') enter(); });

const q = new URLSearchParams(location.search), c0 = (q.get('c') || '').toUpperCase().slice(0, 8);
if (c0) { code = c0; role = q.get('t') ? 'board' : 'ich'; tok = role === 'board' ? '' : myTok(); connect(); } else home();
