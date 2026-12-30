// Assemble les sources en un seul fichier HTML autonome.
// Le fil séparé (le fantôme) est tiré des mêmes sources : une seule physique à entretenir.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { parse } from 'acorn';
import { transformSync } from 'esbuild';

const racine = path.resolve(import.meta.dirname, '..');
const lire = (...p) => fs.readFileSync(path.join(racine, 'src', ...p), 'utf8');
const morceaux = fs.readdirSync(path.join(racine, 'src/jeu')).filter((f) => f.endsWith('.js')).sort();

// Noms introduits par un motif (paramètre, déclaration)
function lies(n, dans) {
  if (!n) return dans;
  if (n.type === 'Identifier') dans.add(n.name);
  else if (n.type === 'ObjectPattern') n.properties.forEach((p) => lies(p.type === 'RestElement' ? p.argument : p.value, dans));
  else if (n.type === 'ArrayPattern') n.elements.forEach((e) => lies(e, dans));
  else if (n.type === 'AssignmentPattern') lies(n.left, dans);
  else if (n.type === 'RestElement') lies(n.argument, dans);
  return dans;
}
const enfants = (n) => Object.entries(n).flatMap(([c, v]) => (c !== 'type' && v && typeof v === 'object' ? (Array.isArray(v) ? v.filter((x) => x?.type) : v.type ? [v] : []) : []));
const estFonction = (n) => /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(n.type);
// Déclarations directement visibles dans un bloc (les « var » remontent à la fonction, on les range au même endroit : sans danger ici)
function declares(n, dans, racine = true) {
  if (!racine && estFonction(n)) { if (n.type === 'FunctionDeclaration') dans.add(n.id.name); return dans; }
  if (!racine && n.type === 'ClassDeclaration') { dans.add(n.id.name); return dans; }
  if (n.type === 'VariableDeclaration') n.declarations.forEach((d) => lies(d.id, dans));
  if (n.type === 'CatchClause') lies(n.param, dans);
  enfants(n).forEach((e) => declares(e, dans, false));
  return dans;
}
// Noms dont un morceau de code a besoin et qu'il ne définit pas lui-même
function noms(n, dans, connus = new Set()) {
  if (!n?.type) return;
  if (n.type === 'Identifier') return void (connus.has(n.name) || dans.add(n.name));
  if (estFonction(n)) {
    const c = new Set(connus);
    if (n.id && n.type === 'FunctionExpression') c.add(n.id.name);
    n.params.forEach((p) => lies(p, c)); declares(n.body, c, n.body.type !== 'FunctionExpression' && !estFonction(n.body));
    n.params.forEach((p) => noms(p, dans, c));
    return noms(n.body, dans, c);
  }
  for (const [cle, v] of Object.entries(n)) {
    if (cle === 'type' || !v || typeof v !== 'object') continue;
    if ((cle === 'property' || cle === 'key') && !n.computed) continue;
    if (cle === 'label') continue;
    for (const e of Array.isArray(v) ? v : [v]) noms(e, dans, connus);
  }
}
// Tout ce dont une fonction a besoin, dans l'ordre d'origine. Les instructions isolées de la simulation sont gardées.
export function extraire(depart, garder = (f) => /^1/.test(f)) {
  const unites = [], declare = new Map();
  for (const f of morceaux) {
    const src = lire('jeu', f);
    for (const n of parse(src, { ecmaVersion: 2024, sourceType: 'module' }).body) {
      const decl = n.type === 'VariableDeclaration' ? n.declarations : [n];
      for (const d of decl) {
        const u = { texte: src.slice(d.start, d.end), refs: new Set(), pris: false };
        noms(d, u.refs);
        if (n.type === 'VariableDeclaration') {
          u.texte = n.kind + ' ' + u.texte + ';';
          const n2 = lies(d.id, new Set()); for (const x of n2) declare.set(x, u);
        } else if (/Declaration$/.test(n.type)) declare.set(d.id.name, u);
        else if (garder(f)) u.pris = true;
        unites.push(u);
      }
    }
  }
  const file = unites.filter((u) => u.pris);
  for (const d of depart) { const u = declare.get(d); if (!u) throw new Error('introuvable : ' + d); if (!u.pris) { u.pris = true; file.push(u); } }
  while (file.length) for (const r of file.pop().refs) { const u = declare.get(r); if (u && !u.pris) { u.pris = true; file.push(u); } }
  return unites.filter((u) => u.pris).map((u) => u.texte).join('\n');
}

export const codeDuJeu = () => morceaux.map((f) => lire('jeu', f)).join('\n');
export const codeDuFil = () => '(()=>{' + extraire(['wO', 'Y1']) + '\n' + lire('fil.js') + '})();';

if (process.argv[1] === import.meta.filename) {
  const petit = (code, format) => transformSync(code, { minify: true, format, target: 'es2022', legalComments: 'none', charset: 'utf8' }).code.replace(/<\/script/g, '<\\/script');
  const t = Date.now();
  let page = lire('page.html');
  const mettre = (marque, texte) => { if (!page.includes(marque)) throw new Error('marque absente : ' + marque); page = page.replace(marque, () => texte); };
  mettre('@@JEU@@', petit(codeDuJeu(), 'esm'));
  mettre('@@FIL@@', zlib.gzipSync(petit(codeDuFil()), { level: 9 }).toString('base64'));
  mettre('@@JOLT@@', lire('jolt.txt'));
  for (const k of [0, 1, 2]) mettre(`@@POLICE${k}@@`, lire(`police${k}.txt`));
  const sortie = path.join(racine, 'JEU_COMPLET.html');
  fs.writeFileSync(sortie, page);
  console.log(`JEU_COMPLET.html : ${(page.length / 1e6).toFixed(2)} Mo en ${Date.now() - t} ms`);
}
