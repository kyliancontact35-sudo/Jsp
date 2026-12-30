// Charge la simulation hors du navigateur, pour l'essayer vite.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import zlib from 'node:zlib';
import { extraire } from '../outils/construire.mjs';
const src = path.resolve(import.meta.dirname, '../src');
export async function moteur(...noms) {
  const tous = [...new Set(['jo', 'qt', 'Be', 'U', 'Du', ...noms])];
  const brut = zlib.gunzipSync(Buffer.from(fs.readFileSync(path.join(src, 'jolt.txt'), 'utf8'), 'base64')).toString();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'duel-'));
  fs.writeFileSync(path.join(dir, 'jolt.cjs'), brut.replace('var import_meta = {}', 'var import_meta = {url: "file://" + __filename}') + '\nmodule.exports = JoltDuFichier;');
  fs.writeFileSync(path.join(dir, 'sim.mjs'), extraire(tous) + `\nexport {${tous.join(',')}};`);
  globalThis.self ??= globalThis;
  const jolt = await createRequire(import.meta.url)(path.join(dir, 'jolt.cjs')).default();
  const m = await import(path.join(dir, 'sim.mjs'));
  fs.rmSync(dir, { recursive: true });
  return { jolt, ...m };
}
