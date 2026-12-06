import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { experimental_AstroContainer } from 'astro/container';
import { actorImageFor } from '../../lib/actorImages';
import { BOOK_SUBTITLE, BOOK_TITLE, bookSections } from '../../lib/book';
import { allInfos as infos, allRecipes as rezepte, chapters as chapterConfigs } from '../../lib/chapters';
import { chronikKennzeichnungen, loadChronik, type Chronik } from '../../lib/chronik';
import { epubRegister, epubTeile, type EpubTeil } from '../../lib/epub';
import { FIGUREN } from '../../lib/figuren';
import { imageForRecipe } from '../../lib/pageImages';
import { assignPortraits, smallActorImage, SMALL_ACTOR_SIZE } from '../../lib/smallActors';
import ChronikBlatt from '../components/Chronik.astro';
import Gestalten from '../components/Gestalten.astro';
import Kapitel from '../components/Kapitel.astro';
import Rezept from '../components/Rezept.astro';
import Register from '../components/Register.astro';
import Titelblatt from '../components/Titelblatt.astro';
import Vorwort from '../components/Vorwort.astro';
import Wissen from '../components/Wissen.astro';

// Die Reihenfolge der Chronik-Blätter kommt aus dem Frontmatter von `history.md`.
// Gerendert wird erst im Blatt selbst, damit die Teileiste keine Komponenten
// durch die Kennung schleift.
const teile = epubTeile(chapterConfigs, await chronikKennzeichnungen());

const chroniken = new Map<string, Promise<Chronik>>();

function chronikFuer(slug: string) {
	const vorgemerkt = chroniken.get(slug);
	if (vorgemerkt) return vorgemerkt;

	const versprechen = loadChronik(slug).then((chronik) => {
		if (!chronik) throw new Error(`Chronik fehlt: ${slug}`);
		return chronik;
	});
	chroniken.set(slug, versprechen);
	return versprechen;
}

// Die Rezeptbilder stehen im Buch fast seitenhoch, im EPUB sind sie Beiwerk zum
// Text. Ein Reader zeigt sie höchstens in Spaltenbreite, und die meisten Geräte
// rechnen mit 600 bis 700 px. Mehr einzusparen macht die Strichzeichnung unscharf
// und das Archiv nur größer.
const REZEPT_BILD = 640;
const KAPITEL_BILD = 768;
const PORTRAIT_BILD = 224;

// Die Dateien der Lesefolge liegen in `EPUB/text/`, Bilder und Schriften eine Ebene
// darüber in `EPUB/`. Deshalb beginnt jeder Verweis aus einem Blatt mit `../`.
const ASSET_PFAD = '../';

// Der Einband wird von `make-epub.mjs` als `cover.jpg` abgelegt. Er steht hier
// deshalb als Pfad und nicht als Bild aus `astro:assets`, sonst emittierte der Build
// die Quelldatei ein zweites Mal, nur um sie dann nicht zu verwenden.
const COVER = { src: `${ASSET_PFAD}images/cover.jpg` };

interface Bild {
	src: string;
	breite: number;
	hoehe: number;
}

// Ohne `withoutEnlargement` vergrößert sharp; die Maße sind deshalb auf die Quelle
// begrenzt. Jedes Motiv wird einmal gerendert und dann geteilt, sonst rechnet sharp
// dieselben vierzig Bilder neununddreißigmal neu.
const vorgemerkteBilder = new Map<string, Promise<Bild | undefined>>();

