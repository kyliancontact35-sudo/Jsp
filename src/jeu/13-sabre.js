// ─────────────────────────────────────────────────────────────────────────────
// Le sabre de HanBushi. La lame suit la main ; ce qu'elle traverse dans un coup est tranché.
// Positions des mains et direction de la lame : dans le repère du bassin (x gauche, y haut, z devant), en mètres.
// ─────────────────────────────────────────────────────────────────────────────
var SABRE = {
  axe: cvUnite([0, -0.42, 0.91]),
  fil: cvUnite([0, -0.91, -0.42]),
  poignee: 0.05,
  lame: 0.74,
  pommeau: 0.2,
  masse: 1.1,
  // fourreau : à la hanche gauche, lame vers l'arrière
  fourreau: { p: [0.19, 0.06, 0.12], axe: cvUnite([0.12, -0.42, -0.9]) },
  porteurs: ["HanBushi"],
};
SABRE.gauche = cvPlus([0, -0.02, 0], cvFois(SABRE.axe, -0.11));
var cvLame = (main) => [cvPlus(main.p, U.tourner(main.r, cvPlus([0, -0.02, 0], cvFois(SABRE.axe, SABRE.poignee)))), cvPlus(main.p, U.tourner(main.r, cvPlus([0, -0.02, 0], cvFois(SABRE.axe, SABRE.poignee + SABRE.lame))))],
  aUnSabre = (nom) => SABRE.porteurs.includes(nom);
