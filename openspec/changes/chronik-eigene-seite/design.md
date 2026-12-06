## Kontext

Die Chronik liegt als Markdown mit Frontmatter unter `src/data/<kapitel>/history/` und wird über die Astro-Content-Collection `chronik` geladen. Zuvor erschien sie als Abschnitt auf dem Kapitelblatt. Der Text ist lang genug für eine eigene Seite, und die Kapitelnavigation soll ihn direkt erreichbar machen. Buch und EPUB lesen die Chronik nicht; sie bleiben unverändert.

## Entscheidungen

### Eigene Route statt Abschnitt

Die Chronik bekommt `/kapitel/<kapitel>/chronik/` neben `rezepte/` und `wissen/`. Die Route wird nur für Kapitel erzeugt, für die `hasChronik()` wahr ist. Der bisherige Abschnitt, seine Komponente und der Anker `#chronik` entfallen. Damit ist die Chronik direkt verlinkbar, die Sitemap nimmt sie automatisch mit, und die Kapitelseite bleibt auf ihre Einstiegsaufgabe beschränkt.

### Layout der Wissensseite wiederverwenden

Die Seite nutzt dieselbe Grundstruktur wie die Wissensübersicht: Kapitelnavigation, Kopfzeile über die volle Breite, Inhalt links, klebende Sprungmarken rechts, unterhalb von 960 Pixeln einspaltig mit der Übersicht über dem Text. Eigene Grid-Regeln entfallen; die bestehenden `knowledge-*`-Klassen tragen das Verhalten. So bleiben Abstände und Umbruchpunkte zwischen Wissen und Chronik gleich.

### Reihenfolge aus dem Frontmatter

`history.md` nennt die Teile in `kapitel` als `{ titel, datei }`. `loadChronik()` rendert sie in dieser Reihenfolge; eine dort genannte, aber fehlende Datei ist ein Build-Fehler statt einer stillen Lücke. Die Seitenüberschrift ist der Chronik-Titel, die Zeitalter sind zweite Überschriften, ihre Abschnitte dritte und die „Weiterforschen“-Liste vierte.

### Eindeutige Anker

Die drei Zeitalter liegen als getrennte Markdown-Dateien vor. Gleiche Überschriften wie „Weiterforschen“ würden dreimal dieselbe Kennung erzeugen. Die drei Überschriften tragen deshalb ausdrücklich dateibezogene Kennungen (`weiterforschen-anfaenge`, `weiterforschen-laender-und-kulturen`, `weiterforschen-wissenschaft`). Die Sprungmarken der Übersicht zielen nur auf die Artikel der Zeitalter und das Nachwort; alle Ziele werden beim Bau geprüft.

### Bilder

- Die drei Zeitalter zeigen die Motive 7, 8 und 9 aus den Kleinmotiven des Kapitels, in der Reihenfolge der Zeitalter. Sie sind rein illustrativ und als dekorativ markiert.
- Die Portraits von Connie und Katze im Kopfbereich entfallen; die Chronik braucht sie nicht.
- Die Illustrationen in den Markdown-Dateien liegen unter `src/pic/chronic/<kapitel>/` und werden mit relativen Pfaden referenziert. Astro optimiert sie beim Bau; sie werden nicht beschnitten.
- Markdown-Bilder erhalten kein eigenes `sizes`. Die globale Vorgabe `image.layout: 'constrained'` in `astro.config.mjs` erzeugt deshalb `srcset` und `sizes`; Bildkomponenten mit eigenen Breiten behalten ihre Werte. Die Quellbilder sind auf 1024 px Breite begrenzt, damit auch die größte angebotene Stufe nicht mehr Pixel liefert als die Darstellung bei doppelter Pixeldichte braucht.
- Alle Bilder laufen über `astro:assets`; die Quelldateien werden nie direkt ausgeliefert.

### Titel und Metadaten

`<title>` und `og:title` nennen den Chronik-Titel, nicht den Kapiteltitel. Der Markenzusatz entfällt, weil der Titel mit ihm über etwa 60 Zeichen wüchse. Die Meta-Beschreibung kommt aus `beschreibung` im Frontmatter und wird über `shorten()` am Wortende gekürzt; der Untertitel dient nur als Rückfall.

### Verlinkung

`ChapterNav` berechnet selbst, ob ein Kapitel eine Chronik hat, und verlinkt dann `/kapitel/<kapitel>/chronik/` mit `aria-current`. Die Kapitelvorstellung behält den Link „Chronik lesen“, zeigt aber auf die neue Seite. Ein zweiter Einstieg auf derselben Seite entfällt.

Die Hauptnavigation markiert „Start“ nur noch auf `/` als aktuelle Seite. Zuvor galt jeder Pfad unter `/kapitel/` als Start, sodass auf der Chronik-Seite zwei Navigationspunkte gleichzeitig `aria-current="page"` trugen.

## Auswirkungen

- Website: eine zusätzliche Seite je Chronik-Kapitel; derzeit nur `lactation`, damit 195 statt 194 Seiten.
- Sitemap: die neue Adresse erscheint im Seiten-Chunk; keine Konfigurationsänderung nötig.
- Buch und EPUB: keine Änderung, da beide die Chronik nicht einlesen.
- Daten: Markdown bleibt Inhaltsquelle; angepasst werden nur Überschriftenebenen, eindeutige Anker und Bildpfade.

## Prüfung

- `npm run build`: 195 Seiten, Chronik unter `/kapitel/lactation/chronik/`, keine doppelten Kennungen, alle Sprungmarken vorhanden.
- Gerendertes HTML: genau eine Hauptüberschrift, Motive 7/8/9, keine Actor-Portraits, Illustrationen mit Alternativtext und `srcset`/`sizes`, genau ein `aria-current="page"`.
- Titel und Beschreibung: `<title>` und `og:title` tragen den Chronik-Titel, die Meta-Beschreibung stammt aus `beschreibung`.
- Sitemap: Chronik-Adresse enthalten.
- `npm run check`: Website, Buch, EPUB und ihre Prüfungen bleiben grün.
