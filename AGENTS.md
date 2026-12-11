# Das Ferment — Projektregeln für Agenten

Statische Rezeptwebsite mit Astro. Rezepte und Wissen kommen aus den JSON-Dateien der Kapitel in `src/data/`; die Chronik liegt als Markdown daneben. Es gibt kein clientseitiges JavaScript und keine UI-Frameworks.

Diese Datei ist die einzige Quelle für Projektregeln. Detailwissen, das hier nicht steht, gehört hierher und nicht in eine Agent-Datei.

## Spezifikationen und Änderungen mit OpenSpec

OpenSpec ist die verbindliche Grundlage für **Planung und Umsetzung**. Jede Änderung an beobachtbarem Verhalten — auch kleine Features und Bugfixes mit Verhaltenswirkung — beginnt mit einem Change. Ohne Change wird kein Code geändert; ausgenommen sind Änderungen ohne Verhaltenswirkung wie Formatierung, Kommentare, Tippfehler und reine Dokumentationspflege.

| Schritt | Befehl / Skill | Ergebnis |
| --- | --- | --- |
| Klären (nur bei unklarer Aufgabe) | `/openspec-explore "<Frage>"` | Analyse ohne Artefakte |
| Planen | `/openspec-propose "<Idee>"` | `openspec/changes/<name>/` mit `proposal.md`, Delta-Specs, `design.md`, `tasks.md` |
| Validieren | `npx @fission-ai/openspec@latest validate --all --strict --no-color` | gültige Artefakte vor der Umsetzung |
| Umsetzen | `/openspec-apply-change` | Code-Änderungen, abgehakte Tasks |
| Verifizieren | `npm run build` und `npm run check` | grüne Builds und Prüfungen |
| Abschließen | `/openspec-archive-change` | Delta in `openspec/specs/` übernehmen, Change archivieren |

Regeln:

* `openspec/config.yaml` steuert Schema, Kontext und Regeln; es wird nur bewusst geändert.
* `openspec/specs/<capability>/spec.md` beschreibt das gültige Verhalten und wird **nicht direkt** bearbeitet. Änderungen fließen aus einem Change über `/openspec-sync-specs` oder das Archivieren ein.
* Anforderungen verwenden `SHALL`/`MUST` und mindestens ein Szenario mit `WHEN`/`THEN`. Beschrieben wird nur beobachtbares Verhalten, keine Datei-, Klassen- oder Funktionsnamen.
* Delta-Specs gehören in den Change (`ADDED`, `MODIFIED`, `REMOVED`, `RENAMED Requirements`); neue Capabilities als kebab-case-Pfad, bestehende Pfade werden nicht umbenannt.
* Tasks als Checkboxen `- [ ] X.Y ...`; bei Code-Änderungen sind `npm run build` und `npm run check` als Verifikation eingeplant.
* Die Skills liegen in `.agents/skills/`. Die CLI ist nicht global installiert, daher immer `npx @fission-ai/openspec@latest ...` (benötigt Node >= 22.20.0, nur für OpenSpec).
* Planung und Änderungsdokumentation erfolgen ausschließlich in `openspec/changes/`. Die Pläne in `docs/` bleiben als Detailwissen erhalten.
* Nach Abschluss wird die Commit-Nachricht über den Subagenten `conventional-commit` ermittelt.

## Commit-Nachrichten

Commit-Nachrichten folgen dem **Conventional-Commits-Schema** mit deutschem Text:

```
type(scope): kurzer deutscher Text

Optionaler Body mit fachlicher Beschreibung.
```

Übliche Types: `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `perf`, `build`, `ci`, `chore`. Der `scope` ist optional und benennt das betroffene Modul (z. B. `daten`, `rezepte`, `wissen`, `kategorien`, `bilder`, `seo`, `buch`, `epub`, `sitemap`, `analyse`).

Die Formulierung der Commit-Message erfolgt über den spezialisierten Subagenten **`conventional-commit`** (`.opencode/agents/conventional-commit.md`). Er ermittelt Type, Scope und Text aus dem Änderungsumfang und gibt ausschließlich den fertigen Message-Text zurück — er führt selbst keinen `git commit` aus, das Committen bleibt dem aufrufenden Kontext vorbehalten.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Befehle

| Befehl | Wirkung |
| --- | --- |
| `npm run dev` | `astro dev --host 0.0.0.0` |
| `npm run build` | statischer Build nach `dist/`, aktuell 195 Seiten |
| `npm run preview` | Build lokal ansehen |
| `npx astro build` | Build ohne npm-Skript, wenn `npm` nicht verfügbar ist |
| `npm run build:book` | Buch-Build nach `dist-book/`, eine Seite, aktuell 196 Druckseiten |
| `npm run make:pdf` | Buch-Build plus `dist-book/das-ferment.pdf` |
| `npm run check:book` | prüft den fertigen Umbruch im Browser und das PDF, siehe `scripts/buch-pruefen.mjs` |
| `npm run build:epub` | EPUB-Build nach `dist-epub/`, 109 Blätter als `.xhtml` |
| `npm run make:epub` | EPUB-Build plus `dist-epub/das-ferment.epub` |
| `npm run check:epub` | prüft das fertige Archiv und ruft epubcheck auf, siehe `scripts/epub-pruefen.mjs` |
| `npm run check` | Website, Buch, PDF, Buchprüfung, EPUB und EPUB-Prüfung in einem Durchlauf |

`npm run check:book` braucht `poppler-utils` für die PDF-Seite. Im Devcontainer ist es
über `.devcontainer/Dockerfile` installiert, lokal `sudo apt-get install -y poppler-utils`.

`npm run check:epub` braucht eine Java-Laufzeit für `epubcheck`. Im Devcontainer legt
das `Dockerfile` sie über `default-jre-headless` ab, lokal
`sudo apt-get install -y default-jre-headless`. Das Programm selbst steckt in
`node_modules/epub-check`, aufgerufen wird es direkt als
`java -jar node_modules/epub-check/lib/epubcheck/epubcheck.jar`. Ohne Java prüft das
Skript nur die eigene Struktur und schlägt fehl, statt still zu bestehen. Mit
`--kein-epubcheck` lässt sich der Strukturteil allein laufen.

`npm run make:pdf` braucht zusätzlich Chrome für Puppeteer. Im Devcontainer legt das
`Dockerfile` es unter `PUPPETEER_CACHE_DIR=/home/node/.cache/puppeteer` ab, lokal
`npx puppeteer browsers install chrome`. Die Chrome-Version folgt der gepinnten
`puppeteer`-Version in `package.json`. Fehlt eine Systembibliothek, meldet Chrome
`error while loading shared libraries`; das `Dockerfile` installiert genau die Liste, die
dann passt. Puppeteers eigenes `--install-deps` funktioniert auf Debian nicht, weil es
das apt-Paket `google-chrome-stable` nachzieht und dafür das Google-Repository fehlt.

`npx astro check` funktioniert nicht, solange `@astrojs/check` und `typescript` nicht installiert sind. Nicht eigenmächtig installieren, sondern vorher fragen.

## Projektstruktur

```text
src/
├── components/        Header.astro, Footer.astro, ChapterNav.astro, RecipeCard.astro, SeoHead.astro, Analytics.astro, SkipLink.astro
├── content.config.ts  reicht die Collection `chronik` aus lib/chronikCollection.ts weiter
├── data/              Kapitel.json, Einstiegsseiten.json, lactation/ und gingerbug/ mit je Kapitel.json, Rezepten, Wissen und Chronik-Markdown (history/)
├── lib/               chapters.ts, recipes.ts, infos.ts, chronik.ts, chronikCollection.ts, landingPages.ts, pageImages.ts, actorImages.ts, smallActors.ts, categoryImages.ts, social.ts, seo.ts, book.ts, epub.ts, figuren.ts
├── pages/             index, kapitel (mit wissen/[info].astro und chronik/), kategorien, saison, rezepte (alt-Kompat-Links), buch, ueber-diese-seite, kontakt, datenschutz, impressum, 404.astro, robots.txt.ts
├── pic/               pages/ (Rezeptillustrationen), actors/<kapitel>/ (Ratschlag-Portraits), smallactors/<kapitel>/ (Wissensseite und Chronik), chronic/<kapitel>/ (Chronik-Illustrationen), chapters/ (Kapitelbilder), categories/ (Kategorieseite), cover/ (Einband), icons/ (Download-Symbole)
├── styles/            global.css
├── book/              nur Buchausgabe, siehe Abschnitt Buchdruck
│   ├── fonts/         EB Garamond und Cinzel als TTF, dazu OFL-Lizenzen
│   ├── content.config.ts  meldet die Chronik-Collection für diesen Build an
│   ├── pages/index.astro
│   ├── styles/book.css
│   └── hyphenate.ts   Silbentrennung zur Build-Zeit
└── epub/              nur EPUB-Ausgabe, siehe Abschnitt EPUB
    ├── components/    Rahmen, Titelblatt, Vorwort, Gestalten, Wissen, Rezept, Chronik, Register
    ├── pages/         [slug].xhtml.ts (ein Blatt je Datei), epub-manifest.json.ts
    ├── content.config.ts  meldet die Chronik-Collection für diesen Build an
    ├── bilddienst.mjs   Bildaufbereitung ohne WebP, siehe Abschnitt EPUB
    └── styles/epub.css  eigenes Stylesheet, das vom Web niemals geladen wird
