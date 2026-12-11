# Tasks

## 1. Schriftgrößen und Kontrast

- [x] 1.1 Zutaten und Arbeitsschritte auf mindestens 17 px anheben (rem-basiert, Zutaten `clamp(1.0625rem, 0.35vw + 1rem, 1.15rem)`, Schritte `clamp(1.0625rem, 0.4vw + 1rem, 1.2rem)`); mit Puppeteer die berechnete Schriftgröße bei 320, 768 und 1440 px messen und je mindestens 17 px bestätigen.
- [x] 1.2 Kodex-Kicker, Abschnitts-Kicker, Tags, Bildunterschrift, Brotkrümel und Karten-Unterzeile auf mindestens 0,75 rem (12 px) anheben; die berechnete Größe aller sechs Labelarten bei 320 und 1440 px messen und je mindestens 12 px bestätigen.
- [x] 1.3 `--ink-faint` auf `#5f4a35` abdunkeln und sicherstellen, dass kein kleiner Text `--gold` verwendet; mit einem Kontrastskript die Textfarben gegen alle drei Pergamenttöne prüfen und überall mindestens 4,5:1 bestätigen.
- [x] 1.4 Die neuen Mindestgrößen und die Kontrastregel in `AGENTS.md` ergänzen; Text gegen das Stylesheet abgleichen und `npm run build` fehlerfrei laufen lassen.

## 2. Titelhierarchie

- [x] 2.1 Den sachlichen Titel als große Display-Überschrift setzen (`clamp(1.7rem, 3vw, 2.6rem)`, `--ink`) und den Kodex-Titel als kursive Unterzeile (`clamp(1rem, 1.4vw, 1.2rem)`, `--ink-soft`) ohne Rahmenlinien; auf der Rezeptseite genau ein `<h1>` zählen und die längsten Rezepttitel bei 320, 768 und 1440 px ohne Überlauf prüfen.
- [x] 2.2 Die Kartenrollen `__codex`/`__plain` durch `__title`/`__subtitle` ersetzen: Wissenskarten zeigen `info.titel` groß und die Kategorie klein, Rezeptkarten den sachlichen Titel groß und den Kodex-Titel klein; im gebauten HTML beide Kartenarten auf Reihenfolge und unveränderten Linknamen prüfen.
- [x] 2.3 Die Regeln zu Titelrangfolge und Kartenreihenfolge in `AGENTS.md` an die Umsetzung anpassen; die beschriebene Reihenfolge gegen das Markup prüfen und `npm run build` ausführen.
- [x] 2.4 Titelhierarchie und Karten mit Puppeteer bei 320, 768 und 1440 px messen (Schriftgrößenverhältnis sachlicher Titel > Kodex-Titel) und die Messwerte notieren.

## 3. Kopfbereich

- [x] 3.1 Das Kopf-Grid auf `minmax(0, 1fr) minmax(18rem, 24rem)` mit `align-items: start` umstellen, den Bildrahmen auf `min(100%, 24rem)` begrenzen und `sizes` der Rezeptabbildung von `28rem` auf `24rem` ziehen; im gebauten HTML prüfen, dass `sizes` und die tatsächlich geladene Bildbreite zusammenpassen.
- [x] 3.2 Die Tags mit `margin-top: clamp(1.4rem, 3vw, 2rem)` direkt unter Einleitung und Kodex-Titel setzen statt über `margin-top: auto`; bei 320, 768 und 1440 px messen, dass zwischen letzter Textzeile und Tags kein großer Leerraum bleibt und die Tags nicht überlaufen.
- [x] 3.3 Die neue Bildbreite und die Tag-Anordnung in `AGENTS.md` dokumentieren; Text gegen die Umsetzung prüfen und `npm run build` ausführen.
- [x] 3.4 Den Kopfbereich bei 320, 390, 560, 780, 960 und 1440 px öffnen und bestätigen, dass kein horizontales Scrollen entsteht und das Bild auf schmalen Bildschirmen unter dem Kopfbereich und vor den Rezeptdaten steht.

## 4. Ratgeber

- [x] 4.1 Den Zitatblock auf 44 rem verbreitern, `blockquote` linksbündig setzen, das Portrait auf `clamp(5.2rem, 9vw, 9.5rem)` vergrößern und die Container-Query auf `66rem` anheben; prüfen, dass das Portrait unbeschnitten bleibt (`object-fit: contain`) und der Textblock bei breiten Containern horizontal mittig steht.
- [x] 4.2 Den neuen Schwellenwert und die Portraitbreite in `AGENTS.md` nachziehen (44 rem Text plus 2 × (9.5 rem Portrait + 1.5 rem Gap) = 66 rem); die Formel gegen den Stylesheet-Wert prüfen.
- [x] 4.3 Den Ratgeber bei Containerbreiten von 55, 66 und 70 rem messen: unterhalb der Schwelle Portrait zentriert über dem Text, oberhalb Portrait links neben linksbündigem Text, in beiden Fällen ohne Überlauf.

## 5. Wissenskarten und Illustrationshinweis

- [x] 5.1 `infoKategorieOrnament(slug)` in `src/lib/infos.ts` ergänzen, neun Kategorien deterministisch auf codex-taugliche Zeichen abbilden und ein neutrales Ersatzzeichen für unbekannte Kategorien vorsehen; mit einem kleinen Node-Aufruf alle neun Kategorien plus eine unbekannte auf stabile, unterschiedliche Ausgaben prüfen.
- [x] 5.2 Das Ornament als `aria-hidden="true"` in die Wissenskarten aufnehmen und gestalterisch einbinden; im gebauten HTML bestätigen, dass es für Screenreader ausgeblendet ist, der Linkname allein aus dem sichtbaren Text besteht und Rezepte ohne Wissensverweise keine leere Karte erzeugen.
- [x] 5.3 Im `docs/bilderzeugung-plan.md` eine Prüfnotiz ergänzen, dass in KI-Bildern gerenderte Schrift je Motiv auf Tippfehler und Lesbarkeit geprüft wird; die Notiz gegen den Abschnitt zur Bildabnahme prüfen.
- [x] 5.4 Die Ornamente bei 320 und 1440 px darstellen und bestätigen, dass sie die Karte nicht verschieben und alle Zeichen sichtbar rendern.

## 6. Integration und Verifikation

- [x] 6.1 `npm run build` ausführen und 195 gebaute Seiten bestätigen; auf der Rezeptseite genau ein `<h1>`, keine doppelten `id`-Attribute und keine toten Sprungmarken prüfen.
- [x] 6.2 `npm run check` vollständig ausführen und grüne Ergebnisse für Website, Buch (196 Seiten), PDF, Buchprüfung, EPUB (109 Blätter) und epubcheck bestätigen.
- [x] 6.3 Eine Mobilprüfung bei 320, 390, 560, 780 und 960 px sowie Desktop bei 1440 px durchführen: kein horizontales Scrollen, Zutaten und Schritte mindestens 17 px, Labels mindestens 12 px; Messwerte und Auffälligkeiten im Change festhalten.
- [x] 6.4 Bestätigen, dass Sitemap, Buch- und EPUB-Ausgabe unverändert bleiben: gleiche Seitenzahlen, gleiche Blattzahl und keine Änderungen an `src/book/` oder `src/epub/`.

## Workflow follow-up

- Change nach abgeschlossener Prüfung archivieren und die Delta-Specs in `openspec/specs/` übernehmen.
