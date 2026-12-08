# Proposal

## Why

Die neuen Chronik-Illustrationen des Kapitels Lactation liegen mit 1774 px über der vereinbarten Quellbreite von 1024 px. Auf der Website stehen die Chronik-Illustrationen linksbündig im Text, während die Motive der Zeitalter mittig sitzen. In Buch, PDF und EPUB sollen die Illustrationen ebenfalls ausdrücklich mittig stehen.

## What Changes

- Die sieben neuen Chronik-Illustrationen werden auf 1024 px Breite gebracht, ohne Beschnitt und ohne Änderung des Seitenverhältnisses.
- Die Chronik-Illustrationen werden auf der Website horizontal mittig innerhalb des Lesetexts ausgerichtet.
- In der Druckfassung und im EPUB werden die Chronik-Illustrationen mittig in der Satzspiegel- beziehungsweise Spaltenbreite ausgerichtet; die volle Breite bleibt erhalten.

## Capabilities

### New Capabilities

- Keine.

### Modified Capabilities

- `chronik`: Ausrichtung der Chronik-Illustrationen auf der Chronik-Seite.
- `buchausgabe`: Ausrichtung der Chronik-Illustrationen im Satzspiegel.
- `epub-ausgabe`: Ausrichtung der Chronik-Illustrationen im Blatt.

## Impact

- Daten: sieben Bilddateien unter `src/pic/chronic/lactation/` werden neu skaliert.
- Website: `src/styles/global.css` richtet die Markdown-Illustrationen der Chronik mittig aus.
- Buch und PDF: `src/book/styles/book.css` richtet die Illustrationsbilder mittig aus, die Breite bleibt der Satzspiegel.
- EPUB: `src/epub/styles/epub.css` richtet die Illustrationsbilder mittig aus, die Breite bleibt die Spalte.
- Build: Website, Buch, PDF und EPUB werden wie gewohnt neu gebaut und geprüft.