```

`src/styles/global.css` ist das einzige Stylesheet der Website. Keine weiteren CSS-Dateien für die Website anlegen. `src/book/styles/book.css` gehört zur Buchausgabe und wird nie von der Website geladen.

## Architektur

Verwendet werden Astro, TypeScript (`astro/tsconfigs/strict`), HTML, CSS, JSON und Markdown für die Chronik. Dazu eine Build-Integration, `@astrojs/sitemap`, die ausschließlich die Sitemap-Dateien schreibt. Sonst nichts.

Die JSON-Dateien der Kapitel sind die Single Source of Truth für Rezepte und Wissen:

* `src/data/Kapitel.json` — Reihenfolge der Kapitel über ihre Manifestpfade und `stand`, das feste Änderungsdatum der Inhalte
* `src/data/<kapitel>/Kapitel.json` — Titel, Beschreibung, Dateien für Rezepte und Wissen, Bildpfade
* `src/data/<kapitel>/…` — 55 Rezepte und 42 Wissenseinträge in drei Kapiteln

Einzige Ausnahme sind die Chronik-Texte. Sie liegen als Markdown unter `src/data/<kapitel>/history/`, werden von der Collection `chronik` geladen und von `src/lib/chronik.ts` zu Reihenfolge und Ankern zusammengesetzt. Alle drei Ausgaben lesen sie. Die Collection steht einmal in `src/lib/chronikCollection.ts`; `src/content.config.ts`, `src/book/content.config.ts` und `src/epub/content.config.ts` reichen sie nur weiter, weil Astro die Content-Konfiguration in `srcDir` sucht. Ein neues Chronik-Kapitel braucht `history.md` mit den Teilen in `kapitel` und optional `nachwort.md`.

Regeln:

* Rezeptdaten dürfen nicht in Astro-Templates dupliziert oder umformuliert werden.
* Kapitelreihenfolge und Kapitelzugehörigkeit kommen aus den JSON-Dateien, nicht aus Template-Literalen.
* Jedes Rezept nutzt dasselbe Template. Keine individuellen Seiten pro Rezept.
* Unterschiede zwischen Rezepten kommen aus den Daten.
* Die Rezeptseite darf nicht davon abhängen, dass JavaScript im Browser zuerst eine JSON-Datei lädt.
* Das optionale Rezeptfeld `order` steuert die Reihenfolge in Website, Buch und EPUB: Rezepte mit `order` stehen aufsteigend nach Wert zuerst, alle ohne `order` behalten die Reihenfolge ihrer JSON-Datei. `sortByOrder()` in `src/lib/recipes.ts` ist die einzige Sortierung dafür; `reihenfolge` in `Einstiegsseiten.json` bleibt davon unabhängig und stellt nur die ersten Treffer der Einstiegsseiten nach vorn.

## URLs

| Seite | Pfad |
| --- | --- |
| Start | `/` |
| Kapitel | `/kapitel/<kapitel>/` |
| Rezepte | `/kapitel/<kapitel>/rezepte/`, `/kapitel/<kapitel>/rezepte/<slug>/` |
| Alte Rezept-Links | `/rezepte/<slug>/` leitet per `meta refresh` auf das Kapitelblatt — statische Blätter aus `src/pages/rezepte/[slug].astro`, nicht in der Sitemap, ausgelöst durch `serialize` in `astro.config.mjs` |
| Kategorien | `/kategorien/`, `/kategorien/<kategorie>/` |
| Einstiegsseiten | `/kategorien/ginger-bug/`, `/kategorien/kimchi/`, `/kategorien/sauerkraut/`, `/saison/herbst-winter/` |
| Saison | `/saison/<saison>/` aus `src/pages/saison/[saison].astro`, ohne eigene Indexseite |
| Wissen | `/kapitel/<kapitel>/wissen/`, `/kapitel/<kapitel>/wissen/<info>/` |
| Chronik | `/kapitel/<kapitel>/chronik/`, nur für Kapitel mit Chronik |
| Buch | `/buch/` |
| Über diese Seite | `/ueber-diese-seite/` |
| Kontakt | `/kontakt/` |
| Datenschutz | `/datenschutz/` |
| Impressum | `/impressum/` |
| Hilfsdateien | `/sitemap-index.xml`, `/sitemap-rezepte-0.xml`, `/sitemap-kategorien-0.xml`, `/sitemap-pages-0.xml`, `/robots.txt` |
| Fehlerseite | `/404.html` — GitHub Pages liefert sie mit Status 404 aus, sie steht auf `noindex` und nicht in der Sitemap |

Die Site liegt unter `base: /dasferment` auf GitHub Pages. Konsequenzen:

* Jeder interne Link wird über `import.meta.env.BASE_URL` gebildet, niemals als hartkodierter absoluter Pfad.
* Die Sitemap schreibt `@astrojs/sitemap` in `astro.config.mjs`, nicht `src/pages/`. Deshalb braucht eine neue öffentliche Seite dort keinen Eintrag.
* `robots.txt` entsteht als Route aus `src/pages/robots.txt.ts`, nicht als Datei in `public/`. Eine Datei `public/robots.txt` überschattet die Route still, der Build warnt und lässt sie aus.
* Neue öffentliche Seite in `Header.astro` verlinken; rechtliche Seiten wie `/datenschutz/` gehören in den `Footer.astro`. Die Saison-Einstiegsseite ist bewusst die Ausnahme: sie bleibt aus der Hauptnavigation und wird über `/kategorien/` sowie die betroffenen Rezeptblätter verlinkt. Kapitelinterne Seiten wie Wissen und Chronik verlinkt `ChapterNav.astro`, nicht die Hauptnavigation.

### Sitemap

Die Sitemap entsteht beim Build aus den gebauten Routen, aufgeteilt in drei Dateien. Der Index nennt alle drei und ist die einzige Sitemap, die `robots.txt` erwähnt.

```text
/sitemap-index.xml              Index, zeigt auf die drei Dateien unten
/sitemap-rezepte-0.xml          alle Rezeptlisten und Rezepte unter /kapitel/<kapitel>/rezepte/
/sitemap-kategorien-0.xml       /kategorien/ und alle Kategorien
/sitemap-pages-0.xml            alle übrigen Seiten
```

* Die Aufteilung entsteht aus `chunks` in `astro.config.mjs`. Der Rest landet ohne Zutun der Integration in `sitemap-pages-0.xml`, deshalb heißt kein eigenes Chunk `pages`.
* Ein Chunk entscheidet über den Pfad, nicht über einen Tag. Ein neues Tag, eine neue Kategorie oder ein neues Rezept braucht deshalb keinen Code, um in der Sitemap zu erscheinen.
* Die Integration liest `site` und `base` aus der Konfiguration. Absolute URLs entstehen von selbst, es gibt keine hartkodierte Domain.
* `lastmod` kommt aus `stand` in `src/data/Kapitel.json` und wird in `serialize()` in `astro.config.mjs` gesetzt. Ein Build-Datum wäre falsch, weil es bei jedem Build alle URLs als neu melden würde.
* Rezept-URLs bekommen zusätzlich `<image:image>` aus den gebauten `og:image`- und `og:image:alt`-Meta-Tags. `serialize()` liest dafür das fertige `dist/`-HTML; die Integration deklariert das Bild im Namespace, ihre Typen kennen es aber nicht, deshalb ist der Eintrag dort als `any` markiert.
* Die alten `/rezepte/<slug>/`-Weiterleitungen fallen in `serialize()` heraus und stehen nicht in der Sitemap.
* Endpoints wie `robots.txt` und die Sitemap-Dateien selbst sind keine Seiten und stehen deshalb nicht in der Sitemap.
* Die Buch- und EPUB-Ausgabe bauen mit eigenen Konfigurationen ohne `site`. Sie bekommen deshalb keine Sitemap.

## Rendering und JavaScript

Statische Generierung mit `getStaticPaths()`. Jede Seite muss als vollständiges HTML im Build entstehen.

Kein clientseitiges JavaScript, solange ein konkreter interaktiver Anwendungsfall nicht vorliegt. Vor JavaScript immer prüfen, ob Astro, HTML oder CSS reichen. Svelte, React oder Vue werden nicht eingeführt.

Die einzige Ausnahme ist das Umami-Tracking, siehe „Webanalyse“. Es ist ein Fremdskript und ohne eigenen Code angebunden; die Seite hängt nicht von ihm ab, ohne Skript bleibt sie vollständig nutzbar. Sonst gilt das Verbot unverändert.

## Kodex-Konzept

Die Rezeptdaten enthalten zwei redaktionelle Ebenen, die getrennt behandelt werden.

**Sachliche Ebene** — `titel`, `tags`, `zutaten`, `zubereitung`, `picture`. Wird unverändert übernommen und für SEO, Übersichten, Breadcrumbs und Navigation verwendet.

**Kodex-Ebene** — Felder mit dem Präfix `codex_`. Sie gehören zur mittelalterlichen Präsentation und sind ein Gestaltungselement.

`codex_titel` ist bewusst nicht identisch mit `titel`:

```text
Rezepttitel: Klassische Salzgurken (Milchsäuregärung)
Kodex-Titel: Von den gesalzenen Gürkchen und ihrer milden Gärung
```

Wenn Kodex-Texte erzeugt werden:

1. Das Rezept selbst bleibt unverändert.
2. `codex_titel` interpretiert das Rezept atmosphärisch.
3. `codex_einleitung` bleibt kurz.
4. Mittelalterlich klingen, aber verständlich bleiben.
5. Keine historischen Quellen, Zutaten oder Arbeitsschritte erfinden.
6. Der Stil bleibt über alle Rezepte hinweg konsistent.

## Ratgeber

`ratgeber` ist ein redaktionelles Gestaltungselement am Ende der Rezeptseite:

```json
"ratgeber": { "sprecher": "Connie", "text": "…" }
```

Es darf humorvoll sein und praktische Hinweise aus dem Rezept aufgreifen, aber keine sicherheitsrelevanten oder fachlichen Aussagen erfinden. Fehlt `ratgeber`, wird kein künstlicher Ratgeber erzeugt.

Aufbau der Ausgabe:

```text
┌────────────────────────────────────────────┐
│        ❦ Connies Ratschlag ❦              │
│                                            │
│   [ ] „Nimm dich der Gürkchen an ...“      │
│    ↑ Portrait                              │
│      (Text bleibt mittig)                  │
└────────────────────────────────────────────┘
```

* `<aside>` mit `aria-label`, Ornamente `✦` mit `aria-hidden="true"`, Zitattext in deutschen Anführungszeichen.
* Textbereich aus `<h2>` und `<blockquote>` bleibt immer exakt mittig, das Portrait steht links daneben.
* Reicht der Platz nicht, wandert das Portrait zentriert über den Text.
* Kein horizontales Scrollen, keine festen Pixelbreiten, nur `clamp()` und `aspect-ratio`.

### Portrait des Ratschlags

Die Portraits liegen in `src/pic/actors/`, der Dateiname entspricht `sprecher` in Kleinschreibung (`Connie → connie.png`). Die Zuordnung übernimmt `actorImageFor()` aus `src/lib/actorImages.ts`.

* Gibt es kein Portrait, wird der Ratschlag ohne Portrait gerendert. Kein kaputtes `<img>`, kein leerer Platzhalter, kein erfundenes Bild.
* Portraits dürfen **nie beschnitten** werden: kein `object-fit: cover`, kein `object-position`-Trick, kein abschneidender `border-radius`. `object-fit: contain` ist die Absicherung.
* Kein Rahmen, kein Schatten, keine abgerundeten Ecken. Die Buchmalerei steht frei im Text.
* Alt-Text wird aus `sprecher` abgeleitet, zum Beispiel „Connie in der Schreibkammer“.
* Auslieferung über `astro:assets` mit `Image`, `widths`, `sizes`, `loading="lazy"`, `decoding="async"`. Die mehreren Megabyte großen Quelldateien werden nie direkt referenziert.

### Layout des Ratschlags

Zwei symmetrische Außenspalten halten den Text trotz Portrait mittig:

```css
.recipe-advisor {
	container-type: inline-size;
}