// tourner le poignet pour que la lame pointe dans une direction donnée
function cvOrienterLame(os, loc, racine, dir) {
  const s = cvCorps(os, loc, racine),
    h = s[Be.main_d],
    q = cvVers(U.tourner(h.r, SABRE.axe), cvUnite(dir));
  return Ii(os[Be.main_d], U.mul(U.inv(s[os[Be.main_d].iParent].r), U.mul(q, h.r)));
}
// Ce qui arrive à une étape précise d'un geste
var CV_ACTES = {
  empoigne: (m) => {
    m.sabre && m.sabre.etat !== "main" && ((m.sabre.etat = "main"), m.K.monde.evenements.publier("sabre.degaine", { source: { genre: "perso", nom: m.nom } }));
  },
  rengaine: (m) => {
    m.sabre && ((m.sabre.etat = "fourreau"), (m.sabre.deux = false), m.K.monde.evenements.publier("sabre.rengaine", { source: { genre: "perso", nom: m.nom } }));
  },
  deux: (m) => {
    m.sabre && (m.sabre.deux = true);
  },
  concentre: (m) => {
    m.concentrer?.(true);
  },
  relache: (m) => {
    m.concentrer?.(false);
  },
};
// La lame balaie l'espace entre deux instants : que touche-t-elle ?
function equiperTranche(monde, persos, blesser) {
  const axeDe = (f) => {
    if (f.type === "sphere") return [[0, 0, 0], f.r];
    if (f.type === "capsule") return [[0, f.h, 0], f.r];
    const k = f.t.indexOf(Math.max(...f.t)),
      r = (f.t.reduce((a, b) => a + b, 0) - f.t[k]) / 2;
    return [[0, 1, 2].map((j) => (j === k ? Math.max(0, f.t[k] - r) : 0)), r];
  };
  monde.trancher = (m, avant, apres, { force = 1, cle, faits }) => {
    const qui = persos.find((p) => p.m === m);
    for (const p of persos) {
      if (p.m === m || faits.has(cle + p.nom)) continue;
      const s = p.m.lire();
      let mieux = null;
      for (let k = 1; k <= 4 && !mieux; k++)
        for (let j = 0; j <= 7; j++) {
          const u = j / 7,
            a = cvPlus(avant[0], cvFois(cvMoins(avant[1], avant[0]), u)),
            b = cvPlus(apres[0], cvFois(cvMoins(apres[1], apres[0]), u)),
            x = cvPlus(a, cvFois(cvMoins(b, a), k / 4));
          s.forEach((e, i) => {
            const [ax, r] = axeDe(p.m.os[i].forme),
              w = U.tourner(e.r, ax),
              d0 = cvMoins(x, e.p),
              L = cvScal(w, w),
              t = L > 1e-9 ? cvBorne(cvScal(d0, w) / L, -1, 1) : 0,
              d = cvNorme(cvMoins(d0, cvFois(w, t))) - r;
            d < 0.025 && (!mieux || d < mieux.d) && (mieux = { d, i, x, v: cvFois(cvMoins(b, a), 60) });
          });
        }
      if (!mieux) continue;
      const v = cvNorme(mieux.v);
      if (v < 2.5) continue;
      faits.add(cle + p.nom);
      const dir = cvUnite(mieux.v);
      monde.evenements.publier("lame.touche", { source: { genre: "perso", nom: m.nom }, cible: { genre: "perso", nom: p.nom, partie: mieux.i }, donnees: { point: mieux.x, dir, vitesse: v } });
      blesser(p, mieux.i, cvBorne(v, 5, 15) * force, qui, "Sabre de " + m.nom, mieux.x, "lame");
      const bruit = p.m.K.masseTotale * 0.02 * cvBorne(v, 4, 14) * force;
      (p.m.pousser(mieux.i, [dir[0] * bruit, Math.max(0, dir[1]) * bruit * 0.4, dir[2] * bruit]), p.m.desequilibrer?.(0.3));
    }
  };
}
// Ce qui se voit de l'extérieur, pour l'image, l'enregistrement et l'essai
var signesDe = (p) => ({ lame: p.m.sabre ? +(p.m.sabre.etat === "main") : null, voile: !!p.m.voile, flux: p.m.concentre ? (p.m.mural ? "mur" : p.m.surEau ? "eau" : "corps") : null });
// Les bras au repos quand il tient son sabre : pointe vers l'adversaire, main basse
function brasSabre(os, pose) {
  let z = pose.map((q, k) => (k ? q.slice() : [0, 0, 0, 1]));
  const R0 = os[0].centre;
  for (const [k, q] of Object.entries(hb({ bras: { g: { leve: 50, vers: 10, coude: 70 }, d: { leve: 50, vers: 26, coude: 70 } } }))) z[+k] = q;
  z = cvAtteindre(os, z, R0, "main_d", cvPlus(R0, LAME.chudan.mains.d));
  z[Be.main_d] = cvOrienterLame(os, z, R0, LAME.chudan.lame);
  const s = cvCorps(os, z, R0);
  z = cvAtteindre(os, z, R0, "main_g", cvPlus(s[Be.main_d].p, U.tourner(s[Be.main_d].r, SABRE.gauche)));
  return Object.fromEntries(["bras_g", "avantbras_g", "main_g", "bras_d", "avantbras_d", "main_d"].map((n) => [Be[n], z[Be[n]]]));
}
// La marche sabre en main : lame basse, prête
function sabreEnMarche(m, l, R, cs) {
  const n = hb({ bras: { d: { leve: 16 + 10 * R + cs * 7, vers: 46 - 20 * R, coude: 34 + 26 * R, tourne: -8, poignet: -34 } } });
  return Object.assign({}, n);
}
var LAME = {
  // positions de base : main droite, direction de la lame
  chudan: { mains: { d: [-0.03, 0.1, 0.36] }, lame: [0.02, 0.5, 0.86], deux: 1 },
  jodan: { mains: { d: [-0.05, 0.74, 0.1] }, lame: [0.02, 0.62, -0.78], deux: 1, coudes: { d: { leve: 140, vers: 60, coude: 80 } } },
  hanche: { mains: { d: [0.13, 0.08, 0.24] }, lame: [0.25, -0.3, -0.9], deux: 0 },
  epauleD: { mains: { d: [-0.3, 0.6, 0.02] }, lame: [-0.32, 0.72, -0.6], deux: 1, coudes: { d: { leve: 90, vers: 90, coude: 100 } } },
};
var PAS_G = { g: { leve: 34, genou: 38, pointe: -6, ecarte: 6 }, d: { leve: -16, genou: 18, pointe: 8, ecarte: 8, tourne: 24 } },
  PAS_D = { d: { leve: 36, genou: 40, pointe: -6, ecarte: 6 }, g: { leve: -18, genou: 18, pointe: 10, ecarte: 8, tourne: 24 } },
  PAS_L = { d: { leve: 10, genou: 22, pointe: -10, ecarte: 9 }, g: { leve: 2, genou: 20, pointe: -12, ecarte: 9, tourne: 18 } };
