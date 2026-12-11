# Spec Delta

## MODIFIED Requirements

### Requirement: Lesbarkeit vor Dekoration

Die Website SHALL einen ausreichenden Kontrast und eine gut lesbare Fließtext-Schrift sicherstellen; Ornamente dürfen den Lesefluss nicht stören. Auf der Rezeptseite MUST Zutaten und Arbeitsschritte mindestens 17 Pixel groß sein, ihre Kapitälchen-, Kategorie- und Bildunterschrift-Labels mindestens 12 Pixel. Jeder Fließtext und jedes Label der Rezeptseite MUST die WCAG-AA-Schwelle von 4,5:1 zum Untergrund erreichen.

#### Scenario: Langer Rezepttext

- **WHEN** ein langer Rezepttext dargestellt wird
- **THEN** bleibt er trotz Hintergrundtextur und Ornamenten gut lesbar

#### Scenario: Rezept in der Küche lesen

- **WHEN** Zutaten und Arbeitsschritte auf einem Desktop-Bildschirm dargestellt werden
- **THEN** erreichen beide mindestens 17 Pixel
- **AND** stehen sie nicht kleiner als die übrigen Fließtexte der Seite

#### Scenario: Kleine Labels prüfen

- **WHEN** ein Kapitälchen-, Kategorie- oder Bildunterschrift-Label dargestellt wird
- **THEN** ist es mindestens 12 Pixel groß
- **AND** erreicht es gegen seinen Untergrund mindestens 4,5:1 Kontrast

#### Scenario: Kontrast im Browserzoom

- **WHEN** die Schriftgröße im Browser erhöht wird
- **THEN** bleiben Kontrast und Lesbarkeit erhalten, ohne dass Text abgeschnitten wird
