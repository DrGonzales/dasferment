# Spec Delta

## MODIFIED Requirements

### Requirement: Lesbarkeit vor Dekoration

Die Website SHALL einen ausreichenden Kontrast und eine gut lesbare Fließtext-Schrift sicherstellen; Ornamente dürfen den Lesefluss nicht stören. Auf allen Inhaltsseiten MUST Lese-Fließtext mindestens 17 Pixel groß sein und Kapitälchen-, Kategorie-, Zähl- und Bildunterschrift-Labels mindestens 12 Pixel. Jeder Fließtext und jedes Label MUST die WCAG-AA-Schwelle von 4,5:1 zum Untergrund erreichen. Hauptnavigation, Kapitel-Navigation und Karten-Chrome sind von den Mindestgrößen ausgenommen.

#### Scenario: Langer Rezepttext

- **WHEN** ein langer Rezepttext dargestellt wird
- **THEN** bleibt er trotz Hintergrundtextur und Ornamenten gut lesbar

#### Scenario: Langer Wissenstext

- **WHEN** ein langer Wissens- oder Chroniktext dargestellt wird
- **THEN** erreicht der Fließtext mindestens 17 Pixel
- **AND** bleibt er trotz Hintergrundtextur und Ornamenten gut lesbar

#### Scenario: Kleine Labels auf Inhaltsseiten

- **WHEN** ein Kapitälchen-, Kategorie-, Zähl- oder Bildunterschrift-Label auf einer Inhaltsseite dargestellt wird
- **THEN** ist es mindestens 12 Pixel groß
- **AND** erreicht es gegen seinen Untergrund mindestens 4,5:1 Kontrast

#### Scenario: Kontrast im Browserzoom

- **WHEN** die Schriftgröße im Browser erhöht wird
- **THEN** bleiben Kontrast und Lesbarkeit erhalten, ohne dass Text abgeschnitten wird
