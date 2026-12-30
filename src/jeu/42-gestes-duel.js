// ─────────────────────────────────────────────────────────────────────────────
// Les gestes de la bibliothèque dans les menus du duel : sabre, énergie, acrobaties, parois
// ─────────────────────────────────────────────────────────────────────────────
var geste = (ou, id, label, params = {}) => ({ cle: "g_" + id + Object.values(params).join("_"), label, type: "mouvement", suite: [{ id, params }], direct: true, ou });
aO.push(
  geste("sabres", "degainer", "Dégainer"),
  geste("sabres", "rengainer", "Rengainer"),
  geste("sabres", "iai", "Dégainer et trancher"),
  geste("sabres", "taille_haute", "Taille à la tête", { zone: "tete" }),
  geste("sabres", "taille_diagonale", "Taille en diagonale"),
  geste("sabres", "taille_horizontale", "Taille au ventre", { zone: "ventre" }),
  geste("sabres", "taille_remontante", "Taille remontante"),
  geste("sabres", "estoc", "Estoc"),
  geste("sabres", "tourbillon_lame", "Tourbillon"),
  geste("sabres", "taille_sautee", "Taille sautée"),
  geste("sabres", "garde_sabre", "Garde au sabre"),
  geste("fluides", "un_deux", "Un-deux"),
  geste("fluides", "rafale", "Rafale"),
  geste("fluides", "coude_retourne", "Coude retourné"),
  geste("fluides", "genou_saute", "Genou sauté"),
  geste("fluides", "uppercut_saute", "Uppercut sauté"),
  geste("fluides", "pied_saute", "Pied sauté"),
  geste("fluides", "pied_retourne", "Pied retourné"),
  geste("fluides", "pied_tornade", "Pied tornade"),
  geste("fluides", "balayette", "Balayette"),
  geste("acrobaties", "salto_arriere", "Salto arrière"),
  geste("acrobaties", "salto_avant", "Salto avant"),
  geste("acrobaties", "flip_flap", "Flip-flap"),
  geste("acrobaties", "roue", "Roue"),
  geste("acrobaties", "roulade_avant", "Roulade"),
  geste("acrobaties", "pirouette", "Pirouette"),
  geste("acrobaties", "bond_felin", "Bond félin"),
  geste("flux", "concentrer", "Tenir ses appuis (eau, parois)"),
  geste("flux", "relacher", "Relâcher"),
  geste("dashs", "dash_ombre", "Disparaître derrière lui", { sens: "derriere_lui" }),
  geste("dashs", "dash_ombre", "Surgir devant lui", { sens: "vers_lui" }),
  geste("murs", "tenir_mur", "Monter et s'y tenir"),
  geste("murs", "courir_mur", "Courir, puis salto"),
  geste("murs", "marcher_mur", "Plus haut", { sens: "haut" }),
  geste("murs", "marcher_mur", "Plus bas", { sens: "bas" }),
  geste("murs", "marcher_mur", "À gauche", { sens: "gauche" }),
  geste("murs", "marcher_mur", "À droite", { sens: "droite" }),
  geste("murs", "descendre_mur", "Redescendre"),
);
// Ce qui se montre dépend du corps : a-t-il un sabre, est-il tiré, tient-il sur une paroi, qu'a-t-il prévu ?
function majGestes(e) {
  const p = e.duel?.actif?.();
  if (!p) return;
  const prevu = e.preparation?.plan?.action,
    tire = p.m.sabre?.etat === "main",
    mural = !!p.m.mural;
  for (const M of aO) {
    if (M.type !== "mouvement") continue;
    const b = ie("act-" + M.cle),
      id = M.suite[0].id;
    if (!b) continue;
    b.hidden = id === "degainer" || id === "iai" ? tire : id === "rengainer" || id === "garde_sabre" ? !tire : id === "marcher_mur" || id === "descendre_mur" ? !mural : id === "tenir_mur" || id === "courir_mur" ? mural : id === "concentrer" ? p.m.concentre : id === "relacher" ? !p.m.concentre : false;
    b.disabled = !!gesteImpossible(M.suite, p) && !(id === "rengainer" || id === "degainer");
    b.classList.toggle("on", prevu?.type === "mouvement" && prevu.suite.length === 1 && prevu.suite[0].id === id && JSON.stringify(prevu.suite[0].params) === JSON.stringify(M.suite[0].params));
  }
  for (const n of document.querySelectorAll("[data-sabre]")) n.hidden = !p.m.sabre;
  ie("fluxV").textContent = Math.round(p.mana) + " %";
  ie("fluxJ").value = p.mana;
  ie("fluxEtat").textContent = mural ? p.nom + " tient à la verticale." : p.m.surEau ? p.nom + " marche sur l'eau." : p.m.concentre ? "Son énergie est dans ses pieds : l'eau et les parois le portent." : "Son énergie est au repos.";
}
// Ce que ces gestes ajoutent aux idées proposées au joueur, et donc aux choix de l'ordinateur
function ideesGestes(e, n, { corps, elan, contact, proche, souffle }) {
  const jambes = e.jambes < 55,
    agile = (e.stats.dexterite + e.stats.vitesse) / 14;
  if (e.sabre === "fourreau") {
    proche && n("sabre", 2.2 * corps * souffle, "Je dégaine et je tranche d'un seul geste");
    n("sabre", 1.1 * corps, "Je dégaine et je lui donne un coup de sabre à la tête");
  } else if (e.sabre === "main") {
    contact && n("sabre", 2.6 * corps * elan, "Je lui donne un coup de sabre au ventre", "Je tranche en diagonale", "Je lui donne un coup de sabre remontant");
    proche && n("sabre", 2.2 * corps * elan * souffle, "Je lui donne un coup de sabre à la tête", "Je porte un estoc", "Je bondis et j'abats mon sabre sur lui");
    proche || n("sabre", 1.3 * corps * souffle, "Je cours vers lui et je lui donne un coup de sabre à la tête");
    contact || (souffle < 0.4 && n("garde", 0.7, "Je me mets en garde au sabre"));
  }
  if (e.mana > 20 && !contact) {
    n("dash", 0.9 * agile * (0.4 + corps), e.sabre === "main" ? "Je disparais et je réapparais derrière lui, puis je lui donne un coup de sabre" : "Je disparais et je réapparais derrière lui, puis je le frappe à la tête");
  }
  if (jambes && proche) {
    n("fluide", 0.9 * agile * corps * elan * souffle, "Je lui donne un coup de pied sauté dans la tête", "Je lui donne un coup de pied retourné", "Je lui fais une balayette");
    contact && n("fluide", 0.8 * agile * corps * elan, "Je lui donne un coup de genou sauté dans le ventre", "Je lui donne un coup de coude", "Je fais un uppercut sauté");
  }
  for (const c of (e.creations ?? []).slice(0, 4)) compoImpossible(c, e.perso) || n("creation", 0.6, "Je fais " + c.nom);
}
