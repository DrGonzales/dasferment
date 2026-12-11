# Lokale Bilderzeugung für Assets — Konzept

**Stand:** 2026-11-22
**Status:** Entwurf. Noch keine Umsetzung, keine Änderung an Build oder Daten.

## 1. Ziel

Alle Bildmotive des Projekts können auf eigener Hardware mit einem KI-Modell erzeugt werden, ohne Cloud-Dienst und ohne Änderung an der bestehenden Auslieferung:

* Ergebnis sind lokale Dateien in `src/pic/`, die unverändert von `astro:assets`, `getImage()` und den Packern für Buch und EPUB verarbeitet werden.
* Die Erzeugung läuft außerhalb des Website-Builds. Astro, GitHub Actions und `npm run check` brauchen keine GPU und kein Netzwerk.
* Gleiche Eingaben ergeben gleiche Bilder: Modell, LoRA, Prompt, Seed und Workflow werden festgehalten.
* Der Stil bleibt der bestehenden Buchmalerei treu: Pergament, warme Naturfarben, dunkle Tinte, florale Ornamente, ruhige Komposition, keine moderne Fantasy-Spiel-Optik.
* Die Motive enthalten keine Schrift. Folio, Seitenzahl, Kolumnentitel und Register entstehen im Layout, nicht im Bild.

Nicht im Umfang: Änderungen an Rezept- oder Wissensdaten, neue Bildformate im Ausgabe-HTML, clientseitiges JavaScript, neue Abhängigkeiten der Website.

## 2. Grundsatzentscheidungen

| Nr. | Entscheidung | Begründung |
| --- | --- | --- |
| 1 | **ComfyUI lokal**, keine Cloud, kein integriertes Bildwerkzeug dieser Umgebung. | Der Nutzer will Erzeugung auf eigener Hardware. Cloud ergäbe Abhängigkeit, Kosten und keine reproducible Kette. |
| 2 | **Erzeugung und Build strikt trennen.** ComfyUI ist ein Entwicklungswerkzeug, kein Skript in `npm run check`. | Die Website bleibt statisch und ohne GPU-Anforderung; CI unverändert. |
| 3 | **Daten bestimmen Zieldateien.** `picture`, `bilder.kapitel`, `sprecher` und `categorySlug()` liefern Pfad und Namen. | Wie auf der Website: keine zweite, eigenständige Liste von Motiven im Generator. |
| 4 | **Vorhandene Bilder sind Stilreferenz**, keine Rohdaten, die einfach nachbearbeitet werden. | Ziel sind neue Motive im vorhandenen Stil, nicht nur eine Bearbeitung des Bestands. |
| 5 | **Serien erst nach Sichtprüfung.** Gelieferte Bilder werden gruppenweise freigegeben. | Stildrift und Fehldetails (Hände, Text, Gesichter) fallen automatisierten Checks nicht auf. |

### Verworfene Alternativen

| Alternative | Warum verworfen |
| --- | --- |
| Cloud-Bilddienst oder das in dieser Umgebung eingebaute Bildwerkzeug | Nicht lokal; Ergebnisse und Prompts liegen außerhalb des Projekts, keine Nachvollziehbarkeit. |
| Nur vorhandene Bilder per sharp zuschneiden, skalieren, umbenennen | Erzeugt keine neuen Motive; lückt keine Gruppen; Stil bleibt zufällig. |
| Bilder per Hand zeichnen | Bei 133 Dateien nicht praktikabel. |
| Bilder als Remote-URLs oder Base64 in JSON | Bricht die Regel „alle Bilder über `astro:assets`“, macht SEO-Bilder und Buch-PDF abhängig von Netzwerk. |
| Generator als Teil des Website-Builds | GPU und Modelle wären Deployment-Voraussetzung; CI und `npm run check` würden schwerer und langsamer. |

## 3. Bestandsaufnahme

### 3.1 Bildgruppen

