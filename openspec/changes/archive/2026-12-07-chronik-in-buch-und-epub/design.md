# Design

## Kontext

Die Chronik liegt als Markdown unter `src/data/<kapitel>/history/` und wird über die Collection `chronik` geladen. Bisher las nur die Website sie: `src/lib/chronik.ts` wurde ausschließlich von `src/pages/kapitel/[chapter]/chronik/index.astro` verwendet. Buch und EPUB bauen mit eigenen Konfigurationen (`srcDir: './src/book'` und `'./src/epub'`), deshalb war die Collection dort nicht angemeldet.

## Entscheidungen

### Chronik am Kapitelende, nicht als eigener Buchteil

Beide Ausgaben setzen die Chronik hinter die Rezepte und das Wissen ihres Kapitels, vor das nächste Kapitel beziehungsweise das Register. Die Chronik gehört zu ihrem Kapitel; ein eigener Buchteil nach dem letzten Kapitel würde die Zuordnung verlieren, die Website und Daten hergeben.

### Ein Teil je Blatt im EPUB, durchlaufender Text im Buch

Das EPUB bekommt je Chronik fünf Blätter: Einleitung, drei Zeitalter, Nachwort. Ein einziges Blatt wäre ein Block, den kein Lesegerät flüssig blättert, und es böte keinen Sprungpunkt. Die Einteilung folgt den Markdown-Dateien, die die Website schon jetzt verwendet.

Im Buch ist die Chronik ein durchlaufender Lesetext: Kopf mit Titel, danach Satz in Spaltenbreite. Jedes Zeitalter beginnt auf einer neuen Seite; ein erzwungenes Recto wäre dort nur eine Leerseite.

### Jedes Chronik-Blatt nennt die Chronik und ihren Teil

Die Markdown-Dateien beginnen mit `###`, das Roh-HTML trägt `<h4>`. Ein Blatt, das nur den Titel des Zeitalters als `h1` setzte, spränge von `h1` auf `h3`. `Rahmen.astro` bekommt deshalb eine zweite, optionale Überschrift: `h1` ist der Chronik-Titel, `h2` der Titel des Teils. Die Einleitung trägt nur `h1`.

### Collection auch für Buch und EPUB anmelden

Astro sucht die Content-Konfiguration in `srcDir`. Die Definition steht einmal in `src/lib/chronikCollection.ts`; `src/content.config.ts`, `src/book/content.config.ts` und `src/epub/content.config.ts` reichen sie weiter. Ein zweiter Leseweg für dieselben Markdown-Dateien wäre ein zweiter Parser mit eigener Fehlerfläche.

### Reihenfolge und Titel aus einer Quelle

`chronikKennzeichnungen()` in `src/lib/chronik.ts` liefert Titel und Zeitalter ohne die Texte zu rendern; `epubTeile()` nimmt sie als zweiten Parameter. Beide EPUB-Endpunkte – Blätter und Kennung – lesen damit dieselbe Liste. Gerendert wird erst im Blatt, über `loadChronik()`. Die Anker stehen als `chronikAnchor()` und `chronikTeilAnchor()` in `src/lib/book.ts` und tragen den Kapitel-Slug, damit zwei Kapitel mit gleichnamiger Teil-Datei nicht kollidieren.

Die Zeitalter-Motive bleiben die Nummern 7, 8 und 9 in der Reihenfolge der Zeitalter, wie auf der Website.

### Kolumnentitel im Buch

`scripts/make-pdf.mjs` kannte Chronik-Überschriften nicht und führte den letzten Rezepttitel weiter: Wissens- und Chronikseiten trugen den Titel des vorherigen Rezepts. Der Wähler bekommt `.chronik__titel` und `.chronik__zeitalter-titel`, und der Rezepttitel wird mit jeder neuen Abschnittsüberschrift geleert.

### Bilder vor dem Umbruch laden

