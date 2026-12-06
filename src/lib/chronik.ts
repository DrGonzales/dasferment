import { getCollection, render } from 'astro:content';

export type ChronikContent = Awaited<ReturnType<typeof render>>['Content'];

export interface ChronikTeil {
	titel: string;
	datei: string;
	Content: ChronikContent;
}

export interface Chronik {
	titel: string;
	untertitel?: string;
	beschreibung?: string;
	figuren?: string[];
	einleitung: ChronikContent;
	kapitel: ChronikTeil[];
	nachwort?: { titel: string; Content: ChronikContent };
}

/**
 * Dieselbe Chronik ohne gerenderte Inhalte. Buch- und EPUB-Teileiste brauchen nur
 * Reihenfolge und Titel; `render()` kostet pro Teil einen Markdown-Durchlauf und
 * gehört deshalb in die Ausgabe, die den Text auch zeigt.
 */
export interface ChronikKennzeichnung {
	slug: string;
	titel: string;
	untertitel?: string;
	zeitalter: { titel: string; datei: string }[];
	nachwort?: { titel: string };
}

const chronikDateien = import.meta.glob('../data/*/history/history.md');

export function hasChronik(slug: string): boolean {
	return chronikDateien[`../data/${slug}/history/history.md`] !== undefined;
}

/**
 * Hauptdatei und Teile in der Reihenfolge des Frontmatters. Eine fehlende Teil-Datei
 * ist ein Fehler, keine stille Lücke.
 */
async function chronikEintraege(slug: string) {
	const eintraege = await getCollection('chronik');
	const prefix = `${slug}/history/`;
	const haupt = eintraege.find((eintrag) => eintrag.id === `${prefix}history`);
	if (!haupt) return undefined;

	const teile = await Promise.all(
		(haupt.data.kapitel ?? []).map(async (kapitel, index) => {
			const eintrag = eintraege.find((item) => item.id === `${prefix}${kapitel.datei}`);
			if (!eintrag) throw new Error(`Chronik-Teil fehlt: ${slug}/${kapitel.datei}`);
			return {
				titel: eintrag.data.titel ?? kapitel.titel,
				datei: kapitel.datei,
				reihenfolge: eintrag.data.reihenfolge ?? index + 1,
				eintrag,
			};
		}),
	);

	teile.sort((a, b) => a.reihenfolge - b.reihenfolge);

	const nachwort = eintraege.find((eintrag) => eintrag.id === `${prefix}nachwort`);

	return { haupt, teile, nachwort };
}

export async function chronikKennzeichnungen(): Promise<ChronikKennzeichnung[]> {
	const slugs = Object.keys(chronikDateien)
		.map((pfad) => pfad.replace('../data/', '').replace('/history/history.md', ''))
		.sort();

	const kennzeichnungen = await Promise.all(
		slugs.map(async (slug) => {
			const grundlage = await chronikEintraege(slug);
			if (!grundlage) return undefined;

			return {
				slug,
				titel: grundlage.haupt.data.titel,
				untertitel: grundlage.haupt.data.untertitel,
				zeitalter: grundlage.teile.map(({ titel, datei }) => ({ titel, datei })),
				nachwort: grundlage.nachwort ? { titel: grundlage.nachwort.data.titel } : undefined,
			} satisfies ChronikKennzeichnung;
		}),
	);

	return kennzeichnungen.filter(
		(wert): wert is ChronikKennzeichnung => wert !== undefined,
	);
}

export async function loadChronik(slug: string): Promise<Chronik | undefined> {
	const grundlage = await chronikEintraege(slug);
	if (!grundlage) return undefined;

	const { haupt, teile, nachwort } = grundlage;
	const einleitung = await render(haupt);

	return {
		titel: haupt.data.titel,
		untertitel: haupt.data.untertitel,
		beschreibung: haupt.data.beschreibung,
		figuren: haupt.data.figuren,
		einleitung: einleitung.Content,
		kapitel: await Promise.all(
			teile.map(async (teil) => ({
				titel: teil.titel,
				datei: teil.datei,
				Content: (await render(teil.eintrag)).Content,
			})),
		),
		nachwort: nachwort
			? { titel: nachwort.data.titel, Content: (await render(nachwort)).Content }
			: undefined,
	};
}