| Ordner | Anzahl | Ist-Maße (Beispiel) | Ziel | Besonderheit |
| --- | --- | --- | --- | --- |
| `src/pic/pages/` | 55 | 1024 × 1536 | 1024 × 1536, deckend | Ein Blatt je `picture`-Feld; Namen gemischt (`1.png`, `gingerbug.png`, `frischkaese.png`) |
| `src/pic/chapters/` | 3 | 1254 × 1254 | quadratisch | Ein Bild je Kapitel aus `bilder.kapitel` |
| `src/pic/actors/<kapitel>/` | 6 | 1024 × 1536 | 1024 × 1536, deckend | Dateiname = `sprecher` kleingeschrieben; ein Bestandsbild ist 971 × 1619 |
| `src/pic/smallactors/<kapitel>/` | 27 | 640 × 640 | 640 × 640 | Neu quadrisch, **Transparenz und PNG zwingend**; Bestand hat 405 × 405 und 412 × 411 |
| `src/pic/categories/` | 36 | 1254 × 1254 | 1254 × 1254 | Nur 24 Slugs werden genutzt; 12 Bilder sind verwaist, u. a. `Exotische Früchte.png` |
| `src/pic/icons/` | 3 | 1254 × 1254 | quadratisch | `pdf.png` ist 1293 × 1217 |
| `src/pic/cover/` | 3 | 1055 × 1491 | wie bisher | `print.png` ist 1308 × 945 |
| **Summe** | **133** | — | — | **365 MB** Quell-PNGs |

Die Zahlen weichen von der `AGENTS.md` ab, weil die Kapitel-JSONs heute drei Kapitel enthalten: 55 Rezepte statt 52, 27 Wissensmotive statt 18, 24 genutzte Kategorien statt 22. Das Konzept rechnet mit dem Ist-Zustand.

### 3.2 Randbedingungen aus den drei Ausgaben

* `astro:assets` vergrößert Quellbilder nicht. Die erzeugte Datei muss mindestens die Zielgröße haben.
* Rezeptblätter sind oben beschnittene Social Cards (`fit: "cover"`, `position: "top"`, 1024 × 630). Das obere Drittel muss ein eigenständiges Motiv tragen.
* Im Buch wird das Rezeptbild auf 154 × 216 mm mit `object-fit: cover` gesetzt. Wichtige Details gehören in die Mitte, nicht an den Rand.
* `smallactors/*` bleiben PNG: Transparenz wird bei JPEG mit schwarzem Grund gefüllt. `pages/*` und `actors/*` sind deckend und dürfen in Buch und EPUB als JPEG laufen.
* Alle Bilder sind illustrativ oder haben einen festen Alt-Text aus den Daten. Ein generiertes Bild darf keine Behauptung, keine Zutatenliste und keine Beschriftung enthalten.

## 4. Zielbild der Pipeline

### 4.1 Stufen

```text
Manifest + Stilbibel + Prompts + Workflows
                  │
                  ▼
      ComfyUI (lokal, GPU)
                  │
                  ▼
   Rohbilder in .assets/roh/<gruppe>/   (nicht im Git)
                  │
                  ▼
   sharp: Zuschnitt, Zielgröße, sRGB, Alpha, Dateiname
                  │
                  ▼
        src/pic/…  →  astro:assets
                  │
                  ▼
   npm run check / check:book / check:epub
```

Die Erzeugung ist wiederholbar, aber nicht automatischer Teil eines Builds. Ein Lauf erzeugt Rohbilder, ein zweiter, separater Schritt macht daraus die finalen Dateien.

### 4.2 Manifest als Steuerungsdatei

`tools/bilder/manifest.json` ist die einzige Liste der zu erzeugenden Motive. Ein Eintrag enthält mindestens:

