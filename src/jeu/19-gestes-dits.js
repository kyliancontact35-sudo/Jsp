// ─────────────────────────────────────────────────────────────────────────────
// Les gestes de la bibliothèque dits en duel : « je dégaine et je lui tranche la tête », « je grimpe à l'arbre »…
// ─────────────────────────────────────────────────────────────────────────────
var GD_LAME = /\b(?:sabres?|katanas?|epees?|armes?|nodachi|lame(?! (?:de|d'|en) ?(?:feu|eau|vent|foudre|terre|l'eau|air)))\b/,
  GD_TRANCHE = /\b(?:tranch\w*|tailla?d?\w*|pourfend\w*|entaill\w*|transperc\w*|embroch\w*|decoup\w*|decapit\w*|estoc\w*|empal\w*|lacer\w*)\b/,
  GD_ELEMENT = /\b(?:feu|flammes?|eau|vent|foudre|eclairs? de|terre|roche|sort|sorts)\b/,
  GD_PAROI = "(?:murs?|parois?|falaises?|arbres?|troncs?|piliers?|colonnes?|ginkgos?|melezes?|sapins?|ruines?)",
  GD_EAU = /\b(?:march\w*|cour\w*|avanc\w*|gliss\w*|travers\w*|va|vais|aller|tien\w*|deplac\w*)\b.*\b(?:sur (?:l'eau|la riviere|la surface|le bassin|l'etang)|a la surface)\b|\bmarche sur l'eau\b/,
  GD_FORMES = [
    ["salto_vrille", /\bsaltos?\b.*\bvrill\w*|\bvrill\w*.*\bsaltos?\b|\bfull twist\b/],
    ["salto_arriere", /\b(?:saltos?|flips?|saut perilleux)\b.*\b(?:arriere|derriere)\b|\bback ?flips?\b/],
    ["salto_cote", /\b(?:saltos?|flips?)\b.*\b(?:cote|lateral|costal|gauche|droite)\b|\bside ?flips?\b/],
    ["salto_avant", /\b(?:saltos?|sauts? perilleux|front ?flips?)\b/],
    ["roue_sans_mains", /\broue\b.*\bsans (?:les |mes )?mains?\b|\broue\b.*\ben l'air\b/],
    ["roue", /\b(?:la|une) roue\b|\bcartwheel\b/],
    ["flip_flap", /\bfli[pc][- ]?fla[pc]s?\b/],
    ["saut_de_mains", /\bsauts? de mains?\b|\bhandspring\b/],
    ["poirier", /\bpoirier\b|\bequilibre sur les mains\b|\bhandstand\b/],
    ["roulade_arriere", /\b(?:roulades?|galipettes?|culbutes?|roul(?:e|er|ant))\b.*\b(?:arriere|derriere)\b/],
    ["roulade_avant", /\b(?:roulades?|galipettes?|culbutes?)\b|\broul(?:e|er|ant) (?:au sol|par terre|en avant|sur (?:moi|lui|elle)[- ]meme)\b/],
    ["pirouette", /\bpirouettes?\b|\bfai\w* la toupie\b|\btourn\w* sur (?:moi|lui|elle)[- ]meme\b/],
    ["grand_ecart_saute", /\bgrand jete\b|\bgrand ecart\b/],
    ["bond_felin", /\bbond\w* (?:felin|de chat|de tigre)\b|\b(?:saut\w*|bond\w*) comme un (?:chat|tigre|felin|panthere)\b/],
    ["saut_groupe", /\bsaut groupe\b/],
    ["releve_acrobatique", /\bkip[- ]?up\b|\bcoup de reins?\b|\b(?:releve|redresse)\w* d'un bond\b/],
    ["uppercut_saute", /\buppercut\b.*\b(?:saut\w*|bond\w*)\b|\bsaut\w*\b.*\buppercut\b|\bshoryuken\b/],
    ["pied_tornade", /\b(?:pied|kick)\b.*\b(?:tornade|tornado|540)\b|\b(?:tornade|tornado) (?:du pied|kick)\b/],
    ["pied_retourne", /\bpied retourne\b|\bspinning (?:back )?kick\b|\bcoup de pied\b.*\b(?:en (?:me |se )?(?:retournant|pivotant|tournant)|retourne)\b/],
    ["pied_saute", /\b(?:coup de )?pied (?:saute|volant)\b|\bflying kick\b|\bcoups? de pied\b.*\b(?:en sautant|aerien|en l'air|en plein (?:vol|saut))\b|\bsaut\w*\b.*\bcoup de pied\b/],
    ["balayette", /\bbalayettes?\b/],
    ["genou_saute", /\bcoups? de genoux?\b|\bgenou (?:saute|volant)\b/],
    ["coude_retourne", /\bcoups? de coudes?\b|\bcoude retourne\b/],
    ["rafale", /\b(?:rafales?|pluie|avalanche|mitraill\w*|tempete) (?:de |les |d')(?:coups?|poings?|directs?)\b/],
    ["un_deux", /\bun[- ]deux\b|\bjab[- ]cross\b/],
  ],
  GD_DITS = {
    degainer: "dégaine son sabre",
    rengainer: "rengaine son sabre",
    garde_sabre: "se met en garde au sabre",
    taille_haute: "abat son sabre de haut en bas",
    taille_diagonale: "tranche en diagonale",
    taille_horizontale: "tranche à l'horizontale",
    taille_remontante: "tranche de bas en haut",
    estoc: "porte un estoc",
    iai: "dégaine et tranche d'un seul geste",
    tourbillon_lame: "tranche en tourbillonnant",
    taille_sautee: "bondit et tranche en retombant",
    concentrer: "concentre son énergie dans ses pieds",
    relacher: "relâche son énergie",
    courir_mur: "court à la verticale puis se rejette en salto",
    tenir_mur: "monte sur la paroi et s'y tient",
    marcher_mur: "marche sur la paroi",
    descendre_mur: "redescend de la paroi",
    un_deux: "enchaîne deux directs",
    balayette: "balaye au ras du sol",
    genou_saute: "saute, genou en avant",
    coude_retourne: "frappe du coude en se retournant",
    rafale: "lâche une rafale de coups",
    pied_saute: "saute, pied en avant",
    pied_retourne: "donne un coup de pied retourné",
    pied_tornade: "donne un coup de pied en tornade",
    uppercut_saute: "saute en uppercut",
    roue: "fait la roue",
    roue_sans_mains: "fait la roue sans les mains",
    releve_acrobatique: "se relève d'un coup de reins",
    grand_ecart_saute: "saute en grand écart",
    poirier: "se tient sur les mains",
  };
// Comment le dire : « il … »
function gesteRaconte(x) {
  const F = Jr(x.id);
  if (x.id === "dash_ombre")
    return (
      { vers_lui: "disparaît et jaillit devant lui", derriere_lui: "disparaît et reparaît derrière lui", gauche: "jaillit sur sa gauche", droite: "jaillit sur sa droite", arriere: "jaillit en arrière" }[x.params?.sens] ??
      "jaillit droit devant"
    );
  if (GD_DITS[x.id]) return GD_DITS[x.id];
  if (!F) return "fait un geste inconnu";
  const t = F.famille === "creations" ? "« " + (x.params?.compo?.nom ?? F.titre) + " »" : (/^(?:roulade|pirouette)/i.test(F.titre) ? "une " : "un ") + F.titre.toLowerCase();
  return "fait " + t;
}
// Les réglages lus dans la phrase, pour ceux que la fiche accepte
function gesteReglages(F, e) {
  const p = {},
    P = F.params ?? {},
    met = (k, v) => v !== undefined && v !== null && P[k] && (!P[k].valeurs || P[k].valeurs.includes(v)) && (p[k] = v),
    os = Kn(e),
    c = /\bgauche\b/.test(e) ? "g" : /\bdroite?\b/.test(e) ? "d" : null,
    m = wA(e);
  met("cote", c);
  os && met("zone", os === "tete" ? "tete" : os === "torse" || /^(?:bras|avantbras|main)/.test(os) ? "torse" : "ventre");
  if (os && P.zone && p.zone === undefined && os !== "tete") met("zone", P.zone.valeurs.find((z) => z !== "tete"));
  m && P.distance && (p.distance = cvBorne(m, P.distance.min, P.distance.max));
  m && P.hauteur && (p.hauteur = cvBorne(m, P.hauteur.min, P.hauteur.max));
  P.tours && /\b(?:double|deux tours?)\b/.test(e) && (p.tours = 2);
  P.tours && /\b(?:triple|trois tours?)\b/.test(e) && (p.tours = Math.min(3, P.tours.max ?? 3));
  return p;
}
// La fiche que dit ce morceau de phrase, ou null. ctx : { sabre, mural }
function gesteDit(e, ctx = {}) {
  if (/\bn(?:e |')[^,]*?\b(?:pas|plus|jamais|rien)\b/.test(e)) return null;
  const rend = (id, params = {}, reste = {}) => {
      const F = Jr(id);
      return F ? { action: { type: "mouvement", suite: [{ id, params: { ...gesteReglages(F, e), ...params } }] }, ...reste } : null;
    },
    lame = GD_LAME.test(e);
  if (ctx.sabre) {
    if (/\brengain\w*\b/.test(e) || (lame && /\b(?:rang\w*|remet\w*|baiss\w*)\b/.test(e))) return rend("rengainer");
    if (/\biai(?:do|jutsu)?\b/.test(e) || (/\bdegain\w*\b/.test(e) && (GD_TRANCHE.test(e) || $i.test(e.replace(/\bdegain\w*/g, " "))))) return rend("iai");
    if (/\bdegain\w*\b/.test(e) || (lame && /\b(?:sors|sort|sortir|tire|tirer|prends|prend|brandi\w*|empoign\w*|saisi[st]?|attrape)\b/.test(e) && !/\bdu fourreau\b.*\bson\b/.test(e))) return rend("degainer");
    if (lame && /\b(?:garde|positi\w*|posture|place|bloqu\w*|pare|parer|proteg\w*)\b/.test(e)) return rend("garde_sabre");
    if ((lame && ($i.test(e) || /\b(?:tourbillon\w*|tournoy\w*|abat\w*|plant\w*|enfonc\w*|piqu\w*|fend\w*)\b/.test(e))) || (GD_TRANCHE.test(e) && !GD_ELEMENT.test(e))) {
      const os = Kn(e.replace(GD_LAME, " ")),
        id = /\b(?:saut\w*|bond\w*|en l'air|aerien\w*)\b/.test(e)
          ? "taille_sautee"
          : /\b(?:tourbillon\w*|tournoy\w*|tourn\w*|pivot\w*|toupie)\b/.test(e)
            ? "tourbillon_lame"
            : /\b(?:estoc\w*|transperc\w*|embroch\w*|empal\w*|plant\w*|enfonc\w*|piqu\w*|pointe)\b/.test(e)
              ? "estoc"
              : /\b(?:remont\w*|montant\w*|de bas en haut)\b/.test(e)
                ? "taille_remontante"
                : /\b(?:diagonal\w*|obliqu\w*|biais|epaule)\b/.test(e)
                  ? "taille_diagonale"
                  : /\b(?:horizontal\w*|fauch\w*|large|flancs?)\b/.test(e) || (os && !["tete", "torse"].includes(os) && !/^(?:bras|avantbras|main)/.test(os))
                    ? "taille_horizontale"
                    : /\b(?:vertical\w*|de haut en bas|pourfend\w*|abat\w*)\b/.test(e) || os === "tete"
                      ? "taille_haute"
                      : "taille_diagonale";
      return rend(id);
    }
  }
  // l'énergie
  const flux = /\b(?:energie|chakra|flux|ki)\b/.test(e);
  if (flux && /\b(?:relach\w*|arret\w*|cess\w*|coup\w*|lach\w*)\b/.test(e) && !/\bcoups\b/.test(e)) return rend("relacher");
  if (GD_EAU.test(e))
    return rend("concentrer", {}, { puis: { deplacement: { ...(/\b(?:lui|elle|hatori|hanbushi|mouk|adversaire)\b/.test(e) ? { vers: "adversaire" } : { vers: "avant", distance: cvBorne(wA(e) ?? 6, 1, 10) }), ...(Yf.test(e) ? { allure: "course" } : {}) } } });
  if (flux && /\b(?:concentr\w*|rassembl\w*|accumul\w*|canalis\w*|charg\w*|envoi\w*|mets|met|monter|malax\w*|active|eveill\w*)\b/.test(e) && !GD_ELEMENT.test(e)) return rend("concentrer");
  // la verticale
  const paroi = new RegExp("\\b(?:sur|a|au|contre|en haut d[eu]?|le long d[eu]?|l')\\b ?(?:la |le |les |l'|un |une |d'un |d'une )?" + GD_PAROI + "\\b").test(e) || new RegExp("\\b(?:grimp\\w*|escalad\\w*) (?:la |le |les |l'|un |une )?" + GD_PAROI + "\\b").test(e),
    vertical = /\b(?:a la|en|sur la) vertical\w*\b/.test(e);
  if (ctx.mural) {
    if (/\b(?:redescen\w*|descen\w*|lach\w*|retomb\w*|(?:re)?saut\w*|quitt\w*)\b/.test(e) && !/\bpied\b/.test(e)) return rend("descendre_mur");
    if (/\b(?:march\w*|mont\w*|grimp\w*|avanc\w*|cour\w*|vais|va|recul\w*|descend\w*)\b/.test(e) && (paroi || vertical || /\b(?:haut|bas|gauche|droite|encore|continu\w*)\b/.test(e)))
      return rend("marcher_mur", { sens: /\bgauche\b/.test(e) ? "gauche" : /\bdroite?\b/.test(e) ? "droite" : /\b(?:bas|recul\w*)\b/.test(e) ? "bas" : "haut" });
  }
  if ((paroi || vertical) && !/\b(?:appui|cach\w*|abri\w*|derriere|projet\w*|lanc\w*|jet\w*|pouss\w*|plaqu\w*|jusqu'|vers)\b/.test(e)) {
    if (/\b(?:cour(?:s|t|ir|ant)|fonce|sprint\w*|wall ?run)\b/.test(e) && !/\bcontre\b/.test(e)) return rend("courir_mur");
    if (/\b(?:grimp\w*|escalad\w*|mont(?:e|er|es)|tien\w*|rest\w*|accroch\w*|coll\w*)\b/.test(e) || (/\bmarch(?:e|er|es|ant)\b/.test(e) && (vertical || new RegExp("\\bsur (?:la |le |l'|un |une )?" + GD_PAROI).test(e)))) return rend("tenir_mur");
  }
  // le dash qu'on ne voit pas
  if (/\b(?:teleport\w*|disparai\w*|reapparai\w*|reparai\w*|shunpo|se volatilis\w*|me volatilis\w*|pas eclair)\b/.test(e) || (/\bdash\w*\b/.test(e) && /\b(?:derriere|dans son dos)\b/.test(e)))
    return rend("dash_ombre", {
      sens: /\bderriere\b(?! moi)|\bdans son dos\b/.test(e) ? "derriere_lui" : /\bgauche\b/.test(e) ? "gauche" : /\bdroite\b/.test(e) ? "droite" : /\b(?:arriere|recul\w*|loin|derriere moi)\b/.test(e) ? "arriere" : "vers_lui",
    });
  for (const [id, r] of GD_FORMES) if (r.test(e) && !(GD_ELEMENT.test(e) && !/\bpied\b/.test(e))) return rend(id);
  return null;
}
// Pourquoi cette suite ne peut pas être jouée maintenant, ou null
function gesteImpossible(suite, perso) {
  let tire = perso.m.sabre?.etat === "main",
    mural = !!perso.m.mural,
    mana = perso.mana ?? 100;
  for (const x of suite ?? []) {
    const F = Jr(x.id);
    if (!F) return "ce geste n'existe pas";
    if (F.pour && !F.pour.includes(perso.nom)) return perso.nom + " n'a pas de sabre";
    if (x.id === "composition") {
      const non = compoImpossible(x.params?.compo ?? {}, { ...perso, nom: perso.nom, mana });
      if (non) return non;
    }
    if (F.famille === "sabre") {
      if (x.id === "rengainer" && !tire) return "le sabre de " + perso.nom + " est déjà au fourreau";
      if (x.id === "degainer" && tire) return perso.nom + " a déjà son sabre en main";
      tire = x.id !== "rengainer";
    }
    if (F.famille === "energie") {
      if ((x.id === "marcher_mur" || x.id === "descendre_mur") && !mural) return perso.nom + " n'est pas sur une paroi";
      const cout = { dash_ombre: FLUX.dash, courir_mur: FLUX.seuil + FLUX.course, tenir_mur: FLUX.seuil + FLUX.course, concentrer: FLUX.seuil }[x.id] ?? 0;
      if (mana < cout) return perso.nom + " n'a plus assez d'énergie (" + Math.round(mana) + " %)";
      mana -= cout;
      x.id === "tenir_mur" && (mural = true);
      x.id === "descendre_mur" && (mural = false);
    } else if (mural) return perso.nom + " est sur une paroi : il doit d'abord en redescendre";
  }
  return null;
}
// Durée à annoncer
var gesteDuree = (suite) => (suite ?? []).reduce((t, x) => t + (x.id === "composition" ? (x.params?.compo?.etapes ?? []).reduce((s, e) => s + (e.fiche ? 1.1 : (e.d ?? 0.35)), 0.4) : ({ dash_ombre: 0.5, courir_mur: 3, tenir_mur: 2, rafale: 1.8, salto_vrille: 1.6 }[x.id] ?? 1.2)), 0);
// Le coup que ce corps est en train d'armer, vu par l'adversaire, ou null
function gesteVise(m) {
  const g = m.guide;
  if (!g || g.fini || !g.P?.etapes) return null;
  const E = g.P.etapes,
    i = E.findIndex((e, k) => k >= Math.max(0, g.vus) && (e.vise || e.tranche) && e.fin > g.t);
  if (i < 0) return null;
  const e = E[i],
    membre = e.vise?.membre ?? "main_d",
    reste = Math.max(0, e.fin - g.t);
  return reste > 0.9 ? null : { rang: i, reste, lame: !!e.tranche, pied: /pied|genou|tibia/.test(membre), os: e.vise?.os ?? "torse", portee: e.tranche ? 2.1 : /pied|tibia/.test(membre) ? 1.9 : 1.5 };
}
// Une suite sûre, d'où qu'elle vienne : des boutons, du texte ou de l'interprète
function gesteSuite(a) {
  const brut = Array.isArray(a.suite) ? a.suite : a.geste ? [{ id: a.geste, params: { ...(a.zone ? { zone: a.zone } : {}), ...(a.cote ? { cote: a.cote } : {}), ...(a.sens ? { sens: a.sens } : {}) } }] : [];
  return brut
    .filter((x) => x && Jr(x.id))
    .slice(0, 6)
    .map((x) => {
      const P = Jr(x.id).params ?? {},
        params = Object.fromEntries(Object.entries(x.params ?? {}).filter(([k, v]) => P[k] && (!P[k].valeurs || P[k].valeurs.includes(v))));
      return { id: x.id, params };
    });
}
var gesteVocabulaire = () =>
  B0()
    .filter((f) => ["acrobaties", "coups", "sabre", "energie"].includes(f.famille))
    .map((f) => '"' + f.id + '"')
    .join(" | ");
// Deux morceaux de phrase qui ne font qu'un geste : « je disparais et je réapparais derrière lui », « je bondis et je tranche »
function gestesLies(P, I) {
  const a = P?.action,
    mvt = (id, params = {}) => ({ type: "mouvement", suite: [{ id, params }] });
  if (!a) return null;
  if (I.type === "mouvement") {
    const x = I.suite[0],
      y = a.type === "mouvement" ? a.suite.at(-1) : null;
    if (y?.id === x.id && x.id === "concentrer") return "passe";
    if (y?.id === x.id && x.id === "dash_ombre" && y.params.sens === "vers_lui") return I;
    if (a.type === "sauter" && !a.appui && ["haut", "adversaire"].includes(a.vers) && /^taille_/.test(x.id)) return mvt("taille_sautee");
  }
  if (I.type === "frappe" && a.type === "sauter" && !a.appui && a.vers === "haut") {
    if (I.membre === "pied_d") return mvt("pied_saute", { zone: I.cible === "tete" ? "tete" : "torse" });
    if (I.style === "uppercut") return mvt("uppercut_saute");
  }
  return null;
}

// Les mouvements inventés par le joueur s'appellent par leur nom, avant tout le reste de la phrase
function nommerCreations(texte, creations) {
  (creations ?? [])
    .map((c, i) => [$f(c?.nom ?? "").replace(/[^a-z0-9' ]/g, " ").replace(/ +/g, " ").trim(), i])
    .filter(([n]) => n.length > 1)
    .sort((a, b) => b[0].length - a[0].length)
    .forEach(([n, i]) => (texte = texte.replace(new RegExp("(?<![a-z0-9])" + n.replace(/ /g, "[^a-z0-9]+") + "(?![a-z0-9])", "g"), "macreation" + i)));
  return texte.replace(/\bdegain\w*(?: (?:mon|son|le) (?:sabre|katana|epee))? (?:et|puis) (?:je |j'|il )?(?:le |lui )?(?:tranch|frapp|taill|coup)\w*([^,.;]*?) d'un (?:seul )?(?:geste|coup|mouvement)\b/g, "fais un iai$1");
}
