# Design

## Context

Siehe `proposal.md` für Anlass und Umfang. Der heutige Zustand der Rezeptseite erklärt die Entscheidungen:

- Der sachliche Titel steht bereits als `<h1>`, ist aber klein und kursiv gesetzt (rund 15–18 px), während der Kodex-Titel mit `clamp(1.3rem, 2.4vw, 2.4rem)` die visuell führende Zeile bildet. Die verwandten Rezepte kehren das Verhältnis um: Kodex-Titel rund 16–19 px, sachlicher Titel 12,5 px.
- Die Karte der Wissensverweise nutzt dieselben zwei Textrollen, führt aber den Wissenstitel oben und die Kategorie unten. Eine reine CSS-Umkehrung der beiden Rollen würde die Wissenskarten falsch drehen.
- Zutaten stehen bei 0,95 rem (15,2 px), Schritte bei 1 rem (16 px). Labels liegen zwischen 0,62 und 0,78 rem (9,9–12,5 px).
- Gemessene Kontraste auf `--paper` / `--paper-light` / `--paper-deep`: `--ink-soft` 5,90 / 6,45 / 5,01, `--ink-faint` 5,32 / 5,81 / 4,51, `--gold` 3,02 / 3,30 / 2,56.
- Der Kopfbereich ist ein Grid mit `align-items: stretch`; die Tags hängen über `margin-top: auto` am unteren Rand der gestreckten Textspalte. Das Bild darf bis 28 rem breit werden.
- Der Ratschlag zentriert einen 34 rem breiten, zentrierten Zitatblock zwischen zwei 1-fr-Spalten; die Umschaltung auf eine Spalte greift bei einer Containerbreite von 55 rem.

## Goals / Non-Goals

**Goals**

- Alle Punkte des Reviews auf der Rezeptseite der Website umsetzen, ohne Rezeptdaten zu verändern.
- Die drei Ausgaben bleiben getrennt: Buch und EPUB behalten ihre Typografie.
- Die Lesbarkeit in der Küche und auf schmalen Bildschirmen messbar verbessern.

**Non-Goals**

- Der Stil der Buchmalereien und Figuren wird nicht geändert.
- Es werden keine Eckdaten wie Schwierigkeit, Menge oder Gärzeit erfunden; nur vorhandene Daten dürfen erscheinen.
- Kein clientseitiges JavaScript, keine neue Abhängigkeit, kein zweites Stylesheet.
- Keine Änderung an Buch- oder EPUB-Umbruch.

## Decisions

### 1. Titelhierarchie über Typografie, nicht über Daten

Der sachliche Titel erhält die große Display-Typografie (`clamp(1.7rem, 3vw, 2.6rem)`, Farbe `--ink`), der Kodex-Titel wird zur kursiven Unterzeile (`clamp(1rem, 1.4vw, 1.2rem)`, `--ink-soft`) ohne die bisherigen Rahmenlinien. Die bestehenden CSS-Klassen bleiben erhalten.

Für die Karten wird die Doppelrolle `__codex` / `__plain` durch `__title` (führend) und `__subtitle` (sekundär) ersetzt. Beide Kartenarten setzen darin ihre richtige Reihenfolge: Wissenskarten `info.titel` → Kategorie-Label, Rezeptkarten `entry.titel` → `entry.codex_titel`. Eine reine Änderung der Reihenfolge im Markup hätte die Wissenskarten mitgedreht.

*Verworfen:* Automatische Unterdrückung fast gleicher Titel. Eine zuverlässige Ähnlichkeitsprüfung (Enthaltensein, Wortüberlappung, Editierabstand) erkennt den konkreten Fall „Russische Gurken …“ / „Russische Gürkchen …“ nicht sicher und würde andere Rezepte falsch behandeln. Die klare Rangfolge genügt; die Daten bleiben unangetastet.

### 2. Mindestgrößen in rem, Kontrast mit Reserve

- Zutaten: `clamp(1.0625rem, 0.35vw + 1rem, 1.15rem)` (mindestens 17 px bei 16 px Basisschrift).
- Schritte: `clamp(1.0625rem, 0.4vw + 1rem, 1.2rem)`.
- Labels (Kodex-Kicker, Abschnitts-Kicker, Tags, Bildunterschrift, Brotkrümel, Karten-Unterzeile): mindestens `0.75rem` (12 px).
- `--ink-faint` wandert von `#6d5843` auf `#5f4a35`; damit steigt der Kontrast auf 6,60 / 7,22 / 5,61 und liegt auch auf dem dunkelsten Pergamentton über 4,5:1. Kleiner Text verwendet `--ink-soft` oder dunkler, nie `--gold`.

