# Schuldig!

Partyspiel für 3 bis 20 Personen im selben Raum. Jemand liest eine Frage vor, alle stimmen am Handy geheim ab, zu wem sie passt. Der große Bildschirm deckt die Stimmen einzeln auf und spricht das Urteil.

## So startet ihr

1. Die Leitung öffnet die Seite am Handy, tippt auf „Spiel eröffnen“ und spielt auf Wunsch selbst mit.
2. Am iPad die Seite öffnen, den Code eingeben, „Als großer Bildschirm“ antippen, Ton einschalten.
3. Alle anderen scannen den QR-Code.

## Aufbau

| Datei | Zweck |
| --- | --- |
| `fragen.js` | Alle Fragen mit Stufe, Thema und Tatbestand. Hier könnt ihr eigene ergänzen |
| `texte.js` | Strafen, Nachfragen und Sprüche im Abspann |
| `engine.js` | Alle Spielregeln |
| `dienst.js` | Verarbeitet Anfragen, prüft Rechte |
| `app.js`, `style.css` | Handy, Leitung, großer Bildschirm |
| `zeichnung.js`, `bilder.js` | Gezeichneter Saal und Ziege, eigene Hintergründe |
| `ton.js` | Geräusche und Musik |
| `supabase/` | Serverfunktion `schuldig` und Tabellen |
| `test/` | Rechentest, Probeserver, Browser-Test |

`engine.js`, `fragen.js`, `texte.js` und `dienst.js` laufen auch auf dem Server. Nach einer Änderung nach `supabase/functions/schuldig/` kopieren und die Function neu einspielen. Bei jeder Veröffentlichung `?v=N` in `index.html` erhöhen.

## Datenschutz

Wer für wen gestimmt hat, verlässt den Server nur bei einem richtigen Tipp oder wenn „Offen abstimmen“ eingeschaltet ist. Beim Beenden wird alles gelöscht, sonst automatisch nach sechs bis sieben Stunden ohne Aktivität.
