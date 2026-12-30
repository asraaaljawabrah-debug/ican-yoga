import { access, readFile, readdir } from 'node:fs/promises';

// Kör efter npm run build. Fångar det vanliga felet att Player.html saknas i dist.
for (const path of ['dist/index.html', 'dist/Player.html', 'dist/art/lugn.svg', 'dist/art/en-stund.jpg', 'dist/fonts/dm-sans-normal.woff2']) {
  await access(path);
  console.log(`Finns: ${path}`);
}
for (const page of ['index.html', 'Player.html']) {
  const html = await readFile(`dist/${page}`, 'utf8');
  if (!/<script\b[^>]*type="module"/.test(html)) throw new Error(`Modulskript saknas i ${page}`);
}
const files = await readdir('dist', { recursive: true });
if (files.some(file => /\.(mp4|mov|webm|vtt)$/i.test(file))) {
  throw new Error('Bygget innehåller lokala filmer eller undertexter. De ska hämtas från Supabase.');
}
console.log('Startsida, övningslista och spelare finns i bygget. Inga filmer följer med.');
