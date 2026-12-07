## Why

Die Chronik wurde zunächst testweise als Abschnitt auf dem Kapitelblatt gezeigt. Dafür ist sie zu lang und zu eigenständig: Zwischen Kapitelvorstellung und Rezepten unterbricht sie den Einstieg ins Kapitel und ist nicht direkt verlinkbar. Sie braucht eine eigene Seite wie das Wissen. Außerdem sollen im Kopf keine Figurenportraits mehr stehen; die drei Zeitalter werden nur von den Motiven 7, 8 und 9 begleitet.

## What Changes

- Die Chronik zieht vom Kapitelblatt auf die eigene Route `/kapitel/<kapitel>/chronik/`.
- Die Seite folgt dem Layout der Wissensseite: eine Seitenüberschrift, Text und Einleitung links, die Sprungmarken rechts; auf schmalen Bildschirmen stehen die Sprungmarken über dem Inhalt.
- Einleitung, drei Zeitalter und Nachwort erscheinen in der im Frontmatter festgelegten Reihenfolge. Jede Sprungmarke zeigt auf einen vorhandenen Anker.
- Die drei Zeitalter werden von den Motiven 7, 8 und 9 begleitet. Die Connie- und Katze-Portraits im Kopf entfallen.
- Die Markdown-Illustrationen der Chronik werden als optimierte Bilder ausgeliefert, nicht beschnitten und mit sinnvollem Alternativtext versehen.
- Kapitelnavigation und Kapitelvorstellung verlinken die neue Seite; der Chronik-Abschnitt auf dem Kapitelblatt entfällt.
- Buch- und EPUB-Ausgabe bleiben unverändert.

## Capabilities

### New Capabilities

- `chronik`: eigene Chronik-Seite je Kapitel mit Einleitung, Zeitaltern, Nachwort, Sprungmarken und begleitenden Bildern.

### Modified Capabilities

- Keine. Die Chronik ist ein eigenständiger Baustein; Rezept-, Wissens- und Kategorieseiten bleiben unverändert.

## Impact

- Website: eine neue öffentliche URL je Kapitel mit Chronik, eine zusätzliche Sitemap-URL sowie angepasste Kapitelnavigation und Kapitelvorstellung.
- Daten: Markdown unter `src/data/<kapitel>/history/` bleibt Inhaltsquelle; Überschriftenebenen, Bildpfade und die eindeutigen Anker der „Weiterforschen“-Überschriften werden angepasst.
- Buch, PDF und EPUB: unverändert.
- Build: die Website wächst um eine Seite je Chronik-Kapitel.