.recipe-advisor__content {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
	align-items: center;
}

.recipe-advisor__portrait {
	grid-column: 1;
	justify-self: end;
	width: clamp(5.2rem, 9vw, 9.5rem);
	aspect-ratio: 2 / 3;
}
```

Reicht der Platz nicht mehr, schaltet eine Container-Query auf eine Spalte mit `justify-items: center` um. Die Schwelle muss mindestens betragen:

```text
max-width des Textes + 2 × (Breite des Portraits + Gap)
```

Aktuell `44rem` Text plus `2 × (9.5rem + 1.5rem)`, also `@container (max-width: 66rem)`. Das Zitat steht linksbündig in der Mitte, die Überschrift bleibt zentriert. Wird das Portrait vergrößert, muss die Schwelle mitwachsen, sonst wird der Textblock aus der Mitte geschoben. Ein reines `flex-wrap` reicht nicht, weil Text und Portrait dann als Gruppe zentriert würden.

## Wissensseite

Alle Wissenseinträge eines Kapitels stehen gebündelt auf `/kapitel/<kapitel>/wissen/`. Zusätzlich hat jeder Eintrag eine eigene Seite `/kapitel/<kapitel>/wissen/<info>/` mit vollständigem Text, `Article`-JSON-LD und passenden Rezepten. Die Sammelseite verlinkt nicht auf die Detailseiten, die alten `id`-Anker bleiben erhalten. Der Pfad entsteht über `infoPath(info)` in `src/lib/chapters.ts`; die Route ist `src/pages/kapitel/[chapter]/wissen/[info].astro`. Die Sammelseite ist über die Kapitelnavigation erreichbar, die Detailseiten über die Wissenskarten der Rezeptseiten.

Aufbau: Breadcrumbs, Überschrift mit Anzahlen, Sprungmarken-Navigation zu allen Gruppen, pro Gruppe ein `<section>`, pro Eintrag ein `<article>` mit `id={info.id}`. Gruppen-IDs erhalten das Präfix `gruppe-`, damit sie sich nicht mit einer `info.id` überschneiden. Ab 961 px steht die Sprungmarken-Navigation als klebende Seitenspalte rechts neben den Gruppen; darunter steht sie wieder als Block über dem Inhalt.

```text
──────── Was passiert bei der Fermentation? ────────   ← info.titel
Von der wundersamen Verwandlung des Gemüses           ← info.codex_titel
Wenn frisches Gemüse in rechter Weise …                ← info.codex_intro

  Von den kleinen unsichtbaren Helfern                  ← abschnitt.codex_titel
  Es sind gar kleine und dem Auge verborgene Wesen …   ← codex_text oder codex_liste
