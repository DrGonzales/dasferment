# Kritischer Review: Chronik als eigene Seite

Stand: 6. Dezember 2026
Gegenstand: Umsetzung und Spezifikation der Chronik unter `/kapitel/<kapitel>/chronik/`

## Umsetzungsstand

Behoben sind der Architektur-Blocker (Chronik-Markdown als benannte Ausnahme in `AGENTS.md`), der Titel-Blocker (`<title>` und `og:title` aus dem Chronik-Titel, Beschreibung aus `beschreibung`) sowie Punkt 3 (Markdown-Bilder mit `srcset`/`sizes`, Quellbilder auf 1024 px begrenzt) und Punkt 5 (genau ein `aria-current="page"`).

Seit dem 6. Dezember 2026 steht die Chronik auch in der Druckfassung und im EPUB (Change `chronik-in-buch-und-epub`): im Buch auf den Seiten 110 bis 126 hinter dem Wissen des Kapitels, im EPUB als fünf eigene Blätter. Damit sind Punkt 9 (verwaistes Bild umbenannt, aber weiter ungenutzt) und Punkt 15 (ASCII-Dateinamen) teilweise erledigt; die übrigen Befunde dieses Reviews bleiben offen.

## Kurzfazit

Die Auslagerung auf eine eigene Seite ist handwerklich solide: eigene Route, klare Verlinkung, wiederverwendetes Wissen-Layout, grüner Build und grüne Buch-/EPUB-Prüfung. Für ein „fertig“ reicht es dennoch nicht. Zwei Punkte sind blockierend: Die Umsetzung verletzt die in `AGENTS.md` festgeschriebene Regel „Inhalte kommen vollständig aus JSON“, ohne dass die Regel geändert wurde, und der Seitentitel nennt den Kapitel- statt den Chronik-Titel und liegt mit 68 Zeichen über dem Projektlimit. Dazu kommen eine nicht-responsive Bildauslieferung, ein latenter Fehler in der Motiv-Zuordnung und mehrere tote bzw. widersprüchliche Stellen in Code, Daten und CSS.

## Bewertung nach Bereich

| Bereich | Einschätzung |
| --- | --- |
| Funktion | weitgehend erfüllt |
| Architektur | Regelverstoß, Dokumentation driftet |
| SEO | Titel falsch und zu lang, keine Social Card |
| Performance | Markdown-Bilder zu groß und ohne `srcset` |
| Barrierefreiheit | doppeltes `aria-current`, irreführendes Index-Label |
| Codequalität | mehrere tote Klassen, Props und Datenfelder |
| Tests | Spec-Anforderungen sind nicht automatisiert geprüft |
| Specs | inhaltlich brauchbar, aber teils implementierungsnah |

## Blocker

### 1. Markdown als zweite Inhaltsquelle widerspricht `AGENTS.md`

`AGENTS.md` sagt an zwei Stellen: „Inhalte kommen vollständig aus den JSON-Dateien der Kapitel in `src/data/`“ und „Die JSON-Dateien der Kapitel sind Single Source of Truth“. Mit `src/content.config.ts` und `src/data/lactation/history/*.md` gibt es jetzt eine zweite, parallel gepflegte Inhaltsquelle. Die alte Change-Beschreibung nannte das ausdrücklich „testweise“; inzwischen ist es spezifiziert, aber die Projektregel wurde nicht mitgezogen.

Folge: Der nächste Agent oder Autor liest `AGENTS.md`, hält Markdown für unzulässig oder übersieht die Collection. Buch und EPUB kennen die Chronik nicht; eine spätere Ausgabe müsste die Markdown-Pipeline ebenfalls verstehen.

Empfehlung: Bewusst entscheiden und dokumentieren.

- Variante A: `AGENTS.md` ändern und Chronik-Markdown als eng begrenzte, benannte Ausnahme aufnehmen (Collection, Ordner, Ladepfad, nur Website).
- Variante B: Chronik nach JSON überführen und die Collection entfernen.

