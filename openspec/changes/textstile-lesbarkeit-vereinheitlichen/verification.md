# Verifikation

Datum: 11. Dezember 2026. Messung mit Puppeteer gegen den gebauten Stand (`astro preview`), elf Seitentypen bei 320, 768 und 1440 px.

## Ergebnis

Alle geprüften Seiten erfüllen die Mindestgrößen und scrollen nicht horizontal:

| Seite | min. Lese-Fließtext | min. Label | horizontales Scrollen |
| --- | --- | --- | --- |
| Start | 17,3–17,6 px | 12 px | nein |
| Kategorien | – (nur Karten) | 12 px | nein |
| Wissen (Sammel) | 17 px | 12 px | nein |
| Wissen (Detail) | 17 px | 12 px | nein |
| Chronik | 17,3–19,2 px | 12 px | nein |
| Kapitel | 17,3–19,2 px | 12 px | nein |
| Buch | 17,3–19,2 px | 12 px | nein |
| Kontakt | 17 px | 12 px | nein |
| Impressum | 17,3–19,2 px | 12 px | nein |
| Einstieg (Ginger Bug) | 17,3–19,2 px | 12 px | nein |
| Saison | 17,3–19,2 px | 12 px | nein |

- Die Wissenstabelle behält `overflow-x: auto`; die Seite selbst scrollt bei 320 px nicht horizontal.
- Navigation (`.site-nav`, `.chapter-nav`), Kopf-Notiz und Karten-Chrome behalten ihre Größen.
- Kontrast: die abgedunkelte Tinte `--ink-faint` (6,60 / 7,22 / 5,61 auf den drei Pergamenttönen) wirkt global; alle Textfarben ≥ 4,5:1.

## Prüfläufe

- `npm run build`: 195 Seiten.
- `npm run check`: Buch 196 Druckseiten, Buchprüfung bestanden; EPUB 109 Blätter, epubcheck ohne Fehler und Warnungen.
- Buch- und EPUB-Ausgabe unverändert (eigene Stylesheets, keine Änderungen an `src/book/` oder `src/epub/`).
