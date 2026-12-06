// @ts-check
import { defineConfig } from 'astro/config';

// Dritte, eigenständige Ausgabe: das EPUB. Ohne `site` und `base`, weil das Buch
// im Reader keinen Ort im Web hat. Die Website-Konfiguration in astro.config.mjs
// und die Druckfassung in astro.book.config.mjs bleiben unberührt.
//
// `assets` heißt hier `assets` statt `astral`, weil scripts/make-epub.mjs die
// Bilddateien unter demselben Namen in das Archiv übernimmt. Ohne festen
// Ordnernamen müsste das Skript den Hash-Verzeichnisnamen erraten.
export default defineConfig({
	srcDir: './src/epub',
	outDir: './dist-epub',
	image: {
		// Markdown-Bilder nennen kein Format, und der Sharp-Dienst macht daraus
		// standardmäßig WebP. Das ist kein Kernformat eines EPUB. Der eigene Dienst
		// in `src/epub/bilddienst.mjs` lässt deshalb ohne Formatangabe PNG bleiben;
		// alle Bilder aus `src/epub/` rufen ihr Format selbst auf.
		service: { entrypoint: './src/epub/bilddienst.mjs', config: {} },
	},
	build: {
		// Fester Ordnername, damit `make-epub.mjs` die Bilddateien unter genau
		// diesem Namen im Archiv ablegen kann, ohne den Hash-Namen zu erraten.
		assets: 'assets',
	},
});
