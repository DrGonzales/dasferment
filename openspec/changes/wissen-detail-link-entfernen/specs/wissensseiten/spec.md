# Spec Delta

## MODIFIED Requirements

### Requirement: Sammel- und Detailseiten

Die Website SHALL alle Wissenseinträge eines Kapitels gebündelt anzeigen und zusätzlich für jeden Eintrag eine eigene Seite mit vollständigem Text anbieten. Die Sammelseite SHALL keinen Link zur Detailseite eines Eintrags zeigen; die Detailseite bleibt über die Wissenskarten der Rezeptseiten erreichbar.

#### Scenario: Eintrag öffnen

- **WHEN** ein Wissenseintrag über die Wissenskarte eines Rezepts ausgewählt wird
- **THEN** öffnet sich seine Detailseite mit vollständigem Text und passenden Rezepten

#### Scenario: Sammelseite ohne Detail-Link

- **WHEN** die Wissens-Sammelseite eines Kapitels geöffnet wird
- **THEN** zeigt kein Eintrag einen Link zur eigenen Detailseite
- **AND** bleiben die Sprunganker der Einträge erhalten
