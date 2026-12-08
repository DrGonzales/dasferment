# Buchausgabe Specification

## Purpose

Das Buch ist eine zweite, getrennt gebaute Ausgabe aus denselben Daten. Es ändert die Regeln der Website nicht.

## Requirements

### Requirement: Getrennte Ausgabe, gemeinsame Daten

Buch und Website SHALL dieselben Inhaltsdaten lesen, aber getrennte Builds, Layout-Hüllen und Stylesheets haben.

#### Scenario: Rezept ändern

- **WHEN** ein Rezept in den Daten geändert wird
- **THEN** erscheint die Änderung nach dem jeweiligen Build in Website und Buch

### Requirement: Keine Drucklogik auf der Website

Die Website SHALL keine Druckregeln, `@page` oder Print-Stylesheet enthalten; die Seitenzahl der Website bleibt von der Buchausgabe unberührt.

#### Scenario: Buch neu bauen

- **WHEN** das Buch neu gebaut wird
- **THEN** bleibt der Website-Build unverändert

### Requirement: Ein Rezept je Blatt

Das Buch SHALL jedes Rezept auf einer eigenen Seite beginnen, mit dem Bild auf der rechten und dem Text auf der linken Seite.

#### Scenario: Langer Rezepttext

- **WHEN** ein Rezepttext länger als eine Seite ist
- **THEN** läuft er auf der nächsten Seite weiter, ohne das folgende Bild auf die linke Seite zu rücken

### Requirement: Buch-Typografie

Das Buch SHALL Maße in `pt` verwenden, auf Blocksatz verzichten und keine Media Queries oder Container Queries nutzen.

#### Scenario: Text im Buch

- **WHEN** ein Fließtext im Buch umbrochen wird
- **THEN** ist er nicht im Blocksatz und die letzte Zeile bleibt unverdehnt

### Requirement: Buchprüfung

Nach Änderungen an Daten oder Buch SHALL ein Prüfskript Umbruch, Bildseite, Textseite, Kennungen und Sprungmarken kontrollieren.

#### Scenario: Umbruch geändert

- **WHEN** sich Seitenzahlen geändert haben
- **THEN** meldet die Prüfung Abweichungen oder bestätigt den gültigen Umbruch

### Requirement: Chronik in der Druckfassung

Die Druckfassung SHALL die Chronik eines Kapitels nach dessen Rezepten und Wissen setzen, in derselben Reihenfolge der Teile wie auf der Website: Einleitung, Zeitalter, Nachwort. Fehlt die Chronik für ein Kapitel, MUSS die Druckfassung ohne sie auskommen.

#### Scenario: Kapitel mit Chronik

- **WHEN** die Druckfassung eines Kapitels mit Chronik gebaut wird
- **THEN** stehen Einleitung, alle Zeitalter in festgelegter Reihenfolge und das Nachwort nach dem Wissen des Kapitels

#### Scenario: Kapitel ohne Chronik

- **WHEN** ein Kapitel ohne hinterlegte Chronik gesetzt wird
- **THEN** ändert sich der Umfang des Kapitels nicht

### Requirement: Chronik seitenweise im Buch

Die Druckfassung SHALL die Chronik als fortlaufenden Lesetext mit eigenen Überschriften setzen und ihre Bilder vollständig, unbeschnitten und horizontal mittig im Satzspiegel anzeigen. Ein Bild MUSS ohne eigenen Seitenumbruch desselben Bildes auskommen. Chronikseiten MÜSSEN in Inhalt und Lesezeichen erreichbar sein.

#### Scenario: Chronik im Inhaltsverzeichnis

- **WHEN** das fertige PDF geöffnet wird
- **THEN** nennen Inhaltsverzeichnis und Lesezeichen die Chronik und ihre Zeitalter mit den Seitenzahlen des fertigen Umbruchs

#### Scenario: Illustration im Text

- **WHEN** eine Chronikillustration im Text steht
- **THEN** erscheint sie in der vollen Satzspiegelbreite, mittig ausgerichtet, ohne Beschnitt und ohne dass ein Bild allein eine Seite füllt

### Requirement: Kolumnentitel je Abschnitt

Der Kolumnentitel SHALL den Abschnitt nennen, in dem die Seite steht. Nach einer neuen Abschnittsüberschrift MUSS der Titel des vorherigen Rezepts zurückgesetzt sein, damit Wissens- und Chronikseiten nicht den Titel eines Rezepts tragen.

#### Scenario: Chronikseite

- **WHEN** eine Seite der Chronik betrachtet wird
- **THEN** nennt ihr Kolumnentitel die Chronik beziehungsweise das Zeitalter, nicht das letzte Rezept

#### Scenario: Wissensseite nach den Rezepten

- **WHEN** eine Seite des Wissens betrachtet wird, die auf die Rezepte folgt
- **THEN** nennt ihr Kolumnentitel die Wissensgruppe, nicht das letzte Rezept
