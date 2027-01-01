// Kopiert die Spieldateien zur Server-Function, ohne Kommentarzeilen und ohne Texte, die nur die Oberfläche braucht.
// Aufruf im Hauptordner: node supabase/packen.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const Z = 'supabase/functions/schuldig/';
for (const f of ['dienst.js', 'engine.js', 'texte.js', 'fragen.js']) {
  let s = readFileSync(f, 'utf8').split('\n').filter(z => z.trim() && !/^\s*(\/\/|\/\*.*\*\/\s*$)/.test(z)).map(z => z.replace(/(;|\{|\}) \/\/ .*$/, '$1')).join('\n') + '\n';
  if (f === 'texte.js') s = s.split('\n').filter(z => /^export const (STRAFEN|NACHFRAGEN) /.test(z)).join('\n') + '\n';
  writeFileSync(Z + f, s);
}
