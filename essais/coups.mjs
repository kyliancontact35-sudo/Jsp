// Chaque coup de la bibliothèque, lancé à distance normale, doit atteindre l'adversaire et finir debout.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moteur } from './moteur.mjs';
export async function coups(...ids) {
  const M = await moteur();
  for (const id of ids)
    test(id + ' touche', () => {
      const degats = {};
      for (const arene of ['ginkgos', 'kamikochi']) {
        const d = M.jo(M.jolt, { arene, noms: ['HanBushi', 'Hatori'], graine: 1, regles: { energie: true } }), [p, q] = d.persos;
        const avancer = () => { d.fige && d.continuer(); d.avancer(1 / 60); };
        const geste = (g) => {
          d.actions.lancer(p.m, { type: 'mouvement', suite: [{ id: g, params: {} }] }, p.nom, q.m, q.nom);
          for (let i = 0, f = 0; i < 700 && f < 25; i++) { avancer(); i > 5 && !p.m.menee && !d.actions.enCours(p.m) && f++; }
        };
        for (let i = 0; i < 60; i++) avancer();
        /taille|estoc/.test(id) && geste('degainer');
        degats[arene] = 0;
        d.monde.evenements.abonner('blessure', (e) => e.cible?.nom === q.nom && (degats[arene] += e.donnees.degats));
        geste(id);
        assert.ok(p.m.debout, `${id} finit debout à ${arene}`);
        d.fermer();
      }
      assert.ok(Object.values(degats).every((x) => x > 1), id + ' ' + JSON.stringify(degats));
    });
}
