// Le créateur de mouvements : le texte devient des étapes, et les étapes se jouent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moteur } from './moteur.mjs';
const M = await moteur('compoLire', 'compoSure');
function jouer(texte, arene = 'entrainement') {
  const lu = M.compoLire(texte), compo = M.compoSure({ nom: 'essai', etapes: lu.etapes });
  const d = M.jo(M.jolt, { arene, noms: ['HanBushi', 'Hatori'], graine: 1, regles: { energie: true } });
  const avancer = () => { d.fige && d.continuer(); d.avancer(1 / 60); };
  for (let i = 0; i < 90; i++) avancer();
  const [p, q] = d.persos, p0 = p.m.lire()[0].p;
  let degats = 0, haut = 0, calme = 0;
  d.monde.evenements.abonner('blessure', (e) => e.cible?.nom === q.nom && (degats += e.donnees.degats));
  d.actions.lancer(p.m, { type: 'mouvement', suite: [{ id: 'composition', params: { compo } }] }, p.nom, q.m, q.nom);
  for (let i = 0; i < 60 * 15 && calme < 50; i++) {
    avancer();
    haut = Math.max(haut, p.m.lire()[0].p[1]);
    p.m.menee || i < 20 ? (calme = 0) : calme++;
  }
  const b = p.m.lire()[0].p, r = { lu, debout: p.m.debout, issue: p.m.dernierGeste, degats, haut, trajet: Math.hypot(b[0] - p0[0], b[2] - p0[2]) };
  d.fermer();
  return r;
}
test('une description numérotée donne une étape par ligne', () => {
  const r = M.compoLire("1. lève le bras droit au ciel\n2. tourne sur lui-même en 0,4 s, bras en croix\n3. frappe du poing gauche au ventre\n4. recule d'un mètre");
  // la troisième en donne deux : il arme son coup avant de frapper
  assert.deepEqual(r.etapes.map((e) => !!e.frappe), [false, false, false, true, false]);
  assert.deepEqual(r.non, []);
  assert.equal(r.etapes[1].d, 0.4);
  assert.deepEqual([r.etapes[3].frappe.membre, r.etapes[3].frappe.zone], ['main_g', 'ventre']);
});
test('ce qui n\'est pas compris est dit', () => assert.ok(M.compoLire('mange une pomme puis saute').non.join().includes('pomme')));
test('un enregistrement abîmé ne casse rien', () => {
  const c = M.compoSure({ nom: 42, etapes: [{ d: 'x', bras: null, salto: 1e9 }, null, 'rien'] });
  assert.ok(Array.isArray(c.etapes) && c.etapes.every((e) => Number.isFinite(e.d) && Math.abs(e.salto ?? 0) < 2000));
});
test('un saut avec salto se joue et retombe debout', () => {
  const r = jouer("Il plie les genoux, bras en arrière. Il saute d'un mètre et fait un salto arrière. Il retombe accroupi, puis se redresse.");
  assert.ok(r.debout && r.issue === 'fini', r.issue);
  assert.ok(r.haut > 1.5, 'hauteur ' + r.haut);
});
test('« genou droit au ventre » est un coup, « lève le genou droit » n\'en est pas un', () => {
  assert.equal(M.compoLire('genou droit au ventre').etapes.at(-1).frappe?.membre, 'genou_d');
  assert.ok(M.compoLire('lève le genou droit').etapes.every((e) => !e.frappe));
});
for (const [arene, pied] of [['ginkgos', 'droit'], ['kamikochi', 'droit'], ['kamikochi', 'gauche']])
  test(`un coup de pied ${pied} inventé touche à ${arene}`, () => {
    const r = jouer(`Il lève les bras en croix, puis il donne un coup de pied ${pied} à la tête, puis il revient en garde`, arene);
    assert.ok(r.debout && r.degats > 3, JSON.stringify({ ...r, lu: 0 }));
  });
