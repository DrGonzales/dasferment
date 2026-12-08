# Spec Delta

## MODIFIED Requirements

### Requirement: Chronik seitenweise im Buch

Die Druckfassung SHALL die Chronik als fortlaufenden Lesetext mit eigenen Überschriften setzen und ihre Bilder vollständig, unbeschnitten und horizontal mittig im Satzspiegel anzeigen. Ein Bild MUSS ohne eigenen Seitenumbruch desselben Bildes auskommen. Chronikseiten MÜSSEN in Inhalt und Lesezeichen erreichbar sein.

#### Scenario: Chronik im Inhaltsverzeichnis

- **WHEN** das fertige PDF geöffnet wird
- **THEN** nennen Inhaltsverzeichnis und Lesezeichen die Chronik und ihre Zeitalter mit den Seitenzahlen des fertigen Umbruchs

#### Scenario: Illustration im Text

- **WHEN** eine Chronikillustration im Text steht
- **THEN** erscheint sie in der vollen Satzspiegelbreite, mittig ausgerichtet, ohne Beschnitt und ohne dass ein Bild allein eine Seite füllt
