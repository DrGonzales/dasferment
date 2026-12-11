# Tasks

## 1. Lese-Skala

- [x] 1.1 `body` erhält `font-size: clamp(1.0625rem, 0.4vw + 1rem, 1.2rem)`; mit Puppeteer auf einer Prosa-Seite (z. B. `/impressum/`) die berechnete Fließtextgröße bei 320 und 1440 px messen und mindestens 17 px bestätigen.
- [x] 1.2 Die Lesetexte `.landing-intro > p`, `.prose-intro__lead`, `.prose-section p`, `.knowledge-entry__intro`, `.knowledge-entry__section p`, `.knowledge-entry__section ul`, `.chronik-prose`, `.chapter-intro__lead`, `.hero__lead` auf dieselbe Clamp-Skala setzen und die mobile Verkleinerung `.prose-section p` entfernen; berechnete Größen auf Wissen, Chronik, Kapitel und Startseite bei 320 und 1440 px messen und mindestens 17 px bestätigen.

## 2. Einzelne Lese- und Formulartexte

- [x] 2.1 `.knowledge-table table` auf 1,0625 rem setzen und `overflow-x: auto` behalten; auf einer Wissensseite mit Tabelle bei 320 px prüfen, dass die Tabelle intern scrollbar ist, die Seite aber nicht horizontal scrollt.
- [x] 2.2 `.contact-field input/textarea` auf 1,0625 rem und `.contact-form__hint` mit Mindestgröße 1,0625 rem setzen; auf `/kontakt/` bei 320 px die Feldgröße messen und kein horizontales Scrollen bestätigen.
- [x] 2.3 `.codex-note p` und den Chronik-Hervorhebungsabsatz auf 1,1 rem, `.chronik__subtitle` mit Mindestgröße 1 rem setzen; berechnete Größen auf Startseite und Chronik bei 320 px messen.

## 3. Labels

- [x] 3.1 `.eyebrow`, `.codex-note__source`, `.knowledge-index__label`, `.knowledge-index a span`, `.knowledge-group__head p`, `.knowledge-table thead th`, `.contact-field label` sowie die Mindestwerte von `.download__label` und `.download__note` auf 0,75 rem setzen; `.knowledge-index a` auf 1 rem, `.knowledge-table caption` auf 1 rem, `.knowledge-table figcaption` auf 0,9 rem; berechnete Größen bei 320 und 1440 px messen und mindestens 12 px bestätigen.
- [x] 3.2 Bestätigen, dass Navigation (`.site-nav`, `.chapter-nav`), Kopf-Notiz und Karten-Chrome ihre Größen behalten; per Suche die unveränderten Regeln prüfen.

## 4. Dokumentation

- [x] 4.1 Die Lesbarkeitsregel in `AGENTS.md` von „Rezeptseite“ auf „alle Inhaltsseiten“ erweitern und die Ausnahmen (Navigation, Karten-Chrome, Buch/EPUB) nennen; Text gegen das Stylesheet prüfen.

## 5. Integration und Verifikation

- [x] 5.1 `npm run build` ausführen und 195 Seiten bestätigen; keine doppelten `id`-Attribute und keine toten Sprungmarken auf den geänderten Seitentypen.
- [x] 5.2 `npm run check` vollständig ausführen und grüne Ergebnisse bestätigen; Buch- und EPUB-Ausgabe bleiben unverändert.
- [x] 5.3 Eine Messung über Start-, Kategorien-, Wissens-, Chronik-, Kapitel-, Buch-, Kontakt- und Impressum-Seite bei 320, 768 und 1440 px durchführen: Lese-Fließtext ≥ 17 px, Labels ≥ 12 px, kein horizontales Scrollen; Messwerte und Auffälligkeiten im Change festhalten.

## Workflow follow-up

- Zuerst `rezeptseite-feinschliff` und `wissen-detail-link-entfernen` archivieren, danach diesen Change, damit die erweiterte Lesbarkeitsanforderung zuletzt gilt.