Zusätzlich fehlen in `AGENTS.md` die neue Route, `src/content.config.ts`, `src/lib/chronik.ts`, `src/pic/chronic/`, die neue Seitenzahl (195 statt 194) und der Hinweis, dass Buch/EPUB die Chronik nicht lesen.

### 2. Seitentitel nennt den falschen Titel und ist zu lang

`src/pages/kapitel/[chapter]/chronik/index.astro:53` setzt:

```astro
title={`Chronik: ${chapter.titel} | Das Ferment`}
```

Gerendert ergibt das:

```text
Chronik: Von den wundersamen Künsten der Gemüse-Gärung | Das Ferment
```

Das sind 68 Zeichen und der Kapitel-Titel, nicht der Chronik-Titel „Von den drei Zeitaltern der Gemüse-Gärung“. Die `<h1>` sagt etwas anderes als `<title>` und `og:title`. Damit verschenkt die Seite ihren eigentlichen Suchbegriff und wiederholt das Kapitel.

Empfehlung:

```astro
title={`Chronik: ${chronik.titel}`}
```

oder, falls die Marke bleiben soll, nur wenn die Gesamtlänge unter etwa 60 Zeichen bleibt. Die Meta-Beschreibung sollte aus `chronik.beschreibung` kommen, nicht aus dem Untertitel; das Feld existiert bereits und ist dafür gedacht.

## Hohe Priorität

### 3. Markdown-Bilder werden nicht responsiv ausgeliefert

Im gebauten HTML stehen die Chronik-Illustrationen als einzelne `<img>`-Elemente mit `width="1774" height="887"` und ohne `srcset`/`sizes`. Die vier WebP-Dateien sind rund 398–467 KB groß, obwohl sie per CSS höchstens 32 rem breit dargestellt werden. Auf dem Handy lädt die Seite damit ein Mehrfaches der benötigten Pixel.

Das widerspricht der Projektregel, dass Bilder über `astro:assets` mit passenden Breiten und `sizes` ausgeliefert werden. Markdown-Bilder laufen an dieser Regel vorbei.

Empfehlung: Die Illustrationen über eine Bildkomponente mit `widths`/`sizes` einbinden, etwa über MDX oder ein kurzes Content-Mapping, oder die Quellbilder auf die tatsächliche Darstellungsbreite reduzieren und `sizes` ergänzen.

### 4. Motiv-Zuordnung kann still verrutschen

`src/pages/kapitel/[chapter]/chronik/index.astro:37` baut die Motive so:

```ts
const motive = ['7', '8', '9']
	.map((nummer) => smallActorImage(nummer, chapter.slug))
	.filter((image) => image !== undefined);
```

Danach greift `motive[index]` zu. Fehlt ein Motiv, verschiebt der `filter` alle nachfolgenden Einträge: Das zweite Zeitalter bekommt dann das Motiv des dritten, das dritte gar keins. Das ist ein stiller Datenfehler, kein Build-Fehler.

Empfehlung: Die Position erhalten und an der Stelle prüfen:

```ts
const motive = ['7', '8', '9'].map((nummer) => smallActorImage(nummer, chapter.slug));
// ...
const motiv = motive[index];
```

Fehlt ein Motiv, ist das entweder ein bewusster Fall ohne Bild oder ein Build-Fehler, aber keine Verschiebung.

### 5. Zwei Links tragen gleichzeitig `aria-current="page"`

`Header.astro:17` markiert „Start“ als aktuelle Seite für alles unter `/kapitel/`. Auf der Chronik-Seite markiert `ChapterNav` zusätzlich „Chronik“ als aktuelle Seite. Screenreader und Browser sehen damit zwei aktuelle Navigationspunkte.

Das Verhalten ist älter als die Chronik, wird durch den neuen Nav-Punkt aber erst sichtbar. Empfehlung: `isCurrent('/')` auf die Startseite begrenzen und die Kapitelübersicht anders abbilden; danach alle Kapitelseiten prüfen, damit nicht an anderer Stelle ein Punkt verloren geht.

