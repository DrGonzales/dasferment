import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Die Chronik-Collection ist die einzige Stelle, an der die Markdown-Dateien unter
// `src/data/<kapitel>/history/` angemeldet werden. Website, Buch und EPUB bauen mit
// eigenen `srcDir`-Werten, und Astro sucht die Content-Konfiguration in `srcDir`.
// Deshalb liegt die Definition hier und wird von drei `content.config.ts`-Dateien
// weitergereicht, statt dreimal denselben Schema-Block zu wiederholen.
export const chronik = defineCollection({
	loader: glob({ pattern: '**/history/*.md', base: './src/data' }),
	schema: z.object({
		titel: z.string(),
		untertitel: z.string().optional(),
		beschreibung: z.string().optional(),
		typ: z.string().optional(),
		kategorie: z.string().optional(),
		status: z.string().optional(),
		reihenfolge: z.number().optional(),
		figuren: z.array(z.string()).optional(),
		tags: z.array(z.string()).optional(),
		datei: z.string().optional(),
		kapitel: z.array(z.object({ titel: z.string(), datei: z.string() })).optional(),
	}),
});

export const collections = { chronik };
