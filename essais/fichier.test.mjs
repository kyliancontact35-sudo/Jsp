// Le fichier livré : à jour avec les sources, et avec les textes obligatoires du relief.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const lire = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const jeu = lire('JEU_COMPLET.html');
test('les textes Copernicus sont affichés', () => {
  assert.match(jeu, /produced using Copernicus WorldDEM-30 © DLR e\.V\. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved/i);
  assert.match(jeu, /The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30/);
});
test('aucun nom déclaré deux fois entre les fichiers', () => {
  const noms = fs.readdirSync(new URL('../src/jeu/', import.meta.url)).filter((f) => f.endsWith('.js')).flatMap((f) => [...new Set([...lire('src/jeu/' + f).matchAll(/^(?:var|let|const|function|class) ([\w$]+)/gm)].map((m) => m[1]))]);
  assert.deepEqual(noms.filter((n, i) => noms.indexOf(n) !== i), []);
});
test('le fichier livré contient la page des sources', () => assert.ok(jeu.includes(lire('src/page.html').match(/<div id="regles"[\s\S]*?<\/details>/)[0])));