| Feld | Inhalt |
| --- | --- |
| `id` | stabiler Schlüssel, z. B. `pages/milchkefir` |
| `gruppe` | `pages`, `chapters`, `actors`, `smallactors`, `categories`, `icons`, `cover` |
| `ziel` | Pfad unter `src/pic/`, zur Laufzeit aus den Daten abgeleitet |
| `datenquelle` | Pfad zur JSON-Datei beziehungsweise Schlüssel (`picture`, `sprecher`, Tag) |
| `prompt` | Schlüssel in `tools/bilder/prompts/` |
| `seed`, `schritte`, `sampler`, `cfg` | volle Generationsparameter |
| `modell`, `lora`, `vae` | Dateiname + SHA-256, siehe `tools/bilder/modelle.json` |
| `workflow` | Dateiname des API-Workflows |
| `breite`, `hoehe`, `alpha` | Zielmaße und Transparenz |
| `status` | `roh`, `freigegeben`, `eingebaut` |

Das Manifest wiederholt keine Rezepttexte. Titel, Einleitung und Tags werden beim Erzeugen aus `src/data/` gelesen. Damit bleibt die JSON-Datei die Quelle und ein umbenanntes Tag ändert den Dateinamen, ohne dass ein Prompt-Text nachgezogen werden muss.

### 4.3 Stilbibel und Prompts

`tools/bilder/STIL.md` enthält die festen Stil-Tokens und die Negative-Liste, zum Beispiel:

* Positiv: Buchmalerei, Pergament, warme Naturfarben, Ocker/Terrakotta/Moosgrün, dunkle Federzeichnung, flache Perspektive, ruhige Komposition, florale Ornamente.
* Negativ: Fotorealismus, 3D-Render, Neon, Anime, moderne Gegenstände, Schrift, Logo, Wasserzeichen, Rahmen, Schattenwurf.

`tools/bilder/prompts/<gruppe>.json` hält die Vorlagen. Pro Figur gibt es ein Character Sheet (`connie`, `katze`), damit die Identität über Kapitel hinweg erhalten bleibt. Prompts dürfen `codex_titel`, `codex_einleitung` und `tags` interpretieren, aber keine neuen Zutaten oder Arbeitsschritte behaupten.

### 4.4 Workflows und Rohdaten

`tools/bilder/workflows/<gruppe>.api.json` sind ComfyUI-Workflows im API-Format. `tools/bilder/modelle.json` verzeichnet Checkpoints, LoRAs und VAE mit Hash. Rohbilder liegen unter `.assets/roh/` und werden in `.gitignore` aufgenommen; nur die fertigen PNGs wandern nach `src/pic/`, weil die CI sie zum Bauen braucht. Ob die Rohbilder zusätzlich in Git LFS oder einem lokalen Archiv liegen, ist eine offene Entscheidung (Punkt 11).

## 5. Modell und Hardware

### 5.1 Werkzeug

ComfyUI ist eine modulare, knotengestützte Oberfläche und Inferenzmaschine, die vollständig lokal läuft (Standard `http://127.0.0.1:8188`). Laut offizieller Dokumentation:

* Betriebssysteme: Windows, Linux, macOS mit Apple Silicon.
* Beschleunigung: NVIDIA CUDA, AMD ROCm (Linux und Windows), Intel Arc, Apple MPS; CPU als langsame Rückfallebene.
* Mindestens 8 GB RAM, empfohlen 16 GB; etwa 4,85 GB für die Installation, Modelle kommen darüber.
* Modelle liegen in festen Ordnern: `models/checkpoints/`, `models/loras/`, `models/vae/`, `models/controlnet/`.
* Die API nimmt einen Workflow per `POST /prompt` an; Ergebnisse stehen über `GET /history/{prompt_id}` und `GET /view` bereit. Das ist die Grundlage für Stapelläufe.

### 5.2 Hardware-Klassen

| Verfügbarer VRAM | Realistische Strategie |
| --- | --- |
| ≥ 24 GB | Modell der FLUX-Klasse in 1024 × 1536 direkt, LoRA und ControlNet parallel, geringe Stückzahlen pro Charge. |
| 12–16 GB | Gleiche Modelle quantisiert (z. B. fp8), Charge 1, geteilte VAE. SDXL als schnellere Alternative. |
| 8–10 GB | SDXL oder SD 1.5 mit anschließendem Upscale in zwei Stufen; 1024 × 1536 nur mit Speicheroptionen. |
| ≤ 8 GB, CPU, Apple Silicon | SD 1.5 plus Upscaler, deutlich langsamere Serien; nur für den Pilot sinnvoll. |

