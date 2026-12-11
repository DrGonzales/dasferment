# Verifikation

Datum: 11. Dezember 2026. Messung mit Puppeteer gegen den gebauten Stand (`astro preview`), Rezeptseite „Russische Gurken mit Meerrettich und Johannisbeerblättern“.

## Messwerte

| Breite | Horizontales Scrollen | Zutaten | Schritte | Kodex-Kicker / Tags / Bildunterschrift | h1 / Kodex-Unterzeile | Bildbreite | Tags nach Einleitung |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 320 px | nein | 17,1 px | 17,3 px | 12 px | 27,2 / 16 px | 280 px | 22 px |
| 390 px | nein | 17,4 px | 17,6 px | 12 px | 27,2 / 16 px | 350 px | 22 px |
| 560 px | nein | 18,0 px | 18,2 px | 12 px | 27,2 / 16 px | 384 px | 22 px |
| 768 px | nein | 18,4 px | 19,1 px | 12 px | 27,2 / 16 px | 384 px | 23 px |
| 780 px | nein | 18,4 px | 19,1 px | 12 px | 27,2 / 16 px | 384 px | 23 px |
| 960 px | nein | 18,4 px | 19,2 px | 12 px | 28,8 / 16 px | 384 px | 29 px |
| 1440 px | nein | 18,4 px | 19,2 px | 12 px | 41,6 / 19,2 px | 384 px | 32 px |

- Karten-Unterzeile: 13,6 px mobil, 14,4 px Desktop.
- Ratschlag: Portrait 83 px mobil bis 130 px Desktop, Textblock bis 704 px (44 rem), Zitat linksbündig. Unterhalb von 66 rem Containerbreite steht das Portrait zentriert über dem Text.
- Ornament: 14 × 17 px, `aria-hidden="true"`, neun unterschiedliche Zeichen für die neun Kategorien plus neutrales Ersatzzeichen.
- Kontrast: `--ink-faint` 6,60 / 7,22 / 5,61 auf den drei Pergamenttönen; alle Textfarben erreichen mindestens 4,5:1.

## Prüfläufe

- `npm run build`: 195 Seiten.
- `npm run check`: Buch 196 Druckseiten, 55 stumme Bildseiten, Buchprüfung bestanden; EPUB 109 Blätter, epubcheck ohne Fehler und Warnungen.
- Alle 55 Rezeptseiten: genau ein `<h1>`, keine doppelten `id`-Attribute, keine toten Sprungmarken.
- Kopfbild: `sizes="(max-width: 488px) calc(100vw - 40px), 24rem"`.
- Kartenreihenfolge: Wissenskarten Ornament → Titel → Kategorie; Rezeptkarten Bild → sachlicher Titel → Kodex-Titel.

## Auffälligkeiten

- Auf schmalen Bildschirmen steht das Bild unter dem Kopfbereich und vor den Rezeptdaten, nicht über dem Einleitungstext. Das Szenario in der Delta-Spec wurde entsprechend präzisiert.
- Die Container-Query des Ratschlags setzte das Portrait unterhalb der Schwelle rechtsbündig statt zentriert (`justify-self: end` aus der Grundregel). In der Query steht jetzt `justify-self: center`.
