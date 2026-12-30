// ─────────────────────────────────────────────────────────────────────────────
// Bibliothèque de gestes fluides : acrobaties et coups. Angles en degrés, durées en secondes.
// Chaque étape ne dit que ce qui change ; le cervelet (12-cervelet.js) s'occupe du reste.
// ─────────────────────────────────────────────────────────────────────────────
Object.assign(E0, {
  acrobaties: "Acrobaties",
  coups: "Coups fluides",
  sabre: "Le sabre",
  energie: "L'énergie",
  creations: "Mes créations",
});
var deux = (o) => ({ g: { ...o }, d: { ...o } }),
  autre = (c) => (c === "g" ? "d" : "g"),
  paire = (c, a, b) => ({ [c]: a, [autre(c)]: b }),
  // élan bras derrière, puis bras lancés
  FLECHI = { jambes: deux({ leve: 68, genou: 92, pointe: -24, ecarte: 6 }), bras: deux({ leve: 50, vers: 168, coude: 18 }), buste: { penche: 26 }, tete: { baisse: -18 } },
  LANCE = { jambes: deux({ leve: -4, genou: 3, pointe: 38, ecarte: 3 }), bras: deux({ leve: 158, vers: 12, coude: 14 }), buste: { penche: -8 } },
  GROUPE = { jambes: deux({ leve: 112, genou: 128, pointe: 20, ecarte: 8 }), bras: deux({ leve: 62, vers: 8, coude: 78 }), buste: { penche: 38 }, tete: { baisse: 24 } },
  OUVRE = { jambes: deux({ leve: 30, genou: 26, pointe: 6, ecarte: 7 }), bras: deux({ leve: 74, vers: 52, coude: 22 }), buste: { penche: 12 }, tete: { baisse: 8 } },
  AMORTI = { jambes: deux({ leve: 74, genou: 98, pointe: -25, ecarte: 9 }), bras: deux({ leve: 58, vers: 42, coude: 34 }), buste: { penche: 28 }, tete: { baisse: -12 } },
  GARDE_G = { bras: { g: { leve: 62, vers: 6, coude: 96, tourne: 8 }, d: { leve: 44, vers: 2, coude: 124, tourne: 10 } } },
  GARDE_J = { jambes: { g: { leve: 24, genou: 26, pointe: -4, ecarte: 5 }, d: { leve: -8, genou: 24, pointe: -16, ecarte: 9, tourne: 28 } } },
  finiAuSol = [
    ["il est retombé sur ses pieds", (e, t) => t.debout && t.p.bassin[1] - Math.min(t.p.pied_g[1], t.p.pied_d[1]) > 0.7],
    ["le geste est allé au bout", (e, t, n, p, C) => C.m.dernierGeste === "fini" || C.m.dernierGeste === "enchaine"],
  ],
  TOUT = ["tronc", "tete", "bras_g", "bras_d", "jambe_g", "jambe_d"];
