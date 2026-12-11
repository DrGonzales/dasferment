# Design

## Context

Siehe `proposal.md`. Die Rezeptseiten nutzen bereits Lese-Fließtext ab 17 px (`clamp(1.0625rem, …)`) und Labels ab 12 px (`0.75rem`); `--ink-faint` ist auf `#5f4a35` abgedunkelt. Die übrigen Seiten liegen darunter, zum Beispiel:

- `.prose-section p` 1 rem (16 px), mobil sogar 0,96 rem; `.prose-intro__lead`, `.chapter-intro__lead`, `.hero__lead`, `.landing-intro > p`, `.knowledge-entry__intro`, `.chronik-prose` beginnen bei 1 rem bzw. 0,95 rem.
- `.knowledge-entry__section p/ul` 0,98 rem, `.knowledge-table table` 0,92 rem, `.contact-field input/textarea` 0,98 rem.
- Labels wie `.eyebrow` 0,74 rem, `.codex-note__source` 0,66 rem, `.knowledge-index__label`/`a span`/`.knowledge-group__head p` 0,72 rem, `.knowledge-table thead th` 0,68 rem, `.contact-field label` 0,7 rem, `.download__label`/`__note` ab 0,7 rem.

Die Titelhierarchie ist auf den übrigen Seiten bereits korrekt (sachliche `<h1>` führt, Kodex-Unterzeile kleiner und kursiv); sie wird nicht angetastet.

## Goals / Non-Goals

**Goals**

- Lese-Fließtext und Labels aller Inhaltsseiten auf die Rezept-Mindestgrößen bringen.
- Kontrast ≥ 4,5:1 auch für die kleinen Texte der übrigen Seiten (die abgedunkelte Tinte wirkt bereits global).
- Kein horizontales Scrollen, keine abgeschnittenen Texte, auch bei Browserzoom.

**Non-Goals**

- Hauptnavigation (`.site-nav`), Kapitel-Navigation (`.chapter-nav`), Kopf-Notiz und Karten-Chrome (Folio, Meta, CTA) bleiben unverändert.
- Buch- und EPUB-Ausgabe, Rezeptdaten, Sitemap und clientseitiges JavaScript bleiben unverändert.
- Keine neuen Ornamente, Initialen oder Kodex-Kicker auf fremden Seiten; nur Größen und Kontrast.

## Decisions

### 1. Gemeinsame Lese-Skala über `body` plus gezielte Overrides

`body` erhält `font-size: clamp(1.0625rem, 0.4vw + 1rem, 1.2rem)` (17–19,2 px). Damit erben alle nicht ausdrücklich kleiner gesetzten Lesetexte (Prosa-Links, Einstiegs-Listen, Impressum-Adresse) die Skala. Die Lesetexte, die eine eigene Größe setzen, bekommen dieselbe Clamp-Skala ausdrücklich:

`.landing-intro > p`, `.prose-intro__lead`, `.prose-section p`, `.knowledge-entry__intro`, `.knowledge-entry__section p`, `.knowledge-entry__section ul`, `.chronik-prose`, `.chapter-intro__lead`, `.hero__lead`.

Die mobile Verkleinerung `.prose-section p { font-size: 0.96rem }` entfällt, damit die Mindestgröße auch mobil hält.

*Verworfen:* Nur `body` anheben und die expliziten Größen lassen. Dann blieben Wissen, Chronik und Prosa-Absätze unter 17 px, weil ihre eigenen Regeln die Vererbung überschreiben.

### 2. Einzelne Lese- und Formulartexte

- `.knowledge-table table` auf 1,0625 rem; die Tabelle behält ihr `overflow-x: auto`, damit breite Tabellen auf dem Handy scrollbar bleiben, statt die Seite zu sprengen.
- `.contact-field input/textarea` auf 1,0625 rem (verhindert auch das iOS-Zoom beim Fokussieren), `.contact-form__hint` mit Mindestgröße 1,0625 rem.
- `.codex-note p` und der Chronik-Hervorhebungsabsatz auf 1,1 rem; `.chronik__subtitle` mit Mindestgröße 1 rem.

### 3. Labels auf mindestens 0,75 rem

`.eyebrow`, `.codex-note__source`, `.knowledge-index__label`, `.knowledge-index a span`, `.knowledge-group__head p`, `.knowledge-table thead th`, `.contact-field label` sowie die Mindestwerte von `.download__label` und `.download__note` werden auf 0,75 rem gesetzt. `.knowledge-index a` steigt auf 1 rem, `.knowledge-table caption` auf 1 rem, `.knowledge-table figcaption` auf 0,9 rem.

Reine Ornamente (`.knowledge-entry__section li::before`, `.prose-note span`) und bereits ausreichende Labels (`.section-heading__count`, `.hero__footnote`, `.category-card__count`, `.chapter-intro__count`) bleiben.

### 4. Titelhierarchie und Farben unverändert

Die Überschriften-Rangfolge und die Farb-Tokens bleiben, wie sie sind. Die abgedunkelte Tinte wirkt über die Custom Property bereits auf allen Seiten; es wird keine weitere Farbe geändert.

## Risks / Trade-offs

- **Größere Tabelle sprengt schmale Layouts** → `overflow-x: auto` bleibt; bei 320 px prüfen, dass die Seite selbst nicht horizontal scrollt.
- **Längere Prosa erzeugt mehr Höhe** → Zeilenhöhen bleiben; Stichproben auf Wissen, Chronik und rechtlichen Seiten.
- **`body`-Skala wirkt auf unerwartete Erben** → Navigation, Karten und Buttons setzen eigene Größen und bleiben; Stichproben auf Start-, Kategorien- und Buchseite.
- **Zwei aktive Changes ändern dieselbe Anforderung** → `rezeptseite-feinschliff` und `wissen-detail-link-entfernen` werden vor diesem Change archiviert, damit die erweiterte Fassung zuletzt gilt.

## Migration Plan

Nur Website-Stylesheet und `AGENTS.md`. Kein Daten- oder Build-Wechsel. Rollback ist der Revert des Umsetzungscommits.

## Open Questions

Keine.