Das sind Planungswerte. Phase 1 muss auf der konkreten Maschine messen, welche Klasse tatsächlich trägt.

### 5.3 Modellwahl

Auswahlkriterien in dieser Reihenfolge: Lizenz für Veröffentlichung und Weiterverwendung der Bilder, Passung zum Buchmalerei-Stil, Speicherbedarf, Geschwindigkeit, Verfügbarkeit von ControlNet/IP-Adapter und passenden LoRAs. Kandidaten zum Prüfen: FLUX.1 (dev/schnell), SDXL, SD 3.5. Welche Familie 2026 am besten geeignet ist, wird in Phase 0 anhand der aktuellen Modellkarten entschieden – nicht anhand dieses Entwurfs.

Ein Checkpoint, eine LoRA und eine VAE werden für eine ganze Serie eingefroren und mit SHA-256 im Manifest geführt. Keine automatischen Modell-Updates.

### 5.4 Stil-LoRA aus dem Bestand

Die 55 vorhandenen Rezeptblätter sind ein passender Trainingssatz für eine kleine Stil-LoRA. Beschriftung mit `codex_titel` und `tags` aus den Daten, keine neuen Texte. Damit lässt sich die vorhandene Optik deutlich besser treffen als mit einem reinen Text-Prompt. Voraussetzung ist die Klärung der Nutzungsrechte an den Bestandsbildern (Punkt 11).

### 5.5 Zusatzknoten

Minimaler Satz: ComfyUI Manager, ControlNet (Komposition), IP-Adapter (Referenz für Figuren), ein Upscaler. Versionen werden festgehalten. Große Knoten-Sammlungen erhöhen nur die Bruchanfälligkeit.

## 6. Workflows je Bildgruppe

| Gruppe | Anzahl | Promptquelle | Besonderheit |
| --- | --- | --- | --- |
| Rezeptblätter | 55 | `codex_titel`, `codex_einleitung`, `tags` je Rezept | 2:3, oberes Drittel trägt das Motiv, kein Text |
| Kapitelbilder | 3 | `titel`, `beschreibung` der Kapitel-JSON | quadratisch |
| Portraits | 6 | Character Sheet je `sprecher` | gleiche Identität über alle Kapitel, 2:3 |
| Wissensmotive | 27 | Gruppen- und Eintragstitel des Kapitels | quadratisch, dekorativ, transparent |
| Kategoriebilder | 24 | Kategorie-Tag | ein Motiv je Kachel, Name aus `categorySlug()` |
| Icons | 3 | Funktionsbezeichnung | einfache Symbole, keine Buchstaben |
| Einband | 3 | Kapitel- und Buchtitel | Bild ohne Typografie |

### 6.1 Rezeptblätter

Je Rezept zwei bis vier Varianten erzeugen, als Kontaktbogen sichten, die beste freigeben und den Seed im Manifest festhalten. Der Dateiname kommt aus dem `picture`-Feld – auch die gemischte Benennung (`1.png`, `scarlet_raspberries.png`) bleibt damit erhalten. Keine Ziffer, kein Titel und kein Label im Bild.

### 6.2 Kapitelbilder

Ein quadratisches Blatt je Kapitel, motivisch aus Titel und Beschreibung. Der Pfad kommt aus `bilder.kapitel` der jeweiligen Kapitel-JSON.

### 6.3 Portraits

Für Connie und Katze je ein Character Sheet mit festen Merkmalen. IP-Adapter mit dem vorhandenen Portrait als Referenz, gleiche Stil-Tokens, möglichst gleicher Seed pro Figur. Die Bilder werden nie beschnitten; `object-fit: contain` bleibt die Absicherung im Layout.