```

**Kodex-Feld zuerst, normales Feld als Fallback.** Die Helfer `codexText()` und `codexListe()` in `src/lib/infos.ts` übernehmen das:

| Kodex-Feld | Fallback | Verwendung |
| --- | --- | --- |
| `codex_titel` | `titel` | Überschrift |
| `codex_intro` | `intro` | Einleitung |
| `codex_text` | `text` | Absatz |
| `codex_liste` | `liste` | Aufzählung |
| `codex_titel` (Tabelle) | `tabelle.titel` | Tabellenbeschriftung |
| `codex_hinweis` | `tabelle.hinweis` | Hinweis unter der Tabelle |

Weitere Regeln:

* Der normale `titel` steht immer zusätzlich als kleine Zeile über der Kodex-Überschrift (`.codex-kicker`), damit der sachliche Begriff im Dokument steht.
* Fehlt ein Kodex-Feld, entsteht keine Lücke. Fehlt `abschnitte`, wird nur die Einleitung gezeigt.
* `tabelle` ist optional. Tabellen werden mit `<caption>` und `scope` ausgegeben.
* Gruppen werden nach Anzahl der Einträge absteigend sortiert, bei Gleichstand alphabetisch.
* Jede Sprungmarke im Inhaltsverzeichnis muss auch existieren. Tote Anker und doppelte IDs sind Fehler.
* Jedes Rezept nennt in `wissen: string[]` drei Info-IDs. `relatedInfos()` in `src/lib/infos.ts` und `relatedRecipesForInfo()` in `src/lib/recipes.ts` bauen die Querverweise in beide Richtungen. Unbekannte IDs sind ein Fehler, kein stiller Verweis ins Leere.

### Portraits auf der Wissensseite

Jeder Eintrag zeigt ein 128 × 128 großes Motiv aus `src/pic/smallactors/<kapitel>/` (je Kapitel neun quadratische PNGs, 640 × 640), direkt vor dem `.codex-kicker`.

* Auswahl über `assignPortraits()` in `src/lib/smallActors.ts`.
* Die Zuordnung ist **deterministisch**: pro Kapitel zwei gemischte Decks aus dessen neun Bildern, kein Bild direkt zweimal in Folge, bei zwei Builds identisches Ergebnis. Kein Zufall pro Build.
* `SMALL_ACTOR_SIZE` (128) ist die einzige Quelle für die Größe, nicht im Template hartzodieren.
* Ausgabe als `<Image>` mit `width`, `height`, `quality`, `loading="lazy"`, `decoding="async"`.
* Die Bilder sind rein illustrativ, deshalb `alt="" aria-hidden="true"`. Keine Motive beschreiben, die nicht belegt sind.
* Layout: ab 40rem Float links mit Textumbruch, darunter eigener Block über dem Kicker, damit der Kicker auf dem Handy nicht gequetscht wird. `.knowledge-entry::after` hält den Float im Eintrag.

## Chronik

Die Chronik eines Kapitels ist ein langer Lesetext und liegt unter `/kapitel/<kapitel>/chronik/`. Die Route in `src/pages/kapitel/[chapter]/chronik/index.astro` entsteht nur für Kapitel mit `history.md`; `hasChronik()` entscheidet, `loadChronik()` in `src/lib/chronik.ts` rendert die Teile.

* Quelle sind Markdown-Dateien unter `src/data/<kapitel>/history/`. `history.md` trägt Titel, Untertitel, Beschreibung und die Liste `kapitel` aus `{ titel, datei }`; Einleitung und Nachwort stehen im selben Blatt, die Zeitalter in den genannten Dateien. Eine fehlende Teil-Datei ist ein Build-Fehler, keine stille Lücke.
* Aufbau wie die Wissensseite: Kopfzeile über die volle Breite, Text links, klebende Sprungmarken rechts, unter 960 px einspaltig mit der Übersicht über dem Text. Die Chronik nutzt die `knowledge-*`-Klassen, kein zweites Grid.
* Überschriften: `<h1>` Chronik-Titel, `<h2>` je Zeitalter und für das Nachwort, `<h3>` Abschnitte, `<h4>` „Weiterforschen“. Gleichlautende Überschriften erhalten dateibezogene Anker (`weiterforschen-anfaenge`, `weiterforschen-laender-und-kulturen`, `weiterforschen-wissenschaft`); doppelte `id`-Attribute und tote Sprungmarken sind Fehler.
* Jedes Zeitalter zeigt eines der Motive 7, 8 und 9 aus `src/pic/smallactors/<kapitel>/` als dekoratives Bild. Portraits von Connie und Katze stehen nicht im Kopfbereich.
* Illustrationen im Markdown liegen unter `src/pic/chronic/<kapitel>/` und werden mit relativen Pfaden eingebunden. Astro optimiert sie; die Quellbilder sind auf 1024 px Breite begrenzt. Die Dateinamen sind ASCII und kleingeschrieben (`gaertopf.png`, `klosterstudium.png`), weil das EPUB sonst Umlaute und Leerzeichen in seinen Dateinamen meldet.
* `<title>` ist `Chronik: <Chronik-Titel>` ohne Markenzusatz. Die Meta-Beschreibung kommt aus `beschreibung` im Frontmatter, nicht aus dem Kapitel.
* Buch und EPUB setzen die Chronik hinter die Rezepte und das Wissen ihres Kapitels, in derselben Reihenfolge der Teile. Im Buch ist sie ein durchlaufender Lesetext mit eigenem Kopf und Einträgen in Inhalt und Lesezeichen; im EPUB bekommt jeder Teil ein eigenes Blatt. Details stehen in den Abschnitten „Buchdruck“ und „EPUB“.

## Design

Mittelalterliches Kochbuch auf Pergament: Pergament, warme Naturfarben, dunkle Tinte, dezente florale Ornamente, historische Serifenschriften, Buchmalerei-inspiriert. Hochwertig und ruhig, keine moderne Fantasy-Game-Optik. Lesbarkeit hat Vorrang vor Dekoration.

* Farben und Abstände kommen aus den Custom Properties am Anfang von `global.css`. Keine Hexwerte inline im Template.
* Keine festen Pixelbreiten für Layout und Typografie, dafür `clamp()`.
* Es darf niemals horizontales Scrollen entstehen.
* Rezeptlayout: auf Desktop Rezeptinformationen links und Rezeptbild rechts, auf kleinen Bildschirmen einspaltig, das Bild darf oberhalb stehen. Die Bildspalte ist auf 24 rem begrenzt, damit unter kurzen Einleitungen kein Leerraum entsteht.
* Lese-Fließtext steht auf allen Inhaltsseiten bei mindestens 17 px, Kapitälchen-, Kategorie-, Zähl- und Bildunterschrift-Labels bei mindestens 12 px. Kleiner Text erreicht gegen jeden Pergamentton mindestens 4,5:1 Kontrast; `--gold` bleibt Linien und Ornamenten vorbehalten. Ausgenommen sind Hauptnavigation, Kapitel-Navigation und Karten-Chrome; Buch und EPUB folgen eigenen Regeln.
* Kodex-Bereich und Rezeptdaten werden visuell getrennt, nicht vermischt.
* Keine dekorativen Bilder, die Layout oder Lesefluss stören.

### Startseite

Der Kopf der Startseite zeigt in `.hero__gallery` genau drei Motive:

* **Drei** Rezeptblätter, nicht die Einbände. Sie werden zur Build-Zeit mit `Math.random()` gezogen, ohne Doppelte, im Browser läuft dafür kein JavaScript. Zwei Builds können deshalb verschiedene Blätter zeigen.
* Es gibt keine Kachel mit Blattnummer über der Galerie (`.hero__gallery-label` ist entfernt). Die drei Folios behalten Größen und Rotationen, haben aber keinen Rahmen, keinen Hintergrund und keinen Schatten.
* Die Social Card der Startseite bleibt unabhängig vom Zufall und nimmt weiterhin das erste illustrierte Rezept.

## Bilder

Alle Bilder werden über `astro:assets` mit `Image` oder `getImage()` ausgeliefert, nie als Originaldatei referenziert. Responsive, optimiert, semantisch korrekt, mit sinnvollem Alt-Text.

Ein Konzept für die Erzeugung der Motive mit einem lokal betriebenen KI-Modell liegt in `docs/bilderzeugung-plan.md`. Die Erzeugung ist ein Entwicklungsschritt außerhalb des Builds.

| Ordner | Inhalt | Maße | Einsatz |
| --- | --- | --- | --- |
| `src/pic/pages/` | 55 Rezeptillustrationen, referenziert über das Feld `picture` der Rezeptdaten | 1024 × 1536 | Rezeptbild, Karten, Social Card |
| `src/pic/chapters/` | `lactation.png`, `gingerbug.png` | quadratisch | Kapitelblatt in Website, Buch und EPUB |
| `src/pic/actors/<kapitel>/` | `connie.png`, `katze.png` je Kapitel | 1024 × 1536 | Portrait im Ratschlag |
| `src/pic/smallactors/<kapitel>/` | 18 Motive, je Kapitel neun | 640 × 640 | Portrait auf der Wissensseite, Motiv in der Chronik |
| `src/pic/chronic/<kapitel>/` | Chronik-Illustrationen, referenziert aus dem Chronik-Markdown; Dateinamen ASCII und kleingeschrieben | 1024 × 512, Schlussbild 1024 × 683 | Chronik in Website, Buch und EPUB |
| `src/pic/categories/` | 36 Dateien, eine je Kategorie-Slug; genutzt werden die 24 Kategorien ab `MIN_CATEGORY_RECIPES` | 1254 × 1254 | Kachel auf `/kategorien/` |
| `src/pic/icons/` | `buch.png`, `pdf.png`, `epub.png` | 1254 × 1254, 1293 × 1217, 1254 × 1254 | Kopfbild und einziges Motiv der Download-Karten auf `/buch/` |
| `src/pic/cover/` | `front.png`, `back.png` (Einband), `print.png` (Druckfassung) | 1055 × 1491, 1308 × 945 | Einband im EPUB |

`pageImages.ts` verweist über das Feld `picture` der Rezeptdaten auf die Datei in `src/pic/pages/`, die Portrait-Module über `import.meta.glob` in `actorImages.ts` und `smallActors.ts`. Die Kapitelbilder lädt `chapters.ts` aus `src/pic/chapters/`.

### Responsive Breiten

Jedes `<Image>` mit `widths` braucht ein `sizes`, das die **gemessene** Layout-Breite beschreibt, nicht die Breite, die man erwartet. Die Karte ist auf dem Handy 178 px breit (Zwei-Spalten-Maschine unter 560 px), nicht `calc(100vw - 40px)`. Ein zu großes `sizes` lässt das Handy eine 720er-Datei laden, wo 360 genügen.

* Die Bruchpunkte in `sizes` müssen den Media Queries im Stylesheet entsprechen. Bei der Rezeptkarte sind das `.recipe-grid`: 1 Spalte ≤ 390 px, 2 ≤ 560 px, 3 ≤ 1120 px, 4 darüber; dazu die Shell-Begrenzung auf 1440 px.
* Die Galerie auf der Startseite kippt bei 781 px in ein anderes Layout; deshalb braucht `sizes` dort eine Stufe für ≤ 560, ≤ 780 und ≤ 1440 px.
* Breitenstufen so wählen, dass jede gemessene Breite mal Device-Pixel-Ratio auf eine Stufe fällt. Das 360er-Stufendeckt die Zwei-Spalten-Karte bei DPR 2, das 600er bei DPR 3.
* `quality` für die Buchmalerei liegt bei 74 (Karten) und 78 (Hero, Galerie). WebP bei q64 ist barely smaller als q72, darunter lohnt der Qualitätsverlust nicht.
* Gemessen wird mit Puppeteer über `offsetWidth`, nicht über `getBoundingClientRect()` — die Hero-Folios sind rotiert und der Rect enthält die Drehung.
* Der Hero des Rezeptblatts trägt `fetchpriority="high"`, weil er das LCP-Element ist.
* Markdown-Bilder kennen kein `sizes`. Die globale Vorgabe `image.layout: 'constrained'` in `astro.config.mjs` erzeugt das `srcset`; die Quellbilder der Chronik sind deshalb auf 1024 px begrenzt. Bildkomponenten mit eigenen `widths`/`sizes` behalten ihre Werte.

### Verwandte Rezepte

Am Ende jeder Rezeptseite stehen drei verwandte Blätter in `.recipe-related`, nach dem Ratgeber.

* Auswahl über `relatedRecipes()` aus `src/lib/recipes.ts`: geteilte `tags`, das Ober-Tag `Gemüse` zählt nicht, sonst hängt hinter jedem Blatt dasselbe Blatt. Bei Gleichstand entscheidet `titel` alphabetisch — die Reihenfolge ist fest und nicht zufällig.
* Alle 55 Rezepte haben verwandte Blätter. Fehlen sie dennoch, bleibt die Sektion aus, statt leere Links zu zeigen.
* Der Link zeigt den sachlichen `titel` als führende Zeile und darunter den `codex_titel` klein und kursiv, kein `aria-label` — der sichtbare Text ist der zugängliche Name. Das `aria-label` der Karte war entbehrlich, weil Kodex- und Rezepttitel ohnehin im Linktext stehen; Lighthouse meldete es als `label-content-name-mismatch`, weil es den sichtbaren Text „Rezept öffnen" nicht enthielt.
* Die Wissenskarten unter „Mehr dazu“ nutzen dieselben Rollen: `info.titel` führt, das Kategorie-Label steht klein darunter. Jede Karte trägt zusätzlich ein rein dekoratives Ornament aus `infoKategorieOrnament()`, das für Screenreader ausgeblendet ist und nicht in den Linknamen fällt.

### Kategorieseite

`/kategorien/` zeigt je Kategorie eine Kachel aus Text links und Bild rechts.

* Der Dateiname in `src/pic/categories/` ist der Kategorie-Slug aus `categorySlug(tag)`, also ASCII und kleingeschrieben: `Möhre → mohre.png`, `Rote Bete → rote-bete.png`, `Wurzelgemüse → wurzelgemuse.png`. Kein `ue` statt `u`, keine erfundenen Namen.
* Die Zuordnung übernimmt `categoryImageFor()` aus `src/lib/categoryImages.ts`.
* Fehlt für einen Slug ein Bild, wird die Kachel ohne Bild gerendert. Kein kaputtes `<img>`, kein leerer Platzhalter.
* Die Bilder sind rein illustrativ, der Kategoriename steht als Text daneben. Deshalb `alt="" aria-hidden="true"`.
* Das Bild steht rechts vom Text, der Pfeil darunter. Breite über `clamp()`, Seitenverhältnis aus der Quelle, `object-fit: contain`, damit nichts beschnitten wird.

### Tags und Kategorien

Die Kategorien entstehen **allein** aus den `tags` der Rezepte. Es gibt keine eigene Kategorienliste im Code und keine festen Seiten pro Kategorie.

* Der Slug ist `categorySlug(tag)`, also `slugify(tag)`. Der Anzeigename ist der Tag selbst. Zwei Tags dürfen nie denselben Slug ergeben, sonst entstehen zwei Seiten mit identischem Titel. Aktuell 56 Tags, 56 Slugs, keine Kollision.
* Kategorien mit weniger als `MIN_CATEGORY_RECIPES` (2) Rezepten bekommen keine eigene Seite. Die Grenze steht nur in `src/lib/recipes.ts`; `kategorien/index.astro` filtert die Kacheln, `kategorien/[category].astro` die Routen, und die Tag-Chips der Rezeptseite verlinken solche Tags nur als Text (`span`) statt als `a`.
* **Kein Tag-Literal in Templates.** Tags in `src/data/*.json` sind Anzeigenamen mit Umlaut und dürfen umbenannt werden. Wer ein bestimmtes Tag in Code prüft, nimmt `isGeneralTag(tag)` beziehungsweise `hasGeneralTag(recipe)` aus `src/lib/recipes.ts` und vergleicht über `slugify`. Ein hart verdrahtetes `"gemuese"` hat `recipeCategory` auf allen 55 Rezeptseiten und den Chipfilter auf allen 55 Karten stillschweigend abgeschaltet, nachdem das Tag in den Daten zu `"Gemüse"` umbenannt wurde.
* Ein Tag darf in einem Rezept nicht doppelt stehen. `kategorien/index.astro` zählt Tag-Vorkommen statt Rezepte, `kategorien/[category].astro` schiebt das Rezept sonst zweimal in die Liste.
* Das Ober-Tag `Gemüse` trägt für Leser, interne Verlinkung und JSON-LD nichts. Es wird auf Rezeptkarten ausgeblendet und liefert nur `recipeCategory`. Rezepte ohne Ober-Tag, etwa die Obstfermente, bekommen deshalb kein `recipeCategory`. Das ist gewollt.
* Wer einen Tag hinzufügt, braucht ein Bild in `src/pic/categories/<slug>.png`. Fehlt es, rendert die Kachel ohne Bild. Umgekehrt ist ein Bild ohne Slug ein Waisenbild und gehört gelöscht, weil die Quelldatei im Repository liegen bleibt. Seit `MIN_CATEGORY_RECIPES` gilt das auch für Bilder von Kategorien mit nur einem Rezept: sie werden nirgends gezeigt. Aktuell ungenutzt: `Exotische Früchte.png` (kein Slug, Verstoß gegen die Namensregel) und die Bilder der 11 Kategorien unter der Grenze; in `src/pic/pages/` liegt `gingerbug.png` als Waise ohne Rezeptreferenz.

### Einstiegsseiten

Vier Suchintentionen haben je eine kanonische Seite. Die 55 Rezeptblätter werden dafür nicht umgeschrieben.

* `src/data/Einstiegsseiten.json` ist die einzige Quelle für H1, `<title>`, Description, Lead, Kicker, Wissens-IDs, Kartenreihenfolge und Saison-Werte. Diese Texte stehen nicht als Literale in `.astro`-Templates; `src/lib/landingPages.ts` ist der einzige Zugriff darauf.
* `{anzahl}` in `title` und `description` wird zur Build-Zeit durch die tatsächliche Rezeptzahl ersetzt. Ein fehlender Platzhalter, ein unbekanntes Rezept in `reihenfolge`, eine unbekannte Saison oder eine tote Wissens-ID ist ein Build-Fehler, kein leerer Platz.
* Ginger Bug, Kimchi und Sauerkraut bleiben bestehende Kategorieseiten mit eigenem, datengesteuertem Text. `/saison/herbst-winter/` ist die einzige neue Route. `/kapitel/gingerbug/rezepte/` bleibt ein Kapitelregister mit eigenem Titel und verweist auf die Einstiegsseite; es gibt keinen zweiten „Ginger Bug Rezept"-Titel.
* Jede Einstiegsseite ist sichtbar verlinkt: über `/kategorien/` und die passenden Kapitel-Rezeptlisten; die Saison-Seite zusätzlich über die betroffenen Rezeptblätter. Die Hauptnavigation bleibt ohne Saison-Punkt. Kategorien ohne Eintrag behalten die bisherige schematische Erzeugung.
* `saison: string[]` ist ein optionales Rezeptfeld; die erlaubten Werte stehen in `Einstiegsseiten.json`. In den Einstiegsseiten stehen keine Tag- oder Rezeptnamen als Literale.
* `SeoHead.astro` und die Sitemap-Konfiguration bleiben unverändert; die Sitemap folgt den gebauten Routen.

## SEO

Jede Seite rendert ihre Meta-Tags über `src/components/SeoHead.astro`. Meta-Tags nicht von Hand duplizieren.

Jede Rezeptseite liefert:

* eindeutigen `<title>`
* Meta Description
* Canonical URL
* semantisches HTML
* Recipe JSON-LD
* sinnvolle Bild-Alt-Texte

Rezeptdaten, die nicht aus der Quelle stammen, werden nicht erfunden.

### Strukturierte Daten sitweit

`SeoHead.astro` erzeugt die JSON-LD-Daten einer Seite selbst. Seiten bauen kein eigenes `<script type="application/ld+json">` mehr, sondern übergeben:

| Prop | Inhalt |
| --- | --- |
| `breadcrumbs` | Pfaddaten der sichtbaren Brotkrümelnavigation, z. B. `{ name: 'Wissen', path: '/kapitel/lactation/wissen/' }`, wird zu `BreadcrumbList` |
| `itemList` | `{ name, items }` einer sichtbaren Liste, etwa alle Rezepte einer Kategorie, wird zu `ItemList` |
| `jsonLd` | seitenspezifische Objekte, zum Beispiel das `Recipe` der Rezeptseite |
| `noindex` | setzt `<meta name="robots" content="noindex, follow">`, benutzt nur die Fehlerseite |

Jede Seite bekommt zusätzlich `WebSite` und `Organization`. Alle absoluten URLs entstehen aus `base` und der Canonical-URL der Seite, nicht in den Templates. Die Helfer liegen in `src/lib/seo.ts`: `siteObjects()`, `breadcrumbObjects()`, `itemListObject()`, `recipeDescription()` und `shorten()`.

Weitere Regeln:

* `title` bleibt unter etwa 60 Zeichen, die Meta Description unter 155. Läuft ein Rezept-Titel darüber, entfällt der Markenzusatz `| Das Ferment`, weil die Marke ohnehin in `WebSite` steht.
* Die Meta Description einer Rezeptseite ist `recipeDescription()`: sachlicher `titel`, danach die Kodex-Einleitung, am Wortende gekürzt. Ein eigenes Verfassen von Beschreibungen für Rezepte gibt es nicht.
* Der sachliche `titel` ist die große, visuell führende `<h1>` der Rezeptseite. Der `codex_titel` steht darunter als kursive, kleinere Unterzeile. Damit trägt die Überschrift den Suchbegriff und die Rangfolge ist eindeutig. Buch und EPUB behalten ihre eigene Überschrift.
* Die Chronik-Seite setzt `<title>` und `og:title` aus dem Chronik-Titel, nicht aus dem Kapiteltitel, und nimmt die Meta-Beschreibung aus `beschreibung` im Frontmatter. Der Markenzusatz entfällt, sobald der Titel dadurch über etwa 60 Zeichen wüchse.
* Die Tags der Rezeptseite verlinken ihre Kategorieseiten über `categorySlug()`. Tags in `RecipeCard.astro` bleiben Text, weil die Karte von einem einzigen Anker umschlossen ist und ein zweiter Anker darin ungültiges HTML ergäbe.
* Die Fehlerseite steht auf `noindex` und taucht nicht in der Sitemap auf. Die Sitemap-Integration schließt sie von selbst aus, weil sie kein Verzeichnis-Routenblatt ist; nach einem Build einmal nachsehen.

### JSON-LD der Rezeptseite

| Property | Quelle |
| --- | --- |
| `name` | `titel` |
| `description` | derselbe Wert wie die Meta Description, also `recipeDescription()` |
| `image` | `picture`, zwei Breiten (800 px und 1200 px) als `ImageObject` |
| `inLanguage` | `"de"` |
| `url`, `mainEntityOfPage` | Canonical URL der Seite |
| `author` | `Person` aus `personObject()` in `src/lib/seo.ts`: `AUTHOR_NAME`, URL `/ueber-diese-seite/` |
| `publisher` | Organization „Das Ferment“ |
| `totalTime` | aus `zubereitung` abgeleitet |
| `recipeCategory` | `hasGeneralTag(recipe) ? GENERAL_TAG_LABEL : undefined` |
| `keywords` | `tags` |
| `recipeIngredient` | `zutaten` |
| `recipeInstructions` | `zubereitung` als `HowToStep` |

Zusätzlich ein `BreadcrumbList` für die vorhandene Brotkrümelnavigation: `Startseite → Rezepte → <Rezepttitel>`. `SeoHead.astro` legt die `Person` außerdem auf jeder Seite als eigenes JSON-LD-Objekt ab; die Wissensdetailseiten übernehmen sie als `author` ihres `Article`. Beim Autor gibt es bewusst kein `image` und kein `sameAs`, solange kein Foto und keine belegten Profile vorliegen. Erfundene Angaben gehören nicht ins strukturierte Datenmaterial.

* URLs in JSON-LD sind absolut und enthalten den `base`-Pfad.
* Unbekannte Werte werden weggelassen, nicht geraten. `undefined` fällt beim Serialisieren automatisch weg.
* `totalTime` liefert `totalTimeIso(recipe)` aus `src/lib/recipes.ts`. Die Funktion sucht Angaben der Form „3 bis 5 Tage“, rechnet sie in Minuten um und gibt die obere Grenze als ISO-8601-Dauer zurück, zum Beispiel `P5D`. Das ist die im Rezepttext genannte Gärdauer, keine frei erfundene Zeit.

Diese Properties werden **nicht** erzeugt, weil die Datenquelle sie nicht hergibt: `nutrition`, `aggregateRating`, `review`, `recipeYield`, `datePublished`, `dateModified`, `recipeCuisine`. Falls sie später in den Kapitel-JSON-Dateien unter `src/data/` ergänzt werden, dürfen sie ins JSON-LD aufgenommen werden.

### Social Media Cards

`SeoHead.astro` erzeugt neben den klassischen Tags alle Open-Graph- und Twitter-Tags: `og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt` sowie `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.

* Rezeptseiten nutzen `og:type="article"`, alle übrigen `website`.
* Das Card-Bild erzeugt `socialCard()` aus `src/lib/social.ts`.
* Format ist **JPEG**, weil Twitter keine WebP-Cards unterstützt.
* Zielformat ist 1200 × 630 (`summary_large_image`). Die Bildservice von Astro vergrößert nie (`withoutEnlargement`), deshalb werden `og:image:width` und `og:image:height` aus `min(Ziel, Quellmaß)` berechnet. Die Quellbilder sind 1024 × 1536, die Karten daher 1024 × 630.
* Bildmotive: `fit: "cover"` mit `position: "top"`, damit der obere Bildbereich erhalten bleibt. Dieser Crop betrifft nur die Card, nie die Portraits im Text.
* Ohne passendes Motiv fällt die Seite auf `twitter:card="summary"` ohne Bild zurück. Das gilt für die Wissensseiten, `/ueber-diese-seite/` und `/impressum/`.
* Übersichtsseiten ohne eigenes Motiv nehmen das erste illustrierte Rezept über `coverImageFor()` aus `src/lib/pageImages.ts`.
* Alle URLs in den Meta-Tags sind absolut und enthalten den `base`-Pfad.
* `twitter:site` und `twitter:creator` werden weggelassen, solange es keine echten Accounts gibt.

## Impressum

`/impressum/` nennt Anbieter, Anschrift und Kontakt sowie die Bildrechte. Die Angaben stehen als Konstanten im Frontmatter von `src/pages/impressum/index.astro`.

* Die E-Mail wird sichtbar in der Form `amkaltenpolar71(at)gmail.com` ausgegeben, verlinkt aber als echtes `mailto:amkaltenpolar71@gmail.com`, damit sie anklickbar bleibt.
* Der Bildrechtshinweis ist ein eigener Abschnitt mit eigenem Kicker und wird wortgleich wiedergegeben, nicht zusammengefasst.
* Der Abschnitt „Hinweis zur KI-Unterstützung" steht zwischen Bildrechten und Reichweitenmessung: Die Buchmalereien entstehen mit einem lokal betriebenen KI-Modell, ohne Cloud-Dienst. Der Abschnitt „Bildrechte und Nutzung" bleibt davon unberührt und wird nicht umformuliert.
* Zusätzlich verlinkt die Seite auf das Impressum von am-kalten-polar.blogspot.com für fortlaufend aktualisierte Angaben.

## Kontaktformular und Datenschutz

`/kontakt/` verschickt die Nachricht als HTML-`POST` an `https://api.web3forms.com/submit`. Der Access-Key steht bewusst als verstecktes Feld im ausgelieferten HTML, so wie die öffentliche Umami-Kennung: Web3Forms ist ein reiner Formulardienst, der Key ist kein Geheimnis. Der Schutz liegt in der im Web3Forms-Dashboard festgelegten Domain-Einschränkung; der Absender erhält zusätzlich eine Bestätigungsmail. Das versteckte Feld `botcheck` ist ein Honeypot und bleibt für Menschen leer. Neue Felder gehören ins Formular, nicht in ein clientseitiges Skript.

`/datenschutz/` ist die zentrale Erklärung und verlinkt von Kontaktformular, Impressum und Footer. Sie beschreibt Hosting, Umami Cloud und Web3Forms mit Zweck, Speicherdauer und Widerruf. Wer einen dieser Dienste austauscht, prüft alle drei Stellen: Formularhinweis, Impressum-Abschnitt „Reichweitenmessung" und Datenschutzseite.

## Buch-Download

`/buch/` bietet die beiden Ausgaben des Buchs zum Laden an: PDF und EPUB. Die Dateien gehören weder zum Repository noch zum Site-Build. Sie entstehen in `.github/workflows/buch-pdf.yml` mit `npm run make:pdf` und `npm run make:epub` und liegen im GitHub-Release `buch`:

    https://github.com/DrGonzales/dasferment/releases/download/buch/das-ferment.pdf
    https://github.com/DrGonzales/dasferment/releases/download/buch/das-ferment.epub

* Die Links stehen als Konstante `releaseUrl` im Frontmatter von `src/pages/buch/index.astro`, der Release-Tag als `env.TAG` in der Workflow-Datei. Stimmt nur einer der beiden nicht, hängt die Seite toten Downloads aus.
* Kopfbild ist `src/pic/icons/buch.png`. Die beiden Ausgaben-Karten zeigen nur das Format-Symbol aus `src/pic/icons/`, nicht die Einbände. Alle Motive sind rein illustrativ, deshalb `alt=""` und `aria-hidden="true"`. Die Linktexte sind fest: „PDF herunterladen“ und „EPUB herunterladen“.
* Das Layout steht in `global.css` als `.book-intro__motiv`, `.download-list` und `.download`: Format-Symbol mit `width: clamp()`, großes Format-Label, Nutzungszeile, Kacheln über `flex-wrap`, kein eigenes Stylesheet und keine feste Pixelbreite.
* `SeoHead` bekommt die Social Card über `coverImageFor()` wie die Übersichtsseiten.
* Download-Klicks werden als Umami-Events gezählt, siehe „Webanalyse“.

## Webanalyse

`src/components/Analytics.astro` ist die einzige Stelle mit einem clientseitigen Skript und die einzige Ausnahme vom JavaScript-Verbot. Der Plan mit den Entscheidungen liegt in `docs/umami-plan.md`.

* Umami Cloud, Script `https://cloud.umami.is/script.js`, Kennung `cb4db255-4651-4c36-b97e-6273974b8c10`. Die Kennung ist öffentlich und steht deshalb im Bauteil, nicht in einer Umgebungsvariable.
* Eingebunden wird `Analytics` allein in `SeoHead.astro`, damit jede Seite genau ein Script-Tag bekommt. Buch (`src/book/`) und EPUB (`src/epub/`) haben ein eigenes `<head>` und bleiben ohne Messung.
* Das Script steht auf `is:inline` und `defer`: exaktes Markup, nicht render-blocking. `Astro.site.hostname` setzt `data-domains`, damit nur die echte Domain zählt und lokale Builds, Vorschauen und `dev` still bleiben. `data-do-not-track` achtet das Do-Not-Track-Signal.
* Die Web-Vitals-Messung (`data-performance`) bleibt aus. Seitenaufrufe und Verweise sind die Voreinstellung und werden nicht abgeschaltet.
* Die Download-Events stehen als `event` im `downloads`-Array in `src/pages/buch/index.astro`, ausgegeben als `data-umami-event`. Die Namen sind fest: `pdf-download` und `epub-download`. Ein neuer Download braucht nur einen Eintrag mit `event`, kein eigenes Skript.
* Gezählt wird der Klick, nicht der fertige Download. Die Zahl der fertigen Downloads bleibt beim GitHub-Release und hat keinen Bezug zur Quellseite.
* Neue Ereignisse bleiben deklarativ über `data-umami-event`. Kein Inline-JavaScript und kein `onclick`, solange Umami die Attribute selbst auswertet.
* `cloud.umami.is` steht auf EasyPrivacy und den AdGuard-Tracking-Listen (`||umami.is^$third-party`). Werbeblocker blockieren Skript und Sende-Endpunkt, in der Konsole steht dann „Laden fehlgeschlagen für das `<script>` …“. Das ist kein Fehler der Seite, sondern erwarteter Datenverlust; die Zahlen bleiben eine Stichprobe. Volle Abdeckung bräuchte selbst gehostetes Umami.
* Der Abschnitt „Reichweitenmessung“ in `src/pages/impressum/index.astro` gehört zur Ausnahme. Wer die Messung ändert, prüft ihn mit.

## Konventionen

* Einrückung mit Tabs in `.astro`, `.ts` und `.css`.
* Komponenten `PascalCase.astro`, Seiten `kebab-case.astro` in `src/pages/`, Hilfsmodule `camelCase.ts` in `src/lib/`.
* CSS-Klassen nach dem bestehenden Schema: Block, dann `__` für Teile, Zustände mit `is-`/`has-`.
* Texte in der Oberfläche auf Deutsch, Codebezeichner auf Englisch.
* Keine unnötige Abstraktion. Bestehende Helfer in `src/lib/` zuerst verwenden, bevor neue entstehen.
* Keine Kommentare, die offensichtlichen Code erklären. Nur Hinweise, warum eine Regel existiert.

## Buchdruck

Das Rezeptbuch existiert als zweite Ausgabe: `astro.book.config.mjs` baut `src/book/` nach `dist-book/`, `scripts/make-pdf.mjs` rendert daraus mit Puppeteer und Paged.js das PDF. Der ausführliche Plan mit allen Entscheidungen, Messwerten und den Stolperfallen von Paged.js 0.4.3 liegt in `docs/buchdruck-plan.md`.

* **Getrennte Ausgabe, gemeinsame Daten.** `src/data/` und `src/lib/` werden von beiden Ausgaben genutzt, `src/lib/book.ts` gehört zu beiden. Build, Layout-Hülle und Stylesheet sind getrennt.
* Die Buchausgabe ändert **keine** der obigen Regeln. `global.css` bleibt das einzige Stylesheet der Website, `npm run build` bleibt bei 195 Seiten. Kein `@page`, kein Print-Stylesheet und keine Drucklogik gehören in die Website.
* Das PDF entsteht in einem Durchlauf. `make-pdf.mjs` schreibt Kolumnentitel, Inhaltsverzeichnis und Lesezeichen in das bereits umgebrochene DOM und ruft Paged.js nicht erneut auf.
* Neue Rezepte oder Wissenseinträge brauchen im Buch nichts außer Daten: Reihenfolge, Anker, Kolumnentitel, Inhaltsverzeichnis und Register entstehen aus `src/lib/book.ts` und dem Template.
* Geänderte Seitenzahlen sind normal. Nach jedem Umbruch neu bauen und die Seitenzahl im PDF prüfen, nicht im DOM.
* `pagedjs`, `puppeteer`, `pdf-lib`, `hypher` und `hyphenation.de` sind devDependencies und exakt gepinnt. Vor einem Upgrade Paged.js prüfen: Der Kolumnentitel umgeht `string-set` wegen eines Fehlers in Version 0.4.3.

### Was im Buch gilt und auf der Website nicht

* A5 mit 3 mm Beschnitt, `marks: crop`, Satzspiegel 117 × 180 mm, Seitenzahl außen, Kolumnentitel außen.
* Reihenfolge: Titel, Inhalt, Vorwort, Gestalten, dann je Kapitel ein Kapitelblatt mit Beschreibung und Bild, gefolgt von den Rezepten, dem Wissen und der Chronik des Kapitels. Am Ende steht das Register.
* Die Gestalten Connie und Katze stehen im Buch nach dem Vorwort und auf der Website unter `/ueber-diese-seite/`. Beide Ausgaben lesen `FIGUREN` aus `src/lib/figuren.ts`, die Texte stehen nirgends im Template.
* Ein Rezept je Blatt, innerhalb seines Kapitels nach `order` und JSON-Reihenfolge, Register der Rezepte am Ende, darin alphabetisch nach Zutat. Ohne Anzahl der Rezepte je Zutat, die Rezepte zweispaltig mit `codex_titel` und Seitenzahl.
* Jedes Rezept ist ein Blatt: Das Bild steht auf der rechten Seite (Recto), der Rezepttext beginnt auf der Rückseite (Verso). Wird der Text länger als eine Seite, läuft er auf der nächsten Seite weiter; der Umbruch schiebt dann eine Leerseite dazwischen, damit das Bild des nächsten Rezepts wieder rechts steht.
* Überschrift: nur `codex_titel`, groß. Der sachliche `titel` steht nicht im Buch.
* Kein Header, Footer, keine Brotkrümelnavigation, keine Site-Shell.
* Kategorien im Buch kommen aus denselben `tags` wie auf der Website und folgen denselben Regeln: `isGeneralTag()` und `universalTags()` aus `src/lib/book.ts` halten das Ober-Tag und alle gemeinsamen Nenner aus den Blättern und aus dem Register. `universalTags()` zählt **Rezepte**, nicht Tag-Vorkommen, sonst macht ein doppeltes Tag in einem Rezept ein seltenes Tag zum scheinbar gemeinsamen. Das Blatt „Fermentierte Schlehen“ trägt `Obst`, `Wildobst`, `Schlehe` und `Beeren` statt `Gemüse`; ohne den Rezeptzähler stünde `Gemüse` danach auf 39 von 55 Blättern.
* Bild und Text getrennt: `.recipe-plate` steht im Markup vor `.recipe`, `break-before: right` auf `.recipe-plate`, `break-before: left` auf `.recipe`. Leerseiten entstehen aus dieser Regel, nicht aus festen Seiten.
* Die Bildseite trägt nur das Bild: keine Bildunterschrift und keinen Kolumnentitel. `data-book-ref` steht deshalb nur am Text, damit das Inhaltsverzeichnis nicht auf eine Bildseite zeigt.
* Typografie in `pt`, keine Media Queries, kein `vw`, keine Container Queries.
* Kein Blocksatz. `body` steht auf `text-align: left`, und `html [data-align-last-split-element="justify"]` hält die von Paged.js gesetzte letzte Zeile auf `auto`, damit weder Fließtext noch geerbte Überschriften gedehnt werden.
* Bilder mit Transparenz bleiben PNG. Als JPEG verliert sharp den transparenten Grund und füllt ihn schwarz. Das gilt für `smallactors/*`; `pages/*` und `actors/*` sind deckend und laufen als JPEG.
* Alle Bilder über `astro:assets` mit `getImage` in fester Breite, keine Originale im PDF. Die Markdown-Bilder der Chronik laufen über die Bildaufbereitung von Astro und werden in Satzspiegelbreite gesetzt, nicht beschnitten.
* Die Chronik steht als `.chronik` hinter dem Wissen ihres Kapitels: Kopf mit Titel, dann Einleitung, je Zeitalter ein `.chronik__zeitalter` mit Motiv und Überschrift, zuletzt das Nachwort. Jedes Zeitalter beginnt auf einer neuen Seite, ein erzwungenes Recto wäre hier nur eine Leerseite. Anker und Inhaltsverzeichnis entstehen aus `chronikAnchor()` und `chronikTeilAnchor()` in `src/lib/book.ts`.
* **Bilder vor dem Umbruch laden.** Die Markdown-Bilder der Chronik tragen `loading="lazy"`. Paged.js misst ihre Höhe dann als null und der Umbruch dreht sich im Kreis, statt weiterzugehen. `make-pdf.mjs` und `buch-pruefen.mjs` stellen deshalb alle Bilder auf `eager` und warten ihr Laden ab, bevor `preview()` läuft.
* **Keine Regel mit `:first-of-type` und `+` zugleich.** Paged.js 0.4.3 übersetzt beide in eigene Attribut-Regeln und entfernt die Regel dabei aus dem Stylesheet; stehen beide in einer Regel, bricht der Umbruch mit „item doesn't belong to list“ ab. Die Geschwister- und die Erstkind-Regel stehen deshalb getrennt, und statt `:first-of-type` steht `:first-child`.
* Das Rezeptbild füllt die ganze Seite: 154 × 216 mm inklusive 3 mm Beschnitt, über Negativ-Margen der Recto-Ränder plus Beschnitt. `object-fit: cover` schneidet von der 2:3-Quelle oben und unten je rund 7,5 mm ab. `margin: 0` auf `.recipe-plate__frame` ist Pflicht, sonst schiebt der Standardrahmen des `<figure>` das Bild um 80 px schmaler.

## EPUB

Das Buch hat eine dritte Ausgabe: `astro.epub.config.mjs` baut `src/epub/` nach `dist-epub/`, `scripts/make-epub.mjs` schreibt daraus `dist-epub/das-ferment.epub`, `scripts/epub-pruefen.mjs` prüft das fertige Archiv mit eigenen Regeln und mit epubcheck.

* **Getrennte Ausgabe, gemeinsame Teileiste.** `src/lib/epub.ts` ist die einzige Quelle für Reihenfolge, Anker, Dateinamen und Titel. Aus ihr entstehen die Blätter im Build, das Inhaltsverzeichnis und die Spine. Website, Buch und EPUB lesen dieselben Daten.
* **Ein Blatt je Datei.** `src/epub/pages/[slug].xhtml.ts` rendert über `experimental_AstroContainer` eine `.xhtml`-Datei je Eintrag der Teileiste. Die Kennung dagegen, `src/epub/pages/epub-manifest.json.ts`, schreibt die Teileiste als JSON, weil der Packer als reines Node-Skript kein TypeScript aus `src/lib/` importieren kann.
* **Reihenfolge, wie im Buch.** Titel, Vorwort, Gestalten, dann je Kapitel ein eigenes Kapitelblatt, gefolgt von den Rezepten, dem Wissen und der Chronik des Kapitels. Am Ende steht das Register. Die Wissensgruppen haben keine eigene Datei, ihre Überschrift steht im Inhaltsverzeichnis und zeigt auf den ersten Eintrag der Gruppe, ebenso wie die Sprungmarken der Wissensseite nur vorhandene Anker nennen. Die Chronik hat je Teil ein Blatt: Einleitung, jedes Zeitalter, Nachwort. Jedes Blatt trägt die Chronik als `<h1>` und den Titel seines Teils als `<h2>`, weil die Markdown-Dateien mit `<h3>` beginnen und ein Sprung von `h1` auf `h3` die Ebenenfolge bräche.
* **Astro liefert kein XHTML.** Leere Elemente bleiben offen, und `alt=""` fällt weg. `make-epub.mjs` parst die Ausgabe mit `htmlparser2` als HTML und schreibt sie mit `dom-serializer` als XML (`xmlMode`, `selfClosingTags`, `encodeEntities: 'utf8'`). Das steht in `alsXhtml()`. Dort fallen auch `loading` und `decoding` an Bildern weg: Astro setzt sie an Markdown-Bilder, die XHTML-Definition des EPUB kennt sie nicht und epubcheck meldet sie als Fehler.
* **Kein WebP im Archiv.** WebP ist kein Kernformat eines EPUB. Markdown-Bilder nennen kein Format, und der Sharp-Dienst machte daraus WebP. `astro.epub.config.mjs` bindet deshalb `src/epub/bilddienst.mjs` ein, das ohne Formatangabe PNG zurückgibt. Ein `quality` für PNG scheidet aus: sharp quantisiert dann, und die Buchmalerei bekäme Streifen. Alle Bilder aus `src/epub/` rufen ihr Format selbst auf und laufen unverändert durch.
* **Keine CSS-Variablen im Stylesheet.** epubcheck meldet `--name` als `CSS-008`, weil sein Parser nur CSS 2.1 kennt. Farben stehen deshalb als Wert an jeder Stelle. Das Stylesheet gehört keinem der beiden anderen Ausgaben.
* **`getImage`-Pfade sind das Layout des Archivs.** Die Blätter liegen unter `EPUB/text/`, Assets unter `EPUB/assets/` und `EPUB/images/`, Schriften und Styles eine Ebene höher. Ordnernamen sind deshalb vertraglich zwischen `src/epub/` und `make-epub.mjs`. Ein Verweis, der nicht aufgeht, bedeutet einen Fehler in einer der beiden Seiten.
* **Nur referenzierte Bilder wandern ins Archiv.** Der Build legt neben den bearbeiteten Bildern auch die unveränderten Originale aus `src/pic/` in `assets/`. `make-epub.mjs` sammelt deshalb die `../assets/`-Verweise aus den Blättern und nimmt genau diese Dateien. Was im Ordner liegt, zählt nicht.
* **Einband und Rückseite** liegen als PNG in `src/pic/cover/`, werden im Packer über `sharp` zu JPEG (Qualität 88) und stehen als `cover-image` im Manifest. Die neun Motive der Wissensseite bleiben PNG, weil ein transparenter Grund sonst schwarz gefüllt wird.
* **Das Archiv entsteht ohne fremdes ZIP-Skript.** `make-epub.mjs` schreibt lokale Kopfzeilen und Inhaltsverzeichnis selbst. Der `mimetype`-Eintrag ist erster Eintrag und unkomprimiert, sonst öffnet kein Leser die Datei.
* **Der Packer ist eigen.** Er kennt die Daten nur über die JSON-Kennung, die der Build schreibt, und wirft einen Fehler, wenn Blatt und Teileiste auseinanderlaufen.
* `htmlparser2`, `dom-serializer`, `epub-check` und `sharp` sind devDependencies und exakt gepinnt. `sharp` liegt auch als Abhängigkeit von Astro darunter, wird aber hier direkt angesprochen und deshalb eigenständig gepinnt.

### Was im EPUB gilt und im Buch nicht

* Jeder Eintrag ist eine eigene Datei, damit ein Lesegerät blättern und springen kann. Der Umbruch entsteht beim Lesen, nicht beim Bauen: keine Media Queries, keine feste Satzbreite, keine `pt`-Typografie.
* Der sachliche `titel` steht neben dem `codex_titel`, weil Leser in der Volltextsuche nach dem Rezeptnamen suchen, nicht nach dem Kodex-Titel. Im Buch steht er nicht.
* Schriften werden eingebettet (`EBGaramond-Regular`, `-Italic`, `-SemiBold`, `Cinzel-Regular`) mit den OFL-Lizenzen im Archiv. epubcheck meldet dafür ein `INFO(CSS-007)` über den Schrifttyp; das trifft jede eingebettete TTF und ist kein Befund.
* Seitenzahlen gibt es nicht. Das Register verweist mit `href` auf das Blatt, im Buch mit einer Seitenzahl.
* Kein Blocksatz. `epub.css` nennt `text-align: left` an jedem Textelement ausdrücklich, weil manche Lesegeräte ihre eigene Voreinstellung „Blocksatz“ nur dort anwenden, wo eine Regel die Eigenschaft nicht selbst nennt, und sie gegen den Wert vom `body` stellen. Die zentrierten Flächen `.titelblatt` und `.ratschlag` holen die Mitte an ihren Kindern zurück, sonst gewinnt diese Regel.
* Cover, Rückseite und das Inhaltsverzeichnis kommen nur hier vor, das Inhaltsverzeichnis als `<nav epub:type="toc">`.

## Vor dem Abschluss prüfen

1. `npm run build` läuft fehlerfrei durch, die Seitenzahl stimmt (aktuell 195).
2. Keine doppelten `id`-Attribute und keine toten Sprungmarken.
3. Keine erfundenen Rezept- oder Kontaktangaben; alles stammt aus der Datenquelle.
4. Neue Bilder laufen über `astro:assets` und haben Alt-Text beziehungsweise sind als dekorativ markiert.
5. Neue Seiten: `SeoHead.astro`, Eintrag in der Navigation. Die Sitemap braucht keinen Eintrag, sie folgt den gebauten Routen.
6. Kein horizontales Scrollen, keine festen Layoutbreiten.
7. Bei Änderungen an `src/data/`, `src/lib/book.ts` oder `src/book/` zusätzlich `npm run make:pdf` und `npm run check:book`. Das Skript prüft Bildseite auf Recto, Text auf der Rückseite, stumme Bildseite, Bildbreite und -mitte, geerbten Blocksatz, doppelte `id` und tote Sprungmarken.
8. Geänderte Seitenzahlen im Buch kommen in `docs/buchdruck-plan.md`, Abschnitt „Stand nach der Umsetzung“, nach.
9. Bei Änderungen an `src/data/`, `src/lib/epub.ts` oder `src/epub/` zusätzlich `npm run make:epub` und `npm run check:epub`. Das Skript prüft mimetype zuerst, Manifest gegen Archiv, doppelte `id`, tote Verweise, nicht referenzierte Bilder und Schriften ohne Stylesheet und ruft epubcheck darüber hinaus auf.
10. Bei Änderungen an `Analytics.astro`, `SeoHead.astro` oder den Download-Links: `npm run build`, dann hat jede Seite genau ein Umami-Script-Tag, `dist-book/` und `dist-epub/` haben keins, die Download-Links tragen `data-umami-event`, und der Impressum-Abschnitt „Reichweitenmessung“ passt zur Messung.
11. Neue oder geänderte Wissenseinträge: Sammelseite und Detailseiten bauen, `wissen`-Arrays der Rezepte stimmen, keine toten Verweise in „Mehr dazu" und „Passende Rezepte".
12. Bei Änderungen an `astro.config.mjs` oder `src/data/Kapitel.json`: Sitemap prüfen — `<lastmod>` aus `stand`, `<image:image>` bei Rezepten, `/datenschutz/`, alle Wissensdetail- und Chronik-URLs enthalten, `/404.html` und alte `/rezepte/`-Weiterleitungen nicht.
13. Jede echte Seite hat genau ein `<h1>`, einen Skip-Link und ein `<main id="main">`; die Weiterleitungsblätter unter `/rezepte/` sind die Ausnahme.

## Skills und Commands

Wiederkehrende Abläufe liegen als Skills und Commands im Projekt, nicht nur hier.

| Datei | Wird geladen für |
| --- | --- |
| `.opencode/skills/buch-umbruch/SKILL.md` | Umbruch des Buchs ändern, Paged.js-Fallstricke, Bild- und Textblatt, Kolumnentitel |
| `.opencode/skills/rezepte-daten/SKILL.md` | Rezepte und Wissenseiten in `src/data/*.json` ändern, Codex-Texte, Ratgeber, Pflichtfelder |
| `.opencode/commands/buch-pruefen.md` | `/buch-pruefen` Buch neu bauen und Umbruch prüfen |
| `.opencode/commands/abschluss.md` | `/abschluss` Checkliste „Vor dem Abschluss prüfen“ durchgehen |
| `.opencode/commands/rezept.md` | `/rezept` Rezept oder Wissenseite in den Daten ändern |
| `.opencode/agents/conventional-commit.md` | Commit-Message nach Conventional Commits formulieren, ohne selbst zu committen |
| `.agents/skills/openspec*/SKILL.md` | OpenSpec-Changes planen, umsetzen, prüfen und archivieren |

Neue Erkenntnisse aus dem Buchdruck gehören in `buch-umbruch`, Erkenntnisse über
Datenform und Codex in `rezepte-daten`. Diese Datei bleibt die Übersicht, die
Detailwissen gehört in den jeweiligen Skill.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


## Astro

For Astro questions, always use the official Astro Docs MCP.

## Other libraries

For library documentation, use Context7.

## Paged.js

For Paged.js documentation, use Context7 with:

/pagedjs/pagedjs