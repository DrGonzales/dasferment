# Chronik Specification

## Purpose

Die Chronik erzählt die Geschichte der Gemüsefermentation als eigenen, verlinkbaren Lesetext je Kapitel. Sie gliedert sich in Einleitung, Zeitalter und Nachwort, bietet eine Übersicht mit Sprungmarken und wird von ausgewählten Motiven begleitet.

## Requirements

### Requirement: Eigene Chronik-Seite je Kapitel

Die Website SHALL die Chronik eines Kapitels auf einer eigenen Seite unter `/kapitel/<kapitel>/chronik/` anzeigen, wenn für dieses Kapitel eine Chronik hinterlegt ist. Kapitel ohne Chronik MUST keine solche Seite und keinen Navigationspunkt dafür erhalten.

#### Scenario: Chronik-Seite öffnen

- **WHEN** ein Kapitel mit hinterlegter Chronik geöffnet ist und die Chronik gewählt wird
- **THEN** öffnet sich die Chronik-Seite dieses Kapitels mit ihrer eigenen Adresse

#### Scenario: Kapitel ohne Chronik

- **WHEN** ein Kapitel ohne hinterlegte Chronik geöffnet wird
- **THEN** erscheint weder ein Chronik-Link noch eine Chronik-Seite

### Requirement: Aufbau der Chronik-Seite

Die Chronik-Seite SHALL genau eine Seitenüberschrift sowie die Einleitung, die Zeitalter und das Nachwort enthalten. Die Teile MUSS sie in der im Frontmatter festgelegten Reihenfolge anzeigen.

#### Scenario: Vollständige Chronik

- **WHEN** die Chronik-Seite geöffnet wird
- **THEN** erscheinen die Einleitung, alle Zeitalter in der festgelegten Reihenfolge und das Nachwort

#### Scenario: Genau eine Seitenüberschrift

- **WHEN** die Chronik-Seite ausgeliefert wird
- **THEN** enthält sie genau eine Hauptüberschrift mit dem Chronik-Titel und die Untertitel stehen darunter

### Requirement: Zweispaltiges Layout mit Sprungmarken

Die Chronik-Seite SHALL auf breiten Bildschirmen den Text links und die Übersicht der Zeitalter rechts anzeigen. Auf schmalen Bildschirmen MUSS die Übersicht über dem Text stehen. Jede Sprungmarke MUSS auf einen vorhandenen Anker führen; doppelte Kennungen sind ein Fehler.

#### Scenario: Sprungmarke verwenden

- **WHEN** eine Sprungmarke der Übersicht ausgewählt wird
- **THEN** springt die Ansicht zum zugehörigen Zeitalter oder zum Nachwort derselben Seite

#### Scenario: Schmaler Bildschirm

- **WHEN** die Chronik-Seite auf einem schmalen Bildschirm betrachtet wird
- **THEN** stehen die Sprungmarken über dem Text und es entsteht kein horizontales Scrollen

### Requirement: Gliederung der Überschriften

Die Chronik-Seite SHALL die Überschriften hierarchisch ohne übersprungene Ebene gliedern: Seitenüberschrift, danach je Zeitalter und für das Nachwort eine zweite Ebene, darunter die Abschnitte der dritten Ebene und die „Weiterforschen“-Liste der vierten Ebene.

#### Scenario: Überschriftenhierarchie prüfen

- **WHEN** die Chronik-Seite ausgeliefert wird
- **THEN** folgt auf die Hauptüberschrift keine tiefere Ebene als die nächste Stufe, und gleichlautende Überschriften mehrerer Zeitalter erzeugen keine doppelten Kennungen

### Requirement: Bilder der Chronik

Die Chronik-Seite SHALL die Zeitalter mit dekorativen Motiven begleiten. Die Chronik-Illustrationen aus den Markdown-Quellen MUSS sie als optimierte, unbeschnittene Bilder mit Alternativtext ausliefern. Die Bilder MÜSSEN horizontal mittig im Lesetext stehen. Die Bilder MÜSSEN in mehreren Breiten mit `srcset` und `sizes` angeboten werden, sodass schmale Bildschirme nicht die volle Quellbreite laden. Figurenportraits im Kopfbereich MUST sie nicht anzeigen.