`rem` statt `px`, damit die Browser-Schriftgröße weiterhin skaliert und die Projektregel gegen feste Pixelwerte eingehalten wird.

*Verworfen:* Nur Zutaten und Schritte vergrößern. Das Review nennt ausdrücklich auch die blassen Labels; ohne deren Mindestgröße bliebe der wichtigste Kritikpunkt halb erledigt.

### 3. Kopfbereich: Bild begrenzen, Tags in den Fluss holen

- Grid: `minmax(0, 1fr) minmax(18rem, 24rem)`, `align-items: start`.
- Bildrahmen: `width: min(100%, 24rem)`; das `sizes`-Attribut der Rezeptabbildung wandert von `28rem` auf `24rem`, damit Browser keine zu große Datei laden.
- Tags: `margin-top: clamp(1.4rem, 3vw, 2rem)` statt `auto`; kein `padding-top` als Lückenfüller.

*Verworfen:* Zusätzliche Eckdaten im Kopfbereich. Gärzeit ließe sich aus `zubereitung` ableiten, Menge und Schwierigkeit stehen aber nicht in den Daten. Erfundene Angaben verstoßen gegen die Datenregel; die Bildverkleinerung löst den Leerraum ohne neue Inhalte.

### 4. Ratschlag: breitere, linksbündige Textspalte

- Textspalte `max-width: 44rem`, `blockquote` mit `text-align: left`; Überschrift und Ornamente bleiben zentriert.
- Portrait: `clamp(5.2rem, 9vw, 9.5rem)`; `object-fit: contain` und keine Beschneidung bleiben.
- Schwellenwert: `44rem + 2 × (9.5rem + 1.5rem) = 66rem`; die Container-Query wechselt damit bei `@container (max-width: 66rem)` auf eine Spalte mit zentriertem Portrait über dem Text.

*Verworfen:* Portrait ganz aus dem Grid nehmen und den Text links umbrechen. Das wäre ein größerer Umbau und würde die dokumentierte symmetrische Mitte aufgeben.

### 5. Ornament je Wissenskategorie

`infoKategorieOrnament(slug)` in `src/lib/infos.ts` bildet die neun bestehenden Kategorien deterministisch auf eine kleine Auswahl codex-tauglicher Zeichen ab (zum Beispiel `✦`, `❦`, `❧`) und liefert für unbekannte Kategorien ein neutrales Zeichen. Das Ornament steht als `aria-hidden="true"`-Spanne in der Karte, ohne den Linktext zu verändern. Kein Bild-Asset, keine neue Abhängigkeit.

*Verworfen:* Ein eigenes Bild je Kategorie. Das kostet Assets und Pflege, ohne mehr zu erzählen; die Karte bleibt illustrativ schlicht.

### 6. Stil der Illustrationen: bewusst unverändert

Der gemischte Stil bleibt. Als praktische Konsequenz aus dem Review kommt eine Prüfnotiz in `docs/bilderzeugung-plan.md`: Bei KI-erzeugten Motiven mit eingebetteter Schrift wird jedes Bild auf Tippfehler und Lesbarkeit geprüft, bevor es in `src/pic/` landet.

## Risks / Trade-offs

- **Längere Zutaten und Schritte erzeugen mehr Seitenhöhe** → Zeilenhöhe bei 1,5 bzw. 1,7 lassen, Abstände nicht zusätzlich vergrößern; auf 320 px prüfen.
- **Der große sachliche Titel kann bei langen Rezeptnamen umbrechen** → `overflow-wrap: anywhere` beibehalten und die längsten Titel auf 320/768/1440 px prüfen.
- **Das Abdunkeln von `--ink-faint` wirkt auf allen Seiten** → nur dunkler, nie heller; Stichproben auf Start-, Kategorien- und Wissensseite; Kontrastskript für alle drei Pergamenttöne.
- **Die Umbenennung der Kartenrollen berührt beide Kartenarten** → Wissens- und Rezeptkarten getrennt prüfen, insbesondere Reihenfolge und Linkname.
- **Der neue Schwellenwert 66 rem könnte den Text aus der Mitte schieben** → bei 66–70 rem Containerbreite messen, ob Portrait und Textblock symmetrisch bleiben.
- **Das Ornamentzeichen fehlt in einer Schrift** → nur verbreitete Zeichen verwenden und das neutrale Ersatzzeichen testen; das Ornament ist dekorativ, sein Fehlen bricht nichts.

## Migration Plan

Keine Datenmigration. Änderung betrifft nur den Website-Build; Buch und EPUB werden nicht angefasst. Rollback ist der Revert des Umsetzungscommits. Die Dokumentation in `AGENTS.md` wird im selben Change nachgezogen, damit Regel und Umsetzung nicht auseinanderlaufen.

## Open Questions

Keine.
