// ─────────────────────────────────────────────────────────────────────────────
// Les coups de base du duel, joués d'un seul élan : on arme, le corps entier porte le coup, on revient en garde.
// ─────────────────────────────────────────────────────────────────────────────
// d'où part un coup : on entre dans la distance en armant, pas avant
var ALLONGE = {
  sabre: { place: 1.3, loin: 1.35, portee: 1.5 },
  pied: { place: 1.2, loin: 1.25, portee: 1.3 },
  main: { place: 1.05, loin: 1.1, portee: 1.12 },
};
var cvSabreTire = (m) => m.sabre?.etat === "main",
  cvAllonge = (_, m) => (_.membre.startsWith("pied") ? ALLONGE.pied : cvSabreTire(m) ? ALLONGE.sabre : ALLONGE.main);
// Seul le membre qui frappe blesse pleinement, et une seule fois par coup : le reste ne fait que bousculer
function cvPartDuCoup(g, segment, victime, touche = null) {
  const E = g.P.etapes;
  let i = Math.max(0, g.vus);
  if (!E.some((e) => e.vise)) {
    // un geste sans cible précise : le premier choc compte, les suivants ne font que prolonger le même coup
    const vu = (g.donnes ??= new Map()),
      deja = vu.get("libre") ?? 0;
    vu.set("libre", deja + 1);
    return deja ? 0.25 : 1;
  }
  for (; i < E.length && !E[i].vise; ) i++;
  if (i >= E.length || i > Math.max(0, g.vus) + 1) for (i = Math.max(0, g.vus); i > 0 && !E[i].vise; ) i--;
  if (!E[i].vise) return 0.15;
  const c = E[i].vise.membre.at(-1),
    chaine = /^(main|coude)/.test(E[i].vise.membre) ? ["bras_" + c, "avantbras_" + c, "main_" + c] : ["cuisse_" + c, "tibia_" + c, "pied_" + c],
    cle = i + victime,
    vu = (g.donnes ??= new Map());
  if (!chaine.includes(segment) || (i > g.vus && !(g.t > E[i].fin - E[i].duree * 1.6))) return 0.12;
  if (vu.has(cle)) return 0.15;
  // une partie rencontrée en chemin ne prend qu'une partie du coup
  if (E[i].vise.os && touche && qt[Be[E[i].vise.os]] && touche !== E[i].vise.os && g.t < E[i].fin - 0.025) return 0.3;
  vu.set(cle, true);
  return 1;
}
function cvCoup(_, m) {
  const pied = _.membre.startsWith("pied"),
    c = _.membre.at(-1),
    s = c === "d" ? 1 : -1,
    os = qt[_.iCible]?.nom ?? "torse",
    bas = _.iCible <= 1 || /cuisse|tibia|pied/.test(os),
    style = _.style ?? null,
    coup = (a, f, r = {}, autres = {}) => ({
      id: "coup",
      face: true,
      retour: 0.34,
      etapes: [
        { nom: "armer", phase: "armer", ...a },
        { nom: "frapper", phase: "frapper", vise: { membre: _.membre, os, dedans: 0.05, ...(f.vise ?? {}) }, ...Object.fromEntries(Object.entries(f).filter(([k]) => k !== "vise")) },
        { nom: "revenir", phase: "retour", d: 0.16, ...GARDE_G, ...GARDE_J, buste: { penche: 7, tourne: -6 }, tourne: 0, salto: 0, ...r },
      ],
      ...autres,
    });
  // un coup emprunté à la bibliothèque
  const deFiche = (id) => {
    const p = { zone: os === "tete" ? "tete" : bas ? "ventre" : "torse", cote: c },
      g = Jr(id).etapes(p).at(-1).guide(p, { adv: _.adv }, m),
      k = g.etapes.findIndex((e) => e.tranche || e.vise);
    return { ...g, id: "coup", etapes: g.etapes.map((e, i) => ({ ...e, ...(e.jusqua !== undefined ? { recule: -0.7 } : {}), phase: i < k ? "armer" : e.tranche || e.vise ? "frapper" : "retour" })) };
  };
  if (pied && style === "circulaire" && os === "tete") return deFiche("pied_tornade");
  if (!pied && cvSabreTire(m)) {
    const id = style === "uppercut" ? "taille_remontante" : style === "crochet" ? "taille_horizontale" : style === "poussee" ? "estoc" : os === "tete" ? "taille_haute" : bas ? "taille_horizontale" : "taille_diagonale";
    return deFiche(id);
  }
  if (!pied) {
    const autreBras = { leve: 50, vers: 4, coude: 124, tourne: 8 },
      descend = bas ? { jambes: { g: { leve: 30, genou: 46, pointe: -14, ecarte: 9 }, d: { leve: -6, genou: 44, pointe: -8, ecarte: 9, tourne: 24 } }, jusqua: 0.8 } : {};
    if (style === "crochet")
      return coup(
        { d: 0.22, bras: paire(c, { leve: 56, vers: 74, coude: 90 }, autreBras), jambes: paire(c, { leve: -4, genou: 36, pointe: -16, tourne: 26 }, { leve: 24, genou: 34, pointe: -6 }), buste: { penche: 8, tourne: -32 * s, incline: -8 * s }, tourne: -12 * s, jusqua: 0.62, ...descend },
        { d: 0.13, bras: paire(c, { leve: 90, vers: 6, coude: 68, tourne: 60 }, autreBras), jambes: paire(c, { leve: -20, genou: 20, pointe: 26 }, { leve: 32, genou: 38, pointe: -8 }), buste: { penche: 9, tourne: 40 * s }, tourne: 20 * s },
        { d: 0.2 },
      );
    if (style === "uppercut")
      return coup(
        { d: 0.24, bras: paire(c, { leve: 34, vers: 165, coude: 70 }, autreBras), jambes: paire(c, { leve: 18, genou: 66, pointe: -22, tourne: 16 }, { leve: 40, genou: 60, pointe: -16 }), buste: { penche: 26, tourne: -28 * s }, tourne: -14 * s, jusqua: 0.78 },
        { d: 0.14, avance: 0.16, bras: paire(c, { leve: 112, vers: 4, coude: 70 }, { leve: 34, vers: 50, coude: 100 }), jambes: paire(c, { leve: -14, genou: 10, pointe: 32 }, { leve: 16, genou: 16, pointe: 4 }), buste: { penche: -8, tourne: 28 * s }, tourne: 16 * s, vise: { plus: os === "tete" ? [0, -0.08, 0] : [0, 0, 0] } },
        { d: 0.2 },
      );
    if (style === "poussee")
      return coup(
        { d: 0.24, bras: deux({ leve: 46, vers: 14, coude: 118, paume: 40 }), jambes: { g: { leve: 34, genou: 52, pointe: -14, ecarte: 6 }, d: { leve: 6, genou: 50, pointe: -14, ecarte: 10, tourne: 20 } }, buste: { penche: 14 }, jusqua: 0.6 },
        { d: 0.15, bras: deux({ leve: 88, vers: 2, coude: 14, paume: 40 }), jambes: { g: { leve: 46, genou: 50, pointe: -8, ecarte: 6 }, d: { leve: -30, genou: 14, pointe: 26, ecarte: 9, tourne: 18 } }, buste: { penche: 20 }, avance: 0.14 },
        { d: 0.22 },
      );
    return c === "g"
      ? coup(
          { d: 0.17, bras: { g: { leve: 44, vers: 6, coude: 126 }, d: autreBras }, ...GARDE_J, buste: { penche: 8, tourne: 22 }, jusqua: 0.74, ...descend },
          { d: 0.11, bras: { g: { leve: 92, vers: -4, coude: 6, tourne: 40 }, d: autreBras }, jambes: descend.jambes ?? { g: { leve: 32, genou: 30, pointe: -4 }, d: { leve: -16, genou: 14, pointe: 6, tourne: 28 } }, buste: { penche: 11, tourne: -30 } },
        )
      : coup(
          { d: 0.19, bras: { d: { leve: 40, vers: 10, coude: 130 }, g: { leve: 66, vers: 4, coude: 88 } }, ...GARDE_J, buste: { penche: 7, tourne: -26 }, tourne: -8, jusqua: 0.74, ...descend },
          { d: 0.12, bras: { d: { leve: 94, vers: -4, coude: 4, tourne: 40 }, g: autreBras }, jambes: descend.jambes ?? { g: { leve: 38, genou: 42, pointe: -8 }, d: { leve: -26, genou: 16, pointe: 26, tourne: 8 } }, buste: { penche: 14, tourne: 38 }, tourne: 10 },
        );
  }
  const bras = GARDE_G.bras;
  if (style === "circulaire")
    return coup(
      { d: 0.28, bras: paire(c, { leve: 40, vers: 60, coude: 90 }, { leve: 60, vers: 6, coude: 110 }), jambes: paire(c, { leve: bas ? 40 : 74, ecarte: 42, genou: 124, pointe: 30 }, { leve: 6, genou: 22, pointe: -10, tourne: 30 }), buste: { penche: 4, tourne: -20 * s, incline: 8 * s }, tourne: 40 * s, roue: bas ? 0 : -16 * s, jusqua: 0.86 },
      { d: 0.13, bras: paire(c, { leve: 30, vers: 120, coude: 30 }, { leve: 62, vers: 4, coude: 116 }), jambes: paire(c, { leve: os === "tete" ? 118 : bas ? 44 : 84, ecarte: 38, genou: 10, pointe: 34 }, { leve: -4, genou: 12, pointe: 8, tourne: 50 }), buste: { penche: -6, tourne: 22 * s, incline: (bas ? 0 : 14) * s }, tourne: (os === "tete" ? 50 : 74) * s, roue: os === "tete" ? -52 * s : bas ? 0 : -24 * s },
      { d: 0.24, jambes: paire(c, { leve: 44, ecarte: 20, genou: 84, pointe: 10 }, { leve: 0, genou: 18, pointe: -8 }), buste: { penche: 8 }, tourne: 30 * s, roue: 0 },
      { retour: 0.42 },
    );
  return coup(
    { d: 0.27, bras, jambes: paire(c, { leve: 88, genou: 116, pointe: -8 }, { leve: 2, genou: 18, pointe: -10, tourne: 16 }), buste: { penche: 6 }, jusqua: 0.88 },
    { d: 0.12, bras: paire(c, { leve: 24, vers: 120, coude: 50 }, { leve: 62, vers: 4, coude: 110 }), jambes: paire(c, { leve: bas ? 46 : 88, genou: 6, pointe: -16 }, { leve: -8, genou: 10, pointe: 8, tourne: 24 }), buste: { penche: -12 }, salto: bas ? 0 : -8 },
    { d: 0.2, jambes: paire(c, { leve: 70, genou: 96, pointe: -6 }, { leve: 2, genou: 18, pointe: -8 }), buste: { penche: 6 } },
    { retour: 0.4 },
  );
}
// Mener le coup : rend la raison de fin quand il est terminé
function cvMenerCoup(_, m, dt) {
  if (!_.clip) {
    const p = cvCoup(_, m);
    _.clip = m.guider(p, { adv: _.adv, vite: (m.vitesse || 1) * (0.7 + 0.3 * (m.tonus ?? 1)) });
    _.tCoup = _.clip.P.etapes.find((e) => e.phase === "frapper")?.fin ?? 0.3;
    _.phase = "armer";
    _.t = 0;
    return null;
  }
  const g = _.clip;
  if (g.fini || m.guide !== g) return g.raison === "fini" || g.raison === "enchaine" ? "terminee" : g.raison === "touche" ? "touche" : g.raison === "heurte" ? "bloquee" : "desequilibre";
  const f = g.P.etapes[Math.max(0, g.vus)]?.phase ?? "retour";
  f !== _.phase && ((_.phase = f), (_.t = 0));
  return null;
}

