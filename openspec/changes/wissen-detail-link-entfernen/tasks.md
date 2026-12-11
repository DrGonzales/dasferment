# Tasks

## 1. Umsetzung

- [x] 1.1 Den Link „Eigene Seite ↗“ aus `src/pages/kapitel/[chapter]/wissen/index.astro` entfernen, den dann ungenutzten `infoPath`-Import und die nur dort genutzte CSS-Regel `.knowledge-entry__detail` löschen; per Suche bestätigen, dass im Quellcode kein „Eigene Seite“ und keine `.knowledge-entry__detail` mehr vorkommen.
- [x] 1.2 Die Beschreibung der Wissens-Sammelseite in `AGENTS.md` anpassen (kein „Eigene Seite“-Link mehr, Detailseiten über Rezeptkarten erreichbar); Text gegen die Umsetzung prüfen.

## 2. Verifikation

- [x] 2.1 `npm run build` ausführen und 195 Seiten bestätigen; im gebauten HTML der drei Sammelseiten keinen „Eigene Seite“-Link finden, die Detailseiten weiter vorhanden sehen und bestätigen, dass die Wissenskarten der Rezeptseiten weiterhin auf sie verlinken; keine doppelten `id`-Attribute und keine toten Sprungmarken.
- [x] 2.2 `npm run check` vollständig ausführen und grüne Ergebnisse bestätigen; Buch- und EPUB-Ausgabe bleiben unverändert.
