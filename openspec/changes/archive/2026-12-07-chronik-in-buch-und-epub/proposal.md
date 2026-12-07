# Proposal

## Why

Die Chronik ist inzwischen eine eigenständige Seite der Website, fehlt aber in der Druckfassung und im EPUB. Beide Ausgaben lesen dieselben Kapitel, kennen die Chronik bisher jedoch nicht. Wer das Buch oder den Reader liest, verliert damit einen vollständigen Textteil der Website.

## What Changes

- Die Chronik erscheint zusätzlich in der Druckfassung und im EPUB, jeweils nach den Rezepten und dem Wissen ihres Kapitels.
- Einleitung, die drei Zeitalter und das Nachwort stehen in derselben Reihenfolge wie auf der Website; die Zeitalter werden von den Motiven 7, 8 und 9 begleitet.
- Die Markdown-Illustrationen der Chronik laufen in beiden Ausgaben über die Bildaufbereitung mit festen Breiten und bleiben unbeschnitten.
- Buch und EPUB erhalten Inhaltsverzeichnis- und Lesezeichen- beziehungsweise Navigations-Einträge für Chronik und Zeitalter.
- `AGENTS.md` und die Pläne in `docs/` halten fest, dass Buch und EPUB die Chronik nun lesen.

## Capabilities

### New Capabilities

- Keine.

### Modified Capabilities

- `buchausgabe`: Die Chronik wird Teil der Druckfassung und erhält eigene Seiten sowie Einträge in Inhalt und Lesezeichen.
- `epub-ausgabe`: Die Chronik wird je Abschnitt ein eigenes Blatt mit Verzeichniseintrag und eingebetteten Illustrationen.
- `chronik`: Die Chronik erscheint in allen drei Ausgaben mit derselben inhaltlichen Reihenfolge; die Website-Seite bleibt unverändert.

## Impact

- Buch: `src/book/pages/index.astro` und `src/book/styles/book.css` erhalten Chronik-Markup und -Satz; `scripts/make-pdf.mjs` und `docs/buchdruck-plan.md` werden nachgezogen.
- EPUB: `src/lib/epub.ts`, `src/epub/pages/[slug].xhtml.ts`, ein neues Chronik-Bauteil und `src/epub/styles/epub.css`; die Teileiste wächst um fünf Blätter.
- Gemeinsame Quelle: `src/lib/chronik.ts` liefert die gerenderten Inhalte auch an Buch und EPUB; `src/content.config.ts` wird für die beiden getrennten Builds erreichbar.
- Bilder: dieselben fünf Illustrationen und die Motive 7/8/9 aus `src/pic/`, ohne neue Quelldateien.
- Website: unverändert bei 195 Seiten; die fehlende `beschreibung` wird aus dem Frontmatter durchgereicht, damit die bestehende Beschreibungsregel greift.
