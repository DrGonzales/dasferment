# Spec Delta

## ADDED Requirements

### Requirement: Chronik in der Druckfassung

Die Druckfassung SHALL die Chronik eines Kapitels nach dessen Rezepten und Wissen setzen, in derselben Reihenfolge der Teile wie auf der Website: Einleitung, Zeitalter, Nachwort. Fehlt die Chronik für ein Kapitel, MUSS die Druckfassung ohne sie auskommen.

#### Scenario: Kapitel mit Chronik

- **WHEN** die Druckfassung eines Kapitels mit Chronik gebaut wird
- **THEN** stehen Einleitung, alle Zeitalter in festgelegter Reihenfolge und das Nachwort nach dem Wissen des Kapitels

#### Scenario: Kapitel ohne Chronik

- **WHEN** ein Kapitel ohne hinterlegte Chronik gesetzt wird
- **THEN** ändert sich der Umfang des Kapitels nicht

### Requirement: Chronik seitenweise im Buch

Die Druckfassung SHALL die Chronik als fortlaufenden Lesetext mit eigenen Überschriften setzen und ihre Bilder vollständig, unbeschnitten und ohne eigenen Seitenumbruch eines Bildes anzeigen. Chronikseiten MÜSSEN in Inhalt und Lesezeichen erreichbar sein.

#### Scenario: Chronik im Inhaltsverzeichnis

- **WHEN** das fertige PDF geöffnet wird
- **THEN** nennen Inhaltsverzeichnis und Lesezeichen die Chronik und ihre Zeitalter mit den Seitenzahlen des fertigen Umbruchs

#### Scenario: Illustration im Text

- **WHEN** eine Chronikillustration im Text steht
- **THEN** erscheint sie in der vollen Satzspiegelbreite, ohne Beschnitt und ohne dass ein Bild allein eine Seite füllt

### Requirement: Kolumnentitel je Abschnitt

Der Kolumnentitel SHALL den Abschnitt nennen, in dem die Seite steht. Nach einer neuen Abschnittsüberschrift MUSS der Titel des vorherigen Rezepts zurückgesetzt sein, damit Wissens- und Chronikseiten nicht den Titel eines Rezepts tragen.

#### Scenario: Chronikseite

- **WHEN** eine Seite der Chronik betrachtet wird
- **THEN** nennt ihr Kolumnentitel die Chronik beziehungsweise das Zeitalter, nicht das letzte Rezept

#### Scenario: Wissensseite nach den Rezepten

- **WHEN** eine Seite des Wissens betrachtet wird, die auf die Rezepte folgt
- **THEN** nennt ihr Kolumnentitel die Wissensgruppe, nicht das letzte Rezept