### 6.4 Wissensmotive

Neun quadratische Motive je Kapitel, alle mit transparenter Grundfläche. Sie sind rein illustrativ (`alt=""`, `aria-hidden="true"`). Innerhalb eines Kapitels bleiben Palette und Zeichenstil gleich, die Motive variieren.

### 6.5 Kategoriebilder

Nur für die 24 Slugs erzeugen, die tatsächlich eine Kategorieseite haben. Die 12 verwaisten Dateien – darunter `Exotische Früchte.png` mit ungültigem Namen – werden nicht neu erzeugt; über Löschen oder Belassen entscheidet Phase 4. Der Dateiname entsteht aus `categorySlug(tag)`, also ASCII und kleingeschrieben (`Möhre → mohre.png`).

### 6.6 Icons

Einfache, kontrastreiche Formatsymbole. Buchstaben wie „PDF" oder „EPUB" gehören nicht in die Diffusion; falls Beschriftung gewünscht ist, entsteht sie in einem separaten, deterministischen Vektorschritt.

### 6.7 Einband

Vorder- und Rückseite sowie die Druckfassung als Bild ohne Titeltext erzeugen. Die Typografie wird anschließend in einem eigenen Schritt gesetzt, damit sie lesbar und änderbar bleibt. Die Druckfassung hat ein anderes Seitenverhältnis (1308 × 945) und braucht einen eigenen Workflow.

## 7. Nachbearbeitung und Übergabe

Ein Skript `tools/bilder/fertigstellen.mjs` übernimmt den deterministischen Teil:

1. Rohbild aus `.assets/roh/` lesen.
2. Auf das exakte Seitenverhältnis zuschneiden; bei Rezeptblättern leicht nach oben gewichten.
3. Mit Lanczos3 auf die Zielgröße verkleinern, sRGB setzen.
4. Alpha nur dort behalten, wo es hingehört (`smallactors`); alle anderen deckend ausgeben.
5. Datei unter dem aus den Daten abgeleiteten Pfad schreiben – erst temporär, dann atomar ersetzen.
6. Maße und Dateiname gegen das Manifest prüfen.

Die Website selbst wird nicht angefasst. Es gibt keine neue Abhängigkeit in `package.json` für den Build; das Fertigstellungsskript nutzt das bereits gepinnte `sharp`.

## 8. Qualitätssicherung

1. Maße und Seitenverhältnis je Gruppe stimmen mit dem Manifest überein.
2. Transparenz nur bei `smallactors/*`; alle anderen Bilder sind deckend und bleiben bei JPEG-Konversion sauber.
3. Jeder Dateiname ist aus den Daten ableitbar; keine fehlenden und keine verwaissten Bilder neu erzeugen.
4. Kein Text, kein Wasserzeichen, keine Rahmen in den Motiven (Sichtprüfung, optional OCR).
5. Kontaktbogen je Gruppe: Stil, Palette und Figuren konsistent.
6. `npm run build` baut weiterhin fehlerfrei; `npm run make:pdf` und `npm run check:book` sowie `npm run make:epub` und `npm run check:epub` laufen durch.
7. Repo-Größe im Blick: 365 MB heute. Rohbilder bleiben außerhalb des Git; fertige Dateien werden nicht unnötig vergrößert.
8. Enthält ein Motiv trotz Vorgabe eingebettete Schrift – etwa einen in Fraktur gerenderten Titel –, wird sie vor der Freigabe auf Tippfehler, Umlaute und Lesbarkeit geprüft. Fehlerhafte Schrift ist ein Ausschussgrund, weil sie im Bild nicht mehr korrigierbar ist.

## 9. Phasen

