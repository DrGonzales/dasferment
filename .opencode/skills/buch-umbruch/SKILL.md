---
name: buch-umbruch
description: Umbruch des Rezeptbuchs in src/book/ ändern und prüfen, Paged.js-Sonderheiten bei break-before, Blocksatz, Bildseiten und Kolumnentiteln
license: MIT
compatibility: opencode
metadata:
  bereich: buchdruck
  ausgabe: dist-book
---

# Buchumbruch ändern

Das Rezeptbuch ist eine zweite Ausgabe. `src/data/` und `src/lib/` sind gemeinsam,
`src/book/` und `src/lib/book.ts` gehören zu beiden. Jede Änderung an `src/book/`
oder `src/lib/book.ts` braucht am Ende `npm run check`.

## Reihenfolge

1. Änderung in `src/book/pages/index.astro` oder `src/book/styles/book.css`.
2. `npm run build:book` für den HTML-Umbruch, `npm run make:pdf` für das PDF.
3. `npm run check:book` prüft Umbruch und PDF. Erst danach ist eine Änderung fertig.
4. `npm run build` prüfen, die Website bleibt bei 195 Seiten.

`npm run check:book` misst den fertigen Paged.js-Umbruch im Browser und das fertige
PDF mit den Werkzeugen aus poppler-utils. Das Skript schlägt bei Bildseite auf einem
Verso, Bildseite mit Kolumnentitel, Rezept ohne Text auf der Rückseite, unmittigem
oder falsch breitem Rezeptbild, geerbter Blocksatz-Ausrichtung, doppelten `id` und
toten Sprungmarken fehl.

## Blatt je Rezept

`.recipe-plate` steht im Markup vor `.recipe`. Das Bild bekommt das Recto, der
Rezepttext beginnt auf der Rückseite.

```css
.recipe       { break-before: left; }
.recipe-plate { break-before: right; }
```

Die Reihenfolge macht das Markup, nicht CSS. Läuft ein Rezepttext über, schiebt
Paged.js eine Leerseite dazwischen, damit das nächste Bild wieder rechts steht.
Leerseiten sind deshalb nie im Template festgelegt.

## Fallstricke, die schon Zeit gekostet haben

* **`margin: 0` auf `.recipe-plate__frame` ist Pflicht.** Ohne die Regel greift der
  Standardrahmen des `<figure>` mit `margin: 1em 40px` und das Bild wird 80 px
  schmaler, ohne Fehlermeldung.
* **Paged.js erbt `text-align-last`.** An jedem umbrochenen Block setzt Paged.js
  `data-align-last-split-element="justify"`, was `text-align-last: justify` bedeutet.
  Kindelemente erben das und werden über die volle Spaltenbreite auseinandergezogen,
  einzeilige Überschriften am deutlichsten. Dieses Buch setzt nirgends Blocksatz:
  `body` steht auf `text-align: left`, und `html [data-align-last-split-element="justify"]`
  holt die letzte Zeile auf `auto` zurück. Die Spezifität muss über der Regel von
  Paged.js liegen, sonst entscheidet die Reihenfolge, und Paged.js fügt sein
  Stylesheet später ein. `npm run check:book` findet den Fehler wieder, wenn eine
  der beiden Regeln fehlt.
* **Der Kolumnentitel entsteht nicht über `string-set`.** Paged.js 0.4.3 schreibt den
  Wert ohne schließendes Anführungszeichen in die Custom Property, `string()` bleibt
  leer. `scripts/make-pdf.mjs` setzt `--laufender-kopf` deshalb selbst, je Seite.
* **Bildseiten bekommen keinen Kolumnentitel.** Das Rezept steht dort noch nicht im
  Textfluss, die laufende Variable enthielte den Titel des vorherigen Rezepts.
* **Typografie in `pt`, keine Media Queries, kein `vw`, keine Container Queries.**
* **Bilder mit Transparenz bleiben PNG.** Als JPEG füllt sharp den transparenten
  Grund schwarz. Das gilt für `smallactors/*`.
