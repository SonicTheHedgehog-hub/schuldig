// Alle Fragen. Eine Zeile: Stufe | Thema | Frage | Tatbestand (steht im Urteil hinter „Schuldig:“)
// Stufe 1 = harmlos, 2 = frech, 3 = ab 18, 4 = nur lustig (Thema w), 5 = schon mal passiert (Thema s). Eigene Zeilen könnt ihr einfach dazuschreiben.
export const THEMEN = { a: 'Alltag', c: 'Charakter', e: 'Essen', h: 'Handy und Technik', g: 'Arbeit und Geld', r: 'Reisen', p: 'Party und Alkohol', l: 'Liebe und Flirten', k: 'Körper und Peinliches' };
const ROH = `
1|a|Wer findet das Auto im Parkhaus erst nach Einbruch der Dunkelheit?|Planloses Kreisen auf Ebene 3
1|a|Wer winkt zurück, obwohl gar nicht er oder sie gemeint war?|Unbefugte Annahme eines fremden Grußes
1|a|Wer drückt an jeder Tür, auf der „Ziehen“ steht?|Fortgesetzter Widerstand gegen Türen
1|a|Wer hat eine Schublade nur für Kabel, die zu nichts passen?|Illegale Kabelhaltung in Tateinheit mit Hoffnung
1|a|Wer hätte nach einer Woche Stromausfall eine eigene Regierung gegründet?|Machtergreifung bei Kerzenschein
1|a|Wer kommt mit einer Topfpflanze vom Brötchenholen zurück?|Zweckentfremdung eines Frühstücksauftrags
1|a|Wer würde dem Staubsaugerroboter einen Namen geben und sich bei ihm entschuldigen?|Emotionale Bindung an ein Haushaltsgerät
1|a|Wer baut das Regal ohne Anleitung auf und hat am Ende acht Schrauben übrig?|Fahrlässige Statik mit Restschrauben
1|a|Wer wartet an der Fußgängerampel, obwohl seit Stunden kein Auto kam?|Vorbildliches Verhalten ohne Zeugen
1|a|Wer verpasst den eigenen Wecker, weckt damit aber das ganze Haus?|Weckterror bei eigenem Tiefschlaf
1|a|Wer steht im Keller und weiß nicht mehr, warum?|Unbegründeter Aufenthalt im Untergeschoss
1|a|Wer sucht die Brille, während sie auf der Nase sitzt?|Großfahndung im eigenen Gesicht
1|a|Wer redet mit Zimmerpflanzen und ist beleidigt, wenn sie nicht wachsen?|Psychischer Druck auf einen Gummibaum
1|a|Wer hat noch nie einen Regenschirm länger als zwei Wochen besessen?|Aussetzung von Schirmen im Nahverkehr
1|c|Wer verliert beim Brettspiel und erklärt danach, dass die Regeln schlecht sind?|Nachträgliche Regelkritik aus niederen Beweggründen
1|c|Wer würde eine Quizshow gewinnen und beim Bedanken das Preisgeld vergessen?|Zurücklassen von Vermögenswerten im Studio
1|c|Wer hat für jedes Problem eine Tabelle?|Gewerbsmäßige Tabellenkalkulation
1|c|Wer kann keine fünf Minuten ein Geheimnis behalten, wenn es um ein Geschenk geht?|Vorzeitige Bescherung
1|c|Wer sagt „kurz“ und meint anderthalb Stunden?|Schwere Zeitunterschlagung
1|c|Wer würde als Geist nur Möbel um zwei Zentimeter verrücken?|Unterlassener Spuk mit System
1|c|Wer korrigiert die Rechtschreibung auf fremden Einkaufszetteln?|Eigenmächtige Kommasetzung an fremdem Gemüse
1|c|Wer lacht schon, bevor der eigene Witz fertig ist?|Selbstbelustigung vor Pointenschluss
1|c|Wer würde beim Versteckspiel gewinnen, weil alle das Suchen vergessen?|Unbemerkte Abwesenheit im Schrank
1|c|Wer entschuldigt sich bei einem Stuhl, gegen den er oder sie gelaufen ist?|Übertriebene Höflichkeit gegenüber Sitzmöbeln
1|c|Wer würde eine Zombie-Invasion verschlafen?|Dienstversäumnis beim Weltuntergang
1|c|Wer hätte im Mittelalter keine Woche überlebt?|Mangelnde Eignung für das 13. Jahrhundert
1|c|Wer würde einen Bären ausreden lassen?|Verhandlungen mit Raubtieren ohne Mandat
1|c|Wer hält einen Vortrag, obwohl die Antwort „ja“ gelautet hätte?|Überlänge durch Fachwissen
1|c|Wer würde einen Verein gründen, in dem es nur um Käse geht?|Käsefreundschaft ohne Satzung
1|c|Wer weint bei Filmen über Hunde schon im Vorspann?|Vorauseilende Rührung
1|e|Wer isst den Joghurt drei Wochen nach Ablauf und nennt es Erfahrung?|Wissentlicher Umgang mit Altjoghurt
1|e|Wer bestellt „nur einen Salat“ und isst dann bei allen mit?|Pommesentnahme unter falscher Flagge
1|e|Wer fotografiert das Essen, bis es kalt ist?|Mutwillige Abkühlung einer Mahlzeit
1|e|Wer schafft es, Nudelwasser anbrennen zu lassen?|Brandstiftung an Flüssigkeit
1|e|Wer nimmt das letzte Stück und fragt erst danach, ob es noch jemand wollte?|Rückwirkende Kuchenanfrage
1|e|Wer würzt nach, bevor er oder sie probiert hat?|Vorurteil gegen eine Suppe
1|e|Wer würde für ein gutes Käsebrötchen einen Umweg von einer Stunde fahren?|Unverhältnismäßiger Brötcheneinsatz
1|e|Wer isst nachts im Stehen vor dem offenen Kühlschrank?|Nächtlicher Übergriff auf die Aufschnittplatte
1|e|Wer hat eine Meinung zu jeder einzelnen Kartoffelsorte?|Bildung einer Knollenlobby
1|e|Wer würde in einer Kochshow schon am Dosenöffner scheitern?|Kapitulation vor einer Dose Mais
1|e|Wer sagt „ich bin satt“ und bestellt dann Nachtisch?|Falschaussage in Tateinheit mit Tiramisu
1|h|Wer verschickt Sprachnachrichten, die länger sind als ein Podcast?|Akustische Dauerbeschallung
1|h|Wer hat 14.000 ungelesene E-Mails und schläft trotzdem gut?|Gewissenlose Posteingangsführung
1|h|Wer hält das Handy beim Filmen hochkant und den Finger vor die Linse?|Vorsätzliche Daumenkinematografie
1|h|Wer spricht im Videoanruf zehn Minuten mit ausgeschaltetem Mikrofon?|Leidenschaftliches Schweigen
1|h|Wer benutzt überall dasselbe Passwort und ist stolz auf das Ausrufezeichen am Ende?|Sicherheitslücke mit Ausrufezeichen
1|h|Wer fragt „Ist das WLAN weg?“ und hat selbst den Stecker gezogen?|Sabotage der eigenen Leitung
1|h|Wer schickt eine Nachricht aus Versehen in genau die falsche Gruppe?|Zustellung an den falschen Familienzweig
1|h|Wer streitet mit dem Navi und verliert?|Beleidigung einer Satellitenstimme
1|h|Wer fährt mit einem Prozent Akku los und nennt es Freiheit?|Stromlose Selbstüberschätzung
1|h|Wer hat noch nie ein Update beim ersten Hinweis installiert?|Hartnäckiges „Später erinnern“
1|h|Wer druckt E-Mails aus, um sie zu lesen?|Papierverschwendung mit Betreffzeile
1|g|Wer sieht in jeder Besprechung beschäftigt aus und malt dabei Kästchen?|Kästchenmalerei im Dienst
1|g|Wer würde am ersten Arbeitstag versehentlich den Chef einweisen?|Einarbeitung eines Vorgesetzten
1|g|Wer kauft etwas nur, weil es reduziert ist?|Notwehr gegen Rabatte
1|g|Wer würde den Lottogewinn in eine Minigolfanlage stecken?|Kapitalvernichtung mit Windmühle
1|g|Wer teilt die Rechnung auf den Cent genau?|Erbsenzählen im Gastgewerbe
1|g|Wer hat das Fitnessstudio seit Jahren nur auf dem Kontoauszug gesehen?|Heimliche Finanzierung fremder Muskeln
1|g|Wer hat drei Geschäftsideen pro Woche und keine davon bis Freitag?|Seriengründung ohne Folgen
1|g|Wer löst mit einem Toast den Feueralarm im ganzen Büro aus?|Toasten ohne Rücksicht auf Verluste
1|g|Wer hebt jede Verpackung auf, weil man sie noch brauchen könnte?|Anlage eines Kartonlagers
1|r|Wer steht zwei Tage vor Abflug schon mit Koffer im Flur?|Verfrühte Reisebereitschaft
1|r|Wer packt für ein Wochenende drei Paar Schuhe und keine Zahnbürste ein?|Kofferführung ohne Sinn und Verstand
1|r|Wer würde im Urlaub nach zwei Tagen den Hotelgästen die Stadt erklären?|Wilde Stadtführung
1|r|Wer schläft im Auto ein, bevor man aus der Straße raus ist?|Beifahrerflucht in den Schlaf
1|r|Wer besteht auf den kürzeren Weg, der dann drei Stunden dauert?|Irreführung einer Wandergruppe
1|r|Wer reserviert um sechs Uhr früh die Liege mit dem Handtuch?|Landnahme mittels Frottee
1|r|Wer würde sich auf einer Insel mit nur einem Weg verlaufen?|Orientierungsverlust trotz fehlender Alternativen
1|r|Wer lernt für eine Woche Urlaub die Sprache und bestellt dann einen Teppich statt Suppe?|Sprachmissbrauch mit Teppichfolge
1|r|Wer bremst auf dem Beifahrersitz am stärksten mit?|Bremsen ohne Pedal
1|r|Wer steigt in den richtigen Zug, aber in die falsche Richtung?|Pünktliche Abfahrt ins Nichts
1|p|Wer geht auf jeder Party zuerst in die Küche und bleibt dort?|Dauerbesetzung einer Küche
1|p|Wer verabschiedet sich um zehn und geht um eins?|Verschleppung des eigenen Aufbruchs
1|p|Wer bestimmt die Musik, obwohl niemand gefragt hat?|Gewaltsame Übernahme der Playlist
1|p|Wer verschwindet von der Feier, ohne Tschüss zu sagen?|Unerlaubtes Entfernen vom Partyort
1|p|Wer tanzt, als würde er oder sie Wespen vertreiben?|Rhythmusloses Fuchteln in geschlossenen Räumen
1|p|Wer freundet sich auf der Feier vor allem mit dem Hund an?|Bevorzugung eines Vierbeiners
1|l|Wer würde beim ersten Treffen eine Stunde über Dämmwolle reden?|Romantikentzug durch Baustoffkunde
1|l|Wer merkt als Letzter, dass jemand mit ihm oder ihr flirtet?|Übersehen eines Zaunpfahls
1|l|Wer würde zur eigenen Hochzeit zu spät kommen?|Verspätung in eigener Sache
1|l|Wer schreibt eine Liebesnachricht und schickt sie an den Klempner?|Zärtlichkeiten gegenüber dem Handwerk
1|k|Wer niest so laut, dass die Nachbarn „Gesundheit“ rufen?|Lärmbelästigung aus der Nase
1|k|Wer stolpert auf gerader Strecke und schaut dann vorwurfsvoll den Boden an?|Falsche Verdächtigung eines Gehwegs
1|k|Wer schnarcht und behauptet, nur nachgedacht zu haben?|Nächtliches Denken in Sägewerkslautstärke
1|k|Wer schneidet sich selbst die Haare und trägt dann einen Monat Mütze?|Selbstjustiz am Pony
2|a|Wer räumt vor Besuch nicht auf, sondern schließt einfach Türen?|Beweisverschleierung im Schlafzimmer
2|a|Wer stellt sich tot, wenn es an der Tür klingelt?|Vortäuschen einer leeren Wohnung
2|a|Wer trägt dieselbe Jogginghose, bis sie von allein steht?|Haltung einer selbstständigen Hose
2|a|Wer stellt die leere Packung zurück in den Schrank?|Heimtückische Rückgabe einer leeren Packung
2|a|Wer lässt die Spülmaschine laufen, um sie nicht ausräumen zu müssen?|Verschleppung sauberen Geschirrs
2|a|Wer braucht beim Parken zwei Plätze und fünf Anläufe?|Einparken nach Gefühl
2|a|Wer kennt die Nachbarn nicht beim Namen, aber alle ihre Streitthemen?|Wandhorchen mit Fachkenntnis
2|a|Wer würde einen Umzug wegen „Rücken“ absagen und abends tanzen gehen?|Wundersame Heilung nach Umzugsende
2|a|Wer gießt die Pflanzen der Nachbarn erst eine Stunde vor deren Rückkehr?|Panikbewässerung
2|a|Wer hat die ekligste Tasse im Büro und verteidigt sie?|Zucht neuen Lebens in einer Kaffeetasse
2|c|Wer sagt „ich will ja nichts sagen“ und redet dann zwanzig Minuten?|Ankündigung mit anschließendem Gegenteil
2|c|Wer würde für Applaus so ziemlich alles tun?|Beifallserschleichung
2|c|Wer hat immer recht, auch wenn er oder sie falschliegt?|Rechthaberei im fortgeschrittenen Stadium
2|c|Wer würde beim Lästern erwischt werden, weil die Person danebensteht?|Lästern im Beisein des Geschädigten
2|c|Wer ist beleidigt, sagt aber dreimal „Nein, alles gut“?|Schmollen unter Verschweigen der Gründe
2|c|Wer nimmt einen guten Rat an und macht dann das genaue Gegenteil?|Vorsätzliche Beratungsresistenz
2|c|Wer erzählt dieselbe Geschichte, nur mit jedem Mal größerem Fisch?|Unerlaubtes Wachstum eines Fisches
2|c|Wer schleimt am elegantesten?|Glättung von Vorgesetzten
2|c|Wer würde beim Untergang der Titanic noch das Buffet bewerten?|Sterneabzug in Seenot
2|c|Wer würde in einer Reality-Show als Erstes eine Tasse werfen?|Fliegendes Geschirr zur Hauptsendezeit
2|c|Wer schiebt die Schuld auf den Hund, obwohl es keinen Hund gibt?|Belastung eines erfundenen Tieres
2|c|Wer würde sich selbst zum Mitarbeiter des Monats wählen?|Wahlkampf in eigener Sache
2|c|Wer hat die schlechteste Ausrede für alles?|Ausrede ohne tragende Teile
2|c|Wer hält sich für unauffällig und ist es nie?|Tarnung mit gegenteiliger Wirkung
2|c|Wer wird im Alter der Schrecken des ganzen Pflegeheims?|Geplanter Rollator-Terror
2|c|Wer würde Freunde für einen Parkplatz verkaufen?|Freundschaftshandel in Innenstadtlage
2|c|Wer fängt Streit mit einem Selbstbedienungsautomaten an?|Beamtenbeleidigung an einem Automaten
2|e|Wer sagt „schmeckt interessant“ und füttert damit die Topfpflanze?|Entsorgung eines Auflaufs über eine Palme
2|e|Wer leckt den Deckel ab, auch im Restaurant?|Deckelpflege in der Öffentlichkeit
2|e|Wer macht heute Diät und morgen eine Ausnahme, und das seit Jahren?|Dauerausnahme in 400 Fällen
2|e|Wer kocht einmal im Jahr und verlangt dafür ein Denkmal?|Ruhmsucht mit Lasagne
2|e|Wer stopft sich am Buffet die Taschen voll?|Ausfuhr von Miniquiches
2|e|Wer isst heimlich die Süßigkeiten der Kinder und verdächtigt dann die Kinder?|Schokoladendiebstahl mit falscher Anklage
2|e|Wer riecht nach dem Döner noch drei Tage nach dem Döner?|Fortwirkende Knoblauchabgabe
2|e|Wer behauptet, scharf essen zu können, und weint dann still?|Hochstapelei mit Chili
2|h|Wer scrollt auf Instagram bis ins Jahr 2014 zurück und tippt dann aus Versehen auf „Gefällt mir“?|Spurensicherung mit Eigentor
2|h|Wer liest die Nachricht, denkt sich die Antwort und schickt sie nie ab?|Antwort nur im Kopf
2|h|Wer hat Bildschirmfotos von Chats als Beweise gesammelt?|Betrieb eines privaten Geheimdienstes
2|h|Wer telefoniert im Zug auf Lautsprecher über Privates?|Zwangsaufklärung eines Großraumwagens
2|h|Wer macht vierzig Selfies und sagt dann „Ach, nur ein Schnappschuss“?|Vortäuschung eines Schnappschusses
2|h|Wer hat den peinlichsten Suchverlauf?|Suchanfragen, die das Gericht nicht vorlesen möchte
2|h|Wer fragt eine KI um Rat und glaubt trotzdem dem Horoskop?|Doppelte Beweisführung ohne Beweise
2|h|Wer nimmt das Handy mit aufs Klo und kommt nach einer Stunde wieder?|Verschanzung im Sanitärbereich
2|h|Wer schreibt „Bin unterwegs“ und steht noch unter der Dusche?|Falschmeldung aus der Duschkabine
2|g|Wer meldet sich krank und postet dann ein Strandfoto?|Genesung mit Meerblick
2|g|Wer würde für 500 Euro einen Tag lang als Bratwurst arbeiten?|Käuflichkeit in Wurstform
2|g|Wer vergisst den Geldbeutel immer genau dann, wenn die Rechnung kommt?|Strategische Zahlungsunfähigkeit
2|g|Wer schuldet hier noch jemandem Geld und hofft, dass es keiner merkt?|Hoffen auf Verjährung
2|g|Wer bekommt fürs Nichtstun am besten bezahlt?|Gewinnbringendes Herumsitzen
2|g|Wer würde nach einem Lottogewinn plötzlich niemanden mehr kennen?|Gedächtnisverlust bei Kontoeingang
2|g|Wer kauft nachts um zwei Dinge, die er oder sie morgens nicht erklären kann?|Erwerb einer Popcornmaschine im Halbschlaf
2|g|Wer trägt den Wichtigtuer-Ordner durchs Büro, damit niemand Fragen stellt?|Scheinbewegung mit Aktenordner
2|g|Wer verkauft ein hässliches Geschenk online, während der Schenker mitbietet?|Weiterverkauf unter den Augen der Tante
2|r|Wer streitet im Urlaub als Erstes mit dem Reiseleiter?|Meuterei im Reisebus
2|r|Wer nimmt aus dem Hotel jedes Fläschchen Duschgel mit?|Heimführung von 34 Duschhauben
2|r|Wer kommt mit einem Sonnenbrand in Form eines T-Shirts nach Hause?|Unsachgemäßes Grillen der eigenen Person
2|r|Wer applaudiert nach der Landung und möchte den Piloten kennenlernen?|Standing Ovations für Dienst nach Vorschrift
2|r|Wer würde im Ausland wegen eines Missverständnisses mit einer Ziege verlobt werden?|Unbeabsichtigte Verlobung mit Nutztier
2|r|Wer flucht im Straßenverkehr am kreativsten?|Wortneuschöpfung im Kreisverkehr
2|r|Wer besteht auf Camping und schläft dann im Auto?|Desertion aus dem Zelt
2|p|Wer erzählt nach zwei Gläsern jedem, wie lieb er oder sie ihn hat?|Zuneigungsausbruch ab 0,5 Promille
2|p|Wer wird betrunken plötzlich Experte für Weltpolitik?|Gipfeltreffen am Tresen
2|p|Wer verliert beim Trinkspiel und behauptet, das sei Absicht gewesen?|Taktisches Verlieren ohne Taktik
2|p|Wer singt Karaoke und lässt das Mikrofon nicht mehr los?|Festhalten eines Mikrofons gegen dessen Willen
2|p|Wer schläft auf jeder Party auf den Jacken ein?|Zweckentfremdung der Garderobe
2|p|Wer bestellt um drei Uhr nachts Pizza an eine alte Adresse?|Belieferung ahnungsloser Nachmieter
2|p|Wer sagt „nur ein Bier“ und kennt am Ende den Wirt beim Vornamen?|Bruch eines Bierversprechens
2|p|Wer schreibt um drei Uhr nachts Nachrichten, die morgens niemand entziffern kann?|Verbreitung unbekannter Schriftzeichen
2|p|Wer landet auf jedem Partyfoto mit geschlossenen Augen?|Augenschluss vor laufender Kamera
2|p|Wer verkündet am Neujahrstag Vorsätze und bricht sie vor dem Mittagessen?|Vorsatzbruch noch vor dem Mittag
2|l|Wer flirtet, ohne es zu merken, und wundert sich dann?|Ahnungsloses Augenzwinkern
2|l|Wer schreibt dem oder der Ex „Alles Gute zum Geburtstag“ nur, um mal zu schauen?|Kontaktaufnahme unter Glückwunschvorwand
2|l|Wer hat die unrealistischsten Ansprüche an die große Liebe?|Anforderungsprofil ohne lebende Bewerber
2|l|Wer verliebt sich in jede Urlaubsbekanntschaft?|Serienromantik mit Halbpension
2|l|Wer würde beim ersten Treffen schon Vornamen für die Kinder vorschlagen?|Familienplanung vor der Vorspeise
2|l|Wer küsst mit offenen Augen?|Überwachung während des Kusses
2|l|Wer hat den schlechtesten Anmachspruch und benutzt ihn trotzdem?|Wiederholter Einsatz eines stumpfen Spruchs
2|l|Wer macht per Sprachnachricht Schluss?|Trennung auf doppelter Geschwindigkeit
2|l|Wer verkuppelt alle anderen und bekommt selbst nichts auf die Reihe?|Unlizenzierte Partnervermittlung
2|l|Wer stolpert auf fremden Hochzeiten garantiert in die Torte?|Totalschaden an drei Etagen Marzipan
2|k|Wer pupst im Aufzug und schaut dann als Erstes empört?|Empörung in eigener Sache
2|k|Wer singt unter der Dusche so schief, dass Fliesen fallen?|Gesang mit Sachschaden
2|k|Wer hat das peinlichste Jugendfoto?|Besitz belastenden Bildmaterials
2|k|Wer zieht den Bauch ein, sobald eine Kamera auftaucht?|Bauchunterschlagung vor Zeugen
2|k|Wer hat die lautesten Socken, geruchlich gesehen?|Geruchliche Ruhestörung
2|k|Wer verbringt länger im Bad als alle anderen zusammen?|Blockade eines Badezimmers
2|k|Wer rülpst und schaut stolz in die Runde?|Verdauungsmeldung ohne Anlass
2|k|Wer googelt ein Kratzen im Hals und schreibt danach sein Testament?|Eigendiagnose mit Erbfolge
2|k|Wer hat schon einmal den ganzen Tag mit offenem Hosenstall Eindruck gemacht?|Tag der offenen Hose
2|k|Wer macht im Fitnessstudio die lautesten Geräusche bei den kleinsten Hanteln?|Stöhnen in grobem Missverhältnis zum Gewicht
3|a|Wer läuft zu Hause nackt herum und vergisst die Vorhänge?|Kostenlose Vorstellung für die Nachbarschaft
3|a|Wer hat etwas im Nachttisch, das der Besuch besser nicht findet?|Unzureichende Sicherung eines Nachttischs
3|a|Wer öffnet dem Paketboten in einem Zustand, den er nie vergisst?|Verblüffung eines Zustellers im Bademantel
3|a|Wer hat die dünnsten Wände und das lauteste Liebesleben?|Unfreiwillige Hörspiele für das ganze Haus
3|a|Wer trägt heute mit der größten Wahrscheinlichkeit keine Unterwäsche?|Fehlender Unterbau
3|c|Wer kann bei keinem Satz mit „Stange“ ernst bleiben?|Kopfkino ohne Altersfreigabe
3|c|Wer tut ganz brav und hat die schmutzigste Fantasie?|Unschuldsmiene mit doppeltem Boden
3|c|Wer wird bei schmutzigen Witzen rot und erzählt dann den schlimmsten?|Erröten zur Tarnung
3|c|Wer würde sich für Geld nackt malen lassen und dann über die Pose streiten?|Aktmodell mit Mitspracherecht
3|c|Wer würde im FKK-Urlaub nach zehn Minuten den Vorsitz übernehmen?|Vereinsmeierei ohne Hose
3|c|Wer macht aus jedem Gemüse einen schmutzigen Witz?|Rufschädigung einer Zucchini
3|c|Wer würde einen erotischen Roman schreiben, in dem hauptsächlich gegrillt wird?|Erotik mit zu viel Holzkohle
3|e|Wer hat Schlagsahne schon zweckentfremdet?|Sahne ohne Kuchen
3|e|Wer hat schon einmal nackt gekocht und es beim Speck bereut?|Speckbraten ohne Schutzkleidung
3|e|Wer unterbricht das Liebesspiel, weil die Pizza da ist?|Abbruch zugunsten einer Salamipizza
3|h|Wer hat schon einmal ein freizügiges Foto an die falsche Person geschickt?|Aktversand an die Hausverwaltung
3|h|Wer löscht den Suchverlauf, bevor jemand ans Handy darf?|Nächtliche Aktenvernichtung
3|h|Wer hätte das schlimmste Dating-Profil mit Fisch in der Hand?|Brautschau mit Karpfen
3|h|Wer wischt beim Dating nur nach rechts, aus Höflichkeit?|Wahllose Zustimmung mit dem Daumen
3|h|Wer verwechselt beim Sexting die Autokorrektur mit dem Vorspiel?|Erotischer Totalausfall durch Autokorrektur
3|h|Wer verbindet das Handy mit dem falschen Lautsprecher, während ein eindeutiger Film läuft?|Beschallung einer Kaffeerunde
3|h|Wer hat Bilder auf dem Handy, bei denen man bitte nicht weiterwischt?|Wischgefahr im Fotoalbum
3|g|Wer hatte schon einmal ein Auge auf jemanden im Büro geworfen und es nicht zurückbekommen?|Verlust eines Auges in der Buchhaltung
3|g|Wer würde für eine Million einen Tag lang nackt Pakete ausliefern?|Zustellung ohne Verpackung
3|g|Wer hätte als Stripper den lustigsten Auftritt?|Entkleidung mit Lachgarantie
3|g|Wer würde auf der Weihnachtsfeier im Kopierraum erwischt werden?|Missbrauch eines Kopierers für Hinterteile
3|r|Wer hatte schon Sex im Zelt und hielt es für schalldicht?|Beschallung eines Campingplatzes
3|r|Wer springt nachts nackt in den See und findet danach die Kleidung nicht?|Verlust sämtlicher Textilien am Ufer
3|r|Wer würde im Hotel den Zimmerservice in einem ungünstigen Moment hereinrufen?|Herein! zur falschen Zeit
3|r|Wer läuft am FKK-Strand als Einziger mit Socken herum?|Verstoß gegen die Nacktordnung in Tennissocken
3|r|Wer hätte gern Sex am Strand, bis der Sand kommt?|Romantik mit Peelingeffekt
3|r|Wer hat die meisten Geschichten aus Hotelzimmern, die nicht erzählt werden?|Aussageverweigerung zu Zimmer 214
3|p|Wer wacht nach der Party neben einem Verkehrshütchen auf und weiß nicht, wieso?|Übernachtung mit Baustellenbedarf
3|p|Wer zieht sich betrunken als Erstes aus?|Textilverlust ab Runde drei
3|p|Wer knutscht auf der Party mit der falschen Person und merkt es am nächsten Tag?|Knutschen ohne Personenkontrolle
3|p|Wer schreibt betrunken der Ex oder dem Ex „Schläfst du schon?“?|Nächtliche Ruhestörung einer alten Flamme
3|p|Wer tanzt nach drei Gläsern an allem, was senkrecht steht?|Belästigung einer Stehlampe
3|p|Wer schlägt als Erstes Strip-Poker vor, ohne Poker zu können?|Entblößung mangels Regelkenntnis
3|p|Wer bringt vom Junggesellenabschied eine Tätowierung mit Schreibfehler mit?|Rechtschreibfehler unter der Haut
3|p|Wer küsst um Mitternacht die nächstbeste Person?|Feuerwerk ohne Mindestabstand
3|l|Wer hatte das peinlichste erste Mal und lacht heute darüber?|Uraufführung mit Regiefehlern
3|l|Wer ruft im Bett einen falschen Namen und versucht, daraus ein Lied zu machen?|Namensverwechslung mit Gesangseinlage
3|l|Wer schläft mittendrin ein?|Verlassen des Einsatzorts im Schlaf
3|l|Wer redet beim Sex am meisten?|Live-Kommentar ohne Sendelizenz
3|l|Wer kauft Handschellen aus Plüsch und verliert sofort den Schlüssel?|Selbstverschuldete Untersuchungshaft in Plüsch
3|l|Wer bekommt beim Vorspiel einen Lachanfall?|Lachen an unpassender Stelle
3|l|Wer hatte schon einmal etwas mit jemandem, dessen Namen er oder sie nicht mehr weiß?|Vernehmung ohne Aufnahme der Personalien
3|l|Wer macht nach dem Sex als Erstes den Kühlschrank auf?|Fluchtweg über die Küche
3|l|Wer bewertet hinterher mit Haltungsnoten?|Punktrichterei auf der Bettkante
3|l|Wer hätte die verrückteste Sammlung an Spielzeug für Erwachsene?|Lagerhaltung batteriebetriebener Güter
3|l|Wer würde im Swingerclub nur am Buffet stehen?|Besuch eines Swingerclubs wegen der Frikadellen
3|l|Wer behält dabei die Socken an?|Beischlaf in Tennissocken
3|l|Wer probiert eine neue Stellung aus und braucht danach Physiotherapie?|Akrobatik ohne Aufwärmen
3|k|Wer hat sich schon einmal an einer Stelle rasiert und es drei Tage bereut?|Rasur mit Reuefolge
3|k|Wer hat schon einmal beim Pupsen zu viel riskiert?|Riskantes Manöver mit Folgekosten
3|k|Wer reißt bei der engen Hose zuerst die Naht auf?|Materialermüdung am Gesäß
3|k|Wer hat schon in der Sauna geguckt und so getan, als wäre da eine Uhr?|Zeitansage an unpassender Körperstelle
3|k|Wer würde nackt für einen Wohltätigkeitskalender posieren, und zwar für den Januar?|Entblößung für einen guten Zweck
4|w|Wer würde in einem Duell gegen eine Gans verlieren?|Kapitulation vor Geflügel
4|w|Wer würde aus Versehen Bürgermeister eines Dorfes, in dem er oder sie nur tanken wollte?|Fahrlässige Amtsübernahme an Zapfsäule 4
4|w|Wer würde einem Navi widersprechen, bis es weint?|Seelische Zermürbung einer Computerstimme
4|w|Wer würde als Superheld nur Gurkengläser öffnen können?|Weltrettung im Rahmen der Möglichkeiten
4|w|Wer würde sich im Maisfeld verlaufen und dort eine Familie gründen?|Sesshaftigkeit zwischen Maiskolben
4|w|Wer würde eine Taube für einen Geheimagenten halten?|Falsche Enttarnung eines Vogels
4|w|Wer könnte drei Stunden über Toastbrot reden, ohne Luft zu holen?|Vortrag über Weißbrot ohne Pause
4|w|Wer würde bei einer Schatzsuche nur die Schaufel verlieren?|Verlust des einzigen Werkzeugs
4|w|Wer würde versuchen, einen Pinguin zum Einzug zu überreden?|Mietvertrag mit einem Vogel im Frack
4|w|Wer würde im Weltall zuerst nach dem WLAN-Passwort fragen?|Netzsuche in der Schwerelosigkeit
4|w|Wer würde beim Limbo gegen eine Giraffe verlieren?|Sportliche Niederlage gegen lange Hälse
4|w|Wer würde mit einer Kuh ein ernstes Gespräch führen und danach die eigene Meinung ändern?|Beeinflussung durch Rindvieh
4|w|Wer würde als Statue in der Fußgängerzone nach vier Sekunden kichern?|Lebendigkeit im Dienst
4|w|Wer würde ein Ufo nur fragen, ob es richtig parkt?|Knöllchen für Außerirdische
4|w|Wer würde einen Schneemann im Gefrierfach bis August retten?|Unterbringung eines Schneemanns neben den Erbsen
4|w|Wer würde beim Tauziehen das Seil vergessen?|Tauziehen ohne Tau
4|w|Wer würde einen Kaktus umarmen, weil er so einsam aussah?|Zuneigung mit Stachelfolge
4|w|Wer würde ein Orchester dirigieren und dabei einen Kronleuchter treffen?|Taktgefühl mit Sachschaden
4|w|Wer würde als Pirat seekrank werden, und zwar schon im Hafen?|Meuterei des eigenen Magens
4|w|Wer würde mit einem Flamingo um die bessere Körperhaltung wetteifern?|Einbeiniges Imponiergehabe
4|w|Wer würde einen Staudamm bauen, nur um den Biber zu beeindrucken?|Angeberei vor Nagetieren
4|w|Wer würde in der Drehtür eine halbe Stunde lang höflich andere vorlassen?|Höflichkeit im Kreisverkehr
4|w|Wer würde ein Märchen erzählen, in dem am Ende alle eine Steuererklärung machen?|Happy End mit Anlage N
4|w|Wer würde im Wachsfigurenkabinett jemandem die Hand schütteln und auf Antwort warten?|Einseitige Unterhaltung mit Wachs
4|w|Wer würde ein Pferd reiten und dabei rückwärts sitzen, aber behaupten, das Pferd sei falsch herum?|Verleumdung eines Pferdes
4|w|Wer würde eine Olympiamedaille gewinnen und sie für Schokolade halten?|Bissspuren an einer Goldmedaille
4|w|Wer würde die eigene Leibwache aus sieben Enten zusammenstellen?|Unterhaltung einer Schutztruppe mit Schnäbeln
4|w|Wer würde einen Roboter bauen, der nur seufzen kann?|Erschaffung künstlicher Enttäuschung
4|w|Wer würde beim Bingo gewinnen und vor Aufregung „Bohne“ rufen?|Falschruf mit Hülsenfrucht
4|w|Wer würde als Zauberer sich selbst wegzaubern und den Rückweg nicht kennen?|Verschwinden ohne Rückfahrschein
4|w|Wer würde einen Regenbogen reklamieren, weil eine Farbe fehlt?|Mängelanzeige gegen das Wetter
4|w|Wer würde ein Schlauchboot durch die Waschanlage steuern?|Seefahrt im Heißwachsprogramm
4|w|Wer würde einem Eichhörnchen Geld leihen?|Kreditvergabe gegen Nüsse
4|w|Wer würde in der Bücherei so laut flüstern, dass die Fenster vibrieren?|Flüstern über 90 Dezibel
4|w|Wer würde bei der Tortenschlacht zuerst probieren und dann werfen?|Verzehr von Munition
4|w|Wer würde einen Drachen zähmen und ihn Gerald nennen?|Verniedlichung eines Feuerspuckers
4|w|Wer würde den eigenen Schatten nach dem Weg fragen?|Auskunftsersuchen an der falschen Stelle
4|w|Wer würde eine Rolltreppe hochlaufen, die nach unten fährt, und stolz auf den Trainingseffekt sein?|Ausdauersport ohne Geländegewinn
4|w|Wer würde als Ritter in der Rüstung eine Mücke haben?|Kratzversuch durch Vollmetall
4|w|Wer würde im Zoo versehentlich für eine Attraktion gehalten?|Fütterung trotz Besucherausweis
4|w|Wer würde ein Wettrennen gegen eine Schildkröte wegen einer Brotzeit verlieren?|Pause auf der Zielgeraden
4|w|Wer würde ein Musical über Dübel schreiben?|Bühnenreife Befestigungstechnik
4|w|Wer würde einem Gartenzwerg den Rasen abtreten?|Gebietsabtretung an Tonfiguren
4|w|Wer würde mit einem Luftballon in der Hand ernsthaft auf den Abflug warten?|Startversuch ohne Flugplan
4|w|Wer würde beim Bogenschießen den Imbissstand treffen?|Volltreffer in die Currywurst
4|w|Wer würde einen Teppich fliegen wollen und vorher nach der Einparkhilfe fragen?|Sicherheitsbedenken bei fliegender Auslegeware
4|w|Wer würde einem Echo das letzte Wort lassen?|Unterlegenheit gegen sich selbst
4|w|Wer würde eine Zeitreise machen und nur das Mittagessen von gestern noch einmal essen?|Missbrauch der Raumzeit für Lasagne
4|w|Wer würde beim Topfschlagen die Lampe erwischen?|Verdunkelung mittels Kochlöffel
4|w|Wer würde ein Alpaka mit in den Aufzug nehmen und so tun, als wäre nichts?|Beförderung von Wolle im Personenaufzug
4|w|Wer würde einen Berg besteigen und oben merken, dass es der falsche ist?|Gipfelglück an falscher Stelle
4|w|Wer würde sich beim Versteckspiel hinter einer Glastür verstecken?|Durchschaubares Versteck
4|w|Wer würde als Clown vor dem eigenen Spiegelbild erschrecken?|Selbsterschreckung mit roter Nase
4|w|Wer würde eine Banane ans Ohr halten und wirklich auf jemanden warten?|Warteschleife am Südfruchttelefon
4|w|Wer würde eine Kissenschlacht mit einem Schlachtplan beginnen?|Generalstabsarbeit mit Daunen
4|w|Wer würde einen Regentanz aufführen und dann den Schirm vergessen haben?|Erfolgreiche Beschwörung ohne Vorsorge
4|w|Wer würde eine Nudel nach der anderen einzeln begrüßen?|Übertriebene Gastfreundschaft gegenüber Spaghetti
4|w|Wer würde als Wetterfrosch von der Leiter fallen und trotzdem Sonne melden?|Schönwetterbericht aus der Horizontalen
4|w|Wer würde beim Schachspiel die Pferde füttern?|Fütterung hölzerner Spielfiguren
4|w|Wer würde den Mond anrufen wollen und sich in der Vorwahl irren?|Fehlverbindung ins All
4|w|Wer würde mit einem Kürbis auf dem Kopf einkaufen gehen und sich über Blicke wundern?|Unauffälligkeit in Orange
4|w|Wer würde eine Wasserrutsche nur mit Schwimmflügeln, Helm und Testament benutzen?|Übervorsicht im Nichtschwimmerbereich
4|w|Wer würde einem Faultier Zeitmanagement beibringen wollen?|Hektik im Regenwald
4|w|Wer würde den Weihnachtsmann nach dem Kassenbon fragen?|Umtauschwunsch am Kamin
4|w|Wer würde aus einem Bällebad gerettet werden müssen?|Seenot in Plastikkugeln
4|w|Wer würde auf einer einsamen Insel zuerst eine Hausordnung schreiben?|Bürokratie unter Palmen
4|w|Wer würde einen Kuckuck in der Kuckucksuhr um Ruhe bitten?|Beschwerde beim falschen Vogel
4|w|Wer würde beim Eierlauf das Ei unterwegs aufessen?|Beweisvernichtung mit Salz
4|w|Wer würde eine Brücke bauen, die genau neben dem Fluss steht?|Trockenquerung mit Ansage
4|w|Wer würde im Kostümgeschäft erst nach zwei Stunden merken, dass der Bär ein Kunde ist?|Kaufversuch an einem Mitmenschen
4|w|Wer würde einen Kuchen backen, den man nur mit der Säge schneiden kann?|Herstellung von Baumaterial mit Puderzucker
4|w|Wer würde einem Fisch das Schwimmen erklären?|Belehrung eines Fachmanns
4|w|Wer würde in einer Ritterburg nach der Fußbodenheizung fragen?|Komfortanspruch im Burgverlies
4|w|Wer würde die Polonaise anführen und alle in die Besenkammer lotsen?|Irrführung einer Menschenschlange
4|w|Wer würde mit Taucherbrille Zwiebeln schneiden und das für völlig normal halten?|Tauchgang am Schneidebrett
4|w|Wer würde einen Papagei kaufen und nach einer Woche genauso reden wie er?|Sprachübernahme durch Federvieh
4|w|Wer würde ein Fass aufmachen, obwohl nur nach einem Glas Wasser gefragt wurde?|Fassöffnung ohne Notwendigkeit
4|w|Wer würde auf dem Karussell seekrank werden, bevor es losfährt?|Vorauseilender Drehschwindel
4|w|Wer würde den Osterhasen wegen unerlaubten Betretens des Gartens anzeigen?|Anzeige gegen einen Saisonarbeiter
4|w|Wer würde einen Kopfstand machen und von dort aus eine Pizza bestellen?|Bestellung mit Blut im Kopf
4|w|Wer würde beim Armdrücken gegen ein Eichhörnchen schummeln?|Unsportlichkeit gegenüber Kleinsäugern
4|w|Wer würde von einer Entenfamilie adoptiert werden und das erst im Herbst merken?|Mitflug nach Süden ohne Ticket
4|w|Wer würde in einer Schlägerei mit einem Schwan die Polizei rufen und dann selbst verwarnt werden?|Provokation eines Schwans
4|w|Wer würde einem Waschbären die Wohnung zeigen und einen Mietvertrag unterschreiben lassen?|Untervermietung an Maskierte
4|w|Wer würde sich mit einem Hahn um die Weckzeit streiten und verlieren?|Tarifkonflikt im Morgengrauen
4|w|Wer würde eine Ziege zum Scheidungsanwalt schicken?|Mandat für ein Nutztier
4|w|Wer würde beim Kuhschubsen von der Kuh geschubst werden?|Niederlage im Erstkontakt
4|w|Wer würde ein Kamel rückwärts einparken?|Wüstenmanöver ohne Rückspiegel
4|w|Wer würde von einem Igel ausgeraubt werden und ihm noch Trinkgeld geben?|Entgegenkommen gegenüber Stachelträgern
4|w|Wer würde einen Wal anschreien, weil er zu laut ist?|Ruhestörung unter Wasser mit umgekehrter Schuldfrage
4|w|Wer würde in einem Streichelzoo gebissen werden, und zwar von der Kassiererin?|Distanzlosigkeit am Einlass
4|w|Wer würde einen Bienenschwarm mit einem Föhn beruhigen wollen?|Friedensmission mit 2000 Watt
4|w|Wer würde sich als Baum verkleiden und dann einem Hund begegnen?|Tarnung mit feuchtem Ausgang
4|w|Wer würde im Duell um zwölf Uhr mittags zuerst zu Mittag essen?|Verspätung zum eigenen Showdown
4|w|Wer würde einen Truthahn als Blindenhund ausbilden?|Fehlbesetzung im Gefieder
4|w|Wer würde bei einer Verfolgungsjagd auf einem Aufsitzmäher fliehen?|Flucht mit 6 km/h
4|w|Wer würde beim Bäcker versehentlich eine Geiselnahme auslösen, nur wegen der Aussprache von „Croissant“?|Missverständnis mit Buttergebäck
4|w|Wer würde mit einem Huhn Schach spielen und die Figuren ausgehen lassen?|Partieabbruch durch Aufpicken
4|w|Wer würde sich von einer Möwe Lebensratschläge geben lassen?|Beratung durch Pommesdiebin
4|w|Wer würde auf Außerirdische so lange einreden, dass sie ohne ihn oder sie wieder abfliegen?|Zermürbung fremder Zivilisationen
4|w|Wer würde gegen eine Drehtür boxen und nach Punkten verlieren?|Kampfgericht mit Schwung
4|w|Wer würde einem Löwen erklären, dass er auf Hafermilch umsteigen sollte?|Ernährungsberatung in Lebensgefahr
4|w|Wer würde einen Esel überholen wollen und Gegenverkehr verursachen?|Riskantes Manöver im Schritttempo
4|w|Wer würde beim Staffellauf den Stab gegen ein Baguette tauschen und gewinnen?|Zieleinlauf mit Krümelspur
4|w|Wer würde mit einer Kartoffelkanone aus Versehen den eigenen Hut treffen?|Eigenbeschuss mit Beilage
4|w|Wer würde ein Nashorn kitzeln, nur um etwas zu beweisen?|Beweisführung auf eigene Gefahr
4|w|Wer würde bei einem Kampf gegen einen Liegestuhl drei Finger und die Würde verlieren?|Unterlegenheit gegenüber Strandmöbeln
4|w|Wer würde einen Papagei verklagen, weil er die Wahrheit gesagt hat?|Maulkorbantrag gegen Federvieh
4|w|Wer würde mit einem Lama ein Wettspucken beginnen?|Herausforderung eines Profis
4|w|Wer würde im Kampf gegen ein Spannbettlaken um Hilfe rufen?|Einwicklung bei vollem Bewusstsein
5|s|Wer hat schon mal das große Geschäft im Meer erledigt?|Einleitung ohne Genehmigung in internationale Gewässer
5|s|Wer hat als Erwachsener schon mal ins Schwimmbecken gepullert?|Heimliche Erhöhung der Wassertemperatur
5|s|Wer hat schon mal unter der Dusche gepinkelt und hält das für Umweltschutz?|Wassersparen mit Eigenanteil
5|s|Wem ist schon mal ein Pups entwischt, der keiner war?|Fehleinschätzung mit Wäschefolge
5|s|Wer hat am ehesten schon mal eine fremde Toilette verstopft und ist still gegangen?|Flucht vom Tatort ohne Spülung
5|s|Wer ist schon mal zu einem fremden Auto gegangen und eingestiegen?|Platznahme neben einem Unbekannten
5|s|Wer hat schon mal jemanden umarmt, den er verwechselt hat?|Zuneigung an falscher Adresse
5|s|Wer hat schon mal so getan, als würde er telefonieren, um nicht reden zu müssen?|Scheingespräch mit der eigenen Hand
5|s|Wer hat schon mal ein Geschenk an die Person zurückverschenkt, von der es kam?|Rücksendung ohne Absicht
5|s|Wem ist am ehesten schon mal vor Publikum die Hose gerissen?|Öffnung an unvorhergesehener Stelle
5|s|Wer hat schon mal eine Nachricht über jemanden genau an diese Person geschickt?|Lästerpost mit Direktzustellung
5|s|Wer ist schon mal gegen eine Glastür gelaufen und hat dann so getan, als wäre nichts?|Stirnabdruck in Kopfhöhe
5|s|Wer hat schon mal den ganzen Tag ein Kleidungsstück falsch herum getragen?|Etikettenschau am Hals
5|s|Wer hat schon mal Hunde- oder Katzenfutter probiert?|Testessen aus dem falschen Napf
5|s|Wer hat am ehesten schon mal etwas vom Boden gegessen und laut bis fünf gezählt?|Auslegung der Fünf-Sekunden-Regel zu eigenen Gunsten
5|s|Wer ist schon mal im Kino eingeschlafen und von seinem eigenen Schnarchen aufgewacht?|Selbstweckung in Reihe sieben
5|s|Wer hat schon mal aus Versehen „Mama“ zur Lehrerin oder zum Chef gesagt?|Spontane Adoption am Arbeitsplatz
5|s|Wem ist schon mal beim Lachen Getränk aus der Nase gekommen?|Limonadenaustritt über den Dienstweg
5|s|Wer hat schon mal in einen Busch gepinkelt und dann gemerkt, dass dort jemand sitzt?|Bewässerung mit Zeugen
5|s|Wer hat am ehesten schon mal bei einer Beerdigung oder Hochzeit einen Lachanfall bekommen?|Heiterkeit am falschen Programmpunkt
5|s|Wer hat schon mal auf Mallorca etwas gekauft, das jetzt im Keller versteckt wird?|Lagerung eines Strohesels
5|s|Wer hat schon mal den Namen der Person vergessen, mit der er gerade spricht?|Gespräch mit „Na, du!“
5|s|Wer hat schon mal einen Mitarbeiter im Laden etwas gefragt, der nur ein Kunde war?|Zwangseinstellung eines Kunden
5|s|Wer saß schon mal ohne Papier auf dem Klo fest und hat improvisiert?|Notlösung mit Kassenbon
5|s|Wer hat am ehesten schon mal ein Loch in der Socke mit Filzstift auf der Haut übermalt?|Kunst am Zeh
5|s|Wer hat schon mal eine Unterhose vier Tage getragen, zwei davon auf links?|Nachhaltigkeit am falschen Ende
5|s|Wer hat schon mal laut gepupst und einen Stuhl verschoben, um das Geräusch nachzumachen?|Beweisfälschung mit Möbelstück
5|s|Wer hat schon mal versehentlich die falsche Haustür aufschließen wollen und sich über den Schlüssel beschwert?|Belagerung der Nachbarwohnung
5|s|Wer hat schon mal Shampoo gegessen, Seife probiert oder Parfüm getrunken?|Kosmetik zum Innerlichen
5|s|Wem ist am ehesten schon mal eine Möwe ans Essen gegangen?|Kampflose Übergabe eines Fischbrötchens
5|s|Wer hat schon mal im Supermarkt einen fremden Einkaufswagen mitgenommen und erst an der Kasse gestaunt?|Entführung fremder Gurken
5|s|Wer hat schon mal beim Vorstellungsgespräch etwas völlig Dummes gesagt?|Selbstbelastung im Bewerbungsverfahren
5|s|Wer hat schon mal ein Selfie aus Versehen mitten im Nasebohren verschickt?|Archäologie mit Bildnachweis
5|s|Wer ist schon mal vom Fahrrad gefallen, während es stand?|Sturz ohne Fahrtbeginn
5|s|Wer ist am ehesten schon mal nackt ausgesperrt gewesen?|Aufenthalt im Treppenhaus ohne Textilien
5|s|Wer hat schon mal einen Wecker so gehasst, dass er durchs Zimmer flog?|Flugversuch mit Schlummertaste
5|s|Wer hat schon mal zurückgewunken, obwohl die Person ein Taxi rief?|Grußannahme statt Taxi
5|s|Wer hat schon mal in der Sauna etwas gemacht, das niemand gehört haben sollte?|Aufguss ohne Kelle
5|s|Wer hat schon mal eine Wespe im Mund gehabt?|Unfreiwillige Beherbergung eines Insekts
5|s|Wer hat am ehesten schon mal ein Tier überfreundlich begrüßt und den Besitzer ignoriert?|Smalltalk nur mit dem Dackel
5|s|Wer hat schon mal eine Ausrede benutzt, in der eine erfundene Oma vorkommt?|Mehrfacher Gebrauch einer Großmutter
5|s|Wer hat schon mal Zahnpasta mit einer anderen Tube verwechselt?|Zähneputzen mit Fußcreme
5|s|Wer hat schon mal beim Yoga oder Sport laut einen fahren lassen?|Entspannung mit Begleitton
5|s|Wer hat schon mal das Handy ins Klo fallen lassen und wieder herausgeholt?|Tauchgang im Porzellanbecken
5|s|Wer ist am ehesten schon mal mit Klopapier am Schuh durch ein Restaurant gelaufen?|Festliche Schleppe aus dreilagigem Papier
5|s|Wer hat schon mal beim Flirten etwas zwischen den Zähnen gehabt, und zwar Petersilie?|Lächeln mit Beilage
5|s|Wer hat schon mal den falschen Zug genommen und es erst in einer anderen Stadt gemerkt?|Städtereise wider Willen
5|s|Wer hat schon mal in eine Umkleidekabine geschaut, die nicht leer war?|Blickkontakt in der Unterwäscheabteilung
5|s|Wer hat schon mal etwas im Internet bestellt, das in Wirklichkeit winzig war?|Kauf eines Sofas in Puppengröße
5|s|Wer hat am ehesten schon mal behauptet, ein Buch gelesen zu haben, und dann darüber diskutiert?|Literaturkritik ohne Lektüre
5|s|Wer hat schon mal nachts Angst vor dem eigenen Bademantel gehabt?|Notwehr gegen Frottee
5|s|Wer hat schon mal im falschen Hotelzimmer gestanden?|Zimmerservice wider Willen
5|s|Wer hat schon mal mit vollem Mund geniest?|Flächendeckende Verteilung eines Mittagessens
5|s|Wem hat schon mal ein Vogel auf den Kopf gemacht, kurz vor einem wichtigen Termin?|Glücksbringer in flüssiger Form
5|s|Wer hat am ehesten schon mal einen ganzen Kuchen allein gegessen und die Form versteckt?|Beseitigung einer Springform
5|s|Wer hat schon mal eine Sprachnachricht mit peinlichem Selbstgespräch verschickt?|Veröffentlichung des inneren Monologs
5|s|Wer hat schon mal den Bauch eingezogen und dadurch die Hose verloren?|Hosenverlust durch Eitelkeit
5|s|Wer hat schon mal im Meer die Badehose oder das Bikinioberteil verloren?|Textilspende an den Ozean
5|s|Wer hat schon mal eine Rolltreppe zum Stillstand gebracht?|Notbremsung mit Einkaufstüte
5|s|Wer hat am ehesten schon mal im Schlaf so laut geredet, dass jemand geantwortet hat?|Verhör im Halbschlaf
5|s|Wer hat schon mal in der Öffentlichkeit laut mitgesungen und den Kopfhörer vergessen?|Gratiskonzert in der Straßenbahn
5|s|Wer hat schon mal das Auto als gestohlen gemeldet, das nur woanders stand?|Großfahndung nach eigenem Versagen
5|s|Wer hat schon mal beim Arzt „Ihnen auch“ geantwortet, als „Gute Besserung“ kam?|Gegendiagnose an der Anmeldung
5|s|Wer hat schon mal eine Chilischote angefasst und sich danach an der falschen Stelle gekratzt?|Brandstiftung am eigenen Körper
5|s|Wer hat am ehesten schon mal ein Haar im Essen gefunden, das das eigene war, und sich beschwert?|Reklamation in eigener Sache
5|s|Wer hat schon mal beim Zelten nachts nicht weit genug vom Zelt entfernt gepinkelt?|Wassergraben um die eigene Burg
5|s|Wer hat schon mal auf einer Party das Bad zu lange blockiert und danach ein Streichholz gesucht?|Lüftungsbedarf der Stufe drei
5|s|Wer ist schon mal in einen Brunnen oder Teich gefallen?|Bad in Straßenkleidung
5|s|Wer hat schon mal eine Kontaktlinse, einen Zahn oder ein Piercing verschluckt?|Zwischenlagerung von Wertgegenständen
5|s|Wer hat am ehesten schon mal seine Haare gefärbt und danach drei Tage das Haus nicht verlassen?|Farbunfall mit Hausarrest
5|s|Wer hat schon mal den Feueralarm beim Kochen ausgelöst?|Küchenbelüftung durch die Feuerwehr
5|s|Wer hat schon mal einen Liebesbrief geschrieben, der vor anderen vorgelesen wurde?|Öffentliche Lesung wider Willen
5|s|Wer hat schon mal im Restaurant den Stuhl verfehlt?|Platznahme neben dem Platz
5|s|Wer hat schon mal irgendwo geklingelt und ist dann weggerannt, und zwar als Erwachsener?|Klingelstreich nach Ablauf der Altersgrenze
5|s|Wer hat am ehesten schon mal versucht, eine Schaufensterpuppe nach dem Weg zu fragen?|Auskunftsersuchen an Kunststoff
5|s|Wer hat schon mal die Zahnbürste von jemand anderem benutzt und nichts gesagt?|Stille Teilhaberschaft an einer Zahnbürste
5|s|Wer hat schon mal in der Videokonferenz vergessen, dass die Kamera an war?|Livesendung aus der Jogginghose
5|s|Wer hat schon mal ein Gespräch in der Nachbarkabine auf dem Klo für eine Unterhaltung mit sich gehalten?|Mitreden durch die Trennwand
5|s|Wer hat schon mal den Hund, das Fahrrad oder den ganzen Einkauf vor einem Laden vergessen?|Rückkehr mit Schweißperlen
5|s|Wer ist am ehesten schon mal beim Blutabnehmen umgekippt, bevor die Nadel da war?|Vorzeitige Bodenlage
5|s|Wer hat schon mal auf einem fremden Foto im Hintergrund etwas sehr Peinliches gemacht?|Nebenrolle mit Nachwirkung
5|s|Wer hat schon mal bei Regen die Autofenster offen gelassen und dann auf einer Tüte sitzend gearbeitet?|Feuchter Dienstantritt
5|s|Wer hat schon mal beim Kacken so lange am Handy gesessen, dass die Beine eingeschlafen sind?|Lähmung im Dienst
5|s|Wer hat schon mal eine Woche lang ein Preisschild an der Kleidung getragen?|Verkaufsangebot der eigenen Person
3|l|Wer würde beim Strippen in der Hose hängen bleiben und dabei die Torte umreißen?|Entkleidung mit Kollateralschaden
3|l|Wer würde ein Aktfoto machen und im Hintergrund wäre die Schwiegermutter?|Familienporträt ohne Absprache
3|l|Wer würde beim Sex vom eigenen Hund beobachtet werden und sich entschuldigen?|Höflichkeit gegenüber Zeugen auf vier Pfoten
3|l|Wer würde im Swingerclub zuerst die Hausordnung korrigieren?|Lektorat im Lendenschurz
3|l|Wer würde sich beim Dirty Talk in der Grammatik verlieren?|Erotik mit Konjunktivfehler
3|l|Wer würde beim Nacktbaden von einem Schwan verfolgt werden?|Flucht ohne Textil und ohne Würde
3|l|Wer würde eine Gans erschrecken, weil er oder sie nackt aus der Sauna stürmt?|Verstörung von Geflügel
3|l|Wer würde beim Rollenspiel so sehr in der Rolle bleiben, dass am Ende wirklich die Heizung repariert ist?|Handwerksleistung ohne Rechnung
3|l|Wer würde im Bett „Wie viel Uhr ist es?“ fragen, und zwar mittendrin?|Zeitnahme während der Veranstaltung
3|l|Wer würde sich mit Handschellen ans Bett fesseln und dann den Paketboten um Hilfe bitten?|Paketannahme unter erschwerten Bedingungen
3|l|Wer würde sexy Dessous verkehrt herum anziehen und trotzdem gewinnen?|Triumph auf links
3|l|Wer würde beim ersten Mal mit jemandem das Bett zum Einsturz bringen?|Statikversagen unter Belastung
3|l|Wer würde ein Kondom auspacken und erst die Anleitung vorlesen?|Lesung mit Gebrauchshinweis
3|l|Wer würde eine erotische Massage geben, nach der man zum Orthopäden muss?|Entspannung mit Überweisung
3|l|Wer würde beim Telefonsex eine Bestellung für Gyros aufgeben?|Verwechslung zweier Hotlines
3|l|Wer würde am FKK-Strand nach der Kleiderordnung fragen?|Formfrage in Abwesenheit von Stoff
3|l|Wer würde beim Knutschen Schluckauf bekommen?|Rhythmusstörung beim Mundkontakt
3|l|Wer würde einen Sexratgeber im Büro ausdrucken, und zwar auf A3?|Großformatige Weiterbildung
3|l|Wer würde im Bett nach Applaus fragen?|Zugabewunsch ohne Publikum
3|l|Wer würde im Erotikshop an der Kasse die eigene Tante treffen?|Familientreffen zwischen Plüsch und Latex
3|l|Wer hat schon mal beim Sex einen Krampf bekommen und trotzdem weitergemacht?|Heldentum mit Wadenkrampf
3|l|Wer hat schon mal jemanden mit nach Hause genommen und morgens den Namen auf der Post nachgesehen?|Ermittlungen am Briefkasten
3|l|Wer hat schon mal beim Rummachen laut gepupst und es auf das Bett geschoben?|Falschaussage gegen eine Matratze
3|l|Wer wurde als Erwachsener schon mal im ungünstigsten Moment von den Eltern erwischt?|Festnahme auf frischer Tat durch Erziehungsberechtigte`;
export const fid = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
export const FRAGEN = ROH.trim().split('\n').map(z => { const [s, k, t, d] = z.split('|'); return { s: +s, k, t, d, id: fid(t) }; });
