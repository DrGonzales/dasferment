# Proposal

## Why

Die Wissens-Sammelseite zeigt je Eintrag einen Link „Eigene Seite ↗“. Er wird als überflüssiger Verweis empfunden und soll entfallen. Die Detailseiten bleiben bestehen und sind über die Wissenskarten der Rezeptseiten erreichbar; an der Erreichbarkeit der Inhalte ändert sich nichts.

## What Changes

- Der Link „Eigene Seite ↗“ wird aus jedem Eintrag der Sammelseite `/kapitel/<kapitel>/wissen/` entfernt.
- Die zugehörige, nur dort genutzte Gestaltungsregel entfällt.
- Die Detailseiten `/kapitel/<kapitel>/wissen/<info>/` bleiben unverändert und werden weiter gebaut; ihre `id`-Anker auf der Sammelseite bleiben erhalten.
- `AGENTS.md` wird an die neue Verlinkung angepasst.

## Capabilities

### New Capabilities

- Keine.

### Modified Capabilities

- `wissensseiten`: Die Sammelseite verlinkt nicht mehr auf die Detailseite; die Detailseite bleibt über die Rezeptseiten erreichbar.

## Impact

- `src/pages/kapitel/[chapter]/wissen/index.astro`: Link und ungenutzter Import entfallen.
- `src/styles/global.css`: ungenutzte Regel entfällt.
- `AGENTS.md`: Beschreibung der Sammelseite angepasst.
- Buch, EPUB, Sitemap und Rezeptdaten sind nicht betroffen.
