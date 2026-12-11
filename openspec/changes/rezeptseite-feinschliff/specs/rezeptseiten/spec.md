# Spec Delta

## MODIFIED Requirements

### Requirement: Zwei redaktionelle Ebenen

Die Rezeptseite SHALL den sachlichen Titel als visuell führende Überschrift zeigen und den Kodex-Titel darunter als kursive, deutlich untergeordnete Zeile, ohne beide Texte zu vermischen.

#### Scenario: Rezept mit Kodex-Titel

- **WHEN** ein Rezept einen vom sachlichen Titel abweichenden Kodex-Titel hat
- **THEN** ist der sachliche Titel die größte Überschrift der Seite
- **AND** steht der Kodex-Titel kursiv und kleiner darunter

#### Scenario: Rezept mit gleichlautendem Titel

- **WHEN** sachlicher Titel und Kodex-Titel nahezu gleich lauten
- **THEN** erscheint der Kodex-Titel nicht als zweite, verwechselbare Hauptzeile

### Requirement: Verwandte Rezepte

Die Rezeptseite SHALL am Ende verwandte Rezepte aus gemeinsamen Schlagworten anzeigen; die Auswahl ist deterministisch und zeigt kein Rezept doppelt. In jeder Karte SHALL der sachliche Titel die führende Zeile sein und der Kodex-Titel klein darunter stehen.

#### Scenario: Gleichstand bei Schlagworten

- **WHEN** mehrere Rezepte gleich viele gemeinsame Schlagworte haben
- **THEN** ist die Reihenfolge alphabetisch und bei zwei Builds identisch

#### Scenario: Karte eines verwandten Rezepts

- **WHEN** ein verwandtes Rezept mit abweichendem Kodex-Titel angezeigt wird
- **THEN** steht der sachliche Titel in der größeren Schrift
- **AND** der Kodex-Titel folgt kleiner und kursiv darunter

### Requirement: Optionaler Ratgeber

Die Rezeptseite SHALL einen Ratgeber nur anzeigen, wenn er in den Daten vorhanden ist, und darf sonst keinen leeren Platz erzeugen. Der Ratgebertext SHALL in einem linksbündigen, verbreiterten Block neben dem Portrait stehen; reicht der Platz nicht, steht das Portrait zentriert über dem Text.

#### Scenario: Rezept ohne Ratgeber

- **WHEN** ein Rezept keinen Ratgeber enthält
- **THEN** erscheint kein Ratgeber-Bereich auf der Seite

#### Scenario: Ratgeber auf breitem Bildschirm

- **WHEN** ein Ratgeber auf einem breiten Bildschirm dargestellt wird
- **THEN** steht das Portrait links neben einem linksbündigen Zitatblock
- **AND** bleibt der Zitatblock horizontal mittig in der Fläche

#### Scenario: Ratgeber auf schmalem Bildschirm

- **WHEN** die verfügbare Breite für Portrait und Zitatblock nicht mehr reicht
- **THEN** steht das Portrait zentriert über dem Text
- **AND** bleibt der Text vollständig lesbar

## ADDED Requirements

### Requirement: Wissenskarten mit Ornament

Jede Karte im Bereich „Mehr dazu“ SHALL ein kleines, rein dekoratives Ornament tragen, das zur Buchmalerei-Welt der Seite passt. Das Ornament MUST ausgeblendeten Text oder zusätzliche Bedeutung vermeiden und darf den Kartenaufbau nicht verändern.

#### Scenario: Wissenskarte anzeigen

- **WHEN** eine Rezeptseite Karten zu Wissenseinträgen zeigt
- **THEN** trägt jede Karte ein Ornament
- **AND** ist das Ornament für Screenreader ausgeblendet
- **AND** bleibt der Linkname allein der sichtbare Kartentext

#### Scenario: Rezept ohne Wissensverweise

- **WHEN** ein Rezept keine Wissenseinträge nennt
- **THEN** erscheint der Bereich „Mehr dazu“ nicht
- **AND** entsteht kein leerer Ornamentplatz