#### Scenario: Zeitalter-Motive

- **WHEN** die Zeitalter dargestellt werden
- **THEN** zeigt jedes Zeitalter genau ein dekoratives Motiv in der Reihenfolge der Zeitalter

#### Scenario: Illustrationen und Kopfbereich

- **WHEN** die Chronik-Seite betrachtet wird
- **THEN** erscheinen die Illustrationsbilder der Chronik vollständig, mit Alternativtext und ohne Portraits von Connie oder Katze im Kopfbereich

#### Scenario: Mittige Ausrichtung der Illustrationen

- **WHEN** eine Chronik-Illustration im Lesetext dargestellt wird
- **THEN** steht sie horizontal mittig im Text und wird nicht beschnitten

#### Scenario: Schmaler Bildschirm und Bilder

- **WHEN** die Chronik-Seite auf einem schmalen Bildschirm geladen wird
- **THEN** wählt der Browser eine Bildbreite, die die Darstellungsbreite nicht unnötig überschreitet

### Requirement: Titel und Beschreibung der Chronik-Seite

Der Seitentitel und `og:title` SHALL den Chronik-Titel nennen, nicht den Kapiteltitel. Die Meta-Beschreibung SHALL aus der Chronik-Beschreibung stammen und am Wortende gekürzt werden, wenn sie das Längenlimit überschreitet.

#### Scenario: Seitentitel

- **WHEN** die Chronik-Seite ausgeliefert wird
- **THEN** nennt `<title>` den Chronik-Titel und nicht den Kapiteltitel; die Hauptüberschrift trägt denselben Chronik-Titel

#### Scenario: Meta-Beschreibung

- **WHEN** die Chronik-Seite ausgeliefert wird
- **THEN** beschreibt die Meta-Beschreibung die Chronik, nicht das Kapitel

### Requirement: Verlinkung der Chronik

Die Kapitelnavigation und die Kapitelvorstellung SHALL die Chronik-Seite sichtbar verlinken. Auf der Chronik-Seite MUSS genau ein Navigationspunkt als aktuelle Seite gekennzeichnet sein.

#### Scenario: Chronik-Link folgen

- **WHEN** der Chronik-Link in der Kapitelnavigation oder der Kapitelvorstellung ausgewählt wird
- **THEN** öffnet sich die Chronik-Seite des Kapitels

#### Scenario: Aktueller Navigationspunkt

- **WHEN** die Chronik-Seite geöffnet ist
- **THEN** trägt genau ein Navigationspunkt `aria-current="page"`, nämlich der Chronik-Punkt der Kapitelnavigation; der Start-Punkt der Hauptnavigation ist es nicht

### Requirement: Auffindbarkeit der Chronik-Seite

Die Chronik-Seite SHALL als öffentliche Seite in der Sitemap erscheinen und ihre Metadaten über die gemeinsame Seitenschablone erhalten.

#### Scenario: Sitemap prüfen

- **WHEN** die Website mit einer Chronik gebaut wird
- **THEN** enthält die Sitemap die Adresse der Chronik-Seite

### Requirement: Chronik in allen Ausgaben

Website, Druckfassung und EPUB SHALL dieselbe Chronik eines Kapitels anzeigen: gleicher Text, gleiche Teile und gleiche Reihenfolge aus der Inhaltsquelle. Keine Ausgabe MUSS die Chronik eigenständig nacherzählen, kürzen oder umstellen.

#### Scenario: Chronik-Abschnitt ändern

- **WHEN** ein Chronik-Text in der Inhaltsquelle geändert wird
- **THEN** erscheint die Änderung nach dem jeweiligen Build in Website, Druckfassung und EPUB

#### Scenario: Kapitel ohne Chronik

- **WHEN** ein Kapitel ohne Chronik in allen drei Ausgaben gebaut wird
- **THEN** bleibt in keiner Ausgabe ein Chronik-Teil, eine Chronik-Überschrift oder ein Chronik-Verweis zurück
