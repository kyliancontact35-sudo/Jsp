// Deux ordinateurs s'affrontent avec tous les gestes ; le combat enregistré se rejoue ensuite à l'identique.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moteur } from './moteur.mjs';
const REGLES = { fin: true, reactions: true, initiative: true, pauses: true, energie: true, cadence: true, moments: true };

export const combat = async (arene, a, b, graine) => {
  const M = await moteur('LU', 'bF');
  test(`combat ${arene}, ${a} contre ${b}`, () => {
    const d = M.jo(M.jolt, { arene, noms: [a, b], graine: +graine, regles: REGLES }), dits = [];
    const J = [0, 1].map((i) => M.LU(d, i, { graine: +graine + 7 * i }));
    for (let i = 0; i < 60 * 40 && !d.issue.fini && d.monde.temps < 16; i++) {
      for (const j of J) j.image(1 / 60) === 'joue' && dits.push(j.dit);
      d.avancer(1 / 60);
      for (const p of d.persos) {
        const y = p.m.lire()[0].p;
        assert.ok(y.every(Number.isFinite) && y[1] > -2 && y[1] < 12, `${p.nom} hors du monde à ${d.monde.temps.toFixed(1)} s : ${y}`);
      }
    }
    assert.ok(dits.length >= 6, 'les ordinateurs agissent : ' + dits.join(' | '));
    const journal = d.journal(), fin = d.persos.map((p) => p.m.lire()[0].p);
    assert.ok(journal.commandes.length >= 6 && journal.empreintes.length > 5);
    d.fermer();
    const it = M.bF(M.jolt, journal);
    let r = it.next();
    while (!r.done) r = it.next();
    assert.equal(r.value.divergence, null, 'la reprise suit le combat');
    assert.deepEqual(r.value.duel.persos.map((p) => p.m.lire()[0].p), fin);
    r.value.duel.fermer();
  });
};
