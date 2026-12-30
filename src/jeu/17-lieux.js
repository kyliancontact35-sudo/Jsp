// ─────────────────────────────────────────────────────────────────────────────
// Des lieux avec du relief et de l'eau : le sol n'est plus une table plate.
// relief : { pas, n, bord, h[] }, hauteurs tous les « pas » mètres ; eau(x, z) : niveau de la surface, ou null.
// Rien que des additions, des multiplications et des racines : le même sol, au bit près, sur toutes les machines.
// ─────────────────────────────────────────────────────────────────────────────
var lisseEntre = (a, b, x) => {
    const t = cvBorne((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  },
  hasardGrille = (i, j, g = 0) => {
    let h = Math.imul(i | 0, 374761393) ^ Math.imul(j | 0, 668265263) ^ Math.imul(g | 0, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1103515245);
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  },
  // bruit doux, entre -1 et 1
  bruitDoux = (x, z, g = 0) => {
    const i = Math.floor(x),
      j = Math.floor(z),
      u = x - i,
      v = z - j,
      a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v),
      h = (p, q) => hasardGrille(i + p, j + q, g);
    return ((h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b) * 2 - 1;
  },
  // une ondulation régulière, sans sinus
  ondule = (t) => {
    const s = 4 * Math.abs(t - Math.floor(t) - 0.5) - 1;
    return s * (1.5 - 0.5 * s * s);
  };
function faireRelief(pas, n, hauteur) {
  const bord = ((n - 1) * pas) / 2,
    h = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) h[j * n + i] = Math.round(hauteur(i * pas - bord, j * pas - bord) * 1000) / 1000;
  // chaque carreau est coupé en deux triangles, du même côté que dans le moteur physique
  const lire = (x, z) => {
    const a = cvBorne((x + bord) / pas, 0, n - 1.0001),
      b = cvBorne((z + bord) / pas, 0, n - 1.0001),
      i = Math.floor(a),
      j = Math.floor(b),
      u = a - i,
      v = b - j,
      k = j * n + i,
      h0 = h[k],
      h3 = h[k + n + 1];
    return u > v ? h0 + (h[k + 1] - h0) * u + (h3 - h[k + 1]) * v : h0 + (h[k + n] - h0) * v + (h3 - h[k + n]) * u;
  };
  return { pas, n, bord, h, lire, min: h.reduce((a, b) => Math.min(a, b), 9) };
}
var reliefs = new Map(),
  reliefDe = (nom, faire) => reliefs.get(nom) ?? reliefs.set(nom, faire()).get(nom);
// le sol du moteur physique devient ce relief
function poserRelief(monde, r) {
  const { Jolt: J, bi } = monde,
    s = new J.HeightFieldShapeSettings(),
    a = new J.Vec3(-r.bord, 0, -r.bord),
    b = new J.Vec3(r.pas, 1, r.pas);
  ((s.mOffset = a), (s.mScale = b), (s.mSampleCount = r.n), (s.mBlockSize = 4), (s.mBitsPerSample = 8));
  s.mHeightSamples.resize(r.n * r.n);
  new Float32Array(J.HEAPF32.buffer, J.getPointer(s.mHeightSamples.data()), r.n * r.n).set(r.h);
  const forme = s.Create().Get(),
    c = new J.BodyCreationSettings(forme, monde.r3(0, 0, 0), monde.qt([0, 0, 0, 1]), J.EMotionType_Static, 0);
  c.mFriction = 0.9;
  const corps = monde.creerCorps(c),
    ancien = monde.sol.GetID();
  (bi.AddBody(corps.GetID(), J.EActivation_DontActivate), bi.RemoveBody(ancien));
  ((monde.solPlat = monde.sol), (monde.sol = corps), (monde.relief = r));
  (J.destroy(a), J.destroy(b));
}

// ── Kamikochi : la clairière au bord de l'Azusa ──────────────────────────────
// Le nord (-z) regarde le cirque des Hotaka, comme là-bas depuis le pont Kappa.
var KAMI = {
  demi: 45,
  eau: -0.22,
  pont: { x: -17, demiL: 10.4, large: 1.15, h: 1.24 },
  lit: (x) => -14.5 + 4 * ondule(x / 62 + 0.12) + 1.3 * ondule(x / 23 + 0.4),
  largeur: (x) => 6.7 + 1.3 * bruitDoux(x / 11, 3.7, 5),
};
KAMI.hauteur = (x, z) => {
  const d = z - KAMI.lit(x),
    W = KAMI.largeur(x),
    a = Math.abs(d) / W,
    loin = lisseEntre(5, 15, Math.sqrt(x * x + z * z)),
    grain = (0.055 * bruitDoux(x / 1.9, z / 1.9, 1) + 0.13 * bruitDoux(x / 7, z / 7, 2)) * (0.25 + 0.75 * loin);
  if (a < 1) return KAMI.eau - 0.02 - 0.86 * (1 - a * a) * (0.85 + 0.15 * bruitDoux(x / 3.1, z / 3.1, 3)) - 0.05 * Math.max(0, bruitDoux(x / 1.3, z / 1.3, 4)) * (1 - a);
  const b = Math.abs(d) - W,
    berge = lisseEntre(0, d > 0 ? 3.4 : 2.6, b);
  let h = KAMI.eau - 0.02 + (0.24 + (d < 0 ? 0.34 : 0)) * berge + grain * berge;
  if (d > 0) h += 0.0036 * Math.pow(Math.max(0, z - 22), 2);
  else h += 0.055 * Math.max(0, b - 5) + 0.35 * lisseEntre(8, 20, b) * (1 + bruitDoux(x / 9, z / 9, 6));
  const cotes = Math.max(0, Math.abs(x) - 33);
  return h + 0.006 * cotes * cotes * lisseEntre(2, 9, b);
};
function lieuKamikochi() {
  const e = Si(19151225),
    relief = reliefDe("kamikochi", () => faireRelief(0.4, 256, KAMI.hauteur)),
    sol = relief.lire,
    S = [],
    A = [],
    n = (nom, piece, forme, pos, materiau, o = {}) => {
      const f = { nom, piece, forme, pos, rot: [0, 0, 0, 1], materiau, ...o };
      return (S.push(f), f);
    },
    tour = (a) => U.axeAngle([0, 1, 0], a),
    P = KAMI.pont,
    zP = KAMI.lit(P.x);
  // le pont suspendu : un tablier de planches, des marches, quatre poteaux, deux garde-corps
  n("pont", "tablier", Gr(P.large * 2, 0.16, P.demiL * 2), [P.x, P.h - 0.08, zP], "bois", { praticable: true });
  for (const s of [-1, 1]) {
    // autant de marches de 20 cm au plus qu'il en faut pour rejoindre le sol là où elles finissent
    const pied = (N) => Math.min(...[-1, 0, 1].map((c) => sol(P.x + c * P.large * 0.8, zP + s * (P.demiL + 0.42 * N + 0.15))));
    let N = 3;
    for (; N < 9 && (P.h - pied(N)) / (N + 1) > 0.195; ) N++;
    const bas = pied(N);
    for (let k = 1; k <= N; k++) {
      const haut = P.h - ((P.h - bas) * k) / (N + 1);
      n("marche", "marchePont", Gr(P.large * 2, haut - bas + 0.5, 0.42), [P.x, (haut + bas - 0.5) / 2, zP + s * (P.demiL + 0.21 + 0.42 * (k - 1))], "bois", { praticable: true });
    }
    for (const c of [-1, 1]) n("poteau", "poteauPont", zo(0.25, 7.4), [P.x + c * (P.large + 0.42), 7.4 / 2 - 0.4, zP + s * (P.demiL - 0.5)], "bois");
  }
  for (const c of [-1, 1]) n("garde-corps", "gardeCorps", Gr(0.08, 0.82, P.demiL * 2 - 0.4), [P.x + c * (P.large + 0.02), P.h + 0.41, zP], "bois");
  // les parois : de vrais murs de roche, à gravir
  for (const [x, z, a, b, c, cap] of [
    [17.5, -34, 12, 9, 6, 0.1],
    [28.5, -29.5, 9, 6.2, 5, -0.45],
    [-33, 14, 6, 7.2, 7, 0.22],
    [30, 20, 5, 5, 5.5, -0.2],
  ])
    n("falaise", "paroi", Gr(a, b + 1, c), [x, sol(x, z) + b / 2 - 0.5, z], "pierre", { rot: tour(cap), graine: Math.floor(e() * 1e6) });
  // les pierres de gué et les rochers
  for (const [x, dz, r] of [[5.4, 5.2, 0.95], [6.6, 3.1, 0.8], [5.9, 1, 0.9], [7.3, -1.1, 0.82], [6.5, -3.2, 0.95], [7.6, -5.2, 0.85]]) {
    const z = KAMI.lit(x) + dz,
      base = sol(x, z) - 0.2,
      h = KAMI.eau + 0.13,
      p = [];
    for (let k = 0; k < 14; k++) {
      const t = tour((k / 14) * 6.2832),
        v = U.tourner(t, [1, 0, 0]);
      p.push([v[0] * r * 1.22, 0, v[2] * r * 1.22], [v[0] * r, h - base, v[2] * r]);
    }
    n("pierre de gué", "gue", { type: "coque", points: p }, [x, base, z], "pierre", { praticable: true, butte: { x, z, bas: r * 1.22, haut: r, h, base } });
  }
  for (const [x, z, r] of [
    [-7.5, -7.2, 0.7], [-9.6, -20.6, 1.1], [1.6, -20.4, 0.8], [13.4, -7.6, 0.85], [15.8, -8.9, 0.55], [24.5, -9.5, 1.2], [-25.6, -6.2, 0.9], [-29, -20, 1.3],
    [10.8, 4.4, 0.55], [-9.4, 6.3, 0.62], [4.6, 11.8, 0.5], [-3.8, 13.4, 0.72], [18.8, 12.2, 0.9], [-19.5, 9.6, 1], [22.4, 1.2, 0.65], [-14.6, 1.4, 0.5], [35, -4, 1.3], [-37.6, -1.8, 1.1], [9.8, 26, 1.1], [-12, 29, 0.9],
  ])
    n("rocher", "rocher", { type: "coque", points: ZE(e, r) }, [x, sol(x, z) + r * 0.22, z], "pierre", { rot: tour(e() * 6.28), rayon: r });
  // des troncs couchés, qu'on enjambe ou sur lesquels on s'appuie
  for (const [x, z, L, r, cap] of [[11.6, 9.4, 3.4, 0.24, 0.5], [-6.4, -5.6, 2.6, 0.2, 1.9], [-22, 17.5, 4, 0.3, 2.4]])
    n("tronc couché", "troncCouche", zo(r, L), [x, sol(x, z) + r * 0.8, z], "bois", { rot: U.mul(tour(cap), U.axeAngle([1, 0, 0], Math.PI / 2)) });
  // la forêt : mélèzes dorés et sapins, serrés sur les bords, clairsemés vers le milieu
  const libre = (x, z, r) =>
    Math.abs(z - KAMI.lit(x)) > KAMI.largeur(x) + 1.6 &&
    x * x + z * z > 13 * 13 &&
    !(Math.abs(x - P.x) < 3.4 && Math.abs(z - zP) < P.demiL + 7) &&
    !S.some((s) => Math.abs(s.pos[0] - x) < (s.forme.t?.[0] ?? s.rayon ?? 1) + r + 1.1 && Math.abs(s.pos[2] - z) < (s.forme.t?.[2] ?? s.rayon ?? 1) + r + 1.1) &&
    !A.some((s) => (s.x - x) * (s.x - x) + (s.z - z) * (s.z - z) < 3.1 * 3.1);
  for (let k = 0; k < 900 && A.length < 46; k++) {
    const x = (e() * 2 - 1) * 42.5,
      z = (e() * 2 - 1) * 42.5,
      l = Math.max(Math.abs(x), Math.abs(z)) / 42.5;
    if (e() > 0.12 + l * l * 0.95 || !libre(x, z, 0.4)) continue;
    const t = 0.85 + 0.5 * e(),
      r = 0.27 * t,
      H = (8.5 + 3 * e()) * t;
    n("tronc", "tronc", zo(r, H), [x, sol(x, z) + H / 2 - 0.2, z], "bois", { arbre: A.length });
    A.push({ x, z, y: sol(x, z), essence: e() < 0.62 ? "meleze" : "sapin", taille: t, hauteur: H * 0.55, haut: H, rayon: r, graine: Math.floor(e() * 1e6) });
  }
  for (const [x, z, a, b] of [[0, 45, 91, 0.5], [0, -45, 91, 0.5], [45, 0, 0.5, 91], [-45, 0, 0.5, 91]]) n("limite", null, Gr(a, 16, b), [x * 1.005, 6, z * 1.005], "pierre", { invisible: true });
  const pose = (genre, forme, x, z, d, rot) => [genre, forme, [x, sol(x, z) + d, z], ...(rot ? [rot] : [])],
    couche = U.axeAngle([1, 0, 0], Math.PI / 2);
  return {
    nom: "kamikochi",
    titre: "Kamikochi",
    demi: KAMI.demi,
    relief,
    solides: S,
    arbres: A,
    objets: [
      pose("caisse", { type: "boite", t: [0.22, 0.22, 0.22] }, -14.2, -3, 0.23),
      pose("caisse", { type: "boite", t: [0.2, 0.2, 0.2] }, -13.6, -2.6, 0.21),
      pose("tonneau", { type: "cylindre", h: 0.32, r: 0.24 }, -13.4, -3.6, 0.33),
      pose("rocher", { type: "sphere", r: 0.15 }, -1, 0.6, 0.16),
      pose("rocher", { type: "sphere", r: 0.13 }, 2, 2.8, 0.14),
      pose("rocher", { type: "sphere", r: 0.14 }, 4.6, -2.6, 0.15),
      pose("rocher", { type: "sphere", r: 0.12 }, -4.4, -3.4, 0.13),
      pose("baton", { type: "capsule", h: 0.55, r: 0.03 }, -1.7, 4.4, 0.05, couche),
      pose("baton", { type: "capsule", h: 0.55, r: 0.03 }, 7.2, 3.6, 0.05, couche),
    ],
    departs: [
      { x: -3, z: 1.4, posture: true },
      { x: 3, z: 1.4, posture: true },
    ],
    eau: (x, z) => (Math.abs(z - KAMI.lit(x)) < KAMI.largeur(x) + 0.4 && sol(x, z) < KAMI.eau - 0.015 ? KAMI.eau : null),
  };
}
H0.kamikochi = lieuKamikochi;
ZF.push("kamikochi");

// ── La salle d'entraînement, agrandie : un bassin, un grand mur, des poteaux, une poutre ──
var BASSIN = { x0: -21, x1: -10, z0: 7, z1: 19, fond: -1.05, eau: -0.1, pente: 3.4 };
BASSIN.hauteur = (x, z) => {
  const B = BASSIN;
  if (x <= B.x0 || x >= B.x1 || z <= B.z0 || z >= B.z1) return 0;
  // on y entre à pied sec par une pente, du côté de la salle ; les autres bords sont francs
  return x > B.x1 - B.pente ? (B.fond * (B.x1 - x)) / B.pente : B.fond;
};
var SALLE = 24;
H0.entrainement = () => {
  const a = KE(),
    relief = reliefDe("entrainement", () => faireRelief(0.2, 256, BASSIN.hauteur)),
    n = (nom, piece, forme, pos, materiau, o = {}) => a.solides.push({ nom, piece, forme, pos, rot: [0, 0, 0, 1], materiau, ...o });
  a.solides = a.solides.filter((s) => s.nom !== "bordure" && s.nom !== "limite");
  n("grand mur", "gabarit", Gr(9, 9, 1.6), [14.5, 4.5, -19.5], "pierre", { teinte: "mur" });
  n("mur", "gabarit", Gr(1.6, 6, 8), [21.5, 3, -9.5], "pierre", { teinte: "mur" });
  n("mât", "poteau", zo(0.34, 8), [17.5, 4, 1.5], "bois", { teinte: "mur" });
  n("poutre", "gabarit", Gr(5, 0.5, 0.26), [-15, 0.25, -14.5], "bois", { teinte: "siege", support: 0.5 });
  n("bloc haut", "gabarit", Gr(2.4, 1.1, 2.4), [-16.5, 0.55, -20], "bois", { teinte: "siege", support: 1.1 });
  for (const [i, s, w, o] of [[0, SALLE, 2 * SALLE + 0.6, 0.4], [0, -SALLE, 2 * SALLE + 0.6, 0.4], [SALLE, 0, 0.4, 2 * SALLE + 0.6], [-SALLE, 0, 0.4, 2 * SALLE + 0.6]]) {
    n("bordure", "gabarit", Gr(w, 0.3, o), [i * 1.008, 0.15, s * 1.008], "pierre", { teinte: "marche" });
    n("limite", null, Gr(w + 1, 14, o), [i * 1.018, 7, s * 1.018], "pierre", { invisible: true });
  }
  const B = BASSIN;
  return { ...a, demi: SALLE, relief, eau: (x, z) => (x > B.x0 && x < B.x1 && z > B.z0 && z < B.z1 && relief.lire(x, z) < B.eau - 0.015 ? B.eau : null) };
};