### 6. Die Spec-Anforderungen werden nicht automatisch geprüft

`npm run check` baut Website, Buch und EPUB und prüft Buch und EPUB. Es prüft nicht die Website: keine doppelten `id`s, keine toten Anker, keine genau eine `<h1>`, kein horizontales Scrollen, keine Sitemap-Ziele. Genau diese Punkte stehen aber als Anforderungen in `openspec/specs/chronik/spec.md`.

Die aktuelle Prüfung ist ein manueller Grep-Lauf aus dieser Sitzung und damit nicht reproduzierbar. Zudem heißt `npm run check` zwar „check“, führt aber kein `astro check` aus; Typfehler in `.astro`-Dateien fallen nur auf, wenn der Build sie erreicht.

Empfehlung: Ein kleines `scripts/website-pruefen.mjs` (HTML aus `dist/` lesen, `id`-Eindeutigkeit, Ankerziele, `<h1>`-Anzahl, Sitemap-Eintrag) und in `check` aufnehmen. Das ist billiger als jede spätere Regression.

## Mittlere Priorität

### 7. Zwei Quellen für die Reihenfolge

`history.md` listet die Zeitalter in `kapitel` in der gewünschten Reihenfolge. `loadChronik()` sortiert sie zusätzlich nach dem `reihenfolge`-Feld jeder Datei (`src/lib/chronik.ts:60`). Stimmen beide nicht überein, gewinnt still die Zahl. Die Spec sagt „in der im Frontmatter festgelegten Reihenfolge“ und lässt offen, welches Frontmatter gemeint ist.

Empfehlung: Eine Quelle. Entweder die Liste in `history.md` ist maßgeblich und die Sortierung entfällt, oder `reihenfolge` ist maßgeblich und die Liste dient nur der Auswahl. Bei Abweichung sollte der Build fehlschlagen.

### 8. Schema erlaubt Seiten ohne Zeitalter und ohne Nachwort

`src/content.config.ts` macht `kapitel` optional. `loadChronik()` liefert dann eine leere Liste, und die Seite baut nur mit Einleitung. Die Spec verlangt aber Einleitung, Zeitalter und Nachwort. Auch das Nachwort ist im Schema und im Ladepfad optional, in der Spec aber nicht.

Empfehlung: `kapitel` als nicht-leere Liste erzwingen und im Ladepfad prüfen. Beim Nachwort entscheiden: Pflicht oder optional; die Spec entsprechend formulieren.

### 9. Verwaistes Bild

`src/pic/chronic/lactation/geheimnisvolle-tongefaesse.png` (früher „Connie und die geheimnisvollen Tongefäße.png“) wird von keiner Markdown-Datei referenziert. Die Projektregel behandelt verwaiste Bilder als Aufräumfall. Der Name ist inzwischen ASCII, weil das EPUB Umlaute und Leerzeichen in Dateinamen meldet; ungenutzt ist das Bild weiterhin.

Empfehlung: Ins erste Zeitalter einbinden oder löschen. Nicht liegen lassen.

### 10. Tote Daten, Klassen und Props

- `figuren` in `history.md`, im Schema und im Rückgabewert von `loadChronik()` wird nicht mehr verwendet, seit die Kopf-Portraits entfallen sind.
- `beschreibung`, `typ`, `kategorie`, `status`, `tags` im Schema und in `history.md` werden von der Seite nicht gelesen.
- `datei` in den drei Teil-Dateien und `reihenfolge` in `history.md` werden nicht verwendet.
- Die CSS-Klassen `chronik-page`, `chronik-body`, `chronik-prose--intro`, `chronik-zeitalter` und `chronik__header` haben keine Regeln mehr.
- `chronik-layout` ist als CSS-Regel übrig, obwohl das Markup sie nicht mehr nutzt.
- `chronik-index` hat nur noch Mobile-Regeln, die die allgemeinen `knowledge-index`-Regeln teilweise überschreiben. Dadurch ist der Abstand der Chronik-Übersicht auf schmalen Bildschirmen nicht identisch mit dem Wissen.
- `ChapterNav` hat eine optionale `hasChronik`-Prop, die niemand übergibt; der Wert wird intern bereits berechnet.

