# Tasks

## 1. Umsetzung

- [x] 1.1 Die sieben neuen Chronik-Illustrationen unter `src/pic/chronic/lactation/` mit sharp auf 1024 px Breite skalieren, Seitenverhältnis beibehalten, PNG erhalten.
- [x] 1.2 In `src/styles/global.css` die Chronik-Illustrationen im Lesetext horizontal mittig ausrichten (`margin-inline: auto`), die Breitenbegrenzung bleibt.
- [x] 1.3 In `src/book/styles/book.css` die Chronik-Illustrationen im Satzspiegel mittig ausrichten, die volle Satzspiegelbreite bleibt.
- [x] 1.4 In `src/epub/styles/epub.css` die Chronik-Illustrationen in der Spalte mittig ausrichten, die Spaltenbreite bleibt.

## 2. Verifikation

- [x] 2.1 `npx @fission-ai/openspec@latest validate --all --strict --no-color` läuft fehlerfrei.
- [x] 2.2 `npm run check` läuft durch: Website, Buch, PDF, Buchprüfung, EPUB und EPUB-Prüfung.
- [x] 2.3 Stichprobe im Build: Die Bilddateien sind 1024 px breit, die Website zeigt die Illustration mittig, und im PDF füllt sie die Satzspiegelbreite mittig.
