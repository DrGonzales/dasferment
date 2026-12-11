# Proposal

## Why

Die Rezeptseiten haben nach dem visuellen Review eine gut lesbare Typografie: Lese-Fließtext mindestens 17 px, Labels mindestens 12 px, abgedunkelte Tinte mit WCAG-AA-Kontrast. Die übrigen Inhaltsseiten (Wissen, Chronik, Kapitel, Kategorien, Einstiegs- und Saisonseiten, Buch, Kontakt und rechtliche Seiten) nutzen weiterhin kleinere Schriften und blassere Labels. Die Lesbarkeit soll dort auf denselben Stand gebracht werden, ohne Layout, Navigation oder Buch/EPUB anzufassen.

## What Changes

- Der Lese-Fließtext aller Inhaltsseiten erreicht mindestens 17 px und skaliert wie auf den Rezeptseiten mit der Viewport-Breite.
- Kapitälchen-, Kategorie-, Zähl- und Bildunterschrift-Labels erreichen mindestens 12 px.
- Die bereits abgedunkelte Tinte (`--ink-faint`) gilt damit auch für die kleinen Texte der übrigen Seiten; Kontrast ≥ 4,5:1 bleibt.
- Die Titelhierarchie bleibt, wie sie ist: sachliche Überschrift führt, Kodex-Unterzeile ist kleiner und kursiv.
- Ausgenommen bleiben Hauptnavigation, Kapitel-Navigation und das Karten-Chrome (Folio-Nummern, Meta-Zeilen, Handlungsaufrufe) sowie die Buch- und EPUB-Ausgabe.
- Es entstehen keine neuen Rezept- oder Wissensdaten und kein clientseitiges JavaScript.

## Capabilities

### New Capabilities

- Keine.

### Modified Capabilities

- `mittelalterliches-design`: Die Lesbarkeits-Mindestgrößen gelten nicht mehr nur für die Rezeptseite, sondern für alle Inhaltsseiten.
- `responsive-darstellung`: Die Mindestgrößen müssen auch auf schmalen Bildschirmen auf allen Inhaltsseiten halten.

## Impact

- `src/styles/global.css`: Größenskalen für Lese-Fließtext und Labels auf den übrigen Seiten.
- `AGENTS.md`: Die Lesbarkeitsregel wird von „Rezeptseite“ auf „alle Inhaltsseiten“ erweitert.
- Website-Build und Sitemap bleiben unverändert; Buch, EPUB und Rezeptdaten sind nicht betroffen.
