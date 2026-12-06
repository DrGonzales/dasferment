// Die Chronik-Collection ist in `src/lib/chronikCollection.ts` definiert. Astro sucht
// die Content-Konfiguration in `srcDir`, und die Website hat `./src`. Eine Datei pro
// Ausgabe genügt, damit Website, Buch und EPUB dieselbe Collection lesen.
export { chronik, collections } from './lib/chronikCollection';