// Une fiche menée par le cervelet
function cvFiche({ geste, attendu = [], max = 9, portee = null, ...f }) {
  const loin = (C, d) => {
    const a = C.adv?.lire()[0].p,
      b = C.bassin;
    return a ? Math.hypot(a[0] - b[0], a[2] - b[2]) - d : 0;
  };
  return {
    params: {},
    prend: TOUT,
    ...f,
    geste: true,
    portee,
    etapes: (p) => [
      ...(portee
        ? [
            {
              nom: "s'approcher",
              si: (C) => loin(C, portee) > 0,
              aller: (C) => {
                const a = C.adv.lire()[0].p,
                  b = C.bassin,
                  d = Math.hypot(a[0] - b[0], a[2] - b[2]) || 1,
                  k = (d - portee + 0.12) / d;
                return { x: b[0] + (a[0] - b[0]) * k, z: b[2] + (a[2] - b[2]) * k, course: d - portee > 1.6 };
              },
              duree: 0.01,
            },
          ]
        : []),
      {
        nom: "geste",
        guide: (p, C, m) => {
          const g = geste(p, C, m);
          return typeof g == "string" ? g : { id: f.id, ...g };
        },
        duree: 0.02,
        jusqua: (C, L) => {
          for (; L.guide?.suivant; ) L.guide = L.guide.suivant;
          return !L.guide || L.guide.fini;
        },
        max,
        faut: true,
      },
    ],
    attendu: attendu.length ? attendu : finiAuSol,
  };
}
var ACRO = [
  cvFiche({
    id: "salto_arriere",
    famille: "acrobaties",
    titre: "Salto arrière",
    mots: ["\\b(salto|flip|saut perilleux)\\b.*\\b(arriere|en arriere)\\b", "\\bbackflip\\b", "\\bback flip\\b"],
    geste: () => ({
      etapes: [
        { nom: "fléchir", d: 0.3, ...FLECHI },
        { nom: "s'élancer", d: 0.13, ...LANCE, tete: { baisse: -22 }, salto: -10 },
        { nom: "se grouper", d: 0.24, vol: true, ...GROUPE, salto: -185, avance: -0.12 },
        { nom: "s'ouvrir", d: 0.26, vol: true, ...OUVRE, salto: -348, avance: -0.16 },
        { nom: "amortir", d: 0.17, ...AMORTI, salto: -360, arret: true },
      ],
      retour: 0.42,
    }),
  }),
  cvFiche({
    id: "salto_avant",
    famille: "acrobaties",
    titre: "Salto avant",
    mots: ["\\b(salto|flip|saut perilleux)\\b.*\\b(avant|en avant)\\b", "\\bfront flip\\b", "\\bfrontflip\\b", "\\b(salto|saut perilleux)\\b"],
    geste: () => ({
      etapes: [
        { nom: "fléchir", d: 0.3, ...FLECHI },
        { nom: "s'élancer", d: 0.13, ...LANCE, buste: { penche: 8 }, salto: 14 },
        { nom: "se grouper", d: 0.25, vol: true, ...GROUPE, salto: 190, avance: 0.45 },
        { nom: "s'ouvrir", d: 0.25, vol: true, ...OUVRE, salto: 342, avance: 0.45 },
        { nom: "amortir", d: 0.18, ...AMORTI, salto: 360, arret: true },
      ],
      retour: 0.42,
    }),
  }),
  cvFiche({
    id: "salto_vrille",
    famille: "acrobaties",
    titre: "Salto arrière vrillé",
    mots: ["\\bsalto\\b.*\\bvrille\\b", "\\bvrille\\b.*\\bsalto\\b", "\\bfull twist\\b"],
    geste: () => ({
      etapes: [
        { nom: "fléchir", d: 0.32, ...FLECHI, jambes: deux({ leve: 76, genou: 102, pointe: -26, ecarte: 6 }) },
        { nom: "s'élancer", d: 0.13, ...LANCE, tete: { baisse: -20 }, salto: -12 },
        {
          nom: "se vriller",
          d: 0.34,
          vol: true,
          jambes: deux({ leve: 6, genou: 8, pointe: 36 }),
          bras: { g: { leve: 52, vers: -34, coude: 118 }, d: { leve: 52, vers: -34, coude: 112 } },
          buste: { penche: -4 },
          tete: { tourne: 38 },
          salto: -188,
          vrille: 210,
          avance: -0.25,
        },
        { nom: "s'ouvrir", d: 0.32, vol: true, ...OUVRE, tete: { baisse: 12 }, salto: -346, vrille: 360, avance: -0.3 },
        { nom: "amortir", d: 0.18, ...AMORTI, salto: -360, arret: true },
      ],
      retour: 0.42,
    }),
  }),
  cvFiche({
    id: "salto_cote",
    famille: "acrobaties",
    titre: "Salto de côté",
    mots: ["\\bsalto\\b.*\\b(cote|gauche|droite|costal)\\b", "\\bside flip\\b"],
    params: { cote: Tt.cote("g") },
    geste: (p) => {
      const s = p.cote === "g" ? -1 : 1;
      return {
        etapes: [
          { nom: "fléchir", d: 0.3, ...FLECHI, buste: { penche: 20, incline: 12 * s } },
          { nom: "s'élancer", d: 0.13, ...LANCE, buste: { incline: -14 * s }, roue: 14 * s },
          { nom: "se grouper", d: 0.25, vol: true, ...GROUPE, jambes: deux({ leve: 104, genou: 122, ecarte: 18, pointe: 20 }), roue: 188 * s, avance: [0, -0.4 * s] },
          { nom: "s'ouvrir", d: 0.25, vol: true, ...OUVRE, buste: { penche: 8 }, roue: 344 * s, avance: [0, -0.4 * s] },
          { nom: "amortir", d: 0.17, ...AMORTI, roue: 360 * s, arret: true },
        ],
        retour: 0.42,
      };
    },
  }),
  cvFiche({
    id: "roue",
    famille: "acrobaties",
    titre: "Roue",
    mots: ["\\bla roue\\b", "\\b(fais|fait) (une|la) roue\\b", "\\bcartwheel\\b", "\\broue\\b"],
    params: { cote: Tt.cote("g") },
    geste: (p) => {
      const c = p.cote,
        s = c === "g" ? -1 : 1,
        haut = { leve: 168, vers: 88, coude: 4, poignet: -20 };
      return {
        aplomb: false,
        etapes: [
          { nom: "lever les bras", d: 0.28, bras: deux(haut), jambes: paire(c, { leve: 34, ecarte: 26, genou: 14, tourne: 30, pointe: 10 }, { leve: 0, genou: 6, ecarte: 4 }), buste: { incline: 10 * s } },
          { nom: "engager", d: 0.24, jambes: paire(c, { leve: 24, ecarte: 34, genou: 44, tourne: 34 }, { ecarte: 40, genou: 4, pointe: 20 }), buste: { incline: -18 * s }, roue: 58 * s },
          { nom: "poser les mains", d: 0.2, jambes: deux({ ecarte: 46, genou: 4, pointe: 34 }), buste: {}, roue: 140 * s },
          { nom: "passer", d: 0.2, roue: 222 * s },
          { nom: "se recevoir", d: 0.2, jambes: paire(c, { ecarte: 40, genou: 6, pointe: 20 }, { leve: 20, ecarte: 34, genou: 34, pointe: -6 }), buste: { incline: 16 * s }, roue: 304 * s },
          { nom: "se redresser", d: 0.24, jambes: paire(c, { ecarte: 14, genou: 12 }, { ecarte: 14, genou: 16 }), bras: deux({ leve: 120, vers: 86, coude: 8 }), buste: {}, roue: 360 * s },
        ],
        retour: 0.4,
      };
    },
  }),
  cvFiche({
    id: "roue_sans_mains",
    famille: "acrobaties",
    titre: "Roue sans les mains",
    mots: ["\\broue\\b.*\\bsans (les )?mains\\b", "\\broue\\b.*\\ben l'air\\b", "\\baerial\\b"],
    params: { cote: Tt.cote("g") },
    geste: (p) => {
      const c = p.cote,
        s = c === "g" ? -1 : 1;
      return {
        aplomb: false,
        etapes: [
          { nom: "prendre l'élan", d: 0.28, bras: deux({ leve: 140, vers: 60, coude: 12 }), jambes: paire(c, { leve: 40, ecarte: 20, genou: 40, tourne: 20 }, { leve: -6, genou: 10 }), buste: { incline: 8 * s } },
          { nom: "engager", d: 0.2, bras: deux({ leve: 60, vers: 40, coude: 40 }), jambes: paire(c, { leve: 30, ecarte: 28, genou: 42, tourne: 24 }, { leve: -10, ecarte: 40, genou: 6, pointe: 26 }), buste: { incline: -22 * s, penche: 14 }, roue: 52 * s },
          { nom: "s'envoler", d: 0.24, vol: true, bras: deux({ leve: 46, vers: 20, coude: 70 }), jambes: deux({ ecarte: 48, genou: 5, pointe: 36 }), buste: {}, roue: 178 * s, avance: [0, -0.45 * s] },
          { nom: "passer", d: 0.24, vol: true, bras: deux({ leve: 60, vers: 60, coude: 30 }), jambes: paire(c, { ecarte: 40, genou: 6, pointe: 30 }, { leve: 14, ecarte: 36, genou: 12, pointe: 4 }), buste: { incline: 12 * s }, roue: 304 * s, avance: [0, -0.45 * s] },
          { nom: "se redresser", d: 0.26, jambes: paire(c, { ecarte: 14, genou: 16 }, { ecarte: 14, leve: 12, genou: 26 }), bras: deux({ leve: 80, vers: 80, coude: 14 }), buste: {}, roue: 360 * s },
        ],
        retour: 0.4,
      };
    },
  }),
  cvFiche({
    id: "flip_flap",
    famille: "acrobaties",
    titre: "Flip arrière sur les mains",
    mots: ["\\bflip[- ]?flap\\b", "\\bflic[- ]?flac\\b", "\\bflip\\b.*\\bmains\\b"],
    geste: () => ({
      aplomb: false,
      etapes: [
        { nom: "s'asseoir en arrière", d: 0.28, jambes: deux({ leve: 72, genou: 84, pointe: -12 }), bras: deux({ leve: 40, vers: 165, coude: 10 }), buste: { penche: 14 }, salto: -8 },
        { nom: "s'élancer", d: 0.14, jambes: deux({ leve: -10, genou: 10, pointe: 36 }), bras: deux({ leve: 172, vers: 10, coude: 6 }), buste: { penche: -26 }, tete: { baisse: -34 }, salto: -44 },
        { nom: "partir en arrière", d: 0.2, vol: true, jambes: deux({ leve: -14, genou: 20, pointe: 36 }), bras: deux({ leve: 176, vers: 10, coude: 5, poignet: -40 }), buste: { penche: -30 }, salto: -146, avance: -0.75 },
        { nom: "sur les mains", d: 0.16, jambes: deux({ leve: 4, genou: 6, pointe: 36 }), buste: { penche: -6 }, salto: -206 },
        { nom: "fouetter", d: 0.18, vol: true, jambes: deux({ leve: 62, genou: 12, pointe: 12 }), bras: deux({ leve: 130, vers: 14, coude: 12 }), buste: { penche: 24 }, tete: { baisse: 6 }, salto: -350, avance: -0.5 },
        { nom: "se recevoir", d: 0.2, ...AMORTI, salto: -360, arret: true },
      ],
      retour: 0.4,
    }),
  }),
  cvFiche({
    id: "saut_de_mains",
    famille: "acrobaties",
    titre: "Saut de mains",
    mots: ["\\bsaut de mains?\\b", "\\bhandspring\\b"],
    geste: () => ({
      aplomb: false,
      etapes: [
        { nom: "lever les bras", d: 0.24, bras: deux({ leve: 160, vers: 12, coude: 6 }), jambes: { g: { leve: 46, genou: 30 }, d: { leve: -8, genou: 6 } }, buste: { penche: -8 } },
        { nom: "plonger", d: 0.24, jambes: { g: { leve: 40, genou: 40, pointe: -14 }, d: { leve: -30, genou: 4, pointe: 34 } }, buste: { penche: 26 }, salto: 78 },
        { nom: "sur les mains", d: 0.17, jambes: { g: { leve: 0, genou: 10, pointe: 36 }, d: { leve: -20, genou: 4, pointe: 36 } }, bras: deux({ leve: 174, vers: 10, coude: 4, poignet: -36 }), buste: { penche: -6 }, tete: { baisse: -28 }, salto: 176 },
        { nom: "repousser", d: 0.24, vol: true, jambes: deux({ leve: -12, genou: 24, pointe: 24 }), buste: { penche: -28 }, salto: 322, avance: 0.75 },
        { nom: "se recevoir", d: 0.2, ...AMORTI, salto: 360, arret: true },
      ],
      retour: 0.42,
    }),
  }),
  cvFiche({
    id: "poirier",
    famille: "acrobaties",
    titre: "Équilibre sur les mains",
    mots: ["\\bpoirier\\b", "\\b(equilibre|marche|tiens?|tient)\\b.*\\bsur les mains\\b", "\\bhandstand\\b"],
    params: { tenir: Tt.nombre(0.3, 10, 1.6, "s", 0.1) },
    max: 18,
    geste: (p) => ({
      aplomb: false,
      etapes: [
        { nom: "lever les bras", d: 0.3, bras: deux({ leve: 164, vers: 12, coude: 6 }), jambes: { g: { leve: 40, genou: 24 }, d: { leve: -6, genou: 6 } } },
        { nom: "basculer", d: 0.34, jambes: { g: { leve: 34, genou: 34, pointe: -10 }, d: { leve: -34, genou: 4, pointe: 34 } }, buste: { penche: 22 }, salto: 92 },
        { nom: "monter", d: 0.32, jambes: { g: { leve: 14, genou: 18, pointe: 36 }, d: { leve: -12, genou: 4, pointe: 36 } }, bras: deux({ leve: 176, vers: 8, coude: 3, poignet: -40 }), buste: { penche: 0 }, tete: { baisse: -26 }, salto: 172 },
        { nom: "tenir", d: 0.26, jambes: deux({ leve: 0, genou: 2, pointe: 38 }), salto: 180, arret: true },
        { nom: "rester", d: p.tenir ?? 1.6, jambes: deux({ leve: 2, genou: 3, pointe: 38 }), salto: 180.5, arret: true },
        { nom: "redescendre", d: 0.36, jambes: { g: { leve: 38, genou: 10, pointe: 20 }, d: { leve: -8, genou: 6, pointe: 34 } }, buste: { penche: 22 }, salto: 96 },
        { nom: "se redresser", d: 0.36, jambes: { g: { leve: 30, genou: 30, pointe: -8 }, d: { leve: -10, genou: 12 } }, bras: deux({ leve: 100, vers: 20, coude: 14 }), buste: { penche: 8 }, tete: {}, salto: 6 },
      ],
      retour: 0.42,
    }),
  }),
  cvFiche({
    id: "roulade_avant",
    famille: "acrobaties",
    titre: "Roulade avant",
    mots: ["\\b(roulade|galipette|culbute)\\b(?!.*arriere)", "\\broule\\b.*\\b(avant|sol)\\b"],
    geste: () => ({
      aplomb: false,
      etapes: [
        { nom: "descendre", d: 0.28, jambes: deux({ leve: 104, genou: 122, pointe: -24, ecarte: 8 }), bras: deux({ leve: 96, vers: 10, coude: 22 }), buste: { penche: 38 }, tete: { baisse: 30 }, salto: 24 },
        { nom: "poser les mains", d: 0.2, jambes: deux({ leve: 88, genou: 66, pointe: 24 }), bras: deux({ leve: 128, vers: 10, coude: 46, poignet: -30 }), buste: { penche: 56 }, tete: { baisse: 44 }, salto: 100 },
        { nom: "rouler", d: 0.24, jambes: deux({ leve: 118, genou: 84, pointe: 20 }), bras: deux({ leve: 74, vers: 8, coude: 60 }), buste: { penche: 60 }, tete: { baisse: 44 }, salto: 216 },
        { nom: "remonter", d: 0.22, jambes: deux({ leve: 122, genou: 136, pointe: -18 }), bras: deux({ leve: 72, vers: 8, coude: 30 }), buste: { penche: 52 }, tete: { baisse: 16 }, salto: 326 },
        { nom: "se relever", d: 0.28, jambes: deux({ leve: 66, genou: 82, pointe: -20 }), bras: deux({ leve: 40, vers: 12, coude: 40 }), buste: { penche: 26 }, tete: {}, salto: 360 },
      ],
      retour: 0.4,
    }),
  }),
  cvFiche({
    id: "roulade_arriere",
    famille: "acrobaties",
    titre: "Roulade arrière",
    mots: ["\\b(roulade|galipette|culbute)\\b.*\\barriere\\b"],
    geste: () => ({
      aplomb: false,
      etapes: [
        { nom: "s'asseoir", d: 0.32, jambes: deux({ leve: 112, genou: 134, pointe: -22, ecarte: 8 }), bras: deux({ leve: 70, vers: 8, coude: 40 }), buste: { penche: 46 }, tete: { baisse: 34 }, salto: -26 },
        { nom: "rouler", d: 0.22, jambes: deux({ leve: 122, genou: 100, pointe: 20 }), bras: deux({ leve: 130, vers: 12, coude: 120 }), buste: { penche: 60 }, tete: { baisse: 44 }, salto: -132 },
        { nom: "repousser", d: 0.24, jambes: deux({ leve: 116, genou: 74, pointe: 10 }), bras: deux({ leve: 146, vers: 10, coude: 40, poignet: -34 }), buste: { penche: 54 }, tete: { baisse: 40 }, salto: -246 },
        { nom: "poser les pieds", d: 0.22, jambes: deux({ leve: 104, genou: 122, pointe: -24 }), bras: deux({ leve: 86, vers: 10, coude: 24 }), buste: { penche: 38 }, tete: { baisse: 6 }, salto: -338 },
        { nom: "se relever", d: 0.28, jambes: deux({ leve: 60, genou: 76, pointe: -18 }), bras: deux({ leve: 40, vers: 14, coude: 40 }), buste: { penche: 24 }, tete: {}, salto: -360 },
      ],
      retour: 0.4,
    }),
  }),
  cvFiche({
    id: "pirouette",
    famille: "acrobaties",
    titre: "Pirouette",
    mots: ["\\bpirouettes?\\b", "\\btourne sur (toi|lui|moi|soi)[- ]meme\\b.*\\bun pied\\b", "\\btoupie\\b"],
    params: { cote: Tt.cote("g"), tours: Tt.fois(2, 4) },
    geste: (p) => {
      const c = p.cote,
        s = c === "g" ? 1 : -1,
        serre = { bras: deux({ leve: 74, vers: -8, coude: 96, tourne: 34 }), jambes: paire(c, { leve: 0, genou: 2, pointe: 30 }, { leve: 58, ecarte: 22, genou: 112, tourne: 34, pointe: 34 }), buste: { penche: 0 } };
      return {
        regard: false,
        etapes: [
          { nom: "prendre l'élan", d: 0.34, bras: paire(c, { leve: 72, vers: 4, coude: 30 }, { leve: 76, vers: 88, coude: 10 }), jambes: paire(c, { leve: 30, genou: 46, pointe: -14 }, { leve: -4, genou: 34, ecarte: 12, pointe: -16, tourne: 24 }), buste: { tourne: -26 * s, penche: 6 }, tourne: -16 * s },
          { nom: "monter", d: 0.18, ...serre, buste: { tourne: 10 * s }, tourne: 80 * s },
          { nom: "tourner", d: 0.3 * p.tours, ...serre, tourne: (360 * p.tours - 40) * s },
          { nom: "s'arrêter", d: 0.26, bras: deux({ leve: 78, vers: 76, coude: 12 }), jambes: paire(c, { leve: 12, genou: 20, pointe: -8 }, { leve: -12, genou: 14, ecarte: 8, pointe: 10 }), buste: {}, tourne: 360 * p.tours * s },
        ],
        retour: 0.42,
      };
    },
  }),
  cvFiche({
    id: "saut_vrille",
    famille: "acrobaties",
    titre: "Saut vrillé",
    mots: ["\\b(saut|saute|bond|bondis|bondit)\\b.*\\b(vrille|vrillant|tournant|en tournant|360)\\b"],
    params: { cote: Tt.cote("g"), tours: Tt.fois(1, 3) },
    geste: (p) => {
      const s = p.cote === "g" ? 1 : -1,
        d = 0.24 + 0.1 * p.tours;
      return {
        regard: false,
        etapes: [
          { nom: "fléchir", d: 0.3, ...FLECHI, buste: { penche: 22, tourne: -26 * s }, tourne: -8 * s },
          { nom: "s'élancer", d: 0.13, ...LANCE, buste: { tourne: 18 * s }, tourne: 24 * s },
          { nom: "tourner", d, vol: true, jambes: deux({ leve: 4, genou: 8, pointe: 36 }), bras: deux({ leve: 48, vers: -28, coude: 122 }), buste: {}, tourne: (360 * p.tours - 130) * s },
          { nom: "s'ouvrir", d: d * 0.8, vol: true, jambes: deux({ leve: 22, genou: 24, ecarte: 8 }), bras: deux({ leve: 76, vers: 74, coude: 14 }), tourne: (360 * p.tours - 10) * s },
          { nom: "amortir", d: 0.18, ...AMORTI, tourne: 360 * p.tours * s, arret: true },
        ],
        retour: 0.42,
      };
    },
  }),
  cvFiche({
    id: "grand_ecart_saute",
    famille: "acrobaties",
    titre: "Bond en grand écart",
    mots: ["\\bgrand jete\\b", "\\b(saut|bond|saute|bondis|bondit)\\b.*\\bgrand ecart\\b"],
    params: { distance: Tt.nombre(1, 4.5, 2.6, "m") },
    geste: (p) => ({
      etapes: [
        { nom: "prendre appui", d: 0.3, jambes: { g: { leve: 34, genou: 52, pointe: -18 }, d: { leve: -6, genou: 34, pointe: -8 } }, bras: { g: { leve: 40, vers: 160, coude: 14 }, d: { leve: 50, vers: 10, coude: 20 } }, buste: { penche: 16 } },
        { nom: "s'élancer", d: 0.15, jambes: { g: { leve: -16, genou: 6, pointe: 36 }, d: { leve: 62, genou: 58, pointe: 30 } }, bras: { g: { leve: 86, vers: 30, coude: 10 }, d: { leve: 84, vers: 90, coude: 10 } }, buste: { penche: 2 } },
        { nom: "s'ouvrir", d: 0.3, vol: true, jambes: { g: { leve: -58, genou: 6, pointe: 38 }, d: { leve: 82, genou: 4, pointe: 34 } }, bras: { g: { leve: 96, vers: 6, coude: 6 }, d: { leve: 88, vers: 96, coude: 6 } }, buste: { penche: -8 }, avance: p.distance * 0.52 },
        { nom: "retomber", d: 0.26, vol: true, jambes: { g: { leve: -22, genou: 26, pointe: 26 }, d: { leve: 40, genou: 14, pointe: 4 } }, buste: { penche: 4 }, avance: p.distance * 0.48 },
        { nom: "amortir", d: 0.22, jambes: { g: { leve: -4, genou: 58, pointe: 0 }, d: { leve: 52, genou: 62, pointe: -20 } }, bras: deux({ leve: 56, vers: 70, coude: 20 }), buste: { penche: 16 } },
      ],
      retour: 0.44,
    }),
  }),
  cvFiche({
    id: "bond_felin",
    famille: "acrobaties",
    titre: "Bond félin",
    mots: ["\\bbond (felin|de chat|de tigre)\\b", "\\bcomme un (chat|tigre|felin)\\b", "\\bgrand bond\\b"],
    params: { distance: Tt.nombre(1, 7, 3.5, "m") },
    geste: (p) => {
      const h = 0.26 + p.distance * 0.03;
      return {
        etapes: [
          { nom: "se ramasser", d: 0.34, jambes: deux({ leve: 88, genou: 116, pointe: -28, ecarte: 12 }), bras: deux({ leve: 48, vers: 160, coude: 24 }), buste: { penche: 38 }, tete: { baisse: -34 } },
          { nom: "se détendre", d: 0.14, jambes: deux({ leve: -12, genou: 4, pointe: 38 }), bras: deux({ leve: 140, vers: 8, coude: 12 }), buste: { penche: 10 }, salto: 24 },
          { nom: "planer", d: h, vol: true, jambes: deux({ leve: 10, genou: 44, pointe: 34 }), bras: deux({ leve: 130, vers: 14, coude: 18 }), buste: { penche: -6 }, salto: 30, avance: p.distance * 0.5 },
          { nom: "ramener", d: h, vol: true, jambes: deux({ leve: 84, genou: 68, pointe: -4 }), bras: deux({ leve: 82, vers: 20, coude: 26 }), buste: { penche: 28 }, salto: 8, avance: p.distance * 0.5 },
          { nom: "amortir", d: 0.2, jambes: deux({ leve: 96, genou: 122, pointe: -28, ecarte: 12 }), bras: { g: { leve: 60, vers: 30, coude: 30 }, d: { leve: 72, vers: 10, coude: 8 } }, buste: { penche: 38 }, tete: { baisse: -30 }, salto: 0, arret: true },
        ],
        retour: 0.5,
      };
    },
  }),
  cvFiche({
    id: "saut_groupe",
    famille: "acrobaties",
    titre: "Saut groupé",
    mots: ["\\bsaut groupe\\b", "\\bsaute\\b.*\\bgenoux\\b"],
    geste: () => ({
      etapes: [
        { nom: "fléchir", d: 0.28, ...FLECHI },
        { nom: "s'élancer", d: 0.13, ...LANCE },
        { nom: "monter les genoux", d: 0.27, vol: true, ...GROUPE, buste: { penche: 22 }, tete: { baisse: 6 } },
        { nom: "redescendre", d: 0.25, vol: true, ...OUVRE },
        { nom: "amortir", d: 0.17, ...AMORTI, arret: true },
      ],
      retour: 0.4,
    }),
  }),
  cvFiche({
    id: "releve_acrobatique",
    famille: "acrobaties",
    titre: "Se relever d'un bond",
    mots: ["\\b(releve|relever|debout)\\b.*\\b(d'un bond|d'un coup de rein|acrobat)", "\\bkip[- ]?up\\b", "\\bcoup de reins?\\b"],
    de: ["dos"],
    vers: "debout",
    geste: () => ({
      aplomb: false,
      dos: true,
      etapes: [
        { nom: "ramener les jambes", d: 0.36, jambes: deux({ leve: 118, genou: 40, pointe: 20, ecarte: 6 }), bras: deux({ leve: 150, vers: 14, coude: 118, poignet: -30 }), buste: { penche: 50 }, tete: { baisse: 38 }, salto: -128 },
        { nom: "fouetter", d: 0.17, jambes: deux({ leve: 20, genou: 10, pointe: 30 }), bras: deux({ leve: 160, vers: 12, coude: 50, poignet: -30 }), buste: { penche: 4 }, salto: -96 },
        { nom: "s'envoler", d: 0.26, vol: true, jambes: deux({ leve: 6, genou: 66, pointe: 4 }), bras: deux({ leve: 120, vers: 20, coude: 16 }), buste: { penche: -22 }, tete: { baisse: 10 }, salto: -14, avance: 0.42 },
        { nom: "amortir", d: 0.2, ...AMORTI, salto: 0, arret: true },
      ],
      retour: 0.42,
    }),
  }),
];
var COUPS_FLUIDES = (() => {
  const zone = { tete: "tete", torse: "torse", ventre: "ventre", jambe: "cuisse_g" },
    os = (z) => zone[z] ?? "torse",
    Z = (d = "tete") => Tt.choix(["tete", "torse", "ventre"], d),
    coup = (o) => cvFiche({ famille: "coups", portee: 1.5, ...o }),
    libre = [["le geste est allé au bout", (e, t, n, p, C) => C.m.dernierGeste === "fini" || C.m.dernierGeste === "enchaine"]];
  return [
    coup({
      id: "un_deux",
      titre: "Un-deux",
      mots: ["\\b(un[- ]deux|1[- ]2|gauche[- ]droite)\\b", "\\bdirects? enchaines?\\b"],
      params: { zone: Z() },
      attendu: libre,
      geste: (p) => ({
        face: true,
        etapes: [
          { nom: "se mettre en garde", d: 0.2, ...GARDE_G, ...GARDE_J, buste: { penche: 8, tourne: -14 }, jusqua: 0.78, avance: 0 },
          { nom: "gauche", d: 0.12, bras: { g: { leve: 92, vers: -4, coude: 6, tourne: 40 }, d: { leve: 44, vers: 0, coude: 128 } }, jambes: { g: { leve: 32, genou: 30, pointe: -4 }, d: { leve: -16, genou: 14, pointe: 6, tourne: 28 } }, buste: { penche: 10, tourne: -30 }, vise: { membre: "main_g", os: os(p.zone) } },
          { nom: "ramener", d: 0.11, bras: { g: { leve: 60, vers: 6, coude: 104 }, d: { leve: 58, vers: 8, coude: 112 } }, buste: { penche: 10, tourne: -6 } },
          { nom: "droite", d: 0.13, bras: { d: { leve: 94, vers: -4, coude: 4, tourne: 40 }, g: { leve: 52, vers: 2, coude: 124 } }, jambes: { g: { leve: 38, genou: 42, pointe: -8 }, d: { leve: -26, genou: 16, pointe: 26, tourne: 8 } }, buste: { penche: 14, tourne: 40 }, tourne: 8, vise: { membre: "main_d", os: os(p.zone) } },
          { nom: "ramener la garde", d: 0.2, ...GARDE_G, ...GARDE_J, buste: { penche: 6, tourne: -10 }, tourne: 0 },
        ],
        retour: 0.36,
      }),
    }),
    coup({
      id: "crochet_fluide",
      titre: "Crochet lancé",
      mots: ["\\bcrochet (lance|fluide|puissant)\\b", "\\bgrand crochet\\b"],
      params: { cote: Tt.cote("d"), zone: Z() },
      attendu: libre,
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? 1 : -1;
        return {
          face: true,
          etapes: [
            { nom: "armer", d: 0.22, bras: paire(c, { leve: 58, vers: 74, coude: 92 }, { leve: 60, vers: 4, coude: 108 }), jambes: paire(c, { leve: -4, genou: 38, pointe: -18, tourne: 26 }, { leve: 24, genou: 34, pointe: -6 }), buste: { penche: 6, tourne: -34 * s, incline: -8 * s }, tourne: -14 * s, jusqua: 0.66 },
            { nom: "frapper", d: 0.14, bras: paire(c, { leve: 92, vers: 6, coude: 66, tourne: 60 }, { leve: 48, vers: 2, coude: 122 }), jambes: paire(c, { leve: -22, genou: 18, pointe: 28, tourne: 0 }, { leve: 32, genou: 38, pointe: -8 }), buste: { penche: 8, tourne: 42 * s }, tourne: 22 * s, vise: { membre: "main_" + c, os: os(p.zone) } },
            { nom: "accompagner", d: 0.15, bras: paire(c, { leve: 80, vers: -34, coude: 84 }, { leve: 48, vers: 2, coude: 122 }), buste: { tourne: 50 * s, penche: 10 }, tourne: 34 * s },
          ],
          retour: 0.42,
        };
      },
    }),
    coup({
      id: "uppercut_saute",
      titre: "Uppercut sauté",
      mots: ["\\buppercut\\b.*\\b(saute|en sautant|bond)", "\\b(saute|saut)\\b.*\\buppercut\\b", "\\bshoryuken\\b"],
      params: { cote: Tt.cote("d") },
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? 1 : -1;
        return {
          face: true,
          etapes: [
            { nom: "s'enfoncer", d: 0.26, bras: paire(c, { leve: 18, vers: 130, coude: 74 }, { leve: 58, vers: 4, coude: 112 }), jambes: paire(c, { leve: 58, genou: 92, pointe: -24, tourne: 16 }, { leve: 66, genou: 84, pointe: -18 }), buste: { penche: 30, tourne: -32 * s, incline: 0 }, tourne: -18 * s, jusqua: 0.52 },
            { nom: "monter", d: 0.14, bras: paire(c, { leve: 118, vers: 6, coude: 66 }, { leve: 30, vers: 60, coude: 90 }), jambes: paire(c, { leve: 50, genou: 74, pointe: 24 }, { leve: -8, genou: 4, pointe: 38 }), buste: { penche: -8, tourne: 26 * s }, tourne: 20 * s, vise: { membre: "main_" + c, os: "tete", plus: [0, -0.1, 0], doux: 0.9 } },
            { nom: "s'envoler", d: 0.24, vol: true, bras: paire(c, { leve: 168, vers: 8, coude: 12 }, { leve: 24, vers: 80, coude: 74 }), jambes: paire(c, { leve: 78, genou: 104, pointe: 34 }, { leve: -10, genou: 14, pointe: 36 }), buste: { penche: -12, tourne: 34 * s }, tourne: 150 * s, avance: 0.1 },
            { nom: "retomber", d: 0.26, vol: true, bras: deux({ leve: 60, vers: 60, coude: 40 }), jambes: deux({ leve: 26, genou: 28, ecarte: 7 }), buste: { penche: 10 }, tourne: 330 * s },
            { nom: "amortir", d: 0.18, ...AMORTI, tourne: 360 * s, arret: true },
          ],
          retour: 0.4,
        };
      },
    }),
    coup({
      id: "pied_retourne",
      titre: "Coup de pied retourné",
      mots: ["\\b(coup de )?pied retourne\\b", "\\bspinning (back )?kick\\b", "\\bmawashi retourne\\b"],
      params: { cote: Tt.cote("d"), zone: Z("torse") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? -1 : 1;
        return {
          face: true,
          etapes: [
            { nom: "pivoter", d: 0.24, bras: deux({ leve: 50, vers: 14, coude: 112 }), jambes: paire(c, { leve: 6, genou: 34, pointe: -6 }, { leve: 20, genou: 34, pointe: -14 }), buste: { penche: 10, tourne: 30 * s }, tourne: 96 * s, jusqua: 0.92 },
            { nom: "armer", d: 0.13, jambes: paire(c, { leve: 84, genou: 116, pointe: -6 }, { leve: 14, genou: 24, pointe: -10 }), buste: { penche: 30, tourne: 22 * s }, tourne: 172 * s },
            { nom: "frapper", d: 0.13, bras: deux({ leve: 40, vers: 30, coude: 96 }), jambes: paire(c, { leve: -46, genou: 6, pointe: -24 }, { leve: 66, genou: 14, pointe: -6 }), buste: { penche: 10 }, salto: 58, tourne: 184 * s, jusqua: 0.94, max: 0.6, vise: { membre: "pied_" + c, os: os(p.zone), dedans: 0.05 } },
            { nom: "ramener", d: 0.17, jambes: paire(c, { leve: 40, genou: 88, pointe: 0 }, { leve: 14, genou: 24 }), buste: { penche: 20 }, salto: 6, tourne: 270 * s },
            { nom: "reposer", d: 0.22, bras: GARDE_G.bras, jambes: paire(c, { leve: 14, genou: 24, pointe: -4 }, { leve: 0, genou: 20, pointe: -8 }), buste: { penche: 6 }, salto: 0, tourne: 360 * s },
          ],
          retour: 0.4,
        };
      },
    }),
    coup({
      id: "pied_saute",
      titre: "Coup de pied sauté",
      mots: ["\\b(coup de )?pied saute\\b", "\\bflying kick\\b", "\\bpied volant\\b", "\\bcoup de pied\\b.*\\b(saut|sautant|volant|en l'air)\\b"],
      params: { cote: Tt.cote("d"), zone: Z("torse") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote;
        return {
          face: true,
          etapes: [
            { nom: "fléchir", d: 0.24, bras: deux({ leve: 44, vers: 150, coude: 30 }), jambes: paire(c, { leve: 40, genou: 70, pointe: -20 }, { leve: 58, genou: 78, pointe: -22 }), buste: { penche: 24 } },
            { nom: "s'élancer", d: 0.13, bras: deux({ leve: 80, vers: 30, coude: 60 }), jambes: paire(c, { leve: 66, genou: 100, pointe: 10 }, { leve: -12, genou: 6, pointe: 38 }), buste: { penche: 6 } },
            { nom: "voler", d: 0.24, vol: true, bras: paire(c, { leve: 40, vers: 120, coude: 50 }, { leve: 72, vers: 14, coude: 88 }), jambes: paire(c, { leve: 92, genou: 8, pointe: -16 }, { leve: 62, genou: 116, pointe: 24 }), buste: { penche: -4 }, salto: -26, jusqua: 0.72, max: 4.5, vise: { membre: "pied_" + c, os: os(p.zone), dedans: 0.06 } },
            { nom: "retomber", d: 0.24, vol: true, bras: deux({ leve: 60, vers: 60, coude: 40 }), jambes: paire(c, { leve: 34, genou: 34, pointe: -2 }, { leve: 14, genou: 40, pointe: 0 }), buste: { penche: 14 }, salto: 0, avance: 0.05 },
            { nom: "amortir", d: 0.18, ...AMORTI, arret: true },
          ],
          retour: 0.4,
        };
      },
    }),
    coup({
      id: "pied_tornade",
      titre: "Coup de pied tornade",
      mots: ["\\btornade\\b", "\\btornado\\b", "\\b540\\b"],
      params: { cote: Tt.cote("d"), zone: Z("tete") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? 1 : -1;
        return {
          face: true,
          etapes: [
            { nom: "enrouler", d: 0.24, bras: deux({ leve: 46, vers: 60, coude: 60 }), jambes: paire(c, { leve: 10, genou: 44, pointe: -14 }, { leve: 28, genou: 50, pointe: -14 }), buste: { penche: 14, tourne: -30 * s }, tourne: -20 * s, jusqua: 0.96 },
            { nom: "s'élancer", d: 0.16, bras: deux({ leve: 96, vers: 40, coude: 40 }), jambes: paire(c, { leve: -4, genou: 8, pointe: 38 }, { leve: 78, genou: 92, pointe: 20 }), buste: { penche: 0, tourne: 26 * s }, tourne: 110 * s },
            { nom: "tourner", d: 0.16, vol: true, bras: deux({ leve: 60, vers: 30, coude: 80 }), jambes: paire(c, { leve: 62, ecarte: 20, genou: 96, pointe: 30 }, { leve: 40, genou: 60, pointe: 20 }), buste: { penche: 4, tourne: 10 * s }, tourne: 270 * s },
            { nom: "frapper", d: 0.12, vol: true, bras: paire(c, { leve: 40, vers: 110, coude: 30 }, { leve: 60, vers: 20, coude: 96 }), jambes: paire(c, { leve: 78, ecarte: 34, genou: 6, pointe: 30 }, { leve: 14, genou: 58, pointe: 24 }), buste: { penche: -8, incline: -14 * s }, tourne: 352 * s, vise: { membre: "pied_" + c, os: os(p.zone), dedans: 0.06 } },
            { nom: "retomber", d: 0.2, vol: true, bras: deux({ leve: 60, vers: 60, coude: 40 }), jambes: paire(c, { leve: 30, genou: 30, ecarte: 12 }, { leve: 10, genou: 24 }), buste: { penche: 10 }, tourne: 420 * s },
            { nom: "amortir", d: 0.22, ...AMORTI, tourne: 360 * s },
          ],
          retour: 0.42,
        };
      },
    }),
    coup({
      id: "balayette",
      titre: "Balayette tournante",
      mots: ["\\bbalayette\\b", "\\bbalaye\\b.*\\b(tournant|sol|ras)\\b", "\\bsweep\\b"],
      params: { cote: Tt.cote("d") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? 1 : -1;
        return {
          face: true,
          etapes: [
            { nom: "s'accroupir", d: 0.24, bras: deux({ leve: 60, vers: 30, coude: 50 }), jambes: paire(c, { leve: 92, genou: 118, pointe: -20, ecarte: 14 }, { leve: 104, genou: 138, pointe: -30 }), buste: { penche: 34, tourne: -28 * s }, tourne: -40 * s, jusqua: 0.62 },
            { nom: "déployer", d: 0.13, bras: paire(c, { leve: 70, vers: 80, coude: 20 }, { leve: 64, vers: 70, coude: 14 }), jambes: paire(c, { leve: 78, ecarte: 36, genou: 6, pointe: 4 }, { leve: 106, genou: 142, pointe: -30 }), buste: { penche: 40, tourne: 0 }, tourne: 6 * s },
            { nom: "balayer", d: 0.24, tourne: 210 * s },
            { nom: "ramener", d: 0.18, jambes: paire(c, { leve: 88, ecarte: 14, genou: 104, pointe: -20 }, { leve: 96, genou: 126, pointe: -28 }), buste: { penche: 30 }, tourne: 340 * s },
            { nom: "se relever", d: 0.24, jambes: deux({ leve: 30, genou: 40, pointe: -12 }), bras: GARDE_G.bras, buste: { penche: 12 }, tourne: 360 * s },
          ],
          retour: 0.36,
        };
      },
    }),
    coup({
      id: "genou_saute",
      titre: "Genou sauté",
      mots: ["\\b(coup de )?genou saute\\b", "\\bgenou\\b.*\\b(saut|bond|volant)", "\\bcoup de genou\\b"],
      params: { cote: Tt.cote("d"), zone: Z("ventre") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote;
        return {
          face: true,
          etapes: [
            { nom: "fléchir", d: 0.22, bras: deux({ leve: 96, vers: 12, coude: 30 }), jambes: paire(c, { leve: 0, genou: 40, pointe: -10 }, { leve: 40, genou: 56, pointe: -16 }), buste: { penche: 16 } },
            { nom: "monter", d: 0.15, vol: true, bras: deux({ leve: 60, vers: 14, coude: 84 }), jambes: paire(c, { leve: 100, genou: 128, pointe: 30 }, { leve: -14, genou: 8, pointe: 38 }), buste: { penche: -4 }, jusqua: 0.3, max: 1.9, vise: { membre: "genou_" + c, os: os(p.zone), doux: 0.7 } },
            { nom: "retomber", d: 0.2, vol: true, bras: deux({ leve: 60, vers: 30, coude: 70 }), jambes: paire(c, { leve: 30, genou: 40, pointe: 0 }, { leve: 0, genou: 24, pointe: 0 }), buste: { penche: 10 }, avance: -0.12 },
            { nom: "amortir", d: 0.18, ...AMORTI, arret: true },
          ],
          retour: 0.38,
        };
      },
    }),
    coup({
      id: "coude_retourne",
      titre: "Coude retourné",
      mots: ["\\bcoude retourne\\b", "\\bcoup de coude\\b", "\\bcoude\\b"],
      params: { cote: Tt.cote("d") },
      attendu: libre,
      geste: (p) => {
        const c = p.cote,
          s = c === "d" ? -1 : 1;
        return {
          face: true,
          etapes: [
            { nom: "avancer en pivotant", d: 0.26, bras: deux({ leve: 60, vers: 10, coude: 120 }), jambes: paire(c, { leve: 24, genou: 36, pointe: -8 }, { leve: 2, genou: 34, pointe: -10 }), buste: { penche: 10, tourne: 26 * s }, tourne: 130 * s, jusqua: 0.4 },
            { nom: "frapper", d: 0.14, bras: paire(c, { leve: 88, vers: 96, coude: 142 }, { leve: 58, vers: 0, coude: 124 }), jambes: paire(c, { leve: 24, genou: 28 }, { leve: -10, genou: 22, pointe: 10 }), buste: { penche: 4, tourne: 34 * s }, tourne: 262 * s, avance: 0.1 },
            { nom: "revenir", d: 0.26, ...GARDE_G, buste: { penche: 6 }, tourne: 360 * s },
          ],
          retour: 0.36,
        };
      },
    }),
    coup({
      id: "rafale",
      titre: "Rafale de poings",
      mots: ["\\brafales?\\b", "\\bpluie de coups\\b", "\\bmitraille", "\\benchainement\\b"],
      params: { nombre: Tt.fois(6, 12), zone: Z("torse") },
      attendu: libre,
      geste: (p) => {
        const e = [{ nom: "se mettre en garde", d: 0.18, ...GARDE_G, ...GARDE_J, buste: { penche: 10 }, jusqua: 0.72 }];
        for (let k = 0; k < p.nombre; k++) {
          const c = k % 2 ? "d" : "g",
            s = c === "d" ? 1 : -1;
          e.push({
            nom: "coup " + (k + 1),
            d: k === p.nombre - 1 ? 0.16 : 0.1,
            bras: paire(c, { leve: 88 + (k % 3) * 6, vers: -2, coude: 6, tourne: 40 }, { leve: 54, vers: 6, coude: 124 }),
            jambes: paire(c, { leve: c === "g" ? 28 : -16, genou: 26, pointe: c === "g" ? -6 : 12 }, { leve: c === "g" ? -12 : 34, genou: 30, pointe: -6 }),
            buste: { penche: 12, tourne: 30 * s, incline: (k % 3) * 4 - 4 },
            vise: { membre: "main_" + c, os: k % 3 === 2 ? "tete" : os(p.zone), plus: [0, ((k * 7) % 3) * 0.05 - 0.05, 0] },
          });
        }
        return { face: true, etapes: e, retour: 0.4 };
      },
    }),
  ];
})();
