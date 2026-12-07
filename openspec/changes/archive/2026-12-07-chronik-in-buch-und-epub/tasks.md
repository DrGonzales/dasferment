# Tasks

## 1. Gemeinsame Quelle

- [x] 1.1 Chronik-Collection nach `src/lib/chronikCollection.ts` auslagern und von `src/content.config.ts` beziehen
- [x] 1.2 `src/book/content.config.ts` und `src/epub/content.config.ts` anlegen, die dieselbe Collection weiterleiten
- [x] 1.3 `src/lib/chronik.ts` liefert zusätzlich `beschreibung` und mit `chronikKennzeichnungen()` Titel und Zeitalter ohne Rendering
- [x] 1.4 Chronik-Anker (`chronikAnchor`, `chronikTeilAnchor`) als gemeinsame Quelle in `src/lib/book.ts`

## 2. Druckfassung

- [x] 2.1 Chronik-Abschnitt in `src/book/pages/index.astro` nach dem Wissen des Kapitels setzen: Kopf, Einleitung, Zeitalter mit Motiv, Nachwort
- [x] 2.2 Chronik-Einträge in das Buch-Inhaltsverzeichnis aufnehmen, Einrückung je Ebene
- [x] 2.3 Chronik-Satz in `src/book/styles/book.css`: Kopf, Zwischenüberschriften, durchfließender Text, Illustrationen in Satzspiegelbreite, Motive
- [x] 2.4 `scripts/make-pdf.mjs`: Chronik-Überschriften in den Kolumnentitel-Wähler aufnehmen und den Rezepttitel je Abschnitt zurücksetzen
- [x] 2.5 `scripts/make-pdf.mjs` und `scripts/buch-pruefen.mjs`: Bilder vor dem Umbruch auf `eager` stellen und ihr Laden abwarten
- [x] 2.6 Selektoren der Chronik-Regeln so trennen, dass `:first-of-type` und `+` nicht in derselben Regel stehen

## 3. EPUB

- [x] 3.1 `src/lib/epub.ts` ergänzt die Teileiste um Chronik-Einleitung, je Zeitalter und Nachwort
- [x] 3.2 Chronik-Blatt als Bauteil in `src/epub/components/Chronik.astro` und Anbindung in `src/epub/pages/[slug].xhtml.ts`, inklusive Pfadumformung für Markdown-Bilder
- [x] 3.3 `Rahmen.astro` um eine zweite Überschrift ergänzen, damit die Blätter nicht von `h1` auf `h3` springen
- [x] 3.4 Kennung in `src/epub/pages/epub-manifest.json.ts` mit der neuen Teileiste füllen
- [x] 3.5 Chronik-Styles in `src/epub/styles/epub.css` ohne CSS-Variablen
- [x] 3.6 `src/epub/bilddienst.mjs` und `astro.epub.config.mjs`: ohne Formatangabe PNG statt WebP
- [x] 3.7 `scripts/make-epub.mjs`: `loading` und `decoding` an Bildern beim Überführen nach XHTML entfernen
- [x] 3.8 Chronik-Illustrationen auf ASCII-Dateinamen umbenennen und die Markdown-Verweise nachziehen

## 4. Regeln und Pläne

- [x] 4.1 `AGENTS.md`: Chronik in allen drei Ausgaben, Projektstruktur, Buch- und EPUB-Abschnitte, Umfangszahlen
- [x] 4.2 `docs/buchdruck-plan.md`: neue Messwerte und die beiden neuen Paged.js-Fallstricke
- [x] 4.3 Skill `buch-umbruch`: Fallstricke, Chronik-Abschnitt und Eingrenzen eines hängenden Umbruchs
- [x] 4.4 `docs/chronik-review.md` auf den neuen Stand setzen

## 5. Prüfen

- [x] 5.1 `npm run build` läuft durch, Website bleibt bei 195 Seiten
- [x] 5.2 `npm run make:pdf` und `npm run check:book` sind grün, 192 Seiten im PDF
- [x] 5.3 `npm run make:epub` und `npm run check:epub` sind grün, 109 Blätter, epubcheck ohne Fehler
- [x] 5.4 `npm run check` als Gesamtlauf
- [x] 5.5 `npx @fission-ai/openspec@latest validate --all --strict --no-color`
