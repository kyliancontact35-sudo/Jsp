// ─────────────────────────────────────────────────────────────────────────────
// Décrire un mouvement en mots, étape après étape : « Il plie les genoux, bras en arrière, puis bondit d'un mètre… »
// Chaque morceau de phrase change la pose précédente ; le corps garde ce qu'on n'a pas dit.
// ─────────────────────────────────────────────────────────────────────────────
var DICTEE_SEP = /\s*(?:[;!?\n]+|\.(?!\d)|\b(?:et |, ?)?(?:puis|ensuite|apr[eè]s (?:quoi|[cç]a|cela)|enfin|pour finir|[aà] la fin|finalement|alors)\b|(?<!\ben )\bavant de (?=[a-zà-ÿ']+(?:er|ir|re)\b))\s*/i,
  DICTEE_AUSSI = /\s*(?:,(?!\d)|\b(?:tout en|en m[eê]me temps(?: que| qu'il| qu')?|pendant (?:que|ce temps)|avec|ainsi que|et)\b)\s*/i,
  dicteeSens = (e) => ({
    gauche: /\b(?:a|vers|sur) (?:la |sa |ta |ma )?gauche\b|\bcote gauche\b/.test(e),
    droite: /\b(?:a|vers|sur) (?:la |sa |ta |ma )?droite?\b|\bcote droite?\b/.test(e),
    derriere: /\b(?:derriere|arriere|dos)\b/.test(e),
    devant: /\b(?:devant|en avant|vers l'avant|droit devant|face)\b/.test(e),
    haut: /\b(?:haut|ciel|plafond|au[- ]dessus|l'air|verticale)\b/.test(e),
    bas: /\b(?:bas|sol|terre|pieds)\b/.test(e),
    cote: /\b(?:cotes?|ecart\w*|dehors|exterieur|lateral\w*)\b/.test(e),
  }),
  dicteePeu = (e) => (/\b(?:un peu|legerement|a peine|leger)\b/.test(e) ? 0.45 : /\b(?:tres|bien|a fond|au maximum|completement|beaucoup|profondement|fort)\b/.test(e) ? 1.35 : 1),
  dicteeSecondes = (e) => {
    const o = /(\d+(?:[.,]\d+)?) ?(?:s\b|sec\b|secondes?\b)/.exec(e);
    if (o) return parseFloat(o[1].replace(",", "."));
    if (/\bune demi[- ]seconde\b/.test(e)) return 0.5;
    const n = /\b(une|deux|trois|quatre) secondes?\b/.exec(e);
    return n ? IM[n[1]] : null;
  },
  dicteeDegres = (e) => { const o = /(\d+) ?(?:°|degres?)/.exec(e); return o ? +o[1] : null; };
// de quel côté est le membre dont on parle
function dicteeMembre(e, mots, seul = "d") {
  const o = new RegExp("\\b(" + mots + ")s? (gauche|droite?)\\b").exec(e) ?? (/\b(?:du|de la|par la) (gauche|droite?)\b/.exec(e) ? [0, 0, /\bgauche\b/.test(e) ? "gauche" : "droite"] : null);
  if (o) return [o[2] === "gauche" ? "g" : "d"];
  if (new RegExp("\\b(?:les|mes|ses|tes|des|deux|aux) (?:deux )?(" + mots + ")s?\\b").test(e) || new RegExp("^(?:" + mots + ")s?\\b").test(e.trim()) || /\bles deux\b/.test(e)) return ["g", "d"];
  return seul === "deux" ? ["g", "d"] : [seul];
}
// Un morceau de phrase → ce qu'il change
function dicteeMorceau(brut, avant) {
  let e = $f(brut).trim();
  if (!e) return null;
  const S = dicteeSens(e),
    k = dicteePeu(e),
    deg = dicteeDegres(e),
    r = { touche: new Set() },
    pose = (genre, cotes, o) => {
      r[genre] ??= {};
      for (const c of cotes) ((r[genre][c] = { ...(r[genre][c] ?? {}), ...o }), r.touche.add(genre + c));
    },
    tronc = (genre, o) => ((r[genre] = { ...(r[genre] ?? {}), ...o }), r.touche.add(genre)),
    corps = (o, d) => (Object.assign(r, o), r.touche.add("corps"), d && (r.d = d)),
    entiere = (nom, d) => {
      const P = compoPose(nom);
      (Object.assign(r, { bras: P.bras, jambes: P.jambes, buste: P.buste, tete: P.tete ?? null }), ["brasg", "brasd", "jambesg", "jambesd", "buste", "tete"].forEach((x) => r.touche.add(x)), d && (r.d = d));
    },
    sec = dicteeSecondes(e),
    m = wA(e.replace(/\b\d+(?:[.,]\d+)? ?(?:s|sec|secondes?)\b/g, " ")),
    lent = /\b(?:lentement|doucement|tranquillement|calmement|delicatement)\b/.test(e),
    vite = /\b(?:vite|rapid\w*|brusqu\w*|vivement|sec|sechement|d'un coup|soudain\w*|explos\w*|violemment|eclair)\b/.test(e);
  // attendre
  if (/\b(?:attend\w*|patient\w*|pause|marque un temps|tiens? la pose|garde la pose|rest\w* (?:immobile|ainsi|comme (?:ca|cela)|en place|la|en equilibre)|maintien\w*|fige\w*)\b/.test(e)) return ((r.tenir = sec ?? 0.8), r);
  // le sabre et la bibliothèque : un geste tout prêt
  const enVol = avant?.air,
    tourSimple = /\btourn\w*\b/.test(e) && !/\b(?:pirouette|vrille|toupie|coup|frapp\w*|sabre|epee|lame|tranch\w*|taill\w*)\b/.test(e),
    // « bondit de 2 mètres en salto » : c'est lui qui fixe la distance, pas la bibliothèque
    sautMesure = m !== null && /\b(?:saut\w*|bond\w*)\b/.test(e),
    tourneEnVol = tourSimple || sautMesure || enVol && /\b(?:saltos?|vrill\w*|tour\w*|flips?|pirouette)\b/.test(e);
  if (!tourneEnVol) {
    const g = gesteDit(e, { sabre: true }),
      x = g?.action.suite[0],
      F = x && Jr(x.id);
    if (F && (COMPO_FAMILLES.includes(F.famille) || ["dash_ombre", "concentrer", "relacher"].includes(F.id))) return ((r.fiche = { id: x.id, params: x.params }), r.touche.add("fiche"), r);
  }
  // frapper
  const coupDe = (/^(?:puis |et |il |un |du |le |avec (?:le|son) )*(?:poing|pied|genou|coude|talon) (?:droit|gauche)\b.*\b(?:au|a la|aux|dans|sur|en plein) /.test(e) && !/\b(?:lev\w*|pos\w*|sol)\b/.test(e)) || /\b(?:frapp\w*|coups?|donn\w*|tap\w*|cogn\w*|directs?|crochets?|uppercuts?|percut\w*|envoi\w*|decoch\w*|jabs?|kick|assen\w*|heurt\w*)\b/.test(e) && !/\bfrapp\w* (?:dans )?(?:ses|des|les) mains\b/.test(e) && !/\bd'un coup\b(?!.*\b(?:poing|pied|genou|coude)\b)/.test(e);
  if (coupDe) {
    const membre = /\b(?:pieds?|jambes?|kick|tibia|talon)\b/.test(e) ? "pied" : /\bgenoux?\b(?!.*\b(?:dans|au|sur) (?:le |son )?genou)/.test(e) && !/\b(?:poing|main)\b/.test(e) ? "genou" : /\bcoudes?\b/.test(e) ? "coude" : "main",
      c = dicteeMembre(e, "poing|main|pied|jambe|genou|coude|direct|crochet|uppercut|jab")[0],
      s = c === "d" ? 1 : -1,
      cible = Kn(e.replace(/\b(?:du|de|avec (?:le|la|son|sa)|un|coup de) ?(?:poing|main|pied|jambe|genou|coude)s?(?: (?:gauche|droite?))?\b/g, " ")),
      zone = cible === "tete" ? "tete" : ["ventre", "bassin"].includes(cible) ? "ventre" : /^(?:jambe|tibia|pied|cuisse)/.test(cible ?? "") ? "jambe" : cible ? "torse" : { main: "tete", pied: "torse", genou: "ventre", coude: "tete" }[membre];
    r.frappe = { membre: membre + "_" + c, zone };
    r.d = 0.13;
    r.touche.add("corps");
    if (membre === "main" || membre === "coude") {
      const crochet = /\bcrochets?\b/.test(e),
        upper = /\buppercuts?\b/.test(e);
      pose("bras", [c], membre === "coude" ? { leve: 88, vers: 60, coude: 142, tourne: 20 } : crochet ? { leve: 90, vers: 6, coude: 68, tourne: 60 } : upper ? { leve: 112, vers: 4, coude: 70, tourne: 0 } : { leve: 94, vers: -4, coude: 4, tourne: 40 });
      pose("bras", [autre(c)], { leve: 50, vers: 4, coude: 124, tourne: 8 });
      tronc("buste", { penche: upper ? -4 : 9, tourne: 32 * s, incline: 0 });
      r.arme = { bras: { [c]: { leve: 40, vers: crochet ? 74 : upper ? 150 : 14, coude: crochet ? 90 : upper ? 70 : 130, tourne: 0 }, [autre(c)]: { leve: 60, vers: 4, coude: 100, tourne: 8 } }, buste: { penche: upper ? 24 : 7, tourne: -28 * s, incline: 0 } };
    } else {
      const circ = /\b(?:circulaire|fouett\w*|mawashi|balay\w*)\b/.test(e) || (membre === "pied" && zone === "tete" && !/\b(?:directs?|de face|frontal|tout droit)\b/.test(e)),
        // à la tête, le genou monte haut sur le côté et le buste s'efface : la jambe passe par-dessus la garde
        haut = circ && zone === "tete";
      pose("jambes", [c], membre === "genou" ? { leve: 104, genou: 122, ecarte: 4, pointe: 26, plat: false } : { leve: zone === "tete" ? 122 : zone === "jambe" ? 46 : 90, ecarte: circ ? 34 : 4, genou: 6, pointe: circ ? 34 : -16, plat: false });
      pose("jambes", [autre(c)], { leve: -6, genou: 12, ecarte: 4, tourne: 22 });
      tronc("buste", { penche: membre === "genou" ? 6 : -14, tourne: circ ? -30 * s : -10 * s, incline: haut ? 20 * s : 0 });
      r.arme = { jambes: { [c]: haut ? { leve: 100, genou: 104, ecarte: 52, tourne: -45 } : { leve: 86, genou: 118, ecarte: circ ? 30 : 4 }, [autre(c)]: { leve: 2, genou: 18, tourne: 16 } }, buste: { penche: haut ? -4 : 6, tourne: haut ? 14 * s : 0, incline: haut ? 16 * s : 0 } };
    }
  }
  // tout le corps
  const versLui = /\b(?:(?:vers|jusqu'a|sur|contre|devant) (?:lui|elle|l'adversaire|l'ennemi|son adversaire|sa cible)|a son contact|au contact)\b/.test(e);
  if (/\b(?:dash\w*|fonce\w*|jaillit\w*|jaillis\w*|surgi\w*)\b/.test(e)) corps({ trait: true, ...(S.gauche || S.droite ? { cote: (S.gauche ? 1 : -1) * (m ?? 3) } : { avance: (S.derriere ? -1 : 1) * (m ?? 4), ...(m || S.derriere ? {} : { versLui: true }) }) }, 0.1);
  else if (/\b(?:saut\w*|bond\w*|decoll\w*|s'elev\w*|s'envol\w*|jump)\b/.test(e) && !/\bsaut\w* sur place\b.*\bpas\b/.test(e)) {
    const loin = S.derriere || S.devant || S.gauche || S.droite || S.cote || /\bde (?:cote|travers)\b/.test(e),
      haut = m && (!loin || /\b(?:de )?haut\w*\b/.test(e)) ? cvBorne(m, 0.1, 2.5) : /\b(?:tres haut|le plus haut)\b/.test(e) ? 1.2 : /\bhaut\b/.test(e) ? 0.8 : 0.45,
      L = versLui ? 0 : m && loin && !/\bhaut\w*\b/.test(e) ? cvBorne(m, 0.2, 6) : loin ? 1.2 : 0;
    corps({ air: true, saut: true, ...(versLui ? { versLui: true } : {}), ...(L ? (S.gauche ? { cote: L } : S.droite ? { cote: -L } : { avance: S.derriere ? -L : L }) : {}) }, Math.sqrt((8 * haut) / CV.g));
    entiere(/\b(?:group\w*|boule)\b/.test(e) ? "groupe" : /\b(?:etir\w*|tendu\w*|allonge\w*)\b/.test(e) ? "etire" : "elan");
    r.touche.delete("brasg"), r.touche.delete("brasd"), r.touche.delete("jambesg"), r.touche.delete("jambesd"), r.touche.delete("buste"), r.touche.delete("tete");
  } else if (/\b(?:retomb\w*|atterri\w*|se receptionn\w*|amorti\w*|se pos\w*|touche (?:le sol|terre))\b/.test(e)) (entiere(/\b(?:accroupi\w*|un genou)\b/.test(e) ? "accroupi" : "amorti", 0.2), (r.pose = true), corps({ sol: true }));
  if (/\b(?:saltos?|flips?)\b/.test(e) && (enVol || r.air)) corps({ salto: (S.derriere ? -360 : 360) * (/\bdouble\b/.test(e) ? 2 : 1) });
  if (/\bvrill\w*\b/.test(e)) corps({ [enVol || r.air ? "vrille" : "tourne"]: 360 * (S.droite ? -1 : 1) * (/\bdouble\b/.test(e) ? 2 : 1) }, enVol || r.air ? undefined : 0.4);
  else if (/\b(?:tourn\w*|pivot\w*|demi[- ]tour|quart de tour|tours?|volte|se retourn\w*|pirouette)\b/.test(e) && !/\b(?:buste|torse|tete|epaules?|bras|main|poignet|jambe|regard\w*)\b/.test(e) && !r.salto) {
    const n = /\b(deux|trois) tours?\b/.exec(e),
      a = deg ?? (/\bquart\b/.test(e) ? 90 : /\b(?:demi|retourn\w*|volte)\b/.test(e) ? 180 : /\b(?:tours?|sur (?:lui|elle|soi|moi|toi)[- ]meme|complet|pirouette)\b/.test(e) ? 360 * (n ? IM[n[1]] : 1) : S.gauche || S.droite ? 90 : 360);
    corps({ tourne: a * (S.droite || /\bdroite?\b/.test(e) ? -1 : 1) }, a > 200 ? 0.45 : 0.3);
  }
  if (!r.air && !r.trait) {
    if (/\b(?:avanc\w*|un pas|pas (?:en|vers)|march\w*|gliss\w*|rapproch\w*|approch\w*|se jett\w*|cour\w*|s'elanc\w*)\b/.test(e) && !S.derriere) corps(S.gauche || S.droite || S.cote ? { cote: (S.droite ? -1 : 1) * (m ?? 0.6) } : { avance: m ?? (/\b(?:grand|cour\w*|jett\w*|elanc\w*)\b/.test(e) ? 1.2 : 0.6), ...(versLui ? { versLui: true } : {}) }, 0.32);
    else if (/\b(?:recul\w*|(?:pas|gliss\w*|se jett\w*) (?:en )?arriere)\b/.test(e)) corps({ avance: -(m ?? 0.6) }, 0.32);
  }
  // les poses d'ensemble
  if (/\b(?:en garde|garde haute|se met en garde)\b/.test(e)) entiere("garde", 0.3);
  else if (/\b(?:(?:re)?vien\w* (?:a|en|debout)|position (?:de depart|initiale|normale)|se redresse|se releve|debout|se relache|au repos|neutre)\b/.test(e) && !/\b(?:buste|torse|tete)\b/.test(e)) entiere("debout", 0.35);
  else if (/\b(?:accroupi\w*|s'accroup\w*)\b/.test(e) && !r.pose) entiere("accroupi", 0.34);
  else if (/\b(?:se ramass\w*|se (?:met|mets|roule) en boule|se group\w*|groupe|boule)\b/.test(e) && !r.saut) entiere("groupe", 0.26);
  else if (/\bse baisse\b/.test(e)) pose("jambes", ["g", "d"], { leve: 60 * k, genou: 86 * k, ecarte: 8 });
  else if (/\bfente\b/.test(e)) {
    const c = dicteeMembre(e, "jambe|pied", "g")[0];
    (pose("jambes", [c], { leve: 66, genou: 78, ecarte: 5 }), pose("jambes", [autre(c)], { leve: -34, genou: 16, ecarte: 6, tourne: 12 }), corps({ avance: S.derriere ? -0.5 : 0.5 }, 0.32));
  }
  // les bras
  if (!r.frappe && /\b(?:bras|mains?|poings?|coudes?|paumes?)\b/.test(e)) {
    const cs = dicteeMembre(e, "bras|main|poing|coude|paume", /\b(?:le|son|mon|ton|un|la|sa|ma|ta) (?:bras|main|poing|coude|paume)\b/.test(e) ? "d" : "deux");
    let o;
    if (/\bcrois\w*\b/.test(e)) o = { leve: 40, vers: -24, coude: 112, tourne: 20 };
    else if (/\bhanches?\b/.test(e)) o = { leve: 34, vers: 108, coude: 96, tourne: 46 };
    else if (/\b(?:joint\w*|join\w*|priere|ensemble|colle\w*)\b/.test(e)) o = { leve: 46, vers: -14, coude: 88, tourne: 26 };
    else if (/\b(?:croix|ecart\w*|deploi\w*|ouvr\w*|ailes?)\b/.test(e)) o = { leve: deg ?? 90 * Math.min(1, k), vers: 88, coude: 4, tourne: 0 };
    else if (/\b(?:arme\w*|charge)\b/.test(e)) o = { leve: 46, vers: 140, coude: 116, tourne: 0 };
    else if (/\b(?:baiss\w*|relach\w*|le long|laiss\w*|repos\w*|redescen\w*)\b/.test(e)) o = { leve: 7, vers: 58, coude: 14, tourne: 0 };
    else if (/\b(?:pli\w*|ramen\w*|repli\w*|flechi\w*|contre (?:lui|soi|moi|la poitrine|le torse))\b/.test(e)) o = { leve: 34, vers: 12, coude: deg ?? 124, tourne: 8 };
    else if (S.derriere) o = { leve: deg ?? 48, vers: 168, coude: 16, tourne: 0 };
    else if (S.haut || (/\b(?:lev\w*|mont\w*|dress\w*)\b/.test(e) && !S.devant && !S.cote && !S.gauche && !S.droite && !/\bhorizontale?\b/.test(e) && deg === null)) o = { leve: deg ?? 172, vers: 20, coude: 6, tourne: 0 };
    else if (S.cote || S.gauche || S.droite) o = { leve: deg ?? 90, vers: 88, coude: 5, tourne: 0 };
    else if (S.bas) o = { leve: 24, vers: 10, coude: 8, tourne: 0 };
    else if (S.devant || deg !== null || /\b(?:tend\w*|lanc\w*|horizontale?|pointe\w*|pouss\w*|allong\w*|lev\w*)\b/.test(e)) o = { leve: deg ?? 90, vers: 0, coude: 4, tourne: 0 };
    o && pose("bras", cs, o);
  }
  // les jambes
  if (!r.frappe && !/\bfente\b/.test(e) && /\b(?:jambes?|genoux?|cuisses?|talons?|pieds?|flechi\w*|pointes?)\b/.test(e)) {
    const cs = dicteeMembre(e, "jambe|genou|cuisse|pied|talon", /\b(?:la|une|sa|ma|ta|le|un|son|mon|ton) (?:jambe|genou|cuisse|pied|talon)\b/.test(e) ? "d" : "deux"),
      seul = cs.length === 1,
      appui = () => seul && !avant?.air && pose("jambes", [autre(cs[0])], { leve: 2, genou: 12, ecarte: 2 });
    if (/\bpointes? des? pieds?\b/.test(e)) pose("jambes", ["g", "d"], { leve: 2, genou: 4, pointe: 40, plat: false });
    else if (/\bgroup\w*|\bcontre (?:lui|la poitrine|le torse|le ventre)\b/.test(e)) pose("jambes", cs, { leve: 114, genou: 130, pointe: 20, plat: false });
    else if (/\b(?:pli\w*|flechi\w*)\b/.test(e) && !/\blev\w*\b/.test(e)) (pose("jambes", seul ? cs : ["g", "d"], { leve: 62 * k, genou: 88 * k, ecarte: 7 }), (r.d ??= 0.28));
    else if (/\becart\w*|\bcote\b/.test(e) && !seul) pose("jambes", ["g", "d"], { leve: 10, genou: 14, ecarte: 28 * k });
    else if (/\b(?:serr\w*|joint\w*|ensemble|colle\w*)\b/.test(e)) pose("jambes", ["g", "d"], { ecarte: 0 });
    else if (/\btalons?\b.*\bfess\w*\b/.test(e)) (pose("jambes", cs, { leve: 2, genou: 124, pointe: 20, plat: false }), appui());
    else if (/\bgenoux?\b/.test(e) && /\b(?:lev\w*|mont\w*|haut)\b/.test(e)) (pose("jambes", cs, { leve: deg ?? 96, genou: 108, pointe: 20, plat: false }), appui());
    else if (seul || /\b(?:tend\w*|allong\w*|lanc\w*|lev\w*)\b/.test(e)) {
      const leve = /\b(?:lev\w*|tend\w*|lanc\w*|allong\w*|mont\w*|etir\w*)\b/.test(e);
      if (seul && leve) (pose("jambes", cs, S.derriere ? { leve: -(deg ?? 40), genou: 8, pointe: 40, plat: false } : S.cote || S.gauche || S.droite ? { leve: 8, ecarte: deg ?? 72, genou: 4, pointe: 20, plat: false } : { leve: deg ?? 88, genou: 5, pointe: 20, plat: false }), appui());
      else if (leve) pose("jambes", ["g", "d"], S.devant && avant?.air ? { leve: 90, genou: 5, pointe: 30, plat: false } : { leve: 2, genou: 4 });
    }
  }
  // le buste et la tête
  if (!/\b(?:tete|bras|jambes?|mains?|genoux?)\b/.test(e) && /\b(?:pench\w*|inclin\w*|cambr\w*|se courb\w*)\b/.test(e)) tronc("buste", S.gauche || S.droite ? { incline: (S.gauche ? 1 : -1) * (deg ?? 24 * k) } : /\bcambr\w*\b/.test(e) || S.derriere ? { penche: -(deg ?? 24 * k) } : { penche: deg ?? 34 * k });
  else if (/\b(?:buste|torse|epaules|dos)\b/.test(e)) {
    if (/\b(?:tourn\w*|pivot\w*|vriller?)\b/.test(e)) tronc("buste", { tourne: (S.droite || /\bdroite?\b/.test(e) ? -1 : 1) * (deg ?? 40 * k) });
    else if (/\b(?:redress\w*|droit)\b/.test(e)) tronc("buste", { penche: 0, tourne: 0, incline: 0 });
    else tronc("buste", S.derriere && !/\bdos\b/.test(e) ? { penche: -22 * k } : { penche: deg ?? 30 * k });
  }
  if (/\b(?:tete|regard\w*|yeux|menton)\b/.test(e) && !r.frappe)
    tronc("tete", S.gauche ? { tourne: 55, baisse: 0 } : S.droite ? { tourne: -55, baisse: 0 } : S.haut || /\blev\w*\b/.test(e) ? { baisse: -34, tourne: 0 } : S.bas || /\bbaiss\w*\b/.test(e) ? { baisse: 34, tourne: 0 } : S.derriere ? { tourne: 72, baisse: 0 } : { tourne: 0, baisse: 0 });
  if (!r.touche.size) return null;
  const base = r.d;
  sec !== null ? ((r.d = sec), (r.dDit = true)) : lent ? (r.d = (base ?? 0.4) * 1.9) : vite && !r.frappe && !r.air ? (r.d = Math.max(0.12, (base ?? 0.35) * 0.55)) : 0;
  return r;
}
// Tout le texte → les étapes d'une composition
function compoLire(texte, depart = []) {
  const etapes = depart.map((e) => JSON.parse(JSON.stringify(e))),
    non = [],
    lu = [];
  let ouverte = null,
    touche = new Set(),
    dernierPas = etapes.findLast?.((e) => !e.fiche) ?? null;
  const court = (t) => { const s = t.trim().replace(/^(?:il|elle|je|tu|on|et|puis) /i, ""); return s.slice(0, 1).toUpperCase() + s.slice(1, 56); },
    copie = () => {
      const e = dernierPas ? JSON.parse(JSON.stringify(dernierPas)) : compoEtape();
      for (const k of [...Object.keys(COMPO_CORPS), "air", "trait", "tranche", "frappe", "versLui"]) delete e[k];
      e.d = 0.35;
      return e;
    },
    pousser = (e) => (etapes.push(e), e.fiche || (dernierPas = e), e),
    poser = (e, o) => {
      for (const g of ["bras", "jambes"])
        if (o[g]) for (const c of ["g", "d"]) if (o[g][c]) {
          e[g] = { ...e[g], [c]: { ...(o[g][c].plat === undefined && g === "jambes" ? (({ pointe, plat, ...z }) => z)(e[g][c]) : e[g][c]), ...o[g][c] } };
          if (e.angles) for (const n of g === "bras" ? ["bras_", "avantbras_", "main_"] : ["cuisse_", "tibia_", "pied_"]) delete e.angles[n + c];
        }
      o.buste && (e.buste = { ...e.buste, ...o.buste });
      o.tete === null ? delete e.tete : o.tete && (e.tete = { ...(e.tete ?? {}), ...o.tete });
    };
  for (const phrase of String(texte).replace(/\*/g, " ").replace(/(^|\n)\s*(?:[eé]tape )?\d+ ?[).:/-]\s*/gi, "\n").split(DICTEE_SEP)) {
    if (!phrase?.trim()) continue;
    ouverte = null;
    touche = new Set();
    for (const bout of phrase.split(DICTEE_AUSSI)) {
      if (!bout?.trim() || etapes.length >= COMPO_MAX) continue;
      const o = dicteeMorceau(bout, ouverte ?? null);
      if (!o) {
        const s = dicteeSecondes($f(bout));
        if (s !== null && ouverte) ouverte.d = cvBorne(s, 0.06, 4);
        else /[a-zà-ÿ]{3}/i.test(bout) && non.push(bout.trim());
        continue;
      }
      if (o.tenir) {
        ouverte ? pousser({ ...copie(), nom: "Tenir la pose", d: cvBorne(o.tenir, 0.1, 4) }) : etapes.length ? pousser({ ...copie(), nom: "Tenir la pose", d: cvBorne(o.tenir, 0.1, 4) }) : 0;
        ouverte = null;
        touche = new Set();
        continue;
      }
      if (o.fiche) {
        pousser({ nom: court(bout), fiche: o.fiche });
        dernierPas = null;
        ouverte = null;
        touche = new Set();
        lu.push(bout.trim());
        continue;
      }
      const memeVol = ouverte?.air && (o.salto || o.vrille || o.tourne || o.avance || o.cote) && !o.saut && !o.sol && !o.frappe,
        conflit = !ouverte || (!memeVol && [...o.touche].some((x) => touche.has(x))) || o.sol || (o.frappe && ouverte && !ouverte.air && touche.size) || (o.saut && touche.size);
      if (conflit) {
        // se ramasser avant de sauter, armer avant de frapper
        const der = dernierPas,
          plie = der && !der.air ? Math.max(der.jambes.g.genou ?? 0, der.jambes.d.genou ?? 0) : 0;
        if (o.saut && plie < 45 && !der?.air) {
          const p = copie();
          poser(p, compoPose("flechi"));
          pousser({ ...p, nom: "Prendre son élan", d: 0.24 });
        } else if (o.arme && !(ouverte?.air || (dernierPas?.air && /\ben (?:l'air|vol|plein (?:vol|saut))\b/.test($f(bout))))) {
          const p = copie();
          poser(p, o.arme);
          pousser({ ...p, nom: "Armer le coup", d: 0.2 });
        }
        const e = copie();
        e.nom = court(bout);
        // un coup donné en l'air reste en l'air
        const vol = o.frappe && (ouverte?.air ? ouverte : dernierPas?.air && /\ben (?:l'air|vol|plein (?:vol|saut))\b/.test($f(bout)) ? dernierPas : null);
        if (vol) {
          e.air = true;
          o.d = Math.max(0.16, Math.round(vol.d * 40) / 100);
          vol.d = Math.round(vol.d * 60) / 100;
        }
        ouverte = pousser(e);
        touche = new Set();
      } else ouverte.nom = (ouverte.nom + ", " + bout.trim()).slice(0, 60);
      poser(ouverte, o);
      for (const k of [...Object.keys(COMPO_CORPS)]) o[k] && (ouverte[k] = (ouverte[k] ?? 0) + o[k]);
      for (const k of ["air", "trait", "frappe", "versLui"]) o[k] && (ouverte[k] = o[k]);
      if (o.salto && ouverte.air) (poser(ouverte, compoPose("groupe")), (ouverte.d = Math.max(ouverte.d, 0.72 * Math.max(1, Math.abs(ouverte.salto) / 360))));
      if (o.vrille && ouverte.air) ouverte.d = Math.max(ouverte.d, 0.6);
      o.d && (o.dDit || !ouverte.air || o.air) && (ouverte.d = cvBorne(Math.round(o.d * 100) / 100, 0.06, 4));
      for (const x of o.touche) touche.add(x);
      lu.push(bout.trim());
    }
  }
  return { etapes: etapes.slice(0, COMPO_MAX), non, lu };
}
