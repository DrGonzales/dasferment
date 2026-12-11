# Spec Delta

## MODIFIED Requirements

### Requirement: Rezeptbild auf Desktop und Mobil

Die Rezeptseite SHALL das Bild auf breiten Bildschirmen rechts neben dem Text zeigen und es auf schmalen Bildschirmen oberhalb oder zwischen den Rezeptinformationen platzieren, ohne Zutaten oder Zubereitung unnötig schmal zu machen. Die Bildbreite MUST so begrenzt sein, dass Text- und Bildspalte im Kopfbereich ausgeglichen wirken.

#### Scenario: Wechsel der Bildschirmbreite

- **WHEN** die Bildschirmbreite von Desktop auf Smartphone sinkt
- **THEN** wandert das Rezeptbild unter den Kopfbereich und vor Zutaten und Zubereitung
- **AND** bleibt der Text vollständig lesbar

#### Scenario: Kopfbereich auf breitem Bildschirm

- **WHEN** eine Rezeptseite auf einem breiten Bildschirm geöffnet wird
- **THEN** füllt das Bild die Kopfzeile nicht über die vorgesehene Höhe hinaus
- **AND** bleibt unter dem Einleitungstext keine große leere Fläche zurück

## ADDED Requirements

### Requirement: Tags direkt unter der Einleitung

Die Rezeptseite SHALL die Kategorie-Tags unmittelbar unter dem Einleitungstext anordnen, nicht am unteren Rand einer gestreckten Textspalte. Rezeptdaten, die nicht in der Quelle stehen, dürfen dafür nicht erfunden werden.

#### Scenario: Kopfbereich mit kurzer Einleitung

- **WHEN** ein Rezept nur eine kurze Kodex-Einleitung hat
- **THEN** folgen die Tags direkt darunter
- **AND** entsteht zwischen Einleitung und Tags kein großer Leerraum

#### Scenario: Rezept ohne Einleitung

- **WHEN** ein Rezept keine Kodex-Einleitung enthält
- **THEN** folgen die Tags direkt auf den Kodex-Titel
- **AND** bleibt der Kopfbereich ohne leeren Platzhalter

### Requirement: Gleiche Lesbarkeit auf schmalen Bildschirmen

Die Rezeptseite SHALL die Mindestgrößen für Zutaten, Arbeitsschritte und Labels auch auf schmalen Bildschirmen einhalten und darf sie dort nicht verkleinern.

#### Scenario: Rezept auf dem Smartphone

- **WHEN** eine Rezeptseite auf einem 320 bis 960 Pixel breiten Bildschirm geöffnet wird
- **THEN** bleiben Zutaten, Arbeitsschritte und Labels mindestens so groß wie auf dem Desktop
- **AND** entsteht kein horizontales Scrollen
