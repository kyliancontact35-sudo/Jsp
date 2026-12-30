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