// ── Bondir, esquiver, jaillir ────────────────────────────────────────────────
// Un bond guidé vers un point : la hauteur suffit à passer l'obstacle
function cvBond(m, vers, montee) {
  const p = m.lire()[0].p,
    dx = vers ? vers[0] - p[0] : 0,
    dz = vers ? vers[1] - p[2] : 0,
    D = Math.hypot(dx, dz),
    t = cvBorne(Math.max((2 * montee) / CV.g, 0.38 + D * 0.055), 0.36, 1.1),
    f = U.tourner(m.lire()[0].r, [0, 0, 1]),
    tour = D > 0.3 ? cvAngle(Math.atan2(dx, dz) - Math.atan2(f[0], f[2])) / cvRad : 0;
  return {
    id: "bond",
    vmax: 30,
    etapes: [
      { nom: "fléchir", d: 0.22, ...FLECHI, tourne: tour * 0.8 },
      { nom: "s'élancer", d: 0.1, ...LANCE, buste: { penche: D > 1 ? 10 : -4 }, tourne: tour },
      { nom: "bondir", d: t * 0.5, vol: true, bras: deux({ leve: 100, vers: 50, coude: 30 }), jambes: { g: { leve: 92, genou: 104, pointe: 20 }, d: { leve: D > 1 ? 4 : 78, genou: D > 1 ? 60 : 96, pointe: 30 } }, buste: { penche: 18 }, passe: true, vaVers: [dx * 0.5, dz * 0.5], effet: "elan" },
      { nom: "tendre les jambes", d: t * 0.5, vol: true, bras: deux({ leve: 64, vers: 60, coude: 24 }), jambes: deux({ leve: 34, genou: 28, pointe: 0, ecarte: 8 }), buste: { penche: 14 }, passe: true, vaVers: [dx * 0.5, dz * 0.5] },
      { nom: "amortir", d: 0.18, ...AMORTI, arret: true },
    ],
    retour: 0.34,
  };
}
var ESQUIVE = { cote: 1.7, arriere: 1.6, avant: 1.15 };
// Rend la partition du déplacement demandé, ou null si le corps garde l'ancienne manière
function cvDeplacement(R, w, { bond, appui }) {
  if (!w.guider || !w.gestes || appui) return null;
  if (R.type === "esquiver") {
    if (R.direction === "bas" || R.buste) return null;
    const adv = R.adv;
    if (R.dash) {
      if (w.perso && w.payer && !w.payer(FLUX.dash * 0.6)) return cvDash(w, adv, { sens: R.direction, distance: 1.6, face: false, leger: true });
      return cvDash(w, adv, { sens: R.direction, distance: cvBorne(R.distance ?? 4, 0.8, 8), face: R.direction === "avant" });
    }
    return cvDash(w, adv, { sens: R.direction, distance: R.direction === "arriere" ? ESQUIVE.arriere : R.direction === "avant" ? ESQUIVE.avant : ESQUIVE.cote, face: false, leger: true });
  }
  return cvBond(w, R.point ?? null, bond);
}