* **Ein Durchlauf.** `make-pdf.mjs` schreibt Kolumnentitel, Inhaltsverzeichnis und
  Lesezeichen in das bereits umgebrochene DOM. Paged.js darf nicht ein zweites Mal
  laufen, das würde die Paginierung verschieben.
* **Am PDF messen, nicht am DOM.** Seiten werden im DOM nie umgebrochen, dort steht
  eine einzige lange Seite.
* **`loading="lazy"` hält den Umbruch auf.** Astro setzt das Attribut an Markdown-Bilder,
  die Rezepte bekommen ihre Bilder über `getImage` ohne es. Paged.js misst die Höhe eines
  noch nicht geladenen Bildes als null und dreht sich im Kreis: kein Fehler, sondern
  Stillstand nach wenigen Seiten. `make-pdf.mjs` und `buch-pruefen.mjs` stellen deshalb
  vor `preview()` alle Bilder auf `eager`, setzen `src` neu und warten `load`/`error` ab.
* **`:first-of-type` und `+` nie in derselben Regel.** Paged.js übersetzt beide in eigene
  Attribut-Regeln (`NthOfType`, `Following`) und entfernt die Regel dabei aus dem
  Stylesheet. Treffen beide zu, entfernt der zweite Übersetzer ein bereits entferntes
  Element und der Lauf bricht mit `item doesn't belong to list` ab. Selektoren trennen
  und `:first-child` statt `:first-of-type` schreiben.
* **Der Kolumnentitel wird je Abschnitt zurückgesetzt.** `make-pdf.mjs` leert den letzten
  Rezepttitel, sobald eine neue Abschnittsüberschrift gefunden wird. Sonst trügen Wissens-
  und Chronikseiten den Titel des vorherigen Rezepts. Die Chronik-Überschriften stehen
  mit im Wähler `kapitelWaehler`.

## Chronik im Buch

Die Chronik steht hinter dem Wissen ihres Kapitels, als `.chronik` mit Kopf, Einleitung,
je einem `.chronik__zeitalter` und dem Nachwort. Jedes Zeitalter beginnt auf einer neuen
Seite (`break-before: page`), ein erzwungenes Recto wäre nur eine Leerseite. Anker und
Inhaltsverzeichnis kommen aus `chronikAnchor()` und `chronikTeilAnchor()` in `src/lib/book.ts`.

Die Illustrationen stammen aus dem Markdown und laufen über die Bildaufbereitung von Astro,
nicht über `getImage`: Sie stehen in Satzspiegelbreite (`width: 100%`, `height: auto`) und
werden nicht beschnitten. Die Motive 7, 8 und 9 begleiten die Zeitalter wie auf der Website.

## Einen hängenden Umbruch eingrenzen

Wenn `make:pdf` oder `check:book` nicht durchlaufen, hilft ein Probelauf auf einer
verkleinerten Kopie von `dist-book/index.html`: nur den betroffenen Abschnitt behalten,
Paged.js mit `PagedConfig = { auto: false }` laden und `preview()` in einem `try/catch`
aufrufen. Dann einzeln variieren – Bilder entfernen, `loading`-Attribut entfernen,
Break-Regeln überschreiben – und die Seitenzahl je Variante ansehen. Bleibt die Seitenzahl
stehen, dreht der Umbruch im Kreis; steigt sie ohne Ende, passt eine Break-Regel nicht.

## Geänderte Seitenzahlen sind normal

Nach jedem Umbruch neu bauen und die Seitenzahl im PDF prüfen. Trifft `check:book`
keinen Befund, sind die Zahlen in `docs/buchdruck-plan.md` trotzdem veraltet und
müssen im Abschnitt „Stand nach der Umsetzung“ nachgezogen werden.

## Was nicht dorthin gehört

Kein `@page`, kein Print-Stylesheet und keine Drucklogik in der Website.
`global.css` bleibt das einzige Stylesheet der Website.
