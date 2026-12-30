// Ce que le jeu comprend de ce qu'on écrit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moteur } from './moteur.mjs';
const M = await moteur('pm', 'k0', 'compoSure');
const dire = (t, plus = {}) => {
  const r = M.pm(t, { sabre: true, mural: false, adversaire: 'Hatori', grimoire: [], maitrise: ['vent'], ...plus });
  return (r.etapes ?? [r]).flatMap((e) => (e.action?.type === 'mouvement' ? e.action.suite.map((g) => g.id) : e.action ? [e.action.type] : []));
};
const CAS = {
  'Je dégaine mon sabre': ['degainer'],
  'Je rengaine': ['rengainer'],
  "Je dégaine et je tranche d'un seul geste": ['iai'],
  'Je fais un salto arrière puis une pirouette': ['salto_arriere', 'pirouette'],
  'Je fais la roue': ['roue'],
  'Je lui donne un coup de pied sauté dans la tête': ['pied_saute'],
  'Je lui donne un coup de coude': ['coude_retourne'],
  'Je cours vers lui et je le frappe au visage': ['frappe'],
  'Je lance une boule de feu sur lui': ['pouvoir'],
};
for (const [t, attendu] of Object.entries(CAS)) test(t, () => assert.deepEqual(dire(t), attendu));

test('sans sabre, « je dégaine » ne donne pas de sabre', () => assert.ok(!dire('Je dégaine mon sabre', { sabre: false }).includes('degainer')));
test('une création se joue par son nom, même s\'il ressemble à un pouvoir', () => {
  const c = M.compoSure({ nom: 'Éclair rouge', etapes: [{ nom: 'lever les bras', d: 0.3 }] });
  assert.deepEqual(dire('Je fais mon éclair rouge', { creations: [c] }), ['composition']);
  assert.deepEqual(dire('Je lance un éclair sur lui', { creations: [c] }), ['pouvoir']);
});