| Phase | Inhalt | Ergebnis |
| --- | --- | --- |
| 0 | Hardware, Modell, Lizenzen und Aufbewahrung der Rohdaten klären. | Entscheidungen in Punkt 11 sind geschlossen. |
| 1 | Pilot: drei Rezeptblätter und ein Portrait, vollständig mit Manifest und Workflow. | Nachweis, dass Stil und VRAM auf der Maschine tragen. |
| 2 | Optional Stil-LoRA aus den 55 Bestandsblättern trainieren; Workflows einfrieren. | Festes Modell-Set für die Serie. |
| 3 | Serien gruppenweise, Freigabe je Kontaktbogen, danach Einbau in `src/pic/`. | Neue Motive in allen sieben Gruppen. |
| 4 | Aufräumen: 12 verwaiste Kategoriebilder, Namensregel `Exotische Früchte.png`. | Keine Waisen mehr. |
| 5 | Abschlusschecks nach Abschnitt 8 und Nachziehen der Zahlen in `AGENTS.md` und diesem Plan. | Stand ist dokumentiert. |

## 10. Risiken

| Risiko | Wirkung | Gegenmaßnahme |
| --- | --- | --- |
| Stildrift zwischen Gruppen oder Kapiteln | Buch wirkt uneinheitlich | Stilbibel, ein eingefrorenes Modell-Set, Kontaktbögen |
| Verunstalteter Text im Bild | Lesbarer Unsinn im Layout | Keine Typografie in der Diffusion, eigener Vektorschritt |
| Figur nicht wiedererkennbar | Connie und Katze wirken wie verschiedene Personen | Character Sheet plus Referenzbild per IP-Adapter |
| VRAM reicht nicht | Abbruch oder Speicherfehler | Pilot in Phase 1, quantisierte Modelle, zweistufiger Upscale |
| Ungeklärte Modell- oder Trainingslizenz | Bilder dürfen nicht veröffentlicht werden | Lizenz vor Phase 2 prüfen, Modellkarte im Manifest verlinken |
| Reproduzierbarkeit bricht | Gleiche Prompts liefern andere Bilder | Hashes, Seeds, Workflow-Dateien, keine automatischen Updates |
| Repo wächst unkontrolliert | Clone und CI langsamer | Rohdaten ignorieren, nur finale Zieldateien committen |
| Zeitaufwand bei 133 Motiven | Serie stockt | Gruppenweise arbeiten, Pilot zuerst, Freigabe in Etappen |

## 11. Offene Punkte vor dem Start

1. **Maschine:** Welche GPU und wie viel VRAM sind verfügbar? Bestimmt die Hardware-Klasse in Abschnitt 5.2. Empfehlung: Pilot auf der Zielmaschine, nicht auf einem fremden Rechner.
2. **Modell:** Welche Familie ist 2026 lizenstechnisch und stilistisch die beste? Empfehlung: Kandidaten anhand aktueller Modellkarten vergleichen, dann einfrieren.
3. **Stil-LoRA:** Werden die Bestandsbilder als Trainingsdaten verwendet? Empfehlung: ja, wenn die Rechte geklärt sind; sonst Text-Prompt plus Referenzbilder.
4. **Rohdaten:** Git LFS, lokales Archiv oder nur temporär? Empfehlung: temporär und git-ignoriert, nur das Manifest im Git.
5. **Umfang des ersten Laufs:** Alle Gruppen oder zuerst nur die 55 Rezeptblätter? Empfehlung: Pilot und dann Rezeptblätter, weil sie den größten Sichtbarkeitswert haben.
6. **Verwaiste Kategoriebilder:** Löschen oder behalten? Empfehlung: löschen, sobald die Serie steht; `Exotische Früchte.png` in jedem Fall, weil der Name gegen die Slug-Regel verstößt.

## 12. Quellen

* ComfyUI-Dokumentation: Systemanforderungen, manuelle Installation, Modellordner, API-Beispiele (`https://docs.comfy.org/`).
* Astro-Dokumentation: `astro:assets`, `Image`, `getImage()`, `widths`, `sizes`, `quality` (`https://docs.astro.build/`).
* Projektregeln und Ist-Zustand: `AGENTS.md`, `src/data/*/Kapitel.json`, `src/lib/recipes.ts`, `src/lib/pageImages.ts`.