Astro setzt an Markdown-Bilder `loading="lazy"`. Paged.js misst ihre Höhe dann als null und der Umbruch dreht sich im Kreis, statt weiterzugehen – kein Fehler, sondern Stillstand. `make-pdf.mjs` und `buch-pruefen.mjs` stellen deshalb vor `preview()` alle Bilder auf `eager`, setzen `src` neu und warten `load`/`error` ab. Die Rezeptbilder liefen bisher über `getImage` ohne dieses Attribut, deshalb fiel das erst mit der Chronik auf.

### Kein WebP im EPUB

WebP ist kein Kernformat eines EPUB; der Packer kennt zudem keinen Medientyp dafür. Markdown-Bilder nennen kein Format, und der Sharp-Dienst macht daraus WebP. `astro.epub.config.mjs` bindet deshalb `src/epub/bilddienst.mjs` ein, das ohne Formatangabe PNG zurückgibt. Ein `quality` für PNG scheidet aus: sharp quantisiert dann (gemessen bis zu 199 Kanalstufen Unterschied), und die Buchmalerei bekäme Streifen. Alle Bilder aus `src/epub/` rufen ihr Format selbst auf und laufen unverändert durch. Das Archiv wächst dadurch von 14,5 auf 19,6 MB.

### Bildpfade und Attribute im EPUB

Markdown-Bilder kommen mit absolutem Pfad `/assets/<datei>`, die Blätter liegen im Archiv aber unter `EPUB/text/`. Das Blatt schreibt sie auf `../assets/` um – dieselbe Umformung, die `[slug].xhtml.ts` für `getImage`-Ergebnisse schon vornimmt. `loading` und `decoding` entfernt `alsXhtml()` im Packer: die XHTML-Definition des EPUB kennt sie nicht, epubcheck meldet sie als Fehler.

### Dateinamen der Illustrationen

Die Chronik-Illustrationen hießen „Connie und Katze am Gärtopf.png“ und ähnlich. epubcheck meldet dafür Umlaute und Leerzeichen im Dateinamen. Sie heißen jetzt `gaertopf.png`, `fermentationskarte.png`, `klosterstudium.png`, `ausgrabung.png`; das verwaiste Bild heißt `geheimnisvolle-tongefaesse.png`. Die Markdown-Verweise sind nachgezogen, die Alternativtexte bleiben deutsch und beschreibend.

### Selektoren im Buch-Stylesheet

Paged.js 0.4.3 übersetzt `:first-of-type` und `+` in zwei eigenen Übersetzern und entfernt die Regel dabei aus dem Stylesheet. Stehen beide in einer Regel, bricht der Lauf mit `item doesn't belong to list` ab. Die Chronik-Regeln stehen deshalb getrennt, und statt `:first-of-type` steht `:first-child`.

## Auswirkungen

- Buch: Chronik auf den Seiten 110 bis 126, 192 statt 174 Druckseiten, 134 statt 129 Sprungmarken im Inhaltsverzeichnis, 136 statt 131 Lesezeichen, 36,8 MB.
- EPUB: fünf neue Blätter, 109 statt 104, neue Einträge in Manifest, Spine und Inhaltsverzeichnis.
- Website: unverändert bei 195 Seiten. `loadChronik()` gibt zusätzlich `beschreibung` zurück, damit die bestehende Regel für die Meta-Beschreibung trägt; sie griff bisher auf den Untertitel zurück.
- `AGENTS.md`, `docs/buchdruck-plan.md` und der Skill `buch-umbruch` halten die neuen Regeln und Messwerte fest.

## Prüfung

- `npm run make:pdf` und `npm run check:book`: Chronik im Umbruch, Kolumnentitel je Zeitalter, keine doppelte `id`, keine toten Sprungmarken, Bildseiten weiterhin stumm.
- `npm run make:epub` und `npm run check:epub`: Blätter, Manifest, Spine und Inhaltsverzeichnis stimmen, epubcheck ohne Fehler und Warnungen.
- `npm run build` bleibt bei 195 Seiten; `npm run check` läuft vollständig grün.
