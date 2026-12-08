# Spec Delta

## MODIFIED Requirements

### Requirement: Chronik-Bilder im EPUB

Das EPUB SHALL die Illustrationen der Chronik in den Blättern ausliefern, ohne sie zu beschneiden, horizontal mittig in der Spalte ausrichten und nur die tatsächlich referenzierten Bilddateien in das Archiv aufnehmen. Die Verweise MÜSSEN aus dem Blattordner heraus auflösbar sein.

#### Scenario: Illustration in einem Chronik-Blatt

- **WHEN** ein Chronik-Blatt mit Illustration geöffnet wird
- **THEN** erscheint das Bild vollständig und mittig in Spaltenbreite, und die Datei liegt im Archiv

#### Scenario: Archiv prüfen

- **WHEN** das fertige Archiv geprüft wird
- **THEN** führt kein Bildverweis ins Leere und zeigt kein Verzeichnis auf ein fehlendes Blatt
