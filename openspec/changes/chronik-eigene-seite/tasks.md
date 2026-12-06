## 1. Quelle und Anker

- [x] 1.1 `history.md` auf Frontmatter, Einleitung und Nachwort belassen; Einleitung, Zeitalter und Nachwort in `kapitel` referenzieren
- [x] 1.2 Die drei Zeitalter als eigene Markdown-Dateien unter `src/data/lactation/history/` führen
- [x] 1.3 Abschnittsüberschriften auf die dritte, „Weiterforschen“ auf die vierte Ebene setzen
- [x] 1.4 Gleichlautenden „Weiterforschen“-Überschriften dateibezogene Kennungen geben, damit keine doppelten `id`-Attribute entstehen
- [x] 1.5 Bildverweise in den Markdown-Dateien auf die Dateien unter `src/pic/chronic/lactation/` korrigieren und mit Alternativtext versehen

## 2. Laden und Route

- [x] 2.1 Collection `chronik` und `loadChronik()`/`hasChronik()` unverändert weiterverwenden
- [x] 2.2 Eigene Seite `/kapitel/<kapitel>/chronik/` nur für Kapitel mit Chronik erzeugen
- [x] 2.3 Seitenüberschrift, Einleitung, Zeitalter und Nachwort in der Frontmatter-Reihenfolge rendern

## 3. Layout und Darstellung

- [x] 3.1 Aufbau der Wissensseite übernehmen: Kopfzeile über die volle Breite, Inhalt links, Sprungmarken rechts
- [x] 3.2 Unterhalb von 960 Pixeln die Sprungmarken über den Text stellen
- [x] 3.3 Die drei Zeitalter mit den Motiven 7, 8 und 9 begleiten und als dekorativ markieren
- [x] 3.4 Die Connie-/Katze-Portraits im Kopfbereich entfernen
- [x] 3.5 Illustrationen der Markdown-Dateien über `astro:assets` unbeschnitten und in mehreren Breiten ausliefern
- [x] 3.6 Chronik-spezifische Grid-Regeln entfernen und die vorhandenen `knowledge-*`-Regeln nutzen

## 4. Verlinkung

- [x] 4.1 `ChapterNav` auf die Chronik-Seite verlinken und den Punkt als aktuelle Seite kennzeichnen
- [x] 4.2 Den Link „Chronik lesen“ der Kapitelvorstellung auf die neue Seite richten
- [x] 4.3 Den Chronik-Abschnitt und den Anker `#chronik` vom Kapitelblatt entfernen

## 5. Verifikation

- [x] 5.1 `npm run build` ausführen: 195 Seiten, Chronik-Seite vorhanden
- [x] 5.2 Gerendertes HTML prüfen: genau eine Hauptüberschrift, keine doppelten Kennungen, alle Sprungmarken vorhanden
- [x] 5.3 Bilder prüfen: Motive 7/8/9, keine Actor-Portraits, Illustrationen vollständig und mit Alternativtext
- [x] 5.4 Sitemap auf die Chronik-Adresse prüfen
- [x] 5.5 `npm run check` ausführen; nicht verfügbare externe Werkzeuge offen melden

## 6. Nachreview

- [x] 6.1 `AGENTS.md` an die Chronik anpassen: Markdown als benannte Ausnahme, Route, Collection, Bilderordner, 195 Seiten und Buch/EPUB-Abgrenzung
- [x] 6.2 `<title>` und `og:title` aus dem Chronik-Titel statt aus dem Kapiteltitel bilden
- [x] 6.3 Meta-Beschreibung aus `beschreibung` im Chronik-Frontmatter nehmen und am Wortende kürzen
- [x] 6.4 Markdown-Bilder über `image.layout: 'constrained'` mit `srcset` und `sizes` ausliefern sowie die Chronik-Quellbilder auf 1024 px Breite begrenzen
- [x] 6.5 Den Start-Punkt der Hauptnavigation nur auf `/` als aktuelle Seite markieren, damit die Chronik-Seite genau ein `aria-current="page"` trägt
- [x] 6.6 `npm run build` und die gerenderte Chronik-Seite prüfen: Titel, Beschreibung, `srcset`/`sizes`, genau ein `aria-current`
- [x] 6.7 `npm run check` vollständig ausführen
