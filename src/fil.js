// Fil séparé : il rejoue le duel de son côté et simule ce que l'action montrerait.
var fantome = null, enRoute = false, attente = [], canal = new MessageChannel();
var emettre = (e) => self.postMessage(e, e.images ? [e.images.buffer] : []);
var relancer = () => { enRoute || ((enRoute = true), canal.port2.postMessage(0)); };
canal.port1.onmessage = () => {
  enRoute = false;
  try { fantome.avancer(12) && relancer(); } catch (e) { emettre({ type: 'panne', message: e.message }); }
};
function recevoir(e) {
  if (e.type === 'partie') fantome.commencer(e.partie);
  else if (e.type === 'suite') fantome.suivre(e.suite);
  else if (e.type === 'essai') fantome.essayer(e);
  else if (e.type === 'oublier') fantome.oublier();
  relancer();
}
self.onmessage = async ({ data: e }) => {
  if (e.type !== 'depart') return void (fantome ? recevoir(e) : attente.push(e));
  try {
    e.commun && Y1();
    const jolt = await globalThis.JoltDuFichier.default();
    fantome = wO(jolt, { reserve: e.reserve, emettre });
    emettre({ type: 'pret' });
    attente.splice(0).forEach(recevoir);
  } catch (t) { emettre({ type: 'panne', message: t.message }); }
};