Empfehlung: Entfernen oder bewusst nutzen. Besonders die Mobile-Regeln für `chronik-index` sollten weg, damit das Wissen-Layout wirklich 1:1 gilt.

### 11. Index-Label passt nicht zum Inhalt

Die Übersicht ist mit „Die drei Zeitalter“ beschriftet, enthält aber vier Einträge: drei Zeitalter und das Nachwort. Das ist eine kleine, aber sichtbare Ungenauigkeit.

Empfehlung: „Die Zeitalter und das Nachwort“ oder eine neutrale Überschrift wie „Inhalt der Chronik“.

### 12. Layout-Anforderung ist nur teilweise erfüllt

Der Nutzerwunsch lautete: „Dieser Textblock … soll auch nach links, das Layout wird dann zweispaltig – links Text, rechts Kapitelübersicht.“ Umgesetzt ist das Wissen-Layout: Die Kopfzeile mit Kicker, `<h1>` und Untertitel läuft über die volle Breite, darunter stehen Inhalt links und Sprungmarken rechts.

Das ist konsistent mit Wissen und wurde so gewünscht („orientiere dich am Wissen“), erfüllt aber die wörtliche Anforderung „Textblock links“ nicht. Wenn die Kopfzeile tatsächlich neben der Übersicht stehen soll, muss sie in die linke Spalte wandern; dann weicht die Seite allerdings vom Wissen-Layout ab.

Empfehlung: Intent klären und in der Spec festhalten, nicht nur im Design.

### 13. Spec ist teils implementierungsnah und unpräzise

- „Motive 7, 8 und 9“ ist eine Asset-Nummer, kein beobachtbares Verhalten. Das gehört in `design.md` oder in die Daten, nicht in die Hauptspezifikation.
- „Figurenportraits im Kopfbereich MUST sie nicht anzeigen“ ist eine doppelte Verneinung und beschreibt eine Momentaufnahme.
- „folgt auf die Hauptüberschrift keine tiefere Ebene als die nächste Stufe“ ist schwer verständlich; gemeint ist „keine Überschriftenebene wird übersprungen“.
- Die Spec nennt keine Anforderung an `<title>` und Meta-Beschreibung. Genau dort sitzt der aktuelle Fehler.
- Das Nachwort ist in der Spec Pflicht, im Datenmodell optional.
- Das Verhalten bei einer fehlenden Teil-Datei (Build-Fehler) steht nur im Design, nicht in der Spec.

Empfehlung: Die Spec auf nutzer- und crawler-sichtbares Verhalten zurückschneiden; Asset-Nummern und Dateipfade ins Design verschieben.

### 14. Social Card und `og:type`

Die Seite übergibt kein Bild an `SeoHead`; deshalb bleibt es bei `twitter:card="summary"` ohne Bild. Für einen langen Lesetext mit eigenen Illustrationen ist das verschenkt. `og:type` ist `website`; `article` wäre naheliegender.

Empfehlung: Eine der Chronik-Illustrationen als Social Card verwenden und `type="article"` setzen, sofern die Seite als Artikel gedacht ist.

## Niedrige Priorität

### 15. Dateinamen und Pfade in Markdown

Die Bildpfade in `anfaenge.md` waren percent-encoded (`Connie%20und%20Katze%20am%20G%C3%A4rtopf.png`), in `history.md` dagegen roh (`ausgrabung.png`). Das funktionierte, war aber schwer lesbar und fehleranfällig. Dateinamen mit Leerzeichen und Umlauten erzwangen die Kodierung und meldeten sich im EPUB als Warnung.

