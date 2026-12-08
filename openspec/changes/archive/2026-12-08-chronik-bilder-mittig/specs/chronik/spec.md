# Spec Delta

## MODIFIED Requirements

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
