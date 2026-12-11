# Proposal

## Why

Das visuelle Review der Rezeptseite vom 11. Dezember 2026 lobt Konzept, Farbwelt und Buchmalerei, nennt aber drei Schwächen, die die Benutzung erschweren: Zutaten und Arbeitsschritte sind für die Küche zu klein, die beiden Titel stehen in einer unklaren Rangfolge, und im Kopfbereich bleibt durch das hohe Bild viel Leerraum, während die Tags am unteren Rand hängen. Dazu wirken Ratschlagszitat und „Mehr dazu“-Karten enger und blasser als nötig. Die Chronik ist abgeschlossen; jetzt lohnt der Feinschliff der meistgenutzten Seite.

## What Changes

- **Lesbare Rezeptdaten:** Zutaten und Zubereitungsschritte erhalten mindestens 17 px, die kleinen Kapitälchen-, Kategorie-, Bildunterschrift- und Brotkrümellabels mindestens 12 px. Die Farbwerte für kleinen Text werden so abgedunkelt, dass die WCAG-AA-Schwelle von 4,5:1 auf allen Pergamenttönen mit Reserve erreicht wird; Gold bleibt Linien und Ornamenten vorbehalten.
- **Eindeutige Titelhierarchie:** Der sachliche Rezepttitel wird die große, führende Überschrift, der Kodex-Titel die kursiv gesetzte, kleinere Unterzeile. In den Karten der verwandten Rezepte steht derselbe sachliche Titel groß, der Kodex-Titel klein darunter. Die Wissenskarten führen ihren sachlichen Titel ebenfalls groß und die Kategorie klein darunter; dafür erhalten beide Kartenarten getrennte Rollen für Titel und Unterzeile.
- **Ausgewogener Kopfbereich:** Die Tags rücken direkt unter Einleitung und Kodex-Titel. Die Bildspalte wird schmaler begrenzt, damit Text- und Bildspalte ausgeglichen wirken und unter kurzen Einleitungen keine große leere Fläche bleibt. Es werden keine neuen Rezeptdaten wie Schwierigkeit oder Menge erfunden.
- **Ruhiger Ratschlag:** Das Zitat wird innerhalb des weiterhin mittig stehenden Bereichs linksbündig gesetzt und die Textspalte auf 44 rem verbreitert; das Portrait wächst leicht. Die Umschaltung auf eine Spalte folgt der dokumentierten Schwellenformel und steigt dadurch auf 66 rem.
- **Wiedererkennbare Wissenskarten:** Jede „Mehr dazu“-Karte erhält ein kleines, rein dekoratives Ornament, das deterministisch aus ihrer Wissenskategorie stammt und für Screenreader ausgeblendet ist.
- **Mobilansicht geprüft:** Auf 320 bis 960 px bleiben Bild, Tags, Zutaten, Schritte, Ratschlag und Karten ohne horizontales Scrollen benutzbar; die Schriftgrößen werden dort nicht wieder kleiner.
- **Nicht geändert:** Der bewusst gemischte Stil aus Buchmalerei-Rahmen und Anime-Figuren bleibt. Ergänzt wird nur eine Prüfnotiz für in Bilder gerenderte Schrift. Rezeptdaten, Buch- und EPUB-Ausgabe behalten ihre eigenen Regeln.

## Capabilities

### New Capabilities

- Keine.

### Modified Capabilities

- `rezeptseiten`: Rangfolge von sachlichem Titel und Kodex-Titel, Darstellung der verwandten Rezepte und der „Mehr dazu“-Karten sowie der Aufbau des Ratschlags ändern sich.
- `mittelalterliches-design`: Mindestgrößen und Kontrast der Fließtext- und Labeltypografie werden als Lesbarkeitsanforderung gefasst.
- `responsive-darstellung`: Der Kopfbereich mit Bild und Tags muss auch auf schmalen Bildschirmen ohne Leerraum- und Umbruchprobleme funktionieren.

## Impact

- `src/styles/global.css`: Typografie, Farbwerte, Kopfbereich, Ratschlag, Karten und Labelgrößen.
- `src/pages/kapitel/[chapter]/rezepte/[slug].astro`: Reihenfolge und Auszeichnung der Titelzeilen, Bildbreite in `sizes`, Ornament der Wissenskarten.
- `src/lib/infos.ts`: deterministische Zuordnung von Wissenskategorie zu Ornament.
- `AGENTS.md`: Regeln zu Titelhierarchie, Kartenreihenfolge, Ratschlagsbreite und Schwellenwert werden an die neue Gestaltung angepasst.
- `docs/bilderzeugung-plan.md`: Prüfnotiz für in Bilder gerenderte Schrift.
- Website-Build und Sitemap bleiben unverändert; Buch, EPUB und Rezeptdaten sind nicht betroffen.