Erledigt: Die Dateien heißen jetzt `gaertopf.png`, `fermentationskarte.png`, `klosterstudium.png` und `ausgrabung.png`; die Markdown-Pfade sind unkodiert und lesbar.

### 16. Roh-HTML als Workaround für eindeutige Anker

Die drei „Weiterforschen“-Überschriften stehen als `<h4 id="…">` im Markdown, weil Astro/Sätteri sonst dreimal `weiterforschen` erzeugen würde. Das ist pragmatisch und funktioniert, umgeht aber die Markdown-Überschriftenauswertung und ist für Autoren ungewohnt.

Empfehlung: Entweder als bewussten Sonderfall dokumentieren oder die Überschriftentexte je Zeitalter unterscheiden („Weiterforschen im ersten Zeitalter“ usw.), was ohne HTML auskäme.

### 17. Breadcrumb-Benennung inkonsistent

Die Chronik-Seite verwendet im JSON-LD „Startseite“, die Wissensübersicht „Kapitelübersicht“. Beide führen auf `/`. Kleine Inkonsistenz im strukturierten Datenmaterial.

### 18. Alt-Texte der Illustrationen

„Connie und Katze am Gärtopf“ beschreibt das Motiv, aber nicht, was es zur Chronik beiträgt. Für rein illustrative Bilder ist das vertretbar; falls sie inhaltlich etwas zeigen, wäre ein Satz mehr besser.

### 19. Redaktioneller Altbestand

In `history.md` steht „Connie und ihre treue Katze Katze“. Das ist ein Doppelname und war schon vor dieser Änderung da, wird auf der neuen Seite aber Prominenz. Beim nächsten Inhaltsdurchgang korrigieren.

### 20. Traceability des verworfenen Ansatzes

Der alte Change `chronik-auf-kapitelblatt` wurde gelöscht, nicht archiviert. Die neue Proposal erklärt den Wechsel, aber die alte Planung ist nicht mehr nachvollziehbar. Für eine bewusste Architekturentscheidung wäre ein kurzer Vermerk „verworfen, weil …“ ausreichend.

## Was gut gelöst ist

- Eigene, saubere Route statt eines überlangen Abschnitts auf dem Kapitelblatt.
- Konsequente Wiederverwendung des Wissen-Layouts statt eines zweiten Grids.
- Kapitelnavigation und Kapitelvorstellung verlinken die Seite; der Chronik-Punkt wird aktiv markiert.
- Genau eine `<h1>`, saubere `h2`/`h3`/`h4`-Hierarchie nach der Korrektur.
- Keine doppelten `id`-Attribute mehr; alle Sprungmarken zeigen auf vorhandene Ziele.
- Motive 7, 8 und 9 begleiten die Zeitalter; keine Connie-/Katze-Portraits mehr im Kopf.
- Buch und EPUB setzen die Chronik hinter dem Wissen ihres Kapitels; `npm run check` ist mit 192 Druckseiten und 109 EPUB-Blättern grün.
- Die Specs sind auf Deutsch, validieren strict und beschreiben überwiegend beobachtbares Verhalten.

## Empfohlene Reihenfolge vor dem Archivieren

1. `<title>`, `og:title` und Meta-Beschreibung korrigieren.
2. Entscheidung Markdown vs. JSON treffen und `AGENTS.md` sowie die Projektstruktur aktualisieren.
3. Motiv-Zuordnung ohne `filter` reparieren.
4. Tote Klassen, Props und Datenfelder entfernen; `chronik-index`-Mobile-Regeln löschen.
5. Website-Prüfung automatisieren oder die manuellen Prüfungen dokumentieren.
6. Doppeltes `aria-current` beheben.
7. Layout-Intent und Index-Label klären.
8. Verwaistes Bild und responsive Bildauslieferung angehen.
9. Spec an den korrigierten Stand anpassen (Titel, optionale Teile, Asset-Nummern).