var SABRE_FICHES = (() => {
  const Z = (d = "torse") => Tt.choix(["tete", "torse", "ventre"], d),
    haut = { tete: 0.5, torse: 0.28, ventre: 0.08 },
    attendu = [["le geste est allé au bout", (e, t, n, p, C) => C.m.dernierGeste === "fini" || C.m.dernierGeste === "enchaine"]],
    // si la lame est au fourreau, le coup commence par la dégainer
    ouvrir = (m) =>
      m.sabre?.etat === "main"
        ? []
        : [
            { nom: "saisir la poignée", d: 0.2, ...LAME.hanche, bras: { g: { leve: 22, vers: 30, coude: 74 } }, jambes: PAS_L, buste: { penche: 14, tourne: 26 }, deux: 0 },
            { nom: "dégainer", d: 0.12, acte: "empoigne", mains: { d: [-0.12, 0.3, 0.42] }, lame: [0.75, 0.25, 0.5], jambes: PAS_D, buste: { penche: 8, tourne: -10 }, deux: 0 },
          ],
    fin = { retour: 0.36, tenue: "sabre", versSabre: true },
    fiche = (o) =>
      cvFiche({
        famille: "sabre",
        portee: 1.7,
        attendu,
        ...o,
        pour: SABRE.porteurs,
        geste: (p, C, m) => {
          if (!m.sabre) return m.nom + " n'a pas de sabre";
          const g = o.geste(p, C, m);
          return typeof g == "string" ? g : { ...fin, ...g };
        },
      });
  return [
    fiche({
      id: "degainer",
      titre: "Dégainer",
      portee: null,
      mots: ["\\b(degain\\w*|tire\\w* (son|mon|le) (sabre|epee|katana)|sors? (son|mon|le) (sabre|epee|katana))\\b"],
      attendu: [["le sabre est en main", (e, t, n, p, C) => C.m.sabre?.etat === "main"]],
      geste: (p, C, m) => ({
        etapes: [
          { nom: "saisir la poignée", d: 0.3, ...LAME.hanche, bras: { g: { leve: 22, vers: 30, coude: 74 } }, jambes: PAS_L, buste: { penche: 12, tourne: 24 } },
          { nom: "tirer la lame", d: 0.2, acte: "empoigne", mains: { d: [-0.2, 0.28, 0.46] }, lame: [0.8, 0.3, 0.4], jambes: PAS_D, buste: { penche: 6, tourne: -14 }, deux: 0 },
          { nom: "la ramener devant", d: 0.26, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 4 } },
        ],
      }),
    }),
    fiche({
      id: "rengainer",
      titre: "Rengainer",
      portee: null,
      mots: ["\\b(rengain\\w*|range\\w* (son|mon|le) (sabre|epee|katana))\\b"],
      attendu: [["le sabre est au fourreau", (e, t, n, p, C) => C.m.sabre?.etat === "fourreau"]],
      geste: (p, C, m) =>
        m.sabre.etat !== "main"
          ? "le sabre est déjà au fourreau"
          : {
              tenue: false,
              versSabre: false,
              sansArme: true,
              etapes: [
                { nom: "secouer la lame", d: 0.26, mains: { d: [-0.4, 0.18, 0.3] }, lame: [-0.7, -0.3, 0.65], jambes: PAS_D, buste: { tourne: -12 }, deux: 0 },
                { nom: "ramener la lame", d: 0.34, mains: { d: [0.1, 0.24, 0.42] }, lame: [0.75, 0.1, -0.4], bras: { g: { leve: 20, vers: 30, coude: 76 } }, jambes: PAS_L, buste: { penche: 8, tourne: 12 }, deux: 0 },
                { nom: "la glisser au fourreau", d: 0.34, ...LAME.hanche, jambes: PAS_L, buste: { penche: 10, tourne: 22 }, deux: 0 },
                { nom: "lâcher la poignée", d: 0.16, acte: "rengaine", ...LAME.hanche, deux: 0 },
              ],
              retour: 0.4,
            },
    }),
    fiche({
      id: "garde_sabre",
      titre: "Se mettre en garde au sabre",
      portee: null,
      mots: ["\\bgarde\\b.*\\b(sabre|lame|epee|katana)\\b", "\\ben garde\\b.*\\b(sabre|epee|katana)\\b"],
      geste: (p, C, m) => ({ face: true, etapes: [...ouvrir(m), { nom: "se placer", d: 0.32, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 5 } }] }),
    }),
    fiche({
      id: "taille_haute",
      titre: "Taille descendante",
      mots: ["\\btaille\\b.*\\b(descend\\w*|vertical\\w*|haut|de haut en bas)\\b", "\\b(coup de |frappe\\w* au |frappe\\w* avec (son |mon |le )?)(sabre|epee|katana)\\b", "\\bkiri\\b", "\\bpourfend\\w*\\b", "\\btranche\\w*\\b"],
      params: { zone: Z("torse") },
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "lever la lame", d: 0.24, ...LAME.jodan, jambes: PAS_G, buste: { penche: -8 }, jusqua: 1.15, max: 1.2 },
          { nom: "abattre", d: 0.13, tranche: 1.1, mains: { d: [-0.02, haut[p.zone] + 0.06, 0.52] }, lame: [0.02, 0.05, 1], deux: 1, jambes: PAS_D, buste: { penche: 20 }, avance: 0.18 },
          { nom: "finir le geste", d: 0.12, tranche: 0.8, mains: { d: [0.02, -0.12, 0.42] }, lame: [0.05, -0.62, 0.78], deux: 1, buste: { penche: 30 } },
          { nom: "se reprendre", d: 0.24, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
    fiche({
      id: "taille_diagonale",
      titre: "Taille en diagonale",
      mots: ["\\btaille\\b.*\\b(diagonale|biais|oblique)\\b", "\\bkesa\\b"],
      params: { cote: Tt.cote("d") },
      geste: (p, C, m) => {
        const s = p.cote === "d" ? 1 : -1;
        return {
          face: true,
          etapes: [
            ...ouvrir(m),
            { nom: "armer à l'épaule", d: 0.22, mains: { d: [-0.28 * s, 0.6, 0.05] }, lame: [-0.35 * s, 0.75, -0.55], deux: 1, jambes: PAS_G, buste: { penche: -4, tourne: -24 * s }, jusqua: 1.12, max: 1.2 },
            { nom: "trancher", d: 0.13, tranche: 1.1, mains: { d: [0, 0.26, 0.52] }, lame: [0.25 * s, 0.02, 1], deux: 1, jambes: PAS_D, buste: { penche: 16, tourne: 8 * s }, avance: 0.18 },
            { nom: "finir le geste", d: 0.13, tranche: 0.8, mains: { d: [0.26 * s, -0.06, 0.32] }, lame: [0.78 * s, -0.5, 0.35], deux: 1, buste: { penche: 24, tourne: 30 * s } },
            { nom: "se reprendre", d: 0.26, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
          ],
        };
      },
    }),
    fiche({
      id: "taille_horizontale",
      titre: "Taille horizontale",
      mots: ["\\btaille\\b.*\\b(horizontale|cote|large)\\b", "\\bfauche\\w*\\b"],
      params: { zone: Z("ventre") },
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "armer", d: 0.22, mains: { d: [-0.4, haut[p.zone] + 0.1, 0.02] }, lame: [-0.6, 0.15, -0.78], deux: 0.4, jambes: PAS_G, buste: { penche: 6, tourne: -34 }, jusqua: 1.1, max: 1.2 },
          { nom: "faucher", d: 0.13, tranche: 1.1, mains: { d: [-0.02, haut[p.zone] + 0.04, 0.54] }, lame: [0.12, 0, 1], deux: 0.2, jambes: PAS_D, buste: { penche: 14, tourne: 14 }, tourne: 12, avance: 0.12 },
          { nom: "finir le geste", d: 0.14, tranche: 0.8, mains: { d: [0.34, haut[p.zone] + 0.06, 0.26] }, lame: [0.95, 0.05, 0.0], deux: 0, buste: { penche: 10, tourne: 38 }, tourne: 26 },
          { nom: "se reprendre", d: 0.28, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 }, tourne: 0 },
        ],
      }),
    }),
    fiche({
      id: "taille_remontante",
      titre: "Taille remontante",
      mots: ["\\btaille\\b.*\\b(remont\\w*|bas en haut|montante)\\b"],
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "abaisser la lame", d: 0.24, mains: { d: [0.3, -0.08, 0.16] }, lame: [0.55, -0.55, -0.6], deux: 0.6, jambes: { g: { leve: 46, genou: 62, pointe: -12, ecarte: 8 }, d: { leve: 18, genou: 56, pointe: -14, ecarte: 10 } }, buste: { penche: 26, tourne: 34 }, jusqua: 1.08, max: 1.2 },
          { nom: "remonter", d: 0.14, tranche: 1.1, mains: { d: [0, 0.3, 0.55] }, lame: [0.1, 0.1, 1], deux: 0.6, jambes: PAS_D, buste: { penche: 8, tourne: 0 }, avance: 0.12 },
          { nom: "finir en haut", d: 0.13, tranche: 0.8, mains: { d: [-0.34, 0.72, 0.24] }, lame: [-0.6, 0.78, 0.15], deux: 0, buste: { penche: -8, tourne: -30 } },
          { nom: "se reprendre", d: 0.28, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
    fiche({
      id: "estoc",
      titre: "Estoc",
      mots: ["\\bestoc\\b", "\\b(transperce|embroche|pique)\\w*\\b", "\\btsuki\\b"],
      params: { zone: Z("torse") },
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "ramener la lame", d: 0.24, mains: { d: [-0.18, 0.18, 0.08] }, lame: [0.06, 0.1, 1], deux: 1, jambes: PAS_G, buste: { penche: 8, tourne: -26 }, jusqua: 1.4, max: 1.1 },
          { nom: "transpercer", d: 0.11, tranche: 1.25, mains: { d: [-0.02, haut[p.zone], 0.6] }, lame: [0.02, 0.02, 1], deux: 0.8, jambes: { d: { leve: 58, genou: 62, pointe: -10, ecarte: 6 }, g: { leve: -34, genou: 10, pointe: 18, ecarte: 8, tourne: 26 } }, buste: { penche: 18, tourne: 10 }, avance: 0.3 },
          { nom: "retirer", d: 0.2, mains: { d: [-0.14, 0.16, 0.2] }, lame: [0.05, 0.2, 1], deux: 1, jambes: PAS_D, buste: { penche: 6, tourne: -12 } },
          { nom: "se reprendre", d: 0.22, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
    fiche({
      id: "iai",
      titre: "Dégainer en tranchant (iaï)",
      mots: ["\\biai(do|jutsu)?\\b", "\\bdegain\\w*\\b.*\\b(tranch|coup|frapp|attaqu)\\w*\\b"],
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          { nom: "s'immobiliser", d: 0.34, ...LAME.hanche, bras: { g: { leve: 22, vers: 30, coude: 74 } }, jambes: { d: { leve: 52, genou: 72, pointe: -18, ecarte: 9 }, g: { leve: 0, genou: 58, pointe: -4, ecarte: 10, tourne: 26 } }, buste: { penche: 28, tourne: 34 }, deux: 0, arret: true },
          { nom: "surgir", d: 0.07, vol: true, gravite: 2, acte: "empoigne", effet: "traits", mains: { d: [0.05, 0.22, 0.4] }, lame: [0.9, 0.1, 0.1], jambes: PAS_D, buste: { penche: 24, tourne: 16 }, jusqua: 1.02, max: 5 },
          { nom: "trancher", d: 0.09, tranche: 1.5, mains: { d: [-0.2, 0.28, 0.52] }, lame: [-0.1, 0.05, 1], buste: { penche: 14, tourne: -14 }, deux: 0 },
          { nom: "finir le geste", d: 0.16, tranche: 0.8, mains: { d: [-0.55, 0.34, 0.2] }, lame: [-0.95, 0.1, 0.1], buste: { penche: 10, tourne: -36 }, deux: 0 },
          { nom: "rester", d: 0.32, arret: true },
          { nom: "se reprendre", d: 0.3, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
    fiche({
      id: "tourbillon_lame",
      titre: "Tourbillon de lame",
      mots: ["\\btourbillon\\b", "\\btaille\\b.*\\btourn\\w*\\b"],
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "s'enrouler", d: 0.24, mains: { d: [0.3, 0.2, 0.2] }, lame: [0.8, 0, -0.6], deux: 0, jambes: { g: { leve: 40, genou: 56, pointe: -12, ecarte: 8 }, d: { leve: 24, genou: 54, pointe: -14, ecarte: 10 } }, buste: { penche: 18, tourne: 34 }, tourne: 22, jusqua: 1.15, max: 1.2 },
          { nom: "tournoyer", d: 0.2, vol: true, tranche: 1, mains: { d: [-0.42, 0.24, 0.34] }, lame: [-0.7, 0.02, 0.7], jambes: { g: { leve: 40, genou: 70, pointe: 20 }, d: { leve: 24, genou: 60, pointe: 24 } }, buste: { penche: 8, tourne: -26 }, tourne: -170, deux: 0 },
          { nom: "trancher encore", d: 0.18, vol: true, tranche: 1, encore: true, mains: { d: [-0.5, 0.2, 0.24] }, lame: [-0.9, -0.05, 0.3], tourne: -350, avance: 0.1, jambes: { g: { leve: 20, genou: 30 }, d: { leve: 30, genou: 34 } }, deux: 0 },
          { nom: "se recevoir", d: 0.2, jambes: { g: { leve: 40, genou: 62, pointe: -16, ecarte: 10 }, d: { leve: 54, genou: 76, pointe: -20, ecarte: 12 } }, buste: { penche: 22, tourne: -10 }, tourne: -360 },
          { nom: "se reprendre", d: 0.26, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
    fiche({
      id: "taille_sautee",
      titre: "Taille sautée",
      mots: ["\\btaille\\b.*\\b(saut\\w*|bond\\w*)\\b", "\\b(saut\\w*|bond\\w*)\\b.*\\b(taille|sabre|lame|epee)\\b"],
      portee: 4.5,
      geste: (p, C, m) => ({
        face: true,
        etapes: [
          ...ouvrir(m),
          { nom: "fléchir", d: 0.26, mains: { d: [-0.1, 0.3, 0.3] }, lame: [-0.2, 0.8, 0.3], deux: 1, ...{ jambes: FLECHI.jambes }, buste: { penche: 26 } },
          { nom: "s'élancer", d: 0.12, ...LAME.jodan, jambes: { g: { leve: 60, genou: 88, pointe: 20 }, d: { leve: -10, genou: 4, pointe: 38 } }, buste: { penche: -10 } },
          { nom: "planer", d: 0.32, vol: true, ...LAME.jodan, jambes: { g: { leve: 66, genou: 104, pointe: 24 }, d: { leve: -10, genou: 58, pointe: 34 } }, buste: { penche: -16 }, jusqua: 1.25, max: 5 },
          { nom: "abattre", d: 0.16, vol: true, tranche: 1.5, mains: { d: [-0.02, 0.2, 0.54] }, lame: [0.02, -0.1, 1], deux: 1, jambes: { g: { leve: 44, genou: 40, pointe: -4 }, d: { leve: 6, genou: 40, pointe: 0 } }, buste: { penche: 26 }, avance: 0.2 },
          { nom: "se recevoir", d: 0.2, tranche: 0.8, mains: { d: [0.02, -0.12, 0.4] }, lame: [0.05, -0.55, 0.8], jambes: { g: { leve: 80, genou: 100, pointe: -22, ecarte: 9 }, d: { leve: 30, genou: 96, pointe: 6, ecarte: 9 } }, buste: { penche: 34 }, arret: true },
          { nom: "se reprendre", d: 0.36, ...LAME.chudan, acte: "deux", jambes: PAS_D, buste: { penche: 6 } },
        ],
      }),
    }),
  ];
})();
