# EPUB-Ausgabe Specification

## Purpose

Das EPUB ist eine dritte Ausgabe aus denselben Daten, mit einem eigenen Blatt je Eintrag und einem eigenen Archivformat.

## Requirements

### Requirement: Ein Blatt je Eintrag

Das EPUB SHALL für jeden Eintrag der gemeinsamen Teileiste eine eigene Datei erzeugen und daraus Inhaltsverzeichnis und Lesereihenfolge bilden.

#### Scenario: Lesegerät blättert

- **WHEN** ein Lesegerät zu einem Rezept springt
- **THEN** öffnet es ein eigenes Blatt mit diesem Rezept

### Requirement: XHTML aus Astro-Ausgabe

Der Packer SHALL die von Astro erzeugten Blätter in gültiges XHTML überführen, weil leere Elemente, fehlende `alt`-Attribute und Attribute, die die XHTML-Definition des EPUB nicht kennt, sonst ungültig sind.

#### Scenario: Leeres Element im Blatt

- **WHEN** ein Blatt ein leeres Element enthält
- **THEN** schreibt der Packer es als geschlossenes XHTML-Element

#### Scenario: Ladeattribut an einem Bild

- **WHEN** ein Blatt ein Bild mit `loading` oder `decoding` enthält
- **THEN** steht das Attribut nicht im Archiv und die Prüfung meldet keinen Fehler deswegen

### Requirement: Eigenes Stylesheet ohne Variablen

Das EPUB-Stylesheet SHALL keine CSS-Variablen verwenden, weil epubcheck sie als Fehler meldet.

#### Scenario: epubcheck läuft

- **WHEN** das Archiv geprüft wird
- **THEN** meldet epubcheck keinen Fehler wegen CSS-Variablen

### Requirement: Archivaufbau

Das Archiv SHALL die `mimetype`-Datei als ersten, unkomprimierten Eintrag enthalten und nur tatsächlich referenzierte Bilder aufnehmen.

#### Scenario: Bild ohne Verweis

- **WHEN** ein Bild im Quellordner liegt, aber von keinem Blatt referenziert wird
- **THEN** erscheint es nicht im Archiv

### Requirement: Beide Titel im EPUB

Das EPUB SHALL den sachlichen Rezepttitel zusätzlich zum Kodex-Titel zeigen, damit Volltextsuche nach dem Rezeptnamen funktioniert.

#### Scenario: Rezept suchen

- **WHEN** ein Leser im EPUB nach dem Rezeptnamen sucht
- **THEN** findet er den sachlichen Titel im Text

### Requirement: EPUB-Prüfung

Nach Änderungen SHALL ein Prüfskript Archiv, Manifest, Kennungen, Verweise und Schriften kontrollieren und epubcheck aufrufen.

#### Scenario: Toter Verweis im Archiv

- **WHEN** ein Blatt auf eine nicht vorhandene Datei zeigt
- **THEN** bricht die Prüfung mit einer verständlichen Meldung ab

### Requirement: Chronik-Blätter im EPUB

Das EPUB SHALL für jede Chronik eines Kapitels eigene Blätter erzeugen: eines für die Einleitung, eines je Zeitalter und eines für das Nachwort. Die Blätter MÜSSEN in der Lesereihenfolge nach dem Wissen des Kapitels stehen und im Inhaltsverzeichnis in derselben Reihenfolge erreichbar sein.

#### Scenario: Chronik im Leser blättern

- **WHEN** ein Lesegerät durch die Lesereihenfolge blättert
- **THEN** folgen nach dem Wissen des Kapitels die Einleitung, die Zeitalter und das Nachwort der Chronik als eigene Blätter

#### Scenario: Chronik im Inhaltsverzeichnis

- **WHEN** das Inhaltsverzeichnis des Archivs geöffnet wird
- **THEN** stehen Chronik und Zeitalter unter ihrem Kapitel, und jeder Verweis zeigt auf ein vorhandenes Blatt mit vorhandenem Anker

### Requirement: Chronik-Bilder im EPUB

Das EPUB SHALL die Illustrationen der Chronik in den Blättern ausliefern, ohne sie zu beschneiden, horizontal mittig in der Spalte ausrichten und nur die tatsächlich referenzierten Bilddateien in das Archiv aufnehmen. Die Verweise MÜSSEN aus dem Blattordner heraus auflösbar sein.

#### Scenario: Illustration in einem Chronik-Blatt

- **WHEN** ein Chronik-Blatt mit Illustration geöffnet wird
- **THEN** erscheint das Bild vollständig und mittig in Spaltenbreite, und die Datei liegt im Archiv

#### Scenario: Archiv prüfen

- **WHEN** das fertige Archiv geprüft wird
- **THEN** führt kein Bildverweis ins Leere und zeigt kein Verzeichnis auf ein fehlendes Blatt

### Requirement: Bilder in Kernformaten

Das EPUB SHALL Bilder nur in Formaten ausliefern, die ein Lesegerät ohne Rückfall anzeigen kann. Bilder, deren Anfrage kein Format nennt, MÜSSEN als PNG oder JPEG ins Archiv, nicht als WebP.

#### Scenario: Markdown-Bild ohne Formatangabe

- **WHEN** ein Blatt ein Bild aus einer Markdown-Quelle zeigt, das kein Format nennt
- **THEN** liegt die Datei als PNG oder JPEG im Archiv und der Medientyp im Manifest passt zum Dateiinhalt

#### Scenario: Bild mit Durchsichtigkeit

- **WHEN** ein Bild einen transparenten Grund hat
- **THEN** bleibt es PNG und der Grund wird nicht schwarz gefüllt