function bild(
	image: ImageMetadata | undefined,
	breite: number,
	format: 'jpeg' | 'png' = 'jpeg',
): Promise<Bild | undefined> {
	if (!image) return Promise.resolve(undefined);

	const schluessel = `${image.src}-${breite}-${format}`;
	const vorgemerkt = vorgemerkteBilder.get(schluessel);
	if (vorgemerkt) return vorgemerkt;

	const ziel = Math.min(breite, image.width);
	const promise = getImage({
		src: image,
		width: ziel,
		format,
		quality: 75,
	}).then((ergebnis) => ({
		src: ASSET_PFAD + ergebnis.src.replace(/^\//, ''),
		breite: ergebnis.attributes.width,
		hoehe: ergebnis.attributes.height,
	}));

	vorgemerkteBilder.set(schluessel, promise);
	return promise;
}

// Die Wissensmotive liegen als PNG mit transparentem Grund vor. Als JPEG verliert
// sharp diese Durchsichtigkeit und füllt sie schwarz, deshalb bleiben sie PNG. Der
// Leser setzt sie auf die Seite, nicht auf Pergament.
const portraitNachId = new Map<string, ReturnType<typeof assignPortraits>[number]>();
for (const config of chapterConfigs) {
	const portraits = assignPortraits(config.infos, config.slug);
	config.infos.forEach((info, index) => portraitNachId.set(info.id, portraits[index]));
}

const rezeptSlugNachAnker = new Map(
	teile.filter((teil) => teil.art === 'rezept').map((teil) => [teil.anker, teil.slug]),
);

const registerGruppen = epubRegister(rezepte).map((gruppe) => ({
	slug: gruppe.slug,
	label: gruppe.label,
	eintraege: gruppe.entries.map((eintrag) => ({
		titel: eintrag.codexTitel,
		slug: rezeptSlugNachAnker.get(eintrag.anchor) ?? '',
	})),
}));

const container = await experimental_AstroContainer.create();

async function propsFuer(teil: EpubTeil): Promise<Record<string, unknown>> {
	switch (teil.art) {
		case 'titel':
			return { cover: COVER, rezepte, infos };
		case 'vorwort':
			return {
				infos,
				rezepte,
				gruppenAnzahl: bookSections(chapterConfigs).reduce(
					(summe, abschnitt) => summe + abschnitt.gruppen.length,
					0,
				),
			};
		case 'gestalten':
			return {
				bilder: new Map(
					await Promise.all(
						FIGUREN.map(
							async (figur) =>
								[figur.id, await bild(actorImageFor(figur.sprecher, chapterConfigs[0]?.slug), PORTRAIT_BILD)] as const,
						),
					),
				),
			};
		case 'kapitel':
			return {
				abschnitt: teil.abschnitt,
				bild: await bild(teil.abschnitt.config.image, KAPITEL_BILD),
			};
		case 'wissen':
			return {
				info: teil.info,
				gruppenLabel: teil.gruppe.label,
				portrait: await bild(portraitNachId.get(teil.info.id), SMALL_ACTOR_SIZE, 'png'),
			};
		case 'rezept': {
			const ratschlag = teil.kapitel.recipe.ratgeber;

			return {
				teil,
				bild: await bild(imageForRecipe(teil.kapitel.recipe), REZEPT_BILD),
				portrait: ratschlag ? await bild(actorImageFor(ratschlag.sprecher, teil.kapitel.recipe.kapitel), PORTRAIT_BILD) : undefined,
			};
		}
		case 'chronik': {
			const chronik = await chronikFuer(teil.kapitelSlug);
			const motiv = teil.schnitt.art === 'zeitalter' ? teil.schnitt.motiv : undefined;
			const inhalt =
				teil.schnitt.art === 'einleitung'
					? chronik.einleitung
					: teil.schnitt.art === 'nachwort'
						? chronik.nachwort?.Content
						: chronik.kapitel.find((abschnitt) => abschnitt.datei === teil.schnitt.datei)
								?.Content;

			if (!inhalt) throw new Error(`Chronik-Blatt ohne Text: ${teil.slug}`);

			return {
				// Jedes Chronik-Blatt trägt die Chronik als Überschrift und den Titel
				// seines Teils darunter. Die Markdown-Dateien beginnen mit der dritten
				// Ebene, ohne diese zwei Stufen wäre der Sprung von `h1` auf `h3` falsch.
				titel: chronik.titel,
				teil: teil.schnitt.art === 'einleitung' ? undefined : teil.titel,
				inhalt,
				motiv: motiv
					? await bild(
							smallActorImage(String(motiv), teil.kapitelSlug),
							SMALL_ACTOR_SIZE,
							'png',
						)
					: undefined,
			};
		}
		case 'register':
			return {
				gruppen: registerGruppen,
				rezepte: rezepte.length,
				zutatengruppen: registerGruppen.length,
			};
	}
}

export function getStaticPaths() {
	return teile.map((teil) => ({ params: { slug: teil.slug }, props: { teil } }));
}

const KOMPONENTEN = {
	titel: Titelblatt,
	vorwort: Vorwort,
	gestalten: Gestalten,
	kapitel: Kapitel,
	wissen: Wissen,
	rezept: Rezept,
	chronik: ChronikBlatt,
	register: Register,
} as const;

export const GET = async ({ props }: { props: { teil: EpubTeil } }) => {
	const { teil } = props;
	const dokumentTitel = teil.art === 'titel' ? `${BOOK_TITLE}: ${BOOK_SUBTITLE}` : teil.titel;

	const body = await container.renderToString(KOMPONENTEN[teil.art], {
		props: await propsFuer(teil),
	});

	// Markdown-Bilder bringt Astro mit absolutem Pfad aus. Die Blätter liegen im
	// Archiv unter `EPUB/text/`, ein Verweis muss deshalb eine Ebene höher zeigen.
	// Die eigenen `getImage`-Ergebnisse beginnen schon mit `../` und bleiben unberührt.
	const ausgerichtet = body
		.replaceAll('"/assets/', `"${ASSET_PFAD}assets/`)
		.replaceAll(', /assets/', `, ${ASSET_PFAD}assets/`);

	// Die Titelseite trägt den Einband als Bild und ist zugleich das erste Blatt.
	// `epub:type` unterscheidet sie damit von den reinen Textteilen.
	const epubType = teil.art === 'titel' ? 'cover' : 'bodymatter';

	// Astro serialisiert HTML, kein XHTML: leere Elemente schließt es nicht selbst.
	// `scripts/make-epub.mjs` liest genau diese Ausgabe und schließt sie beim Packen.
	const xhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="de" lang="de">
	<head>
		<meta charset="utf-8" />
		<title>${dokumentTitel}</title>
		<link rel="stylesheet" type="text/css" href="${ASSET_PFAD}styles/epub.css" />
	</head>
	<body epub:type="${epubType}" class="${teil.art}" id="${teil.anker}">
${ausgerichtet}
	</body>
</html>`;

	return new Response(xhtml, {
		headers: { 'content-type': 'application/xhtml+xml; charset=utf-8' },
	});
};