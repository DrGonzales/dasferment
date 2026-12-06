import sharpService from 'astro/assets/services/sharp';

// Der Sharp-Dienst macht aus jedem Bild WebP, wenn die Anfrage kein Format nennt.
// Markdown-Bilder in der Chronik nennen keins, und WebP ist kein Kernformat eines
// EPUB: Reader und epubcheck verlassen sich auf PNG und JPEG. Ohne Formatangabe
// bleibt hier deshalb PNG, verlustfrei und mit durchsichtigem Grund.
//
// Ein eigenes `quality` für PNG scheidet aus: sharp würde die Bilder quantisieren,
// und die Buchmalerei bekäme sichtbare Streifen. Alle Bilder aus `src/epub/` rufen
// ihr Format selbst auf und laufen unverändert durch.
export default {
	...sharpService,
	validateOptions(options, imageConfig) {
		const ohneFormat = options.format === undefined;
		const geprueft = sharpService.validateOptions(options, imageConfig);

		if (ohneFormat && geprueft.format === 'webp') geprueft.format = 'png';

		return geprueft;
	},
};
