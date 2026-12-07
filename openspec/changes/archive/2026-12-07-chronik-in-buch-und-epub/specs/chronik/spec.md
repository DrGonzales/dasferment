# Spec Delta

## ADDED Requirements

### Requirement: Chronik in allen Ausgaben

Website, Druckfassung und EPUB SHALL dieselbe Chronik eines Kapitels anzeigen: gleicher Text, gleiche Teile und gleiche Reihenfolge aus der Inhaltsquelle. Keine Ausgabe MUSS die Chronik eigenständig nacherzählen, kürzen oder umstellen.

#### Scenario: Chronik-Abschnitt ändern

- **WHEN** ein Chronik-Text in der Inhaltsquelle geändert wird
- **THEN** erscheint die Änderung nach dem jeweiligen Build in Website, Druckfassung und EPUB

#### Scenario: Kapitel ohne Chronik

- **WHEN** ein Kapitel ohne Chronik in allen drei Ausgaben gebaut wird
- **THEN** bleibt in keiner Ausgabe ein Chronik-Teil, eine Chronik-Überschrift oder ein Chronik-Verweis zurück
