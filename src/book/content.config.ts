// Die Druckfassung baut mit `srcDir: './src/book'`, und Astro sucht die
// Content-Konfiguration in `srcDir`. Diese Datei meldet deshalb nur die Chronik an,
// deren Definition in `src/lib/chronikCollection.ts` liegt und von allen drei
// Ausgaben gelesen wird.
export { collections } from '../lib/chronikCollection';
