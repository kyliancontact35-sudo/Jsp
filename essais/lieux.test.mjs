// Se déplacer à Kamikochi : le pont se traverse, dans les deux sens, en courant, sans tomber ni se blesser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moteur } from './moteur.mjs';
const M = await moteur('KAMI'), P = M.KAMI.pont, z = M.KAMI.lit(P.x);
test('traverser le pont en courant, aller et retour', () => {
  const d = M.jo(M.jolt, { arene: 'kamikochi', noms: ['HanBushi', 'Hatori'], graine: 1, regles: { energie: true } }), [p] = d.persos;
  let sur = 0, blessures = 0;
  d.monde.evenements.abonner('blessure', (e) => e.cible?.nom === p.nom && blessures++);
  const avancer = () => {
    d.fige && d.continuer();
    d.avancer(1 / 60);
    const b = p.m.lire()[0].p;
    Math.abs(b[0] - P.x) < P.large && Math.abs(b[2] - z) < P.demiL && b[1] > P.h + 0.6 && sur++;
    assert.ok(p.m.debout, 'debout en ' + b.map((x) => x.toFixed(1)));
    return b;
  };
  for (let i = 0; i < 60; i++) avancer();
  for (const but of [[-17.4, -31], [-17, 3]]) {
    sur = 0;
    p.m.allerVers(...but, { course: true });
    let b;
    for (let i = 0; i < 60 * 16 && (p.m.marche || i < 30); i++) b = avancer();
    assert.ok(Math.hypot(b[0] - but[0], b[2] - but[1]) < 0.6, `arrivé en ${b.map((x) => x.toFixed(1))} au lieu de ${but}`);
    assert.ok(sur > 60, 'il passe sur le tablier');
  }
  assert.equal(blessures, 0);
  d.fermer();
});
