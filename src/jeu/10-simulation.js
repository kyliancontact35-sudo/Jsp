var Pt = (e, t) => Math.pow(e, t),
  qt = [];
function Ds(e) {
  return (qt.push(e), e);
}
(Ds({ nom: "bassin", label: "Bassin", forme: { type: "boite", t: [0.15, 0.08, 0.1] }, centre: [0, 1, 0], masse: 10 }),
  Ds({
    nom: "ventre",
    label: "Ventre",
    parent: "bassin",
    forme: { type: "boite", t: [0.135, 0.075, 0.09] },
    centre: [0, 1.165, 0],
    art: { type: "rotule", point: [0, 1.085, 0], axe: [0, 1, 0], cone: 30, torsion: 30, couple: 500 },
    masse: 8,
  }),
  Ds({
    nom: "torse",
    label: "Torse",
    parent: "ventre",
    forme: { type: "boite", t: [0.18, 0.12, 0.11] },
    centre: [0, 1.365, 0],
    art: { type: "rotule", point: [0, 1.245, 0], axe: [0, 1, 0], cone: 30, torsion: 35, couple: 500 },
    masse: 14,
  }),
  Ds({
    nom: "tete",
    label: "Tête",
    parent: "torse",
    forme: { type: "sphere", r: 0.11 },
    centre: [0, 1.66, 0],
    art: { type: "rotule", point: [0, 1.52, 0], axe: [0, 1, 0], cone: 45, torsion: 70, couple: 90 },
    masse: 5,
  }));
for (const [e, t] of [
  ["g", 1],
  ["d", -1],
]) {
  const n = e === "g" ? "gauche" : "droit",
    r = e === "g" ? "gauche" : "droite";
  (Ds({
    nom: "cuisse_" + e,
    label: "Cuisse " + r,
    parent: "bassin",
    forme: { type: "capsule", r: 0.075, h: 0.14 },
    centre: [0.1 * t, 0.735, 0],
    art: { type: "rotule", point: [0.1 * t, 0.95, 0], axe: [0, -1, 0], cone: 80, torsion: 35, couple: 700 },
    masse: 8,
    bout: [0.1 * t, 0.52, 0],
  }),
    Ds({
      nom: "tibia_" + e,
      label: "Tibia " + n,
      parent: "cuisse_" + e,
      forme: { type: "capsule", r: 0.055, h: 0.16 },
      centre: [0.1 * t, 0.305, 0],
      art: { type: "charniere", point: [0.1 * t, 0.52, 0], axe: [1, 0, 0], min: 0, max: 150, couple: 650 },
      masse: 4,
      bout: [0.1 * t, 0.09, 0],
    }),
    Ds({
      nom: "pied_" + e,
      label: "Pied " + n,
      parent: "tibia_" + e,
      forme: { type: "boite", t: [0.05, 0.035, 0.12] },
      centre: [0.1 * t, 0.035, 0.05],
      art: { type: "rotule", point: [0.1 * t, 0.08, 0], axe: [0, 0, 1], cone: 35, torsion: 15, couple: 300 },
      masse: 1.2,
      bout: [0.1 * t, 0.035, 0.17],
    }),
    Ds({
      nom: "bras_" + e,
      label: "Bras " + n,
      parent: "torse",
      forme: { type: "capsule", r: 0.05, h: 0.1 },
      centre: [0.235 * t, 1.3, 0],
      art: { type: "rotule", point: [0.235 * t, 1.45, 0], axe: [0, -1, 0], cone: 100, torsion: 70, couple: 160 },
      masse: 2.5,
      bout: [0.235 * t, 1.15, 0],
    }),
    Ds({
      nom: "avantbras_" + e,
      label: "Avant-bras " + n,
      parent: "bras_" + e,
      forme: { type: "capsule", r: 0.045, h: 0.08 },
      centre: [0.235 * t, 1.025, 0],
      art: { type: "charniere", point: [0.235 * t, 1.15, 0], axe: [1, 0, 0], min: -150, max: 0, couple: 110 },
      masse: 1.5,
      bout: [0.235 * t, 0.9, 0],
    }),
    Ds({
      nom: "main_" + e,
      label: "Main " + r,
      parent: "avantbras_" + e,
      forme: { type: "sphere", r: 0.05 },
      centre: [0.235 * t, 0.84, 0],
      art: { type: "rotule", point: [0.235 * t, 0.89, 0], axe: [0, -1, 0], cone: 50, torsion: 50, couple: 30 },
      masse: 0.5,
      bout: [0.235 * t, 0.8, 0],
    }));
}
for (const e of qt)
  e.bout || (e.bout = e.nom === "tete" ? [0, 1.77, 0] : e.nom === "bassin" ? [0, 1, 0.17] : [e.centre[0], e.centre[1] + 0.1, e.centre[2]]);
var t3 = { bassin: 3, ventre: 3.5, torse: 3.5, tete: 7, cuisse: 6, tibia: 7, pied: 7, bras: 7.5, avantbras: 9, main: 9 };
for (const e of qt) e.vitesseGeste = t3[e.nom.split("_")[0]];
var Be = Object.fromEntries(qt.map((e, t) => [e.nom, t]));
for (const e of qt) e.iParent = e.parent ? Be[e.parent] : -1;
var qp = [];
for (const e of qt) e.parent && qp.push([Be[e.nom], e.iParent]);
qp.push([Be.cuisse_g, Be.ventre], [Be.cuisse_d, Be.ventre], [Be.tete, Be.ventre]);
for (const e of ["g", "d"]) qp.push([Be["bras_" + e], Be.tete]);
var di = (e, t, n, r, i) => ({ id: e, parent: t, region: n, zone: r, label: i }),
  Vp = [
    di("bassin", null, "tronc", "ventre", "Bassin"),
    di("ventre", "bassin", "tronc", "ventre", "Ventre (vertèbres lombaires)"),
    di("dorsales", "ventre", "tronc", "torse", "Vertèbres dorsales basses"),
    di("torse", "dorsales", "tronc", "torse", "Torse (cage thoracique)"),
    di("cou", "torse", "tete", "tete", "Cou (vertèbres cervicales)"),
    di("tete", "cou", "tete", "tete", "Tête"),
  ],
  Hp = ["pouce", "index", "majeur", "annulaire", "auriculaire"];
for (const [e, t] of [
  ["g", "gauche"],
  ["d", "droit"],
]) {
  const n = e === "g" ? "gauche" : "droite";
  Vp.push(
    di("clavicule_" + e, "torse", "bras_" + e, "torse", "Clavicule " + n),
    di("omoplate_" + e, "clavicule_" + e, "bras_" + e, "torse", "Omoplate " + n),
    di("bras_" + e, "omoplate_" + e, "bras_" + e, "bras_" + e, "Bras " + t),
    di("avantbras_" + e, "bras_" + e, "bras_" + e, "bras_" + e, "Avant-bras " + t),
    di("main_" + e, "avantbras_" + e, "main_" + e, "bras_" + e, "Main " + n),
  );
  for (const r of Hp)
    for (let i = 1; i <= 3; i++)
      Vp.push(
        di(`${r}_${i}_${e}`, i === 1 ? "main_" + e : `${r}_${i - 1}_${e}`, "main_" + e, "bras_" + e, `${r[0].toUpperCase() + r.slice(1)} ${i} ${n}`),
      );
  Vp.push(
    di("cuisse_" + e, "bassin", "jambe_" + e, "jambe_" + e, "Cuisse " + n),
    di("tibia_" + e, "cuisse_" + e, "jambe_" + e, "jambe_" + e, "Tibia " + t),
    di("pied_" + e, "tibia_" + e, "pied_" + e, "jambe_" + e, "Pied " + t),
    di("orteils_" + e, "pied_" + e, "pied_" + e, "jambe_" + e, "Orteils " + n),
  );
}
var Qc = Object.freeze(Vp.map((e) => Object.freeze(e))),
  kh = new Map(Qc.map((e) => [e.id, e])),
  Eg = { bassin: null },
  ii = (e, t, n, r) => {
    Eg[e] = { id: t, type: n, ddl: r };
  };
(ii("ventre", "lombo_sacree", "rotule", ["flexion", "inclinaison", "rotation"]),
  ii("dorsales", "thoraco_lombaire", "rotule", ["flexion", "inclinaison", "rotation"]),
  ii("torse", "dorsale_haute", "rotule", ["flexion", "inclinaison", "rotation"]),
  ii("cou", "cervicale_basse", "rotule", ["flexion", "inclinaison", "rotation"]),
  ii("tete", "atlas", "rotule", ["flexion", "inclinaison", "rotation"]));
for (const e of ["g", "d"]) {
  (ii("clavicule_" + e, "sterno_claviculaire_" + e, "selle", ["elevation", "protraction"]),
    ii("omoplate_" + e, "scapulo_thoracique_" + e, "glissement", ["elevation", "protraction", "rotation"]),
    ii("bras_" + e, "epaule_" + e, "rotule", ["flexion", "abduction", "rotation"]),
    ii("avantbras_" + e, "coude_" + e, "charniere", ["flexion", "pronation"]),
    ii("main_" + e, "poignet_" + e, "ellipsoide", ["flexion", "deviation"]));
  for (const t of Hp)
    (ii(`${t}_1_${e}`, t === "pouce" ? `trapezo_metacarpienne_${e}` : `metacarpo_phalangienne_${t}_${e}`, t === "pouce" ? "selle" : "ellipsoide", [
      "flexion",
      "abduction",
    ]),
      ii(`${t}_2_${e}`, `interphalangienne_proximale_${t}_${e}`, "charniere", ["flexion"]),
      ii(`${t}_3_${e}`, `interphalangienne_distale_${t}_${e}`, "charniere", ["flexion"]));
  (ii("cuisse_" + e, "hanche_" + e, "rotule", ["flexion", "abduction", "rotation"]),
    ii("tibia_" + e, "genou_" + e, "charniere", ["flexion"]),
    ii("pied_" + e, "cheville_" + e, "charniere", ["flexion", "inversion"]),
    ii("orteils_" + e, "metatarso_phalangienne_" + e, "charniere", ["flexion"]));
}
var n3 = Object.freeze(
    Object.fromEntries(
      Object.entries(Eg)
        .filter(([, e]) => e)
        .map(([e, t]) => [e, Object.freeze({ ...t, os: e })]),
    ),
  ),
  jh = {
    tronc: ["tronc"],
    tete: ["tete"],
    bras_g: ["bras_g", "main_g"],
    bras_d: ["bras_d", "main_d"],
    jambe_g: ["jambe_g", "pied_g"],
    jambe_d: ["jambe_d", "pied_d"],
  },
  Kc = { colonne: ["bassin", "ventre", "dorsales", "torse", "cou", "tete"] };
for (const e of ["g", "d"]) {
  ((Kc["bras_" + e] = ["clavicule_" + e, "omoplate_" + e, "bras_" + e, "avantbras_" + e, "main_" + e]),
    (Kc["jambe_" + e] = ["cuisse_" + e, "tibia_" + e, "pied_" + e, "orteils_" + e]),
    (Kc["main_" + e] = ["main_" + e, ...Hp.flatMap((t) => [1, 2, 3].map((n) => `${t}_${n}_${e}`))]));
  for (const t of Hp) Kc[`${t}_${e}`] = [1, 2, 3].map((n) => `${t}_${n}_${e}`);
}
var r3 = Object.freeze(Kc),
  i3 = {
    id: "n16",
    label: "Squelette simplifié à 16 segments (actuel)",
    segments: qt.map((e) => e.nom),
    geometrie: qt,
    sansContact: qp,
    longueurs: { cuisse: 0.43, tibia: 0.44 },
  },
  wg = Object.freeze({ n16: i3 }),
  $F = Object.freeze([
    {
      id: "n24",
      label: "Colonne, cou, clavicules et omoplates",
      ajoute: ["dorsales", "cou", "clavicule_g", "clavicule_d", "omoplate_g", "omoplate_d", "orteils_g", "orteils_d"],
    },
    { id: "n54", label: "Mains à doigts (3 phalanges par doigt)", ajoute: Qc.filter((e) => /_(1|2|3)_[gd]$/.test(e.id)).map((e) => e.id) },
  ]),
  Gh = new Map();
function ml(e = "n16") {
  if (Gh.has(e)) return Gh.get(e);
  const t = typeof e == "object" ? e : wg[e];
  if (!t) throw new Error("niveau anatomique inconnu : " + e);
  for (const u of t.segments) if (!kh.has(u)) throw new Error("segment sans os de référence : " + u);
  const n = new Map(t.segments.map((u, f) => [u, f])),
    r = new Map();
  for (const u of Qc) {
    let f = u;
    for (; f && !n.has(f.id);) f = kh.get(f.parent);
    r.set(u.id, f ? n.get(f.id) : -1);
  }
  const i = t.segments.map(() => []);
  for (const u of Qc) r.get(u.id) >= 0 && i[r.get(u.id)].push(u.id);
  const s = t.segments.map((u, f) => {
      const p = kh.get(u);
      return Object.freeze({
        i: f,
        id: u,
        label: t.geometrie[f].label,
        region: p.region,
        zone: p.zone,
        os: Object.freeze(i[f]),
        articulations: Object.freeze(i[f].map((d) => n3[d]?.id).filter(Boolean)),
        parent: t.geometrie[f].iParent,
        regionArbitre: Object.keys(jh).find((d) => jh[d].includes(p.region)),
      });
    }),
    a = {},
    o = {};
  for (const u of s) ((a[u.zone] ||= []).push(u.i), (o[u.region] ||= []).push(u.i));
  const l = {
    niveau: t.id,
    label: t.label,
    nombre: t.segments.length,
    segments: Object.freeze(s),
    geometrie: t.geometrie,
    sansContact: t.sansContact,
    longueurs: t.longueurs,
    indice(u) {
      const f = r.get(u);
      if (f === void 0) throw new Error("os inconnu : " + u);
      return f;
    },
    segment: (u) => s[u],
    idDe: (u) => s[u]?.id,
    zoneDe: (u) => s[u]?.zone,
    regionDe: (u) => s[u]?.region,
    regionArbitreDe: (u) => s[u]?.regionArbitre,
    segmentsDeZone: (u) => (a[u] || []).slice(),
    segmentsDeRegion: (u) => (o[u] || []).slice(),
    chaine(u) {
      const f = r3[u];
      if (!f) throw new Error("chaîne inconnue : " + u);
      return f.filter((p) => n.has(p)).map((p) => n.get(p));
    },
    estSimule: (u) => n.has(u),
  };
  return (Object.freeze(l), typeof e != "object" && Gh.set(e, l), l);
}
var s3 = 99,
  Li = (e, t) => e * 100 + t + 1,
  qh = (e) => e >= 100 && e < 500,
  Xp = (e) => Math.floor(e / 100);
function a3({ horloge: e = () => 0, capacite: t = 5e3 } = {}) {
  const n = [],
    r = new Map();
  let i = 1,
    s = 0;
  const a = (g, b) => g === "*" || g.includes(b);
  function o(g, { source: b = null, cible: M = null, donnees: y = {}, cause: m = null } = {}) {
    const S = { id: i++, type: g, t: e(), source: b, cible: M, donnees: y, cause: m, traitePar: {} };
    (n.push(S), s++, n.length > t && n.splice(0, n.length - t));
    for (const C of [g, "*"]) {
      const E = r.get(C);
      if (E) for (const A of [...E]) A(S);
    }
    return S;
  }
  function l(g, b) {
    const M = g === "*" ? ["*"] : [].concat(g);
    for (const y of M) (r.has(y) || r.set(y, new Set()), r.get(y).add(b));
    return () => {
      for (const y of M) r.get(y)?.delete(b);
    };
  }
  function u(g = "*") {
    const b = g === "*" ? "*" : [].concat(g),
      M = { dernier: i - 1, perdus: 0 };
    return (
      (M.lire = () => {
        const y = [];
        n.length && n[0].id > M.dernier + 1 && (M.perdus += n[0].id - M.dernier - 1);
        let m = n.length;
        for (; m > 0 && n[m - 1].id > M.dernier;) m--;
        for (; m < n.length; m++) a(b, n[m].type) && y.push(n[m]);
        return ((M.dernier = i - 1), y);
      }),
      M
    );
  }
  function f(g, b, M = "pris") {
    return Object.prototype.hasOwnProperty.call(g.traitePar, b) ? !1 : ((g.traitePar[b] = M), !0);
  }
  const p = (g, b, M) => {
    g.traitePar[b] = M;
  };
  function d({ type: g, depuisId: b = 0, depuisT: M = -1 / 0, jusquT: y = 1 / 0, filtre: m, limite: S = 1 / 0 } = {}) {
    const C = g === void 0 ? null : [].concat(g),
      E = [];
    for (let A = n.length - 1; A >= 0 && E.length < S; A--) {
      const D = n[A];
      if (D.id <= b) break;
      D.t < M || D.t > y || (C && !C.includes(D.type)) || (m && !m(D)) || E.push(D);
    }
    return E.reverse();
  }
  return {
    publier: o,
    abonner: l,
    lecteur: u,
    prendre: f,
    noter: p,
    consulter: d,
    parId: (g) => {
      const b = n.length ? n[0].id : 1,
        M = n[g - b];
      return M && M.id === g ? M : null;
    },
    stats: () => ({ publies: s, gardes: n.length, capacite: t, dernierId: i - 1 }),
  };
}
function o3(e) {
  const t = e.evenements,
    n = new Map(),
    r = new Map(),
    i = new Map(),
    s = {};
  let a = null;
  function o({ genre: h, nom: g = null, corps: b = [], codes: M = [], objet: y = null, lire: m = null, donnees: S = {} }) {
    s[h] = (s[h] || 0) + 1;
    const C = { id: h + "-" + s[h], genre: h, nom: g, corps: b, codes: M, objet: y, lire: m, apparu: e.temps };
    return (
      n.set(C.id, C),
      y && i.set(y, C),
      h === "sol"
        ? (a = C)
        : M.forEach((E, A) => {
            E !== 0 && r.set(E, { entite: C, partie: h === "mannequin" ? A : null });
          }),
      t.publier("entite.ajoutee", { cible: { genre: h, entite: C.id, nom: g }, donnees: S }),
      C
    );
  }
  function l(h) {
    if (!h || !n.has(h.id)) return !1;
    (n.delete(h.id), h.objet && i.delete(h.objet));
    for (const g of h.codes) r.get(g)?.entite === h && r.delete(g);
    return (t.publier("entite.retiree", { cible: { genre: h.genre, entite: h.id, nom: h.nom }, donnees: { duree: e.temps - h.apparu } }), !0);
  }
  const u = (h) => (h === 0 ? a && { entite: a, partie: null } : r.get(h) || null),
    f = (h) => i.get(h) || null,
    p = (h) => n.get(h) || null,
    d = (h) => [...n.values()].filter((g) => !h || g.genre === h);
  return {
    ajouter: o,
    retirer: l,
    parNumero: u,
    deObjet: f,
    get: p,
    lister: d,
    instantane: () => ({ t: e.temps, entites: d().map((h) => ({ id: h.id, genre: h.genre, nom: h.nom, ...(h.lire ? h.lire() : {}) })) }),
    taille: () => n.size,
  };
}
var YF = Object.fromEntries(
    Object.keys(jh).map((e) => [
      e,
      ml("n16")
        .segments.filter((t) => t.regionArbitre === e)
        .map((t) => t.id),
    ]),
  ),
  Wp = { relever: 100, reflexe: 50, pouvoir: 40, action: 30, marche: 20, retour: 15, intention: 10, inconnu: 0 },
  Ag = new Set(["action", "pouvoir", "marche"]);
function l3(e, { politique: t = "dernier" } = {}) {
  const n = e.evenements;
  let r = null;
  const i = { politique: t, conflits: 0, refus: 0 },
    s = new Map(),
    a = new Set(),
    o = (c) => c.nom || "mannequin " + c.groupe;
  ((i.contexte = (c, h = null) => {
    const g = r;
    return ((r = c ? { genre: c, id: h } : null), g);
  }),
    (i.restaurer = (c) => {
      r = c;
    }),
    (i.pour = (c, h, g) => {
      const b = i.contexte(c, h);
      try {
        return g();
      } finally {
        r = b;
      }
    }));
  const l = (c) => (s.has(c) || s.set(c, {}), s.get(c)),
    u = (c, h) => c && h && c.genre === h.genre && c.id === h.id;
  function f(c, h) {
    const g = r || { genre: "inconnu", id: null },
      b = c.anatomie.regionArbitreDe(h),
      M = l(c),
      y = M[b];
    if (g.genre === "relever") return (delete M[b], !0);
    if (y && !u(y, g)) {
      const m = [c.groupe, b, y.genre, y.id, g.genre, g.id].join("|"),
        S = i.politique === "priorite" && (Wp[g.genre] ?? 0) < (Wp[y.genre] ?? 0);
      return (
        a.has(m) ||
          (a.add(m),
          S ? i.refus++ : i.conflits++,
          n.publier(S ? "mouvement.refuse" : "mouvement.conflit", {
            source: { genre: g.genre, id: g.id },
            cible: { genre: "region", perso: o(c), region: b },
            donnees: { tenuePar: { genre: y.genre, id: y.id, depuis: y.depuis }, partie: c.anatomie.idDe(h), politique: i.politique },
          })),
        S
          ? !1
          : (i.politique === "priorite" &&
              Ag.has(g.genre) &&
              g.id !== null &&
              (Wp[g.genre] ?? 0) > (Wp[y.genre] ?? 0) &&
              (M[b] = { genre: g.genre, id: g.id, depuis: e.temps }),
            !0)
      );
    }
    return (!y && Ag.has(g.genre) && g.id !== null && (M[b] = { genre: g.genre, id: g.id, depuis: e.temps }), !0);
  }
  function p(c, h) {
    for (const g of s.values()) for (const b of Object.keys(g)) g[b].genre === c && g[b].id === h && delete g[b];
    for (const g of [...a]) g.includes("|" + c + "|" + h + "|") && a.delete(g);
  }
  const d = new Map();
  return (
    n.abonner(["action.fin", "pouvoir.lance", "pouvoir.interrompu", "marche.debut", "marche.fin"], (c) => {
      if (c.type === "action.fin") p("action", c.cause);
      else if (c.type === "marche.debut") d.set(c.id, r?.genre === "action" ? r : { genre: "marche", id: c.id });
      else if (c.type === "marche.fin") {
        const h = d.get(c.cause);
        (d.delete(c.cause), h?.genre === "marche" && p("marche", h.id));
      } else p("pouvoir", c.cause);
    }),
    (i.proprioMarche = (c) => (c.marche?.id !== void 0 ? d.get(c.marche.id) || { genre: "marche", id: c.marche.id } : null)),
    (i.equiper = (c) => {
      let h = c.pose,
        g = null;
      const b = (M) =>
        new Proxy(M, {
          set(y, m, S) {
            const C = typeof m == "string" && /^\d+$/.test(m) ? +m : -1;
            return ((C >= 0 && C < c.anatomie.nombre && !f(c, C)) || (y[m] = S), !0);
          },
        });
      ((g = b(h)),
        Object.defineProperty(c, "pose", {
          configurable: !0,
          enumerable: !0,
          get: () => g,
          set: (M) => {
            const y = [];
            for (let m = 0; m < c.anatomie.nombre; m++) f(c, m) || y.push(m);
            for (const m of y) M[m] = h[m];
            ((h = M), (g = b(h)));
          },
        }));
    }),
    (i.etat = (c) => Object.fromEntries(Object.entries(l(c)).map(([h, g]) => [h, { ...g }]))),
    i
  );
}
var c3 = globalThis.CORPS_ANCIEN || globalThis.process?.env?.CORPS === "ancien",
  ms = { nouveau: !c3 },
  U = {
    mul(e, t) {
      return [
        e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
        e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
        e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
        e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2],
      ];
    },
    inv(e) {
      return [-e[0], -e[1], -e[2], e[3]];
    },
    axeAngle(e, t) {
      const n = Math.sin(t / 2);
      return [e[0] * n, e[1] * n, e[2] * n, Math.cos(t / 2)];
    },
    versVecteur(e) {
      let [t, n, r, i] = e;
      i < 0 && ((t = -t), (n = -n), (r = -r), (i = -i));
      const s = Math.hypot(t, n, r);
      if (s < 1e-9) return [0, 0, 0];
      const a = 2 * Math.atan2(s, i);
      return [(t / s) * a, (n / s) * a, (r / s) * a];
    },
    versAuPlus(e, t, n) {
      let r = e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3];
      const i = r < 0 ? t.map((p) => -p) : t;
      r = Math.abs(r);
      const s = 2 * Math.acos(Math.min(1, r));
      if (s <= n || s < 1e-6) return i.slice();
      const a = n / s,
        o = s / 2,
        l = Math.sin(o),
        u = Math.sin((1 - a) * o) / l,
        f = Math.sin(a * o) / l;
      return [e[0] * u + i[0] * f, e[1] * u + i[1] * f, e[2] * u + i[2] * f, e[3] * u + i[3] * f];
    },
    tourner(e, t) {
      const [n, r, i, s] = e,
        a = s * t[0] + r * t[2] - i * t[1],
        o = s * t[1] + i * t[0] - n * t[2],
        l = s * t[2] + n * t[1] - r * t[0],
        u = -n * t[0] - r * t[1] - i * t[2];
      return [a * s + u * -n + o * -i - l * -r, o * s + u * -r + l * -n - a * -i, l * s + u * -i + a * -r - o * -n];
    },
  },
  es = [0, 0, 0, 1];
function Tg(e, t) {
  const n = e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
  let r = 2 * Math.atan2(n, e[3]);
  return (r > Math.PI && (r -= 2 * Math.PI), r < -Math.PI && (r += 2 * Math.PI), r);
}
var Ua = Math.PI / 180,
  Pg = [1, 0, 0],
  u3 = [0, 1, 0],
  p3 = [0, 0, 1],
  f3 = {
    ventre: { x: [-15, 45], y: [-15, 15], z: [-18, 18] },
    torse: { x: [-15, 32], y: [-40, 40], z: [-20, 20] },
    tete: { x: [-60, 50], y: [-75, 75], z: [-43, 43] },
    cuisse: { x: [-130, 20], y: [-38, 46], z: [-25, 45] },
    tibia: { x: [0, 142] },
    pied: { x: [-40, 55], y: [-20, 20], z: [-30, 18] },
    bras: { vers: [0.85, 0, 0.53], demi: 117, torsion: [-150, 110] },
    avantbras: { x: [-145, 0] },
    main: { x: [-85, 78], y: [-80, 80], z: [-30, 20] },
  },
  Rg = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  eu = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  d3 = (e, t) => {
    const n = Rg(e, t),
      r = Math.hypot(...n);
    return r < 1e-6
      ? [0, 0, 0, 1]
      : U.axeAngle(
          n.map((i) => i / r),
          Math.acos(Math.max(-1, Math.min(1, eu(e, t)))),
        );
  },
  Cg = new Map();
function tu(e) {
  if (!e.art) return null;
  const t = Cg.get(e.nom + "|" + e.art.axe);
  if (t) return t;
  const n = f3[e.nom.split("_")[0]],
    r = e.nom.endsWith("_d") ? -1 : 1,
    i = e.art,
    s = (u) => (r > 0 ? u : [-u[1], -u[0]]),
    a = (u) => ((u[0] + u[1]) / 2) * Ua,
    o = (u) => ((u[1] - u[0]) / 2) * Ua;
  let l;
  if (i.type === "charniere") l = { charniere: !0, min: n.x[0], max: n.x[1] };
  else {
    const u = i.axe,
      f = Pg,
      p = Rg(f, u),
      d = Math.abs(u[2]) > 0.9;
    if (n.vers) {
      const c = r > 0 ? n.torsion : [-n.torsion[1], -n.torsion[0]];
      l = {
        centre: d3(u, h3([n.vers[0] * r, n.vers[1], n.vers[2]])),
        axe: u,
        plan: f,
        normale: p,
        demiPlan: n.demi * Ua,
        demiNormale: n.demi * Ua,
        torsion: c.map((h) => h * Ua),
      };
    } else {
      const c = s(n.y),
        h = s(n.z),
        g = d ? c : h,
        b = d ? h : c,
        M = d ? u[2] : u[1];
      l = {
        centre: U.mul(U.axeAngle(Pg, a(n.x)), U.axeAngle(d ? u3 : p3, a(g))),
        axe: u,
        plan: f,
        normale: p,
        demiPlan: o(n.x),
        demiNormale: o(g),
        torsion: (M > 0 ? b : [-b[1], -b[0]]).map((y) => y * Ua),
      };
    }
  }
  return (Cg.set(e.nom + "|" + e.art.axe, l), l);
}
var h3 = (e) => {
  const t = Math.hypot(...e);
  return e.map((n) => n / t);
};
function nu(e, t) {
  let n = U.mul(U.inv(e.centre), t);
  n[3] < 0 && (n = n.map((l) => -l));
  const r = eu(n, e.axe),
    i = Math.hypot(r, n[3]),
    s = i < 1e-9 ? [0, 0, 0, 1] : [(e.axe[0] * r) / i, (e.axe[1] * r) / i, (e.axe[2] * r) / i, n[3] / i],
    a = U.mul(n, U.inv(s)),
    o = U.versVecteur(a);
  return { torsion: 2 * Math.atan2(r, n[3]), incline: o, plan: eu(o, e.plan), normale: eu(o, e.normale) };
}
function Ii(e, t) {
  const n = tu(e);
  if (!n) return t;
  if (n.charniere) {
    const f = e.art.axe,
      p = eu(t, f);
    let d = 2 * Math.atan2(p, t[3]);
    return (d > Math.PI && (d -= 2 * Math.PI), d < -Math.PI && (d += 2 * Math.PI), U.axeAngle(f, Math.max(n.min * Ua, Math.min(n.max * Ua, d))));
  }
  const { torsion: r, incline: i, plan: s, normale: a } = nu(n, t),
    o = Math.max(1, Math.hypot(s / n.demiPlan, a / n.demiNormale)),
    l = Math.hypot(...i),
    u =
      l < 1e-9
        ? [0, 0, 0, 1]
        : U.axeAngle(
            i.map((f) => f / l),
            l / o,
          );
  return U.mul(n.centre, U.mul(u, U.axeAngle(n.axe, Math.max(n.torsion[0], Math.min(n.torsion[1], r)))));
}
function m3(e, t, n, r = 1) {
  const i = tu(e);
  if (!i || i.charniere) return n;
  const s = U.versVecteur(U.mul(n, U.inv(t)));
  if (Math.hypot(...s) < r) return n;
  const a = nu(i, t),
    o = nu(i, n),
    l = o.torsion - a.torsion,
    u = o.incline.map((c, h) => c - a.incline[h]),
    f = Math.min(1, r / (Math.hypot(l, ...u) || 1)),
    p = a.incline.map((c, h) => c + f * u[h]),
    d = Math.hypot(...p);
  return U.mul(
    i.centre,
    U.mul(
      d < 1e-9
        ? [0, 0, 0, 1]
        : U.axeAngle(
            p.map((c) => c / d),
            d,
          ),
      U.axeAngle(i.axe, a.torsion + f * l),
    ),
  );
}
function v3(e, t, n, r = 0.14) {
  const i = tu(e);
  if (!i || i.charniere) return null;
  const s = U.versVecteur(U.mul(U.inv(t), n)),
    a = Math.hypot(...s);
  if (a < 0.6) return null;
  let o = 0;
  for (let c = 1; c < 8; c++) {
    const h = U.mul(
      t,
      U.axeAngle(
        s.map((g) => g / a),
        (a * c) / 8,
      ),
    );
    o = Math.max(o, Math.hypot(...U.versVecteur(U.mul(U.inv(h), Ii(e, h)))));
  }
  if (o < r) return null;
  const l = nu(i, t),
    u = nu(i, n),
    f = (c) => [c.torsion, ...c.incline],
    p = f(l),
    d = f(u);
  return {
    de: p,
    d: d.map((c, h) => c - p[h]),
    en: (c) => {
      const h = c.slice(1),
        g = Math.hypot(...h);
      return U.mul(
        i.centre,
        U.mul(
          g < 1e-9
            ? [0, 0, 0, 1]
            : U.axeAngle(
                h.map((b) => b / g),
                g,
              ),
          U.axeAngle(i.axe, c[0]),
        ),
      );
    },
  };
}
var vl = 0.95,
  ru = 1.52,
  Vh = 1.77,
  Lg = 1.45,
  g3 = qt.reduce((e, t) => e + t.masse, 0),
  b3 = {
    cuisse: "jambes",
    tibia: "jambes",
    pied: "jambes",
    bras: "bras",
    avantbras: "bras",
    main: "bras",
    bassin: "tronc",
    ventre: "tronc",
    torse: "tronc",
    tete: "tete",
  },
  Hh = (e) => b3[e.split("_")[0]];
function M3({
  taille: e = Vh,
  masse: t = g3 * Pt(e / Vh, 2.5),
  jambes: n = 1,
  tronc: r = 1,
  bras: i = 1,
  carrure: s = 1,
  bassin: a = 1,
  poids: o = {},
} = {}) {
  const l = e / (vl * n + (ru - vl) * r + (Vh - ru)),
    u = l * n,
    f = l * r,
    p = l * i,
    d = vl * u,
    c = d + (ru - vl) * f,
    h = d + (Lg - vl) * f,
    g = qt.map((M) => M.masse * (o[Hh(M.nom)] ?? 1)),
    b = g.reduce((M, y) => M + y, 0);
  return qt.map((M, y) => {
    const m = Hh(M.nom),
      S = m === "jambes" ? u : m === "bras" ? p : m === "tete" ? l : f,
      C = (g[y] / b) * t,
      E = Math.sqrt(C / M.masse / S),
      A = m === "jambes" ? l * a : m === "bras" ? l * s : l,
      D = (R) => (m === "jambes" ? R * u : m === "bras" ? h - (Lg - R) * p : R > ru ? c + (R - ru) * l : d + (R - vl) * f),
      v = (R) => [R[0] * A, D(R[1]), R[2] * S],
      L = M.forme,
      w =
        L.type === "sphere"
          ? { type: "sphere", r: L.r * (m === "tete" ? l : Math.cbrt(C / M.masse)) }
          : L.type === "capsule"
            ? { type: "capsule", r: L.r * E, h: (L.h + L.r) * S - L.r * E }
            : {
                type: "boite",
                t: [L.t[0] * E * (M.nom === "torse" ? s : M.nom === "bassin" ? a : 1), L.t[1] * S, L.t[2] * (M.nom.startsWith("pied") ? u : E)],
              };
    return { ...M, forme: w, centre: v(M.centre), masse: C, bout: v(M.bout), ...(M.art ? { art: { ...M.art, point: v(M.art.point) } } : {}) };
  });
}
function _3(e) {
  const t = M3(e),
    n = (i) => t.findIndex((s) => s.nom === i),
    r = (i, s) => Math.hypot(...[0, 1, 2].map((a) => t[n(i)].art.point[a] - t[n(s)].art.point[a]));
  return { ...wg.n16, geometrie: t, longueurs: { cuisse: r("cuisse_g", "tibia_g"), tibia: r("tibia_g", "pied_g") } };
}
var Xh = 9.81,
  y3 = 72.4 * Xh * 1.77,
  yo = (e, t, n, r, i) => ({ c1: e, opt: t, c2: n, c4: r, c5: i }),
  Mn = (e, t = 1.6, n = 4) => yo(e / y3, 0, 0, t, n),
  x3 = {
    cuisse: {
      "x+": yo(0.161, -0.932, 0.958, 1.578, 3.19),
      "x-": yo(0.113, 0.214, 0.738, 2.095, 4.267),
      "z+": Mn(117),
      "z-": Mn(90),
      "y+": Mn(50),
      "y-": Mn(68),
    },
    tibia: { "x-": { ...yo(0.163, 1.133, 1.258, 1.517, 3.952), bas: 0.42 }, "x+": yo(0.087, 0.522, 0.869, 2.008, 5.233) },
    pied: {
      "x+": yo(0.095, -0.408, 1.391, 0.987, 3.558),
      "x-": yo(0.033, 0.187, 1.51, 0.699, 1.94),
      "z+": Mn(25),
      "z-": Mn(30),
      "y+": Mn(25),
      "y-": Mn(25),
    },
    ventre: { "x+": Mn(150), "x-": Mn(241), "z+": Mn(150), "z-": Mn(150), "y+": Mn(85), "y-": Mn(85) },
    torse: { "x+": Mn(150), "x-": Mn(241), "z+": Mn(150), "z-": Mn(150), "y+": Mn(85), "y-": Mn(85) },
    tete: { "x+": Mn(25), "x-": Mn(45), "z+": Mn(35), "z-": Mn(35), "y+": Mn(13), "y-": Mn(13) },
    bras: { "x+": Mn(85, 2, 5), "x-": Mn(77, 2, 5), "z+": Mn(65, 2, 5), "z-": Mn(88, 2, 5), "y+": Mn(35, 2, 5), "y-": Mn(55, 2, 5) },
    avantbras: { "x-": Mn(72, 3, 8), "x+": Mn(48, 3, 8) },
    main: { "x+": Mn(10, 3, 8), "x-": Mn(16, 3, 8), "z+": Mn(12, 3, 8), "z-": Mn(12, 3, 8), "y+": Mn(9, 3, 8), "y-": Mn(9, 3, 8) },
  },
  S3 = 1.5,
  iu = { des: 2.27, a: 2.65, part: 0.34, bras: 0.17 },
  Wh = 0.15,
  E3 = 0.15,
  Ig = ["x", "y", "z"],
  Dg = (e, t, n) => Math.max(t, Math.min(n, e)),
  Ng = (e) => e.nom.split("_")[0],
  w3 = (e, t) => (e.c2 ? Math.max(t > e.opt ? (e.bas ?? Wh) : Wh, Math.cos(Dg(e.c2 * (t - e.opt), -1.5, 1.5))) : 1),
  A3 = 20,
  T3 = (e, t, n) => {
    if (t <= 0) return 1 + E3 * Math.min(1, -t);
    const r = e.c4 * n,
      i = e.c5 * n;
    if (t <= i) return (2 * r * i + t * (i - 3 * r)) / (2 * r * i + t * (2 * i - 4 * r));
    const s = Math.min(1, (t - i) / (A3 * n - i));
    return Math.max(Wh / 3, (0.5 * (1 - s)) / (1 + s));
  };
function P3(e, t, n) {
  const r = t.reduce((g, b) => g + b.masse, 0),
    i = e.taille ?? 1.77,
    s = r * Xh * i,
    a = t.map((g) => {
      if (!g.art) return null;
      const b = x3[Ng(g)],
        M = g.nom.endsWith("_d"),
        y = {};
      for (const m of Ig)
        for (const S of ["+", "-"]) {
          const C = M && m !== "x" ? (S === "+" ? "-" : "+") : S;
          y[m + S] = b[m + C] ? { ...b[m + C] } : null;
        }
      return y;
    }),
    o = () => S3 * (0.6 + 0.4 * (e.force ?? 1)) * s,
    l = t.map((g) => e.gabarit?.muscles?.[Hh(g.nom)] ?? 1),
    u = t.map((g) => Ng(g) === "tibia"),
    f = (g) => iu.part * r * Xh * iu.bras * Dg((g - iu.des) / (iu.a - iu.des), 0, 1),
    p = (g, b, M, y = 0, m = 0) => {
      const S = a[g]?.[Ig[b] + (M > 0 ? "+" : "-")],
        C = d(S, g, M, y, m);
      return u[g] && b === 0 ? Math.max(0, C - M * f(y)) : C;
    },
    d = (g, b, M, y, m) => (g ? g.c1 * o() * l[b] * w3(g, y) * T3(g, M * m, e.vif ?? e.vitesse ?? 1) * n(b) : 0);
  return {
    capacite: p,
    moyen: (g) => {
      const b = Object.values(a[g])
        .filter(Boolean)
        .map((M) => M.c1);
      return (b.reduce((M, y) => M + y, 0) / b.length) * o() * l[g];
    },
    selon: (g, b, M, y, m = [0, 1, 2]) => {
      let S = 0;
      for (const C of m)
        if (Math.abs(b[C]) > 1e-4) {
          const E = p(g, C, b[C], M[C], y[C]);
          if (E < 1e-6) return 0;
          S += Pt(b[C] / E, 2);
        }
      return S > 0 ? 1 / Math.sqrt(S) : 1 / 0;
    },
    table: a,
    PT: s,
  };
}
function $h(e, t, n, r) {
  return { angles: U.versVecteur(e[3] < 0 ? e.map((i) => -i) : e), vitesses: U.tourner(U.inv(t), [n[0] - r[0], n[1] - r[1], n[2] - r[2]]) };
}
var Og = 9.81,
  Ug = [1, 0, 0],
  Tn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  Er = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Br = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  vs = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  Fa = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  $p = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]];
function Yp(e, t) {
  const n = t.length,
    r = e.map((s, a) => [...s, t[a]]);
  for (let s = 0; s < n; s++) {
    let a = s;
    for (let o = s + 1; o < n; o++) Math.abs(r[o][s]) > Math.abs(r[a][s]) && (a = o);
    if (Math.abs(r[a][s]) < 1e-9) return null;
    [r[s], r[a]] = [r[a], r[s]];
    for (let o = s + 1; o < n; o++) {
      const l = r[o][s] / r[s][s];
      if (l) for (let u = s; u <= n; u++) r[o][u] -= l * r[s][u];
    }
  }
  const i = Array(n).fill(0);
  for (let s = n - 1; s >= 0; s--) {
    let a = r[s][n];
    for (let o = s + 1; o < n; o++) a -= r[s][o] * i[o];
    i[s] = a / r[s][s];
  }
  return i;
}
function Fg(e, t) {
  const { S: n, corps: r } = t,
    i = t.anat.indice,
    s = { g: ["cuisse_g", "tibia_g", "pied_g"].map(i), d: ["cuisse_d", "tibia_d", "pied_d"].map(i) },
    a = new Set([...s.g, ...s.d]),
    o = n.map((R, I) => I).filter((R) => R > 0 && !a.has(R)),
    l = t.masseTotale,
    u = 0.6,
    f = 0.05,
    p = r.map((R) => {
      const I = R.GetMotionProperties(),
        _ = I.GetInverseInertiaDiagonal(),
        P = [1 / _.GetX(), 1 / _.GetY(), 1 / _.GetZ()],
        z = I.GetInertiaRotation();
      return { v: P, r: [z.GetX(), z.GetY(), z.GetZ(), z.GetW()] };
    });
  function d() {
    const R = e.lire(),
      I = [],
      _ = [],
      P = [];
    for (let T = 0; T < n.length; T++) {
      const O = r[T].GetLinearVelocity();
      I.push([O.GetX(), O.GetY(), O.GetZ()]);
      const N = r[T].GetAngularVelocity();
      if ((_.push([N.GetX(), N.GetY(), N.GetZ()]), n[T].art)) {
        const q = U.tourner(R[T].r, Er(n[T].art.point, n[T].centre));
        P.push(Br(R[T].p, q));
      } else P.push(R[T].p);
    }
    const z = [0, 0, 0],
      x = [0, 0, 0];
    for (let T = 0; T < n.length; T++) {
      const O = n[T].masse / l;
      for (let N = 0; N < 3; N++) ((z[N] += R[T].p[N] * O), (x[N] += I[T][N] * O));
    }
    return y(g({ l: R, v: I, w: _, art: P, c: z, cv: x, M: l }));
  }
  const c = new WeakMap(),
    h = (R) => {
      let I = c.get(R);
      if (!I) {
        const _ = R.GetMotionProperties(),
          P = _.GetInverseInertiaDiagonal(),
          z = _.GetInertiaRotation();
        c.set(R, (I = { v: [1 / P.GetX(), 1 / P.GetY(), 1 / P.GetZ()], r: [z.GetX(), z.GetY(), z.GetZ(), z.GetW()] }));
      }
      return I;
    };
  function g(R) {
    const I = e.prises?.porte() ?? [],
      _ = e.prises?.tirs() ?? [];
    if (((R.tirs = _), (R.charges = []), !I.length)) return R;
    for (const { corps: P, masse: z, i: x } of I) {
      const T = P.GetPosition(),
        O = P.GetRotation(),
        N = P.GetLinearVelocity(),
        q = P.GetAngularVelocity(),
        k = [T.GetX(), T.GetY(), T.GetZ()],
        W = [q.GetX(), q.GetY(), q.GetZ()],
        V = h(P);
      R.charges.push({
        i: x,
        masse: z,
        p: k,
        v: [N.GetX(), N.GetY(), N.GetZ()],
        w: W,
        I: M(U.mul([O.GetX(), O.GetY(), O.GetZ(), O.GetW()], V.r), V.v),
      });
    }
    R.M = l + R.charges.reduce((P, z) => P + z.masse, 0);
    for (let P = 0; P < 3; P++)
      ((R.c[P] = (R.c[P] * l) / R.M + R.charges.reduce((z, x) => z + (x.p[P] * x.masse) / R.M, 0)),
        (R.cv[P] = (R.cv[P] * l) / R.M + R.charges.reduce((z, x) => z + (x.v[P] * x.masse) / R.M, 0)));
    return R;
  }
  const b = (R, I, _) => Br(R.v[I], Tn(R.w[I], Er(_, R.l[I].p))),
    M = (R, I) => {
      const _ = U.tourner(R, [1, 0, 0]),
        P = U.tourner(R, [0, 1, 0]),
        z = U.tourner(R, [0, 0, 1]),
        x = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      for (let T = 0; T < 3; T++) for (let O = 0; O < 3; O++) x[T * 3 + O] = _[T] * _[O] * I[0] + P[T] * P[O] * I[1] + z[T] * z[O] * I[2];
      return x;
    };
  function y(R) {
    const { l: I, v: _, w: P, art: z } = R,
      x = (T, O) => Tn(P[T], Tn(P[T], O));
    ((R.I = []), (R.fixe = []));
    for (let T = 0; T < n.length; T++) {
      const O = U.mul(I[T].r, p[T].r),
        N = p[T].v,
        q = M(O, N);
      R.I.push(q);
      const k = $p(q, P[T]),
        W = Tn(P[T], k),
        V = n[T].masse;
      R.fixe.push({ f: [V * f * _[T][0], V * (f * _[T][1] + Og), V * f * _[T][2]], n: [W[0] + u * k[0], W[1] + u * k[1], W[2] + u * k[2]] });
    }
    ((R.tronc = o.map((T) => {
      const O = n[T].iParent,
        N = Er(z[T], I[O].p),
        q = Er(I[T].p, z[T]);
      return { i: T, p: O, r1: N, r2: q, t: Br(x(O, N), x(T, q)) };
    })),
      (R.jambe = {}));
    for (const T of ["g", "d"]) {
      const [O, N, q] = s[T],
        k = z[O],
        W = z[N],
        V = z[q],
        oe = Er(k, I[0].p),
        j = Er(W, k),
        te = Er(V, W),
        Z = Br(j, te),
        me = Math.hypot(...Z),
        B = vs(Z, 1 / me),
        Y = U.tourner(I[O].r, Ug),
        H = Fa(Er(P[N], P[O]), Y),
        K = Tn(P[O], vs(Y, H)),
        ne = Tn(Y, te),
        Q = Er(I[O].p, k),
        se = Er(I[N].p, V),
        he = Er(I[q].p, V);
      R.jambe[T] = {
        ic: O,
        it: N,
        ip: q,
        rh: oe,
        th: x(0, oe),
        L: Z,
        d2: me * me,
        u: B,
        k: Y,
        gyro: K,
        kr: ne,
        den: Fa(ne, B),
        t: Br(Br(x(O, j), x(N, te)), Tn(K, te)),
        rc: Q,
        tc: x(O, Q),
        rt: se,
        tt: x(N, se),
        rp: he,
        tp: x(q, he),
      };
    }
    return R;
  }
  function m(R, I, _) {
    const { w: P } = R,
      z = [],
      x = [];
    ((z[0] = [I[0], I[1], I[2]]), (x[0] = [I[3], I[4], I[5]]));
    for (const { i: T, p: O, r1: N, r2: q, t: k } of R.tronc) {
      x[T] = x[0];
      const W = Tn(x[O], N),
        V = Tn(x[T], q);
      z[T] = [z[O][0] + W[0] + V[0] + k[0], z[O][1] + W[1] + V[1] + k[1], z[O][2] + W[2] + V[2] + k[2]];
    }
    for (const T of ["g", "d"]) {
      if (_[T].rigide) {
        for (const Q of s[T]) {
          const se = Er(R.l[Q].p, R.l[0].p),
            he = Tn(P[0], Tn(P[0], se));
          x[Q] = x[0];
          const Ee = Tn(x[0], se);
          z[Q] = [z[0][0] + Ee[0] + he[0], z[0][1] + Ee[1] + he[1], z[0][2] + Ee[2] + he[2]];
        }
        continue;
      }
      const O = _[T],
        N = R.jambe[T],
        q = Tn(x[0], N.rh),
        k = [z[0][0] + q[0] + N.th[0], z[0][1] + q[1] + N.th[1], z[0][2] + q[2] + N.th[2]],
        { u: W, kr: V, den: oe, t: j } = N;
      let te = O.cheville,
        Z = O.pied,
        me;
      if (O.pointe) {
        const { lat: Q, ra: se, genou: he } = O.pointe,
          Ee = Tn(Q, se),
          Ae = Tn(P[N.ip], Tn(P[N.ip], se)),
          le = (Fa(k, W) + Fa(j, W) + he * oe - Fa(Ae, W)) / Fa(Ee, W);
        ((me = he), (Z = vs(Q, le)), (te = Br(vs(Ee, le), Ae)));
      }
      const B = [te[0] - k[0] - j[0], te[1] - k[1] - j[1], te[2] - k[2] - j[2]];
      O.pointe || (me = (Fa(B, W) * oe) / (oe * oe + 9e-4));
      const Y = Er(B, vs(V, me)),
        { ic: H, it: K, ip: ne } = N;
      ((x[H] = Br(vs(Tn(N.L, Y), 1 / N.d2), vs(W, O.vrille))),
        (x[K] = Br(Br(x[H], vs(N.k, me)), N.gyro)),
        (x[ne] = Z),
        (z[H] = Br(Br(k, Tn(x[H], N.rc)), N.tc)),
        (z[K] = Br(Br(te, Tn(x[K], N.rt)), N.tt)),
        (z[ne] = Br(Br(te, Tn(x[ne], N.rp)), N.tp)));
    }
    return { a: z, al: x };
  }
  const S = (R, I, _) => {
    const P = n[_].masse,
      { f: z, n: x } = R.fixe[_],
      T = I.a[_],
      O = $p(R.I[_], I.al[_]);
    return { f: [P * T[0] + z[0], P * T[1] + z[1], P * T[2] + z[2]], n: [O[0] + x[0], O[1] + x[1], O[2] + x[2]] };
  };
  function C(R, I, _) {
    const P = [0, 0, 0, 0, 0, 0];
    for (let z = 0; z < n.length; z++) {
      const { f: x, n: T } = S(R, I, z),
        O = Tn(Er(R.l[z].p, _), x);
      for (let N = 0; N < 3; N++) ((P[N] += x[N]), (P[3 + N] += O[N] + T[N]));
    }
    for (const z of R.charges) {
      const x = Er(z.p, R.l[z.i].p),
        T = R.w[z.i],
        O = Br(Br(I.a[z.i], Tn(I.al[z.i], x)), Tn(T, Tn(T, x))),
        N = [z.masse * O[0], z.masse * (O[1] + Og), z.masse * O[2]],
        q = Br($p(z.I, I.al[z.i]), Tn(z.w, $p(z.I, z.w))),
        k = Tn(Er(z.p, _), N);
      for (let W = 0; W < 3; W++) ((P[W] += N[W]), (P[3 + W] += k[W] + q[W]));
    }
    for (const z of R.tirs) {
      const x = Tn(Er(z.p, _), z.F);
      for (let T = 0; T < 3; T++) ((P[T] -= z.F[T]), (P[3 + T] -= x[T]));
    }
    return P;
  }
  function E(R, I, _) {
    const P = [0, 0, 0, 0, 0, 0],
      z = C(R, m(R, P, I), _),
      x = z.map(() => []);
    for (let T = 0; T < 6; T++) {
      const O = P.slice();
      O[T] = 1;
      const N = C(R, m(R, O, I), _);
      for (let q = 0; q < 6; q++) x[q][T] = N[q] - z[q];
    }
    return { A: x, b: z };
  }
  const A = (R, I, _, P) => ({ A: I.A, b: C(R, m(R, [0, 0, 0, 0, 0, 0], _), P) }),
    D = (R) =>
      Yp(
        R.A,
        R.b.map((I) => -I),
      );
  function v(R, I, _, P, z) {
    const { A: x, b: T } = R,
      O = (Q) => {
        const se = [0, 0, 0, 0, 0, 0];
        return ((se[Q] = 1), se);
      },
      N = (Q, se) =>
        se
          ? x[Q].map((he, Ee) => {
              const Ae = [x[0][Ee], x[1][Ee], x[2][Ee]],
                le = Tn(se, Ae);
              return x[Q][Ee] - le[Q - 3];
            })
          : x[Q],
      q = (Q, se) => (se ? T[Q] - Tn(se, [T[0], T[1], T[2]])[Q - 3] : T[Q]),
      k = (Q, se) => {
        const he = Yp(Q, se);
        if (!he) return null;
        const Ee = T.map((Ae, le) => Ae + x[le].reduce((Pe, ke, de) => Pe + ke * he[de], 0));
        return { x: he, T: Ee };
      },
      W = [O(3), O(4), O(5)];
    let V = k([...W, x[0], x[1], x[2]], [...I.rot, I.f[0] - T[0], I.f[1] - T[1], I.f[2] - T[2]]);
    if (!V) return null;
    const oe = Math.max(1, I.f[1]),
      j = _(V.T[5] / oe, -V.T[3] / oe),
      te = [j[0], 0, j[1]],
      Z = [N(3, te), N(5, te)],
      me = [-q(3, te), -q(5, te)];
    if (((V = k([...W, x[1], ...Z], [...I.rot, I.f[1] - T[1], ...me])), !V)) return null;
    const B = (Q) => Q.T[4] - Tn(te, Q.T)[1];
    let Y = [W[1], I.rot[1]];
    const H = B(V);
    Math.abs(H) > z &&
      ((Y = [N(4, te), Math.sign(H) * z - q(4, te)]), (V = k([W[0], Y[0], W[2], x[1], ...Z], [I.rot[0], Y[1], I.rot[2], I.f[1] - T[1], ...me]) ?? V));
    const K = Math.hypot(V.T[0], V.T[2]),
      ne = P * I.f[1];
    if (K > ne) {
      const Q = ne / K;
      ((V = k([x[0], Y[0], x[2], x[1], ...Z], [V.T[0] * Q - T[0], Y[1], V.T[2] * Q - T[2], I.f[1] - T[1], ...me]) ?? V), (V.glisse = !0));
    }
    return { ...V, r: te, F: V.T.slice(0, 3), pivot: B(V) };
  }
  function L(R, I, _, P = null) {
    const z = [...s[_]].reverse(),
      x = [],
      T = [0, 0, 0];
    let O = 1,
      N = 0;
    const q = [];
    for (const k of z) {
      const W = S(R, I, k);
      q.push({ i: k, b: W });
      const V = R.art[k],
        oe = [0, 0, 0];
      for (const Z of q) {
        const me = Tn(Er(R.l[Z.i].p, V), Z.b.f);
        for (let B = 0; B < 3; B++) oe[B] += me[B] + Z.b.n[B];
      }
      if (P) {
        const Z = Tn(Er(P.p, V), P.F);
        Z[1] += P.pivot;
        for (let me = 0; me < 3; me++) oe[me] -= Z[me];
      }
      const j = n[k].art.couple * (e.forceArt[k] ?? 1) * (e.sonne[k] ?? 1) * e.tonus,
        te = n[k].art.type === "charniere" ? Math.abs(Fa(oe, U.tourner(R.l[k].r, Ug))) : Math.hypot(...oe);
      ((N = Math.max(N, te / j)), x.push({ i: k, n: oe }));
    }
    (globalThis.TQ && (globalThis.TQ[_] = x.map(({ i: k, n: W }) => ({ i: k, n: W, F: P?.F, p: P?.p }))), N > 1 && (O = 1 / N));
    for (const { i: k, n: W } of x) (t.effort(k, vs(W, O)), t.effort(n[k].iParent, vs(W, -O)));
    return N;
  }
  function w(R, I, _, P = null, z = !1, x = null) {
    const T = [...s[_]].reverse(),
      O = [];
    let N = 0;
    for (const q of T) {
      O.push({ i: q, b: S(R, I, q) });
      const k = R.art[q],
        W = [0, 0, 0];
      for (const oe of O) {
        const j = Tn(Er(R.l[oe.i].p, k), oe.b.f);
        for (let te = 0; te < 3; te++) W[te] += j[te] + oe.b.n[te];
      }
      if (P) {
        const oe = Tn(Er(P.p, k), P.F);
        oe[1] += P.pivot;
        for (let j = 0; j < 3; j++) W[j] -= oe[j];
      }
      if (x && q === T[0]) for (let oe = 0; oe < 3; oe++) W[oe] += x.lat[oe] * x.tient;
      const V = t.borner(R, q, W);
      ((N = Math.max(N, V.part)), !z && (t.detail && (t.detail[n[q].nom] = V.part), t.effort(q, V.n), t.effort(n[q].iParent, vs(V.n, -1))));
    }
    return N;
  }
  return {
    besoin: S,
    lire: d,
    vitessePoint: b,
    accelerations: m,
    systeme: E,
    autrement: A,
    enLair: D,
    enAppui: v,
    appliquer: L,
    donner: w,
    JAMBE: s,
  };
}
var kr = 9.81,
  zg = [0, 1, 0],
  Zp = [1, 0, 0],
  On = (e, t, n) => Math.max(t, Math.min(n, e)),
  Yh = (e) => ((e = On(e, 0, 1)), e * e * e * (10 - 15 * e + 6 * e * e)),
  Zh = (e) => U.axeAngle(Zp, e),
  Jp = (e) => U.axeAngle(zg, e),
  Jh = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  R3 = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  su = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  ct = {
    dc: 0.98,
    dv: 2.292,
    tsm: 0.13,
    tsM: 0.3,
    vol: 0.15,
    volv: 0.7014,
    bas: 0.85,
    basM: 0.97,
    kh: 84.38,
    dh: 9.274,
    kt: 101.2,
    dt: 24.65,
    ky: 97.22,
    dy: 44.49,
    tour: 0,
    rm: 114.3,
    pivot: 109.5,
    kf: 441.5,
    df: 28.4,
    kv: 298.9,
    dvr: 40.54,
    kp: 300,
    dp: 30,
    am: 251.9,
    croit: 0.3001,
    tot: 0.001082,
    wf: 25,
    garde: 0.02,
    it: 0.2257,
    antic: 0.293,
    tb: 0.05,
    fige: 0.07668,
    suit: 0.02954,
    ou1: 0.3393,
    mi: 0.3245,
    ah: 10.89,
    perte: 0.3114,
    perteP: 0.7898,
    perteM: 1.126,
    vd: 0.4167,
    gn: 0.5,
    kg: 366.6,
    dg: 25.47,
    gain: 0.2944,
    pav: 0.33,
    par: -0.45,
    fin0: 0.5426,
    fin1: 0.8,
    finR: 1.094,
    finV: 1.544,
    dep: 0.2141,
    depn: 1.276,
    lissp: 0.2071,
    gainl: 1.137,
    lateral: 1.4,
    presV: 0.2,
    presM: 1.5,
    montee: 0,
    colle: 0.3,
    gav: 0,
    gavF: 0,
    volT: 0,
    volK: 1,
    frole: 0.17,
    monteP: 0,
    vpose: 9,
    devance: 0.05,
    corde: 0.25,
    retient: 1.6,
    reagit: 0.35,
    descente: 3.2,
    serre: 0.8001,
    serreV: 1.417,
    cote: 1.5,
    incl: 0.9116,
    avance: 0.3332,
    larg: 0.06238,
    passe: 0.1149,
    latM: 0.3,
    arc: 0.06945,
    arcv: 0.02562,
    arcM: 0.45,
    tav: 0.8,
    pen: 0.04611,
    penv: 0.01851,
    pena: 0.04778,
    el: 0.9488,
    vlim: 5,
    tp: 0.3384,
    tq: 0.6829,
    tM: 1.161,
    tA: 0.08036,
    haut: 0.4,
    av: 0.06314,
    kL: 0.5,
    kC: 0.001561,
    bord: 0.09666,
    xf: 0.4919,
    dors: 0.5,
    vl: 9,
    sem: 0.08959,
    seml: 0.03736,
    decolle: 0,
    decolleV: 0.2,
    bras: 0.799,
    brasAv: 0.55,
    virage: 2.2,
    frf: 0.2235,
    frd: 1.218,
  },
  Ns = 0.12;
function C3(e, t) {
  const { S: n, lireP: r, sol: i, iPg: s, iPd: a, PIED: o, capCourant: l, masseTotale: u } = t,
    f = (k) => (k === "g" ? s : a),
    p = (k) => (k === "g" ? "d" : "g"),
    d = (k) => (k === "g" ? 1 : -1),
    c = t.anat.indice,
    h = c("torse"),
    g = Fg(e, t),
    { JAMBE: b } = g,
    M = (k) => [Math.sin(k), Math.cos(k)],
    y = (k) => [Math.cos(k), -Math.sin(k)],
    m = (k, W) => {
      const V = U.mul(k, U.inv(W)),
        oe = V[3] < 0 ? -1 : 1,
        j = Math.hypot(V[0], V[1], V[2]),
        te = 2 * Math.atan2(j, Math.abs(V[3]));
      return j < 1e-6 ? [0, 0, 0] : [0, 1, 2].map((Z) => ((V[Z] * oe) / j) * te);
    },
    S = (k, W) => {
      const V = M(k.cap),
        oe = W >= 0 ? 1 : -1,
        j = Math.abs(W),
        te = oe * (Ns - Ns * Math.cos(j) + o * Math.sin(j)),
        Z = Ns * Math.sin(j) + o * Math.cos(j);
      return [k.x + V[0] * te, k.y + Z, k.z + V[1] * te];
    },
    C = (k, W, V) => {
      const oe = U.tourner(U.mul(Jp(V), Zh(W)), [0, 0.045, -0.05]);
      return [k[0] + oe[0], k[1] + oe[1], k[2] + oe[2]];
    },
    E = [
      [-0.05, -Ns],
      [0.05, -Ns],
      [-0.05, Ns],
      [0.05, Ns],
    ],
    A = (k) => {
      const W = e.lire()[k];
      let V = 9;
      for (const [oe, j] of E) {
        const te = U.tourner(W.r, [oe, -o, j]);
        V = Math.min(V, W.p[1] + te[1] - i(W.p[0] + te[0], W.p[2] + te[2]));
      }
      return V;
    },
    D = (k, W, V) => {
      const oe = M(V),
        j = [-0.1, 0, 0.1].map((te) => i(k + oe[0] * te, W + oe[1] * te));
      return Math.abs(j[0] + j[2] - 2 * j[1]) < 0.03 && Math.abs(j[2] - j[0]) < 0.12 ? Math.atan((j[2] - j[0]) / 0.2) : 0;
    },
    v = (k) => On((ct.dc * (1 - Math.exp(-k / ct.dv))) / Math.max(k, 0.5), ct.tsm, ct.tsM),
    L = (k) => On(ct.vol * (1 - Math.exp(-(k - 1.1) / ct.volv)), 0.02, 0.14),
    w = (k, W) => Math.min(ct.basM, 0.13 + Math.sqrt(Pt(ct.bas, 2) - Pt(Math.min(0.5, Math.max(0, Math.abs(k) - 0.05)), 2))) + W,
    R = (k, W, V, oe, j, te) => {
      const me = Math.max(0.001, oe - V) / 6,
        B = (H) => {
          let K = k,
            ne = W;
          for (let Q = 0; Q < 6; Q++) {
            const se = (j * Math.sin((Math.PI * (V + me * (Q + 0.5))) / oe) * (K - H)) / te;
            ((K += ne * me + (se * me * me) / 2), (ne += se * me));
          }
          return ne;
        },
        Y = B(0);
      return [Y, B(1) - Y];
    },
    I = (k) => {
      const W = On(k.t / k.ts, 0, 1);
      return [
        k.y0 - k.vt0 * k.t + ((k.A * k.ts) / Math.PI) * (k.t - (k.ts / Math.PI) * Math.sin(Math.PI * W)) - (kr * k.t * k.t) / 2,
        -k.vt0 + ((k.A * k.ts) / Math.PI) * (1 - Math.cos(Math.PI * W)) - kr * k.t,
      ];
    };
  let _ = !1;
  function P() {
    if (_) {
      _ = !1;
      for (const k of ["g", "d"]) (t.moteurs(k, !0), t.jambeSouple(k, 1), t.frotter(f(k), 1.2));
    }
  }
  const z = (k, W) => {
      const [V, oe] = b[W],
        j = U.mul(U.inv(k.l[V].r), k.l[oe].r),
        te = U.tourner(k.l[V].r, Zp);
      return { a: 2 * Math.atan2(j[0] * Math.sign(j[3] || 1), Math.abs(j[3])), v: su(Jh(k.w[oe], k.w[V]), te) };
    },
    x = (k, W, V) => {
      const [oe, , j] = b[W],
        te = Jh(k.art[j], k.art[oe]),
        Z = Math.hypot(...te),
        me = te.map((H) => H / Z),
        B = U.tourner(k.l[oe].r, Zp),
        Y = Math.asin(On(su(R3(B, [V[0], 0, V[1]]), me), -1, 1));
      return On(ct.kv * Y - ct.dvr * su(k.w[oe], me), -ct.am, ct.am);
    },
    T = (k, W, V, oe, j) => {
      const [, te, Z] = b[W],
        me = k.w[te],
        B = Math.hypot(...me),
        Y =
          B > 1e-6
            ? U.mul(
                U.axeAngle(
                  me.map((H) => H / B),
                  B * j,
                ),
                k.l[te].r,
              )
            : k.l[te].r;
      e.cible[Z] = U.mul(U.inv(Y), U.mul(Jp(oe), Zh(V)));
    };
  function O(k, W, V, { vd: oe, cap: j, elan: te }) {
    globalThis.TR && (globalThis.EFF = g);
    const Z = g.lire(),
      { l: me, w: B, c: Y } = Z,
      H = me[0].p,
      K = [Z.cv[0], Z.cv[2]],
      ne = Math.hypot(...K),
      Q = M(j),
      se = y(j),
      he = u,
      Ee = (V.dcb = V.dcb === void 0 ? Y[1] - H[1] : V.dcb + ((Y[1] - H[1] - V.dcb) * k) / 0.16);
    V.t += k;
    const Ae = (i(Y[0] - Q[0] * 0.2, Y[2] - Q[1] * 0.2) + i(Y[0], Y[2]) + i(Y[0] + Q[0] * 0.2, Y[2] + Q[1] * 0.2)) / 3,
      le = D(Y[0], Y[2], j),
      Pe = Math.tan(le) * (K[0] * Q[0] + K[1] * Q[1]),
      ke = Y[1] - Ae,
      de = Z.cv[1] - Pe,
      Oe = t.forceJambes() * 1.35,
      ye = [oe[0] - K[0], oe[1] - K[1]],
      Le = Math.hypot(...ye);
    te *= Math.min(1, ct.dep + ((1 - ct.dep) * (V.foulees || 0)) / ct.depn);
    const ee = (Ue) => {
        const Fe = te * ct.el * (ye[0] * K[0] + ye[1] * K[1] > 0 ? On(1.1 - ne / (ct.vlim * e.vitesse), 0.15, 1) : 1),
          at = Math.min(1, (Fe * Ue) / (Le || 1));
        return [K[0] + ye[0] * at, K[1] + ye[1] * at];
      },
      Ce = v(ne),
      De = L(ne),
      qe = Math.min(ct.pav, (ne * Ce) / 2),
      $e = w(qe, Ee) + Math.tan(le) * qe * (le < 0 ? 1 : ct.montee),
      ae = { vd: oe, y: ke, vy: de, vit: ne, v: K, dcb: Ee, yP: $e, cible: ee, c: Y, f: Q, n: se, Fmax: Oe };
    if (!_) {
      _ = !0;
      for (const Ue of ["g", "d"]) t.moteurs(Ue, !1);
    }
    if (V.aPoser) {
      const Ue = V.aPoser;
      ((V.aPoser = null),
        N(V, Ue, ae),
        (V.vto = Math.max(V.vto, 0.35)),
        (V.A = Math.min((Math.PI / 2) * (kr + (V.vto + V.vt0) / V.ts), Oe / he)),
        (V.y1 = ke + (V.ts * (V.vto - V.vt0)) / 2));
    }
    let $;
    if (V.appui) {
      const Ue = Math.max(0, V.ts - V.t),
        [Fe, at] = I(V),
        vt = V.vto + (de - at) * ct.croit,
        ft = V.y1 + (ke - Fe) * ct.croit + (de - at) * ct.croit * Ue;
      $ = Ue + (vt + Math.sqrt(Math.max(0, Pt(vt, 2) + 2 * kr * (ft - $e)))) / kr;
    } else $ = (de + Math.sqrt(Math.max(0, de * de + 2 * kr * (ke - $e)))) / kr;
    $ = Math.max(0, $);
    const be = (V.acc ??= [0, 0]),
      Ie = ee(Ce + De);
    for (const Ue of [0, 1]) be[Ue] += ((On((Ie[Ue] - K[Ue]) / (Ce + De), -6, 6) - be[Ue]) * k) / ct.lissp;
    const Ge = d(V.appui || V.dernier),
      We = V.ts + V.tf,
      Je = Math.PI * On((V.appui ? V.t : V.ts + V.t) / We, 0, 1),
      ze = ct.tour * Math.min(1, ne / 3),
      je = -Ge * ze * Math.cos(Je),
      nt = ((Ge * ze * Math.PI) / We) * Math.sin(Je);
    V.biais ??= 0;
    const xe = be[0] * Q[0] + be[1] * Q[1],
      Ye = be[0] * se[0] + be[1] * se[1],
      ce = On((Ye / kr) * ct.incl, -0.45, 0.45),
      _e = U.mul(U.axeAngle([Q[0], 0, Q[1]], -ce), U.mul(Jp(j + je), Zh(On(ct.pen + ct.penv * ne + ct.pena * xe, -0.2, 0.55) + V.biais)));
    {
      const Ue = U.tourner(me[h].r, zg),
        Fe = On(ct.pen + ct.penv * ne + ct.pena * xe, -0.2, 0.55) - Math.atan2(Ue[0] * Q[0] + Ue[2] * Q[1], Ue[1]);
      V.biais = On(V.biais + ct.it * Fe * k, -0.5, 0.3);
    }
    const ue = (su(B[0], [se[0], 0, se[1]]) + su(B[h], [se[0], 0, se[1]])) / 2;
    V.appui && V.t >= ct.tb && V.wEnvol !== void 0 && ((V.prise = (V.prise ?? 0) + (ue - V.wEnvol - (V.prise ?? 0)) * 0.4), (V.wEnvol = void 0));
    const we = V.appui ? -On(ct.antic * (V.prise ?? 0), -3, 3) * Yh((V.t / V.ts - 0.35) / 0.5) : 0,
      Qe = () => {
        const Ue = [0, 0, 0];
        for (const [at, vt] of [
          [0, 0.5],
          [h, 0.5],
        ]) {
          const ft = m(_e, me[at].r);
          for (let pt = 0; pt < 3; pt++)
            Ue[pt] += vt * ((pt === 1 ? ct.ky : ct.kt) * ft[pt] - (pt === 1 ? ct.dy : ct.dt) * (B[at][pt] - (pt === 1 ? nt : we * se[pt >> 1])));
        }
        const Fe = Math.hypot(...Ue);
        if (Fe > ct.rm) for (const at of [0, 1, 2]) Ue[at] *= ct.rm / Fe;
        return Ue;
      },
      Ze = p(V.appui || V.dernier),
      He = d(Ze);
    {
      const Ue = [Y[0] + K[0] * $, Y[2] + K[1] * $],
        Fe = (Math.PI / 2) * (kr + (De * kr) / Ce),
        at = ee(Ce + De).map((nn, Xt) => nn + Q[Xt] * (V.perte || 0) * ct.perteP),
        vt = (-He * ct.larg * kr * (Ce + De)) / $e / 2,
        ft = [at[0] + se[0] * vt, at[1] + se[1] * vt],
        pt = [0, 1].map((nn) => {
          const Xt = R(0, K[nn], 0, Ce, Fe, $e);
          return (ft[nn] - Xt[0]) / Xt[1] - (K[nn] * Ce) / 2;
        }),
        yt = (nn) => ((K[0] * nn[0] + K[1] * nn[1]) * Ce) / 2;
      let Bt = On(yt(Q) + (pt[0] * Q[0] + pt[1] * Q[1]) * ct.gain, ct.par, ct.pav),
        tn = On(yt(se) + (pt[0] * se[0] + pt[1] * se[1]) * ct.gainl, -ct.latM, ct.latM);
      {
        const nn = -He * 0.1 - (Ye / kr) * $e;
        He * (tn - nn) < 0 && (tn = nn);
      }
      const ln = Ue[0] + Q[0] * Bt + se[0] * tn,
        mn = Ue[1] + Q[1] * Bt + se[1] * tn;
      V.but = { x: ln, z: mn, y: i(ln, mn), cap: j, p: D(ln, mn, j) };
    }
    const fe = {};
    let Xe = null;
    for (const Ue of ["g", "d"]) {
      if (Ue === V.appui) continue;
      const Fe = (V.vol[Ue] ??= { t: 0, de: r(f(Ue)), t0: 0, cap: l(me[f(Ue)].r) }),
        at = Ue === Ze,
        vt = f(Ue),
        ft = b[Ue][2],
        pt = b[Ue][1];
      ((Fe.t += k), Fe.r !== void 0 && Fe.r < 0 && at && (Fe.r = Math.max(Fe.r, -0.06)));
      const yt = at ? $ : $ + Ce + De,
        Bt = (Fe.r = Math.max(
          -0.06,
          Fe.r === void 0 ? yt : Fe.r - k + (Fe.r > ct.fige || yt > 2 * ct.fige ? (yt - Fe.r + k) * Math.min(1, k / ct.suit) : 0),
        )),
        tn = Fe.t + Math.max(0.01, Bt),
        ln = Fe.t / tn,
        mn = at ? 0 : Ce + De,
        nn = Math.atan2(Math.sin(j - Fe.cap), Math.cos(j - Fe.cap)),
        Xt = Z.art[ft],
        Ln = g.vitessePoint(Z, pt, Xt),
        Sn = (Rt) => {
          const Ot = On(Rt / tn, 0, 1);
          return (
            (Ot < ct.tp ? Fe.t0 + (ct.tM - Fe.t0) * Yh(Ot / ct.tp) : ct.tM + (ct.tA - ct.tM) * Yh((Ot - ct.tp) / (ct.tq - ct.tp))) - V.but.p * Ot
          );
        };
      (Fe.r > ct.fige || !Fe.but) && (Fe.but = [V.but.x + K[0] * mn, V.but.z + K[1] * mn]);
      const [hn, Me] = Fe.but,
        Te = i(hn, Me),
        G = C([hn, Te + o, Me], -V.but.p, j),
        pe = (Fe.p ??= Xt),
        ve = (Fe.v ??= Ln),
        X = (Fe.a ??= [0, 0, 0]),
        re = Bt,
        F = Bt - ct.tot,
        J = ct.mi * tn - Fe.t,
        ge = J > 0.05,
        Se = Math.max(Te, i(Y[0], Y[2])) + 0.08 + Math.min(ct.arcM, ct.arc + ct.arcv * ne),
        Re = (Rt, Ot, Ut, Nt, kt, lt, bt) =>
          bt < 0.04
            ? ((On(ct.wf * ct.wf * (Nt - kt * bt - Rt) + 2 * ct.wf * (kt - Ot), -ct.am, ct.am) - Ut) / k) * 0.6
            : (60 * (Nt - Rt)) / (t.appuis ? bt * bt * bt : Pt(bt, 3)) -
              (36 * Ot + 24 * kt) / (t.appuis ? bt * bt : Pt(bt, 2)) -
              (9 * Ut - 3 * lt) / bt,
        Ve = (Rt, Ot) => Rt[0] * Ot[0] + Rt[2] * Ot[1],
        et = ln < ct.ou1,
        tt = Math.max(0.07, 0.35 * tn - Fe.t),
        rt = ((Rt) => (V.appui ? d(Ue) * Math.max(d(Ue) * Rt, d(Ue) * (V.P.x * se[0] + V.P.z * se[1]) + ct.frole) : Rt))(
          H[0] * se[0] + H[2] * se[1] + d(Ue) * ct.passe - Math.tan(ce) * 0.7,
        ),
        ut = K[0] * se[0] + K[1] * se[1],
        dt = Re(Ve(pe, Q), Ve(ve, Q), Ve(X, Q), Ve(G, Q), 0, 0, F),
        it = et ? Re(Ve(pe, se), Ve(ve, se), Ve(X, se), rt + ut * tt, ut, 0, tt) : Re(Ve(pe, se), Ve(ve, se), Ve(X, se), Ve(G, se), 0, 0, F),
        st = [
          Q[0] * dt + se[0] * it,
          ge ? Re(pe[1], ve[1], X[1], Se, 0, -ct.ah, J) : Re(pe[1], ve[1], X[1], G[1], -ct.vd, 0, re),
          Q[1] * dt + se[1] * it,
        ],
        gt = [0, 1, 2].map((Rt) => On(X[Rt] + (st[Rt] * k) / 2, -ct.am, ct.am)),
        Mt = [0, 1, 2].map((Rt) => pe[Rt] - Xt[Rt]);
      let ht = [0, 1, 2].map((Rt) => gt[Rt] + ct.kf * Mt[Rt] + ct.df * (ve[Rt] - Ln[Rt]));
      const _t = Math.hypot(...ht);
      (_t > ct.am && (ht = ht.map((Rt) => (Rt * ct.am) / _t)),
        (Fe.p = pe.map((Rt, Ot) => Rt + ve[Ot] * k + (gt[Ot] * k * k) / 2)),
        (Fe.v = ve.map((Rt, Ot) => Rt + gt[Ot] * k)),
        (Fe.a = X.map((Rt, Ot) => On(Rt + st[Ot] * k, -ct.am, ct.am))));
      {
        const Rt = Math.hypot(...Mt);
        Rt > 0.08 && (Fe.p = Fe.p.map((Ot, Ut) => Ot - Mt[Ut] * (1 - 0.08 / Rt)));
      }
      const Et = { U: ln, tan: Sn(Fe.t) };
      fe[Ue] = { cheville: ht, pied: [0, 0, 0], vrille: x(Z, Ue, M(j + Math.PI / 2)) };
      const mt = Fe.cap + nn * Math.min(1, (Fe.t + ct.av) / tn),
        Ct = Math.min(Sn(Fe.t + ct.av), Math.asin(On((Xt[1] + (Ln[1] * ct.av) / 2 - i(Xt[0], Xt[2]) - 0.045 - ct.garde) / 0.16, 0, 1))),
        St = S({ x: Xt[0], y: Xt[1], z: Xt[2], cap: mt }, 0);
      (t.jambeSouple(Ue, 1),
        t.jambeVers(Ue, [St[0], Xt[1] - 0.045, St[2]], W, H[1], Ct, mt),
        T(Z, Ue, Ct, mt, ct.av),
        t.frotter(vt, at && Et.U > 0.7 ? 1.2 : 0.15),
        !V.appui && A(vt) < (at ? (de > ct.vpose ? 0.002 : 0.015) : 0.01) && (at ? Et.U > 0.6 : V.t > 0.16 && !Xe) && (Xe = Ue),
        globalThis.TR &&
          globalThis.TR.push(
            `${Ue} U${Et.U.toFixed(2)} ecart ${Mt.map((Rt) => (100 * Rt).toFixed(0))} cm acc ${_t.toFixed(0)} r${Bt.toFixed(2)} plan y ${pe[1].toFixed(2)} vy ${ve[1].toFixed(1)} ay ${gt[1].toFixed(0)} monte ${ge ? 1 : 0} Ta ${J.toFixed(2)}`,
          ));
    }
    if (V.appui) {
      const Ue = V.P,
        Fe = b[V.appui][2],
        at = b[V.appui][1],
        vt = A(Fe) < 0.03,
        ft = On(V.t / V.ts, 0, 1),
        pt = V.A,
        yt = M(Ue.cap),
        Bt = y(Ue.cap),
        [tn, ln] = I(V);
      let mn = he * (pt * Math.sin(Math.PI * ft) + (ct.kh * (tn - ke) + ct.dh * (ln - de)) * Math.min(1, 4 * ft) * Math.min(1, 5 * (1 - ft)));
      mn = vt ? On(mn, 0, Oe * (0.5 + 0.5 * e.jambes[V.appui])) : 0;
      const nn = U.tourner(Jp(Ue.cap), Zp),
        Xt = (Re) => {
          const Ve = U.tourner(me[Fe].r, [0, -o, Re]),
            et = me[Fe].p;
          return et[1] + Ve[1] - i(et[0] + Ve[0], et[2] + Ve[2]);
        },
        Ln = Math.asin(On((Xt(-Ns) - Xt(Ns)) / (2 * Ns), -1, 1)),
        Sn = [Ue.x, Ue.y, Ue.z],
        hn = z(Z, V.appui),
        Me = M(j + Math.PI / 2);
      V.pointe =
        V.t > 0.04 &&
        (V.pointe || (Y[0] - Ue.x) * Q[0] + (Y[2] - Ue.z) * Q[1] > ct.devance) &&
        (V.pointe
          ? hn.a < ct.gn + 0.15 || hn.v < -2 || Ln > 0.05
          : hn.a + (ye[0] * K[0] + ye[1] * K[1] < 0 ? ct.gavF : ct.gav) * hn.v < ct.gn && hn.v < 0.5);
      const Te = V.pointe;
      V.leve = Math.max(0, Ln);
      const G = U.tourner(me[Fe].r, [0, -0.015, ct.bord - 0.005]),
        pe = [me[Fe].p[0] + G[0], Ue.y, me[Fe].p[2] + G[2]],
        ve = (pe[0] - Ue.x) * yt[0] + (pe[2] - Ue.z) * yt[1];
      fe[V.appui] = {
        cheville: [0, 0, 0],
        pied: [0, 0, 0],
        vrille: x(Z, V.appui, Me),
        pointe: Te ? { lat: nn, ra: Jh(Z.art[Fe], pe), genou: On(ct.kg * (ct.gn - hn.a) - ct.dg * hn.v, -ct.am, ct.am) } : null,
      };
      const X = g.systeme(Z, fe, Sn),
        re = g.enLair(X) || [0, -kr, 0, 0, 0, 0];
      let F = re,
        J = null;
      if (mn > 30) {
        const Re = Qe(),
          Ve = Math.min(1, (1.5 * mn) / (he * kr)),
          et = [0, 1, 2].map((it) => re[3 + it] + Ve * (Re[it] * Math.min(1, e.tonus * 5) - re[3 + it])),
          tt = Math.max(0.5, Y[1] - Ue.y),
          rt = [Y[0] - Ue.x, Y[2] - Ue.z],
          ut = [0, 1].map((it) => {
            const st = R(rt[it], K[it], V.t, V.ts, pt, tt),
              gt = Math.abs(st[1]) > 0.02 ? On((V.vT[it] - st[0]) / st[1], -0.4, 0.4) : 0;
            return (mn * (rt[it] - gt)) / tt;
          }),
          dt = (it, st) => {
            const gt = it * yt[0] + st * yt[1],
              Mt = it * Bt[0] + st * Bt[1],
              ht = Te || Ln > ct.colle ? ve : On(gt, ve - ct.bord - ct.sem, ve - ct.bord + ct.sem + 0.01),
              _t = On(Mt, -ct.seml, ct.seml);
            return [yt[0] * ht + Bt[0] * _t, yt[1] * ht + Bt[1] * _t];
          };
        ((J = g.enAppui(X, { rot: et, f: [ut[0], mn, ut[1]] }, dt, t.adherence(Ue.x, Ue.z) * 0.9, ct.pivot)), J && (F = J.x));
      }
      const ge = g.accelerations(Z, F, fe),
        Se = g.appliquer(Z, ge, V.appui, J && { p: [Ue.x + J.r[0], Ue.y, Ue.z + J.r[2]], F: J.F, pivot: J.pivot });
      (g.appliquer(Z, ge, p(V.appui)),
        (V.x = F),
        globalThis.TR && (V.al = [Fe, at, b[V.appui][0]].map((Re) => ge.al[Re][0])),
        (V.force = J ? { F: J.F, p: J.r, part: Se, glisse: J.glisse, x: F } : null),
        globalThis.TR &&
          globalThis.TR.push(
            `fy${mn.toFixed(0)} F${J ? J.F.map((Re) => Re.toFixed(0)) : "-"} p ${J ? (J.r[0] * yt[0] + J.r[2] * yt[1]).toFixed(2) : ""} part ${Se.toFixed(2)} genou ${hn.a.toFixed(2)}${Te ? "^" : ""} talon ${Ln.toFixed(2)} x ${F.map((Re) => Re.toFixed(0))}`,
          ),
        t.chevilleFerme(V.appui, ct.kC),
        t.jambeVers(V.appui, S(Ue, V.leve), W, H[1], V.leve - Ue.p, Ue.cap),
        T(Z, V.appui, V.leve - Ue.p, Ue.cap, 0),
        t.frotter(Fe, 1.2),
        (V.t >= V.ts || (!vt && V.t > 0.05) || (ct.decolle && V.pointe && hn.a < ct.decolle && de > ct.decolleV)) &&
          ((V.wEnvol = ue),
          (V.dernier = V.appui),
          (V.vol[V.appui] = { t: 0, de: r(Fe), t0: Math.max(0, Ln), cap: Ue.cap }),
          (V.appui = null),
          (V.t = 0),
          (V.force = null)));
    } else {
      const Ue = g.systeme(Z, fe, Y),
        Fe = p(Ze),
        at = V.vol[Fe];
      let vt = g.enLair(Ue);
      if (vt && fe[Fe] && ct.volT < 1) {
        const ft = fe[Fe].cheville,
          pt = ft[0] * Q[0] + ft[2] * Q[1],
          yt = (ln) => ln[3] * se[0] + ln[5] * se[1],
          Bt = { ...fe, [Fe]: { ...fe[Fe], cheville: [ft[0] - Q[0] * pt, ft[1], ft[2] - Q[1] * pt] } },
          tn = pt > 0 && g.enLair(g.autrement(Z, Ue, Bt, Y));
        if (tn) {
          const ln = Qe(),
            mn = ct.volK * (ln[0] * se[0] + ln[2] * se[1]),
            nn = yt(vt),
            Xt = yt(tn),
            Ln = nn > mn && nn - Xt > 1 ? On((mn - Xt) / (nn - Xt), ct.volT, 1) : 1;
          if (Ln < 1) {
            for (const Sn of [0, 2]) ft[Sn] -= Q[Sn >> 1] * pt * (1 - Ln);
            ((vt = vt.map((Sn, hn) => tn[hn] + Ln * (Sn - tn[hn]))),
              at && ((at.p = Z.art[b[Fe][2]]), (at.v = g.vitessePoint(Z, b[Fe][1], at.p)), (at.a = ft.slice())));
          }
        }
      }
      if (vt) {
        V.x = vt;
        const ft = g.accelerations(Z, vt, fe);
        for (const pt of ["g", "d"]) g.appliquer(Z, ft, pt);
      }
    }
    return (globalThis.TR && Xe && (globalThis.RR = V.vol[Xe].r), Xe && N(V, Xe, ae), t.appliquer(), (V.vit = ne), Xe);
  }
  function N(k, W, { vd: V, y: oe, vy: j, vit: te, v: Z, dcb: me, yP: B, cible: Y, c: H, f: K, n: ne, Fmax: Q }) {
    const se = r(f(W)),
      he = l(e.lire()[f(W)].r),
      Ee = u;
    ((k.appui = W),
      (k.t = 0),
      (k.leve = 0),
      (k.P = { x: se[0], z: se[2], y: i(se[0], se[2]), cap: he, p: D(se[0], se[2], he) }),
      (k.plante = [se[0], k.P.y + o, se[2]]),
      (k.vol[W] = null));
    const Ae = (k.P.x - H[0]) * K[0] + (k.P.z - H[2]) * K[1];
    ((k.ts = Math.max(0.1, Math.min(v(te), (ct.xf + Ae) / Math.max(0.6, te)))),
      (k.tf = Math.max(0.02, Math.min(L(te), k.ts * (Q / ((Math.PI / 2) * Ee * kr) - 1)))),
      (k.y0 = oe),
      (k.vt0 = Math.max(-ct.monteP, -j)));
    const le = (kr * k.tf) / 2,
      Pe = (kr * k.ts) / (2 * le);
    ((k.vto = On(le + ((k.vt0 - le) * Pe) / (1 + Pe) + ((B - oe) / k.ts) * 0.8, 0.02, 1.6)),
      (k.A = Math.min((Math.PI / 2) * (kr + (k.vto + k.vt0) / k.ts), Q / Ee)),
      (k.y1 = oe + (k.ts * (k.vto - k.vt0)) / 2));
    {
      const Oe = V[0] * K[0] + V[1] * K[1],
        ye = Oe - (Z[0] * K[0] + Z[1] * K[1]),
        Le = ye < -0.2 || Oe < (k.ordre ?? 0) - 0.1;
      ((k.ordre = Oe), (k.perte = On((k.perte || 0) + ct.perte * ye, -0.5, Le ? 0 : ct.perteM)));
    }
    const ke = Y(k.ts + k.tf);
    for (const Oe of [0, 1]) ke[Oe] += K[Oe] * (k.perte || 0);
    const de = (-d(W) * ct.larg * kr * (k.ts + k.tf)) / B / 2;
    ((k.vT = [ke[0] + ne[0] * de, ke[1] + ne[1] * de]), (k.foulees = (k.foulees || 0) + 1));
  }
  function q(k = null) {
    const W = r(s),
      V = r(a),
      oe = r(0),
      j = e.lire(),
      te = M(l(j[0].r)),
      Z = (H) => (H[0] - oe[0]) * te[0] + (H[2] - oe[2]) * te[1],
      me = k || (Z(W) > Z(V) ? "g" : "d"),
      B = me === "g" ? W : V,
      Y = p(me);
    return {
      appui: me,
      aPoser: me,
      dernier: Y,
      plante: [B[0], i(B[0], B[2]) + o, B[2]],
      t: 0,
      ts: 0.22,
      tf: 0.05,
      leve: 0,
      vto: 0.3,
      y1: 0,
      vol: { [Y]: { t: k ? 0.1 : 0, de: r(f(Y)), t0: k ? 0.5 : 0, cap: l(j[f(Y)].r) } },
    };
  }
  return { avancer: O, debut: q, finir: P };
}
var xo = [1, 0, 0],
  na = [0, 0, 1],
  or = [0, 1, 0],
  lr = 9.81,
  Qt = (e, t, n) => Math.max(t, Math.min(n, e)),
  Bi = (e) => ((e = Qt(e, 0, 1)), e * e * (3 - 2 * e)),
  xt = (e) => U.axeAngle(xo, e),
  cr = (e) => U.axeAngle(na, e),
  gl = (e) => ({ ...e("g", 1), ...e("d", -1) }),
  Qh = {
    assis: {
      duree: 0.4,
      h: 0.17,
      large: 0.8,
      bassin: -0.45,
      pose: {
        ventre: xt(0.4),
        torse: xt(0.4),
        tete: xt(0.3),
        ...gl((e, t) => ({
          ["cuisse_" + e]: U.mul(xt(-1.15), cr(0.08 * t)),
          ["tibia_" + e]: xt(1.9),
          ["pied_" + e]: xt(-0.2),
          ["bras_" + e]: U.mul(xt(0.7), cr(0.45 * t)),
          ["avantbras_" + e]: xt(-0.25),
        })),
      },
    },
    quatrePattes: {
      duree: 0.42,
      h: 0.5,
      bassin: 1.3,
      pose: {
        ventre: xt(0.1),
        torse: xt(0.05),
        tete: xt(-0.5),
        ...gl((e, t) => ({
          ["cuisse_" + e]: U.mul(xt(-1.3), cr(0.06 * t)),
          ["tibia_" + e]: xt(1.6),
          ["pied_" + e]: xt(0.2),
          ["bras_" + e]: U.mul(xt(-1.45), cr(0.12 * t)),
          ["avantbras_" + e]: xt(-0.15),
        })),
      },
    },
    rouler: { duree: 0.5, h: 0.14, bassin: Math.PI / 2, rouler: !0, pose: {} },
    aGenoux: {
      duree: 0.38,
      h: 0.53,
      bassin: 0.1,
      droit: ["g", "d"],
      pose: {
        ventre: xt(0.1),
        torse: xt(0.1),
        tete: xt(-0.2),
        ...gl((e, t) => ({
          ["cuisse_" + e]: xt(0),
          ["tibia_" + e]: xt(1.6),
          ["pied_" + e]: xt(0.45),
          ["bras_" + e]: U.mul(xt(-0.5), cr(0.2 * t)),
          ["avantbras_" + e]: xt(-0.5),
        })),
      },
    },
    genou: {
      duree: 0.34,
      h: 0.57,
      bassin: 0.2,
      pied: 0.36,
      droit: ["d"],
      pose: {
        ventre: xt(0.15),
        torse: xt(0.15),
        tete: xt(-0.2),
        cuisse_g: U.mul(xt(-1.35), cr(0.1)),
        tibia_g: xt(1.4),
        pied_g: xt(0),
        tibia_d: xt(1.6),
        pied_d: xt(0.3),
        bras_g: xt(-0.9),
        avantbras_g: xt(-0.6),
        bras_d: U.mul(xt(-0.4), cr(-0.2)),
        avantbras_d: xt(-0.4),
      },
    },
    lever: { duree: 0.36, h: 0.93, bassin: 0.12, debout: !0, pose: {} },
    accroupi: {
      duree: 0.42,
      h: 0.5,
      bassin: 0.5,
      pose: {
        ventre: xt(0.3),
        torse: xt(0.3),
        tete: xt(-0.4),
        ...gl((e, t) => ({
          ["cuisse_" + e]: U.mul(xt(-1.35), cr(0.08 * t)),
          ["tibia_" + e]: xt(1.95),
          ["pied_" + e]: xt(-0.6),
          ["bras_" + e]: xt(-0.7),
          ["avantbras_" + e]: xt(-0.7),
        })),
      },
    },
  },
  Nr = {
    quatrePattes: 0.374,
    aGenoux: 0.352,
    genou: 0.397,
    lever: 0.268,
    passeAvant: 0.2,
    passeLarge: 0.12,
    passeLeve: 0.3,
    arriere: 0.112,
    poids: 0.91,
    pli: 3,
    sansBras: 2.5,
    calme: 0.497,
    droit: 1.92,
    tourne: 6.67,
    pousse: 280,
    devant: 0.751,
    attente: 1.14,
    reste: [400, 120],
    seul: !0,
    restant: null,
  };
function L3(e, t) {
  const { monde: n, S: r, corps: i, anat: s, lireP: a, lireV: o, sol: l, capCourant: u, masseTotale: f, iPg: p, iPd: d } = t,
    c = n.evenements,
    h = (G) => s.indice(G),
    g = { M: null, sol: 0, essais: 0, encore: 0 };
  e.reflexe = null;
  const b = (G) => Object.fromEntries(Object.entries(G).map(([pe, ve]) => [h(pe), ve])),
    M = () => {
      const G = [0, 0, 0],
        pe = [0, 0, 0];
      return (
        r.forEach((ve, X) => {
          const re = ve.masse / f,
            F = a(X),
            J = o(X);
          for (let ge = 0; ge < 3; ge++) ((G[ge] += F[ge] * re), (pe[ge] += J[ge] * re));
        }),
        { p: G, v: pe }
      );
    },
    y = () => ({ genre: "mannequin", entite: e.entite?.id, perso: e.nom });
  function m(G, pe = {}) {
    return (
      (g.M = { genre: G, t: 0, ...pe }),
      (g.M.id = c.publier("locomotion.debut", { source: y(), donnees: { genre: G, essai: G === "releve" ? ++g.essais : 1 } }).id),
      g.M
    );
  }
  function S(G) {
    const pe = g.M;
    if (pe) {
      g.M = null;
      for (const ve of ["g", "d"]) t.jambeSouple(ve, 1);
      for (const ve of [p, d]) t.frotter(ve, 1.2);
      ((e.reflexe = null),
        (e.reflexeVif = 1),
        e.assouplir(1),
        (g.encore = t.soutien && G === "debout" ? 2 : 0),
        g.encore || e.rassembler(0),
        c.publier("locomotion.fin", { source: y(), cause: pe.id, donnees: { genre: pe.genre, raison: G, duree: pe.t } }));
    }
  }
  const C = t.appuis ? t.appuis.RATTRAPAGE : { ecart: 0.3, vitesse: 0.6, dehors: 0.02, enPas: 0.25 },
    E = 0.7;
  let A = null;
  function D(G, pe) {
    ((e.surpris = Math.max(0, (e.surpris || 0) - pe)), A && Math.hypot(G.v[0] - A[0], G.v[2] - A[2]) > E && (e.surpris = e.reflexes), (A = G.v));
  }
  function v() {
    const G = e.marche;
    if (!G || G.attend || G.course || G.saut || G.nFinal || !(e.tonus > 0.2) || e.surpris > 0) return !1;
    const pe = U.tourner(e.lire()[t.anat.indice("torse")].r, or)[1];
    return (G.egare ?? 0) > 0.05 || (G.croise ?? 0) > 0.03 || pe < 0.8
      ? (e.suspendreMarche([G.dest[0], G.dest[1], { course: !!G.suspendue }]),
        t.freiner(null),
        c.publier("locomotion.rattrapage", { source: y(), donnees: { vitesse: Math.hypot(...o(0)) } }),
        !0)
      : !1;
  }
  function L(G) {
    if (t.appuis && v()) return;
    if (t.appuis) {
      if (
        (e.marche && !e.marche.attend && !(e.marche.nFinal && !e.marche.course)) ||
        (e.frein && !e.frein.installe && !(!e.frein.surpris && (e.frein.egare ?? 0) > 0.03)) ||
        e.surpris > 0 ||
        !(e.tonus > 0.2) ||
        Math.min(ye(p), ye(d)) > 0.12
      )
        return;
      const F = Math.sqrt(lr / 0.93),
        J = t.appuis.deborde(G.p[0] + G.v[0] / F, G.p[2] + G.v[2] / F),
        ge = (e.frein ?? e.marche)?.f,
        Se = ge && ge.t < ge.Td,
        Re = e.frein ?? e.marche;
      if (
        J <
        ((Re?.egare ?? 0) > 0.05
          ? 0
          : Se
            ? C.deuxPieds
            : e.frein?.f || e.marche || t.appuis.etat?.libre
              ? C.enPas
              : e.gestes?.h || t.appuis.etat?.vers
                ? C.enGeste
                : C.dehors)
      )
        return;
      if (e.marche && !e.marche.attend) {
        const Ve = e.marche;
        Ve.saut ? e.arreter() : e.suspendreMarche([Ve.dest[0], Ve.dest[1], { course: !!(Ve.course || Ve.suspendue) }]);
      }
      (t.freiner(null), c.publier("locomotion.rattrapage", { source: y(), donnees: { vitesse: Math.hypot(G.v[0], G.v[2]) } }));
      return;
    }
    if (e.marche || (e.frein && !e.frein.installe) || e.surpris > 0 || !(e.tonus > 0.2) || Math.min(ye(p), ye(d)) > 0.12) return;
    const pe = a(p),
      ve = a(d),
      X = Math.sqrt(lr / 0.95),
      re = Math.hypot(G.v[0], G.v[2]);
    re < C.vitesse ||
      Math.hypot(G.p[0] + G.v[0] / X - (pe[0] + ve[0]) / 2, G.p[2] + G.v[2] / X - (pe[2] + ve[2]) / 2) < C.ecart ||
      (t.freiner(re > 1.2 ? g.debutCourse(null, !0) : null), c.publier("locomotion.rattrapage", { source: y(), donnees: { vitesse: re } }));
  }
  const w = { seuil: 4, plein: 11, duree: 0.35, garde: 0.35 },
    R = [];
  let I = [];
  c.abonner("choc", (G) => {
    const pe = G.source,
      ve = G.cible;
    if (pe?.genre === "sol" || ve?.genre === "sol" || pe?.genre === "structure" || ve?.genre === "structure") return;
    const X = ve?.groupe === e.groupe ? ve : pe?.groupe === e.groupe ? pe : null;
    !X || G.donnees.impulsion < w.seuil || _(G, X === pe ? 1 : 2) > _(G, X === pe ? 2 : 1) || R.push([X.partie, G.donnees.impulsion]);
  });
  const _ = (G, pe) => Math.hypot(...G.donnees["v" + pe]);
  function P(G) {
    for (const [pe, ve] of R.splice(0)) {
      let X = [pe, r[pe].iParent, ...r.map((F, J) => J).filter((F) => r[F].iParent === pe)].filter((F) => F > 0),
        re = 1 - 0.95 * Math.min(1, ve / w.plein);
      if (t.appuis) {
        if (((X = X.filter((F) => /^(bras|avantbras|main|tete)/.test(r[F].nom))), !X.length)) continue;
        re = 1 - (1 - w.garde) * Math.min(1, ve / w.plein);
      }
      (e.relacherSousLeChoc(X, re), I.push({ zone: X, reste: w.duree }));
    }
    if (I.length) {
      for (const ve of I) ve.reste -= G;
      if (I.filter((ve) => ve.reste <= 0).length) {
        ((I = I.filter((ve) => ve.reste > 0)), e.relacherSousLeChoc(Object.keys(e.sonne).map(Number), 1));
        for (const ve of I) e.relacherSousLeChoc(ve.zone, 0.5);
      }
    }
  }
  function z(G, pe) {
    const ve = Math.hypot(pe[0], pe[2]) || 1,
      X = [pe[0] / ve, 0, pe[2] / ve],
      re = U.tourner(U.inv(G), X),
      F = re[2],
      J = {},
      ge = e.lire()[h("torse")].r;
    for (const [Se, Re] of [
      ["g", 1],
      ["d", -1],
    ]) {
      const Ve = U.tourner(ge, xo),
        et = [0, 1, 2].map((rt) => X[rt] * 0.9 + (rt === 1 ? -0.7 : 0) + Ve[rt] * 0.3 * Re),
        tt = U.tourner(
          U.inv(ge),
          et.map((rt) => rt / Math.hypot(...et)),
        );
      ((J[h("bras_" + Se)] = t.versDirection(tt)),
        (J[h("avantbras_" + Se)] = xt(-0.45)),
        (J[h("main_" + Se)] = xt(0)),
        (J[h("cuisse_" + Se)] = xt(F < 0 ? -0.7 : -0.25)),
        (J[h("tibia_" + Se)] = xt(0.7)));
    }
    ((J[h("tete")] = xt(F < 0 ? 0.55 : -0.45)),
      (J[h("ventre")] = xt(F < 0 ? 0.3 : 0.05)),
      (J[h("torse")] = xt(F < 0 ? 0.3 : 0)),
      (e.reflexe = J),
      (e.reflexeVif = 1.8));
  }
  const x = t.relevement ? 0.85 : 0.6,
    T = () => e.equilibre && !e.incapable && e.tonus > 0.12 && !(e.horsEquilibre > 0);
  function O(G, pe) {
    const ve = U.tourner(G, na),
      X = ve[1] > 0.15,
      re = Math.hypot(pe[0], pe[2]) > 0.2 ? Math.atan2(pe[0], pe[2]) : u(G),
      F =
        (Math.abs(pe[1]) > 0.8 ? u(G) : X && !t.soutien ? re + Math.PI : re) +
        (t.soutien ? [0, 0, 0, Math.PI / 2, -Math.PI / 2][g.essais % 5] : [0, 0, Math.PI / 2, -Math.PI / 2][g.essais % 4]);
    (m("releve", {
      cap: F,
      etapes: X
        ? t.soutien
          ? ["rouler", "quatrePattes", "aGenoux", "genou", "lever"]
          : ["assis", "accroupi", "lever"]
        : ["quatrePattes", "aGenoux", "genou", "lever"],
      k: 0,
      tk: 0,
      h0: a(0)[1] - l(a(0)[0], a(0)[2]),
      rot: G.slice(),
    }),
      e.rassembler(x),
      t.relevement && Y && ((g.M.seul = !0), t.lever.commencer(F)),
      t.soutien && !X && pe[1] > 0.55 && g.M.h0 > 0.36 && (g.M.k = g.M.etapes.indexOf("aGenoux")));
  }
  function N(G, pe, ve, X = !1, re = 5, F = 1) {
    const J = a(G),
      ge = o(G),
      Se = X ? [0, 0, 0] : o(0),
      Re = X ? re : Math.max(1, ve / 420),
      Ve = [0, 1, 2].map((rt) => Re * (700 * (pe[rt] - J[rt]) * (rt === 1 ? F : 1) - 35 * (ge[rt] - Se[rt]))),
      et = Math.hypot(...Ve),
      tt = ve * Math.max(e.tonus, g.M?.genre === "releve" ? x : 0);
    if (et > tt) for (let rt = 0; rt < 3; rt++) Ve[rt] *= tt / et;
    if (
      (t.pousser(G, Ve),
      t.pousser(
        0,
        Ve.map((rt) => -rt),
      ),
      g.M?.plan || e.marche?.course || e.frein?.course)
    ) {
      const rt = a(0),
        ut = [J[0] - rt[0], J[1] - rt[1], J[2] - rt[2]],
        dt = [ut[1] * Ve[2] - ut[2] * Ve[1], ut[2] * Ve[0] - ut[0] * Ve[2], ut[0] * Ve[1] - ut[1] * Ve[0]];
      for (const it of [0, 1, 2])
        t.tordre(
          it,
          dt.map((st) => -st / 3),
        );
    }
  }
  const q = () => {
    const G = t.centre(),
      pe = t.vitesseCentre(),
      ve = Math.sqrt(9.81 / Math.max(0.5, G[1] - l(G[0], G[2])));
    return Math.max(t.semelle(p), t.semelle(d)) < 0.03 && t.appuis.deborde(G[0] + pe[0] / ve, G[2] + pe[2] / ve) < 0.01;
  };
  function k(G, pe, ve) {
    const X = g.M,
      re = X.rampe ? t.relevement : t.lever;
    if (!T()) return (re.finir(), S("interrompu"), !0);
    for (const ge of [p, d]) t.frotter(ge, 1.2);
    if ((t.tenir(0), e.reste && !X.rampe)) {
      const ge = t.lever.etat?.etape;
      if (e.reste === "ventre" && ((ge === "pousser" && U.tourner(e.lire()[h("torse")].r, na)[1] < -0.75) || ge === "pied"))
        return (re.finir(), S("reste"), (e.pose_tenue = "ventre"), m("chute"), !0);
      e.reste === "quatre_pattes" && ge === "pied" && (t.lever.rester(!0), (e.pose_tenue = "quatre_pattes"));
    } else t.lever.etat?.tenu && (t.lever.rester(!1), (e.pose_tenue = null));
    const F = X.rampe ? null : (e.socle?.hisser() ?? null),
      J = re.avancer(
        G,
        X.rampe
          ? void 0
          : { aide: F?.oui ? F.lever : Nr.restant, vite: F?.oui ? F.vite : 1, compter: F?.oui ? (ge) => e.energie.compter("hisse", ge) : null },
      );
    if (((X.debout = J === "debout"), e.assouplir(1), J === "pret")) {
      const ge = re.cap;
      return (
        re.finir(),
        e.assouplir(1),
        e.rassembler(0),
        (e.pose[0] = U.axeAngle(or, ge)),
        t.debout(ge),
        (g.essais = 0),
        S("debout"),
        e.gestes.seRedresser(),
        !1
      );
    }
    if (J === "fini") return ((g.essais = 0), S("debout"), !1);
    if (J === "rate") return (re.finir(), S("rate"), !0);
    if (J === "dresse") {
      const ge = a(0);
      return (Object.assign(X, { seul: !1, cap: re.cap, etapes: ["genou", "lever"], k: 0, tk: 0, h0: ge[1] - l(ge[0], ge[2]), rot: pe.slice() }), !0);
    }
    return J === "soutien" ? ((e.porte = t.soutien.agir), !0) : !1;
  }
  const W = Nr.reste,
    V = 0.75,
    oe = { haut: 0.74, droit: 0.88, semelle: 0.03, sort: 0.01, pas: 0.2 },
    j = (G) => !!Qh[G.etapes[G.k]]?.debout;
  function te(G) {
    const pe = a(0),
      ve = pe[1] - l(pe[0], pe[2]),
      X = t.centre(),
      re = t.vitesseCentre(),
      F = 3.5;
    return (
      ve > oe.haut &&
      G[1] > oe.droit &&
      Math.max(t.semelle(p), t.semelle(d)) < oe.semelle &&
      t.appuis.deborde(X[0] + re[0] / F, X[2] + re[2] / F) < oe.sort
    );
  }
  const Z = { avant: 0.06, large: 0.08, leve: 0.12, vite: 7 };
  function me(G, pe) {
    const ve = e.lire(),
      X = [Math.sin(pe.cap), 0, Math.cos(pe.cap)],
      re = [X[2], 0, -X[0]];
    ((pe.bras ??= {}), (pe.mainsPosees = 0));
    for (const F of ["g", "d"]) {
      const J = F === "g" ? 1 : -1,
        ge = h("bras_" + F),
        Se = ve[ge],
        Re = U.tourner(Se.r, [0, r[ge].art.point[1] - r[ge].centre[1], 0]),
        Ve = [Se.p[0] + Re[0], Se.p[1] + Re[1], Se.p[2] + Re[2]],
        et = ve[h("main_" + F)].p,
        tt = Ve[0] + X[0] * Z.avant + re[0] * Z.large * J,
        rt = Ve[2] + X[2] * Z.avant + re[2] * Z.large * J,
        ut = Math.hypot(et[0] - tt, et[2] - rt),
        dt = l(tt, rt) + 0.015,
        it = ut < 0.16;
      it && et[1] - dt < 0.08 && pe.mainsPosees++;
      const st = it ? 0 : Math.min(1, ut / 0.3),
        gt = it ? 0 : 0.12 * st * J,
        Mt = [et[0] + (tt - et[0]) * (it ? 1 : 0.6) + re[0] * gt, dt + (it ? 0 : Z.leve * st), et[2] + (rt - et[2]) * (it ? 1 : 0.6) + re[2] * gt],
        ht = e.gestes.bras(F, { p: Mt, n: [0, -1, 0], z: X }, ve);
      for (const _t of ["bras_" + F, "avantbras_" + F, "main_" + F]) {
        const Et = h(_t);
        ((pe.bras[Et] = U.versAuPlus(pe.bras[Et] ?? e.reflexe[Et] ?? e.cible?.[Et] ?? ht[Et], ht[Et], Z.vite * G * e.vitesse)),
          (e.reflexe[Et] = pe.bras[Et]));
      }
    }
  }
  const B = new Set(["bras_g", "bras_d", "avantbras_g", "avantbras_d", "main_g", "main_d", "torse", "ventre"].map(h)),
    Y = Nr.seul,
    H = 2;
  function K(G, pe, ve, X, re) {
    const F = g.M,
      J = F.etapes[F.k],
      ge = a(0),
      Se = ge[1] - l(ge[0], ge[2]);
    if (J === "aGenoux" && F.tk > ve + 0.7 && pe > 0.9 && (F.repris ?? 0) < H)
      return ((F.repris = (F.repris ?? 0) + 1), F.k--, (F.tk = 0), (F.h0 = Se), !0);
    const Re = [Math.sin(F.cap), Math.cos(F.cap)],
      Ve = (a(p)[0] - ge[0]) * Re[0] + (a(p)[2] - ge[2]) * Re[1];
    return J === "genou" && F.tk > ve + 0.45 && (Ve < 0.18 || t.semelle(p) > 0.03) && (F.rate ?? 0) < 4
      ? ((F.rate = (F.rate ?? 0) + 1),
        (F.tk = 0),
        (F.h0 = Se),
        (F.allege = !1),
        t.jambeSouple("g", 1),
        (F.k = re[1] > 0.85 ? F.k : F.etapes.indexOf("aGenoux")),
        !0)
      : J === "lever" &&
          Se < 0.62 &&
          F.k >= 2 &&
          o(0)[1] < 0.1 &&
          F.tk > 0.3 &&
          Math.hypot(a(p)[0] - a(d)[0], a(p)[2] - a(d)[2]) > 1.12 &&
          (F.repris ?? 0) < 3
        ? ((F.repris = (F.repris ?? 0) + 1),
          (F.k = F.etapes.indexOf("aGenoux")),
          F.k < 0 && (F.k = 0),
          (F.tk = 0),
          (F.h0 = Se),
          (F.allege = !1),
          t.jambeSouple("g", 1),
          !0)
        : (J === "lever" || J === "genou" || J === "aGenoux") && F.tk > ve + 0.5 && re[1] < 0.35 && Se < 0.75 && g.essais < 12
          ? (t.soutien.finir(), S("rate"), !0)
          : !1;
  }
  const ne = { passe: [xt(-1.1), cr(0.55), xt(1.3)], vite: 4, fin: -0.45, max: 2.2 };
  function Q(G, pe, ve) {
    const X = g.M,
      re = U.tourner(pe, na),
      F = U.tourner(pe, xo);
    X.cote ??= F[1] < 0 ? 1 : -1;
    const J = X.cote,
      ge = J > 0 ? "d" : "g",
      Se = Math.hypot(ve[0], ve[2]) > 0.2 ? Math.atan2(ve[0], ve[2]) : X.cap;
    ((X.cap = Se),
      (e.reflexe = b({
        ventre: U.axeAngle(or, 0.35 * J),
        torse: U.axeAngle(or, 0.45 * J),
        tete: xt(-0.3),
        ["cuisse_" + ge]: U.mul(cr(0.5 * J), xt(-1.2)),
        ["tibia_" + ge]: xt(1.3),
        ["bras_" + ge]: U.mul(cr(0.5 * J), xt(-1.4)),
        ["avantbras_" + ge]: xt(-0.4),
        ["bras_" + (J > 0 ? "g" : "d")]: U.mul(xt(-0.5), cr(0.25 * J)),
        ["avantbras_" + (J > 0 ? "g" : "d")]: xt(-1.6),
      })),
      (e.reflexeVif = 1.2));
    const Re = U.mul(U.axeAngle(or, Se), xt(Math.PI / 2)),
      Ve = [Math.sin(Se), 0, Math.cos(Se)],
      et = U.mul(U.axeAngle(Ve, (-J * Math.PI) / 2), Re),
      tt = re[1] > 0.15 ? et : Re;
    ((X.rot = U.versAuPlus(X.rot, tt, ne.vite * G)), t.tenir(0));
    for (const dt of [p, d]) t.frotter(dt, 0.6);
    const rt = 250 * Math.max(e.tonus, x);
    (t.soutien.viser({
      force: [0, 0, 0],
      couple: (dt, it) => {
        const st = U.versVecteur(U.mul(X.rot, U.inv(dt))),
          gt = st.map((ht, _t) => 7 * (60 * ht - 12 * it[_t])),
          Mt = Math.hypot(...gt);
        return Mt > rt ? gt.map((ht) => (ht * rt) / Mt) : gt;
      },
      sans: null,
      leves: null,
    }),
      (e.porte = t.soutien.agir));
    const ut = t.soutien.etat?.manque;
    if (ut) {
      const dt = ut.slice(3),
        it = Math.hypot(...dt),
        st = Math.min(1, W[1] / (it || 1));
      for (const gt of [0, 1, 2])
        t.tordre(
          gt,
          dt.map((Mt) => (Mt * st) / 3),
        );
    }
    (re[1] < ne.fin || X.tk > ne.max) &&
      ((X.etapes = re[1] < 0.6 ? X.etapes : ["rouler", "assis", "accroupi", "lever"]),
      re[1] >= 0.6 && (X.cap = Se + Math.PI),
      (X.k = 1),
      (X.tk = 0),
      (X.rot = pe.slice()),
      (X.h0 = a(0)[1] - l(a(0)[0], a(0)[2])),
      (e.reflexe = null),
      Y && t.relevement && re[1] < 0.6 && ((X.seul = !0), t.lever.commencer(X.cap)));
  }
  function se(G, pe, ve) {
    const X = g.M;
    if (((X.tk += G), !T())) {
      (X.debout && e.gestes.finir(!0), S("interrompu"));
      return;
    }
    if (X.debout) {
      if (((X.td = (X.td ?? 0) + G), ve[1] < 0.5)) {
        (e.gestes.finir(!0), (X.debout = !1), S("rate"));
        return;
      }
      {
        const lt = t.centre(),
          bt = t.vitesseCentre();
        if (ve[1] > 0.8 && a(0)[1] - l(a(0)[0], a(0)[2]) > 0.72 && t.appuis.deborde(lt[0] + bt[0] / 3.3, lt[2] + bt[2] / 3.3) > 0.01) {
          (e.gestes.finir(!0), t.debout(X.cap), (g.essais = 0), S("debout"), t.freiner());
          return;
        }
      }
      if (((e.gestes.h ?? 1) > 0.92 && a(0)[1] - l(a(0)[0], a(0)[2]) > 0.84) || X.td > (t.appuis.aise(X.cap) ? 2.5 : 0.9)) {
        const lt = a(0)[1] - l(a(0)[0], a(0)[2]) < 0.84;
        if ((e.gestes.finir(!0), t.debout(X.cap), (g.essais = 0), S("debout"), lt || !t.appuis.aise(X.cap))) {
          const bt = t.centre();
          e.placer(bt[0], bt[2], X.cap);
        }
      }
      return;
    }
    if (t.soutien && j(X) && ve[1] > 0.88 && a(0)[1] - l(a(0)[0], a(0)[2]) > 0.8 && Math.min(t.semelle(p), t.semelle(d)) < 0.02) {
      const lt = t.centre(),
        bt = t.vitesseCentre(),
        jt = t.appuis.deborde(lt[0] + bt[0] / 3.3, lt[2] + bt[2] / 3.3);
      if (jt < oe.pas) {
        (t.soutien.finir(),
          t.jambeSouple("g", 1),
          t.debout(X.cap),
          t.tenir(0),
          (g.essais = 0),
          S("debout"),
          (jt > 0.005 || !t.appuis.aise(X.cap)) && t.freiner());
        return;
      }
    }
    if (t.soutien && ["lever", "accroupi", "genou"].includes(X.etapes[X.k]) && te(ve)) {
      (t.soutien.finir(), (e.reflexe = null), (e.reflexeVif = 1), e.assouplir(1), e.rassembler(0));
      for (const lt of [p, d]) t.frotter(lt, 1.2);
      (t.jambeSouple("g", 1), (e.pose[0] = U.axeAngle(or, X.cap)), t.debout(X.cap), t.tenir(0), e.gestes.redresser(), (X.debout = !0));
      return;
    }
    if (Qh[X.etapes[X.k]].rouler) return Q(G, pe, ve);
    const re = Math.max(e.tonus, x),
      F = Qh[X.etapes[X.k]],
      J = a(0),
      ge = o(0),
      Se = l(J[0], J[2]),
      Re = e.socle?.hisser() ?? null,
      Ve = ((t.soutien && Nr[X.etapes[X.k]]) || F.duree) / (Qt(e.vitesse * (0.45 + 0.55 * e.tonus), 0.3, 1.4) * (Re?.vite ?? 1)),
      et = Bi(X.tk / Ve);
    if (((e.reflexe = b(F.pose)), (e.reflexeVif = 1.2), t.soutien && F.pied)) {
      const lt = e.lire(),
        bt = lt[p],
        jt = [0, 1, 2].map(
          (xi) =>
            bt.p[xi] +
            U.tourner(
              bt.r,
              r[p].art.point.map((Pi, mr) => Pi - r[p].centre[mr]),
            )[xi],
        ),
        Ft = [Math.sin(X.cap), 0, Math.cos(X.cap)],
        Gt = [Ft[2], 0, -Ft[0]],
        sn = r[p].art.point[1] - r[p].centre[1] + t.PIED;
      (X.tk < G * 1.5 || !X.cheville0) && (X.cheville0 = jt);
      const bn = J[0] + Ft[0] * Nr.passeAvant + Gt[0] * Nr.passeLarge,
        Rn = J[2] + Ft[2] * Nr.passeAvant + Gt[2] * Nr.passeLarge,
        Jt = Qt(X.tk / Ve, 0, 1),
        Nn = Bi(Jt),
        Wn = l(bn, Rn) + sn,
        ar = [X.cheville0[0] + (bn - X.cheville0[0]) * Nn, X.cheville0[1] + (Wn - X.cheville0[1]) * Nn, X.cheville0[2] + (Rn - X.cheville0[2]) * Nn];
      ar[1] = Math.max(ar[1], Wn) + Nr.passeLeve * Pt(Math.sin(Math.PI * Jt), 0.8);
      const Jn = t.soutien.jambe(
        [{ p: J, r: pe }],
        "g",
        ar,
        [Ft[0] + Gt[0] * 0.25, 0.9, Ft[2] + Gt[2] * 0.25],
        U.mul(U.axeAngle(or, X.cap), xt(-0.5 * Math.sin(Math.PI * Jt))),
      );
      X.passe = Jn;
    }
    const tt = Math.atan2(ve[0] * Math.sin(X.cap) + ve[2] * Math.cos(X.cap), ve[1]);
    if (
      (t.soutien && (X.etapes[X.k] === "quatrePattes" || (X.etapes[X.k] === "aGenoux" && tt > 0.8)) && me(G, X), t.soutien && (F.pied || F.debout))
    ) {
      const lt = e.lire(),
        bt = h("cuisse_g"),
        jt = h("tibia_g");
      if (((e.reflexe[p] = Ii(r[p], U.mul(U.inv(lt[jt].r), U.axeAngle(or, X.cap)))), F.pied && X.passe))
        for (const Ft of [bt, jt, p]) e.reflexe[Ft] = X.passe[Ft];
      if (F.debout && X.etapes[X.k - 1] === "genou" && J[1] - Se < 0.86) {
        const Ft = U.tourner(
          lt[p].r,
          r[p].art.point.map((Rn, Jt) => Rn - r[p].centre[Jt]),
        );
        X.ancre ??= [lt[p].p[0] + Ft[0], l(lt[p].p[0], lt[p].p[2]) + r[p].art.point[1], lt[p].p[2] + Ft[2]];
        const Gt = [Math.sin(X.cap), 0, Math.cos(X.cap)],
          sn = Se + X.h0 + (F.h - X.h0) * et,
          bn = t.soutien.jambe(
            [{ p: [J[0] + ge[0] * 0.05, sn, J[2] + ge[2] * 0.05], r: pe }],
            "g",
            X.ancre,
            [Gt[0] * 0.7 + Gt[2] * 0.25, 1, Gt[2] * 0.7 - Gt[0] * 0.25],
            U.axeAngle(or, X.cap),
          );
        ((e.reflexe[bt] = bn[bt]), (e.reflexe[jt] = bn[jt]), (e.reflexe[p] = bn[p]));
      }
    }
    if (t.soutien && K(F, tt, Ve, pe, ve)) return;
    if (F.droit) for (const lt of F.droit) e.reflexe[h("cuisse_" + lt)] = xt(Qt(-tt + 0.6 * Qt((tt - F.bassin) * 2.5, 0, 1), -1.38, 0.3));
    const rt = U.tourner(e.lire()[h("torse")].r, [0, 1, 0]),
      ut = Math.atan2(rt[0] * Math.sin(X.cap) + rt[2] * Math.cos(X.cap), rt[1]),
      dt = t.soutien && X.etapes[X.k] === "aGenoux" && ut > 0.6 && ut - tt > Nr.pli,
      it = U.mul(U.axeAngle(or, X.cap), xt(F.bassin));
    dt || (X.rot = U.versAuPlus(X.rot, it, (t.soutien ? Nr.tourne : 4.2) * G * Qt(e.vitesse, 0.5, 1.3)));
    const st = !!t.soutien,
      gt = 1 + V * Math.min(2, g.essais - 1),
      Mt = (Re ? Re.max : W[0]) * gt;
    (st ? t.tenir(0) : t.tenir(250 * re), st || t.orienter(X.rot));
    for (const lt of [p, d]) t.frotter(lt, F.pied && lt === p ? (et > 0.85 ? 1.2 : 0.1) : (X.k > 0 && et > 0.6) || F.droit ? 1.2 : 0.25);
    (F.debout && X.allege && ((X.allege = !1), t.jambeSouple("g", 1)),
      F.pied && !X.allege && ((X.allege = !0), t.jambeSouple("g", t.soutien ? 1 : 0.4)));
    const ht = M(),
      _t = a(p),
      Et = a(d),
      mt = X.h0 + (F.h - X.h0) * et,
      Ct = t.soutien && F.debout && X.etapes[X.k - 1] === "genou" ? Nr.devant : 0.5,
      St = _t[0] * Ct + Et[0] * (1 - Ct),
      Rt = _t[2] * Ct + Et[2] * (1 - Ct),
      Ot = Qt(5e3 * (Se + mt - J[1]) - 700 * ge[1], -150, 760 * re);
    let Ut = 0,
      Nt = 0;
    if (F.pied) {
      const lt = [Math.sin(X.cap), Math.cos(X.cap)],
        bt = t.soutien ? 0.3 : F.pied,
        jt = J[0] + lt[0] * bt + lt[1] * 0.1,
        Ft = J[2] + lt[1] * bt - lt[0] * 0.1;
      N(p, [jt, l(jt, Ft) + t.PIED + 0.16 * Math.sin(Math.PI * et), Ft], 380);
    }
    if (F.droit) {
      const lt = F.droit.map((Wn) => a(h("tibia_" + Wn))),
        bt = F.droit.map((Wn) => U.tourner(e.lire()[h("tibia_" + Wn)].r, [0, 0.215, 0])),
        jt = lt.reduce((Wn, ar, Jn) => Wn + ar[0] + bt[Jn][0], 0) / lt.length,
        Ft = lt.reduce((Wn, ar, Jn) => Wn + ar[2] + bt[Jn][2], 0) / lt.length,
        Gt = t.soutien && F.pied,
        sn = Gt ? [jt - Math.sin(X.cap) * Nr.arriere, Ft - Math.cos(X.cap) * Nr.arriere] : [jt, Ft],
        bn = Gt ? J.map((Wn, ar) => Wn + (ht.p[ar] - Wn) * Nr.poids) : J,
        Rn = Gt ? ht.v : ge;
      ((Ut = 900 * (sn[0] - bn[0]) - 260 * Rn[0]), (Nt = 900 * (sn[1] - bn[2]) - 260 * Rn[2]));
      const Jt = Math.hypot(Ut, Nt),
        Nn = (t.soutien ? Nr.pousse : 220) * re;
      Jt > Nn && ((Ut *= Nn / Jt), (Nt *= Nn / Jt));
    } else if (X.etapes[X.k] === "accroupi" || F.debout) {
      ((Ut = 900 * (St - ht.p[0]) - 260 * ht.v[0]), (Nt = 900 * (Rt - ht.p[2]) - 260 * ht.v[2]));
      const lt = Math.hypot(Ut, Nt),
        bt = 260 * re;
      lt > bt && ((Ut *= bt / lt), (Nt *= bt / lt));
    }
    if (st) {
      const lt = t.soutien.etat?.manque,
        bt = 420 * re;
      if (
        (t.soutien.viser({
          force: [Ut, Ot, Nt],
          couple: (jt, Ft) => {
            const Gt = U.versVecteur(U.mul(X.rot, U.inv(jt))),
              sn = Gt.map((Rn, Jt) => 7 * (90 * Rn - 15 * Ft[Jt])),
              bn = Math.hypot(...sn);
            return bn > bt ? sn.map((Rn) => (Rn * bt) / bn) : sn;
          },
          sans: ((F.debout || F.pied) && ve[1] > 0.7) || (X.etapes[X.k] === "aGenoux" && X.tk > Nr.sansBras) ? B : null,
          leves: null,
        }),
        (e.porte = t.soutien.agir),
        lt && Mt)
      ) {
        const jt = lt.slice(0, 3),
          Ft = lt.slice(3),
          Gt = Math.hypot(...jt),
          sn = Math.hypot(...Ft),
          bn = Math.min(1, Mt / (Gt || 1)),
          Rn = Math.min(1, (W[1] * gt) / (sn || 1));
        (t.pousser(
          0,
          jt.map((Jt) => Jt * bn),
        ),
          Re?.oui && e.energie.compter("hisse", Gt * bn * G),
          (e.reste = Ft.map((Jt) => Jt * Rn)));
        for (const Jt of [0, 1, 2])
          t.tordre(
            Jt,
            Ft.map((Nn) => (Nn * Rn) / 3),
          );
      }
    } else t.pousser(0, [Ut, Ot, Nt]);
    const kt = (_t[0] - J[0]) * Math.sin(X.cap) + (_t[2] - J[2]) * Math.cos(X.cap);
    if (
      X.tk >= Ve * 1.1 &&
      ((Math.abs(tt - F.bassin) < (F.large || 0.35) &&
        (!F.pied || (kt > 0.18 && (!t.soutien || t.semelle(p) < 0.015))) &&
        (!t.soutien || X.etapes[X.k] !== "quatrePattes" || X.mainsPosees === 2) &&
        (!t.soutien || X.etapes[X.k] !== "aGenoux" || (Math.hypot(ht.v[0], ht.v[2]) < Nr.calme && ut < Nr.droit))) ||
        X.tk > Ve + (t.soutien ? Nr.attente : 1))
    )
      if (X.k < X.etapes.length - 1) (X.k++, (X.tk = 0), (X.ancre = null), (X.h0 = a(0)[1] - l(a(0)[0], a(0)[2])));
      else {
        if (t.appuis && ve[1] > 0.6 && X.tk < Ve + 2.5 && (!q() || (t.soutien && J[1] - Se < 0.7))) return;
        (t.debout(X.cap), S(ve[1] > 0.6 ? "debout" : "rate"), ve[1] > 0.6 && (g.essais = 0));
      }
  }
  ((e.commencerARelever = () => {
    (t.fini("remplacee"), g.M && S("au sol"));
    const G = e.lire()[0].r;
    O(G, U.tourner(G, or));
  }),
    (e.commencerA = (G) => {
      (e.commencerARelever(), t.lever.reprendreA(G));
    }),
    (e.essaiRamper = (G, pe, ve) => (
      t.fini("remplacee"),
      m("releve", { cap: G, etapes: ["genou", "lever"], k: 0, tk: 0, h0: 0.5, rot: U.axeAngle(or, G), seul: !0, rampe: !0 }),
      t.relevement.ramper(G, pe, ve),
      g.M.id
    )));
  const he = 0.97,
    Ee = 0.64,
    Ae = 1750;
  e.jambes = { g: 1, d: 1 };
  const le = () => (Ae * (0.6 + 0.4 * (e.force || 1)) * (0.35 + 0.65 * e.tonus) * (e.jambes.g + e.jambes.d)) / 2;
  e.detente ??= 1;
  const Pe = () => le() * e.detente;
  Object.assign(t, { forceJambes: le, semelle: (G) => ee(G) });
  const ke = r.map((G, pe) => pe).filter((G) => !/^(tibia|pied)/.test(r[G].nom)),
    de = ke.reduce((G, pe) => G + r[pe].masse, 0),
    Oe = (G) => {
      for (const pe of ke)
        t.pousser(
          pe,
          G.map((ve) => (ve * r[pe].masse) / de),
        );
    },
    ye = (G) => {
      const pe = a(G);
      return pe[1] - l(pe[0], pe[2]) - t.PIED;
    },
    Le = (G) => {
      const pe = e.lire()[G],
        ve = r[G].forme.t;
      let X = 9;
      for (const re of [1, -1])
        for (const F of [1, -1])
          for (const J of [1, -1]) {
            const ge = U.tourner(pe.r, [re * ve[0], F * ve[1], J * ve[2]]),
              Se = pe.p[1] + ge[1],
              Re = Se - l(pe.p[0] + ge[0], pe.p[2] + ge[2]);
            Re > -0.04 && (X = Math.min(X, Re));
          }
      return X < 9 ? X : Ce(G);
    },
    ee = (G) => (t.soutien ? Le(G) : Ce(G)),
    Ce = (G) => {
      const pe = e.lire()[G],
        ve = [xo, or, na].map((re) => Math.abs(U.tourner(pe.r, re)[1])),
        X = r[G].forme.t;
      return pe.p[1] - X[0] * ve[0] - X[1] * ve[1] - X[2] * ve[2] - l(pe.p[0], pe.p[2]);
    };
  function De(G, pe, ve, X = 0) {
    const re = Math.sqrt(Math.max(0, 2 * ((ve * (X ? ae : 1)) / f - lr) * (X ? 0.2 : he - Ee + 0.06)));
    if (!re) return null;
    const F = (Re) => (Re + Math.sqrt(Re * Re + 2 * lr * 0.14)) / lr;
    let J = Math.min(pe, re),
      ge = G / F(J);
    if (X) return { vx: Qt(ge, X * 0.5, X * 1.1), vy: J, vol: F(J) };
    for (; ge > J * 0.95 && J < re;) ((J = Math.min(re, J + 0.05)), (ge = G / F(J)));
    const Se = Math.hypot(ge * 0.8, J);
    return (Se > re && ((J *= re / Se), (ge *= re / Se)), { vx: ge, vy: J, vol: F(J) });
  }
  e.sauter = ({ vers: G = null, montee: pe = 2.4, vif: ve = !1, genre: X = "saut" } = {}) => {
    if (g.M || !e.debout || e.incapable || !e.equilibre) return null;
    const re = M(),
      F = G ? [G[0] - re.p[0], G[1] - re.p[2]] : [0, 0],
      J = Math.hypot(...F),
      ge = J > 0.02 ? [F[0] / J, F[1] / J] : [0, 0];
    t.fini("remplacee");
    const Se = De(J, pe, Pe());
    return Se
      ? m(X, { phase: "flexion", tp: 0, dir: ge, plan: Se, vif: ve, creux: ve ? 0.8 : Ee, cap: u(e.lire()[0].r), appuis: { g: a(p), d: a(d) } }).id
      : null;
  };
  const qe = {
    pousse: 0.3,
    replie: 0.4,
    monte: 1.3,
    vite: 5.4,
    cote: 4.2,
    arriere: 3.8,
    seul: 0.62,
    freine: 0.55,
    penche: 0.14,
    duree: 0.12,
    creux: 0.82,
    fente: 0.5,
    recul: 0.5,
    traine: 0.12,
    arret: 1,
    contre: 0.25,
    travers: 0.45,
    plusHaut: 0.6,
  };
  ((e.pretADasher = (G) => {
    const pe = M(),
      ve = pe.v[0] * G[0] + pe.v[2] * G[1],
      X = Math.hypot(pe.v[0] - ve * G[0], pe.v[2] - ve * G[1]),
      re = [pe.p[0] + pe.v[0] / 3.3, pe.p[2] + pe.v[2] / 3.3],
      F = t.appuis ? t.appuis.deborde(...re) : 0;
    return (
      ve > -qe.contre &&
      X < qe.travers &&
      (F < 0.06 || (ve > 0.3 && X < 0.25)) &&
      Math.min(ee(p), ee(d)) < 0.03 &&
      a(0)[1] - l(a(0)[0], a(0)[2]) > 0.78
    );
  }),
    (e.dasher = ({ dir: G, distance: pe = 2.4, enchaine: ve = !1, genre: X = "dash" }) => {
      if (g.M || !e.debout || e.incapable || !e.equilibre) return null;
      const re = u(e.lire()[0].r),
        F = G[0] * Math.sin(re) + G[1] * Math.cos(re),
        J = !!e.socle?.elancer(0.45, 1),
        ge =
          (F > 0.5 ? qe.vite : F < -0.5 ? qe.arriere * (J ? 1 : qe.seul) : qe.cote) *
          Qt(e.vitesse, 0.6, 1.2) *
          (0.35 + 0.65 * e.tonus) *
          (0.35 + 0.65 * Math.min(e.jambes.g, e.jambes.d)),
        Se = M(),
        Re = Math.max(
          ...[p, d].map((ut) => {
            const dt = a(ut);
            return (dt[0] - Se.p[0]) * G[0] + (dt[2] - Se.p[2]) * G[1];
          }),
        ),
        Ve = Qt((0.24 - Re) / 0.2, 0, 1),
        et = qe.monte + qe.plusHaut * Ve,
        tt = (et + Math.sqrt(Pt(et, 2) + 2 * lr * 0.14)) / lr,
        rt = Qt((pe - (ve ? 0.2 : qe.freine)) / (tt + 0.12), 1.2, ge * (1 - 0.3 * Ve));
      return (
        t.fini("remplacee"),
        m(X, {
          phase: "flexion",
          tp: 0,
          dir: G,
          plan: { vx: rt, vy: et, vol: tt },
          vif: !0,
          rase: !0,
          arriere: F < -0.5,
          creux: qe.creux,
          cap: re,
          appuis: { g: a(p), d: a(d) },
        }).id
      );
    }));
  const $e = { des: 1.9, lent: 0.7, vx: 1.4, vy: 1.7, devant: 0.3, derriere: 0.15 };
  g.sElancer = (G) => {
    if (!e.socle || g.M || G.elance || G.course?.foulees > 0 || G.saut || !e.debout || e.incapable || !e.equilibre || e.frein) return !1;
    const pe = a(0),
      ve = G.chemin[G.k] ?? G.dest,
      X = [ve[0] - pe[0], ve[1] - pe[2]],
      re = Math.hypot(...X);
    if (re < 2 || (G.reste ?? re) < 2.8) return !1;
    const F = [X[0] / re, X[1] / re],
      J = at(Math.atan2(F[0], F[1]), u(e.lire()[0].r)),
      ge = M();
    if (
      Math.abs(J) > $e.des &&
      !G.pivots &&
      Math.hypot(ge.v[0], ge.v[2]) < $e.lent &&
      Math.min(ee(p), ee(d)) < 0.02 &&
      Math.max(ee(p), ee(d)) < 0.03 &&
      t.appuis.deborde(ge.p[0] + ge.v[0] / 3.3, ge.p[2] + ge.v[2] / 3.3) < 0.03 &&
      !Fe(pe, F, 1)
    )
      return (
        (G.pivots = 1),
        (G.f = null),
        (G.course = null),
        (G.suspendue = !0),
        e.socle.elancer(0.4, 1),
        m("dash", {
          phase: "flexion",
          tp: 0,
          dir: F,
          plan: { vx: $e.vx, vy: $e.vy, vol: (2 * $e.vy) / lr },
          vif: !0,
          rase: !0,
          tour: !0,
          creux: qe.creux,
          cap: Math.atan2(F[0], F[1]),
          appuis: { g: a(p), d: a(d) },
        }),
        !0
      );
    if (Math.abs(at(Math.atan2(F[0], F[1]), u(e.lire()[0].r))) > (G.f ? 0.35 : ft + 0.3) || !e.pretADasher(F) || Fe(pe, F, 2)) return !1;
    if (G.f) {
      const et = M(),
        tt = et.v[0] * F[0] + et.v[2] * F[1];
      if (
        Math.hypot(et.v[0], et.v[2]) > (tt > 0 ? 0.5 + 0.6 * Math.min(1, tt) : 0.5) ||
        Math.hypot(et.v[0] - tt * F[0], et.v[2] - tt * F[1]) > 0.3 ||
        Math.max(ee(p), ee(d)) > 0.02 ||
        t.appuis.deborde(et.p[0] + et.v[0] / 3.3, et.p[2] + et.v[2] / 3.3) > (tt > 0.4 ? 0.12 : 0.02)
      )
        return !1;
    }
    ((G.elance = !0), e.socle.elancer(0.45, 1));
    const Re = Math.min(qe.vite * 0.62, e.vitesseCourse() * 0.8) * Qt(e.vitesse, 0.6, 1.2),
      Ve = qe.monte * 0.8;
    return (
      (G.course = null),
      (G.suspendue = !1),
      m("dash", {
        phase: "flexion",
        tp: 0,
        dir: F,
        plan: { vx: Re, vy: Ve, vol: 0.28 },
        vif: !0,
        rase: !0,
        versCourse: G,
        creux: qe.creux,
        cap: Math.atan2(F[0], F[1]),
        appuis: { g: a(p), d: a(d) },
      }),
      !0
    );
  };
  const ae = 1.35,
    $ = 0.26,
    be = { loin: 5.5, haut: 5.5 },
    Ie = 0.1,
    Ge = { vitesse: 2.2, bas: 0.74, duree: 0.22, avance: 0.1, trajet: 0.26 },
    We = 4,
    Je = 3.4,
    ze = 12;
  ((e.sauterEnCourant = ({ vers: G, montee: pe = 2.4, genre: ve = "saut", recul: X = 2.2 }) => {
    const re = a(0),
      F = [G[0] - re[0], G[1] - re[2]],
      J = Math.hypot(...F),
      ge = Math.max(0, 1 - 2.4 / (J || 1));
    return (
      e.allerVers(G[0], G[1], { course: !0, par: ge > 0.15 ? [re[0] + F[0] * ge, re[2] + F[1] * ge] : null, droit: !0 }),
      e.marche &&
        ((e.marche.course = g.debutCourse(null, !0)),
        (e.marche.saut = { vers: G, montee: Math.max(pe, Math.min(We, (lr * J) / (2 * e.vitesseCourse()))), genre: ve, deux: pe > Je ? X : 0 })),
      e.marche?.id ?? null
    );
  }),
    (e.sauterSurAppui = ({ appui: G, vers: pe, dessus: ve = !1, montee: X = ve ? 3.2 : 2.6 }) => {
      const [re, F] = G.point,
        [J, ge] = G.normale,
        Se = a(0),
        Re = Math.hypot(re - Se[0], F - Se[2]);
      return (
        e.allerVers(re + J * 0.3, F + ge * 0.3, { course: !0, par: Re > 2.6 ? [re + J * 2.1, F + ge * 2.1] : null, droit: !0 }),
        e.marche &&
          ((e.marche.course = g.debutCourse(null, !0)),
          (e.marche.saut = { vers: [re, F], montee: X, genre: "saut", mur: { ...G, vers: pe, dessus: ve } })),
        e.marche?.id ?? null
      );
    }));
  function je(G, pe) {
    const ve = G.saut;
    ((G.saut = null),
      t.fini("bloquee"),
      !ve.mur && Math.hypot(ve.vers[0] - pe.p[0], ve.vers[1] - pe.p[2]) < 2.4 && e.sauter({ vers: ve.vers, montee: ve.montee, genre: ve.genre }));
  }
  const nt = (G, pe) => (pe[0] - G.mur.point[0]) * G.mur.normale[0] + (pe[2] - G.mur.point[1]) * G.mur.normale[1];
  function xe(G, pe, ve, X) {
    const re = G.saut,
      F = Math.hypot(re.vers[0] - pe.p[0], re.vers[1] - pe.p[2]),
      J = pe.v[0] * ve[0] + pe.v[2] * ve[1],
      ge = De(F, re.montee, Pe(), Math.max(1.2, J));
    if (!ge) return !1;
    if (re.deux) {
      const et = J * (G.course.ts + G.course.tf);
      if ((F - re.deux - Ge.trajet * J < et * 2.6 && (G.course.bas = Ge.bas), F - et * 0.5 > re.deux + Ge.trajet * J)) return !1;
      const tt = X === "g" ? "d" : "g",
        rt = a(X === "g" ? p : d),
        ut = a(0),
        dt = X === "g" ? -1 : 1,
        it = ut[0] + ve[0] * J * Ge.avance + ve[1] * 0.11 * dt,
        st = ut[2] + ve[1] * J * Ge.avance - ve[0] * 0.11 * dt,
        gt = De(Math.max(0.8, F - Ge.trajet * J), re.montee, Pe());
      if (!gt) return !1;
      (t.fini("arrivee"),
        m(re.genre, {
          phase: "flexion",
          tp: 0,
          dir: ve,
          plan: gt,
          lance: J,
          vif: !1,
          creux: 0.68,
          b0: ut[1] - l(ut[0], ut[2]),
          cap: u(e.lire()[0].r),
          second: tt,
          de: a(tt === "g" ? p : d),
          appuis: { [X]: rt, [tt]: [it, l(it, st) + t.PIED, st] },
        }));
      for (const Mt of ["g", "d"]) t.jambeSouple(Mt, 0.04);
      return !0;
    }
    const Se = G.course,
      Re = J * (Se.ts + Se.tf),
      Ve = re.mur ? (ge.vy / lr) * J + 0.5 : ge.vol * J;
    if (F - Ve < Re * 2.6) {
      const et = Math.max(0.74, Math.min(Xe.bassin, he + 0.02 - (ge.vy * ge.vy) / (2 * Math.max(1, (Pe() * ae) / f - lr)))),
        tt = Se.bas !== void 0;
      if (((Se.bas = et), !tt && et < 0.88 && F - Re > 1.9)) return !1;
    }
    if (F - Re * 0.5 > Ve) {
      const et = Math.max(1, Math.round((F - Ve) / Re));
      return (et <= 4 && J > 1.5 && (Se.tf = Qt((F - Ve) / et / J - Se.ts, 0.02, 0.15)), !1);
    }
    return (
      re.mur && (ge.vx = Math.min(J, 3.2)),
      t.fini("arrivee"),
      m(re.genre, {
        phase: "impulsion",
        tp: 0,
        dir: ve,
        plan: ge,
        elan: J,
        vif: !1,
        creux: he,
        bas: a(0)[1],
        cap: u(e.lire()[0].r),
        pied: X,
        mur: re.mur || null,
        appuis: { g: a(p), d: a(d) },
      }),
      t.jambeSouple(X, 0.04),
      !0
    );
  }
  const Ye = (G, pe) => {
      ((G.phase = pe), (G.tp = 0));
    },
    ce = { vol: 0.66, tour: 0.21, arrivee: 0.14, frotte: 0.4 },
    _e = { flexion: [0.7, -0.3], impulsion: [-1.9, -0.5], vol: [-1.1, -0.7], mur: [-1.3, -0.7], reception: [-0.6, -0.8] };
  function ue(G, pe, ve, X) {
    const re = g.M,
      F = re.plan,
      J = a(0),
      ge = o(0),
      Se = l(J[0], J[2]),
      Re = Pe(),
      Ve = f * lr;
    re.tp += G;
    const [et, tt] = _e[re.phase],
      rt = U.tourner(U.inv(pe), [re.dir[0], 0, re.dir[1]]),
      ut = rt[2] * Math.min(1, F.vx / 2.5),
      dt = re.mur && !re.mur.fait ? 0.6 : 0.25;
    ((e.reflexe = b({
      bras_g: U.mul(xt(dt > 0.5 ? 0.1 : et), cr(dt)),
      bras_d: U.mul(xt(dt > 0.5 ? 0.1 : et), cr(-dt)),
      avantbras_g: xt(tt),
      avantbras_d: xt(tt),
      ventre: xt(re.phase === "flexion" ? 0.25 : 0.08),
      torse: xt(re.phase === "flexion" ? 0.25 : 0.08),
      tete: xt(-0.15),
    })),
      (e.reflexeVif = 1.6));
    const it = re.phase === "flexion" ? 0.3 : re.phase === "impulsion" ? 0.12 : 0.1,
      st = U.mul(U.axeAngle(or, re.cap), U.mul(xt(it + 0.1 * ut), cr(-0.12 * rt[0] * Math.min(1, F.vx / 2.5)))),
      gt = (ht) => [re.appuis[ht][0], l(re.appuis[ht][0], re.appuis[ht][2]) + t.PIED, re.appuis[ht][2]],
      Mt = (ht, _t = J[1]) => {
        for (const Et of ["g", "d"]) t.jambeVers(Et, ht(Et), pe, _t);
        t.appliquer();
      };
    if (re.phase === "flexion" && re.lance) {
      const ht = Qt(re.tp / Ge.duree, 0, 1),
        _t = Se + re.b0 + (re.creux - re.b0) * Bi(ht),
        Et = re.second === "g" ? p : d,
        mt = re.second === "g" ? d : p,
        Ct = re.appuis[re.second],
        St = Bi(Math.min(1, ht * 1.25)),
        Rt =
          ht < 0.95
            ? [
                re.de[0] + (Ct[0] - re.de[0]) * St,
                re.de[1] + (Ct[1] - re.de[1]) * St + 0.1 * Math.sin(Math.PI * St),
                re.de[2] + (Ct[2] - re.de[2]) * St,
              ]
            : Ct;
      (Mt((Ut) => (Ut === re.second ? Rt : gt(Ut)), Math.min(_t, J[1]) - 0.06),
        N(mt, gt(re.second === "g" ? "d" : "g"), (350 * Re) / Ae, !0, 1.6),
        N(Et, Rt, 420),
        t.tenir(250 * e.tonus),
        t.orienter(st));
      const Ot = f / 0.09;
      if (ee(mt) < 0.025 || ee(Et) < 0.025) {
        const Ut = Qt(f * (lr + 120 * (_t - J[1]) - 14 * ge[1]), 0, Re);
        let Nt = Ot * (F.vx * re.dir[0] - X.v[0]),
          kt = Ot * (F.vx * re.dir[1] - X.v[2]);
        const lt = Math.hypot(Nt, kt),
          bt = Math.min(t.adherence(J[0], J[2]) * Ut, 900 * e.tonus * e.detente);
        (lt > bt && ((Nt *= bt / lt), (kt *= bt / lt)), Oe([Nt, Ut, kt]));
        const jt = we(X);
        let Ft = -jt[0] / 0.05,
          Gt = -jt[2] / 0.05;
        const sn = Math.hypot(Ft, Gt),
          bn = Ut * Ie;
        sn > bn && ((Ft *= bn / sn), (Gt *= bn / sn));
        for (const Rn of [0, 1, 2]) t.tordre(Rn, [Ft / 3, 0, Gt / 3]);
      }
      if (ht >= 1) {
        ((re.bas = J[1] - Se), (re.appuis = { g: a(p), d: a(d) }));
        for (const Ut of ["g", "d"]) t.jambeSouple(Ut, 0.04);
        Ye(re, "impulsion");
      }
    } else if (re.phase === "flexion") {
      const ht = (re.rase ? qe.duree : re.vif ? 0.13 : 0.3) / Qt(e.vitesse, 0.4, 1.4),
        _t = Bi(re.tp / ht),
        Et = Se + (he - 0.02) + (re.creux - he) * _t;
      (t.tenir(250 * e.tonus), t.orienter(U.versAuPlus(He(pe), st, 0.5)), Mt(gt, Et - 0.04));
      const mt = a(p),
        Ct = a(d),
        St = re.rase ? qe.penche : 0.1 * Math.min(1, F.vx / 2),
        Rt = (mt[0] + Ct[0]) / 2 + re.dir[0] * St,
        Ot = (mt[2] + Ct[2]) / 2 + re.dir[1] * St;
      if (
        (Oe([
          Qt(1500 * (Rt - X.p[0]) - 420 * X.v[0], -220, 220),
          Qt(3500 * (Et - J[1]) - 500 * ge[1], -350, 500),
          Qt(1500 * (Ot - X.p[2]) - 420 * X.v[2], -220, 220),
        ]),
        re.tp >= ht)
      ) {
        re.bas = J[1] - Se;
        for (const Ut of ["g", "d"]) t.jambeSouple(Ut, 0.04 * Math.min(1, Ae / Re));
        Ye(re, "impulsion");
      }
    } else if (re.phase === "impulsion") {
      const ht = (Jt) => re.pied && Jt !== re.pied,
        _t = re.mur ? 0.45 : 0.3,
        Et = [J[0] + re.dir[0] * _t, J[1] - (re.mur ? 0.33 : 0.55), J[2] + re.dir[1] * _t],
        mt = Se + he + 0.05;
      Mt((Jt) => (ht(Jt) ? Et : gt(Jt)), Math.min(J[1] + 0.12, mt));
      const Ct = (Jt) => ee(Jt) < 0.025,
        St = re.pied ? Ct(re.pied === "g" ? p : d) : Ct(p) || Ct(d);
      for (const [Jt, Nn] of [
        ["g", p],
        ["d", d],
      ])
        (ht(Jt) || Ct(Nn)) && N(Nn, ht(Jt) ? Et : gt(Jt), ht(Jt) ? 350 : (350 * Re) / Ae, !ht(Jt), 1.6, 1 + 5 * Qt(2 - Re / Ae, 0, 1));
      const Rt = Math.max(0.02, mt - J[1]),
        Ot = Math.max(0, X.v[1]),
        Ut = Math.min((F.vy * F.vy - Ot * Ot) / (2 * Rt), (F.vy - X.v[1]) / G),
        Nt = Math.max(0.03, (2 * Rt) / Math.max(0.8, X.v[1] + F.vy)),
        kt = we(X),
        lt = Math.asin(Qt(ve[0] * re.dir[0] + ve[2] * re.dir[1], -1, 1)),
        bt = t.appuis && !re.rase && !re.vif ? Qt(F.vx / 1.5, 0, 1) : 0,
        jt = re.mur
          ? 12
          : re.elan
            ? 2
            : bt
              ? bt * Qt((ce.vol + lt - ce.arrivee) / (ce.tour * F.vol), 0, 9)
              : Math.min(2.6, F.vx / 1.9) * 12 * Math.min(1, 0.45 / F.vol),
        Ft = re.elan ? 0 : t.appuis && !re.rase && !re.vif ? 3 * (1 - bt) : 1,
        Gt = Math.max(G, Nt * 0.35),
        sn = jt * -re.dir[1] - Ft * Math.cos(re.cap) - kt[0],
        bn = jt * re.dir[0] + Ft * Math.sin(re.cap) - kt[2];
      if (
        (t.tenir(250 * e.tonus * Qt(((F.vy - X.v[1]) / F.vy) * 2, 0, 1)),
        t.orienter(U.mul(U.axeAngle(xo, Qt(sn * 0.06, -0.7, 0.7)), U.mul(U.axeAngle(na, Qt(bn * 0.06, -0.7, 0.7)), st))),
        St)
      ) {
        let Jt = Qt(f * (Ut + lr), 0, Re * (re.elan ? ae : 1)),
          Nn = (f * (F.vx * re.dir[0] - X.v[0])) / Nt,
          Wn = (f * (F.vx * re.dir[1] - X.v[2])) / Nt;
        const ar = Math.hypot(Nn, Wn),
          Jn = Math.min(t.adherence(J[0], J[2]) * Jt, 900 * e.tonus * e.detente);
        (ar > Jn && ((Nn *= Jn / ar), (Wn *= Jn / ar)), Oe([Nn, Jt, Wn]), e.energie && e.energie.compter("ancre", e.energie.ancre() * G));
        let xi = sn / Gt,
          Pi = bn / Gt;
        const mr = Math.hypot(xi, Pi),
          Ri = Jt * Ie,
          Ci = t.appuis && !re.rase && !re.vif && !re.mur && !re.elan ? Math.min(ar, Jn) * (X.p[1] - Se) * ce.frotte : 0,
          fi = -xi * re.dir[1] + Pi * re.dir[0] > 0 ? Ri + Ci : Ri;
        mr > fi && ((xi *= fi / mr), (Pi *= fi / mr));
        const zi = u(pe),
          ri = Math.atan2(Math.sin(re.cap - zi), Math.cos(re.cap - zi)),
          Bp = Qt((5 * ri - kt[1]) / Gt, -Ri * 0.6, Ri * 0.6);
        for (const kp of [0, 1, 2]) t.tordre(kp, [xi / 3, Bp / 3, Pi / 3]);
      }
      const Rn = re.rase
        ? Math.min(
            ...[p, d]
              .filter((Jt) => Ct(Jt))
              .map((Jt) => {
                const Nn = a(Jt);
                return (X.p[0] - Nn[0]) * re.dir[0] + (X.p[2] - Nn[2]) * re.dir[1];
              }),
            9,
          )
        : 0;
      if (
        (re.rase ? Rn > qe.pousse || (X.v[1] >= F.vy - 0.05 && Math.hypot(X.v[0], X.v[2]) > 0.95 * F.vx) : X.v[1] >= F.vy - 0.05) ||
        J[1] >= Se + he + (re.elan ? 0.12 : 0.05) ||
        !St ||
        re.tp > 0.6
      ) {
        ((re.h = X.p[1]),
          (re.v = X.v.slice()),
          (re.releve = {
            creux: re.bas,
            vy: X.v[1],
            vx: Math.hypot(X.v[0], X.v[2]),
            fin: X.v[1] >= F.vy - 0.05 ? "vitesse" : St ? "haut" : "pieds",
            h: J[1] - Se,
            t: re.tp,
          }));
        for (const Jt of ["g", "d"]) t.jambeSouple(Jt, 1);
        if (re.versCourse && e.marche === re.versCourse) {
          const Jt = re.versCourse;
          return (S("course"), (Jt.course = g.debutCourse()), (Jt.f = null), (Jt.ecoule = 0), (Jt.meilleur = void 0), !1);
        }
        ((re.versCourse = null), Ye(re, "vol"));
      }
    } else if (re.phase === "vol") {
      t.tenir(0);
      const ht = Qt(0.5 - X.v[1] / Math.max(1, 2 * re.v[1]), 0, 1),
        _t = ht < 0.5 ? Bi(ht * 4) : 1 - Bi((ht - 0.5) * 2.4),
        Et = Math.min(0.2, Math.hypot(X.v[0], X.v[2]) * 0.08);
      if (re.rase) {
        const mt = [Math.cos(re.cap), -Math.sin(re.cap)],
          Ct = re.dir[0] * mt[0] + re.dir[1] * mt[1],
          St = (Nt) => (Nt[0] - J[0]) * re.dir[0] + (Nt[2] - J[2]) * re.dir[1];
        re.tete ??= Math.abs(Ct) > 0.5 ? (Ct > 0 ? "g" : "d") : St(a(p)) > St(a(d)) ? "g" : "d";
        const Rt = Qt(re.tp / Math.max(0.2, F.vol), 0, 1),
          Ot = Bi((Rt - 0.12) / 0.6),
          Ut = Bi(Rt * 5) * (1 - Bi((Rt - 0.62) / 0.38));
        ((re.parti ??= { g: St(a(p)), d: St(a(d)) }),
          Mt((Nt) => {
            const kt = Nt === "g" ? 1 : -1,
              lt = re.tour ? (Nt === re.tete ? $e.devant : -$e.derriere) : Nt === re.tete ? (re.arriere ? qe.recul : qe.fente) : -qe.traine,
              bt = re.parti[Nt] + (lt - re.parti[Nt]) * Ot,
              jt = Math.abs(Ct) > 0.5 ? 0 : 0.11 * kt;
            return [J[0] + re.dir[0] * bt + mt[0] * jt, Math.max(J[1] - 0.93 + qe.replie * Ut, Se + t.PIED), J[2] + re.dir[1] * bt + mt[1] * jt];
          }));
      } else {
        const mt =
            t.appuis && !re.vif && !re.mur
              ? Qt((Math.asin(Qt(ve[0] * re.dir[0] + ve[2] * re.dir[1], -1, 1)) - 0.5 * (1 - ht) - ce.arrivee) / 0.6, -0.5, 1)
              : 0,
          Ct = (re.vif ? 0.12 : 0.38) * (1 - 0.7 * mt);
        Mt((St) => {
          const Rt = St === "g" ? 1 : -1,
            Ot = [Math.cos(re.cap), -Math.sin(re.cap)];
          return [J[0] + Ot[0] * 0.12 * Rt + re.dir[0] * Et, J[1] - 0.93 + Ct * _t, J[2] + Ot[1] * 0.12 * Rt + re.dir[1] * Et];
        });
      }
      if (re.mur && !re.mur.fait) {
        const mt = re.pied === "g" ? "d" : "g",
          Ct = mt === "g" ? p : d,
          [St, Rt] = re.mur.normale,
          Ot = nt(re, J),
          Ut = [J[0] - St * Math.min(0.62, Ot - 0.1), Math.max(J[1] - 0.24, Se + 0.92), J[2] - Rt * Math.min(0.62, Ot - 0.1)];
        (t.jambeVers(mt, Ut, pe, J[1]), t.appliquer(), Ot > 0.95 && (Ut[1] = Math.max(Ut[1], J[1] - 0.18)), N(Ct, Ut, 420));
        const Nt = nt(re, a(Ct)),
          kt = o(Ct),
          lt = -(kt[0] * St + kt[2] * Rt);
        if ((Nt < 0.17 || (Nt < 0.34 && lt < 0.8 && X.v[0] * St + X.v[2] * Rt < -0.8 && re.tp > 0.05)) && Ot < 0.78)
          return ((re.mur.pied = mt), (re.mur.ou = a(Ct)), (re.vMur = X.v.slice()), Ye(re, "mur"), !0);
        (Ot < 0.3 || X.v[1] < -2) && (re.mur.fait = "manqué");
      }
      if (
        ((re.retenu = re.vyAvant !== void 0 && (X.v[1] - re.vyAvant) / G > -6 ? (re.retenu || 0) + G : 0), (re.vyAvant = X.v[1]), re.retenu > 0.12)
      ) {
        if (ve[1] > 0.7) {
          ((re.appuis = { g: a(p), d: a(d) }), (re.arrivee = X.v.slice()));
          for (const mt of ["g", "d"]) t.jambeSouple(mt, 0.1);
          return (Ye(re, "reception"), !0);
        }
        return (S("heurt"), !1);
      }
      if (re.tp > 0.06 && X.v[1] < 0.4 && Math.min(ye(p), ye(d)) < 0.03) {
        ((re.appuis = { g: a(p), d: a(d) }), (re.arrivee = X.v.slice()));
        for (const mt of ["g", "d"]) t.jambeSouple(mt, 0.1);
        Ye(re, "reception");
      } else if (re.tp > 3) return (S("perdu"), !1);
    } else if (re.phase === "mur") {
      const [ht, _t] = re.mur.normale,
        Et = re.mur.pied,
        mt = Et === "g" ? p : d,
        Ct = [re.mur.vers[0] - X.p[0], re.mur.vers[1] - X.p[2]],
        St = Math.hypot(...Ct) || 1,
        Rt = (re.mur.monte ??= Qt((lr * St) / (2 * be.loin) - 0.6, 2.6, be.haut)),
        Ot = (Rt + Math.sqrt(Rt * Rt + 2 * lr * Math.max(0, X.p[1] - 0.85))) / lr,
        Ut = Math.min(be.loin, St / Ot),
        Nt = [(Ct[0] / St) * Ut, Rt, (Ct[1] / St) * Ut],
        kt = Math.max(0.04, $ - re.tp),
        lt = [0, 1, 2].map((ri) => f * ((Nt[ri] - X.v[ri]) / kt + (ri === 1 ? lr : 0))),
        bt = Math.hypot(...lt),
        jt = Re * ae * 0.9 * (0.5 + 0.5 * e.jambes[Et]);
      if (bt > jt) for (let ri = 0; ri < 3; ri++) lt[ri] *= jt / bt;
      const Ft = Math.max(0, lt[0] * ht + lt[2] * _t),
        Gt = [lt[0] - Ft * ht, lt[1], lt[2] - Ft * _t],
        sn = Math.hypot(...Gt),
        bn = Math.max(Ft, Math.min(jt * 0.8, (sn / t.adherenceMur(re.mur)) * (re.mur.dessus ? 1 : 0.8))),
        Rn = t.adherenceMur(re.mur) * bn;
      if (sn > Rn) for (let ri = 0; ri < 3; ri++) Gt[ri] *= Rn / sn;
      const Jt = Math.atan2(Ct[0], Ct[1]),
        Nn = Math.atan2(Math.sin(Jt - re.cap), Math.cos(Jt - re.cap));
      re.cap += Qt(Nn, -4 * G, 4 * G);
      const Wn = we(X),
        ar = 5,
        Jn = (ar * -Ct[1]) / St - Wn[0],
        xi = (ar * Ct[0]) / St - Wn[2],
        Pi = Math.max(G, kt * 0.35);
      let mr = Jn / Pi,
        Ri = xi / Pi;
      const Ci = Math.hypot(mr, Ri),
        fi = bn * Ie;
      Ci > fi && ((mr *= fi / Ci), (Ri *= fi / Ci));
      for (const ri of [0, 1, 2]) t.tordre(ri, [mr / 3, 0, Ri / 3]);
      (t.tenir(250 * e.tonus * Qt((kt / $) * 2, 0, 1)),
        t.orienter(
          U.mul(U.axeAngle(xo, Qt(Jn * 0.06, -0.7, 0.7)), U.mul(U.axeAngle(na, Qt(xi * 0.06, -0.7, 0.7)), U.mul(U.axeAngle(or, re.cap), xt(0.1)))),
        ),
        t.jambeSouple(Et, 0.2),
        t.jambeVers(Et, re.mur.ou, pe, J[1]),
        t.appliquer(),
        N(mt, re.mur.ou, 350),
        Oe([bn * ht + Gt[0], Gt[1], bn * _t + Gt[2]]));
      const zi = nt(re, J);
      (re.tp >= $ || zi > 0.86) &&
        ((re.mur.fait = "appui"),
        (re.v = X.v.slice()),
        (re.dir = [Ct[0] / St, Ct[1] / St]),
        t.jambeSouple(Et, 1),
        (re.mur.sortie = X.v.slice()),
        Ye(re, "vol"));
    } else if (re.phase === "reception") {
      (t.tenir(250 * e.tonus),
        t.orienter(U.mul(U.axeAngle(or, re.cap), xt(0.18))),
        Mt((Nt) => {
          const kt = Nt === "g" ? p : d,
            lt = a(kt);
          return ye(kt) < 0.05 ? [lt[0], l(lt[0], lt[2]) + t.PIED, lt[2]] : [lt[0], l(lt[0], lt[2]) + t.PIED, lt[2]];
        }));
      const ht = Math.max(0.06, J[1] - Se - 0.55),
        _t = Math.min(0, X.v[1]),
        Et = _t < -0.15 ? Qt(f * (lr + (_t * _t) / (2 * ht)), 0, Re * 1.6) : Qt(Ve * 0.6 + 2500 * (Se + 0.8 - J[1]) - 300 * ge[1], 0, Re),
        mt = re.rase
          ? Math.max(
              0,
              ...["g", "d"].map((Nt) => {
                const kt = a(Nt === "g" ? p : d);
                return ee(Nt === "g" ? p : d) < 0.03 ? (kt[0] - X.p[0]) * re.dir[0] + (kt[2] - X.p[2]) * re.dir[1] + 0.1 : 0;
              }),
            )
          : 1,
        Ct = re.rase ? ((Et + 2 * (e.energie?.ancre() ?? 0)) * mt) / Math.max(0.5, X.p[1] - Se) : 1e9;
      let St = -260 * X.v[0],
        Rt = -260 * X.v[2];
      const Ot = Math.hypot(St, Rt),
        Ut = Math.min(t.adherence(J[0], J[2]) * Et, 450 * e.tonus * 2, Ct);
      if ((Ot > Ut && ((St *= Ut / Ot), (Rt *= Ut / Ot)), Oe([St, Et, Rt]), Math.min(ee(p), ee(d)) < 0.03)) {
        const Nt = we(X),
          kt = 3,
          lt = -ve[2] * kt - Nt[0],
          bt = ve[0] * kt - Nt[2];
        let jt = lt / 0.04,
          Ft = bt / 0.04;
        const Gt = Math.hypot(jt, Ft),
          sn = Et * Ie;
        Gt > sn && ((jt *= sn / Gt), (Ft *= sn / Gt));
        for (const bn of [0, 1, 2]) t.tordre(bn, [jt / 3, 0, Ft / 3]);
      }
      if (ve[1] < 0.6) return (S("chute"), !1);
      if (
        re.rase
          ? re.tp > 0.05 && (Math.hypot(X.v[0], X.v[2]) < qe.arret || mt < 0.16 || re.tp > 0.45)
          : (re.tp > 0.1 && X.v[1] > -0.15) || re.tp > 0.5
      ) {
        const Nt = Math.hypot(X.v[0], X.v[2]);
        return (S("pose"), t.debout(re.cap), Nt > 1.7 ? t.freiner(g.debutCourse(null, !0)) : Nt > 0.35 && t.freiner(), !1);
      }
    }
    return !0;
  }
  const we = (G) => {
    const pe = [0, 0, 0];
    return (
      r.forEach((ve, X) => {
        const re = a(X),
          F = o(X),
          J = re.map((Se, Re) => Se - G.p[Re]),
          ge = F.map((Se, Re) => (Se - G.v[Re]) * ve.masse);
        ((pe[0] += J[1] * ge[2] - J[2] * ge[1]), (pe[1] += J[2] * ge[0] - J[0] * ge[2]), (pe[2] += J[0] * ge[1] - J[1] * ge[0]));
      }),
      pe
    );
  };
  ((e.seBaisser = (G = 0.9) => (g.M || !e.debout || e.incapable || !e.equilibre ? null : (t.fini("remplacee"), m("baisse", { duree: G }).id))),
    (e.pencher = (G, pe = 0.7) =>
      g.M || !e.debout || e.incapable || !e.equilibre ? null : (t.fini("remplacee"), m("baisse", { duree: pe, sens: G }).id)));
  const Qe = { cote: 0.5, arriere: -0.45, genou: 0.5, arrive: 0.16, repart: 0.2 };
  function Ze() {
    const G = g.M;
    if (G.t >= G.duree || !e.equilibre) {
      S("releve");
      return;
    }
    if (G.sens) {
      const X = Math.min(Bi(G.t / Qe.arrive), Bi((G.duree - G.t) / Qe.repart)),
        re = U.mul(cr(-Qe.cote * G.sens[0] * X), xt((G.sens[1] < 0 ? Qe.arriere : 0.12) * X)),
        F = Qe.genou * X;
      ((e.reflexe = b({
        ventre: re,
        torse: re,
        tete: U.mul(cr(0.3 * G.sens[0] * X), xt(G.sens[1] < 0 ? 0.35 * X : -0.1 * X)),
        ...gl((J, ge) => ({
          ["cuisse_" + J]: U.mul(xt(-F * 0.55), e.pose[h("cuisse_" + J)]),
          ["tibia_" + J]: U.mul(xt(F), e.pose[h("tibia_" + J)]),
          ["pied_" + J]: U.mul(xt(-F * 0.45), e.pose[h("pied_" + J)]),
        })),
      })),
        (e.reflexeVif = 2.2));
      return;
    }
    const [pe, ve] = t.appuis ? [-1.15, 1.8] : [-1.3, 2];
    ((e.reflexe = b({
      ...gl((X, re) => ({
        ["cuisse_" + X]: U.mul(xt(pe), cr(0.1 * re)),
        ["tibia_" + X]: xt(ve),
        ["pied_" + X]: xt(-0.6),
        ["bras_" + X]: U.mul(xt(-0.9), cr(0.1 * re)),
        ["avantbras_" + X]: xt(-1.9),
      })),
      ventre: xt(0.4),
      torse: xt(0.4),
      tete: xt(-0.3),
    })),
      (e.reflexeVif = 1.7));
  }
  e.oublierElan = () => {
    const G = g.M;
    (e.marche?.saut && (e.marche.saut = null),
      G?.plan && G.phase === "flexion"
        ? S("oublie")
        : G?.mur &&
          !G.mur.fait &&
          (G.phase === "mur" ? (G.mur.vers = [G.mur.point[0] + G.mur.normale[0] * 1.5, G.mur.point[1] + G.mur.normale[1] * 1.5]) : (G.mur = null)));
  };
  const He = (G) => U.axeAngle(or, u(G)),
    fe = C3(e, t),
    Xe = { vitesse: 4.6, elan: 5.5, bassin: 0.93 };
  e.vitesseCourse = () => Xe.vitesse * e.vitesse * (0.2 + 0.8 * e.tonus) * (0.35 + 0.65 * Math.min(e.jambes.g, e.jambes.d));
  const Ue = (G, pe, ve, X) => {
      const re = G.chemin[G.k],
        F = G.chemin[G.k + 1];
      if (!F) return null;
      const J = [F[0] - re[0], F[1] - re[1]],
        ge = Math.hypot(...J);
      if (ge < 0.2) return null;
      const Se = (J[0] * ve[0] + J[1] * ve[1]) / ge;
      return Se > 0.9 ? null : 1.4 + 3 * Math.max(0, Se);
    },
    Fe = (G, pe, ve) => {
      let X = l(G[0], G[2]);
      for (let re = 0.1; re <= ve; re += 0.1) {
        const F = l(G[0] + pe[0] * re, G[2] + pe[1] * re);
        if (Math.abs(F - X) > 0.07) return !0;
        X = F;
      }
      return !1;
    },
    at = (G, pe) => Math.atan2(Math.sin(G - pe), Math.cos(G - pe)),
    vt = 0.9,
    ft = 0.6,
    pt = (G, pe) => {
      if (!G.f || G.f.t < G.f.Td) return !1;
      const ve = G.f.A[G.f.appui],
        X = M().p,
        re = (X[0] - ve.x) * pe[0] + (X[2] - ve.z) * pe[1];
      return re > 0 && re < 0.2 && ee(G.f.libre === "g" ? p : d) > 0.015;
    };
  g.repartir = (G) => {
    const pe = a(0),
      ve = G.chemin[G.k],
      X = [ve[0] - pe[0], ve[1] - pe[2]],
      re = Math.hypot(...X) || 1;
    G.reste > 2.2 &&
      !Fe(pe, [X[0] / re, X[1] / re], Math.min(re, 2.4)) &&
      !Fe(pe, [-X[0] / re, -X[1] / re], 0.35) &&
      pt(G, [X[0] / re, X[1] / re]) &&
      Math.hypot(o(0)[0], o(0)[2]) > vt &&
      Math.abs(at(Math.atan2(X[0], X[1]), u(e.lire()[0].r))) < ft &&
      ((G.suspendue = !1), (G.elance = !0), (G.course = g.debutCourse(G.f?.appui, !!G.saut)));
  };
  const yt = (G) => (G < 0.2 ? 99 : Math.max(0.9, Math.sqrt((ct.lateral * ct.corde) / Math.max(0.01, 1 / Math.cos(Math.min(2.8, G) / 2) - 1)))),
    Bt = (G, pe, ve, X) => {
      const re = (et, tt) => Math.sqrt(et * et + 2 * ct.retient * Math.max(0, tt - ct.reagit * ve)),
        F = G.chemin;
      let J = 99,
        ge = 0.35,
        Se = [pe[0], pe[2]],
        Re = null,
        Ve = 0;
      for (let et = G.k; et < F.length && Ve < 7; et++) {
        const tt = [F[et][0] - Se[0], F[et][1] - Se[1]],
          rt = Math.hypot(...tt);
        (rt > 0.15 && (Re = [tt[0] / rt, tt[1] / rt]), Re || (Re = [tt[0] / (rt || 1), tt[1] / (rt || 1)]));
        let ut = l(...Se);
        for (let _t = 0.1; _t <= Math.min(rt, 6 - Ve); _t += 0.1) {
          const Et = l(Se[0] + Re[0] * _t, Se[1] + Re[1] * _t),
            mt = Et - ut;
          if (Math.abs(mt) > 0.07) {
            J = Math.min(J, re(1.1, Ve + _t - 1));
            break;
          }
          (Math.abs(mt) > 0.005 &&
            (J = Math.min(J, re(X * Math.max(0.35, 1 - ((mt < 0 ? ct.descente : ct.cote) * Math.abs(mt)) / 0.1), Ve + _t - 0.3))),
            (ut = Et));
        }
        if (((Ve += rt), !F[et + 1])) break;
        let it = F[et],
          st = 1,
          gt = [0, 0];
        for (let _t = et + 1; _t < F.length && st > 0.01; _t++) {
          const Et = [F[_t][0] - it[0], F[_t][1] - it[1]],
            mt = Math.hypot(...Et) || 1,
            Ct = Math.min(mt, st);
          ((gt[0] += (Et[0] / mt) * Ct), (gt[1] += (Et[1] / mt) * Ct), (st -= Ct), (it = F[_t]));
        }
        const Mt = Math.abs(at(Math.atan2(gt[0], gt[1]), Math.atan2(Re[0], Re[1]))),
          ht = Math.min(X, yt(Mt));
        ((J = Math.min(J, re(ht, Ve))),
          et === G.k && (ge = Qt((Pt(Math.min(ve, ht), 2) / ct.lateral) * Math.tan(Math.min(2, Mt) / 2) + ct.presV * ve, 0.35, ct.presM)),
          (Se = F[et]));
      }
      return { v: J, pres: ge };
    },
    tn = t.appuis ? 1.12 : 99,
    ln = Math.min(ct.finV, tn),
    mn = Math.min(ct.serreV, tn),
    nn = Math.min(1.4, tn);
  g.courir = (G, pe, ve, X, re) => {
    const F = X.course,
      J = a(0),
      ge = M(),
      Se = F.ancien || X.frein ? null : Bt(X, ge.p, Math.hypot(ge.v[0], ge.v[2]), e.vitesseCourse()),
      Re = re(X, J, Se ? Se.pres : 0.6),
      Ve = [Re[0] - ge.p[0], Re[1] - ge.p[2]],
      et = Math.hypot(...Ve) || 1,
      tt = [Ve[0] / et, Ve[1] / et],
      rt = Math.hypot(ge.v[0], ge.v[2]),
      ut = (bt, jt) => l(bt, jt);
    if (!F.ancien && !F.foulees && rt < vt && !X.frein) return ((X.course = null), (X.suspendue = !0), !1);
    ((X.f = X.v = X.vm = X.cap = void 0),
      X.frein && (X.t += G),
      F.ancien && (F.t += G),
      (F.duree = (F.duree || 0) + G),
      (X.ecoule = (X.ecoule || 0) + G),
      (X.meilleur === void 0 || X.reste < X.meilleur - 0.05) && ((X.meilleur = X.reste), (X.ecoule = 0)));
    const dt = Math.min(e.jambes.g, e.jambes.d),
      it = e.vitesseCourse(),
      st = Xe.elan * (0.4 + 0.6 * e.tonus) * (0.4 + 0.6 * dt),
      gt = Ue(X, J, tt, et),
      Mt = X.ralentit
        ? 0.8
        : Se
          ? Math.min(it, Se.v, Math.sqrt(2 * st * ct.frf * Math.max(0, X.reste - ct.frd)) + 0.4 + 0.6 * e.tonus)
          : Math.min(
              gt === null ? 9 : Math.sqrt(gt * gt + st * 0.7 * Math.max(0, et - 0.5)),
              X.frein
                ? 0
                : Fe(J, tt, 1.3 + (rt * rt) / (st * 0.9))
                  ? 1.1
                  : Math.min(
                      X.saut?.mur ? 2.6 : X.saut?.deux ? Math.sqrt(Ge.vitesse * Ge.vitesse + st * Math.max(0, X.reste - X.saut.deux - 0.6)) : 9,
                      it,
                      Math.sqrt(2 * st * (F.ancien ? 0.5 : ct.frf) * Math.max(0, (X.saut ? 99 : X.reste) - (F.ancien ? 1.2 : ct.frd))) +
                        0.4 +
                        0.6 * e.tonus,
                    ),
            );
    if (
      (((X.frein || X.ralentit) && rt < 0.7 + 0.6 * e.tonus) ||
        (!X.frein && X.reste < (X.saut ? 0.3 : F.ancien ? 1.1 : ct.finR) && rt < (F.ancien ? 0.5 : ln - 0.8) + 0.8 * e.tonus) ||
        X.ecoule > 0.9) &&
      ((F.appui && (X.saut || (F.ancien ? F.t < 0.035 : F.t > ct.fin0 * F.ts && F.t < ct.fin1 * F.ts))) || X.ecoule > 1.2)
    ) {
      if (X.saut) return (je(X, ge), !0);
      ((X.course = null),
        (X.aCouru = !0),
        X.ralentit && ((X.ralentit = !1), (X.suspendue = X.reprend)),
        (X.ecoule = 0),
        (X.meilleur = void 0),
        (X.sol = l(J[0], J[2])),
        (X.t = 0),
        X.frein && ((X.chemin = [[J[0] + ge.v[0] * 0.28, J[2] + ge.v[2] * 0.28]]), (X.k = 0)),
        (e.reflexe = null));
      for (const bt of [p, d]) t.frotter(bt, 1.2);
      return !1;
    }
    if (Fe(J, tt, 1 + rt * 0.45) && rt < nn && F.appui && (F.ancien ? F.t < 0.035 : F.t > ct.fin0 * F.ts && F.t < ct.fin1 * F.ts)) {
      ((X.course = null), (X.suspendue = !0), (X.ecoule = 0), (X.meilleur = void 0), (X.sol = l(J[0], J[2])), (e.reflexe = null));
      for (const bt of [p, d]) t.frotter(bt, 1.2);
      return !1;
    }
    if (
      !F.ancien &&
      !X.frein &&
      !X.ralentit &&
      !X.saut &&
      rt < mn &&
      F.foulees > 2 &&
      Math.abs(at(Math.atan2(tt[0], tt[1]), F.capV ?? u(pe))) > ct.serre &&
      F.appui &&
      F.t > ct.fin0 * F.ts &&
      F.t < ct.fin1 * F.ts
    ) {
      ((X.course = null), (X.suspendue = X.aCouru = !0), (X.ecoule = 0), (X.meilleur = void 0), (X.sol = l(J[0], J[2])), (e.reflexe = null));
      for (const bt of [p, d]) t.frotter(bt, 1.2);
      return !1;
    }
    if (F.ancien) return Ln(G, pe, X, { C: F, b: J, c: ge, dir: tt, v: rt, voulue: Mt, elan: st, auSol: ut });
    const ht = X.ralentit ? X.cote : Math.atan2(tt[0], tt[1]),
      _t = u(pe);
    (!X.frein && X.reste > 0.4 && (F.cap = ht), (F.cap ??= _t));
    {
      const bt = u(e.pose[0]);
      e.pose[0] = U.mul(U.axeAngle(or, F.cap - bt), e.pose[0]);
    }
    const Et = F.ts + F.tf,
      mt = Qt((F.appui ? F.t : F.ts + F.t) / Et, 0, 1),
      Ct = (F.appui || F.dernier) === "g" ? 1 : -1,
      St = Ct * Math.cos(Math.PI * mt) * Math.min(1, rt / 3),
      Rt = Ct * Math.cos(Math.PI * (mt + ct.brasAv)) * Math.min(1, rt / 3),
      Ot = e.prises
        ? { ...(e.prises.liens.g ? {} : { bras_g: 1 }), ...(e.prises.liens.d ? {} : { bras_d: 1 }) }
        : e.tenu
          ? { bras_g: 1 }
          : { bras_g: 1, bras_d: 1 },
      Ut = {
        ventre: U.mul(U.axeAngle(or, 0.12 * St), xt(0.05)),
        torse: U.mul(U.axeAngle(or, 0.14 * St), xt(0.05)),
        tete: U.mul(U.axeAngle(or, -0.14 * St), xt(-0.18)),
      };
    (Ot.bras_g && ((Ut.bras_g = U.mul(xt(0.1 + ct.bras * Rt), cr(0.12))), (Ut.avantbras_g = xt(-1.6 + 0.25 * Rt))),
      Ot.bras_d && ((Ut.bras_d = U.mul(xt(0.1 - ct.bras * Rt), cr(-0.12))), (Ut.avantbras_d = xt(-1.6 - 0.25 * Rt))),
      (e.reflexe = b(Ut)),
      (e.reflexeVif = 1.8));
    const Nt = at(F.cap, (F.capV ??= rt > 1 ? Math.atan2(ge.v[0], ge.v[2]) : _t)),
      kt = Qt(ct.virage / Math.max(0.8, rt), 0.8, 3);
    {
      const bt = (F.sens ??= [ge.v[0], ge.v[2]]);
      for (const Ft of [0, 1]) bt[Ft] += ((ge.v[Ft * 2] - bt[Ft]) * G) / 0.12;
      const jt = rt > 1 ? at(F.capV, Math.atan2(bt[0], bt[1])) : 0;
      (jt * Nt > 0 && Math.abs(jt) > ct.avance) || (F.capV += Qt(Nt, -G * kt, G * kt));
    }
    const lt = Math.min(Mt, Math.abs(Nt) > 0.3 ? yt(Math.abs(Nt)) : 99);
    return (t.tenir(0), (e.court = { C: F, ordre: { vd: [Math.sin(F.capV) * lt, Math.cos(F.capV) * lt], cap: F.capV, elan: st } }), !0);
  };
  const Xt = 0.06,
    Ln = (G, pe, ve, { C: X, b: re, c: F, dir: J, v: ge, voulue: Se, elan: Re, auSol: Ve }) => {
      const et = X.appui ? Qt(X.t / X.ts, 0, 1) : 1,
        tt = (X.appui || X.dernier) === "g" ? 1 : -1,
        rt = tt * Math.cos(Math.PI * et) * Math.min(1, ge / 3),
        ut = e.prises
          ? { ...(e.prises.liens.g ? {} : { bras_g: 1 }), ...(e.prises.liens.d ? {} : { bras_d: 1 }) }
          : e.tenu
            ? { bras_g: 1 }
            : { bras_g: 1, bras_d: 1 },
        dt = { ventre: xt(0.06), torse: xt(0.06), tete: xt(-0.18) };
      (ut.bras_g && ((dt.bras_g = U.mul(xt(-0.1 - 0.75 * rt), cr(0.12))), (dt.avantbras_g = xt(-1.5))),
        ut.bras_d && ((dt.bras_d = U.mul(xt(-0.1 + 0.75 * rt), cr(-0.12))), (dt.avantbras_d = xt(-1.5))),
        (e.reflexe = b(dt)),
        (e.reflexeVif = 1.6));
      const it = Math.atan2(J[0], J[1]),
        st = u(pe);
      let gt = Math.atan2(Math.sin(it - st), Math.cos(it - st));
      (!ve.frein && ve.reste > 0.4 && (X.cap = it), (X.cap ??= st));
      {
        const Ut = u(e.pose[0]);
        e.pose[0] = U.mul(U.axeAngle(or, X.cap - Ut), e.pose[0]);
      }
      const Mt = [J[1], -J[0]],
        ht = ge > 0.4 ? [F.v[0] / ge, F.v[2] / ge] : J,
        _t = X.appui ? Math.max(0, X.ts - X.t) + X.tf : Math.max(0, X.tf - X.t),
        Et = X.appui ? (X.appui === "g" ? "d" : "g") : X.dernier === "g" ? "d" : "g",
        mt = Et === "g" ? 1 : -1,
        Ct = ge * X.ts * 0.5 + 0.06 * (ge - Se) + (X.bas === void 0 ? 0 : (Xe.bassin - X.bas) * 1.2),
        St = re[0] + F.v[0] * _t + ht[0] * Ct + Mt[0] * 0.09 * mt,
        Rt = re[2] + F.v[2] * _t + ht[1] * Ct + Mt[1] * 0.09 * mt,
        Ot = Ve(St, Rt) + t.PIED;
      if (X.appui) {
        const Ut = X.appui === "g" ? p : d,
          Nt = et,
          kt = (lr * X.tf) / 2,
          lt = Ve(re[0], re[2]) + (X.bas ?? Xe.bassin),
          bt = lt - ((kt * X.ts) / Math.PI) * Math.sin(Math.PI * Nt),
          jt = -kt * Math.cos(Math.PI * Nt),
          Ft = ((kt * Math.PI) / X.ts) * Math.sin(Math.PI * Nt),
          Gt = ee(Ut) < 0.02,
          sn = Gt ? Qt(f * (lr + Ft + 70 * (bt - re[1]) + 11 * (jt - F.v[1])), 0, le() * 0.8 * (0.5 + 0.5 * e.jambes[X.appui])) : 0;
        let bn = (f * (J[0] * Se - F.v[0])) / 0.12,
          Rn = (f * (J[1] * Se - F.v[2])) / 0.12;
        const Jt = Math.hypot(bn, Rn),
          Nn = Math.min(t.adherence(X.plante[0], X.plante[2]) * sn, (f * Re * (X.ts + X.tf)) / X.ts);
        ((X.glisse = Jt > Nn * 1.02 && Nn < f * Re), Jt > Nn && ((bn *= Nn / Jt), (Rn *= Nn / Jt)));
        const Wn = we(F),
          ar = Qt(-Wn[0] * 0.05, -0.5, 0.5),
          Jn = Qt(-Wn[2] * 0.05, -0.5, 0.5),
          xi = 0.08 + 0.025 * Math.min(ge, 5) + 0.03 * Qt((bn * J[0] + Rn * J[1]) / f, -4, 6);
        (t.tenir(250 * e.tonus * (e.surpris > 0 ? 0.25 : 1)),
          t.orienter(U.mul(U.axeAngle(xo, ar), U.mul(U.axeAngle(na, Jn), U.mul(U.axeAngle(or, st + Qt(gt, -0.35, 0.35)), xt(xi))))));
        {
          let mr = -Wn[0] * 5,
            Ri = -Wn[2] * 5;
          const Ci = Math.hypot(mr, Ri),
            fi = sn * Ie;
          Ci > fi && ((mr *= fi / Ci), (Ri *= fi / Ci));
          for (const zi of [0, 1, 2]) t.tordre(zi, [mr / 3, 0, Ri / 3]);
        }
        (Oe([bn, sn, Rn]),
          t.jambeSouple(X.appui, 0.2),
          t.jambeVers(X.appui, X.plante, pe, Math.min(re[1] + 0.03, lt + 0.08)),
          N(Ut, X.plante, 300, !0));
        const Pi = (re[0] - X.plante[0]) * ht[0] + (re[2] - X.plante[2]) * ht[1];
        (X.t >= X.ts || Pi > 0.62 || (!Gt && X.t > 0.03)) && (t.jambeSouple(X.appui, 1), (X.dernier = X.appui), (X.appui = null), (X.t = 0));
      } else {
        t.tenir(0);
        let Ut = Et;
        const Nt = Et === "g" ? "d" : "g",
          kt = (jt) => ye(jt === "g" ? p : d);
        kt(Et) >= 0.03 && X.t > X.tf + Xt && kt(Nt) < 0.03 && ((Ut = Nt), (X.pied = null));
        const lt = Ut === "g" ? p : d,
          bt = a(lt);
        if (
          ((ye(lt) < 0.03 && X.t > X.tf * 0.5) || X.t > 0.35) &&
          ((X.appui = Ut),
          (X.plante = [bt[0], Ve(bt[0], bt[2]) + t.PIED, bt[2]]),
          (X.t = 0),
          (X.depart = null),
          (X.ts = Qt(0.24 - 0.022 * ge, 0.14, 0.24) / Qt(e.vitesse, 0.7, 1.2)),
          (X.tf = Qt(Math.min(0.045 * (ge - 1), X.ts * ((le() * 0.62 * (0.5 + 0.5 * e.jambes[Ut])) / (f * lr) - 1)), 0.02, 0.12)),
          (X.foulees = (X.foulees || 0) + 1),
          t.frotter(lt, 1.2),
          ve.saut && xe(ve, F, J, Ut))
        )
          return !0;
      }
      X.appui;
      {
        const Ut = X.ts + X.tf,
          Nt = Qt(X.appui ? X.t / Ut : (X.ts + X.t) / Ut, 0, 1),
          kt = Et === "g" ? p : d;
        X.pied !== Et && ((X.pied = Et), (X.de = a(kt)), t.frotter(kt, 0.1));
        const lt = Bi(Nt),
          bt = X.de,
          jt = re[0] - (X.b0 ??= re)[0],
          Ft = (0.12 + 0.06 * ge) * Pt(Math.sin(Math.PI * Math.min(1, Nt * 1.05)), 1),
          Gt = [bt[0] + (St - bt[0]) * lt, Math.max(Ot, bt[1] + (Ot - bt[1]) * lt + Ft), bt[2] + (Rt - bt[2]) * lt];
        if ((t.jambeVers(Et, Gt, pe, re[1]), N(kt, Gt, 420), !X.appui)) {
          const sn = X.dernier,
            bn = sn === "g" ? p : d,
            Rn = a(bn);
          t.jambeVers(sn, [Rn[0], Rn[1] + 0.03, Rn[2]], pe, re[1]);
        }
      }
      return (t.appliquer(), !0);
    };
  g.enchainer = (G, pe, ve) => {
    const X = o(0),
      re = a(0),
      F = Math.hypot(X[0], X[2]),
      J = G.chemin[0];
    if (pe.ancien || F < 1.2 || !e.debout) return;
    const ge = Math.abs(at(Math.atan2(J[0] - re[0], J[1] - re[2]), Math.atan2(X[0], X[2]))) > 1.2;
    ((G.course = pe), (G.elance = !ge), (G.ralentit = !ve || ge), (G.reprend = ve && ge), G.ralentit && (G.cote = Math.atan2(X[0], X[2])));
  };
  const Sn = () => {
    const G = a(p),
      pe = a(d),
      ve = a(0),
      X = [Math.sin(u(e.lire()[0].r)), Math.cos(u(e.lire()[0].r))],
      re = (ge) => (ge[0] - ve[0]) * X[0] + (ge[2] - ve[2]) * X[1],
      F = re(G) > re(pe) ? "g" : "d",
      J = F === "g" ? G : pe;
    return { appui: F, plante: [J[0], l(J[0], J[2]) + t.PIED, J[2]], t: 0, ts: 0.22, tf: 0.03, ancien: !0 };
  };
  ((g.debutCourse = (G, pe = !1) => (pe ? Sn() : fe.debut(G))), (g.foulee = fe));
  const hn = { haut: 0.62, temps: 0.12 },
    Me = 0.25,
    Te = -0.45;
  return (
    (g.avant = (G, pe, ve) => {
      (P(G), g.encore > 0 && (g.encore -= G) <= 0 && g.M?.genre !== "releve" && e.rassembler(0));
      let X = g.M;
      const re = M();
      if ((X && (X.t += G), D(re, G), e.posture && e.posture.avancer(G, pe, ve))) return ((g.sol = 0), (g.bas = 0), (e.porte = t.soutien.agir), !0);
      const F =
        (!!e.gestes?.h || (g.plie && !X && ve[1] < 0.75)) &&
        Math.min(t.semelle?.(p) ?? 1, t.semelle?.(d) ?? 1) < 0.02 &&
        t.appuis.deborde(re.p[0] + re.v[0] / 3.5, re.p[2] + re.v[2] / 3.5) < Me;
      (F && !e.gestes?.h && !g.plie0 && e.gestes?.seRedresser?.(), (g.plie0 = F && !e.gestes?.h), (g.plie = F));
      const J = a(0),
        ge = ve[1] < (F ? Te : 0.55) || J[1] - l(J[0], J[2]) < (X?.genre === "baisse" ? 0.2 : 0.36);
      g.bas = t.appuis && !X && !F && !e.gestes?.h && J[1] - l(J[0], J[2]) < hn.haut ? (g.bas ?? 0) + G : 0;
      const Se = g.bas > hn.temps;
      if (X?.genre === "releve") return X.seul ? k(G, pe, ve) : (se(G, pe, ve), !(g.M === X && X.debout) && !(g.M === null && e.frein));
      if (X?.plan)
        if (ve[1] < 0.35 && X.phase !== "vol") S("chute");
        else return ue(G, pe, ve, re);
      if (X?.genre === "baisse")
        if (ve[1] < 0.55) S("chute");
        else return (Ze(), !1);
      if (
        ((ge || Se) &&
          !g.M &&
          (m("chute"),
          (g.M.affaisse = Se && !ge),
          e.assouplir(0.6),
          (g.sol = 0),
          e.prises ? (e.gestes.finir(!0), e.tenu && (e.tenu.autre || e.tenu.mains?.length > 1) && e.lacher()) : e.lacher()),
        g.M?.genre === "chute")
      ) {
        t.tenir(0);
        const Re = o(0),
          Ve = o(h("torse"));
        return (
          (g.sol = Math.hypot(...Re) < 0.55 && Math.hypot(...Ve) < 0.7 ? g.sol + G : 0),
          g.sol === 0 && !e.pose_tenue && z(pe, ve),
          !ge && ve[1] > 0.8 && (!t.appuis || J[1] - l(J[0], J[2]) > hn.haut + 0.04)
            ? (S("rattrape"), !1)
            : g.sol > 0.3 &&
                e.reste &&
                ((et) => (e.reste === "dos" ? et > 0.5 : e.reste === "ventre" ? et < -0.5 : e.reste === "assis_sol" ? et > -0.2 : !1))(
                  U.tourner(pe, na)[1],
                )
              ? ((e.pose_tenue = e.reste), (g.passe = 0), (e.reflexe = null), e.assouplir(e.reste === "assis_sol" ? 1 : 0.5), !0)
              : ((e.pose_tenue && ["dos", "assis_sol"].includes(e.reste) && e.pose_tenue !== e.reste && (g.passe = (g.passe ?? 0) + G) < 3) ||
                  (g.sol > 0.3 && T() && ((e.pose_tenue = null), S("au sol"), O(pe, ve))),
                !0)
        );
      }
      return (!(e.horsEquilibre > 0) && e.equilibre && L(re), !1);
    }),
    (e.reflexes = 0.18),
    (e.surpris = 0),
    (g.oublier = () => {
      ((g.M = null),
        (e.posture = null),
        (e.pose_tenue = null),
        (e.reste = null),
        (A = null),
        (e.surpris = 0),
        (R.length = 0),
        (I = []),
        e.relacherSousLeChoc(Object.keys(e.sonne).map(Number), 1),
        (g.sol = g.essais = 0),
        (e.reflexe = null),
        (e.reflexeVif = 1),
        e.assouplir(1),
        e.rassembler(0));
    }),
    (g.surPied = () => !e.posture && (!g.M || !!g.M.plan || (g.M.genre === "releve" && !!g.M.debout) || g.M.genre === "baisse")),
    Object.defineProperty(e, "mouv", { get: () => g.M }),
    g
  );
}
function I3(e, t, n, r = null) {
  if (!e.rayon) return null;
  const i = 1.2,
    s = [t[0] - n[0], t[1] - n[1]],
    a = Math.hypot(...s) || 1,
    o = Math.min(4, Math.max(2.4, a));
  let l = null;
  const u = (f, p, d) => {
    const c = e.hauteurSol(...f) + d;
    return e.rayon([f[0], c, f[1]], [p[0], c, p[1]]) === null;
  };
  for (const f of [0, 0.35, -0.35, 0.75, -0.75, 1.2, -1.2])
    for (const p of [0, -0.25, 0.25]) {
      const d = Math.cos(f),
        c = Math.sin(f),
        h = [(s[0] * d + s[1] * c) / a, (s[1] * d - s[0] * c) / a],
        g = [n[0] + h[0] * o, n[1] + h[1] * o],
        b = [-h[0], -h[1]],
        M = [b[1], -b[0]],
        y = e.hauteurSol(...g) + i,
        m = (x) => {
          const T = [g[0] + M[0] * x, g[1] + M[1] * x],
            O = [T[0] + b[0] * (o + 1), T[1] + b[1] * (o + 1)],
            N = e.rayon([T[0], y, T[1]], [O[0], y, O[1]]);
          return N === null || !e.toucheParRayon ? null : { p: [T[0] + (O[0] - T[0]) * N, T[1] + (O[1] - T[1]) * N], structure: e.toucheParRayon };
        },
        S = m(p),
        C = m(p - 0.04),
        E = m(p + 0.04);
      if (!S || !C || !E || C.structure !== S.structure || E.structure !== S.structure || S.structure.nom === "limite") continue;
      let A = [E.p[0] - C.p[0], E.p[1] - C.p[1]];
      const D = Math.hypot(...A) || 1;
      A = [A[0] / D, A[1] / D];
      let v = [A[1], -A[0]];
      if ((v[0] * b[0] + v[1] * b[1] > 0 && (v = [-v[0], -v[1]]), -(v[0] * b[0] + v[1] * b[1]) < 0.7)) continue;
      const L = [S.p[0] + v[0] * 2.3, S.p[1] + v[1] * 2.3],
        w = [S.p[0] + v[0] * 0.75, S.p[1] + v[1] * 0.75],
        R = [v[1] * 0.25, -v[0] * 0.25];
      if (
        ![-1, 1].every((x) => [0.25, 0.9].every((T) => u([L[0] + R[0] * x, L[1] + R[1] * x], [w[0] + R[0] * x, w[1] + R[1] * x], T))) ||
        e.decor.some((x) => {
          const T = x.forme,
            [O, N, q] = e.lireObjet(x).p,
            k = T.r ?? Math.max(T.t[0], T.t[2]),
            W = [O - w[0], q - w[1]],
            V = Qt(W[0] * v[0] + W[1] * v[1], 0, 2.2),
            oe = Math.hypot(W[0] - v[0] * V, W[1] - v[1] * V);
          return N < 2.2 && oe < k + 0.25;
        })
      )
        continue;
      const I = [L[0] - t[0], L[1] - t[1]],
        _ = Math.hypot(...I);
      let z = -(_ < 0.8 ? 0.3 : Math.acos(Qt(-(I[0] * v[0] + I[1] * v[1]) / _, -1, 1))) * 1.1 - Math.abs(p) * 0.2;
      if (r) {
        const x = [r[0] - S.p[0], r[1] - S.p[1]],
          T = Math.hypot(...x) || 1;
        z += (x[0] * v[0] + x[1] * v[1]) / T;
      }
      (!l || z > l.note) && (l = { note: z, point: S.p, normale: v, structure: S.structure });
    }
  return l && { point: l.point, normale: l.normale, structure: l.structure };
}
function Kh(e, t, n, r = null) {
  const i = Math.hypot(n[0] - t[0], n[1] - t[1]),
    s = Math.max(2, Math.ceil(i / 0.15)),
    a = e.hauteurSol(t[0], t[1]);
  let o = 0;
  const l = [],
    u = (c, h) => {
      (l.push([c, h]), (o = Math.max(o, h)));
    };
  for (let c = 1; c < s; c++) {
    const h = t[0] + ((n[0] - t[0]) * c) / s,
      g = t[1] + ((n[1] - t[1]) * c) / s,
      b = e.rayon?.([h, a + 2.4, g], [h, a - 0.5, g]);
    if (b != null) {
      const M = 2.4 - 2.9 * b;
      u((i * c) / s, M);
    }
    for (const M of e.decor) {
      if (M === r?.tenu?.objet) continue;
      const y = e.lireObjet(M).p,
        m = M.forme,
        S = m.r ?? Math.max(...(m.t || [0.2])),
        C = m.type === "cylindre" || m.type === "capsule" ? m.h : (m.r ?? Math.max(...m.t));
      Math.hypot(y[0] - h, y[2] - g) < S + 0.1 && u((i * c) / s, y[1] + C - a);
    }
  }
  for (const c of e.mannequins)
    if (c !== r) {
      const h = c.lire(),
        g = h[0].p,
        b = [(n[0] - t[0]) / (i || 1), (n[1] - t[1]) / (i || 1)],
        M = [g[0] - t[0], g[2] - t[1]],
        y = M[0] * b[0] + M[1] * b[1];
      y > 0.2 && y < i - 0.2 && Math.abs(M[0] * b[1] - M[1] * b[0]) < 0.35 && u(y, Math.max(...h.map((m) => m.p[1])) + 0.1 - a);
    }
  const f = Math.min(i, ...l.filter((c) => c[1] > o * 0.6).map((c) => c[0])),
    p = e.hauteurSol(...n) - a,
    d = Math.max(o - 0.17, p + 0.05);
  return { montee: Math.max(2.2, Math.sqrt(2 * lr * Math.max(0, d)) + (d > 0 ? 0.35 : 0)), obstacle: o, bord: f, recul: i - f + 1 };
}
var D3 = [
  ["pilier", /pilier|colonne/],
  ["arbre", /tronc/],
  ["mur", /mur|porte|panneau/],
];
function Qp(e) {
  const t = (n) => (n.type === "cylindre" ? 2 * n.h : n.type === "boite" ? 2 * n.t[1] : 0);
  return e.structures
    .filter((n) => !n.praticable && n.nom !== "limite" && t(n.forme) > 1.1 && n.pos[1] - t(n.forme) / 2 < 1)
    .flatMap((n) => {
      const r = D3.find(([, i]) => i.test(n.nom));
      return r && !/socle|base/.test(n.nom) ? [{ nom: n.nom, genre: r[0], x: n.pos[0], z: n.pos[2] }] : [];
    });
}
var N3 = {
    vol: 0.2416,
    volLoin: 0.1268,
    volHaut: 0.1806,
    vrai: 0.7836,
    vraiBas: 1.038,
    vraiCote: 1.05,
    avant: [0.03, 0.15],
    ideal: 0.0442,
    cote: [0.12, 0.5],
    semelle: [-0.07, 0.09, 0.03],
    leverAvant: [0.02, 9],
    leverCote: [-0.01, 0.07],
    vitesse: 0.245,
    kAvant: 60,
    kCote: 60,
    kEcart: 5.623,
    kIdeal: 13.37,
    kVite: 1.102,
    kDuree: 0.2938,
    kSaut: 0.174,
    kChange: 0.15,
    kLever: 44.27,
  },
  Kp = (e, t, n) => Math.max(t, Math.min(n, e)),
  ef = (e, [t, n]) => (e < t ? t - e : e > n ? e - n : 0);
function O3({ xi: e, w: t, libre: n, depart: r, places: i, y: s, ecart: a, by: o, vol: l = 0, double: u, precedent: f = null }) {
  let p = null;
  const d = N3,
    c = t * d.vraiCote;
  t *= i.some((m) => m.y < s - 0.06) || r[2] > s + 0.06 ? d.vraiBas : d.vrai;
  const [h, g, b] = d.semelle,
    M = u ? [0, 0.04, 0.08, 0.12, 0.16, 0.22, 0.3, 0.4] : [0],
    y = u
      ? [
          [h, 0],
          [g, 0],
          [0, b],
          [n[0] * 0.5, n[1] * 0.5],
          [n[0], n[1]],
          [n[0] + h, n[1]],
          [n[0] + g, n[1]],
          [n[0] * 0.75, n[1] * 0.75],
          [n[0], n[1] + b],
          [n[0] + h, n[1] + b],
        ]
      : [[0, 0]];
  for (const m of M) {
    const S = Math.exp(t * m),
      C = Math.exp(c * m);
    for (const E of m ? y : [y[0]]) {
      const A = E[0] + (e[0] - E[0]) * S,
        D = E[1] + (e[1] - E[1]) * C,
        v = u ? d.kLever * (Pt(ef(A, d.leverAvant), 2) + Pt(ef(D, d.leverCote), 2)) : 0;
      for (const L of i) {
        const w = Math.hypot(L.f - r[0], a - r[1]),
          R = Math.abs(L.y - r[2]),
          I = Math.max(l ? 0 : 0.04, d.vol + d.volLoin * w + d.volHaut * R - l);
        for (let _ = 0; _ < 8; _++) {
          const P = Math.max(0.001, I + _ * 0.05),
            z = Math.exp(t * P),
            x = Math.exp(c * P),
            T = L.f + d.ideal,
            O = Kp((T - A * z) / (1 - z), h, g),
            N = O + (A - O) * z - L.f,
            q = Kp((a - o - D * x) / (1 - x), -b, b),
            k = q + (D - q) * x + o,
            W = m + P,
            V =
              v +
              d.kAvant * Pt(ef(N, d.avant), 2) +
              d.kIdeal * Pt(N - d.ideal, 2) +
              d.kCote * Pt(ef(k, d.cote), 2) +
              d.kEcart * Pt(k - a, 2) +
              d.kVite * Pt((L.f - r[0]) / (W + l) / 2 - d.vitesse, 2) +
              d.kDuree * W +
              (R > 0.26 ? d.kSaut : 0) +
              (f !== null && Math.abs(L.f - f) > 0.05 ? d.kChange : 0);
          (!p || V < p.note) && L.plat(Kp(k, ...d.cote)) && (p = { note: V, f: L.f, y: L.y, c: Kp(k, ...d.cote), t1: m, t2: P, p: E, fT: N, cT: k });
        }
      }
    }
  }
  return p;
}
var U3 = {
    lever: 0.0518,
    vol: 0.05,
    accel: 40,
    vite: 5,
    freine: 80,
    lance: 0.0754,
    assez: 0.4,
    reste: 0.12,
    suite: 0.0201,
    long: 0.95,
    longCroise: 0.6441,
    semelle: [0.045, 0.11],
    serre: 0.12,
    croise: 0.25,
    detour: 0.1163,
    kLong: 0.1393,
    kCroise: 0.0917,
    kPas: 0.0456,
    kTemps: 0.1556,
    kLarge: 0.4334,
    kReste: 57.48,
    viable: 0.25,
    kDoux: 3,
    large: [0.16, 0.45],
  },
  F3 = (e, t, n) => Math.max(t, Math.min(n, e));
function z3() {
  const e = U3,
    t = [0, 0.05, 0.1, 0.15, 0.2, 0.26, 0.33];
  function n(u, f, p, d, c, h, g) {
    const b = Math.sin(p),
      M = Math.cos(p),
      y = d - u,
      m = c - f;
    let S = y * b + m * M,
      C = y * M - m * b;
    const E = e.semelle[1] * h,
      A = e.semelle[0] * h;
    return (
      (S = S > E ? E : S < -E ? -E : S),
      (C = C > A ? A : C < -A ? -A : C),
      (g[0] = u + b * S + M * C),
      (g[1] = f + M * S - b * C),
      Math.hypot(d - g[0], c - g[1])
    );
  }
  const r = Array.from({ length: 8 }, () => [0, 0]),
    i = [0, 0];
  function s(u, f, p, d) {
    const c = Math.hypot(f, p) || 1,
      h = d?.v ? F3((d.v[0] * f + d.v[1] * p) / c, -2, e.vite) : 0,
      g = e.accel,
      b = e.freine;
    let M = (b * u - h) / (g + b),
      y;
    if (M <= 0) y = Math.max(0.03, (h * h) / (2 * b));
    else {
      let m = h + g * M;
      if (m <= e.vite) y = (m * m - h * h) / (2 * g) + (m * m) / (2 * b);
      else {
        M = (e.vite - h) / g;
        const S = e.vite / b;
        y = h * M + (g * M * M) / 2 + e.vite * (u - M - S) + (e.vite * e.vite) / (2 * b);
      }
    }
    return d && d.depuis > e.assez ? Math.min(y, e.reste) : Math.max(0.03, y);
  }
  function a(u, f, p, d, c, h, g, b, M, y) {
    const m = Math.cos(M) * u,
      S = -Math.sin(M) * u;
    let C = !1;
    for (let v = 0; v < 4; v++) {
      let L = h - d,
        w = g - c,
        R = Math.hypot(L, w);
      (R > b && ((h = d + (L * b) / R), (g = c + (w * b) / R)), (L = h - f), (w = g - p), (R = Math.hypot(L, w)));
      const I = L * m + w * S;
      C = I < e.serre * y;
      const _ = (C ? e.longCroise : e.long) * y;
      if (R > _) ((h = f + (L * _) / R), (g = p + (w * _) / R));
      else if (C && R < e.croise * y) {
        const P = e.serre * y - I,
          z = e.croise * y - R;
        P < z || R < 0.001 ? ((h += m * P), (g += S * P)) : ((h = f + (L * e.croise * y) / R), (g = p + (w * e.croise * y) / R));
      }
    }
    {
      const v = h - d,
        L = g - c,
        w = v * v + L * L,
        R = w > 1e-6 ? ((f - d) * v + (p - c) * L) / w : 0;
      if (R > 0.05 && R < 1 && Math.hypot(d + v * R - f, c + L * R - p) < 0.15 * y) {
        const I = Math.sqrt(w),
          _ = b - e.detour * y;
        if (_ < 0.1) return -1;
        I > _ && ((h = d + (v * _) / I), (g = c + (L * _) / I));
      }
    }
    if (((i[0] = h), (i[1] = g), Math.hypot(h - d, g - c) > b + 0.02)) return -1;
    const E = h - f,
      A = g - p,
      D = (E * m + A * S) / y;
    return Math.hypot(E, A) < 0.1 * y
      ? -1
      : e.kLarge * (D < e.large[0] ? e.large[0] - D : D > e.large[1] ? D - e.large[1] : 0) + (D < e.serre - 0.01 ? e.kCroise : 0);
  }
  function o(u, f, p, d, c, h, g, b, M, y, m, S, C, E, A, D, v = null) {
    const L = r[u];
    if (n(p, d, c, b, M, S, L) < 0.01 && !D) return 0;
    let R = 1e9;
    for (const I of t) {
      const _ = e.vol + I,
        P = C + E + _,
        z = Math.exp(y * P),
        x = L[0] + (b - L[0]) * z,
        T = L[1] + (M - L[1]) * z,
        O = s(_, x - h, T - g, v),
        N = a(f, p, d, h, g, x, T, O, m, S);
      if (N < 0) continue;
      const q = i[0],
        k = i[1],
        W = e.kPas + N + e.kLong * Math.hypot(q - h, k - g) + e.kTemps * P;
      if (W >= R) continue;
      const V = r[7],
        oe = n(q, k, m, x, T, S, V),
        j =
          W +
          (oe < 0.01
            ? 0
            : u
              ? o(u - 1, -f, q, k, m, p, d, x, T, y, m, S, e.suite, e.lance, A / z, null)
              : (Math.max(0, oe - e.viable * S) * A + oe * e.kDoux) / z);
      j < R && ((R = j), D && ((D.x = q), (D.z = k), (D.T = P), (D.reste = oe), (D.cop = [L[0], L[1]])));
    }
    return R;
  }
  function l({ xi: u, w: f, pieds: p, cap: d, ech: c = 1, vole: h = null, lent: g = { g: 0, d: 0 }, profond: b = 3 }) {
    let M = null;
    for (const y of h ? [h.c] : ["g", "d"]) {
      const m = p[y === "g" ? "d" : "g"],
        S = h ? h.ici : p[y],
        C = {},
        E = h ? Math.max(0, -h.depuis) : e.lever + g[y],
        A = e.lance * (h ? Math.max(0, 1 - Math.max(0, h.depuis) / 0.1) : 1),
        D = o(b, y === "g" ? 1 : -1, m.x, m.z, m.cap ?? d, S.x, S.z, u[0], u[1], f, d, c, E, A, e.kReste, C, h);
      C.T !== void 0 && (!M || D < M.note) && (M = { ...C, note: D, c: y });
    }
    return M;
  }
  return { choisir: l, reste: n };
}
var So = 9.81,
  B3 = [0, 1, 0],
  k3 = [1, 0, 0],
  un = (e, t, n) => Math.max(t, Math.min(n, e)),
  za = (e) => ((e = un(e, 0, 1)), e * e * (3 - 2 * e)),
  Eo = (e) => U.axeAngle(k3, e),
  au = (e) => U.axeAngle(B3, e),
  j3 = (e) => U.axeAngle([0, 0, 1], e),
  Os = (e, t) => Math.atan2(Math.sin(e - t), Math.cos(e - t)),
  G3 = {
    vitesse: 1.4,
    longueur: 0.74,
    double: 0.2,
    largeur: 0.17,
    hauteur: 0.972,
    accelere: 1.5,
    ralentit: 1.6,
    tempsMin: 0.42,
    tempsMax: 0.68,
    arret: 0.5,
  },
  bl = {
    allure: 1.03,
    duree: 1.049,
    double: 0.133,
    ecart: 0.2247,
    elan: 1.57,
    arret: 0.261,
    virage: 1.063,
    virageMin: 0.8,
    virageMax: 2.2,
    pasTour: 0.5,
    prendreT: 0.1,
    prendreTd: 0.34,
    passeLarge: 0.14,
    passeMax: 0.2,
    bordVoit: 2.8,
    bordFrein: 0.3,
    bordReste: 0.6,
    arriveDe: 0.6,
    arriveK: 1.3,
    arriveV: 0.5,
    finalT: 0.5,
    devant: 1.139,
    cote: 0.74,
    rappel: 0.1718,
    fixe: 1,
    contact: 0.951,
    porter: 159.3,
    porterFrein: 24.52,
    fente: 1.2,
    hanches: 0.1,
    tronc: 565.6,
    troncFrein: 91.67,
    troncMax: 149.1,
    troncCote: 35.34,
    amorti: 0.5209,
    genou: 0.01,
    cheville: 0.7235,
    tenue: 700.8,
    presse: 42.29,
    jambe: 0.4123,
    arc: 0.0526,
    degage: 0,
    degageFort: 1.5,
    degageVite: 0.8,
    dessus: 0.03,
    dessusVoit: 0.35,
    dessusVite: 1,
    pasTourMarche: 0.2,
    trace: 0.35,
    traceV: 0.6,
    forme: 0.7,
    pied: 516.5,
    piedFrein: 94.58,
    piedMax: 300,
    piedCote: 9.267,
    piedEcart: 2781,
    chute: 0.5167,
    marches: 0.35,
    monte: 0.1,
    descend: 0.05834,
    niveau: 0.9042,
    plie: 0.008535,
    retenue: 0.3445,
    freinPente: 0.5,
    lance: 0.5,
    rattrape: 0.28,
    rattrapePied: 1e3,
    renonce: 0.4,
    hanchesPlus: 0.1,
    troncPlus: 1.7,
    troncCotePlus: 3,
  },
  e0 = {
    ...bl,
    large: 0.75,
    hanchesPlus: 0.1766,
    hanches: 0.02152,
    talon: -0.03831,
    pointe: 0.09283,
    apprend: 0.02644,
    biaisMax: 0.15,
    renonceVite: 0.1227,
    hateCharge: 1.486,
    croise: 1.467,
    contourne: 0.2401,
    hateLeve: 0.0874,
    hatePose: 0.264,
    hateLoin: 0.1455,
    hateMax: 0.5001,
    capMax: 0.9646,
    planPose: 0.15,
    brasEquilibre: 0.5,
    planFile: 0.7,
    planCote: 0.17,
    croiseLa: 0.14,
    egareFrein: 0.12,
    egare: 0.1913,
    hateMonte: 0.3,
    poids: 0.025,
    poidsVite: 2.2475,
    poidsMax: 1.1107,
    plan: 1,
    planCharge: 0.1277,
    planFixe: 0.8138,
    planTourne: 6.266,
    planTour: 1.152,
    planPasse: 0.1735,
    planLarge: 0.1775,
    planDecroise: 0.3,
    tolere: 0.04,
    croiseMax: 0.5534,
    hatePresse: 1,
    hateVol: 0.03175,
    marcheVol: 0.47,
    marcheDouble: 0.12,
    marchePlus: 0.2,
    marches: 0.5013,
    marcheRecul: -0.18,
    marcheLong: 0.6,
    marcheReste: 0.12,
    marcheSaut: 0.2,
    marcheVise: 0.04,
    marcheCote: 0.05,
    marcheAvance: 0.2678,
    marcheHaut: 0.1057,
    avanceV: 0.5,
    avancePente: 0.4,
    tempsMin: 0.4466,
    tempsMax: 0.5278,
    doux: 0.0266,
    fige: 0.95,
    suit: 0.9929,
    hauteur: 0.9353,
    reserve: 0.004,
    plieBas: 0.01097,
    duree: 1.05,
    double: 0.08,
    ecart: 0.1995,
    devant: 1.2906,
    porter: 165.3,
    porterFrein: 9.675,
    cote: 0.7289,
    rappel: 0,
    arc: 0.03911,
    forme: 0.6074,
    allure: 1.06,
    elan: 3.0434,
    jambe: 0.05,
    monte: 0.1542,
    descend: 0.1328,
    niveau: 0.8507,
    virage: 1.0347,
    virageMin: 0.9345,
    virageMax: 2.3344,
    pasTour: 0.4897,
    prendreT: 0.1092,
    prendreTd: 0.3238,
    arriveK: 1.6,
    arriveV: 0.4228,
    arriveDe: 0.4053,
    finalT: 0.3625,
    arret: 0.1812,
  },
  q3 = (e, t) => (e > 0 ? Math.exp(t * Math.log(e)) : 0),
  t0 = (e) => e * e * e,
  tf = { but: 1.4401, coin: 1.2, tour: 0.6 },
  ra = {
    ...e0,
    ecart: 0.2234,
    devant: 0.8058,
    cote: 0.6695,
    rappel: 0.2218,
    hauteur: 0.954,
    plieBas: 0.006407,
    doux: 0.0247,
    talon: 0.007116,
    pointe: 0.08529,
    suit: 0.8378,
    hanches: 0.02068,
    porter: 138.1,
    porterFrein: 20.06,
    arc: 0.03935,
    forme: 0.7572,
    allure: 0.8575,
    elan: 2.9206,
    avanceV: 0.5,
    apprend: 0.003349,
    arret: 0.2926,
    tempsMin: 0.4348,
    egareMarche: 0.5,
  },
  V3 = {
    ...e0,
    allure: 1.16,
    duree: 0.9546,
    tempsMin: 0.505,
    tempsMax: 0.535,
    double: 0.08,
    devant: 1.0161,
    porter: 236.876,
    porterFrein: 33.8814,
    hauteur: 0.9097,
    arc: 0.035,
    degage: 0.025,
    forme: 0.6757,
    doux: 0.0916,
    avanceV: 0.5584,
    elan: 1.7413,
    cote: 0.745,
    ecart: 0.1219,
    monte: 0.0799,
    descend: 0.135,
    niveau: 0.7734,
    suit: 0.8042,
  },
  Bg = { T: 0.45, Td: 0.25 },
  wo = { pas: 3, vite: 0.85, droit: 0.2, reste: 1.9, va: 0.35 },
  H3 = bl,
  ou = { raideur: bl.tronc, frein: bl.troncFrein, max: bl.troncMax, cote: bl.troncCote },
  X3 = 0.12,
  W3 = [0.1, 0.035],
  nf = G3;
function $3(e, t) {
  const n = t.appuis,
    r = n ? e0 : H3;
  let i = r;
  const s = n ? t.echelle : 1,
    a = Math.sqrt(s),
    o = n ? { ...nf, vitesse: nf.vitesse * a, longueur: nf.longueur * s } : nf,
    l = n ? t.S[t.iPg].forme.t[2] : X3,
    u = W3.map((ye) => ye * s),
    { S: f, lireP: p, lireV: d, sol: c, iPg: h, iPd: g, PIED: b, capCourant: M, masseTotale: y } = t,
    m = (ye) => (ye === "g" ? h : g),
    S = (ye) => (ye === "g" ? "d" : "g"),
    C = (ye) => (ye === "g" ? 1 : -1),
    E = (ye) => [Math.sin(ye), Math.cos(ye)],
    A = (ye) => [Math.cos(ye), -Math.sin(ye)],
    D = t.anat.indice,
    v = f.map((ye, Le) => Le).filter((ye) => !/^(tibia|pied)/.test(f[ye].nom)),
    L = v.reduce((ye, Le) => ye + f[Le].masse, 0),
    w = () => {
      const ye = [0, 0, 0],
        Le = [0, 0, 0];
      return (
        f.forEach((ee, Ce) => {
          const De = p(Ce),
            qe = d(Ce),
            $e = ee.masse / y;
          for (let ae = 0; ae < 3; ae++) ((ye[ae] += De[ae] * $e), (Le[ae] += qe[ae] * $e));
        }),
        { p: ye, v: Le }
      );
    },
    R = (ye) => M(e.lire()[m(ye)].r),
    I = (ye, Le) => {
      const ee = E(ye.cap),
        Ce = Le >= 0 ? 1 : -1,
        De = Math.abs(Le),
        qe = Ce * (l - l * Math.cos(De) + b * Math.sin(De)),
        $e = l * Math.sin(De) + b * Math.cos(De);
      return [ye.x + ee[0] * qe, ye.y + $e, ye.z + ee[1] * qe];
    };
  let _ = [0, 0, 0],
    P = 0;
  const z = (ye, Le) => {
      (t.pousser(ye, Le),
        t.pousser(
          0,
          Le.map((qe) => -qe),
        ));
      const ee = p(ye),
        Ce = p(0),
        De = ee.map((qe, $e) => qe - Ce[$e]);
      ((_[0] += De[1] * Le[2] - De[2] * Le[1]), (_[1] += De[2] * Le[0] - De[0] * Le[2]), (_[2] += De[0] * Le[1] - De[1] * Le[0]));
    },
    x = Math.PI / 180,
    T = (ye, Le) => {
      const ee = U.mul(ye, U.inv(Le)),
        Ce = ee[3] < 0 ? -1 : 1,
        De = Math.hypot(ee[0], ee[1], ee[2]),
        qe = 2 * Math.atan2(De, Math.abs(ee[3]));
      return De < 1e-6 ? [0, 0, 0] : [0, 1, 2].map(($e) => ((ee[$e] * Ce) / De) * qe);
    },
    O = (ye) => {
      const Le = e.lire(),
        ee = [0, 0, 0];
      for (const [Ce, De] of [
        [0, 0.5],
        [D("torse"), 0.5],
      ]) {
        const qe = T(ye, Le[Ce].r),
          $e = t.corps[Ce].GetAngularVelocity(),
          ae = [$e.GetX(), $e.GetY(), $e.GetZ()];
        for (let $ = 0; $ < 3; $++) ee[$] += De * (ou.raideur * qe[$] - ou.frein * ae[$]);
      }
      return ee;
    },
    N = (ye, Le, ee) => {
      const Ce = E(ee),
        De = [-0.1, 0, 0.1].map((qe) => c(ye + Ce[0] * qe, Le + Ce[1] * qe));
      return Math.abs(De[0] + De[2] - 2 * De[1]) < 0.03 && Math.abs(De[2] - De[0]) < 0.12 ? Math.atan((De[2] - De[0]) / 0.2) : 0;
    },
    q = (ye) => {
      const Le = p(m(ye)),
        ee = R(ye);
      return { x: Le[0], z: Le[2], y: c(Le[0], Le[2]), cap: ee, t: 0, p: N(Le[0], Le[2], ee) };
    },
    k = (ye) => t.semelle(m(ye)) < 0.025,
    W = { apres: 0.1, vite: 0.5, loin: 0.15, temps: 0.05, marche: 0.12 },
    V = (ye, Le, ee, Ce = 0) => {
      const De = [Le - ye[0], ee - ye[1]],
        qe = Math.hypot(...De),
        $e = (i.hanches + Ce) * e.tonus;
      return qe > 1e-6 ? [ye[0] + De[0] * Math.min(1, $e / qe), ye[1] + De[1] * Math.min(1, $e / qe)] : ye;
    },
    oe = (ye, Le, ee) => {
      const Ce = E(ye.cap),
        De = A(ye.cap),
        qe = Le - ye.x,
        $e = ee - ye.z,
        ae = un(qe * Ce[0] + $e * Ce[1], -u[0], u[0]),
        $ = un(qe * De[0] + $e * De[1], -u[1], u[1]);
      return [ye.x + Ce[0] * ae + De[0] * $, ye.z + Ce[1] * ae + De[1] * $];
    },
    j = (ye, Le, ee, Ce) => {
      const De = [Le.x - ye.x, Le.z - ye.z],
        qe = Pt(De[0], 2) + Pt(De[1], 2) || 1,
        $e = un(((ee - ye.x) * De[0] + (Ce - ye.z) * De[1]) / qe, 0, 1),
        ae = { x: ye.x + De[0] * $e, z: ye.z + De[1] * $e, cap: ye.cap };
      return oe(ae, ee, Ce);
    },
    te = (ye, Le) => {
      let ee = c(ye[0], ye[1]);
      for (let Ce = 0.1; Ce < i.bordVoit; Ce += 0.1) {
        const De = c(ye[0] + Le[0] * Ce, ye[1] + Le[1] * Ce);
        if (Math.abs(De - ee) > 0.06) return Ce;
        ee = De;
      }
      return 9;
    },
    Z = Object.fromEntries(["g", "d"].map((ye) => [ye, ["cuisse_", "tibia_", "pied_"].map((Le) => D(Le + ye))]));
  function me(ye, Le, ee) {
    const Ce = C(ye),
      De = Z[ye].map(p),
      qe = Z[S(ye)].map(p),
      $e = (ae) => {
        const $ = ae > qe[1][1] ? 0 : 1,
          be = un((qe[$][1] - ae) / (qe[$][1] - qe[$ + 1][1] || 1), 0, 1);
        return [0, 2].map((Ie) => qe[$][Ie] + (qe[$ + 1][Ie] - qe[$][Ie]) * be);
      };
    for (let ae = 0; ae < 2; ae++)
      for (let $ = ae ? 1 : 0; $ <= 6; $++) {
        const be = [0, 1, 2].map((Je) => De[ae][Je] + ((De[ae + 1][Je] - De[ae][Je]) * $) / 6),
          Ie = $e(be[1]),
          Ge = be[0] - Ie[0],
          We = be[2] - Ie[1];
        if (Ce * (Ge * ee[0] + We * ee[1]) < 0) return Ge * Le[0] + We * Le[1] >= 0 ? 1 : -1;
      }
    return 0;
  }
  function B(ye, Le, ee, Ce) {
    const De = [Ce.x - ee[0], Ce.z - ee[2]],
      qe = De[0] * De[0] + De[1] * De[1];
    if (qe < 0.03 || ye.t > ye.T) return null;
    const $e = ((Le.x - ee[0]) * De[0] + (Le.z - ee[2]) * De[1]) / qe;
    if ($e < 0.05 || $e > 1.05) return null;
    const ae = ee[0] + De[0] * $e - Le.x,
      $ = ee[2] + De[1] * $e - Le.z;
    if (Math.hypot(ae, $) > i.planPasse * s) return null;
    const be = E(Le.cap),
      Ie = Math.sqrt(qe),
      Ge = A(Le.cap),
      We = (De[0] * be[0] + De[1] * be[1]) / Ie;
    if (Math.abs(We) > i.planFile) {
      const je = C(ye.libre);
      return [Le.x + Ge[0] * je * i.planCote * s, Le.z + Ge[1] * je * i.planCote * s];
    }
    const Je = me(ye.libre, be, Ge);
    ye.cotePasse ??= (Je || null) ?? (ae * be[0] + $ * be[1] + 0.3 * ((Ce.x - Le.x) * be[0] + (Ce.z - Le.z) * be[1]) >= 0 ? 1 : -1);
    const ze = (Je ? i.planDecroise : i.planLarge) * s;
    return [Le.x + be[0] * ye.cotePasse * ze, Le.z + be[1] * ye.cotePasse * ze];
  }
  const Y = n ? z3() : null,
    H = (ye) => ({ x: ye.x, z: ye.z, cap: ye.cap });
  let K = !1;
  function ne() {
    if (K) {
      K = !1;
      for (const ye of ["g", "d"]) (t.jambeSouple(ye, 1), t.frotter(m(ye), 1.2));
      ((e.reflexe = null), (e.reflexeVif = 1));
    }
  }
  function Q(ye, Le, ee) {
    const Ce = p(h),
      De = p(g),
      qe = (je) => je[0] * Le[0] + je[2] * Le[1],
      $e = d(0),
      ae = A(ee),
      $ = w(),
      be = Math.sqrt(So / 0.95),
      Ie = [$.p[0] + $.v[0] / be, $.p[2] + $.v[2] / be],
      Ge = (Ie[0] - (Ce[0] + De[0]) / 2) * ae[0] + (Ie[1] - (Ce[2] + De[2]) / 2) * ae[1];
    let We = Math.abs(qe(Ce) - qe(De)) > 0.06 && Math.hypot($e[0], $e[2]) < 0.7 ? (qe(Ce) < qe(De) ? "g" : "d") : Ge > 0 ? "d" : "g";
    const Je = Math.hypot($e[0], $e[2]) > 0.6;
    if (Je) {
      const je = (nt) => t.semelle(m(nt));
      We = Math.abs(je("g") - je("d")) > 0.02 ? (je("g") > je("d") ? "g" : "d") : qe(Ce) < qe(De) ? "g" : "d";
    }
    if (ye.surpris && !ye.installe) {
      const je = $e[0] * ae[0] + $e[2] * ae[1];
      Math.abs(je) > 0.6 * Math.hypot($e[0], $e[2]) && Math.abs(je) > 0.3 && (We = je > 0 ? "g" : "d");
    }
    if (n && ye.surpris && !ye.installe)
      if (i.plan) {
        const je = Y.choisir({
          xi: Ie,
          w: Math.sqrt(So / Math.max(0.6, $.p[1] - ye.sol)),
          pieds: { g: H(q("g")), d: H(q("d")) },
          cap: ee,
          ech: s,
          lent: { g: i.planCharge * Math.max(0, n.charge("g") - 0.5), d: i.planCharge * Math.max(0, n.charge("d") - 0.5) },
        });
        je && (We = je.c);
      } else {
        let je = null;
        for (const nt of ["g", "d"]) {
          const xe = q(S(nt)),
            Ye = nt === "g" ? Ce : De;
          let ce = 0.3,
            _e = null;
          for (let Qe = 0; Qe < 3; Qe++) {
            const Ze = oe(xe, ...Ie),
              He = Math.exp(be * ce);
            ((_e = [Ze[0] + (Ie[0] - Ze[0]) * He, Ze[1] + (Ie[1] - Ze[1]) * He]),
              (ce = i.hateLeve + un(i.hatePose + i.hateLoin * Math.hypot(_e[0] - Ye[0], _e[1] - Ye[2]), 0.2, i.hateMax)));
          }
          const ue = C(nt) * ((_e[0] - xe.x) * ae[0] + (_e[1] - xe.z) * ae[1]),
            we =
              Math.hypot(_e[0] - Ye[0], _e[1] - Ye[2]) +
              0.7 * Math.hypot(_e[0] - xe.x, _e[1] - xe.z) +
              i.croise * Math.max(0, 0.08 - ue) +
              i.hateCharge * Math.max(0, 0.4 - n.charge(S(nt)));
          (!je || we < je.cout) && (je = { cout: we, k: nt });
        }
        We = je.k;
      }
    let ze = null;
    if (n) {
      const je = t.semelle(h),
        nt = t.semelle(g);
      Math.abs(je - nt) > 0.08 && Math.min(je, nt) < 0.03 && ((ze = je > nt ? "g" : "d"), (We = ze));
    }
    ((ye.f = { appui: S(We), libre: We, t: 0, T: 0.6, prendre: !Je && !ze, lance: Je || !!ze, A: { g: q("g"), d: q("d") }, n: 0 }),
      (ye.f.solDe = ye.sol),
      (ye.v ??= Math.max(0, $.v[0] * Le[0] + $.v[2] * Le[1])),
      (K = !0));
  }
  function se(ye, Le, ee, Ce) {
    ((Le.plan = null), (Le.monte = Le.deux = !1));
    const De = Le.A[Le.appui],
      qe = Le.A[Le.libre];
    if (Ce || Math.abs(De.p) + Math.abs(qe.p) > 0.05) return;
    const $e = A(Le.cap1 ?? ye.cap),
      ae = C(Le.appui),
      $ = (Ge, We) => [De.x + ee[0] * Ge - $e[0] * ae * We, De.z + ee[1] * Ge - $e[1] * ae * We];
    Le.deux = Math.abs(De.y - qe.y) > 0.06;
    let be = Le.deux;
    for (let Ge = 0; Ge < 0.8 && !be; Ge += 0.05) {
      const We = $(Ge, ra.ecart);
      Math.abs(c(...We) - De.y) > 0.06 && Math.abs(N(...We, Le.cap1 ?? ye.cap)) < 0.05 && (be = !0);
    }
    if (!be) return;
    const Ie = [];
    for (let Ge = ra.marcheRecul; Ge <= ra.marcheLong + 1e-6; Ge += 0.03) {
      const We = $(Ge, ra.ecart);
      if (!t.platLa(...We, ee)) continue;
      const Je = c(...We);
      Math.abs(Je - De.y) > 0.26 ||
        Ie.push({
          f: Ge,
          y: Je,
          plat: (ze) => {
            const je = $(Ge, ze);
            return Math.abs(c(...je) - Je) < 0.03 && t.platLa(...je, ee);
          },
        });
    }
    Ie.length && (Le.plan = { dir: ee, n: $e, s: ae, ou: $, places: Ie, de: null, choix: null });
  }
  function he(ye, Le, ee, Ce) {
    !Le.plan.leve && Le.t > Le.Td + 0.02 && (Le.plan.leve = !0);
    const De = Le.plan,
      qe = !De.leve,
      $e = (ra.cote * ra.ecart) / (Math.exp(Ce * 0.55) + 1),
      ae = Le.A[Le.appui],
      $ = Le.A[Le.libre],
      be = (nt, xe) => [(nt - ae.x) * De.dir[0] + (xe - ae.z) * De.dir[1], -De.s * ((nt - ae.x) * De.n[0] + (xe - ae.z) * De.n[1])],
      Ie = p(m(Le.libre)),
      Ge = De.de && !qe ? De.de : [...be(Ie[0], Ie[2]), $.y];
    (qe && (De.de = Ge), (De.de ??= Ge));
    const We = !qe && De.choix && Le.but && Le.t - Le.Td > 0.08,
      Je = O3({
        xi: be(...ee),
        w: Ce,
        libre: Ge,
        depart: Ge,
        places: We ? De.places.filter((nt) => Math.abs(nt.f - De.choix.f) < 0.035 && Math.abs(nt.y - De.choix.y) < 0.03) : De.places,
        y: ae.y,
        ecart: ra.ecart,
        by: $e,
        vol: Math.max(0, Le.t - Le.Td),
        double: qe,
        precedent: De.choix?.f ?? null,
      });
    if (!Je) return;
    De.choix = Je;
    const [ze, je] = De.ou(Je.f, Je.c);
    (Le.but && We
      ? ((Le.but.x += (ze - Le.but.x) * 0.3), (Le.but.z += (je - Le.but.z) * 0.3))
      : (Le.but = { x: ze, z: je, y: Je.y, cap: Le.cap1 ?? ye.cap, p: 0, impose: !0 }),
      (Le.monte = Math.abs(Je.y - $.y) > 0.06),
      qe && (Je.t1 < 0.02 && (De.leve = !0), (Le.Td = De.leve ? Le.t : Le.t + Je.t1)));
    {
      const nt = Le.t + Je.t1 + Je.t2,
        xe = Math.max(0, Le.t - Le.Td);
      Le.T = qe || xe < 0.05 ? nt : Le.T + un(nt - Le.T, -0.03, xe > 0.3 ? 0 : 0.03);
    }
    De.cop = De.ou(...Je.p);
  }
  function Ee(ye) {
    if (ye.frein || ye.nFinal || ye.pres || ye.f.n < wo.pas || !(ye.vm > wo.vite)) return !1;
    const { p: Le } = w(),
      ee = ye.chemin[ye.k],
      Ce = [ee[0] - Le[0], ee[1] - Le[2]],
      De = Math.hypot(...Ce),
      qe = [Ce[0] / De, Ce[1] / De];
    return (
      De > wo.reste &&
      Math.abs(Os(Math.atan2(Ce[0], Ce[1]), ye.cap ?? 0)) < wo.droit &&
      (!wo.va || Math.abs(Os(Math.atan2(w().v[0], w().v[2]), ye.cap ?? 0)) < wo.va) &&
      Math.abs(ye.f.A[ye.f.appui].p) < 0.03 &&
      te([Le[0], Le[2]], qe) > wo.reste &&
      [0.5, 1, 1.5].every(($e) => Math.abs(N(Le[0] + qe[0] * $e, Le[2] + qe[1] * $e, Math.atan2(qe[0], qe[1]))) < 0.03)
    );
  }
  const Ae = () => (e.prises?.porte() ?? []).reduce((ye, Le) => ye + Le.masse, 0) > 0.05 * t.masseTotale;
  function le(ye) {
    if (ye.frein) return !1;
    if (ye.nFinal || ye.pres) return !0;
    const { p: Le } = w(),
      ee = ye.chemin[ye.k],
      Ce = ye.chemin[ye.k + 1],
      De = [ee[0] - Le[0], ee[1] - Le[2]],
      qe = Math.hypot(...De),
      $e = Math.atan2(De[0], De[1]);
    return qe < 0.05
      ? !0
      : (!Ce && qe < tf.but) ||
          Math.abs(Os($e, ye.cap ?? $e)) > tf.tour ||
          (!!Ce && qe < tf.coin && Math.abs(Os(Math.atan2(Ce[0] - ee[0], Ce[1] - ee[1]), $e)) > tf.tour);
  }
  function Pe(ye, Le, ee, Ce, De) {
    n &&
      (ee.f && ee.f.t === 0 && ((ee.f.prudent = le(ee) || Ae()), (ee.f.lancee = !ee.f.prudent && !ee.f.plan && Ee(ee))),
      (i = ee.f?.plan || ee.f?.prudent ? ra : ee.f?.lancee ? V3 : r));
    const qe = p(0),
      $e = w(),
      ae = [$e.p[0], $e.p[2]],
      $ = [$e.v[0], $e.v[2]],
      be = ee.frein && !ee.installe,
      Ie = be && ee.surpris,
      Ge = Math.hypot(...$),
      We = ee.pres || ee.nFinal;
    if (n && i.trace && !be && !ee.course && !We)
      for (ee.ligne !== ee.chemin && ((ee.ligne = ee.chemin), (ee.ligneDe = ae.slice())); ee.k < ee.chemin.length - 1;) {
        const ot = ee.k > 0 ? ee.chemin[ee.k - 1] : ee.ligneDe,
          Dt = ee.chemin[ee.k],
          Vt = [Dt[0] - ot[0], Dt[1] - ot[1]],
          Wt = Math.hypot(...Vt) || 1e-6;
        if (((ae[0] - ot[0]) * Vt[0] + (ae[1] - ot[1]) * Vt[1]) / Wt < Wt - 0.1) break;
        ee.k++;
      }
    const Je = Ce(ee, qe),
      ze = [Je[0] - ae[0], Je[1] - ae[1]],
      je = Math.hypot(...ze),
      nt = ee.k >= ee.chemin.length - 1,
      xe = ee.pivote ? ee.capEtape : M(e.pose[0]);
    let Ye = ze;
    if (n && i.trace && !be && !ee.course && !We) {
      const ot = ee.k > 0 ? ee.chemin[ee.k - 1] : ee.ligneDe,
        Dt = [Je[0] - ot[0], Je[1] - ot[1]],
        Vt = Math.hypot(...Dt) || 1e-6;
      let Wt = un(((ae[0] - ot[0]) * Dt[0] + (ae[1] - ot[1]) * Dt[1]) / Vt, 0, Vt) + i.trace + i.traceV * Ge,
        en = ee.k,
        gn = ot,
        An = Je,
        xn = Vt;
      for (; Wt > xn && en < ee.chemin.length - 1;)
        ((Wt -= xn), en++, (gn = An), (An = ee.chemin[en]), (xn = Math.hypot(An[0] - gn[0], An[1] - gn[1]) || 1e-6));
      ((Wt = Math.min(1, Wt / xn)), (Ye = [gn[0] + (An[0] - gn[0]) * Wt - ae[0], gn[1] + (An[1] - gn[1]) * Wt - ae[1]]));
    }
    nt && !be && ee.reste < i.arriveDe && (ee.pres = !0);
    const ce = ee.pres || ee.nFinal,
      _e = Math.hypot(...Ye);
    let ue = je > 0.05 && _e > 0.05 && !ce ? [Ye[0] / _e, Ye[1] / _e] : E(xe),
      we = je > 0.05 && !ce && !be ? Math.atan2(ue[0], ue[1]) : xe;
    (be && Ge > 0.15 && (ue = [$[0] / Ge, $[1] / Ge]), (ee.cap ??= M(Le)));
    const Qe = Os(we, ee.cap),
      Ze = un(i.virage / Math.max(0.5, Ge), i.virageMin, i.virageMax) * (e.socle ? 1 + 0.5 * un(1.5 - 2 * Ge, 0, 1) : 1) * e.vitesse,
      He = ee.f;
    if (n && Ie && i.plan && He?.but) {
      const ot = He.A[He.appui],
        Dt = He.but.x - ot.x,
        Vt = He.but.z - ot.z,
        Wt = A(ee.cap),
        en = E(ee.cap),
        gn = C(He.libre),
        An = gn * (Dt * Wt[0] + Vt * Wt[1]);
      if (Math.hypot(Dt, Vt) > 0.25 && An < 0.1 * s) {
        const xn = p(m(He.libre));
        ((He.cotePasse ??= (xn[0] - ot.x) * en[0] + (xn[2] - ot.z) * en[1] + 0.3 * (Dt * en[0] + Vt * en[1]) >= 0 ? 1 : -1), (He.tourne ??= 0));
        const Bn = Math.min(i.planTourne * ye, i.planTour - He.tourne);
        Bn > 0 && ((He.tourne += Bn), (ee.cap -= gn * He.cotePasse * Bn));
      }
    } else if (!He || be || ce) ee.cap += un(Qe, -Ze * ye, Ze * ye);
    else {
      if (He.cap1 === void 0 || He.t === 0) {
        He.cap0 = ee.cap;
        const ot = (ee.vm ?? 0) < 0.5 && (He.plan || Math.abs(He.A.g.y - He.A.d.y) > 0.06 || te(ae, ue) < 0.5) ? i.pasTourMarche : i.pasTour;
        He.cap1 = ee.cap + un(Qe, -Ze * ot, Ze * ot);
      }
      ((ee.cap = He.cap0 + (He.cap1 - He.cap0) * un((He.t + ye) / He.T, 0, 1)), (ue = E(He.cap1)));
    }
    if (n) {
      const ot = M(Le),
        Dt = Os(ee.cap, ot);
      if (Math.abs(Dt) > i.capMax) {
        const Vt = ot + Math.sign(Dt) * i.capMax;
        (He && He.cap1 !== void 0 && ((He.cap0 = Vt), (He.cap1 = Vt + un(Os(He.cap1, Vt), -0.3, 0.3))), (ee.cap = Vt));
      }
    }
    (!be && !ce && je > 0.05 && (e.pose[0] = U.mul(au(Os(we, xe)), e.pose[0])), ee.f || Q(ee, ue, ee.cap));
    const fe = ee.f,
      Xe = fe.A[fe.appui],
      Ue = fe.A[fe.libre],
      Fe = C(fe.appui),
      at = ee.sol,
      vt = Math.max(0.6, $e.p[1] - at),
      ft = Math.sqrt(So / vt),
      pt = Math.atan2(ue[0], ue[1]),
      yt = Xe.p < -0.05 || (!be && !ce && [0.5, 1].some((ot) => N(ae[0] + ue[0] * ot, ae[1] + ue[1] * ot, pt) < -0.05)),
      Bt = be || ce ? 9 : te(ae, ue),
      tn = Math.abs(Xe.p) < 0.03 && Math.abs((fe.but?.y ?? Xe.y) - Ue.y) > 0.06,
      ln =
        i.allure *
        o.vitesse *
        e.vitesse *
        (0.55 + 0.45 * e.tonus) *
        (0.4 + 0.6 * Math.min(e.jambes.g, e.jambes.d)) *
        (tn ? i.marches : 1) *
        (1 - 0.9 * Math.min(0.5, Math.abs(Xe.p)) - (yt ? i.retenue : 0)),
      mn = ee.chemin[ee.k + 1],
      nn = !nt && mn ? Math.abs(Os(Math.atan2(mn[0] - Je[0], mn[1] - Je[1]), Math.atan2(ze[0], ze[1]))) : 0,
      Xt = nn > 0.3 ? Math.sqrt(Pt(ln * un(1.15 - nn * 0.55, 0.3, 1), 2) + 2 * 0.6 * Math.max(0, je - 0.4)) : 9,
      Ln = Math.sqrt(Pt(ln * (tn ? 1 : i.marches), 2) + 2 * i.bordFrein * Math.max(0, Bt - i.bordReste)),
      Sn =
        be || ee.nFinal
          ? 0
          : ee.pres
            ? un((ze[0] * ue[0] + ze[1] * ue[1]) * i.arriveK, -0.35, i.arriveV)
            : Math.min(ln, Xt, Ln, Math.sqrt(2 * i.arret * (yt ? i.freinPente : 1) * Math.max(0, ee.reste - 0.4)) + 0.3) *
              Math.max(0, Math.cos(un(Qe * 1.2, -1.57, 1.57)));
    (be && (ee.v *= Math.exp(-ye / (n && Ie ? i.renonceVite : i.renonce))), (ee.v += un(Sn - ee.v, -o.ralentit * ye, i.elan * ye)));
    const hn = $[0] * ue[0] + $[1] * ue[1];
    ((ee.vm = ee.vm === void 0 ? hn : ee.vm + ((hn - ee.vm) * ye) / 0.4),
      (ee.v = Math.min(ee.v, Math.max(0, n ? ee.vm : hn) + (n ? (Math.abs(Xe.p) > 0.05 ? i.avancePente : i.avanceV) : 0.55))));
    const Me = n ? Math.max(Math.abs(ee.v), Math.abs(ee.vm)) : Math.max(Math.abs(ee.v), Math.abs(hn) * 0.95),
      Te =
        (i.duree *
          un((o.longueur / o.vitesse) * Math.sqrt(o.vitesse / Math.max(0.3, Me)), n ? i.tempsMin * a : o.tempsMin, n ? i.tempsMax * a : o.tempsMax)) /
        Pt(un(e.vitesse, 0.7, 1.3), 0.5);
    (fe.t === 0 &&
      ((fe.T = Ie
        ? n
          ? 0.36
          : i.rattrape
        : be
          ? 0.5
          : fe.prendre
            ? ee.pivote
              ? Bg.T
              : Te + i.prendreT
            : fe.lance
              ? Math.min(Te, i.lance)
              : ee.nFinal
                ? i.finalT
                : Te),
      (fe.solDe = ee.sol),
      (fe.Td = fe.prendre ? (Ie ? (n ? i.hateLeve : 0.1) : ee.pivote ? Bg.Td : i.prendreTd) : fe.lance ? 0 : i.double * fe.T),
      n && se(ee, fe, ue, be || ee.pivote || (ee.nFinal && Math.abs(Xe.y - Ue.y) < 0.06))),
      (fe.t += ye),
      (ee.ecoule = (ee.ecoule || 0) + ye),
      n && fe.plan && !fe.prendre && he(ee, fe, [ae[0] + $[0] / ft, ae[1] + $[1] / ft], ft));
    let G = null;
    if (n && !Ie && fe.but?.fixe && fe.t < fe.Td && fe.t + ye >= fe.Td && !fe.plan?.choix && (fe.poids ?? 0) < i.poidsMax) {
      const ot = [ae[0] + $[0] / ft, ae[1] + $[1] / ft],
        Dt = Math.exp(ft * (fe.T - fe.t)),
        Vt = [0, 1].map((gn) => (fe.but.suite[gn] - ot[gn] * Dt) / (1 - Dt)),
        Wt = oe(Xe, ...Vt),
        en = j(Xe, Ue, ...ot);
      if (Math.hypot(Vt[0] - Wt[0], Vt[1] - Wt[1]) > i.poids && Math.hypot(en[0] - ot[0], en[1] - ot[1]) < 0.04) {
        ((fe.poids = (fe.poids ?? 0) + ye), (fe.t -= ye));
        const gn = [0, 1].map((An) => Wt[An] + (fe.but.suite[An] - Wt[An]) / Dt);
        G = j(Xe, Ue, ot[0] - (gn[0] - ot[0]) * i.poidsVite, ot[1] - (gn[1] - ot[1]) * i.poidsVite);
      }
    }
    const pe = fe.T,
      ve = Math.max(0.04, pe - fe.t) + i.double * pe * 0.5,
      X = ee.v * pe,
      re = Math.exp(ft * pe),
      F = A(fe.cap1 ?? ee.cap),
      J = [ae[0] + $[0] / ft, ae[1] + $[1] / ft],
      ge = k(fe.appui) || (fe.t < fe.Td && k(fe.libre)),
      Se = Math.min(1.1, Math.abs(X) / o.longueur),
      Re = Fe * Math.cos(Math.PI * un(fe.t / pe, 0, 1)) * Se,
      Ve = O(U.mul(au(ee.cap - 0.09 * Re), Eo(0.03 + 0.03 * Se))),
      et = ge ? e.tonus : 0;
    {
      const ot = A(ee.cap),
        Dt = E(ee.cap),
        Vt = Ie ? i.troncPlus : 1,
        Wt = un(Ve[0] * ot[0] + Ve[2] * ot[1], -ou.max * Vt * et, ou.max * Vt * et),
        en = ou.cote * (Ie ? i.troncCotePlus : 1) * et,
        gn = un(Ve[0] * Dt[0] + Ve[2] * Dt[1], -en, en);
      ((Ve[0] = ot[0] * Wt + Dt[0] * gn), (Ve[2] = ot[1] * Wt + Dt[1] * gn), (Ve[1] = un(Ve[1], -60 * et, 60 * et)));
    }
    if ((t.tenir(0), n)) (Ve.fill(0), (_ = [0, 0, 0]));
    else
      for (const ot of [0, 1, 2])
        t.tordre(
          ot,
          Ve.map((Dt) => Dt / 3),
        );
    const tt = Ve[0] + _[0] * (1 - i.amorti),
      rt = Ve[2] + _[2] * (1 - i.amorti);
    if (!n) for (const ot of [0, 1, 2]) t.tordre(ot, [(-_[0] * i.amorti) / 3, 0, (-_[2] * i.amorti) / 3]);
    _ = [0, 0, 0];
    const ut = [rt / (y * So), -tt / (y * So)];
    n &&
      fe.t <= ye * 1.5 &&
      fe.n > 1 &&
      !be &&
      ee.appris !== fe.n &&
      ((ee.appris = fe.n), (ee.biais = un((ee.biais || 0) + i.apprend * un(ee.v - ee.vm, -0.5, 0.5), -0.08, i.biaisMax)));
    const dt = (i.devant * X) / (re - 1) + i.rappel * un(ee.v - ee.vm, -0.4, 0.4) + ((n && !be && ee.biais) || 0),
      it = (i.cote * i.ecart) / (re + 1),
      st = ee.pres && !ee.nFinal ? un((ze[0] * F[0] + ze[1] * F[1]) * 0.9, -0.25, 0.25) * pe : 0,
      gt = st / (re - 1),
      Mt = fe.t < fe.Td;
    let ht, _t;
    if (n && fe.plan?.choix && Mt && !fe.prendre) ((_t = fe.plan.choix.t1 > 0.01 ? fe.plan.cop : [Xe.x, Xe.z]), (ht = _t));
    else if (fe.prendre && Mt) {
      ht = [Xe.x - F[0] * Fe * 0.02 + ue[0] * X * 0.15, Xe.z - F[1] * Fe * 0.02 + ue[1] * X * 0.15];
      const ot = Math.exp(ft * Math.max(0.06, fe.Td - fe.t));
      _t = j(Xe, Ue, (ht[0] - J[0] * ot) / (1 - ot) + ut[0], (ht[1] - J[1] * ot) / (1 - ot) + ut[1]);
      const Dt = (J[0] - Xe.x) * F[0] + (J[1] - Xe.z) * F[1],
        Vt = n ? j(Xe, Ue, ...J) : J,
        Wt = n && Math.hypot(Vt[0] - J[0], Vt[1] - J[1]) > 0.05;
      (!(n && Ie) && !Wt && fe.t > fe.Td - 2 * ye && Math.abs(Dt) > 0.075 && (fe.attente = (fe.attente || 0) + ye) < 0.4 && (fe.t -= ye),
        Wt && !Ie && (ee.egare = (ee.egare ?? 0) + ye));
    } else {
      ht = fe.but?.fixe
        ? [Xe.x + (fe.but.suite[0] - Xe.x), Xe.z + (fe.but.suite[1] - Xe.z)]
        : fe.but?.impose
          ? [fe.but.x + ue[0] * dt + F[0] * Fe * it, fe.but.z + ue[1] * dt + F[1] * Fe * it]
          : [Xe.x + ue[0] * (X + dt) - F[0] * (Fe * (i.ecart - it) - st - gt), Xe.z + ue[1] * (X + dt) - F[1] * (Fe * (i.ecart - it) - st - gt)];
      const ot = Math.exp(ft * ve),
        Dt = [(ht[0] - J[0] * ot) / (1 - ot) + ut[0], (ht[1] - J[1] * ot) / (1 - ot) + ut[1]];
      if (n && !Ie) {
        const Wt = E(Xe.cap),
          en = un((fe.t - fe.Td) / Math.max(0.1, pe - fe.Td), 0, 1),
          gn = i.talon + (i.pointe - i.talon) * en,
          An = (Dt[0] - Xe.x) * Wt[0] + (Dt[1] - Xe.z) * Wt[1],
          xn = un(gn + i.suit * (An - gn), i.talon - 0.04, i.pointe + 0.015) - An;
        ((Dt[0] += Wt[0] * xn), (Dt[1] += Wt[1] * xn), (fe.avance = (i.pointe - gn) / 2));
      } else fe.avance = 0;
      const Vt = oe(Xe, ...Dt);
      if (((_t = V(Vt, ...Dt, Ie ? i.hanchesPlus : 0)), (ee.hanche = Math.hypot(_t[0] - Vt[0], _t[1] - Vt[1])), Mt)) {
        const Wt = za(fe.t / fe.Td),
          en = E(Ue.cap),
          gn = [Ue.x + en[0] * u[0], Ue.z + en[1] * u[0]];
        _t = [gn[0] + (_t[0] - gn[0]) * Wt, gn[1] + (_t[1] - gn[1]) * Wt];
      }
    }
    G && (_t = G);
    const Et = be || ce ? ee.cap : (fe.cap1 ?? ee.cap),
      mt = ue,
      Ct = A(Et),
      St = un((fe.t - fe.Td) / (pe - fe.Td), 0, 1.4),
      Rt = Math.exp(ft * ve),
      Ot = E(Xe.cap),
      Ut = [_t[0] - ut[0] + Ot[0] * (fe.avance || 0), _t[1] - ut[1] + Ot[1] * (fe.avance || 0)],
      Nt = [Ut[0] + (J[0] - Ut[0]) * Rt, Ut[1] + (J[1] - Ut[1]) * Rt];
    if (((fe.fin = Nt), n && fe.but?.fixe && !Mt && St < 0.85)) {
      const ot = (fe.but.base ??= [fe.but.x, fe.but.z]),
        Dt = [Nt[0] - fe.but.suite[0], Nt[1] - fe.but.suite[1]],
        Vt = Math.hypot(...Dt),
        Wt = Vt > i.tolere ? Math.min(0.4, Vt - i.tolere) / Vt : 0,
        en = ot[0] + Dt[0] * Wt,
        gn = ot[1] + Dt[1] * Wt;
      ((fe.but.x += (en - fe.but.x) * 0.3), (fe.but.z += (gn - fe.but.z) * 0.3));
      const An = Math.hypot(fe.but.x - Xe.x, fe.but.z - Xe.z),
        xn = i.large * s;
      (An > xn && ((fe.but.x = Xe.x + ((fe.but.x - Xe.x) * xn) / An), (fe.but.z = Xe.z + ((fe.but.z - Xe.z) * xn) / An)),
        (fe.but.y = c(fe.but.x, fe.but.z)));
    }
    const kt =
      n && Ie && i.plan && !fe.but?.fixe && (Mt || !fe.but || St < i.planFixe)
        ? Y.choisir({
            xi: J,
            w: ft,
            pieds: { [fe.appui]: H(Xe), [fe.libre]: H(Ue) },
            cap: ee.cap,
            ech: s,
            vole: {
              c: fe.libre,
              depuis: fe.t - fe.Td,
              ici: { x: p(m(fe.libre))[0], z: p(m(fe.libre))[2] },
              v: Mt ? null : [d(m(fe.libre))[0], d(m(fe.libre))[2]],
              part: Mt ? null : fe.de,
            },
          })
        : null;
    if (kt) ((fe.but = { x: kt.x, z: kt.z, y: c(kt.x, kt.z), cap: Et, p: N(kt.x, kt.z, Et), impose: !0, plan: !0 }), (fe.T = fe.t + kt.T));
    else if (!(n && Ie && i.plan && fe.but?.plan)) {
      if (!(n && fe.plan?.choix)) {
        if (!fe.but?.fixe && (St < i.fixe || !fe.but)) {
          let ot = Nt[0] - mt[0] * dt - Ct[0] * (Fe * it + gt),
            Dt = Nt[1] - mt[1] * dt - Ct[1] * (Fe * it + gt);
          const Vt = -Fe * ((ot - Xe.x) * Ct[0] + (Dt - Xe.z) * Ct[1]),
            Wt = Vt < -0.05 ? -(n && Ie ? i.croiseMax : 0.3) : 0.1;
          (n && !Ie && (ee.croise = !Mt && fe.n > 0 && Vt < -i.croiseLa ? (ee.croise ?? 0) + ye : 0),
            Vt < Wt && ((ot -= Ct[0] * Fe * (Wt - Vt)), (Dt -= Ct[1] * Fe * (Wt - Vt))));
          const en = Math.hypot(ot - Xe.x, Dt - Xe.z),
            gn = 0.98 * s;
          (en > 0.82 * s && !Mt && !(n && Ie && !i.hatePresse) && (fe.t += ye * Math.min(1.5, (en - 0.82 * s) * 5)),
            en > gn && ((ot = Xe.x + ((ot - Xe.x) * gn) / en), (Dt = Xe.z + ((Dt - Xe.z) * gn) / en)));
          const An = [ot, Dt];
          if (
            (([ot, Dt] = t.poserPied(ot, Dt, mt, Xe)),
            (!fe.but || St < 0.55 || Math.abs(c(ot, Dt) - fe.but.y) < 0.06) &&
              (fe.but = { x: ot, z: Dt, y: c(ot, Dt), cap: Et, p: N(ot, Dt, Et), impose: Math.hypot(ot - An[0], Dt - An[1]) > 0.02 }),
            fe.but.impose && !Mt)
          ) {
            const xn = (ot - Xe.x) * mt[0] + (Dt - Xe.z) * mt[1] + dt,
              Bn = (J[0] - Xe.x) * mt[0] + (J[1] - Xe.z) * mt[1];
            Bn > 0.03 && xn > Bn && (fe.T = un(fe.t + Math.log(xn / Bn) / ft - i.double * pe * 0.5, Math.max(0.36, fe.t + 0.06), 0.72));
          }
        }
      }
    }
    if (n && Ie && Mt && fe.but && !fe.but.plan) {
      const ot = Math.hypot(fe.but.x - Ue.x, fe.but.z - Ue.z);
      fe.T = fe.Td + un(i.hatePose + i.hateLoin * ot, 0.2, i.hateMax);
    }
    if (n) {
      const ot = fe.but.x + ue[0] * dt + F[0] * Fe * it - Nt[0],
        Dt = fe.but.z + ue[1] * dt + F[1] * Fe * it - Nt[1],
        Vt = fe.but.fixe ? Math.hypot(fe.but.suite[0] - Nt[0], fe.but.suite[1] - Nt[1]) : Math.hypot(ot, Dt);
      ((ee.loin = Vt),
        (ee.egare = !Ie && !Mt && Vt > (ee.frein && fe.n === 0 ? i.egareFrein : fe.plan ? ra.egareMarche : i.egare) ? (ee.egare ?? 0) + ye : 0));
    }
    const lt = fe.but,
      bt = lt.y - Ue.y,
      jt = Math.min(0.022, 0.03 * Math.abs(X)),
      Ft = (2 * Math.PI * (fe.t - fe.Td / 2)) / pe,
      Gt = za(fe.t / pe),
      sn = Math.abs(Xe.p) + Math.abs(lt.p || 0) > 0.05,
      bn = Math.min(Xe.y, lt.y) + (lt.y < Xe.y ? i.descend : i.monte) * Math.abs(Xe.y - lt.y),
      Rn = sn ? [-0.2, 0, 0.2].reduce((ot, Dt) => ot + c(ae[0] + ue[0] * Dt, ae[1] + ue[1] * Dt) / 3, 0) : 0,
      Jt = sn ? (lt.y < Xe.y - 0.03 ? Rn - i.plie : Rn) : fe.solDe + (bn - fe.solDe) * Gt,
      Nn = Math.hypot(lt.x - Xe.x, lt.z - Xe.z) / 2,
      Wn = Math.max(0, 0.93 - Math.sqrt(Math.max(0.2, Pt(0.93, 2) - Nn * Nn)) - 0.09) * i.fente * Gt,
      ar = un(Jt - Wn - ee.sol, -i.niveau * ye, i.niveau * ye);
    ee.sol += ar;
    let Jn = ee.sol + o.hauteur - jt * Math.cos(Ft) - 0.03 * (1 - e.tonus),
      xi = 0;
    if (n) {
      const ot = t.jambeLongue,
        Dt = (xn) => ot - Math.sqrt(ot * ot - Pt(Math.min(0.45, xn), 2)),
        Vt = i.hauteur * t.hautBassin,
        Wt = (xn) => Math.min(Vt, t.hautBassin - Dt(xn) - i.plieBas),
        en = Wt((fe.fente0 ??= Math.hypot(Ue.x - Xe.x, Ue.z - Xe.z) / 2)),
        gn = Wt(Nn),
        An = (Vt - (Ft < Math.PI ? en : gn)) / 2;
      ((Jn = ee.sol + Vt - An * (1 + Math.cos(Ft)) - 0.03 * (1 - e.tonus) - Wn), (xi = (An * Math.sin(Ft) * 2 * Math.PI) / pe + ar / ye));
      for (let xn = 0; xn < 3; xn++) {
        const Bn = Math.max(0, Math.min(0.3, n.tangage(fe.appui) + 0.1));
        Jn -= Math.max(0, t.portee(fe.appui, I(Xe, Bn), Le, Jn, Bn - Xe.p, Xe.cap) + i.reserve);
      }
    }
    n &&
      Ie &&
      ((ee.bas ??= qe[1]),
      (ee.bas = Math.max(ee.bas, Math.min(qe[1], ee.bas)) + i.hateMonte * ye),
      (Jn = Math.min(Jn, Math.max(ee.bas, ee.sol + 0.6))));
    const Pi = n ? xi : (jt * Math.sin(Ft) * 2 * Math.PI) / pe + ar / ye,
      mr = ge ? un(y * (So + i.porter * (Jn - qe[1]) + i.porterFrein * (Pi - $e.v[1])), 0, t.forceJambes() * 1.1) : 0,
      Ri = Math.max(0, mr - P);
    P = 0;
    let Ci = (mr * (ae[0] - _t[0]) + rt) / vt,
      fi = (mr * (ae[1] - _t[1]) - tt) / vt;
    {
      const ot = Math.hypot(Ci, fi),
        Dt = t.adherence(Xe.x, Xe.z) * mr;
      ot > Dt && ((Ci *= Dt / ot), (fi *= Dt / ot));
    }
    if (!n)
      for (const ot of v)
        t.pousser(
          ot,
          [Ci, Ri, fi].map((Dt) => (Dt * f[ot].masse) / L),
        );
    ((ee.appuiSol = { cop: _t, fy: mr, TX: tt, TZ: rt, F: [Ci, mr, fi] }),
      n &&
        Object.defineProperty(ee.appuiSol, "F", {
          get: () => {
            const [ot, Dt] = t.appuis.dernier.sol;
            return ot.map((Vt, Wt) => (Vt + Dt[Wt]) / 2);
          },
        }));
    const zi = { ventre: U.mul(au(0.08 * Re), Eo(0.02)), torse: U.mul(au(0.1 * Re), Eo(0.02)) };
    for (const ot of ["g", "d"])
      (e.prises ? e.prises.liens[ot] : ot === "d" && e.tenu) ||
        (zi["bras_" + ot] = U.mul(Eo((ot === "g" ? 1 : -1) * 0.38 * Re), e.pose[D("bras_" + ot)]));
    if (n && Ie && i.brasEquilibre) {
      const ot = [J[0] - Xe.x, J[1] - Xe.z],
        Dt = A(ee.cap),
        Vt = E(ee.cap),
        Wt = un((ot[0] * Dt[0] + ot[1] * Dt[1]) / 0.35, -1, 1),
        en = un((ot[0] * Vt[0] + ot[1] * Vt[1]) / 0.35, -1, 1),
        gn = Math.min(1, Math.hypot(Wt, en)) * i.brasEquilibre;
      for (const An of ["g", "d"])
        if (zi["bras_" + An]) {
          const xn = C(An),
            Bn = gn * (0.75 - 0.45 * xn * Wt);
          ((zi["bras_" + An] = U.versAuPlus(zi["bras_" + An], U.mul(Eo(-0.35 + 0.75 * en), j3(xn * (0.25 + 1.1 * Bn))), 1.6 * gn)),
            (zi["avantbras_" + An] = U.versAuPlus(e.pose[D("avantbras_" + An)], Eo(-0.5), 1.4 * gn)));
        }
    }
    ((e.reflexe = Object.fromEntries(Object.entries(zi).map(([ot, Dt]) => [D(ot), Dt]))), (e.reflexeVif = 1.4));
    const ri = (ot, Dt, Vt) => t.portee(ot, I(Dt, Vt), Le, Jn, Vt - (Dt.p || 0), Dt.cap),
      Bp = (ot, Dt) => {
        let Vt = Dt.t > 0 ? Dt.t : 0;
        for (; Vt < 1.1 && ri(ot, Dt, Vt) > 0;) Vt += 0.04;
        return Vt;
      };
    Xe.t < 0 ? (Xe.t = Math.min(0, Xe.t + 4 * ye)) : (Xe.t = Math.min(Xe.t + 7 * ye, Bp(fe.appui, Xe)));
    const kp = I(Xe, Xe.t);
    (t.jambeSouple(fe.appui, n ? n.TONUS : i.genou),
      n || t.chevilleFerme(fe.appui, i.cheville),
      t.jambeVers(fe.appui, kp, Le, Jn, Xe.t - Xe.p, Xe.cap),
      t.frotter(m(fe.appui), 1.2),
      n || ke(fe.appui, kp, mr));
    const Lh = n && {
        dt: ye,
        sol: ee.sol,
        H: Jn,
        dH: Pi,
        porter: i.porter,
        porterFrein: i.porterFrein,
        cop: _t,
        tronc: U.mul(au(ee.cap - 0.09 * Re), Eo(0.03 + 0.03 * Se)),
        cap: ee.cap,
        appui: fe.appui,
        libre: fe.libre,
        double: Mt,
        hate: Ie,
        libreTour: !!fe.plan,
        u: Mt ? fe.t / fe.Td : 1,
        prendre: fe.prendre,
        deux: fe.deux || !!fe.poids,
        vol: null,
      },
      Dr = fe.libre,
      ea = m(Dr);
    if (Mt) {
      Ue.t = Math.min(Ue.t + 6 * ye, Math.max(Bp(Dr, Ue), fe.prendre ? 0.35 * za((fe.t - 0.12) / 0.22) : fe.poids ? 0 : (0.5 * fe.t) / fe.Td));
      const ot = I(Ue, Ue.t);
      (t.jambeSouple(Dr, n ? n.TONUS : i.genou),
        n || t.chevilleFerme(Dr, i.cheville),
        t.jambeVers(Dr, ot, Le, Jn, Ue.t - Ue.p, Ue.cap),
        n || ke(Dr, ot, mr * 0.5),
        (fe.de = n ? p(ea) : ot),
        (fe.dv = d(ea)),
        (fe.t0 = n ? n.tangage(Dr) : Ue.t));
    } else {
      const ot = Math.min(1, St),
        Dt = bt < -0.06 && !sn ? za(ot * 1.45) : ot * ot * ot * (10 - 15 * ot + 6 * ot * ot) * 0.6 + za(ot) * 0.4,
        Vt = ot < 0.45 ? (fe.t0 ?? 0.3) * (1 - ot / 0.45) : -0.28 * Se * za((ot - 0.45) / 0.4),
        Wt = I({ x: lt.x, z: lt.z, y: lt.y, cap: lt.cap }, -0.28 * Se),
        en = (fe.de ??= p(ea)),
        gn = Math.abs(bt) < 0.06 || sn ? Dt : bt > 0 ? za(ot * 1.9) : za((ot - 0.5) * 2),
        An = i.arc + (sn ? 0.02 : 0.3 * Math.abs(bt));
      let xn = null;
      if (n) {
        fe.dv ??= d(ea);
        const $n = Math.max(0.15, pe - fe.Td),
          $r = ot > i.fige ? 0 : 1 - Math.exp(-ye / i.doux);
        ((fe.arr ??= [Wt[0], Wt[2]]), (fe.arr[0] += (Wt[0] - fe.arr[0]) * $r), (fe.arr[1] += (Wt[2] - fe.arr[1]) * $r));
        const ta = ot * ot * ot * (10 - 15 * ot + 6 * ot * ot),
          Mo = 30 * ot * ot * (1 - 2 * ot + ot * ot),
          dl = 60 * ot * (1 - 3 * ot + 2 * ot * ot),
          Na = t0(ot),
          Oa = Na * ot,
          jp = ot - 6 * Na + 8 * Oa - 3 * Oa * ot,
          Gp = 1 - 18 * ot * ot + 32 * Na - 15 * Oa,
          Nh = -36 * ot + 96 * ot * ot - 60 * Na,
          hl = [en[0], en[2]],
          Oh = [un(fe.dv[0], -2, 2) * $n, un(fe.dv[2], -2, 2) * $n],
          vg =
            C(Dr) * ((fe.arr[0] - Xe.x) * F[0] + (fe.arr[1] - Xe.z) * F[1]) < 0.05 && C(Dr) * ((en[0] - Xe.x) * F[0] + (en[2] - Xe.z) * F[1]) > 0.05,
          Jc = E(ee.cap),
          HS = vg ? i.contourne * ((en[0] - Xe.x) * Jc[0] + (en[2] - Xe.z) * Jc[1] < -0.12 ? -1 : 1) * 64 * Na * t0(1 - ot) : 0,
          Uh = A(ee.cap),
          gg = (xr) => (xr[0] - Xe.x) * Jc[0] + (xr[1] - Xe.z) * Jc[1],
          bg = (xr) => C(Dr) * ((xr[0] - Xe.x) * Uh[0] + (xr[1] - Xe.z) * Uh[1]),
          Fh = gg(hl),
          Mg = gg(fe.arr),
          _g = bg(hl),
          XS = bg(fe.arr),
          WS = -Fh / (Mg - Fh || 1),
          $S =
            !vg && Fh < -0.05 && Mg > 0.05
              ? Math.max(0, Math.min(i.passeMax, i.passeLarge - (_g + (XS - _g) * WS))) * C(Dr) * 64 * Na * t0(1 - ot)
              : 0;
        if (
          ((xn = [0, 1].map((xr) => {
            const _o = fe.arr[xr] - hl[xr];
            return {
              p: hl[xr] + _o * ta + Oh[xr] * jp + Jc[xr] * HS + Uh[xr] * $S,
              v: (_o * Mo + Oh[xr] * Gp) / $n,
              a: (_o * dl + Oh[xr] * Nh) / ($n * $n),
            };
          })),
          St > 1)
        )
          for (const xr of xn) xr.v = xr.a = 0;
        if (fe.monte) {
          const xr = (Sr) => (
              (Sr = un(Sr, 0, 1)),
              [Sr * Sr * Sr * (10 - 15 * Sr + 6 * Sr * Sr), 30 * Sr * Sr * (1 - 2 * Sr + Sr * Sr), 60 * Sr * (1 - 3 * Sr + 2 * Sr * Sr)]
            ),
            _o = bt > 0 ? i.marcheAvance : 0,
            yg = bt > 0 ? 0.95 : 0.72,
            zh = $n * (yg - _o),
            [YS, ZS, JS] = xr((ot - _o) / (yg - _o));
          xn = [0, 1].map((Sr) => {
            const Bh = fe.arr[Sr] - hl[Sr];
            return { p: hl[Sr] + Bh * YS, v: (Bh * ZS) / zh, a: (Bh * JS) / (zh * zh) };
          });
          const xg = Math.max(en[1], Wt[1]) + i.marcheHaut,
            [Sg, QS] = bt > 0 ? [0, 0.5] : [0, 0.35],
            KS = xr((ot - Sg) / (QS - Sg))[0],
            e3 = xr((ot - (bt > 0 ? 0.62 : 0.5)) / (bt > 0 ? 0.38 : 0.5))[0];
          fe.yMarche = en[1] + (xg - en[1]) * KS + (Wt[1] - xg) * e3;
        }
      }
      const Bn = [
          en[0] + (Wt[0] - en[0]) * Dt,
          en[1] + (Wt[1] - en[1]) * gn + An * Math.sin(Math.PI * (n ? q3(ot, i.forme) : Pt(ot, i.forme))) - (St > 1 ? (St - 1) * i.chute : 0),
          en[2] + (Wt[2] - en[2]) * Dt,
        ],
        dg = Ue.cap + Os(lt.cap, Ue.cap) * Dt,
        Ki = p(ea),
        Ih = d(ea);
      if (n) {
        if (((Bn[0] = xn[0].p), (Bn[2] = xn[1].p), fe.monte)) Bn[1] = fe.yMarche - (St > 1 ? (St - 1) * i.chute : 0);
        else if (i.degage) {
          const $n = i.degage * un(Math.min(ot / 0.2, (0.92 - ot) / 0.2), 0, 1),
            $r = ot < 0.92 ? Math.max(0, $n - t.semelle(ea)) : 0;
          ((fe.leve = Math.max(0, (fe.leve ?? 0) + un($r * i.degageFort - (fe.leve ?? 0), -i.degageVite * ye, i.degageVite * ye))),
            (Bn[1] += fe.leve));
        }
      }
      const VS = fe.pAv ?? Bn,
        Dh = Bn.map(($n, $r) => ($n - VS[$r]) / ye);
      if (((fe.pAv = Bn), n && i.dessus && !fe.monte && ot < 0.9)) {
        const $n = Wt[0] - en[0],
          $r = Wt[2] - en[2],
          ta = Math.hypot($n, $r) || 1,
          Mo = Math.hypot(Wt[0] - Ki[0], Wt[2] - Ki[2]);
        let dl = 0;
        if (Mo > 0.08)
          for (let Oa = -0.1; Oa <= Math.min(Mo, i.dessusVoit) + 0.12; Oa += 0.05) {
            const jp = Ki[0] + ($n / ta) * Oa,
              Gp = Ki[2] + ($r / ta) * Oa,
              Nh = un(((jp - en[0]) * $n + (Gp - en[2]) * $r) / (ta * ta), 0, 1);
            dl = Math.max(dl, c(jp, Gp) - (Ue.y + (lt.y - Ue.y) * Nh));
          }
        const Na = dl > 0.015 ? Ue.y + (lt.y - Ue.y) * ot + dl + b + i.dessus - Bn[1] : 0;
        ((fe.haut = Math.max(0, (fe.haut ?? 0) + un(Math.max(0, Na) - (fe.haut ?? 0), -i.dessusVite * ye, i.dessusVite * ye))),
          (Bn[1] += fe.haut),
          (Dh[1] = (Bn[1] - (fe.yAv ?? Bn[1])) / ye));
      }
      if (
        ((fe.yAv = Bn[1]),
        t.jambeSouple(Dr, i.jambe),
        t.jambeVers(Dr, Bn, Le, Jn, Vt - (Ue.p + ((lt.p || 0) - Ue.p) * ot), dg),
        t.frotter(ea, 0.15),
        n)
      ) {
        const $n = St > 1 ? -i.chute : Dh[1],
          $r = un(($n - (fe.vyAv ?? $n)) / ye, -40, 40);
        ((fe.vyAv = $n),
          (Lh.vol = {
            passe: Ie && i.plan ? B(fe, Xe, Ki, lt) : null,
            fin: [lt.x, lt.y + b, lt.z],
            a: [xn[0].a, $r, xn[1].a],
            p: Bn,
            v: [xn[0].v, $n, xn[1].v],
            tangage: Vt - (Ue.p + ((lt.p || 0) - Ue.p) * ot),
            cap: dg,
          }));
      }
      let Da = Bn.map(($n, $r) => i.pied * ($n - Ki[$r]) + i.piedFrein * (Dh[$r] - Ih[$r]));
      const hg = Math.hypot(...Da),
        mg = (Ie ? i.rattrapePied : i.piedMax) * e.tonus;
      hg > mg && (Da = Da.map(($n) => ($n * mg) / hg));
      {
        const $n = Da[0] * F[0] + Da[2] * F[1],
          $r = Math.abs((Bn[0] - Ki[0]) * F[0] + (Bn[2] - Ki[2]) * F[1]),
          ta = i.piedCote + i.piedEcart * Math.max(0, $r - 0.04),
          Mo = un($n, -ta, ta) - $n;
        ((Da[0] += F[0] * Mo), (Da[2] += F[1] * Mo));
      }
      if ((n || z(ea, Da), n && !fe.monte && !fe.plan?.choix)) {
        const $n = Math.hypot(Ih[0], Ih[2]) < W.vite && Math.hypot(Ki[0] - lt.x, Ki[2] - lt.z) > W.loin;
        if (
          ((fe.coince = fe.t - fe.Td > W.apres && $n ? (fe.coince ?? 0) + ye : 0),
          fe.coince > (Ie ? W.temps : W.marche) && t.semelle(m(Dr)) < (Ie ? 0.06 : 0.02))
        )
          return (de(ee, fe, Dr), (fe.coince = 0), t.appliquer(), n.pas(Lh), !0);
      }
      (n && Ie
        ? (k(Dr) && Math.hypot(Ki[0] - lt.x, Ki[2] - lt.z) < i.planPose) ||
          (St > 0.8 && fe.t - fe.Td > i.hateVol && k(Dr)) ||
          (St >= 1.4 && t.semelle(m(Dr)) < 0.06)
        : (St > i.contact && k(Dr)) || St >= 1.35) && de(ee, fe, Dr);
    }
    return (t.appliquer(), n && n.pas(Lh), ge || !be);
  }
  function ke(ye, Le, ee) {
    if (t.semelle(m(ye)) > 0.03) return;
    const Ce = m(ye),
      De = p(Ce),
      qe = d(Ce);
    let $e = Le.map((be, Ie) => (Ie === 1 ? 2200 : i.tenue) * (be - De[Ie]) - (Ie === 1 ? 60 : i.tenue / 37) * qe[Ie]);
    const ae = Math.hypot($e[0], $e[2]),
      $ = t.adherence(De[0], De[2]) * Math.max(60, ee);
    (ae > $ && (($e[0] *= $ / ae), ($e[2] *= $ / ae)), ($e[1] = un($e[1], -i.presse, 60)), (P += Math.max(0, -$e[1])), z(Ce, $e));
  }
  function de(ye, Le, ee) {
    const Ce = q(ee);
    ((Ce.t = -Math.min(0.28, Math.max(0, -Le.tVol || 0.2))),
      (Le.A[ee] = Ce),
      (Le.A[Le.appui].t = Math.max(0, Le.A[Le.appui].t)),
      (Le.libre = Le.appui),
      (Le.appui = ee),
      (Le.t = 0),
      (Le.dv = Le.arr = null),
      (Le.vyAv = Le.fente0 = void 0),
      n && (Le.de = Le.t0 = void 0),
      (Le.cap1 = void 0),
      (Le.plan = null),
      (Le.monte = Le.deux = !1),
      (Le.attente = 0),
      (Le.prendre = Le.lance = !1),
      (Le.but = null),
      (Le.pAv = null),
      (Le.leve = Le.haut = 0),
      (Le.yAv = void 0),
      (Le.cotePasse = Le.tourne = Le.poids = void 0),
      Le.n++,
      (ye.pose = !0));
  }
  return {
    avancer: Pe,
    finir: ne,
    centre: w,
    stable: () => {
      const ye = w(),
        Le = Math.sqrt(So / 0.95),
        ee = [ye.p[0] + ye.v[0] / Le, ye.p[2] + ye.v[2] / Le],
        Ce = j(q("g"), q("d"), ...ee);
      return Math.hypot(Ce[0] - ee[0], Ce[1] - ee[1]) < 0.04;
    },
  };
}
var Ml = 9.81,
  Di = [1, 0, 0],
  n0 = [0, 1, 0],
  Hn = (e, t, n) => Math.max(t, Math.min(n, e)),
  kg = (e) => ((e = Hn(e, 0, 1)), e * e * (3 - 2 * e)),
  Yr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Ao = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  _l = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  At = {
    coin: [0.044, 0.112],
    touche: 0.012,
    glisse: 0.75,
    muscle: 25,
    porter: 3,
    garder: 1,
    tronc: 1.95,
    lacet: 0.8646,
    lacetMarche: 2.5,
    troncMarche: 1.867,
    rappel: 1.52,
    rappelVers: 2.5,
    hauteur: 80,
    hauteurFrein: 16,
    lacetMax: 30,
    redresse: 184.9,
    redresseFrein: 32.75,
    posture: 0.5,
    surprisCorps: 0.25,
    surprisTronc: 0.6,
    genou: 220,
    genouFrein: 26,
    tonus: 0.2316,
    troncGeste: 0.6,
    descend: 1.5,
    baisseAvant: 0.06,
    bouge: 0.08,
    lache: 0.04,
    cherche: [0.2, 0.12],
    repose: 0.015,
    passe: -0.02,
    passeTard: 0.6,
    passeVite: 0.01,
    leve: 0.12,
    pied: 671.7,
    piedFrein: 44.26,
    piedMax: 250,
    depasse: 0.06,
    tendue: 0.24,
    garde: 0.1245,
    genouPli: 200,
    genouPliFrein: 28,
    genouPart: 0.3289,
    genouVite: 4.731,
    hateGarde: 1,
    hatePoids: 3,
    hateTronc: 1.95,
    hatePenche: 6,
    hatePorte: 7.525,
    hateCede: 1.434,
    hateMax: 40,
    hateVite: 5.987,
    hateHaut: 0.0305,
    hatePlus: 0.003866,
    oriente: 400,
    orienteFrein: 36,
    orienteMax: 500,
    hateRaide: 800,
    hateFrein: 52,
    leveDabord: 1,
    chercher: 0.6,
  },
  Y3 = { deuxPieds: 0.03, dehors: 0.008913, enPas: 0.1557, enGeste: 0.045 };
function Z3(e, t) {
  const { S: n, sol: r, masseTotale: i, iPg: s, iPd: a, PIED: o, capCourant: l } = t,
    u = Fg(e, t),
    { JAMBE: f } = u,
    p = t.anat.indice,
    d = p("torse"),
    c = p("ventre"),
    h = (ee) => (ee === "g" ? s : a),
    g = (ee) => (ee === "g" ? "d" : "g"),
    b = ["g", "d"],
    M = At.coin.map((ee, Ce) => (e.gabarit ? (ee * n[s].forme.t[Ce * 2]) / [0.05, 0.12][Ce] : ee)),
    y = e.gabarit ? (0.105 * n[s].forme.t[2]) / 0.12 : 0.105,
    m = (ee, Ce) => U.versVecteur(U.mul(ee, U.inv(Ce))),
    S = 0.02,
    C = (ee, Ce, De = 0) => {
      const { p: qe, r: $e } = ee.l[h(Ce)],
        ae = U.tourner($e, [De, -o + S, n[s].forme.t[2] - S]);
      return [qe[0] + ae[0], qe[1] + ae[1] - S, qe[2] + ae[2]];
    };
  function E(ee, Ce) {
    const { p: De, r: qe } = ee.l[h(Ce)],
      $e = [];
    if (Z?.talon[Ce] && U.tourner(qe, [0, 0, 1])[1] < -0.03)
      return [C(ee, Ce, 0.03), C(ee, Ce, -0.03)].filter((ae) => ae[1] - r(ae[0], ae[2]) < At.touche);
    for (const [ae, $] of [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const be = U.tourner(qe, [ae * M[0], -o, $ * M[1]]),
        Ie = De[0] + be[0],
        Ge = De[1] + be[1],
        We = De[2] + be[2];
      Ge - r(Ie, We) < At.touche && $e.push([Ie, Ge, We]);
    }
    return $e;
  }
  const A = 32,
    D = Array.from({ length: A }, () => new Float64Array(6)),
    v = new Float64Array(A * A),
    L = new Float64Array(A),
    w = new Float64Array(A);
  let R = new Float64Array(A),
    I = "";
  const _ = (ee, Ce) => {
    for (let De = 0; De < Ce; De++) {
      let qe = 0;
      for (let $e = 0; $e < ee; $e++) {
        let ae = L[$e];
        const $ = $e * A;
        for (let Ie = 0; Ie < ee; Ie++) ae -= v[$ + Ie] * R[Ie];
        const be = Math.max(0, R[$e] + ae / v[$ + $e]);
        ((qe = Math.max(qe, Math.abs(be - R[$e]))), (R[$e] = be));
      }
      if (qe < 0.05) break;
    }
  };
  function P(ee, Ce) {
    const De = [];
    for (const qe of b)
      Ce.some(($e) => $e.c === qe) &&
        f[qe].forEach(($e, ae) => {
          const $ = ee.l[$e].r,
            be = n[$e].iParent,
            Ie = U.mul(U.inv(ee.l[be].r), $),
            { angles: Ge, vitesses: We } = $h(Ie, $, ee.w[$e], ee.w[be]);
          for (const Je of ae === 1 ? [0] : [0, 1, 2])
            De.push({
              c: qe,
              i: $e,
              x: Je,
              ou: ee.art[$e],
              axe: U.tourner($, Je === 0 ? Di : Je === 1 ? n0 : [0, 0, 1]),
              plus: t.muscles.capacite($e, Je, 1, Ge[Je], We[Je]),
              moins: t.muscles.capacite($e, Je, -1, Ge[Je], We[Je]),
            });
        });
    return De;
  }
  function z(ee, Ce, De, qe, $e, ae = {}, $ = []) {
    const be = Ce.length * 4;
    if (!be) return null;
    const Ie = $e * 0.7071,
      Ge = [
        [Ie, 0],
        [-Ie, 0],
        [0, Ie],
        [0, -Ie],
      ];
    Ce.forEach(({ p: je }, nt) => {
      const xe = Yr(je, ee);
      Ge.forEach(([Ye, ce], _e) => {
        const ue = D[nt * 4 + _e];
        ((ue[0] = Ye), (ue[1] = 1), (ue[2] = ce), (ue[3] = xe[1] * ce - xe[2]), (ue[4] = xe[2] * Ye - xe[0] * ce), (ue[5] = xe[0] - xe[1] * Ye));
      });
    });
    for (let je = 0; je < be; je++) {
      let nt = 0;
      for (let xe = 0; xe < 6; xe++) nt += D[je][xe] * qe[xe] * De[xe];
      L[je] = nt;
      for (let xe = je; xe < be; xe++) {
        let Ye = je === xe ? 2e-4 + (ae[Ce[je >> 2].c] ?? 0) : 0;
        for (let ce = 0; ce < 6; ce++) Ye += D[je][ce] * qe[ce] * D[xe][ce];
        v[je * A + xe] = v[xe * A + je] = Ye;
      }
    }
    const We = Ce.map((je) => je.c).join("");
    (We !== I && (R.fill(De[1] / be), (I = We)), _(be, 60));
    for (let je = 0; je < 3; je++) {
      let nt = !1;
      for (const xe of $) {
        let Ye = 0;
        for (let ue = 0; ue < Ce.length; ue++) {
          const we = Ce[ue].c === xe.c ? _l(Yr(Ce[ue].p, xe.ou), xe.axe) : null;
          for (let Qe = 0; Qe < 4; Qe++) {
            const Ze = we ? Ge[Qe][0] * we[0] + we[1] + Ge[Qe][1] * we[2] : 0;
            ((w[ue * 4 + Qe] = Ze), (Ye += Ze * R[ue * 4 + Qe]));
          }
        }
        const ce = Ye > 0 ? xe.plus : -xe.moins;
        if (Math.abs(Ye) <= Math.abs(ce) * 1.02 + 1 || xe.pris) continue;
        ((nt = xe.pris = !0), t.espionMuscle && t.espionMuscle(xe, Ye, ce));
        const _e = At.muscle;
        for (let ue = 0; ue < be; ue++)
          if (w[ue]) {
            L[ue] += _e * w[ue] * ce;
            for (let we = 0; we < be; we++) v[ue * A + we] += _e * w[ue] * w[we];
          }
      }
      if (!nt) break;
      _(be, 80);
    }
    const Je = [0, 0, 0, 0, 0, 0],
      ze = {};
    for (let je = 0; je < Ce.length; je++) {
      const nt = Ce[je].c,
        xe = (ze[nt] ??= { F: [0, 0, 0], N: [0, 0, 0], p: Ce[je].p }),
        Ye = [0, 0, 0];
      for (let ue = 0; ue < 4; ue++) {
        const we = R[je * 4 + ue];
        ((Ye[0] += we * Ge[ue][0]), (Ye[1] += we), (Ye[2] += we * Ge[ue][1]));
      }
      const ce = _l(Yr(Ce[je].p, xe.p), Ye),
        _e = _l(Yr(Ce[je].p, ee), Ye);
      for (let ue = 0; ue < 3; ue++) ((xe.F[ue] += Ye[ue]), (xe.N[ue] += ce[ue]), (Je[ue] += Ye[ue]), (Je[3 + ue] += _e[ue]));
    }
    return { W: Je, pieds: ze };
  }
  const x = {
    F: { g: 0, d: 0 },
    part: { g: 0, d: 0 },
    cop: null,
    manque: 0,
    sol: [
      [0, 0, 0],
      [0, 0, 0],
    ],
  };
  function T(ee, { a: Ce, tourne: De, J: qe, pose: $e, poids: ae = {}, cout: $ }) {
    const be = ee.c,
      Ie = ee.M,
      Ge = u.systeme(ee, qe, be),
      { A: We, b: Je } = Ge,
      ze = [Ie * (Ce[0] + 0.05 * ee.cv[0]), Ie * (Ce[1] + Ml + 0.05 * ee.cv[1]), Ie * (Ce[2] + 0.05 * ee.cv[2])];
    for (const vt of ee.tirs) for (const ft of [0, 1, 2]) ze[ft] -= vt.F[ft];
    const je = Yp(
      [0, 1, 2].map((vt) => [We[vt][0], We[vt][1], We[vt][2]]),
      [0, 1, 2].map((vt) => ze[vt] - Je[vt] - We[vt][3] * De[0] - We[vt][4] * De[1] - We[vt][5] * De[2]),
    );
    if (!je) return null;
    const nt = [...je, ...De],
      xe = [0, 1, 2, 3, 4, 5].map((vt) => Je[vt] + We[vt].reduce((ft, pt, yt) => ft + pt * nt[yt], 0)),
      Ye = [];
    for (const vt of b) if ($e[vt]) for (const ft of E(ee, vt)) Ye.push({ c: vt, p: ft });
    const ce = t.adherence(be[0], be[2]) * At.glisse,
      _e = ae.garder ?? At.garder,
      ue = ae.tronc ?? At.tronc,
      we = [_e, ae.porter ?? At.porter, _e, ue, ae.lacet ?? At.lacet, ue],
      Qe = e.energie ? e.energie.ancre() : 0,
      Ze = Qe ? b.filter((vt) => Ye.some((ft) => ft.c === vt) && !e.piedLeve?.(vt)) : [];
    for (const vt of Ze) {
      const ft = Yr(ee.l[h(vt)].p, be);
      ((xe[1] += Qe), (xe[3] -= ft[2] * Qe), (xe[5] += ft[0] * Qe));
    }
    const He = z(be, Ye, xe, we, ce, $, P(ee, Ye));
    if (He)
      for (const vt of Ze) {
        const ft = He.pieds[vt],
          pt = Yr(ee.l[h(vt)].p, be);
        if (((He.W[1] -= Qe), (He.W[3] += pt[2] * Qe), (He.W[5] -= pt[0] * Qe), ft)) {
          const yt = Yr(ee.l[h(vt)].p, ft.p);
          ((ft.F[1] -= Qe), (ft.N[0] += yt[2] * Qe), (ft.N[2] -= yt[0] * Qe));
        }
      }
    t.espion && t.espion({ W: He?.W, voulu: xe });
    const fe = He
      ? Yp(
          We,
          He.W.map((vt, ft) => vt - Je[ft]),
        )
      : u.enLair(Ge);
    if (!fe) return null;
    x.x = fe;
    const Xe = u.accelerations(ee, fe, qe);
    ((x.sol = [x.sol[1], He ? He.W.slice(0, 3) : [0, 0, 0]]),
      (x.manque = He ? Math.hypot(He.W[0] - xe[0], He.W[2] - xe[2]) : Ie * Ml),
      (x.cop = null),
      (x.F = { g: 0, d: 0 }));
    let Ue = 0,
      Fe = 0,
      at = 0;
    for (const vt of b) {
      const ft = He?.pieds[vt],
        pt =
          ft && (ft.F[1] > 1 || (Ze.includes(vt) && Math.abs(ft.F[1]) > 1))
            ? { p: [ft.p[0] + ft.N[2] / ft.F[1], ft.p[1], ft.p[2] - ft.N[0] / ft.F[1]], F: ft.F, pivot: 0 }
            : null;
      if (pt) {
        const yt = Yr(ft.p, pt.p);
        ((pt.pivot = ft.N[1] + _l(yt, ft.F)[1]), (x.F[vt] = ft.F[1]), (Ue += pt.p[0] * ft.F[1]), (Fe += pt.p[2] * ft.F[1]), (at += ft.F[1]));
      }
      x.part[vt] = qe[vt].rigide ? 0 : u.donner(ee, Xe, vt, pt, !1, qe[vt].pointe?.tient ? qe[vt].pointe : null);
    }
    return (at > 1 && (x.cop = [Ue / at, Fe / at]), { x: fe, R: He, Ac: Xe });
  }
  function O(ee, Ce) {
    const De = e.lire(),
      qe = [];
    for (const Ge of b) {
      const { p: We, r: Je } = De[h(Ge)];
      for (const [ze, je] of [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        const nt = U.tourner(Je, [ze * M[0], -o, je * M[1]]),
          xe = We[0] + nt[0],
          Ye = We[2] + nt[2];
        We[1] + nt[1] - r(xe, Ye) < 0.03 && qe.push([xe, Ye]);
      }
    }
    if (qe.length < 3) return qe.length ? Math.min(...qe.map((Ge) => Math.hypot(Ge[0] - ee, Ge[1] - Ce))) : 9;
    qe.sort((Ge, We) => Ge[0] - We[0] || Ge[1] - We[1]);
    const $e = (Ge, We, Je) => (We[0] - Ge[0]) * (Je[1] - Ge[1]) - (We[1] - Ge[1]) * (Je[0] - Ge[0]),
      ae = (Ge) => {
        const We = [];
        for (const Je of Ge) {
          for (; We.length > 1 && $e(We.at(-2), We.at(-1), Je) <= 0;) We.pop();
          We.push(Je);
        }
        return (We.pop(), We);
      },
      $ = [...ae(qe), ...ae([...qe].reverse())];
    let be = !0,
      Ie = 9;
    return (
      $.forEach((Ge, We) => {
        const Je = $[(We + 1) % $.length],
          ze = [Je[0] - Ge[0], Je[1] - Ge[1]],
          je = Pt(ze[0], 2) + Pt(ze[1], 2) || 1,
          nt = Hn(((ee - Ge[0]) * ze[0] + (Ce - Ge[1]) * ze[1]) / je, 0, 1);
        ($e(Ge, Je, [ee, Ce]) < 0 && (be = !1), (Ie = Math.min(Ie, Math.hypot(Ge[0] + ze[0] * nt - ee, Ge[1] + ze[1] * nt - Ce))));
      }),
      be ? 0 : Ie
    );
  }
  const N = (ee) => {
    const Ce = t.lireP(s),
      De = t.lireP(a),
      qe = [Ce[0] - De[0], Ce[2] - De[2]],
      $e = Math.hypot(...qe),
      ae = qe[0] * Math.cos(ee) - qe[1] * Math.sin(ee);
    return $e > 0.16 && $e < 0.85 && ae > 0.08;
  };
  function q(ee) {
    const [Ce, De, qe] = f[ee],
      $e = e.gestes?.etat?.pose,
      ae = $e?.[0] ?? e.pose[0],
      $ = (Je) => e.reflexe?.[Je] ?? $e?.[Je] ?? e.pose[Je];
    let be = ae,
      Ie = U.tourner(be, Yr(n[Ce].art.point, n[0].centre));
    be = U.mul(be, $(Ce));
    const Ge = be;
    let We = U.tourner(be, Yr(n[De].art.point, n[Ce].art.point));
    return (
      (Ie = Ie.map((Je, ze) => Je + We[ze])),
      (be = U.mul(be, $(De))),
      (We = U.tourner(be, Yr(n[qe].art.point, n[De].art.point))),
      (Ie = Ie.map((Je, ze) => Je + We[ze])),
      (be = U.mul(be, $(qe))),
      (We = U.tourner(be, Yr(n[qe].centre, n[qe].art.point))),
      { cheville: Ie, pied: Ie.map((Je, ze) => Je + We[ze]), cuisse: Ge }
    );
  }
  const k = { leve: 0.6, pose: 0.42, garde: 0.45, raide: 220, frein: 28, mollet: 40, molletFrein: 3 },
    W = (ee, Ce) => {
      const [, De, qe] = f[Ce];
      return -U.versVecteur(U.mul(U.inv(ee.l[De].r), ee.l[qe].r))[0];
    },
    V = [-n[s].centre[0] + n[s].centre[0], n[s].centre[1] - n[f.g[2]].art.point[1] - o, n[s].centre[2] - n[f.g[2]].art.point[2] + y],
    oe = n[f.g[1]].art.point[1] - n[f.g[2]].art.point[1],
    j = n[f.g[0]].art.point[1] - n[f.g[1]].art.point[1];
  function te(ee, Ce) {
    const [De, qe, $e] = f[Ce],
      { r: ae } = ee.l[$e],
      $ = C(ee, Ce),
      be = U.tourner(ae, Di),
      Ie = ee.art[De],
      Ge = U.tourner(U.axeAngle(Di, -k.garde), V),
      We = [0, Ge[1] - oe, Ge[2]],
      Je = Math.sqrt(We[1] * We[1] + We[2] * We[2]),
      ze = Math.atan2(We[2], -We[1]),
      je = Math.hypot(Ie[0] - $[0], Ie[1] - $[1], Ie[2] - $[2]),
      nt = Math.PI - Math.acos(Hn((j * j + Je * Je - je * je) / (2 * j * Je), -1, 1)) + ze,
      xe = Ee(ee, Ce),
      Ye = u.vitessePoint(ee, 0, Ie),
      ce = ((Ie[0] - $[0]) * Ye[0] + (Ie[1] - $[1]) * Ye[1] + (Ie[2] - $[2]) * Ye[2]) / (je || 1),
      _e = (-ce * je) / Math.max(0.02, j * Je * Math.sin(Math.max(0.2, nt - ze))),
      ue = Ao(Yr(ee.w[$e], ee.w[qe]), be);
    return {
      lat: be,
      tient: Hn(k.mollet * (W(ee, Ce) - k.garde) - k.molletFrein * ue, -120, 120),
      ra: Yr(ee.art[$e], $),
      genou: Hn(k.raide * (Math.min(2.4, nt) - xe.a) + k.frein * (_e - xe.v), -150, 150),
    };
  }
  let Z = null;
  const me = () => {
      if (Z) {
        Z = null;
        for (const ee of b) t.jambeSouple(ee, 1);
      }
    },
    B = n[f.g[0]].art.point[1] - n[f.g[2]].art.point[1] - 0.008;
  function Y(ee, Ce) {
    const De = t.lireP(0),
      qe = e.lire();
    Z || (Z = { h: De[1], pieds: {}, leve: { g: 0, d: 0 }, talon: { g: !1, d: !1 } });
    const $e = { g: q("g"), d: q("d") },
      ae = Math.min($e.g.pied[1], $e.d.pied[1]);
    Z.P = $e;
    for (const ze of b) Z.leve[ze] = $e[ze].pied[1] - ae > At.leve && $e[g(ze)].pied[1] - ae <= At.leve ? Z.leve[ze] + ee : 0;
    const $ = (ze) => {
        const je = qe[h(ze)].p;
        return je[1] - r(je[0], je[2]) - o;
      },
      be = (ze) => {
        const je = qe[h(ze)].r;
        return $(ze) - Math.abs(U.tourner(je, [0, 0, 1])[1]) * At.coin[1] - Math.abs(U.tourner(je, Di)[1]) * At.coin[0];
      };
    Z.libre = null;
    for (const ze of b)
      if (Z.leve[ze]) {
        const je = qe[h(g(ze))],
          nt = t.vitesseCentre(),
          xe = Math.sqrt(Ml / 0.9),
          Ye = t.centre(),
          ce = [Ye[0] + nt[0] / xe - je.p[0], Ye[2] + nt[2] / xe - je.p[2]],
          _e = U.tourner(je.r, Di),
          ue = U.tourner(je.r, [0, 0, 1]);
        ((Math.max(Math.abs(ce[0] * _e[0] + ce[1] * _e[2]) - At.coin[0], Math.abs(ce[0] * ue[0] + ce[1] * ue[2]) - At.coin[1]) <
          (Z.leve[ze] > At.passeTard ? At.passeVite : At.passe) ||
          Z.leve[ze] > 1 ||
          Z.libre0 === ze) &&
          (Z.libre0 !== ze && ((Z.libre0 = ze), (Z.depuis = 0)), (Z.libre = ze), (Z.depuis += ee)),
          (Z.vers = g(ze)));
      }
    if (!Z.leve.g && !Z.leve.d) {
      const ze = Z.libre0;
      ((Z.redescend = ze ? (Z.redescend ?? 0) + ee : 0),
        ze && be(ze) > (Z.redescend > At.cherche[0] ? At.cherche[1] : At.repose)
          ? ((Z.libre = ze), (Z.vers = g(ze)), (Z.depuis += ee))
          : ((Z.vers = null), (Z.libre0 = null), (Z.depuis = 0), (Z.redescend = 0)));
    } else Z.redescend = 0;
    const Ie = b.filter((ze) => ze !== Z.libre),
      Ge = Ie.map((ze) => {
        const je = qe[h(ze)].p;
        return r(je[0], je[2]) + o;
      }),
      We = Ge.reduce((ze, je) => ze + je, 0) / Ge.length;
    let Je = e.gestes?.h ? We - o + e.gestes.h : We - ae;
    for (const ze of Ie) {
      const je = qe[h(ze)],
        nt = U.tourner(je.r, Yr(n[h(ze)].art.point, n[h(ze)].centre)),
        xe = [0, 1, 2].map((ue) => je.p[ue] + nt[ue]),
        Ye = U.tourner(Ce, Yr(n[f[ze][0]].art.point, n[0].centre)),
        ce = De[0] + Ye[0] - xe[0],
        _e = De[2] + Ye[2] - xe[2];
      Je = Math.min(Je, xe[1] - Ye[1] + Math.sqrt(Math.max(0.05, B * B - ce * ce - _e * _e)));
    }
    ((Z.but = Je), (Z.h += Hn(Je - Z.h, -At.descend * e.vitesse * ee, At.descend * e.vitesse * ee)));
    for (const ze of b) {
      if (ze === Z.libre) {
        t.jambeSouple(ze, 1);
        continue;
      }
      t.jambeSouple(ze, e.gestes?.h || (e.reflexe?.[f[ze][0]] && De[1] - Je > At.bouge) ? At.lache : At.tonus);
      const je = { p: qe[h(ze)].p.slice(), r: qe[h(ze)].r },
        nt = U.tourner(je.r, [0, 0, 1]),
        xe = -Math.asin(Hn(nt[1], -1, 1)),
        Ye = Z.talon[ze] && $(ze) < 0.12;
      ($(ze) > 0.015 && !Ye && ((je.p[1] = Math.max(r(je.p[0], je.p[2]) + o, je.p[1] - 0.05)), t.jambeSouple(ze, 0.5)),
        t.jambeVers(ze, je.p, Ce, De[1], $(ze) > 0.015 && !Ye ? 0 : xe, Math.atan2(nt[0], nt[2])));
    }
    t.appliquer();
  }
  function H() {
    const ee = u.lire(),
      { l: Ce, w: De, c: qe, cv: $e } = ee,
      ae = e.surpris > At.posture * e.reflexes ? At.surprisCorps : 1,
      $ = ae * Hn(e.tonus * 5, 0, 1);
    for (const Fe of b) {
      const at = W(ee, Fe);
      if (!e.gestes?.h && !e.reflexe) Z.talon[Fe] = !1;
      else if (at > k.leve) Z.talon[Fe] = !0;
      else if (at < k.pose && Z.talon[Fe]) {
        const vt = U.tourner(Ce[h(Fe)].r, [0, 0, 1]);
        Math.abs(vt[1]) < 0.12 && (Z.talon[Fe] = !1);
      }
    }
    const be = b.filter((Fe) => Fe !== Z.libre),
      Ie = [0, 0, 0];
    {
      let Fe = 0;
      for (const at of be) {
        const vt = Z.talon[at] && !Z.talon[g(at)],
          ft = vt ? U.tourner(Ce[h(at)].r, [0, 0, y - 0.02]) : null,
          pt = vt ? 0.75 : 1;
        Fe += pt;
        for (const yt of [0, 2]) Ie[yt] += (Ce[h(at)].p[yt] + (ft ? ft[yt] : 0)) * pt;
      }
      for (const at of [0, 2]) Ie[at] /= Fe;
    }
    const Ge = e.versAvant || (e.mouv?.genre === "baisse" ? At.baisseAvant : 0),
      We = Ge ? l(Ce[0].r) : 0,
      Je = [0, 2].map((Fe) => (Z.vers ? Ce[h(Z.vers)].p[Fe] : Ie[Fe]) + (Ge ? Ge * (Fe ? Math.cos(We) : Math.sin(We)) : 0)),
      ze = Math.max(0.4, qe[1] - Math.min(Ce[s].p[1], Ce[a].p[1])),
      je = Ml / ze,
      nt = Math.sqrt(je),
      xe = Z.vers ? At.rappelVers : At.rappel,
      Ye = [0, 0, 0];
    for (const Fe of [0, 1]) {
      const at = Fe * 2;
      Ye[at] = -$ * (xe * je * (qe[at] - Je[Fe]) + (1 + xe) * nt * $e[at]);
    }
    if (!!!e.gestes?.h) Z.somme = null;
    else {
      const Fe = (Z.somme ??= { c: [0, 0], r: [0, 0, 0] });
      for (const at of [0, 1]) ((Fe.c[at] = Hn(Fe.c[at] - (14 * (qe[at * 2] - Je[at])) / 120, -1.5, 1.5)), (Ye[at * 2] += $ * Fe.c[at]));
    }
    const _e = e.gestes?.h ? e.gestes.etat.vh : 0;
    Ye[1] = e.gestes?.h
      ? Hn(At.hauteur * (Z.h - Ce[0].p[1]) + At.hauteurFrein * (_e - $e[1]), -4, 10)
      : Hn(At.hauteur * (Z.h - Ce[0].p[1]) - At.hauteurFrein * $e[1], -7, 12);
    const ue = U.mul(U.mul(e.cible[0], e.cible[c]), e.cible[d]),
      we = m(e.cible[0], Ce[0].r),
      Qe = m(ue, Ce[d].r),
      Ze = (e.surpris > At.posture * e.reflexes ? At.surprisTronc : 1) * Hn(e.tonus * 5, 0, 1),
      He = [0, 1, 2].map((Fe) => Ze * ((At.redresse * (we[Fe] + Qe[Fe])) / 2 - (At.redresseFrein * (De[0][Fe] + De[d][Fe])) / 2));
    if (Z.somme)
      for (const Fe of [0, 1, 2])
        ((Z.somme.r[Fe] = Hn(
          Z.somme.r[Fe] * (x.manque > 40 ? 0.99 : 1) + (x.manque > 40 ? 0 : (260 * (0.65 * we[Fe] + 0.35 * Qe[Fe])) / 120),
          -25,
          25,
        )),
          (He[Fe] += Ze * Z.somme.r[Fe]));
    {
      He[1] = Hn(He[1], -At.lacetMax, At.lacetMax);
      const Fe = Math.hypot(...He);
      if (Fe > 60) for (const at of [0, 1, 2]) He[at] *= 60 / Fe;
    }
    const fe = {},
      Xe = {};
    for (const Fe of b) {
      if (Fe === Z.libre) {
        ((fe[Fe] = { rigide: !0 }), (Xe[Fe] = !1));
        continue;
      }
      const at = ee.jambe[Fe],
        vt = e.gestes?.h ? U.tourner(Ce[h(Fe)].r, Di) : U.tourner(Z.P[Fe].cuisse, Di),
        ft = _l(U.tourner(Ce[f[Fe][0]].r, Di), [vt[0], 0, vt[2]]),
        pt = Math.asin(Hn(Ao(ft, at.u), -1, 1)),
        yt = E(ee, Fe).length > 0,
        Bt = yt ? null : u.vitessePoint(ee, f[Fe][1], ee.art[f[Fe][2]]);
      ((fe[Fe] = {
        cheville: yt ? [0, 0, 0] : [-15 * Bt[0], 25 * (-At.chercher - Bt[1]), -15 * Bt[2]],
        pied: [0, 0, 0],
        vrille: Hn(At.genou * pt - At.genouFrein * Ao(De[f[Fe][0]], at.u), -120, 120),
        pointe: yt && Z.talon[Fe] ? te(ee, Fe) : null,
      }),
        (Xe[Fe] = !0));
    }
    const Ue = Math.hypot(Qe[0], Qe[2]);
    return T(ee, {
      a: Ye,
      tourne: He,
      J: fe,
      pose: Xe,
      poids: {
        tronc: e.gestes?.h ? At.tronc * At.troncGeste : At.tronc * (1 + 6 * Hn((Ue - 0.25) / 0.5, 0, 1)),
        ...(e.gestes?.h ? { lacet: At.lacet * 2.5 } : {}),
      },
    });
  }
  const K = (ee) => {
      const Ce = U.tourner(e.lire()[h(ee)].r, [0, 0, 1]);
      return -Math.asin(Hn(Ce[1], -1, 1));
    },
    ne = (ee) => l(e.lire()[h(ee)].r),
    Q = (ee) => {
      const Ce = U.tourner(U.mul(U.axeAngle(n0, ee.cap), U.axeAngle(Di, ee.tangage)), t.CHEVILLE);
      return [ee.p[0] + Ce[0], ee.p[1] + Ce[1], ee.p[2] + Ce[2]];
    },
    se = (ee, Ce, De, qe) => {
      const $e = h(Ce),
        ae = m(U.mul(U.axeAngle(n0, De), U.axeAngle(Di, qe)), ee.l[$e].r),
        $ = [0, 1, 2].map((Ie) => At.oriente * ae[Ie] - At.orienteFrein * ee.w[$e][Ie]),
        be = Math.hypot(...$);
      return be > At.orienteMax ? $.map((Ie) => (Ie * At.orienteMax) / be) : $;
    },
    he = (ee, Ce, De) => {
      const qe = ee.jambe[Ce],
        $e = _l(U.tourner(ee.l[f[Ce][0]].r, Di), De),
        ae = Math.asin(Hn(Ao($e, qe.u), -1, 1));
      return Hn(At.genou * ae - At.genouFrein * Ao(ee.w[f[Ce][0]], qe.u), -120, 120);
    },
    Ee = (ee, Ce) => {
      const [De, qe] = f[Ce],
        $e = U.mul(U.inv(ee.l[De].r), ee.l[qe].r),
        ae = U.tourner(ee.l[De].r, Di);
      return { a: 2 * Math.atan2($e[0] * Math.sign($e[3] || 1), Math.abs($e[3])), v: Ao(Yr(ee.w[qe], ee.w[De]), ae) };
    },
    Ae = {},
    le = (ee, Ce, De, qe = 0) => {
      const { p: $e, r: ae } = ee.l[h(Ce)],
        $ = Ee(ee, Ce),
        be = U.tourner(ae, [0, 0, 1]),
        Ie = Math.asin(Hn(-be[1], -1, 1));
      if (!Ae[Ce] && !(De > 5 || (De > At.depasse && $.a < At.tendue))) return null;
      Ae[Ce] = !0;
      const Ge = U.tourner(ae, [0, -o, y]);
      return {
        lat: U.tourner(ae, Di),
        ra: Yr(ee.art[f[Ce][2]], [$e[0] + Ge[0], $e[1] + Ge[1], $e[2] + Ge[2]]),
        genou: Hn(
          At.genouPli * (At.garde + qe * At.genouPart - $.a) + At.genouPliFrein * (qe ? At.genouVite : 0) - At.genouPliFrein * $.v,
          -150,
          150,
        ),
        leve: Ie,
      };
    },
    Pe = [0, 0, 0, 0, 0, 0],
    ke = (ee, Ce) => (Ce <= 0.95 ? 1 : ee >= 0.95 ? 0.1 : Hn((0.95 - ee) / (Ce - ee), 0.1, 1)),
    de = (ee, Ce, De, qe) => {
      const $e = (xe) =>
        u.donner(ee, u.accelerations(ee, x.x ?? Pe, { [Ce]: { cheville: xe, pied: [0, 0, 0], vrille: qe }, [g(Ce)]: { rigide: !0 } }), Ce, null, !0);
      if ($e(De) <= 0.95) return De;
      const ae = U.tourner(ee.l[f[Ce][0]].r, Di),
        $ = Math.hypot(ae[0], ae[2]) || 1,
        be = [ae[0] / $, 0, ae[2] / $],
        Ie = Ao(De, be),
        Ge = De.map((xe, Ye) => xe - be[Ye] * Ie),
        We = At.leveDabord ? [0, De[1] * ke($e([0, 0, 0]), $e([0, De[1], 0])), 0] : [0, 0, 0],
        Je = At.leveDabord ? [Ge[0], 0, Ge[2]] : Ge,
        ze = ke($e(We), $e(We.map((xe, Ye) => xe + Je[Ye]))),
        je = We.map((xe, Ye) => xe + Je[Ye] * ze),
        nt = ke($e(je), $e(je.map((xe, Ye) => xe + be[Ye] * Ie)));
      return je.map((xe, Ye) => xe + be[Ye] * Ie * nt);
    };
  let Oe = null;
  const ye = (ee) => {
    (Oe && (Oe.appui !== ee.appui || !ee.double) && (Ae[ee.double ? ee.appui : ee.libre] = !1), (Oe = ee), (Oe.fait = 0));
  };
  function Le(ee) {
    const Ce = u.lire(),
      { l: De, w: qe, c: $e, cv: ae } = Ce;
    Oe.fait += ee;
    const $ = Math.max(0.6, $e[1] - Oe.sol),
      be = Oe.fait - Oe.dt,
      Ie = Oe.hate
        ? Hn(Oe.porter * (Oe.H - De[0].p[1]) - Oe.porterFrein * ae[1], -At.hateCede, At.hatePorte)
        : Hn(Oe.porter * (Oe.H + Oe.dH * be - De[0].p[1]) + Oe.porterFrein * (Oe.dH - ae[1]), -Ml, 12),
      Ge = Ml + Ie,
      We = [(Ge * ($e[0] - Oe.cop[0])) / $, Ie, (Ge * ($e[2] - Oe.cop[1])) / $],
      Je = m(Oe.tronc, De[0].r),
      ze = m(Oe.tronc, De[d].r),
      je = Hn(e.tonus * 5, 0, 1),
      nt = [0, 1, 2].map((we) => je * ((At.redresse * (Je[we] + ze[we])) / 2 - (At.redresseFrein * (qe[0][we] + qe[d][we])) / 2));
    {
      nt[1] = Hn(nt[1], -At.lacetMax, At.lacetMax);
      const we = Math.hypot(...nt);
      if (we > 60) for (const Qe of [0, 1, 2]) nt[Qe] *= 60 / we;
    }
    const xe = {},
      Ye = {},
      ce = {},
      _e = [Math.cos(Oe.cap), 0, -Math.sin(Oe.cap)];
    for (const we of b) {
      const Qe = we === Oe.appui || Oe.double,
        Ze = Ce.art[f[we][2]],
        He = u.vitessePoint(Ce, f[we][1], Ze);
      if (Qe) {
        const Ue = E(Ce, we).length > 0,
          Fe = [Math.sin(Oe.cap), Math.cos(Oe.cap)],
          at =
            Ue && !Oe.prendre
              ? le(
                  Ce,
                  we,
                  ($e[0] - De[h(we)].p[0]) * Fe[0] + ($e[2] - De[h(we)].p[2]) * Fe[1] + (Oe.double && !Oe.deux && we !== Oe.appui ? 9 : 0),
                  Oe.double && !Oe.deux && we !== Oe.appui ? Oe.u : 0,
                )
              : null;
        ((xe[we] = {
          cheville: Ue ? [0, 0, 0] : [-15 * He[0], 25 * (-At.chercher - He[1]), -15 * He[2]],
          pied: [0, 0, 0],
          vrille: he(Ce, we, _e),
          pointe: at,
        }),
          (Ye[we] = !0),
          (ce[we] = Oe.double && !Oe.prendre && !Oe.deux ? (we === Oe.appui ? 0.02 * Pt(1 - Oe.u, 2) : 0.05 * Pt(Oe.u, 2)) : 0));
        continue;
      }
      if (((Ye[we] = !1), !Oe.vol)) {
        xe[we] = { rigide: !0 };
        continue;
      }
      let fe, Xe;
      if (Oe.hate) {
        Xe = Q({ ...Oe.vol, p: Oe.vol.fin });
        const Ue = Oe.vol.passe,
          Fe = Ue ? [Ue[0] + Xe[0] - Oe.vol.fin[0] - Ze[0], Ue[1] + Xe[2] - Oe.vol.fin[2] - Ze[2]] : [Xe[0] - Ze[0], Xe[2] - Ze[2]],
          at = Math.hypot(...Fe),
          vt = Ue ? At.hateVite : Math.min(At.hateVite, Math.sqrt(2 * 0.7 * At.hateMax * at)),
          ft = at > 1e-4 ? vt / at : 0,
          pt = Xe[1] + At.hateHaut * (Ue ? 1 : kg(at / 0.25)) + At.hatePlus * kg((at - 0.15) / 0.5);
        fe = [(Fe[0] * ft - He[0]) / 0.03, At.hateRaide * (pt - Ze[1]) - At.hateFrein * He[1], (Fe[1] * ft - He[2]) / 0.03];
        const yt = Math.hypot(fe[0], fe[2]);
        (yt > At.hateMax && ((fe[0] *= At.hateMax / yt), (fe[2] *= At.hateMax / yt)), (fe[1] = Hn(fe[1], -40, 60)));
      } else
        ((Xe = Q(Oe.vol).map((Ue, Fe) => Ue + Oe.vol.v[Fe] * be)),
          (fe = [0, 1, 2].map((Ue) => Oe.vol.a[Ue] + At.pied * (Xe[Ue] - Ze[Ue]) + At.piedFrein * (Oe.vol.v[Ue] - He[Ue]))));
      {
        const Ue = Math.hypot(...fe);
        if ((t.dit && ((t.dit.but = Xe), (t.dit.acc = fe.slice())), Ue > At.piedMax)) for (const Fe of [0, 1, 2]) fe[Fe] *= At.piedMax / Ue;
      }
      ((fe = de(Ce, we, fe, he(Ce, we, _e))), (xe[we] = { cheville: fe, pied: se(Ce, we, Oe.vol.cap, Oe.vol.tangage), vrille: he(Ce, we, _e) }));
    }
    const ue = Math.hypot(ze[0], ze[2]);
    return T(Ce, {
      a: We,
      tourne: nt,
      J: xe,
      pose: Ye,
      cout: ce,
      poids: Oe.hate
        ? { garder: At.hateGarde, porter: At.hatePoids, tronc: At.hateTronc * (1 + At.hatePenche * Hn((ue - 0.25) / 0.5, 0, 1)) }
        : { tronc: At.troncMarche, lacet: Oe.libreTour ? At.lacet : At.lacetMarche },
    });
  }
  return {
    K: t,
    RATTRAPAGE: Y3,
    effort: u,
    plier: Ee,
    porter: T,
    preparer: Y,
    debout: H,
    finir: me,
    leveDepuis: (ee) => (Z?.libre === ee ? Z.depuis : 0),
    dernier: x,
    coins: E,
    aise: N,
    deborde: O,
    charge: (ee) => x.F[ee] / Math.max(1, x.F.g + x.F.d),
    pas: ye,
    marcher: Le,
    tangage: K,
    TONUS: At.tonus,
    get etat() {
      return Z;
    },
  };
}
var ts = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  lu = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  vr = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  yl = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  To = (e) => Math.sqrt(yl(e, e)),
  xl = (e) => {
    const t = To(e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  Ba = (e, t, n) => Math.max(t, Math.min(n, e)),
  rf = ["pouce", "index", "majeur", "annulaire", "auriculaire"],
  ka = { epais: 0.013, haut: 0.05, bas: -0.045, large: 0.04 },
  r0 = {
    pouce: { y: 0.018, z: 0.034, x: 0.008, l: [0.042, 0.032, 0.026], r: [0.012, 0.011, 0.0095], F: 110, max: [1.05, 1, 1.3] },
    index: { y: -0.045, z: 0.03, x: 0, l: [0.045, 0.026, 0.022], r: [0.0095, 0.0085, 0.0075], F: 105, max: [1.55, 1.85, 1.2] },
    majeur: { y: -0.047, z: 0.01, x: 0, l: [0.05, 0.03, 0.023], r: [0.0095, 0.0085, 0.0075], F: 115, max: [1.55, 1.85, 1.2] },
    annulaire: { y: -0.045, z: -0.01, x: 0, l: [0.046, 0.028, 0.022], r: [0.009, 0.008, 0.007], F: 75, max: [1.55, 1.85, 1.2] },
    auriculaire: { y: -0.04, z: -0.029, x: 0, l: [0.036, 0.021, 0.019], r: [0.008, 0.007, 0.0065], F: 45, max: [1.55, 1.85, 1.2] },
  },
  sf = {
    repos: { doigts: [0.35, 0.45, 0.25], pouce: [0.25, 0.25, 0.2], ecart: 0.1, oppose: 0.35 },
    poing: { doigts: [1.5, 1.75, 1.1], pouce: [0.75, 0.8, 0.9], ecart: 0, oppose: 0.85 },
    ouverte: { doigts: [0.05, 0.05, 0.03], pouce: [0.05, 0.05, 0.05], ecart: 0.15, oppose: 0.1 },
    ecartee: { doigts: [-0.1, 0.06, 0.03], pouce: [-0.1, 0.05, 0.05], ecart: 1, oppose: 0 },
    prete: { doigts: [0.3, 0.35, 0.2], pouce: [0, 0.1, 0.1], ecart: 0.35, oppose: 0.8 },
    serre: { doigts: [1.55, 1.85, 1.2], pouce: [1.05, 1, 1.3], ecart: 0, oppose: 1 },
    crochet: { doigts: [0.5, 1.6, 1], pouce: [0.1, 0.2, 0.2], ecart: 0, oppose: 0.4 },
    pince: { doigts: [1.55, 1.85, 1.2], pouce: [1.05, 1, 1.3], ecart: 0, oppose: 1, seuls: ["pouce", "index", "majeur"] },
  },
  si = {
    vite: 16,
    frein: 0.02,
    peau: 0.75,
    tissu: 900,
    combattant: 1.5,
    presse: 1.8,
    os: 2500,
    colle: 0.004,
    raide: 6e4,
    amorti: 900,
    raideRot: 90,
    amortiRot: 2.2,
    glisse: 0.035,
    tourne: 0.7,
  };
function Sl(e, t) {
  if (e.type === "sphere") {
    const i = To(t);
    return { d: i - e.r, n: i > 1e-9 ? vr(t, 1 / i) : [0, 1, 0] };
  }
  if (e.type === "capsule") {
    const i = Ba(t[1], -e.h, e.h),
      s = [t[0], t[1] - i, t[2]],
      a = To(s);
    return { d: a - e.r, n: a > 1e-9 ? vr(s, 1 / a) : [1, 0, 0] };
  }
  if (e.type === "cylindre") {
    const i = Math.sqrt(t[0] * t[0] + t[2] * t[2]),
      s = i - e.r,
      a = Math.abs(t[1]) - e.h,
      o = i > 1e-9 ? [t[0] / i, 0, t[2] / i] : [1, 0, 0],
      l = t[1] < 0 ? -1 : 1;
    if (s > 0 && a > 0) {
      const u = Math.sqrt(s * s + a * a);
      return { d: u, n: [(o[0] * s) / u, (l * a) / u, (o[2] * s) / u] };
    }
    return s > a ? { d: s, n: o } : { d: a, n: [0, l, 0] };
  }
  if (e.type === "boite") {
    const i = [0, 1, 2].map((u) => Math.abs(t[u]) - e.t[u]),
      s = i.map((u) => Math.max(0, u)),
      a = To(s);
    if (a > 0) return { d: a, n: [0, 1, 2].map((u) => (s[u] / a) * (t[u] < 0 ? -1 : 1)) };
    const o = i.indexOf(Math.max(...i)),
      l = [0, 0, 0];
    return ((l[o] = t[o] < 0 ? -1 : 1), { d: i[o], n: l });
  }
  const n = Math.max(...(e.points ?? [[0.1, 0, 0]]).map(To)),
    r = To(t);
  return { d: r - n, n: r > 1e-9 ? vr(t, 1 / r) : [0, 1, 0] };
}
var i0 = 0.045;
function cu(e) {
  return e.type === "capsule" || e.type === "cylindre" || e.type === "sphere"
    ? e.r <= i0
    : e.type === "boite"
      ? [...e.t].sort((t, n) => t - n)[1] <= i0
      : !1;
}
function jg(e, t, n) {
  const r = e.forme,
    i = (o) => ts(t.p, U.tourner(t.r, o)),
    s = (o) => U.tourner(t.r, o),
    a = U.tourner(U.inv(t.r), lu(n, t.p));
  if (cu(r)) {
    const o = r.type === "boite" ? r.t.indexOf(Math.max(...r.t)) : 1,
      l = r.type === "boite" ? r.t[o] : r.type === "capsule" || r.type === "cylindre" ? r.h : 0,
      u = r.type === "boite" ? [...r.t].sort((m, S) => m - S)[1] : r.r,
      f = [0, 0, 0];
    f[o] = 1;
    const p = Math.min(l, 0.05),
      d = e.poignee ? e.poignee.a : -l + p,
      c = e.poignee ? e.poignee.b : l - p,
      h = Ba(a[o], d, c),
      g = [0, 0, 0];
    g[o] = h;
    const b = lu(a, g);
    b[o] = 0;
    const M = U.tourner(U.inv(t.r), [0, 1, 0]);
    M[o] = 0;
    const y = xl(ts(vr(xl(b), 0.35), vr(xl(M), To(M) > 0.2 ? 1 : 0.2)));
    return { p: i(ts(g, vr(y, u))), n: s(y), axe: s(f), rayon: u, deux: !1, le: h };
  }
  return { p: t.p, n: [0, 1, 0], axe: null, rayon: r.r ?? Math.max(...r.t), deux: !0 };
}
function Gg(e, t, n, r) {
  const i = e.forme,
    s = U.inv(t.r),
    a = (o) => {
      let l = vr(r, o);
      if (i.type === "boite") {
        let h = 0,
          g = 0;
        const b = U.tourner(s, l);
        for (let y = 0; y < 3; y++) Math.abs(b[y]) > g && ((g = Math.abs(b[y])), (h = y));
        const M = [0, 0, 0];
        return ((M[h] = Math.sign(b[h])), (l = U.tourner(t.r, M)), { p: ts(t.p, vr(l, i.t[h])), n: l });
      }
      const u = U.tourner(s, l);
      let f = 0,
        p = 1.2;
      for (let h = 0; h < 24; h++) {
        const g = (f + p) / 2;
        Sl(i, vr(u, g)).d < 0 ? (f = g) : (p = g);
      }
      const d = vr(u, f),
        c = U.tourner(t.r, Sl(i, vr(u, f + 1e-4)).n);
      return { p: ts(t.p, U.tourner(t.r, d)), n: c };
    };
  return { g: a(1), d: a(-1) };
}
function af(e) {
  const t = e === "g" ? 1 : -1,
    n = [-t, 0, 0],
    r = { cote: e, n, config: "repos", serre: 0, touche: !1, contacts: [], doigts: {} };
  for (const i of rf) {
    const s = sf.repos;
    r.doigts[i] = { a: (i === "pouce" ? s.pouce : s.doigts).slice(), ecart: s.ecart, oppose: s.oppose, bloque: [!1, !1, !1] };
  }
  return r;
}
function s0(e, t, n = e.doigts[t].a) {
  const r = r0[t],
    i = e.doigts[t],
    s = e.n,
    a = [0, 0, 1],
    o = [0, -1, 0];
  let l, u, f;
  if (t === "pouce") {
    const c = (1 - i.oppose) * 1.45 + 0.12;
    l = xl(ts(ts(vr(s, Math.cos(c)), vr(a, Math.sin(c))), vr(o, 0.15 + 0.25 * (1 - i.oppose))));
    const h = lu(o, vr(l, yl(o, l)));
    ((u = xl(h)), (f = [s[0] * r.x, r.y, r.z]));
  } else {
    const c = { index: 0.24, majeur: 0.06, annulaire: -0.12, auriculaire: -0.32 }[t] * i.ecart;
    ((l = xl(ts(vr(o, Math.cos(c)), vr(a, Math.sin(c))))), (u = s), (f = [0, r.y, r.z]));
  }
  const p = [f];
  let d = 0;
  for (let c = 0; c < 3; c++) ((d += n[c]), (f = ts(f, ts(vr(l, r.l[c] * Math.cos(d)), vr(u, r.l[c] * Math.sin(d))))), p.push(f));
  return p;
}
var J3 = (e) => r0[e].r;
function qg(e, t, n, r = 1) {
  const i = sf[e.config] ?? sf.repos,
    s = si.vite * t * (0.35 + 0.65 * Ba(r, 0, 1));
  e.contacts = [];
  for (const l of rf) {
    const u = e.doigts[l],
      f = r0[l],
      p = i.seuls && !i.seuls.includes(l),
      d = p ? sf.repos[l === "pouce" ? "pouce" : "doigts"] : l === "pouce" ? i.pouce : i.doigts;
    u.bloque = [!1, !1, !1];
    const c = Ba(i.ecart - u.ecart, -4 * t, 4 * t),
      h = Ba(i.oppose - u.oppose, -7 * t, 7 * t);
    ((u.ecart += c), (u.oppose += h));
    const g = (b, M = 0) => {
      if (!n) return 9;
      const y = s0(e, l, b);
      let m = 9;
      for (let S = M; S < 3; S++)
        for (const C of [0.5, 1]) {
          const E = ts(y[S], vr(lu(y[S + 1], y[S]), C));
          m = Math.min(m, n(E).d - f.r[S]);
        }
      return m;
    };
    for (let b = 0; b < 3; b++) {
      const M = u.a.slice(),
        y = Ba(d[b] - M[b], -s, s);
      if (!(Math.abs(y) < 1e-5))
        if (((M[b] = Ba(M[b] + y, -0.25, f.max[b])), y > 0 && n && g(M, b) < 0)) {
          let m = 0,
            S = y;
          for (let C = 0; C < 5; C++) {
            const E = (m + S) / 2;
            ((M[b] = u.a[b] + E), g(M, b) < 0 ? (S = E) : (m = E));
          }
          ((u.a[b] += m), (u.bloque[b] = !0));
        } else u.a[b] = M[b];
    }
    if (n) {
      for (let S = 0; S < 12 && g(u.a) < -5e-4; S++) for (let C = 0; C < 3; C++) u.a[C] = Math.max(-0.25, u.a[C] - 0.05);
      const b = s0(e, l);
      let M = 0;
      const y = [];
      for (let S = 0; S < 3; S++) {
        let C = null;
        for (const E of [0.5, 1]) {
          const A = ts(b[S], vr(lu(b[S + 1], b[S]), E)),
            D = n(A),
            v = D.d - f.r[S];
          (!C || v < C.e) && (C = { e: v, p: A, n: D.n });
        }
        if (C.e < si.colle) {
          const E = [0.5, 0.3, 0.2][S];
          ((M += E), y.push({ doigt: l, k: S, p: C.p, n: C.n, part: E }));
        }
      }
      const m = f.F * si.combattant * Ba(r, 0, 1) * e.serre * (p ? 0 : 1);
      for (const S of y) e.contacts.push({ ...S, N: (m * S.part) / M });
    }
  }
  const a = vr(e.n, ka.epais),
    o = n?.(a);
  return ((e.paume = o && o.d < si.colle * 2.5 ? { p: a, n: o.n } : null), (e.touche = !!e.paume || e.contacts.length > 0), e);
}
function Vg(e, t, { appui: n = 0, frotte: r = si.peau } = {}) {
  let i = 0,
    s = 0;
  for (const a of e.contacts) {
    const o = yl(t, a.n);
    ((i += a.N * (Math.max(0, o) + r * Math.sqrt(Math.max(0, 1 - o * o)))), e.paume && (s += a.N * Math.max(0, -yl(a.n, e.paume.n))));
  }
  if (e.paume) {
    const a = yl(t, e.paume.n),
      o = n + s;
    i += Math.max(0, a) * si.os + r * o * Math.sqrt(Math.max(0, 1 - a * a));
  }
  return i;
}
function Q3(e) {
  const t = [...e.contacts.map((n) => ({ n: n.n, N: n.N })), ...(e.paume ? [{ n: e.paume.n, N: 1e9 }] : [])];
  return t.some((n, r) => t.some((i, s) => s > r && Math.min(n.N, i.N) > 0 && yl(n.n, i.n) < -0.35));
}
var Hg = (e) => e.contacts.reduce((t, n) => t + n.N, 0),
  El = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  of = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Po = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  Xg = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  K3 = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  a0 = (e) => Math.sqrt(Xg(e, e)),
  e5 = (e) => {
    const t = a0(e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  Wg = (e, t, n) => Math.max(t, Math.min(n, e)),
  $g = { raideur: 0.12, temps: 0.4 },
  t5 = 1 / 120;
function n5(e, t, n) {
  const { monde: r, corps: i, S: s } = t,
    { Jolt: a, sys: o, bi: l } = r,
    u = r.evenements,
    f = t.anat.indice,
    p = { g: f("main_g"), d: f("main_d") },
    d = ["g", "d"],
    c = ["TranslationX", "TranslationY", "TranslationZ", "RotationX", "RotationY", "RotationZ"].map((x) => a["SixDOFConstraintSettings_EAxis_" + x]),
    h = { g: af("g"), d: af("d") },
    g = { g: null, d: null },
    b = { g: null, d: null },
    M = { g: null, d: null },
    y = (x) => {
      const T = x.GetPosition(),
        O = x.GetRotation();
      return { p: [T.GetX(), T.GetY(), T.GetZ()], r: [O.GetX(), O.GetY(), O.GetZ(), O.GetW()] };
    },
    m = (x) => (x.objet ? x.objet.corps : x.autre.corps[x.iPartie]),
    S = (x) => (x.objet ? x.objet.forme : x.autre.anatomie.geometrie[x.iPartie].forme);
  function C(x, T) {
    const O = y(i[p[x]]),
      N = y(m(T)),
      q = S(T),
      k = U.inv(N.r),
      W = U.mul(k, O.r),
      V = U.tourner(k, of(O.p, N.p)),
      oe = U.inv(W);
    return (j) => {
      const te = Sl(q, El(V, U.tourner(W, j)));
      return { d: te.d, n: U.tourner(oe, te.n) };
    };
  }
  function E(x, T) {
    const O = y(i[p[x]]),
      N = h[x],
      q = N.paume?.p ?? Po(N.n, ka.epais),
      k = El(O.p, U.tourner(O.r, q)),
      W = new a.SixDOFConstraintSettings();
    W.mSpace = a.EConstraintSpace_WorldSpace;
    const V = U.tourner(O.r, N.n),
      oe = U.tourner(O.r, [0, 1, 0]);
    ((W.mPosition1 = W.mPosition2 = r.r3(...k)), (W.mAxisX1 = W.mAxisX2 = r.v3(...V)), (W.mAxisY1 = W.mAxisY2 = r.v3(...oe)));
    for (const B of c) W.MakeFreeAxis(B);
    const j = a.castObject(W.Create(i[p[x]], m(T)), a.SixDOFConstraint);
    (a.destroy(W), o.AddConstraint(j));
    const te = K3(N.n, [0, 1, 0]),
      Z = [N.n, [0, 1, 0], te];
    c.forEach((B, Y) => {
      const H = j.GetMotorSettings(B),
        K = H.mSpringSettings;
      ((K.mMode = a.ESpringMode_StiffnessAndDamping),
        (K.mStiffness = Y < 3 ? si.raide : si.raideRot),
        (K.mDamping = Y < 3 ? si.amorti : si.amortiRot),
        j.SetMotorState(B, a.EMotorState_Position));
    });
    const me = y(m(T));
    return {
      con: j,
      t: T,
      base: Z,
      pose: q,
      dans: U.tourner(U.inv(me.r), of(k, me.p)),
      rel: U.mul(U.inv(O.r), me.r),
      cible: [0, 0, 0],
      tourne: [0, 0, 0, 1],
      cap: null,
      F: [0, 0, 0],
      glisse: 0,
      vide: 0,
      age: 0,
      tissu: !!T.autre && !cu(S(T)),
    };
  }
  const A = (x) => {
    const T = g[x];
    T && (o.RemoveConstraint(T.con), (g[x] = null));
  };
  function D(x, T, O) {
    const N = h[x],
      q = Hg(N),
      k = T.tissu ? Math.min(si.tissu, 0.8 * v(x) * N.serre) : 0,
      W = (j) => {
        const te = T.base[j],
          Z = Math.max(k, Vg(N, te, { appui: O })),
          me = Math.max(k, Vg(N, Po(te, -1), { appui: O }));
        return [Z, me];
      };
    T.cap = [0, 1, 2].map(W);
    const V = T.t.objet ? Math.min(0.05, S(T.t).r ?? Math.min(...S(T.t).t)) : 0.05,
      oe = q + O + k;
    ((T.capT = [oe * 0.035 * si.peau, oe * 0.035, oe * 0.035 + oe * V * si.peau].map((j) => Math.max(0.2, j))),
      c.forEach((j, te) => {
        const Z = T.con.GetMotorSettings(j);
        te < 3
          ? (Z.set_mMinForceLimit(-T.cap[te][0]), Z.set_mMaxForceLimit(T.cap[te][1]))
          : (Z.set_mMinTorqueLimit(-T.capT[te - 3]), Z.set_mMaxTorqueLimit(T.capT[te - 3]));
      }));
  }
  const v = (x) => 450 * si.combattant * Wg(n(p[x]), 0, 1);
  function L(x, T, O) {
    const N = y(i[p[T]]),
      q = y(m(x.t)),
      k = U.tourner(U.inv(N.r), of(El(q.p, U.tourner(q.r, x.dans)), El(N.p, U.tourner(N.r, x.pose)))),
      W = x.base.map((B) => Xg(B, k));
    let V = 0;
    x.ecart = W;
    for (const B of [0, 1, 2]) {
      const Y = W[B] - x.cible[B],
        H = (Y > 0 ? x.cap[B][0] : x.cap[B][1]) / si.raide + 0.002;
      if (Math.abs(Y) > H) {
        const K = Y - Math.sign(Y) * H;
        ((x.cible[B] += K), (V += Math.abs(K)));
      }
    }
    V && ((x.glisse += V), x.con.SetTargetPositionCS(r.v3(...x.cible)));
    const oe = x.con.GetTotalLambdaMotorTranslation(),
      j = [oe.GetX(), oe.GetY(), oe.GetZ()].map((B) => B / t5),
      te = x.base.reduce((B, Y, H) => El(B, Po(Y, j[H])), [0, 0, 0]),
      Z = U.tourner(N.r, te),
      me = Math.min(1, O / 0.04);
    ((x.F = x.F.map((B, Y) => B + (Z[Y] - B) * me)),
      (x.ou = El(N.p, U.tourner(N.r, x.pose))),
      (x.appui = Math.max(0, j[0])),
      (x.part = Math.max(...[0, 1, 2].map((B) => Math.abs(j[B]) / Math.max(1, j[B] < 0 ? x.cap[B][0] : x.cap[B][1])))));
  }
  const w = (x) =>
      x.objet
        ? r.decrire(x.objet.u)
        : {
            genre: "partie",
            entite: x.autre.entite?.id,
            perso: x.autre.nom,
            groupe: x.autre.groupe,
            partie: x.iPartie,
            nom: x.autre.anatomie.idDe(x.iPartie),
          },
    R = (x) => ({ genre: "partie", entite: e.entite?.id, perso: e.nom, groupe: e.groupe, partie: p[x], nom: "main_" + x });
  function I() {
    const x = g.d ? "d" : g.g ? "g" : null;
    if (!x) {
      e.tenu = null;
      return;
    }
    const T = g[x].t,
      O = d.filter((N) => g[N] && m(g[N].t) === m(T));
    if (e.tenu && m(e.tenu) === m(T)) {
      ((e.tenu.mains = O), (e.tenu.iMain = p[x]));
      return;
    }
    e.tenu = { ...T, iMain: p[x], mains: O, id: g[x].id };
  }
  function _(x, T) {
    (A(x), T.objet && (l.ActivateBody(T.objet.corps.GetID()), r.ignorer.set(T.objet.u + ":" + e.groupe, 1 / 0)));
    const O = (g[x] = E(x, T));
    return (
      D(x, O, 0),
      I(),
      (O.id = u.publier("prise", {
        source: R(x),
        cible: w(T),
        donnees: T.objet ? { genre: "objet", masse: T.objet.masse, main: x } : { genre: "corps", main: x },
      }).id),
      (e.tenu.id ??= O.id),
      O
    );
  }
  function P(x, T = "voulu") {
    const O = g[x];
    if (!O) return;
    const N = O.t,
      q = a0(O.F);
    (A(x),
      (b[x] = M[x] = null),
      (h[x].config = "ouverte"),
      (h[x].serre = 0),
      (h[x].ouvreEncore = 0.25),
      u.publier("lacher", { source: R(x), cible: w(N), cause: O.id, donnees: { raison: T, force: q, glisse: O.glisse, main: x } }));
    const k = d.some((W) => g[W] && m(g[W].t) === m(N));
    (N.objet && !k && r.ignorer.set(N.objet.u + ":" + e.groupe, r.temps + 0.45), I());
  }
  function z(x) {
    for (const T of d) {
      const O = ["bras_", "avantbras_", "main_"].map((W) => f(W + T));
      if (!(g[T]?.t.autre && !e.gestes?.etat)) {
        for (const W of O) delete e.mou[W];
        continue;
      }
      const q = e.lire(),
        k = Math.min(1, x / $g.temps);
      O.forEach((W, V) => {
        e.mou[W] = V < 2 ? $g.raideur : 0.5;
        const oe = U.mul(U.inv(q[s[W].iParent].r), q[W].r),
          j = e.pose[W],
          te = oe.reduce((B, Y, H) => B + Y * j[H], 0) < 0 ? -1 : 1,
          Z = j.map((B, Y) => B + (oe[Y] * te - B) * k),
          me = Math.hypot(...Z);
        e.pose[W] = Z.map((B) => B / me);
      });
    }
  }
  return {
    mains: h,
    liens: g,
    iMain: p,
    approcher(x, T) {
      g[x] || ((b[x] = T), (M[x] = "prete"), (h[x].config = "prete"), (h[x].serre = 0));
    },
    fermer(x, T = b[x], { deux: O = !1, serre: N = 1 } = {}) {
      ((b[x] = T), (M[x] = O ? "plaque" : "serre"), (h[x].config = O ? "ouverte" : "serre"), (h[x].serre = N));
    },
    configurer(x, T) {
      g[x] || M[x] || ((h[x].config = T), T === "ouverte" && (h[x].ouvreEncore = 0.1), (h[x].serre = T === "poing" ? 1 : 0));
    },
    oublier(x) {
      g[x] || ((b[x] = M[x] = null), (h[x].config = "repos"), (h[x].serre = 0));
    },
    reste(x) {
      return b[x] ? C(x, b[x])(Po(h[x].n, ka.epais)).d : 9;
    },
    prendre: _,
    lacher: P,
    lacherTout(x) {
      for (const T of d) P(T, x);
    },
    avant(x) {
      z(x);
      const T = e.mouv?.genre,
        O = T === "chute" || T === "releve";
      for (const N of d)
        !g[N] &&
          !M[N] &&
          (O ? ((h[N].config = "ouverte"), (h[N].serre = 0)) : h[N].config === "ouverte" && !(h[N].ouvreEncore > 0) && (h[N].config = "repos"));
      for (const N of d) {
        const q = h[N],
          k = g[N],
          W = k?.t ?? b[N],
          V = Wg(n(p[N]), 0, 1);
        if ((q.ouvreEncore > 0 && (q.ouvreEncore -= x) <= 0 && !M[N] && (q.config = "repos"), W?.objet))
          for (const j of [p[N], s[p[N]].iParent]) r.ignorerMains.set(W.objet.u + ":" + Li(e.groupe, j), r.temps + 0.25);
        if (
          (W?.autre && (k || M[N]) && r.ignorerPaires.set(Li(e.groupe, p[N]) + ":" + Li(W.autre.groupe, W.iPartie), r.temps + 0.15),
          qg(q, x, W ? C(N, W) : null, V),
          !k)
        ) {
          ((M[N] === "serre" && W && (W.autre && !cu(S(W)) ? q.paume || q.contacts.length > 2 : Q3(q) && q.contacts.length > 2)) ||
            (M[N] === "plaque" && W && q.paume)) &&
            _(N, W);
          continue;
        }
        if (((k.age += x), L(k, N, x), M[N] === "plaque" && k.t.objet)) {
          const j = g[N === "g" ? "d" : "g"],
            te = ((k.t.objet.masse * 13) / (2 * si.peau)) * si.presse,
            Z = j?.t.objet === k.t.objet ? Math.max(30, te) : 20,
            me = y(i[p[N]]),
            B = j?.t.objet === k.t.objet ? y(i[p[N === "g" ? "d" : "g"]]) : null;
          e.forcer(p[N], Po(B ? e5(of(B.p, me.p)) : U.tourner(me.r, q.n), Z));
        }
        D(N, k, M[N] === "plaque" ? Math.max(k.appui ?? 0, 0) : 0);
        const oe = k.tissu
          ? Math.abs(k.ecart?.[0] ?? 0) < 0.12 && a0(k.ecart ?? [0, 0, 0]) < 0.16 && V > 0.05
          : M[N] === "plaque"
            ? (q.paume || C(N, W)(Po(q.n, ka.epais)).d < 0.035) && k.glisse < 0.12
            : q.touche && Hg(q) > 4;
        ((k.vide = oe ? 0 : k.vide + x), k.vide > 0.1 && P(N, "arrachee"));
      }
    },
    porte() {
      const x = new Set(),
        T = [];
      for (const O of d) {
        const N = g[O];
        !N?.t.objet ||
          x.has(N.t.objet) ||
          (x.add(N.t.objet),
          T.push({ corps: N.t.objet.corps, masse: N.t.objet.masse, i: d.every((q) => g[q]?.t.objet === N.t.objet) ? f("torse") : p[O] }));
      }
      return T;
    },
    contre: null,
    tirs() {
      const x = this.contre ?? [];
      this.contre = null;
      for (const T of d) {
        const O = g[T];
        O?.t.autre && O.age > 0.05 && x.push({ p: O.ou, F: Po(O.F, -1) });
      }
      for (const T of r.mannequins)
        if (T !== e && T.prises)
          for (const O of d) {
            const N = T.prises.liens[O];
            N?.t.autre === e && N.age > 0.05 && x.push({ p: N.ou, F: N.F });
          }
      return x;
    },
    detruire() {
      for (const x of d) A(x);
    },
    disparu(x) {
      for (const T of d) {
        const O = (N) => N && (N.autre === x || N.objet === x);
        (O(g[T]?.t) && P(T, "disparu"), O(b[T]) && ((b[T] = M[T] = null), (h[T].config = "repos"), (h[T].serre = 0)));
      }
    },
  };
}
var sr = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  ur = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  pr = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  ki = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  Yg = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  ja = (e) => Math.sqrt(ki(e, e)),
  ia = (e) => {
    const t = ja(e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  ji = (e, t, n) => Math.max(t, Math.min(n, e)),
  r5 = [1, 0, 0],
  Zg = [0, 1, 0],
  i5 = [0, 0, 1],
  Ga = (e) => U.axeAngle(r5, e),
  lf = (e) => U.axeAngle(Zg, e),
  o0 = (e) => U.axeAngle(i5, e),
  Qn = {
    portee: 0.5,
    deux: 0.53,
    bas: 0.6,
    basPlat: 0.5,
    haut: 0.95,
    penche: 1.65,
    plie: 2.6,
    plieVite: 0.85,
    incline: 3.4,
    inclineVite: 2,
    plieEnDeux: 2.4,
    ensemble: 0.12,
    douceur: 5,
    vifBras: 1.3,
    genoux: 0.32,
    corrige: 2.2,
    corrigeMax: 0.12,
  };
function l0(e, t, n) {
  const r = e[0] + t[1] + n[2];
  let i;
  if (r > 0) {
    const s = Math.sqrt(r + 1) * 2;
    i = [(t[2] - n[1]) / s, (n[0] - e[2]) / s, (e[1] - t[0]) / s, s / 4];
  } else if (e[0] > t[1] && e[0] > n[2]) {
    const s = Math.sqrt(1 + e[0] - t[1] - n[2]) * 2;
    i = [s / 4, (t[0] + e[1]) / s, (n[0] + e[2]) / s, (t[2] - n[1]) / s];
  } else if (t[1] > n[2]) {
    const s = Math.sqrt(1 + t[1] - e[0] - n[2]) * 2;
    i = [(t[0] + e[1]) / s, s / 4, (n[1] + t[2]) / s, (n[0] - e[2]) / s];
  } else {
    const s = Math.sqrt(1 + n[2] - e[0] - t[1]) * 2;
    i = [(n[0] + e[2]) / s, (n[1] + t[2]) / s, s / 4, (e[1] - t[0]) / s];
  }
  return i;
}
function s5(e, t) {
  const { S: n, sol: r, capCourant: i, iPg: s, iPd: a } = t,
    o = t.anat.indice,
    l = o("torse"),
    u = o("ventre"),
    f = (w) => [o("bras_" + w), o("avantbras_" + w), o("main_" + w)],
    p = (w) => {
      const [R, I] = f(w);
      return ja(ur(n[I].art.point, n[R].art.point));
    },
    d = (w) => {
      const [, R, I] = f(w);
      return ja(ur(n[I].art.point, n[R].art.point));
    },
    c = { g: [p("g"), d("g")], d: [p("d"), d("d")] };
  let h = null;
  const g = (w) => {
      const [, , R] = f(w);
      return ur(n[R].art.point, n[R].centre);
    },
    b = (w, R, I) => {
      const _ = w === "g" ? 1 : -1,
        P = ia(pr(R, -_)),
        z = ia(ur(I, pr(P, ki(I, P))));
      return l0(P, Yg(z, P), z);
    };
  function M(w, { p: R, n: I, z: _, coude: P }, z) {
    const [x, T, O] = f(w),
      N = z[l],
      q = sr(N.p, U.tourner(N.r, ur(n[x].art.point, n[l].centre))),
      k = w === "g" ? 1 : -1,
      W = i(z[0].r),
      V = [Math.cos(W) * k, 0, -Math.sin(W) * k];
    let oe = b(w, I, _);
    const j = sr(R, U.tourner(oe, ur(g(w), pr([-k, 0, 0], ka.epais))));
    let te = ur(j, q),
      Z = ja(te);
    const [me, B] = c[w],
      Y = ji(Z, 0.12, me + B - 0.004),
      H = pr(te, 1 / (Z || 1)),
      K = ji((me * me + Y * Y - B * B) / (2 * me * Y), -1, 1),
      ne = Math.sqrt(1 - K * K);
    let Q = P ?? sr(sr(pr(V, 0.7), [0, -1, 0]), pr([Math.sin(W), 0, Math.cos(W)], -0.35));
    ((Q = ur(Q, pr(H, ki(Q, H)))), (Q = ia(Q)));
    const se = sr(q, sr(pr(H, me * K), pr(Q, me * ne))),
      he = ia(ur(q, se)),
      Ee = ia(ur(sr(q, pr(H, Y)), se)),
      Ae = ji(-ki(Ee, he), -1, 1),
      Pe =
        Math.sqrt(Math.max(0, 1 - Ae * Ae)) > 0.05
          ? ia(sr(Ee, pr(he, Ae)))
          : ia(ur([Math.sin(W), 0, Math.cos(W)], pr(he, ki([Math.sin(W), 0, Math.cos(W)], he)))),
      ke = l0(Yg(he, Pe), he, Pe),
      de = Ii(n[x], U.mul(U.inv(N.r), ke)),
      Oe = Ii(n[T], Ga(-Math.acos(Ae))),
      ye = U.mul(U.mul(N.r, de), Oe),
      Le = U.mul(U.inv(ye), oe),
      ee = Ii(n[O], Le),
      Ce = U.versVecteur(U.mul(U.inv(ee), Le));
    return { [x]: de, [T]: Oe, [O]: ee, trop: Z - (me + B - 0.01), poignet: ja(Ce) };
  }
  const y = [0.55, 0.22, 0.15],
    m = (w) => n[o(w)].masse,
    S = 2 * (m("bras_g") + m("avantbras_g") + m("main_g")),
    C = t.masseTotale;
  function E(w) {
    const R = y[0] * w,
      I = R + y[1] * w,
      _ = I + y[2] * w,
      P = (k, W) => [W * Math.sin(k), W * Math.cos(k)],
      z = P(R, 0.085),
      x = [z[0] + P(I, 0.16)[0], z[1] + P(I, 0.16)[1]],
      T = [x[0] + P(_, 0.205)[0], x[1] + P(_, 0.205)[1]],
      O = z[0] + P(I, 0.08)[0],
      N = x[0] + P(_, 0.12)[0],
      q = x[0] + P(_, 0.41)[0];
    return { ep: T, poids: (O * m("ventre") + N * m("torse") + q * m("tete")) / C };
  }
  const A = Array.from({ length: 23 }, (w, R) => ({ p: (Qn.penche * R) / 22, ...E((Qn.penche * R) / 22) }));
  function D(w, R, I, _ = Qn.bas) {
    let P = null;
    for (let z = 0; z <= 20; z++) {
      const x = Qn.haut - (z * (Qn.haut - _)) / 20,
        T = (Qn.haut - x) / 0.45,
        O = ((2 * m("cuisse_g") * 0.12 + 2 * m("tibia_g") * 0.06) * T) / C;
      for (const N of A) {
        const q = -(N.poids + O),
          k = (q - ((S / C) * (N.ep[0] + w)) / 2) / (1 + S / C / 2),
          W = k + N.ep[0],
          V = x + N.ep[1],
          oe = Math.sqrt(Pt(w - W, 2) + Pt(R - V, 2)),
          j = Math.max(0, oe - I),
          te = Math.max(0, 0.26 - oe),
          Z = y[0] * N.p + 1.25 * T,
          me = 45 * Pt(Math.max(0, Z - 1.85), 2) + 1.3 * Pt(T / 0.87, 2) + 1 * Pt(N.p / Qn.penche, 2) + 40 * j + 60 * j * j + 6 * te;
        (!P || me < P.c) && (P = { c: me, h: x, p: N.p, trop: j });
      }
    }
    return P;
  }
  function v(w) {
    if (!h) return null;
    if (h.seul && h.h > 0.92 && h.p < 0.12) return ((h = null), null);
    const R = e.lire();
    h.portage && L(R);
    const I = R[s].p,
      _ = R[a].p,
      P = h.mains,
      z = h.cap ?? i(e.pose[0]),
      x = [Math.sin(z), 0, Math.cos(z)],
      T = [Math.cos(z), 0, -Math.sin(z)],
      O = [(I[0] + _[0]) / 2, 0, (I[2] + _[2]) / 2],
      N = Math.min(r(I[0], I[2]), r(_[0], _[2]));
    h.t += w;
    const q = ["g", "d"].filter((se) => P[se]),
      k = q.map((se) => P[se].p);
    let W = 0,
      V = 1.1,
      oe = 0;
    for (const se of k) {
      const he = ur(se, O);
      ((W += ki(he, x) / k.length), (oe += ki(he, T) / k.length));
    }
    k.length && (V = k.reduce((se, he) => se + he[1], 0) / k.length - N);
    const j = q.length === 1 ? ji((q[0] === "d" ? 0.35 : -0.35) + oe * -0.5 * 0, -0.45, 0.45) * ji((W - 0.25) / 0.2, 0.2, 1) : 0,
      te = h.libre
        ? { h: h.h0 ?? Qn.haut, p: h.p0 ?? 0 }
        : D(W, V, h.portee ?? (q.length === 2 ? Qn.deux : Qn.portee), Math.abs(ki(ur(I, _), x)) < 0.16 && ja(ur(I, _)) > 0.36 ? Qn.basPlat : Qn.bas);
    (h.pMax !== void 0 && (te.p = Math.min(te.p, h.pMax)), (h.trop = te.trop ?? 0));
    const Z = h.hauteur !== void 0 ? Math.min(te.h, h.hauteur) : te.h;
    if (h.h === void 0) {
      h.h = R[0].p[1] - N;
      const se = U.tourner(R[l].r, Zg);
      ((h.p = ji(Math.atan2(ki(se, x), se[1]) / 0.92, 0, h.seul ? Qn.plieEnDeux : Qn.penche)), (h.vh = h.vp = h.vt = 0), (h.tourne = 0));
    }
    const me = (se, he, Ee, Ae, le) => {
        const Pe = Ee - se,
          ke = Math.sign(Pe) * Math.min(le, Math.sqrt(2 * 0.6 * Ae * Math.abs(Pe)), Math.abs(Pe) * 8);
        return ((he += ji(ke - he, -Ae * w, Ae * w)), [se + he * w, he]);
      },
      B = e.vitesse * (0.5 + 0.5 * e.tonus) * (h.vite ?? 1);
    (([h.p, h.vp] = me(h.p, h.vp, te.p, Qn.incline * B, Qn.inclineVite * B)), (h.hDe ??= h.h), Z > h.h && (h.hDe = h.h));
    const Y = te.p > 0.15 ? ji(h.p / te.p + Qn.ensemble, 0, 1) : 1,
      H = Z < h.h ? Math.max(Z, h.hDe + (Z - h.hDe) * Y) : Z;
    (([h.h, h.vh] = me(h.h, h.vh, Math.min(H, Math.max(h.h, Z)), Qn.plie * B, Qn.plieVite * B)),
      ([h.tourne, h.vt] = me(h.tourne, h.vt, j, 6 * B, 2 * B)));
    const K = {},
      ne = ji((Qn.haut - h.h) / 0.45, 0, 1),
      Q = ji(-oe * 0.35, -0.2, 0.2) * (q.length ? 1 : 0);
    if (
      ((K[0] = U.mul(lf(z), Ga(y[0] * h.p))),
      (K[u] = U.mul(lf(0.3 * h.tourne), U.mul(Ga(y[1] * h.p), o0(Q * 0.5)))),
      (K[l] = U.mul(lf(0.7 * h.tourne), U.mul(Ga(y[2] * h.p), o0(Q * 0.5)))),
      (K[o("tete")] = Ga(-0.35 * h.p)),
      h.hautLibre)
    )
      for (const se of [u, l, o("tete")]) K[se] = Ii(n[se], U.mul(K[se], e.pose[se]));
    for (const [se, he] of [
      ["g", 1],
      ["d", -1],
    ]) {
      const Ee = Qn.genoux * ne;
      ((K[o("cuisse_" + se)] = U.mul(o0(0.8 * Ee * he), U.mul(lf(0.5 * Ee * he), Ga(-1.2 * ne - 0.1)))),
        (K[o("tibia_" + se)] = Ga(1.9 * ne + 0.12)),
        (K[o("pied_" + se)] = Ga(-0.6 * ne)));
    }
    for (const se of q) {
      const he = P[se],
        Ee = f(se)[2],
        Ae = sr(R[Ee].p, U.tourner(R[Ee].r, [(se === "g" ? -1 : 1) * ka.epais, 0, 0])),
        le = ur(he.p, Ae);
      if (((he.somme ??= [0, 0, 0]), ja(le) < 0.16))
        for (const de of [0, 1, 2]) he.somme[de] = ji(he.somme[de] + le[de] * Qn.corrige * w, -Qn.corrigeMax, Qn.corrigeMax);
      he.ecart = ja(le);
      const Pe = h.trop < 0.05 ? ji(1 - Math.max(0, Math.abs(h.h - Z) - 0.12) * 4 - Math.max(0, Math.abs(h.p - te.p) - 0.25) * 2, 0, 1) : 0.4,
        ke = M(se, { p: sr(he.p, he.somme), n: he.n, z: he.z }, R);
      he.pose ??= {};
      for (const de of f(se))
        K[de] = he.pose[de] = he.pose[de]
          ? U.versAuPlus(he.pose[de], ke[de], 9 * w * Math.max(0.15, Pe) * (he.vif ?? 1) * e.vitesse)
          : e.cible[de].slice();
      he.trop = ke.trop;
    }
    if (((h.pose = K), h.reste)) {
      const se = {};
      for (const he of q) for (const Ee of f(he)) se[Ee] = K[Ee];
      return se;
    }
    return K;
  }
  function L(w) {
    const R = w[l],
      I = i(w[0].r),
      _ = [Math.sin(I), 0, Math.cos(I)],
      P = [Math.cos(I), 0, -Math.sin(I)],
      z = h.portage,
      x = (V) => [ki(V, P), V[1], ki(V, _)],
      T = (V) => sr(sr(pr(P, V[0]), [0, V[1], 0]), pr(_, V[2])),
      O = w[0].p[1] + (z.h ?? 0.1),
      N = (V) => sr(R.p, U.tourner(R.r, ur(n[f(V)[0]].art.point, n[l].centre))),
      q = ji(((h.h ?? 0.95) - 0.72) / 0.2, 0, 1),
      k = q * q * (3 - 2 * q),
      W = (V, oe) => {
        z.de ??= {};
        const j = (z.de[oe] ??= x(V.p)),
          te = V.vise;
        return [0, 1, 2].map((me) => j[me] + (te[me] - j[me]) * k);
      };
    if (z.deux) {
      const V = t.monde.lireObjet(z.objet),
        oe = Gg(z.objet, V, _, P),
        j = { g: ki(ur(oe.g.p, V.p), P), d: ki(ur(oe.d.p, V.p), P) },
        te = pr(sr(N("g"), N("d")), 0.5),
        Z = sr(te, T(W({ p: ur(V.p, te), vise: x(ur(sr([R.p[0], O, R.p[2]], pr(_, z.f)), te)) }, "deux")));
      for (const me of ["g", "d"]) {
        const B = z.n?.[me] ?? oe[me].n,
          Y = z.n?.[me] ? sr(pr(B, z.rayon), [0, 0, 0]) : pr(P, j[me]);
        h.mains[me] = Object.assign(h.mains[me] ?? {}, { p: sr(Z, pr(Y, 0.93)), n: pr(B, -1), z: ia(sr([0, 0.55, 0], pr(_, 0.8))) });
      }
    } else
      for (const V of ["g", "d"])
        if (z[V]) {
          const oe = z[V],
            j = N(V),
            te = f(V)[2],
            Z = sr(w[te].p, U.tourner(w[te].r, [(V === "g" ? -1 : 1) * ka.epais, 0, 0])),
            me = (z["n" + V] ??= [U.tourner(w[te].r, [V === "g" ? -1 : 1, 0, 0]), U.tourner(w[te].r, [0, 0, 1])].map(x)),
            B = (Y, H) => ia(T([0, 1, 2].map((K) => Y[K] + (H[K] - Y[K]) * k)));
          h.mains[V] = Object.assign(h.mains[V] ?? {}, {
            p: sr(j, T(W({ p: ur(Z, j), vise: x(ur(sr([R.p[0], O, R.p[2]], sr(pr(_, oe.f), pr(P, oe.l))), j)) }, V))),
            n: B(me[0], oe.n),
            z: B(me[1], oe.z),
          });
        }
  }
  return {
    viser(w, R = {}) {
      const I = h;
      (h?.seul && (h = { t: h.t, mains: {}, h: h.h, p: h.p, vh: h.vh, vp: h.vp, vt: h.vt, tourne: h.tourne }), (h ??= { t: 0, mains: {} }));
      for (const _ of ["g", "d"]) w[_] ? (h.mains[_] = Object.assign(h.mains[_] ?? {}, w[_])) : w[_] === null && delete h.mains[_];
      return (Object.assign(h, R), !I);
    },
    accroupir(w, R = 0.5) {
      ((h ??= { t: 0, mains: {} }), (h.seul = !1), Object.assign(h, { libre: !0, h0: w, p0: R }));
    },
    redresser() {
      h && Object.assign(h, { libre: !0, h0: Qn.haut, p0: 0, hauteur: void 0 });
    },
    seRedresser() {
      h = { t: 0, mains: {}, libre: !0, seul: !0, h0: Qn.haut, p0: 0 };
    },
    finir(w = !1) {
      h =
        w || !h || !(h.h < 0.88 || h.p > 0.3) || e.debout === !1 || e.incapable
          ? null
          : { t: 0, mains: {}, libre: !0, seul: !0, h0: Qn.haut, p0: 0, h: h.h, p: h.p, vh: h.vh, vp: h.vp, vt: h.vt, tourne: h.tourne };
    },
    get courbe() {
      return !!h?.seul && (h.h === void 0 || h.h < 0.82 || h.p > 0.5);
    },
    avant: v,
    bras: M,
    orienter: b,
    chercher: D,
    get etat() {
      return h;
    },
    get h() {
      return h ? h.h : null;
    },
    ecart: (w) => h?.mains[w]?.ecart ?? 9,
    epaule: (w, R = e.lire()) => sr(R[l].p, U.tourner(R[l].r, ur(n[f(w)[0]].art.point, n[l].centre))),
  };
}
var Gi = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  ai = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  qi = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  wl = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  cf = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  Al = (e) => Math.sqrt(wl(e, e)),
  sa = (e) => {
    const t = Al(e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  uf = (e, t, n) => Math.max(t, Math.min(n, e)),
  Tl = [1, 0, 0],
  Jg = [0, 1, 0],
  Qg = [0, 0, 1],
  uu = (e) => U.axeAngle(Tl, e),
  pf = 9.81,
  a5 = ["g", "d"],
  Zr = {
    touche: 0.018,
    quitte: 0.032,
    glisse: 0.8,
    tient: 70,
    tientFrein: 15,
    cote: 2.5,
    monte: 4,
    descend: 2,
    tourne: 90,
    tourneFrein: 17,
    inertie: 7,
    couple: 140,
    tronc: 0.02,
    membre: 4e-4,
  };
function o5(e, t) {
  const { S: n, iPg: r, iPd: i, PIED: s, masseTotale: a } = t,
    o = (I, _) => {
      const P = t.sol(I, _),
        z = y?.siege;
      return z && z.h > P && z.dedans(I, _) ? z.h : P;
    },
    l = t.anat.indice,
    u = l("torse"),
    f = l("ventre"),
    p = { g: ["cuisse_g", "tibia_g", "pied_g"].map(l), d: ["cuisse_d", "tibia_d", "pied_d"].map(l) },
    d = { g: l("main_g"), d: l("main_d") },
    c = n.map((I, _) =>
      n
        .map((P, z) => z)
        .filter((P) => {
          for (let z = P; z >= 0; z = n[z].iParent ?? -1) if (z === _) return !0;
          return !1;
        }),
    ),
    h = n.map((I) => /main|tibia|pied/.test(I.nom)),
    g = { cuisse: n[p.g[0]].art.point[1] - n[p.g[1]].art.point[1], tibia: n[p.g[1]].art.point[1] - n[p.g[2]].art.point[1] };
  function b(I, _, P = Zr.touche) {
    const z = n[_].forme,
      { p: x, r: T } = I[_],
      O = [],
      N = (q, k) => {
        q[1] - k - o(q[0], q[2]) < P && O.push({ i: _, p: [q[0], q[1] - k, q[2]] });
      };
    if (z.type === "sphere") N(x, z.r);
    else if (z.type === "capsule") for (const q of [1, -1]) N(Gi(x, U.tourner(T, [0, q * z.h, 0])), z.r);
    else
      for (const q of [1, -1])
        for (const k of [1, -1]) for (const W of [1, -1]) N(Gi(x, U.tourner(T, [q * z.t[0] * 0.9, k * z.t[1], W * z.t[2] * 0.9])), 0);
    return O.sort((q, k) => q.p[1] - k.p[1]).slice(0, 4);
  }
  let M = new Set(),
    y = null,
    m = new Float64Array(0),
    S = "";
  const C = {},
    E = (I) =>
      (C[I] ??= (() => {
        const _ = [];
        for (let P = I; n[P].art; P = n[P].iParent) _.push(P);
        return _;
      })());
  function A() {
    if (!y) return;
    const I = e.lire(),
      _ = t.corps.map((Y) => {
        const H = Y.GetAngularVelocity();
        return [H.GetX(), H.GetY(), H.GetZ()];
      }),
      P = n.map((Y, H) => (Y.art ? Gi(I[H].p, U.tourner(I[H].r, ai(Y.art.point, Y.centre))) : null)),
      z = { l: I, w: _ },
      x = t.centre(),
      T = [];
    for (let Y = 0; Y < n.length; Y++)
      if (n[Y].nom !== "tete" && !y.leves?.has(Y) && !y.sans?.has(Y)) {
        const H = b(I, Y, M.has(Y) ? Zr.quitte : Zr.touche);
        H.length > 1 && y.passif?.has(Y)
          ? T.push({
              i: Y,
              p: qi(
                H.reduce((K, ne) => Gi(K, ne.p), [0, 0, 0]),
                1 / H.length,
              ),
            })
          : T.push(...H);
      }
    M = new Set(T.map((Y) => Y.i));
    const O = I[0].p,
      N = t.lireV(0),
      q = ai(y.p ?? O, O),
      k = ai(y.v ?? [0, 0, 0], N);
    let W = [0, 1, 2].map((Y) => Zr.tient * q[Y] + Zr.tientFrein * k[Y]);
    const V = Math.hypot(W[0], W[2]);
    (V > Zr.cote && ((W[0] *= Zr.cote / V), (W[2] *= Zr.cote / V)), (W[1] = uf(W[1], -Zr.descend, Zr.monte)));
    const oe = U.versVecteur(U.mul(y.R ?? I[0].r, U.inv(I[0].r))),
      j = [0, 1, 2].map((Y) => Zr.inertie * (Zr.tourne * oe[Y] - Zr.tourneFrein * _[0][Y])),
      te = Al(j);
    if (te > Zr.couple) for (let Y = 0; Y < 3; Y++) j[Y] *= Zr.couple / te;
    const Z = y.force ? [y.force[0], y.force[1] + a * pf, y.force[2], ...y.couple(I[0].r, _[0])] : [a * W[0], a * (W[1] + pf), a * W[2], ...j],
      me = y.poids ?? [1, 2.5, 1, 4, 3, 4];
    ((y.points = T.length), (y.F = {}));
    const B = T.length * 4;
    if (B) {
      const Y = t.adherence(O[0], O[2]) * Zr.glisse * 0.7071,
        H = [
          [Y, 0],
          [-Y, 0],
          [0, Y],
          [0, -Y],
        ],
        K = [],
        ne = new Float64Array(B * B),
        Q = new Float64Array(B);
      for (const Ae of T) {
        const le = ai(Ae.p, x);
        for (const [Pe, ke] of H) K.push([Pe, 1, ke, le[1] * ke - le[2], le[2] * Pe - le[0] * ke, le[0] - le[1] * Pe]);
      }
      for (let Ae = 0; Ae < B; Ae++) {
        let le = 0;
        for (let Pe = 0; Pe < 6; Pe++) le += K[Ae][Pe] * me[Pe] * Z[Pe];
        Q[Ae] = le;
        for (let Pe = Ae; Pe < B; Pe++) {
          let ke = Ae === Pe ? (h[T[Ae >> 2].i] !== !!y.couche ? Zr.membre : Zr.tronc) * (y.evite?.has(T[Ae >> 2].i) ? 60 : 1) : 0;
          for (let de = 0; de < 6; de++) ke += K[Ae][de] * me[de] * K[Pe][de];
          ne[Ae * B + Pe] = ne[Pe * B + Ae] = ke;
        }
      }
      const se = T.map((Ae) => Ae.i).join();
      (se !== S || m.length !== B) && ((m = new Float64Array(B).fill(Z[1] / B)), (S = se));
      const he = (Ae) => {
        for (let le = 0; le < Ae; le++) {
          let Pe = 0;
          for (let ke = 0; ke < B; ke++) {
            let de = Q[ke];
            for (let ye = 0; ye < B; ye++) de -= ne[ke * B + ye] * m[ye];
            const Oe = Math.max(0, m[ke] + de / ne[ke * B + ke]);
            ((Pe = Math.max(Pe, Math.abs(Oe - m[ke]))), (m[ke] = Oe));
          }
          if (Pe < 0.2) break;
        }
      };
      he(50);
      const Ee = new Set(T.flatMap((Ae) => E(Ae.i)));
      for (let Ae = 0; Ae < 2; Ae++) {
        let le = !1;
        for (const Pe of Ee) {
          const ke = I[Pe].r,
            de = n[Pe].art.type === "charniere" ? [Tl] : [Tl, Jg, Qg];
          for (const Oe of de) {
            const ye = U.tourner(ke, Oe),
              Le = new Float64Array(B);
            let ee = 0;
            T.forEach(($e, ae) => {
              if (!E($e.i).includes(Pe)) return;
              const $ = cf(ye, ai($e.p, P[Pe]));
              for (let be = 0; be < 4; be++) {
                const Ie = -($[0] * H[be][0] + $[1] + $[2] * H[be][1]);
                ((Le[ae * 4 + be] = Ie), (ee += Ie * m[ae * 4 + be]));
              }
            });
            const Ce = t.borner(z, Pe, qi(ye, ee)),
              De = Math.abs(wl(Ce.n, ye));
            if (Math.abs(ee) <= De * 1.03 + 1) continue;
            le = !0;
            const qe = Math.sign(ee) * De;
            for (let $e = 0; $e < B; $e++)
              if (Le[$e]) {
                Q[$e] += 12 * Le[$e] * qe;
                for (let ae = 0; ae < B; ae++) ne[$e * B + ae] += 12 * Le[$e] * Le[ae];
              }
          }
        }
        if (!le) break;
        he(40);
      }
      if (t.detailSoutien || y.force) {
        const Ae = [0, 0, 0, 0, 0, 0];
        for (let le = 0; le < B; le++) for (let Pe = 0; Pe < 6; Pe++) Ae[Pe] += K[le][Pe] * m[le];
        ((y.manque = Z.map((le, Pe) => le - Ae[Pe])),
          t.detailSoutien && ((t.detailSoutien.voulu = Z.map(Math.round).join()), (t.detailSoutien.eu = Ae.map(Math.round).join())));
      } else y.manque = null;
      T.forEach((Ae, le) => {
        const Pe = [0, 0, 0];
        for (let de = 0; de < 4; de++) {
          const Oe = m[le * 4 + de];
          ((Pe[0] += Oe * H[de][0]), (Pe[1] += Oe), (Pe[2] += Oe * H[de][1]));
        }
        Ae.F = Pe;
        const ke = n[Ae.i].nom;
        y.F[ke] = (y.F[ke] ?? 0) + Pe[1];
      });
    }
    for (let Y = 1; Y < n.length; Y++) {
      const H = P[Y],
        K = [0, 0, 0];
      for (const se of c[Y]) {
        const he = ai(I[se].p, H);
        ((K[0] -= he[2] * n[se].masse * pf), (K[2] += he[0] * n[se].masse * pf));
      }
      for (const se of T)
        if (se.F && c[Y].includes(se.i)) {
          const he = cf(ai(se.p, H), se.F);
          for (let Ee = 0; Ee < 3; Ee++) K[Ee] -= he[Ee];
        }
      const { n: ne, part: Q } = t.borner(z, Y, K);
      (t.detailSoutien && (t.detailSoutien[n[Y].nom] = [Q, Math.round(Al(K)), Math.round(Al(ne))]),
        t.prendre(Y, Q),
        t.effort(Y, ne),
        t.effort(n[Y].iParent, qi(ne, -1)));
    }
  }
  function D(I, _, P) {
    const z = [];
    z[0] = { p: I, r: _ };
    for (const x of [f, u]) {
      const T = z[n[x].iParent],
        O = U.mul(T.r, P[x] ?? [0, 0, 0, 1]),
        N = Gi(T.p, U.tourner(T.r, ai(n[x].art.point, n[n[x].iParent].centre)));
      z[x] = { p: ai(N, U.tourner(O, ai(n[x].art.point, n[x].centre))), r: O };
    }
    return z;
  }
  const v = (I, _) => Gi(I[0].p, U.tourner(I[0].r, ai(n[p[_][0]].art.point, n[0].centre)));
  function L(I, _, P, z, x = null) {
    const [T, O, N] = p[_],
      q = v(I, _),
      k = ai(P, q),
      W = uf(Al(k), 0.16, g.cuisse + g.tibia - 0.006),
      V = sa(k),
      oe = uf((Pt(g.cuisse, 2) + W * W - Pt(g.tibia, 2)) / (2 * g.cuisse * W), -1, 1),
      j = Math.sqrt(1 - oe * oe);
    let te = ai(z, qi(V, wl(z, V)));
    return ((te = sa(te)), w(I, _, Gi(q, Gi(qi(V, g.cuisse * oe), qi(te, g.cuisse * j))), Gi(q, qi(V, W)), x));
  }
  function w(I, _, P, z, x = null) {
    const [T, O, N] = p[_],
      q = v(I, _),
      k = sa(ai(q, P)),
      W = sa(ai(P, z));
    let V = cf(k, W);
    ((V = Al(V) > 0.05 ? sa(V) : sa(U.tourner(I[0].r, Tl))), wl(V, U.tourner(I[0].r, Tl)) < 0 && (V = qi(V, -1)), (V = sa(ai(V, qi(k, wl(V, k))))));
    const oe = l0(V, k, cf(V, k)),
      j = Ii(n[T], U.mul(U.inv(I[0].r), oe)),
      te = uf(wl(k, W), -1, 1),
      Z = Ii(n[O], uu(Math.acos(te))),
      me = U.mul(U.mul(I[0].r, j), Z),
      B = x ? Ii(n[N], U.mul(U.inv(me), x)) : uu(y?.orteils ?? 0.9);
    return { [T]: j, [O]: Z, [N]: B };
  }
  function R() {
    const I = { ...(y.pose ?? {}) };
    ((I[f] ??= uu((y.dos ?? 0) * 0.5)), (I[u] ??= uu((y.dos ?? 0) * 0.5)), (I[l("tete")] ??= uu(y.tete ?? 0)));
    const _ = D(y.p, y.R, I),
      P = U.tourner(y.R, Qg),
      z = e.lire(),
      x = [z[0]];
    ((x[f] = z[f]), (x[u] = z[u]));
    for (const T of a5) {
      const O = y.mains?.[T];
      if (O) {
        const V = e.gestes.bras(T, O, y.leves?.has(d[T]) && !y.couche ? x : _);
        for (const oe of ["bras_", "avantbras_", "main_"].map((j) => l(j + T))) I[oe] = V[oe];
      }
      const N = y.pieds?.[T],
        q = y.genoux?.[T],
        k = T === "g" ? 1 : -1,
        W = y.leves?.has(p[T][2]) ? x : _;
      if (N) Object.assign(I, L(W, T, N.cheville, Gi(N.vers ?? Gi(qi(P, 0.7), Jg), qi(U.tourner(y.R, Tl), 0.25 * k)), N.R));
      else if (q) {
        const V = v(W, T),
          oe = sa(ai(q.p, V)),
          j = Gi(V, qi(oe, g.cuisse));
        Object.assign(I, w(W, T, j, Gi(j, qi(sa(q.vers), g.tibia))));
      }
    }
    ((e.reflexe = I), (e.reflexeVif = y.vif ?? 1));
  }
  return {
    agir: A,
    posture: R,
    touches: b,
    tronc: D,
    hanche: v,
    jambe: L,
    jambeOs: w,
    viser(I) {
      y = Object.assign(y ?? { v: [0, 0, 0] }, I);
    },
    finir() {
      ((y = null), (m = new Float64Array(0)), (S = ""));
    },
    get etat() {
      return y;
    },
    LONG: g,
    JAMBE: p,
    BRAS: d,
  };
}
var Pl = (e, t, n) => Math.max(t, Math.min(n, e)),
  ff = (e) => ((e = Pl(e, 0, 1)), e * e * (3 - 2 * e)),
  pu = (e, t, n) => e.map((r, i) => r + (t[i] - r) * n),
  aa = (e) => U.axeAngle([1, 0, 0], e),
  fu = (e) => U.axeAngle([0, 1, 0], e),
  c0 = (e) => U.axeAngle([0, 0, 1], e),
  En = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  Rl = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Un = (e, t) => e.map((n) => n * t),
  _n = {
    mains: { duree: 0.55, avant: 0.3, large: 0.29 },
    pousse: { duree: 1, penche: 1.35, haut: 0.475, droit: 0.45 },
    pied: { duree: 0.5, haut: 0.54, penche: 0.95, avant: 0.05, large: 0.2, leve: 0.1, dos: 0.55 },
    bascule: { duree: 0.55, haut: 0.52, penche: 0.95, recule: 0.17 },
    agenoux: { duree: 0.6, dresse: 0.8, recule: [0.3, 0.17], penche: 0.12 },
    talons: { duree: 0.55, recule: 0.2, haut: 0.42, penche: 0.75, leve: [0.8, 0.25] },
    rampe: { main: 0.75, genou: 0.3, recule: 0 },
    genou: { duree: 0.4, avant: 0.4, large: 0.16, leve: 0.12, haut: 0.5, penche: 0.12 },
    lever: { duree: 0.6, haut: 0.7, part: 0.35, penche: 0.2 },
    file: { duree: 0.32, leve: 0.07, marge: 0.05, pret: 0.05, attend: 0.45 },
    large: 0.12,
    renonce: 11,
    attend: 1.4,
  };
function l5(e, t) {
  const { S: n, sol: r, iPg: i, iPd: s, PIED: a } = t,
    o = t.anat.indice,
    l = e.soutien,
    u = e.gestes,
    f = ["g", "d"],
    p = (B) => (B === "g" ? 1 : -1),
    d = n[i].art.point[1] - n[i].centre[1] + a;
  let c = null;
  const h = () => e.lire(),
    g = (B) => U.tourner(B, [0, 1, 0]),
    b = (B, Y, H = 0) => [B, r(B, Y) + H, Y],
    M = (B, Y) => {
      const H = B[l.JAMBE[Y][1]];
      return En(H.p, U.tourner(H.r, Rl(n[l.JAMBE[Y][1]].art.point, n[l.JAMBE[Y][1]].centre)));
    },
    y = (B, Y) => {
      const H = B[l.JAMBE[Y][2]];
      return En(H.p, U.tourner(H.r, Rl(n[l.JAMBE[Y][2]].art.point, n[l.JAMBE[Y][2]].centre)));
    },
    m = (B, Y) => B[l.BRAS[Y]].p,
    S = () => [Math.sin(c.cap), 0, Math.cos(c.cap)],
    C = () => [Math.cos(c.cap), 0, -Math.sin(c.cap)],
    E = (B) => U.mul(fu(c.cap), aa(B)),
    A = (B, Y, H = !1) => ({
      p: B,
      n: [0, -1, 0],
      z: En(Un(S(), 0.8), Un(C(), -0.6 * p(Y))),
      coude: H ? En(En(Un(C(), 0.7 * p(Y)), [0, 1, 0]), Un(S(), -0.6)) : En(Un(C(), 0.8 * p(Y)), Un(S(), -0.8)),
    }),
    D = (B) => l.etat?.F?.["main_" + B] ?? 0,
    v = {
      mains: {
        debut(B) {
          ((c.p0 = B[0].p.slice()), (c.R0 = B[0].r), (c.m0 = { g: m(B, "g").slice(), d: m(B, "d").slice() }));
        },
        jouer(B, Y) {
          const H = Y[0].p,
            K = Rl(Y[o("torse")].p, H);
          Math.hypot(K[0], K[2]) > 0.15 && (c.cap = Math.atan2(K[0], K[2]));
          for (const ne of f) {
            const Q = b(
                H[0] + S()[0] * _n.mains.avant + C()[0] * _n.mains.large * p(ne),
                H[2] + S()[2] * _n.mains.avant + C()[2] * _n.mains.large * p(ne),
              ),
              se = pu(c.m0[ne], Q, B);
            se[1] += 0.09 * Math.sin(Math.PI * B);
            const he = 0.24 * Math.sin(Math.PI * B) * p(ne);
            c.mains[ne] = { ...A(En(se, Un(C(), he)), ne), coude: En(En(Un(C(), p(ne)), [0, 1.1 * B, 0]), Un(S(), -0.7 * B)) };
          }
          l.viser({
            sans: null,
            couche: !0,
            p: [H[0], c.p0[1], H[2]],
            R: E(Math.PI / 2),
            mains: c.mains,
            pieds: null,
            genoux: null,
            pose: q(),
            dos: 0,
            tete: -0.35,
            leves: new Set(f.flatMap((ne) => [o("main_" + ne), o("avantbras_" + ne)])),
          });
        },
        fini: (B) =>
          c.t > 1.5 ||
          f.every((Y) => {
            const H = m(B, Y),
              K = Rl(H, c.mains[Y].p);
            return H[1] - r(H[0], H[2]) < 0.09 && Math.hypot(K[0], K[2]) < 0.12;
          }),
        suite: "pousser",
      },
      pousser: {
        debut(B) {
          ((c.p0 = B[0].p.slice()), (c.R0 = B[0].r), x(B));
          const Y = Rl(c.p0, T());
          c.phi0 = Math.atan2(Math.max(0.02, Y[1]), Math.max(0.05, Y[0] * S()[0] + Y[2] * S()[2]));
        },
        jouer(B, Y) {
          x(Y);
          const H = c.phi0 + (Math.PI / 2 - 0.02 - c.phi0) * B,
            K = _n.pousse.haut - 0.055,
            ne = En(T(), En(Un(S(), K * Math.cos(H)), [0, K * Math.sin(H), 0])),
            Q = Math.min(H, _n.pousse.droit),
            se = Math.PI / 2 - Q + (_n.pousse.penche - Math.PI / 2 + Q) * ff((H - _n.pousse.droit) / 0.7);
          l.viser({
            couche: !1,
            p: ne,
            R: U.versAuPlus(c.R0, E(se), 5 * c.t),
            mains: c.mains,
            pieds: null,
            genoux: { g: O("g"), d: O("d") },
            orteils: 0.9,
            pose: null,
            dos: 0.05,
            tete: -0.4,
            leves: null,
          });
        },
        fini: (B) => {
          const Y = T(),
            H = B[0].p;
          return H[1] - r(H[0], H[2]) > 0.4 && Math.abs((H[0] - Y[0]) * S()[0] + (H[2] - Y[2]) * S()[2]) < 0.16;
        },
        suite: () => (c.but === "ramper" && w() ? "file" : "agenoux"),
      },
      agenoux: {
        debut(B) {
          (x(B), (c.p0 = B[0].p.slice()), (c.R0 = B[0].r), (c.v = 0));
        },
        jouer(B, Y) {
          x(Y);
          const H = _n.agenoux,
            K = T(),
            ne = ff(c.v),
            Q = H.recule[0] + (H.recule[1] - H.recule[0]) * ne,
            se = En(K, Un(S(), -Q));
          ((se[1] = r(K[0], K[2]) + 0.055 + Math.sqrt(0.18 - Q * Q)),
            B > 0.4 && (c.v = Pl(c.v + (R(Y) < 0.02 ? 1 : -1.5) / (60 * H.dresse), 0, 1)),
            l.viser({
              p: pu(c.p0, se, B),
              R: U.versAuPlus(c.R0, E(_n.pousse.penche + (H.penche - _n.pousse.penche) * ne), 6 * c.t),
              mains: ne < 0.25 ? c.mains : null,
              pieds: null,
              genoux: { g: O("g"), d: O("d") },
              orteils: 0.9,
              pose: ne < 0.25 ? null : P(),
              dos: 0.3 * (1 - ne),
              tete: -0.2,
              leves: null,
            }));
        },
        fini: (B) => g(B[0].r)[1] > 0.78,
        suite: "dresse",
      },
      talons: {
        debut(B) {
          ((c.p0 = B[0].p.slice()), (c.R0 = B[0].r), (c.o = {}));
          for (const Y of f) {
            const H = B[Y === "g" ? i : s],
              K = En(H.p, U.tourner(H.r, [0, -a, n[i].forme.t[2] - 0.02]));
            c.o[Y] = b(K[0], K[2]);
          }
          c.k0 = T();
        },
        jouer(B, Y) {
          const H = _n.talons,
            K = Un(En(c.o.g, c.o.d), 0.5),
            ne = En(K, Un(S(), -H.recule));
          ((ne[1] = r(K[0], K[2]) + H.haut), (c.pieds = null), x(Y), (c.a ??= {}), (c.pieds = {}));
          const Q = H.leve[0] + (H.leve[1] - H.leve[0]) * B;
          for (const se of f) {
            const he = U.mul(fu(c.cap + 0.2 * p(se)), aa(Q));
            ((c.a[se] = En(c.o[se], U.tourner(he, [0, d, -(n[i].forme.t[2] - 0.02) - (n[i].centre[2] - n[l.JAMBE.g[2]].art.point[2])]))),
              (c.pieds[se] = { cheville: c.a[se], R: he, vers: En(En(Un(S(), 1), [0, 0.3, 0]), Un(C(), 0.35 * p(se))) }));
          }
          l.viser({
            p: pu(c.p0, ne, B),
            R: U.versAuPlus(c.R0, E(H.penche), 4 * c.t),
            mains: B < 0.7 ? c.mains : null,
            pieds: c.pieds,
            genoux: null,
            pose: B < 0.7 ? null : _(),
            dos: 0.5,
            tete: -0.4,
            leves: null,
            sans: new Set(f.flatMap((se) => [l.JAMBE[se][0], l.JAMBE[se][1]])),
          });
        },
        fini: (B) => {
          const Y = t.centre(),
            H = t.vitesseCentre();
          return (
            Math.max(M(B, "g")[1], M(B, "d")[1]) - r(B[0].p[0], B[0].p[2]) > 0.2 && t.appuis.deborde(Y[0] + H[0] / 3.8, Y[2] + H[2] / 3.8) < 0.02
          );
        },
        suite: "debout",
      },
      file: {
        debut(B) {
          k(B);
        },
        jouer(B, Y) {
          te(Y);
        },
        fini: (B) => (Z(B) ? (c.file.shift(), c.file.length ? (k(B), !1) : !0) : !1),
        suite: () => (c.but !== "ramper" ? c.apres : w() ? "file" : "agenoux"),
      },
      basculer: {
        debut(B) {
          ((c.p0 = B[0].p.slice()), (c.R0 = B[0].r));
        },
        jouer(B, Y) {
          x(Y);
          const H = Un(En(c.a.g, c.a.d), 0.5),
            K = En(En(H, Un(S(), -_n.bascule.recule)), [0, _n.bascule.haut - d, 0]);
          l.viser({
            p: pu(c.p0, K, B),
            R: U.versAuPlus(c.R0, E(_n.bascule.penche), 3 * c.t),
            mains: c.mains,
            pieds: c.pieds,
            genoux: null,
            pose: null,
            dos: 0.55,
            tete: -0.4,
            leves: null,
          });
        },
        fini: () => {
          const B = t.centre(),
            Y = t.vitesseCentre(),
            H = 3.6;
          return t.appuis.deborde(B[0] + Y[0] / H, B[2] + Y[2] / H) < 0.005;
        },
        suite: "debout",
      },
    },
    L = (B, Y) => ((c.file = B), (c.apres = Y), "file");
  function w() {
    const B = t.lireP(0),
      Y = [c.dest[0] - B[0], c.dest[1] - B[2]],
      H = Math.hypot(...Y);
    if (((c.pieds = null), H < 0.25 || c.pas > 60)) return !1;
    const K = Math.atan2(Math.sin(Math.atan2(Y[0], Y[1]) - c.cap), Math.cos(Math.atan2(Y[0], Y[1]) - c.cap));
    c.cap += Pl(K, -0.18, 0.18);
    const ne = c.pas++ % 2 ? "g" : "d",
      Q = ne === "g" ? "d" : "g",
      se = _n.rampe;
    return (
      (c.file = [
        { quoi: "main_" + ne, a: [se.main, 0.22], avance: se.recule },
        { quoi: "genou_" + Q, a: [se.genou, 0.15], avance: 0.02 },
      ]),
      (c.apres = "file"),
      (c.total = 0),
      !0
    );
  }
  const R = (B) => {
      const Y = t.centre(),
        H = t.vitesseCentre(),
        K = Y[0] + H[0] * 0.25,
        ne = Y[2] + H[2] * 0.25,
        Q = oe(I(), K, ne, 0);
      return Math.hypot(Q[0] - K, Q[1] - ne);
    },
    I = () => {
      const B = [];
      for (const Y of f)
        c.pieds?.[Y]?.cheville
          ? B.push(En(c.a[Y], Un(S(), 0.12)), En(c.a[Y], Un(S(), -0.04)))
          : B.push(En(c.k[Y], Un(C(), 0.04 * p(Y))), En(c.k[Y], Un(S(), -0.42)));
      return B.map((Y) => [Y[0], Y[2]]);
    },
    _ = () => {
      const B = {};
      for (const Y of f)
        ((B[o("bras_" + Y)] = U.mul(aa(-1.3), c0(0.1 * p(Y)))), (B[o("avantbras_" + Y)] = aa(-0.4)), (B[o("main_" + Y)] = [0, 0, 0, 1]));
      return B;
    },
    P = () => {
      const B = {};
      for (const Y of f)
        ((B[o("bras_" + Y)] = U.mul(aa(-0.35), c0(0.25 * p(Y)))), (B[o("avantbras_" + Y)] = aa(-0.9)), (B[o("main_" + Y)] = [0, 0, 0, 1]));
      return B;
    },
    z = () => {
      const B = {};
      for (const Y of f) for (const H of ["bras_", "avantbras_", "main_"]) B[o(H + Y)] = e.pose[o(H + Y)].slice();
      return B;
    };
  function x(B, Y = null) {
    c.k ??= {};
    for (const H of f) {
      if (!c.pieds?.[H] && Y !== "genou_" + H && Y !== "pied_" + H) {
        const ne = M(B, H);
        ((ne[1] = r(ne[0], ne[2]) + n[l.JAMBE[H][1]].forme.r), (c.k[H] = ne));
      }
      if (c.pieds?.[H]?.cheville && Y !== "pied_" + H) {
        const ne = y(B, H);
        ((c.a[H] = b(ne[0], ne[2], d)), (c.pieds[H].cheville = c.a[H]));
      }
      const K = m(B, H);
      Y !== "main_" + H && (K[1] - r(K[0], K[2]) < 0.08 || !c.mains[H]) && (c.mains[H] = A(b(K[0], K[2]), H));
    }
  }
  const T = () => Un(En(c.k.g, c.k.d), 0.5),
    O = (B) => ({ p: c.k[B], vers: En(Un(S(), -1), [0, -0.05, 0]) }),
    N = () => [
      { quoi: "main_g", a: [0.46, 0.24], avance: -0.15 },
      { quoi: "main_d", a: [0.46, 0.24], avance: -0.1 },
      { quoi: "pied_g", a: [_n.pied.avant, _n.pied.large], duree: _n.pied.duree, leve: _n.pied.leve },
      { quoi: "pied_d", a: [_n.pied.avant, _n.pied.large], duree: _n.pied.duree, leve: _n.pied.leve },
    ];
  function q() {
    const B = {};
    for (const Y of f) ((B[l.JAMBE[Y][0]] = U.mul(c0(0.2 * p(Y)), aa(0.02))), (B[l.JAMBE[Y][1]] = aa(0.6)), (B[l.JAMBE[Y][2]] = aa(0.4)));
    return B;
  }
  function k(B) {
    ((c.t = 0), (c.R0 = B[0].r), (c.part = void 0), (c.y0 = void 0), x(B));
  }
  function W(B) {
    const Y = c.file[0],
      H = Y.quoi.at(-1),
      K = p(H);
    c.de = Y.quoi.startsWith("main") ? m(B, H).slice() : Y.quoi.startsWith("genou") ? M(B, H) : y(B, H);
    const ne = V(Y),
      Q = Y.quoi.startsWith("main") ? 0 : Y.quoi.startsWith("genou") ? n[l.JAMBE[H][1]].forme.r : d;
    ((c.vers = b(ne[0] + S()[0] * Y.a[0] + C()[0] * Y.a[1] * K, ne[2] + S()[2] * Y.a[0] + C()[2] * Y.a[1] * K, Q)),
      Y.quoi.startsWith("pied") && ((c.pieds ??= {}), (c.a ??= {})));
  }
  function V(B) {
    const Y = (se) => (c.pieds?.[se] && B.quoi !== "pied_" + se ? En(c.a[se], Un(S(), -_n.pied.avant)) : c.k[se]),
      H = Y("g"),
      K = Y("d"),
      ne = B.quoi.startsWith("main") ? null : B.quoi.at(-1);
    return ne ? En(ne === "g" ? K : H, Un(C(), _n.large * p(ne))) : Un(En(H, K), 0.5);
  }
  function oe(B, Y, H, K) {
    if (B.length < 3) {
      if (B.length < 2) return B[0] ?? [Y, H];
      const [le, Pe] = B,
        ke = [Pe[0] - le[0], Pe[1] - le[1]],
        de = Pl(((Y - le[0]) * ke[0] + (H - le[1]) * ke[1]) / (Pt(ke[0], 2) + Pt(ke[1], 2) || 1), 0.35, 0.65);
      return [le[0] + ke[0] * de, le[1] + ke[1] * de];
    }
    const ne = [...B].sort((le, Pe) => le[0] - Pe[0] || le[1] - Pe[1]),
      Q = (le, Pe, ke) => (Pe[0] - le[0]) * (ke[1] - le[1]) - (Pe[1] - le[1]) * (ke[0] - le[0]),
      se = (le) => {
        const Pe = [];
        for (const ke of le) {
          for (; Pe.length > 1 && Q(Pe.at(-2), Pe.at(-1), ke) <= 0;) Pe.pop();
          Pe.push(ke);
        }
        return (Pe.pop(), Pe);
      },
      he = [...se(ne), ...se([...ne].reverse())],
      Ee = [he.reduce((le, Pe) => le + Pe[0], 0) / he.length, he.reduce((le, Pe) => le + Pe[1], 0) / he.length];
    let Ae = [Y, H];
    for (let le = 0; le < 6; le++)
      he.forEach((Pe, ke) => {
        const de = he[(ke + 1) % he.length],
          Oe = [de[0] - Pe[0], de[1] - Pe[1]],
          ye = Math.hypot(...Oe) || 1,
          Le = (Oe[0] * (Ae[1] - Pe[1]) - Oe[1] * (Ae[0] - Pe[0])) / ye,
          ee = Math.min(K, (0.6 * (Oe[0] * (Ee[1] - Pe[1]) - Oe[1] * (Ee[0] - Pe[0]))) / ye);
        Le < ee && (Ae = [Ae[0] - (Oe[1] / ye) * (ee - Le), Ae[1] + (Oe[0] / ye) * (ee - Le)]);
      });
    return Ae;
  }
  function j(B) {
    const Y = [];
    for (const H of f) {
      const K = t.lireP(o("main_" + H));
      (B !== "main_" + H && K[1] - r(K[0], K[2]) < 0.08 && Y.push(c.mains[H].p),
        !(B === "genou_" + H || B === "pied_" + H) &&
          (c.pieds?.[H] ? Y.push(En(c.a[H], Un(S(), 0.12)), En(c.a[H], Un(S(), -0.04))) : Y.push(c.k[H], En(c.k[H], Un(S(), -0.42)))));
    }
    return Y.map((H) => [H[0], H[2]]);
  }
  function te(B) {
    const Y = c.file[0],
      H = Y.quoi.at(-1),
      K = p(H),
      ne = me(Y.duree ?? _n.file.duree),
      Q = Y.quoi.startsWith("pied") || c.pieds?.g || c.pieds?.d;
    x(B, c.part === void 0 ? null : Y.quoi);
    const se = t.centre(),
      he = t.vitesseCentre(),
      Ee = oe(j(Y.quoi), se[0] + S()[0] * (Y.avance ?? 0), se[2] + S()[2] * (Y.avance ?? 0), _n.file.marge),
      Ae = Math.hypot(Ee[0] - se[0] - he[0] * 0.25, Ee[1] - se[2] - he[2] * 0.25);
    c.part === void 0 && (Ae < _n.file.pret || c.t > _n.file.attend) && ((c.part = c.t), W(B));
    const le = c.part === void 0 ? 0 : ff((c.t - c.part) / ne),
      Pe = c.part === void 0 ? null : pu(c.de, c.vers, le);
    Pe &&
      ((Pe[1] = c.de[1] + (c.vers[1] - c.de[1]) * le + (Y.leve ?? _n.file.leve) * Math.sin(Math.PI * le)),
      Y.quoi.startsWith("main")
        ? (c.mains[H] = A(Pe, H))
        : Y.quoi.startsWith("genou")
          ? (c.k[H] = Pe)
          : ((c.a[H] = Pe), (c.pieds[H] = { cheville: Pe, R: fu(c.cap + 0.25 * K), vers: En(En(Un(S(), 0.9), [0, 0.8, 0]), Un(C(), 0.25 * K)) })));
    const ke = B[0].p,
      de = Y.haut ?? (Q ? _n.pied.haut : _n.pousse.haut),
      Oe = [ke[0] + Ee[0] - se[0], r(ke[0], ke[2]) + de, ke[2] + Ee[1] - se[2]];
    ((c.y0 ??= ke[1]), (Oe[1] = c.y0 + Pl(Oe[1] - c.y0, -0.5 * c.t, 0.5 * c.t)));
    const ye = new Set(Y.quoi.startsWith("main") ? [o("main_" + H), o("avantbras_" + H)] : l.JAMBE[H]),
      Le = !Y.quoi.startsWith("main") && g(B[0].r)[1] > 0.7;
    l.viser({
      p: Oe,
      R: U.versAuPlus(c.R0, E(Y.penche ?? (Q ? _n.pied.penche : _n.pousse.penche)), 2 * c.t),
      mains: Le ? null : c.mains,
      pieds: c.pieds ? Object.fromEntries(Object.entries(c.pieds).filter(([, ee]) => ee.cheville)) : null,
      genoux: Object.fromEntries(f.filter((ee) => !c.pieds?.[ee]?.cheville).map((ee) => [ee, O(ee)])),
      pose: Le ? z() : null,
      dos: Le ? 0.05 : Q ? _n.pied.dos : 0.1,
      tete: -0.4,
      leves: c.part !== void 0 && le < 0.95 ? ye : null,
    });
  }
  function Z(B) {
    if (c.part === void 0) return !1;
    const Y = c.file[0],
      H = Y.quoi.at(-1),
      K = me(Y.duree ?? _n.file.duree),
      ne = c.t - c.part,
      Q = Y.quoi.startsWith("main") ? m(B, H) : Y.quoi.startsWith("genou") ? M(B, H) : y(B, H),
      se = Rl(Q, c.vers);
    return ne > K && ((Math.hypot(se[0], se[2]) < (Y.pres ?? 0.12) && Math.abs(se[1]) < 0.08) || ne > K + (Y.attend ?? 0.5));
  }
  const me = (B) => B / Pl(e.vitesse * (0.45 + 0.55 * e.tonus), 0.3, 1.4);
  return {
    cap: 0,
    ramper(B, Y, H) {
      const K = h();
      if (((c = { cap: B, but: "ramper", vers: null, dest: H, etape: "mains", t: 0, mains: {}, total: 0, pas: 0 }), Y === "sol")) {
        v.mains.debut(K);
        return;
      }
      ((c.pieds = {}), (c.a = {}));
      for (const ne of f) ((c.a[ne] = y(K, ne)), (c.pieds[ne] = { cheville: c.a[ne], R: fu(c.cap) }));
      (x(K),
        (c.etape = "file"),
        (c.file = [
          { quoi: "genou_g", a: [0.34, 0.16], haut: 0.5, leve: 0 },
          { quoi: "genou_d", a: [0.34, 0.16], haut: 0.47, leve: 0 },
        ]),
        (c.apres = "file"),
        k(K));
    },
    commencer(B) {
      ((c = { cap: B, etape: "mains", t: 0, mains: {}, total: 0 }), v.mains.debut(h()));
    },
    avancer(B) {
      if (!c) return "rate";
      const Y = h();
      if (((c.t += B), (c.total += B), c.etape === "debout"))
        return (
          c.dresse || ((c.dresse = !0), l.finir(), (e.reflexe = null), (e.reflexeVif = 1), (e.pose[0] = fu(c.cap)), u.redresser()),
          g(Y[0].r)[1] < 0.35
            ? "rate"
            : u.h > 0.93 && Y[0].p[1] - r(Y[0].p[0], Y[0].p[2]) > 0.85
              ? (u.finir(), (c = null), "fini")
              : c.t > 4
                ? "rate"
                : "debout"
        );
      const H = v[c.etape],
        K = c.etape === "file" ? 0 : me(_n[{ pousser: "pousse", basculer: "bascule" }[c.etape] ?? c.etape].duree),
        ne = ff(c.t / K);
      return (
        H.jouer(ne, Y),
        l.posture(),
        c.t >= K && H.fini(Y)
          ? ((c.etape = typeof H.suite == "function" ? H.suite() : H.suite),
            (c.t = 0),
            c.etape === "dresse"
              ? ((this.cap = c.cap), (c = null), l.finir(), "dresse")
              : (c.etape !== "debout" && v[c.etape].debut(Y), c.etape === "debout" ? "debout" : "soutien"))
          : c.t > (c.etape === "file" ? 3 : K + _n.attend) || c.total > _n.renonce
            ? "rate"
            : "soutien"
      );
    },
    finir() {
      (c && (l.finir(), c.dresse && u.finir()), (c = null));
    },
    get etat() {
      return c;
    },
  };
}
var Ro = (e, t, n) => Math.max(t, Math.min(n, e)),
  du = (e) => ((e = Ro(e, 0, 1)), e * e * (3 - 2 * e)),
  df = (e, t, n) => e.map((r, i) => r + (t[i] - r) * n),
  hu = [1, 0, 0],
  u0 = [0, 1, 0],
  gs = [0, 0, 1],
  Lt = (e) => U.axeAngle(hu, e),
  Co = (e) => U.axeAngle(u0, e),
  ns = (e) => U.axeAngle(gs, e),
  fn = (...e) => e.reduce((t, n) => [t[0] + n[0], t[1] + n[1], t[2] + n[2]]),
  kn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  $t = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  wr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  Ar = ["g", "d"],
  oi = (e) => (e === "g" ? 1 : -1),
  on = {
    rouler: {
      duree: 0.5,
      vite: 6.473,
      inertie: 12.9,
      couple: 340.5,
      sous: 2.868,
      dos: 0.102,
      fin: -0.024,
      pousse: [0.292, 0.044],
      passe: [0.661, 1.775, 1.29],
      bras: [0.086, 1.75, 0.177, 1.871],
      tord: [0.211, 0.436],
      sousJambe: [0.946, 1.802],
      lache: -0.323,
      cale: 0.298,
      change: 4,
      assezCale: -0.484,
      calme: 2.883,
      assez: -0.479,
      direct: -0.503,
      buste: 0.484,
      attend: 2,
    },
    tour: {
      oui: 1,
      passeLa: 1.452,
      jambe: [0.84, 1.093, 1.151],
      brasLa: 0.601,
      croise: [0.883, 1.597],
      pose: [0.234, 1.018, 0.551],
      dessous: [-0.195, 1.423],
      leve: 3.085,
      tord: [0.227, -0.166],
      tete: [-0.254, 0.965],
      buste: 0.439,
      vite: 6.461,
      cale: 0.411,
      arme: 0.121,
      ouvre: 1.034,
      change: 3,
      lache: 0.833,
    },
    mains: {
      jambes: [0.604, 0.01, 0.577],
      retour: -0.146,
      derriere: 0.12,
      duree: 0.515,
      avant: 0.158,
      large: 0.158,
      contourne: 0.133,
      leve: 0.163,
      assez: 0.863,
      attend: 2.047,
    },
    pousser: {
      duree: 0.41,
      penche: 1.264,
      droit: 0.625,
      genou: -0.029,
      buste: 0.51,
      devance: 1.381,
      epaules: 0.371,
      droitCote: 0.318,
      pose: 0.313,
      insiste: 1.691,
      essais: 2,
      verse: 0.133,
      recul: [0.357, 0.425, 1.523],
      reculMain: 0.346,
      reculPoids: 0.224,
      reculDure: 0.654,
      poitrine: 0.251,
      loinBas: 0.28,
      loin: 0.358,
      main: 0.206,
      large: 0.371,
      attend: 2.586,
    },
    pied: {
      duree: 0.588,
      vif: 2.412,
      plie: 0.377,
      passe: -0.239,
      assez: -0.171,
      pas: 0.46,
      avant: 0.139,
      large: 0.246,
      pointe: 0.05,
      ouvre: 0.439,
      base: 0.222,
      releve: 0.05,
      haut: [0.554, 0.564],
      penche: 0.491,
      rond: [0.628, 0.495],
      main: 0.203,
      mainLarge: 0.365,
      centre: [0.05, 0.103],
      cote: [0.044, 0.026],
      marge: 0.101,
      pret: 0.111,
      loin: 0.225,
      patience: 0.826,
      pese: 0.237,
      sur: 0.03,
      tolere: 0.02,
      renonce: 0.12,
      attend: 2.5,
      survol: 0.089,
      pres: 0.057,
      vise: 0.502,
    },
    accroupi: {
      duree: 0.985,
      haut: 0.699,
      penche: 0.845,
      rond: [0.636, 0.21],
      avant: -0.017,
      main: 0.156,
      mainLarge: 0.23,
      loin: 0.197,
      pret: 0.025,
      dedans: 0.069,
      plat: 0.796,
      droit: 0.31,
      bas: 0.42,
      attend: 1.5,
    },
    main: { loin: 0.2, duree: 0.254, leve: 0.09, calme: 0.05, porte: 0.065, attend: 2.831, suit: 0.492 },
    poids: [2.835, 4.012, 2.235, 1.933],
    haut: {
      tient: 38.2,
      tientFrein: 13,
      cote: 3.569,
      monte: 8.191,
      descend: 4,
      tourne: 114.8,
      tourneFrein: 8.023,
      inertie: 7,
      couple: 322,
      suit: 0.224,
      aligne: 0.236,
      ecarte: 0.192,
      poids: [4.196, 11.1, 2.235, 3.47],
      mainLoin: 0.17,
      mainDuree: 0.146,
      mainLeve: 0.08,
      mainCalme: 0.05,
      mainPorte: 0.068,
      mainAttend: 0.656,
      mainSuit: 0.505,
    },
    coudes: 1,
    coude: 0.49,
    chemin: 1.37,
    pieds: 0.15,
    basAssis: 0.22,
    arrivee: 0.1,
    arriveeMax: 0.8,
    genouHaut: 0.6,
    quatre: { duree: 0.41 },
    surLeCote: 0.8,
    presse: 1,
    aide: [0, 0],
    tient: 45.3,
    tientFrein: 18.8,
    cote: 1.099,
    monte: 8.224,
    descend: 4,
    tourne: 63.7,
    tourneFrein: 8.974,
    inertie: 7,
    couple: 246,
    suit: 0.267,
    renonce: 14,
    aligne: 0.095,
    ecarte: 0.138,
  };
function c5(e, t) {
  const { S: n, sol: r, iPg: i, iPd: s, PIED: a, masseTotale: o } = t,
    l = t.anat.indice,
    u = e.soutien,
    f = e.gestes,
    p = l("ventre"),
    d = l("torse"),
    c = l("tete"),
    h = u.JAMBE,
    g = u.BRAS,
    b = n[i].art.point[1] - n[i].centre[1] + a,
    M = n[h.g[1]].forme.r,
    y = { g: ["bras_g", "avantbras_g", "main_g"].map(l), d: ["bras_d", "avantbras_d", "main_d"].map(l) };
  let m = null;
  const S = {
      get loin() {
        return on.haut.mainLoin;
      },
      get duree() {
        return on.haut.mainDuree;
      },
      get leve() {
        return on.haut.mainLeve;
      },
      get calme() {
        return on.haut.mainCalme;
      },
      get porte() {
        return on.haut.mainPorte;
      },
      get attend() {
        return on.haut.mainAttend;
      },
      get suit() {
        return on.haut.mainSuit;
      },
    },
    C = () => m.etape === "pied" || m.etape === "accroupi",
    E = () => (C() ? on.haut : on),
    A = () => (C() ? S : on.main),
    D = () => [Math.sin(m.cap), 0, Math.cos(m.cap)],
    v = () => [Math.cos(m.cap), 0, -Math.sin(m.cap)],
    L = (ce) => U.mul(Co(m.cap), Lt(ce)),
    w = (ce, _e = 0) => [ce[0], r(ce[0], ce[2]) + _e, ce[2]],
    R = (ce, _e) => fn(ce[_e].p, U.tourner(ce[_e].r, kn(n[_e].art.point, n[_e].centre))),
    I = (ce, _e) => R(ce, h[_e][1]),
    _ = (ce, _e) => R(ce, h[_e][2]),
    P = (ce, _e) => ce[g[_e]].p,
    z = (ce) => U.tourner(ce, u0),
    x = (ce) => {
      const _e = z(ce);
      return Math.atan2(wr(_e, D()), _e[1]);
    };
  function T(ce, _e) {
    const ue = { [p]: ce.ventre ?? Lt(0), [d]: ce.torse ?? Lt(0), [c]: ce.tete ?? Lt(0) },
      we = u.tronc(ce.p, ce.R, ue),
      Qe = [_e[0]];
    ((Qe[p] = _e[p]), (Qe[d] = _e[d]));
    for (const Ze of Ar) {
      const He = ce.mains?.[Ze],
        fe = y[Ze];
      if (He) {
        const Ue = f.bras(Ze, { p: He.p, n: [0, -1, 0], z: He.z ?? fn($t(D(), 0.8), $t(v(), -0.6 * oi(Ze))), coude: He.coude }, He.libre ? Qe : we);
        for (const Fe of fe) ue[Fe] = Ue[Fe];
      } else {
        const Ue = ce.bras?.[Ze] ?? te(Ze);
        fe.forEach((Fe, at) => (ue[Fe] = Ue[at]));
      }
      const Xe = ce.jambes?.[Ze];
      (Xe.pose
        ? h[Ze].forEach((Ue, Fe) => (ue[Ue] = Xe.pose[Fe]))
        : Xe.genou
          ? Object.assign(ue, u.jambeOs(we, Ze, Xe.genou, fn(Xe.genou, $t(oe(Xe.tibia), u.LONG.tibia)), Xe.pied ?? null))
          : Xe.orteil
            ? Object.assign(ue, N(we, Ze, Xe))
            : Object.assign(ue, q(Xe.libre ? Qe : we, Ze, Xe.cheville, Xe.R).r),
        Xe.orteils !== void 0 && (ue[h[Ze][2]] = Lt(Xe.orteils)));
    }
    return ue;
  }
  const O = kn([n[i].centre[0], n[i].centre[1] - a, n[i].centre[2] + n[i].forme.t[2] - 0.02], n[i].art.point);
  function N(ce, _e, ue) {
    let we = null;
    const Qe = Co(m.cap + 0.2 * oi(_e));
    for (let Ze = 0; Ze < 9; Ze++) {
      const He = U.mul(Qe, Lt(Ze * 0.16)),
        { r: fe, loin: Xe } = q(ce, _e, kn(ue.orteil, U.tourner(He, O)), He),
        [Ue, Fe, at] = h[_e],
        vt = U.mul(U.mul(U.mul(ce[0].r, fe[Ue]), fe[Fe]), fe[at]),
        ft = Math.hypot(...U.versVecteur(U.mul(He, U.inv(vt)))) + 4 * Math.max(0, Xe - 0.015);
      if (((!we || ft < we.x - 0.03) && (we = { x: ft, r: fe }), ft < 0.06)) break;
    }
    return we.r;
  }
  function q(ce, _e, ue, we) {
    let Qe = null;
    for (const Ze of k) {
      const He = u.jambe(ce, _e, ue, fn($t(D(), 0.8), [0, on.genouHaut, 0], $t(v(), Ze * oi(_e))), we),
        fe = W(kn(V(ce, _e, He), ue));
      if (((!Qe || fe < Qe.loin - 0.004) && (Qe = { r: He, loin: fe }), fe < 0.012)) break;
    }
    return Qe;
  }
  const k = [0.45, 0.3, 0.15, 0, -0.15, -0.3],
    W = (ce) => Math.hypot(...ce),
    V = (ce, _e, ue) => {
      const [we, Qe, Ze] = h[_e],
        He = u.hanche(ce, _e),
        fe = U.mul(ce[0].r, ue[we]),
        Xe = fn(He, U.tourner(fe, kn(n[Qe].art.point, n[we].art.point)));
      return fn(Xe, U.tourner(U.mul(fe, ue[Qe]), kn(n[Ze].art.point, n[Qe].art.point)));
    },
    oe = (ce) => $t(ce, 1 / (Math.hypot(...ce) || 1));
  function j(ce, _e) {
    const ue = [{ p: ce.p, r: ce.R }],
      we = $t(ce.p, n[0].masse);
    for (let Qe = 1; Qe < n.length; Qe++) {
      const Ze = ue[n[Qe].iParent],
        He = U.mul(Ze.r, _e[Qe]),
        fe = fn(Ze.p, U.tourner(Ze.r, kn(n[Qe].art.point, n[n[Qe].iParent].centre)));
      ue[Qe] = { r: He, p: kn(fe, U.tourner(He, kn(n[Qe].art.point, n[Qe].centre))) };
      for (const Xe of [0, 1, 2]) we[Xe] += ue[Qe].p[Xe] * n[Qe].masse;
    }
    return $t(we, 1 / o);
  }
  const te = (ce) => [U.mul(Lt(-0.25 - Ro(x(e.lire()[d].r), 0, 1.6)), ns(0.25 * oi(ce))), Lt(-0.5), [0, 0, 0, 1]];
  function Z(ce, _e, { centre: ue = null, leves: we = null, sans: Qe = null, couche: Ze = !1, vif: He = 1, mou: fe = !1 } = {}) {
    let Xe = T(ce, _e),
      Ue = j(ce, Xe);
    if (ue) for (let yt = 0; yt < 2; yt++) ((ce.p = [ce.p[0] + ue[0] - Ue[0], ce.p[1], ce.p[2] + ue[1] - Ue[2]]), (Xe = T(ce, _e)), (Ue = j(ce, Xe)));
    ((e.reflexe = Xe), (e.reflexeVif = He));
    {
      const yt = kn(Ue, t.centre());
      m.ecart = Ze ? 0 : Math.hypot(wr(yt, D()), yt[1]);
    }
    m.vise = Ue;
    const Fe = E(),
      at = t.centre(),
      vt = t.vitesseCentre();
    let ft = [0, 1, 2].map((yt) => Fe.tient * (Ue[yt] - at[yt]) - Fe.tientFrein * vt[yt]);
    const pt = Math.hypot(ft[0], ft[2]);
    (pt > Fe.cote && ((ft[0] *= Fe.cote / pt), (ft[2] *= Fe.cote / pt)),
      (ft[1] = Ro(ft[1], -Fe.descend, Fe.monte)),
      fe && (ft = [0, 0, 0]),
      u.viser({
        poids: Ze ? null : [Fe.poids[0], Fe.poids[3], Fe.poids[0], Fe.poids[1], Fe.poids[2], Fe.poids[1]],
        passif: Ze ? Oe : null,
        p: ce.p,
        force: $t(ft, o),
        couple: (yt, Bt) => {
          const tn = U.versVecteur(U.mul(ce.R, U.inv(yt))),
            ln = tn.map((nn, Xt) => Fe.inertie * (Fe.tourne * nn - Fe.tourneFrein * Bt[Xt])),
            mn = Math.hypot(...ln);
          return mn > Fe.couple ? $t(ln, Fe.couple / mn) : ln;
        },
        leves: we,
        sans: Qe,
        couche: Ze,
        evite: on.coudes && !Ze ? ye : null,
      }));
  }
  const me = (ce) =>
      Math.min(
        ...Ar.map((_e) => {
          const ue = f.epaule(_e, ce);
          return ue[1] - r(ue[0], ue[2]);
        }),
      ),
    B = (ce, _e) => {
      const ue = I(ce, _e);
      return ue[1] - r(ue[0], ue[2]) < M + 0.03 || (ue[1] - r(ue[0], ue[2]) < M + 0.12 && t.semelle(h[_e][2]) < 0.02);
    },
    Y = (ce, _e) => {
      const ue = P(ce, _e);
      return ue[1] - r(ue[0], ue[2]) < 0.075;
    };
  function H(ce, _e) {
    ((m.k ??= {}), (m.h ??= {}));
    for (const we of Ar) _e !== "genou_" + we && (m.k[we] = w(I(ce, we), M));
    m.kv = {};
    const ue = $t(fn(m.k.g, m.k.d), 0.5);
    for (const we of Ar) {
      const Qe = kn(m.k[we], ue),
        Ze = wr(Qe, D()),
        He = wr(Qe, v()) * oi(we);
      m.kv[we] = fn(m.k[we], $t(D(), -Ze * E().aligne), $t(v(), oi(we) * (E().ecarte - He) * E().aligne));
    }
  }
  const K = (ce, _e) => {
      const ue = f.epaule(_e, ce),
        we = on.mains;
      return w(fn(ue, $t(D(), we.avant), $t(v(), we.large * oi(_e))));
    },
    ne = () => $t(fn(m.k.g, m.k.d), 0.5),
    Q = (ce, _e) => {
      const ue = A(),
        we = be(),
        Qe = Pe(ce, null, _e, !0),
        Ze = ke(Qe, we[0], we[2], 0.02);
      return Qe.length > 2 && Math.hypot(Ze[0] - we[0], Ze[1] - we[2]) < ue.porte;
    };
  function se(ce, _e, ue, we = A().loin, Qe = !1) {
    const Ze = A();
    m.pas ??= {};
    const He = {};
    for (const fe of Ar) {
      const Xe = oi(fe),
        Ue = f.epaule(fe, ce),
        Fe = t.vitesseCentre(),
        at = wr(Fe, v()) * Xe,
        vt = w(fn(Ue, $t(D(), _e), $t(v(), (ue - 0.235 + Ze.suit * Math.max(0, at - 0.1)) * Xe))),
        ft = m.pas[fe],
        pt = P(ce, fe);
      if (ft) {
        ft.t += 1 / 60;
        const yt = du((ft.t / je(Ze.duree)) * (at > 0.4 ? 1.6 : 1));
        ft.vers = df(ft.vers, vt, 0.4);
        const Bt = df(ft.de, ft.vers, yt);
        ((Bt[1] += Ze.leve * Math.sin(Math.PI * yt)),
          ft.contourne && Bt.splice(0, 3, ...fn(Bt, $t(v(), ft.contourne * Xe * Math.sin(Math.PI * Math.min(1, yt * 1.2))))),
          (m.h[fe] = Bt),
          yt >= 1 &&
            ((Y(ce, fe) && Math.hypot(pt[0] - ft.vers[0], pt[2] - ft.vers[2]) < on.arrivee) || ft.t > on.arriveeMax) &&
            ((m.pas[fe] = null), (m.h[fe] = w(pt))));
      } else {
        m.h[fe] = w(pt);
        const yt = fe === "g" ? "d" : "g",
          Bt = kn(pt, vt);
        !m.pas[yt] && Math.hypot(Bt[0], Bt[2]) > (Y(ce, fe) ? we : 0.1) && Y(ce, yt) && (m.veut ?? fe) === fe
          ? ((m.veut = fe),
            (m.attente = (m.attente ?? 0) + 1 / 60),
            ((m.attente > Ze.calme && (!Qe || Q(ce, fe))) || m.attente > Ze.attend || at > 0.45) &&
              ((m.pas[fe] = {
                t: 0,
                de: pt.slice(),
                vers: vt,
                contourne: Math.abs(wr(Bt, D())) > 0.12 && wr(kn(pt, ce[d].p), v()) * Xe < 0.3 ? 0.16 : 0,
              }),
              (m.veut = null),
              (m.attente = 0)))
          : m.veut === fe && ((m.veut = null), (m.attente = 0));
      }
      He[fe] = { p: m.h[fe], coude: fn($t(v(), 0.6 * Xe), $t(D(), -0.6), [0, 1, 0]), libre: !!m.pas[fe] || !Y(ce, fe) };
    }
    return He;
  }
  const he = () => {
      const ce = Ar.filter((_e) => m.pas?.[_e]);
      return ce.length ? new Set(ce.flatMap((_e) => [y[_e][1], y[_e][2]])) : null;
    },
    Ee = (ce, _e) => {
      const ue = ce[h[_e][2]],
        we = fn(ue.p, U.tourner(ue.r, [0, -a, n[i].forme.t[2] - 0.02]));
      return w(we);
    },
    Ae = (ce, _e) => {
      const ue = ce[h[_e][2]],
        we = n[i].forme.t[2] - 0.02,
        Qe = fn(ue.p, U.tourner(ue.r, [0, -a, we])),
        Ze = U.tourner(Co(m.cap + 0.2 * oi(_e)), kn(n[h[_e][2]].art.point, fn(n[h[_e][2]].centre, [0, 0, we])));
      return w(fn(Qe, [Ze[0], 0, Ze[2]]), b);
    },
    le = (ce) => fn($t(D(), 0.8), [0, 0.6, 0], $t(v(), 0.45 * oi(ce)));
  function Pe(ce, _e, ue = m.veut, we = !1) {
    const Qe = [];
    for (const Ze of Ar)
      (!m.pas?.[Ze] && Ze !== ue && Y(ce, Ze) && Qe.push(P(ce, Ze)),
        Ze !== _e &&
          (m.pose?.[Ze]
            ? (!we || t.semelle(h[Ze][2]) < 0.025) && Qe.push(fn(m.pose[Ze].p, $t(D(), 0.12)), fn(m.pose[Ze].p, $t(D(), -0.04)))
            : (!we || B(ce, Ze)) && Qe.push(m.k[Ze], fn(m.k[Ze], $t(D(), -0.42)))));
    return Qe.map((Ze) => [Ze[0], Ze[2]]);
  }
  function ke(ce, _e, ue, we) {
    if (ce.length < 3) {
      if (ce.length < 2) return ce[0] ?? [_e, ue];
      const [Fe, at] = ce,
        vt = [at[0] - Fe[0], at[1] - Fe[1]],
        ft = Ro(((_e - Fe[0]) * vt[0] + (ue - Fe[1]) * vt[1]) / (Pt(vt[0], 2) + Pt(vt[1], 2) || 1), 0.3, 0.7);
      return [Fe[0] + vt[0] * ft, Fe[1] + vt[1] * ft];
    }
    const Qe = [...ce].sort((Fe, at) => Fe[0] - at[0] || Fe[1] - at[1]),
      Ze = (Fe, at, vt) => (at[0] - Fe[0]) * (vt[1] - Fe[1]) - (at[1] - Fe[1]) * (vt[0] - Fe[0]),
      He = (Fe) => {
        const at = [];
        for (const vt of Fe) {
          for (; at.length > 1 && Ze(at.at(-2), at.at(-1), vt) <= 0;) at.pop();
          at.push(vt);
        }
        return (at.pop(), at);
      },
      fe = [...He(Qe), ...He([...Qe].reverse())],
      Xe = [fe.reduce((Fe, at) => Fe + at[0], 0) / fe.length, fe.reduce((Fe, at) => Fe + at[1], 0) / fe.length];
    let Ue = [_e, ue];
    for (let Fe = 0; Fe < 6; Fe++)
      fe.forEach((at, vt) => {
        const ft = fe[(vt + 1) % fe.length],
          pt = [ft[0] - at[0], ft[1] - at[1]],
          yt = Math.hypot(...pt) || 1,
          Bt = (pt[0] * (Ue[1] - at[1]) - pt[1] * (Ue[0] - at[0])) / yt,
          tn = Math.min(we, (0.6 * (pt[0] * (Xe[1] - at[1]) - pt[1] * (Xe[0] - at[0]))) / yt);
        Bt < tn && (Ue = [Ue[0] - (pt[1] / yt) * (tn - Bt), Ue[1] + (pt[0] / yt) * (tn - Bt)]);
      });
    return Ue;
  }
  const de = (ce) => ({ genou: m.kv?.[ce] ?? m.k[ce], tibia: fn($t(D(), -1), [0, 0.12, 0], $t(v(), oi(ce) * on.pieds)), orteils: -0.6 }),
    Oe = new Set([0, p, d]),
    ye = new Set(Ar.map((ce) => y[ce][1]));
  function Le(ce, _e) {
    const ue = on.rouler,
      we = oi(_e),
      Qe = u.hanche([ce[0]], _e),
      Ze = U.tourner(ce[0].r, [we, 0, 0]),
      He = Math.sign(wr(Ze, v())) || 1,
      fe = w(fn(Qe, $t(D(), -ue.pousse[0]), $t(v(), ue.pousse[1] * He)), b),
      Xe = u.jambe([ce[0]], _e, fe, [0, 1, 0], Co(m.cap + Math.PI));
    return h[_e].map((Ue) => Xe[Ue]);
  }
  const ee = (ce, _e) => {
      const ue = m.veut ?? Ar.find((Ze) => m.pas?.[Ze]);
      if (!ue || !(_e.verse > 0)) return null;
      const we = t.centre();
      return ke(Pe(ce, null, ue), we[0], we[2], _e.verse);
    },
    Ce = () => Ar.flatMap((ce) => [m.k[ce], fn(m.k[ce], $t(D(), -0.42))]).map((ce) => [ce[0], ce[2]]);
  function De(ce, _e) {
    const ue = m.recule,
      we = ne();
    if (ue.assis) ue.t += 1 / 60;
    else {
      const He = be(),
        fe = Ce(),
        Xe = ke(fe, He[0], He[2], 0.02);
      ((ue.avant = (ue.avant ?? 0) + 1 / 60), (Math.hypot(Xe[0] - He[0], Xe[1] - He[2]) < 0.02 || ue.avant > _e.reculDure) && (ue.assis = !0));
    }
    const Qe = {},
      Ze = [];
    for (const He of Ar) {
      const fe = oi(He),
        Xe = w(fn(we, $t(D(), _e.reculMain), $t(v(), _e.large * 0.85 * fe))),
        Ue = P(ce, He);
      if (!ue.assis) {
        Qe[He] = { p: w(Ue), coude: fn($t(v(), 0.6 * fe), [0, 0.8, 0]) };
        continue;
      }
      const Fe = kn(Ue, Xe),
        at = Math.hypot(Fe[0], Fe[2]),
        vt = Math.min(0.12, 0.6 * Math.max(0, at - 0.06));
      (Ze.push(at < 0.12 && Y(ce, He)), (Qe[He] = { p: fn(Xe, [0, vt, 0]), libre: !0, coude: fn($t(v(), 0.6 * fe), [0, 0.8, 0]) }));
    }
    if (
      (Z(
        {
          p: fn(we, $t(D(), -_e.recul[0]), [0, _e.recul[1], 0]),
          R: U.versAuPlus(m.R0, L(_e.recul[2]), 5 * ue.t),
          ventre: Lt(0.1),
          torse: Lt(0.1),
          tete: Lt(-0.3),
          mains: Qe,
          jambes: { g: de("g"), d: de("d") },
        },
        ce,
        { centre: We(-_e.reculPoids), leves: ue.assis ? new Set(Ar.flatMap((He) => y[He])) : null, vif: 1.3 },
      ),
      (ue.t > 0.25 && Ze.length && Ze.every(Boolean)) || ue.t > _e.reculDure)
    ) {
      ((m.recule = null), (m.t = 0), (m.u = 0), (m.R0 = ce[0].r), (m.pas = {}));
      const He = kn(ce[0].p, we);
      ((m.phi0 = Math.atan2(Math.max(0.02, He[1]), Math.min(-0.02, wr(He, D())))), (m.h = {}));
    }
  }
  const qe = (ce, _e) => {
    const ue = U.tourner(ce, hu)[1],
      we = U.tourner(ce, gs)[1];
    return Math.atan2(-_e * ue, we);
  };
  function $e(ce) {
    const _e = on.tour,
      ue = kn(ce[d].p, ce[0].p);
    Math.hypot(ue[0], ue[2]) > 0.12 && (m.cap = Math.atan2(ue[0], ue[2]));
    let we = m.s;
    const Qe = qe(ce[0].r, we),
      Ze = qe(ce[d].r, we),
      He = (Qe + Ze) / 2;
    m.arme > 0
      ? (m.arme -= 1 / 60)
      : He > m.loin + 0.05
        ? ((m.loin = He), (m.cale = 0))
        : (m.cale += 1 / 60) > _e.cale &&
          ((m.cale = 0),
          (m.loin = -9),
          m.elan++,
          (m.arme = _e.arme),
          m.elan % _e.change === 0 && ((m.s = we = -we), (m.arme = 0)),
          (m.rot = ce[0].r.slice()));
    const fe = we > 0 ? "d" : "g",
      Xe = we > 0 ? "g" : "d",
      Ue = {},
      Fe = (Sn) => Co(Sn * we),
      at = (Sn, hn, Me) => Me.forEach((Te, G) => (Ue[hn[Sn][G]] = Te)),
      vt = m.arme > 0,
      ft = Qe > 2.6 && Ze > 2.4;
    (Object.assign(Ue, { [p]: Fe(vt ? 0 : _e.tord[0]), [d]: Fe(vt ? 0 : _e.tord[1]), [c]: U.mul(Fe(_e.tete[1]), Lt(_e.tete[0])) }),
      at(
        fe,
        h,
        vt
          ? [U.mul(ns(-we * _e.ouvre * 0.6), Lt(-0.9)), Lt(1.4), Lt(0.2)]
          : ft
            ? [ns(0.45 * -we), Lt(0.35), Lt(0.2)]
            : Qe < _e.passeLa
              ? Le(ce, fe)
              : [U.mul(Fe(_e.jambe[0]), Lt(-_e.jambe[1])), Lt(_e.jambe[2]), Lt(0.2)],
      ),
      at(Xe, h, [Lt(-_e.dessous[0]), Lt(_e.dessous[1]), Lt(0.2)]),
      at(
        fe,
        y,
        vt
          ? [ns(-we * _e.ouvre * 1.6), Lt(-0.3), Lt(0)]
          : ft
            ? [U.mul(ns(0.5 * -we), Lt(-0.9)), Lt(-1.7), Lt(0)]
            : Ze < _e.brasLa
              ? [U.mul(Fe(_e.croise[0]), Lt(-_e.croise[1])), Lt(-0.2), Lt(0)]
              : [U.mul(Fe(_e.pose[0]), Lt(-_e.pose[1])), Lt(-_e.pose[2]), Lt(0)],
      ));
    const pt = (Sn) => U.mul(U.inv(ce[n[Sn].iParent].r), ce[Sn].r);
    (!ft && Ze > _e.lache
      ? y[Xe].forEach((Sn) => (Ue[Sn] = pt(Sn)))
      : at(Xe, y, ft ? [U.mul(ns(0.5 * we), Lt(-1.6)), Lt(-1.6), Lt(0)] : [Lt(-_e.leve), Lt(-0.3), Lt(0)]),
      (e.reflexe = Ue),
      (e.reflexeVif = 1.4));
    const yt = L(Math.PI / 2),
      Bt = D(),
      tn = U.mul(U.axeAngle(Bt, (-we * Math.PI) / 2), yt),
      ln = U.mul(U.axeAngle(Bt, -we * Math.PI), yt),
      mn = vt ? ln : He < 1.3 ? tn : yt;
    ((m.rot = U.versAuPlus(m.rot, mn, _e.vite / 60)), (m.ecart = 0), (m.vise = null));
    const nn = on.rouler,
      Xt = e.corps[d].GetAngularVelocity(),
      Ln = [Xt.GetX(), Xt.GetY(), Xt.GetZ()];
    u.viser({
      poids: null,
      p: null,
      force: [0, 0, 0],
      couple: (Sn, hn) => {
        const Me = U.versVecteur(U.mul(m.rot, U.inv(Sn))),
          Te = U.versVecteur(U.mul(m.rot, U.inv(ce[d].r))),
          G = Me.map((ve, X) => nn.inertie * (60 * ((1 - _e.buste) * ve + _e.buste * Te[X]) - 12 * ((1 - _e.buste) * hn[X] + _e.buste * Ln[X]))),
          pe = Math.hypot(...G);
        return pe > nn.couple ? $t(G, nn.couple / pe) : G;
      },
      sans: null,
      leves: null,
      couche: !1,
      passif: Oe,
    });
  }
  const ae = {
    rouler: {
      debut(ce) {
        ((m.s = U.tourner(ce[0].r, hu)[1] < 0 ? 1 : -1),
          (m.R0 = ce[0].r),
          (m.rot = ce[0].r.slice()),
          (m.fmin = 2),
          (m.cale = 0),
          (m.elan = 0),
          (m.loin = -9),
          (m.arme = 0));
      },
      jouer(ce, _e) {
        if (on.tour.oui) return $e(_e);
        const ue = on.rouler,
          we = m.s,
          Qe = we > 0 ? "d" : "g",
          Ze = we > 0 ? "g" : "d",
          He = kn(_e[d].p, _e[0].p),
          fe = U.tourner(_e[0].r, gs);
        Math.hypot(He[0], He[2]) > 0.12 && (m.cap = Math.atan2(He[0], He[2]));
        const Xe = {},
          Ue = (ln) => U.axeAngle(u0, ln * we);
        if (
          (Object.assign(Xe, { [p]: Ue(ue.tord[0]), [d]: Ue(ue.tord[1]), [c]: Lt(-0.2) }),
          fe[1] < m.fmin - 0.03 ? ((m.fmin = fe[1]), (m.cale = 0)) : (m.cale += 1 / 60),
          m.cale > ue.cale && ((m.cale = 0), (m.fmin = fe[1]), m.elan++, m.elan % ue.change === ue.change - 1))
        ) {
          ((m.s = -we), (m.rot = _e[0].r.slice()));
          return;
        }
        const Fe = m.elan % 2 ? fe[1] <= ue.dos : fe[1] > ue.dos,
          at = fe[1] < -ue.fin,
          vt = (ln, mn, nn) => nn.forEach((Xt, Ln) => (Xe[mn[ln][Ln]] = Xt));
        (vt(Qe, h, Fe ? Le(_e, Qe) : at ? [ns(0.45 * -we), Lt(0.35), Lt(0.2)] : [U.mul(Ue(ue.passe[0]), Lt(-ue.passe[1])), Lt(ue.passe[2]), Lt(0.2)]),
          vt(Ze, h, Fe || at ? [Lt(0.05), Lt(0.25), Lt(0.2)] : [Lt(-ue.sousJambe[0]), Lt(ue.sousJambe[1]), Lt(0.2)]),
          vt(
            Qe,
            y,
            Fe
              ? [U.mul(Ue(ue.bras[0]), Lt(-ue.bras[1])), Lt(-0.2), Lt(0)]
              : at
                ? [U.mul(ns(0.5 * -we), Lt(-0.9)), Lt(-1.7), Lt(0)]
                : [U.mul(Ue(ue.bras[2]), Lt(-ue.bras[3])), Lt(-0.4), Lt(0)],
          ));
        const ft = (ln) => U.mul(U.inv(_e[n[ln].iParent].r), _e[ln].r);
        (!at && fe[1] < ue.lache
          ? y[Ze].forEach((ln) => (Xe[ln] = ft(ln)))
          : vt(Ze, y, at ? [U.mul(ns(0.5 * we), Lt(-1.6)), Lt(-1.6), Lt(0)] : [Lt(-ue.sous), Lt(-0.3), Lt(0)]),
          (e.reflexe = Xe),
          (e.reflexeVif = 1.2));
        const pt = L(Math.PI / 2),
          yt = D(),
          Bt = U.mul(U.axeAngle(yt, (-we * Math.PI) / 2), pt),
          tn = fe[1] > 0.15 ? Bt : pt;
        ((m.rot = U.versAuPlus(m.rot, tn, ue.vite / 60)),
          (m.ecart = 0),
          (m.vise = null),
          u.viser({
            poids: null,
            p: null,
            force: [0, 0, 0],
            couple: (ln, mn) => {
              const nn = e.corps[d].GetAngularVelocity(),
                Xt = [nn.GetX(), nn.GetY(), nn.GetZ()],
                Ln = U.versVecteur(U.mul(m.rot, U.inv(ln))),
                Sn = U.versVecteur(U.mul(m.rot, U.inv(_e[d].r))),
                hn = Ln.map(
                  (Te, G) => ue.inertie * (60 * ((1 - ue.buste) * Te + ue.buste * Sn[G]) - 12 * ((1 - ue.buste) * mn[G] + ue.buste * Xt[G])),
                ),
                Me = Math.hypot(...hn);
              return Me > ue.couple ? $t(hn, ue.couple / Me) : hn;
            },
            sans: null,
            leves: null,
            couche: !1,
            passif: Oe,
          }));
      },
      fini: (ce) =>
        (m.elan
          ? U.tourner(ce[0].r, gs)[1] < on.rouler.assezCale
          : U.tourner(ce[0].r, gs)[1] < on.rouler.assez && U.tourner(ce[d].r, gs)[1] < on.rouler.assez + 0.2) && Math.abs($()) < on.rouler.calme,
      suite: (ce) => (U.tourner(ce[0].r, gs)[1] > on.rouler.direct ? "pousser" : "mains"),
    },
    mains: {
      debut() {},
      jouer(ce, _e) {
        const ue = _e[0].p,
          we = on.mains,
          Qe = I(_e, "g"),
          Ze = I(_e, "d"),
          He = kn(_e[d].p, $t(fn(Qe, Ze), 0.5));
        Math.hypot(He[0], He[2]) > 0.3 && (m.cap = Math.atan2(He[0], He[2]));
        const fe = {},
          Xe = {};
        for (const Ue of Ar) {
          const Fe = oi(Ue),
            at = K(_e, Ue),
            vt = P(_e, Ue),
            ft = kn(vt, at),
            pt = wr(ft, D()),
            yt = wr(ft, v()) * Fe,
            Bt = fn(at, $t(v(), we.contourne * Fe));
          if (vt[1] > _e[d].p[1] + 0.02 && yt < we.derriere) {
            Xe[Ue] = [ns(1.35 * Fe), Lt(-0.15), Lt(0)];
            continue;
          }
          const tn = Math.abs(pt) < 0.1 ? at : yt < 0.04 ? w(fn(Bt, $t(D(), pt)), we.leve) : w(Bt, we.leve);
          fe[Ue] = { p: tn, libre: !0, coude: fn($t(v(), 0.6 * Fe), [0, 1, 0], $t(D(), -0.3)) };
        }
        Z(
          {
            p: [ue[0], r(ue[0], ue[2]) + 0.1, ue[2]],
            R: L(Math.PI / 2),
            tete: Lt(-0.35),
            mains: fe,
            bras: Xe,
            jambes: Object.fromEntries(
              Ar.map((Ue) => [Ue, { pose: [U.mul(ns(we.jambes[0] * oi(Ue)), Lt(-we.jambes[1])), Lt(we.jambes[2]), Lt(0.2)] }]),
            ),
          },
          _e,
          { couche: !0, leves: new Set(Ar.flatMap((Ue) => [y[Ue][1], y[Ue][2]])), mou: !0, vif: 1.4 },
        );
      },
      fini: (ce) =>
        Ar.every((_e) => {
          const ue = kn(P(ce, _e), K(ce, _e)),
            we = Math.hypot(ue[0], ue[2]);
          return Y(ce, _e) && (we < 0.13 || (m.t > je(on.mains.duree) + on.mains.assez && we < 0.28));
        }),
      suite: "pousser",
    },
    pousser: {
      debut(ce) {
        H(ce);
        const _e = kn(ce[0].p, ne());
        ((m.phi0 = Math.atan2(Math.max(0.02, _e[1]), Math.max(0.05, wr(_e, D())))), (m.R0 = ce[0].r), (m.v0 = ce));
      },
      jouer(ce, _e) {
        H(_e);
        const ue = on.pousser;
        if (
          (!m.recule &&
            m.t > ue.insiste &&
            (m.recules ?? 0) < ue.essais &&
            !Ar.every((vt) => Y(_e, vt) && me(_e) > ue.epaules) &&
            ((m.recule = { t: 0 }), (m.recules = (m.recules ?? 0) + 1), (m.R0 = _e[0].r), (m.pas = {}), (m.t = ue.insiste)),
          m.recule)
        ) {
          De(_e, ue);
          return;
        }
        const we = Math.PI / 2 - ue.genou / 0.43,
          Qe = $t(fn(f.epaule("g", _e), f.epaule("d", _e)), 0.5),
          Ze = kn(Qe, ne()),
          He = Math.atan2(Ze[1], Math.max(0.1, wr(Ze, D()))),
          fe = He > ue.buste ? m.phi0 + (we - m.phi0) * ce : Math.min(m.phi0 + (we - m.phi0) * ce, He + ue.devance),
          Xe = 0.432,
          Ue = fn(ne(), $t(D(), Xe * Math.cos(fe)), [0, Xe * Math.sin(fe) + 0.05 * Math.sin(Math.min(fe, 1.2)), 0]),
          Fe = Math.min(fe, ue.droit),
          at = Math.PI / 2 - Fe + (ue.penche - Math.PI / 2 + Fe) * du((fe - ue.droit) / 0.7);
        Z(
          {
            p: Ue,
            R: U.versAuPlus(m.R0, L(at), 5 * m.t),
            ventre: Lt(0),
            torse: Lt(0.05),
            tete: Lt(-0.4),
            mains: se(_e, ue.main, ue.large, m.t < 0.25 ? 9 : me(_e) < ue.poitrine ? ue.loinBas : ue.loin, me(_e) >= ue.poitrine),
            jambes: { g: de("g"), d: de("d") },
          },
          _e,
          { leves: he(), centre: ee(_e, ue) },
        );
      },
      fini: (ce) => {
        const _e = ne(),
          ue = ce[0].p,
          we = on.pousser,
          Qe = [
            ue[1] - r(ue[0], ue[2]) > 0.4,
            Math.abs(wr(kn(ue, _e), D())) < 0.2,
            me(ce) > we.epaules,
            Math.abs(U.tourner(ce[0].r, hu)[1]) < we.droitCote,
            Y(ce, "g"),
            Y(ce, "d"),
            B(ce, "g"),
            B(ce, "d"),
            Q(ce, null) || m.pose4 > we.pose,
          ];
        return (
          (m.pose4 = Math.hypot(...t.vitesseCentre()) < 0.12 && Qe.slice(0, 8).every(Boolean) ? (m.pose4 ?? 0) + 1 / 60 : 0),
          (m.manque = Qe.map(Number).join("")),
          Qe.every(Boolean)
        );
      },
      suite: () => ((m.pose = {}), (m.ecartes = 0), "pied"),
    },
    pied: {
      debut(ce) {
        (H(ce),
          (m.pose ??= {}),
          (m.direct = !!(m.pose.g && m.pose.d)),
          (m.c = m.direct
            ? (u.etat?.F?.pied_g ?? 0) < (u.etat?.F?.pied_d ?? 0)
              ? "g"
              : "d"
            : !m.pose.g && !m.pose.d
              ? wr(kn(m.k.g, m.k.d), D()) > 0
                ? "g"
                : "d"
              : m.pose.g
                ? "d"
                : "g"),
          (m.ecartes = (m.ecartes ?? 0) + (m.direct ? 1 : 0)),
          (m.R0 = ce[0].r),
          (m.h0 = ce[0].p[1] - r(ce[0].p[0], ce[0].p[2])),
          (m.part = null),
          (m.x = m.pose0 = null),
          (m.vole = 0),
          (m.place = !1),
          (m.pese = 0),
          (m.veut = null),
          (m.attente = 0));
      },
      jouer(ce, _e) {
        const ue = on.pied,
          we = m.c,
          Qe = we === "g" ? "d" : "g",
          Ze = oi(we),
          He = !!m.pose[Qe];
        (H(_e, m.part === null ? null : "genou_" + we),
          He && (m.pose[Qe].p = Ae(_e, Qe)),
          (Ar.every((G) => !m.pas?.[G] && Y(_e, G) && Math.abs(wr(kn(P(_e, G), f.epaule(G, _e)), D()) - ue.main) < ue.loin + 0.06) ||
            m.t > ue.patience) &&
            (m.place = !0));
        const Xe = Pe(_e, m.place ? we : null),
          Ue = fn(He ? m.pose[Qe].p : m.place ? m.k[Qe] : ne(), $t(D(), ue.centre[He ? 1 : 0]), $t(v(), m.place ? Ze * ue.cote[He ? 1 : 0] : 0)),
          Fe = ke(Xe, Ue[0], Ue[2], ue.marge),
          at = be(),
          vt = Math.hypot(Fe[0] - at[0], Fe[1] - at[2]);
        m.place && (m.pese = (m.pese ?? 0) + 1 / 60);
        const ft = ke(Xe, at[0], at[2], ue.sur),
          pt = Math.hypot(ft[0] - at[0], ft[1] - at[2]);
        (m.part !== null && !m.pose0 && pt > ue.renonce && m.t < m.part + 0.35 && ((m.part = null), (m.place = !1), (m.pese = 0)),
          m.part === null &&
            m.place &&
            !m.pas?.g &&
            !m.pas?.d &&
            pt < ue.tolere &&
            ((vt < ue.pret && m.pese > 0.08) || m.pese > ue.pese) &&
            ((m.part = m.t), (m.tp = 0), (m.de = _(_e, we).slice()), (m.r0c = _e[h[we][2]].r)));
        const yt = _(_e, we),
          Bt = u.hanche([_e[0]], we),
          tn = wr(kn(yt, Bt), D()),
          ln = He ? fn(m.pose[Qe].p, $t(v(), 2 * ue.large * Ze)) : fn(m.k[Qe], $t(v(), (ue.large + E().ecarte) * Ze), $t(D(), ue.avant));
        (m.part !== null &&
          !m.pose0 &&
          (m.direct || tn > ue.passe || (m.t > m.part + ue.plie && m.t > m.part + 0.15)) &&
          ((m.pose0 = yt.slice()), (m.tp = 0)),
          m.pose0 && (m.tp = Math.min(1, m.tp + 1 / 60 / je(ue.pas))));
        const mn = m.pose0 ? m.tp : 0,
          nn = w(ln, b),
          Xt = m.pose0 ? df(m.pose0, nn, du(mn)) : null;
        Xt &&
          ((Xt[1] = Math.max(Xt[1], b + r(Xt[0], Xt[2])) + (m.direct ? ue.releve * Math.sin(Math.PI * mn) : 0)),
          ue.survol > 0 &&
            ((m.reste = Math.hypot(yt[0] - nn[0], yt[2] - nn[2])),
            (m.vole = (m.vole ?? 0) + 1 / 60),
            m.vole < ue.vise && (Xt[1] = Math.max(Xt[1], nn[1] + ue.survol * Ro((m.reste - ue.pres) / 0.08, 0, 1)))),
          (m.x = Xt));
        const Ln = He ? ue.haut[1] : ue.haut[0],
          Sn = ue.penche,
          hn = {};
        ((hn[Qe] = He ? { orteil: Ee(_e, Qe), vers: le(Qe) } : de(Qe)),
          (hn[we] =
            m.direct && !Xt
              ? { orteil: Ee(_e, we), vers: le(we) }
              : Xt
                ? { cheville: Xt, libre: !0, orteils: mn < ue.pointe ? 0.7 : void 0, R: Co(m.cap + 0.2 * Ze), vers: le(we) }
                : m.part !== null
                  ? { pose: [U.mul(U.mul(Co(0.15 * Ze), ns(ue.ouvre * Ze)), Lt(-1.95)), Lt(2.45), Lt(0.8)] }
                  : de(we)));
        const Me = He ? fn(m.pose[Qe].p, $t(v(), ue.large * Ze)) : fn(m.k[Qe], $t(v(), E().ecarte * Ze)),
          Te = [Me[0], r(Me[0], Me[2]) + m.h0 + (Ln - m.h0) * ce, Me[2]];
        Z(
          {
            p: Te,
            R: U.versAuPlus(m.R0, L(Sn), 4 * m.t),
            ventre: Lt(ue.rond[0]),
            torse: Lt(ue.rond[1]),
            tete: Lt(-0.3),
            mains: se(_e, ue.main, ue.mainLarge, m.part !== null || m.place ? 0.4 : ue.loin, !0),
            jambes: hn,
          },
          _e,
          { centre: Fe, leves: m.part !== null && mn < 0.9 ? new Set(h[we]) : he(), vif: ue.vif },
        );
      },
      fini: (ce) => {
        if (!m.pose0 || m.tp < 0.97) return !1;
        const _e = m.c,
          ue = h[_e][2],
          we = on.pied;
        return (we.survol > 0 && m.reste > we.pres + 0.02 && m.vole < we.vise) ||
          t.semelle(ue) > 0.02 ||
          wr(kn(_(ce, _e), u.hanche([ce[0]], _e)), D()) < we.assez
          ? !1
          : ((m.pose[_e] = { p: Ae(ce, _e) }), !0);
      },
      suite: () => (!m.pose.g || !m.pose.d || (Math.abs(wr(kn(m.pose.g.p, m.pose.d.p), v())) < on.pied.base && m.ecartes < 2) ? "pied" : "accroupi"),
    },
    accroupi: {
      debut(ce) {
        ((m.R0 = ce[0].r), (m.h0 = ce[0].p[1] - r(ce[0].p[0], ce[0].p[2])));
        const _e = t.centre();
        m.g0 = [_e[0], _e[2]];
      },
      jouer(ce, _e) {
        const ue = on.accroupi;
        for (const He of Ar) m.pose[He].p = Ae(_e, He);
        const we = $t(fn(m.pose.g.p, m.pose.d.p), 0.5),
          Qe = fn(we, $t(D(), ue.avant)),
          Ze = {};
        for (const He of Ar) Ze[He] = { orteil: Ee(_e, He), vers: le(He) };
        Z(
          {
            p: [_e[0].p[0], r(we[0], we[2]) + m.h0 + (ue.haut - m.h0) * ce, _e[0].p[2]],
            R: U.versAuPlus(m.R0, L(ue.penche), 3 * m.t),
            ventre: Lt(ue.rond[0]),
            torse: Lt(ue.rond[1]),
            tete: Lt(-0.3),
            mains: se(_e, ue.main, ue.mainLarge, ue.loin, !0),
            jambes: Ze,
          },
          _e,
          { centre: df(m.g0, [Qe[0], Qe[2]], ce), leves: he() },
        );
      },
      fini: (ce) => Je(ce),
      suite: "debout",
    },
  };
  ae.quatre = { debut: ae.pousser.debut, jouer: ae.pousser.jouer, fini: () => !1 };
  const $ = () => {
      const ce = e.corps[0].GetAngularVelocity();
      return wr([ce.GetX(), ce.GetY(), ce.GetZ()], D());
    },
    be = () => {
      const ce = t.centre(),
        _e = t.vitesseCentre(),
        ue = 3.6;
      return [ce[0] + _e[0] / ue, 0, ce[2] + _e[2] / ue];
    },
    Ie = (ce, _e, ue) => {
      const we = fn(m.k[ce], $t(v(), -oi(ce) * _e), $t(D(), -ue));
      return [we[0], we[2]];
    },
    Ge = () => -wr(kn(be(), ne()), D()),
    We = (ce) => {
      const _e = fn(ne(), $t(D(), ce));
      return [_e[0], _e[2]];
    },
    Je = (ce) => {
      const _e = be(),
        ue = ce[0].p,
        we = on.accroupi,
        Qe = [
          Math.max(t.semelle(i), t.semelle(s)) < 0.03,
          [i, s].every((Ze) => z(ce[Ze].r)[1] > we.plat),
          [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].every(([Ze, He]) => t.appuis.deborde(_e[0] + Ze * we.dedans, _e[2] + He * we.dedans) < we.pret),
          ue[1] - r(ue[0], ue[2]) > we.bas,
          z(ce[0].r)[1] > we.droit,
        ];
      return ((m.pieds = Qe.map(Number).join("")), Qe.every(Boolean));
    };
  function ze(ce) {
    const _e = u.etat?.manque,
      [ue, we] = m.aide ?? on.aide;
    if (!_e || !(ue || we)) return;
    const Qe = _e.slice(0, 3),
      Ze = _e.slice(3),
      He = Math.hypot(...Qe) || 1,
      fe = Math.hypot(...Ze) || 1;
    t.pousser(0, $t(Qe, Math.min(1, ue / He)));
    const Xe = Math.min(1, we / fe);
    for (const Ue of [0, 1, 2]) t.tordre(Ue, $t(Ze, Xe / 3));
    ((e.reste = $t(Ze, Xe)), (m.recu = (m.recu ?? 0) + Math.min(He, ue) * ce), m.compter?.(Math.min(He, ue) * ce));
  }
  const je = (ce) => ce / Ro(e.vitesse * (0.45 + 0.55 * e.tonus) * (m?.vite ?? 1), on.presse, 1.6),
    nt = (ce) => U.tourner(ce[0].r, gs)[1] > (m.etape === "mains" ? on.mains.retour : -0.45) && z(ce[0].r)[1] < 0.5,
    xe = (ce) => Ye(nt(ce) ? "rouler" : m.etape !== "mains" && ce[0].p[1] - r(ce[0].p[0], ce[0].p[2]) < 0.25 ? "mains" : "pousser", ce),
    Ye = (ce, _e) => {
      ((m.etape = ce), (m.t = 0), (m.u = 0), (m.ecart = 0), ce !== "pousser" && ((m.recule = null), (m.recules = 0)), ae[ce]?.debut?.(_e));
    };
  return {
    commencer(ce) {
      m = { cap: ce, t: 0, total: 0 };
      const _e = e.lire();
      Ye(U.tourner(_e[0].r, gs)[1] > -0.75 ? "rouler" : "mains", _e);
    },
    rester(ce = !0) {
      !m || !!m.tenu === ce || ((m.tenu = ce), Ye(ce ? "quatre" : "pousser", e.lire()));
    },
    reprendreA(ce) {
      ((m = { cap: ce.cap, t: 0, total: 0, pose: {}, k: {}, h: {} }), Ye(ce.etape, e.lire()));
    },
    avancer(ce, _e = null) {
      if (!m) return "rate";
      _e && ((m.aide = _e.aide), (m.vite = _e.vite), (m.compter = _e.compter));
      const ue = e.lire(),
        we = ae[m.etape];
      if (((m.t += ce), (m.total += ce), m.etape === "debout")) return "pret";
      if (!we) return "rate";
      if (m.tenu) return ((m.u = Math.min(1, m.u + ce / je(on[m.etape].duree))), we.jouer(du(m.u), ue), "soutien");
      const Qe = on[m.etape],
        Ze = je(Qe.duree);
      if (Je(ue)) return ((m.etape = "debout"), "pret");
      if (
        ((m.u = Math.min(1, m.u + (ce / Ze) * Ro(2 - m.ecart / E().suit, 0, 1))),
        ["mains", "pousser"].includes(m.etape) &&
          m.t > 0.15 &&
          z(ue[0].r)[1] < 0.5 &&
          U.tourner(ue[0].r, gs)[1] > (m.etape === "mains" ? on.mains.retour : 0.4))
      )
        return (Ye("rouler", ue), "soutien");
      if (C() && ((m.cote = Math.abs(U.tourner(ue[0].r, hu)[1]) > on.surLeCote ? (m.cote ?? 0) + ce : 0), m.cote > 0.1))
        return ((m.cote = 0), (m.repris = (m.repris ?? 0) + 1), Ye("rouler", ue), "soutien");
      if (C() && m.t > 0.15 && (U.tourner(ue[0].r, gs)[1] > 0.35 || ue[0].p[1] - r(ue[0].p[0], ue[0].p[2]) < on.basAssis))
        return ((m.repris = (m.repris ?? 0) + 1), (m.pose = {}), xe(ue), "soutien");
      if ((we.jouer(du(m.u), ue), on.chemin > 0 && !C()))
        for (const He of Ar) {
          const fe = y[He][0];
          if (e.reflexe?.[fe]) {
            const Xe = m3(n[fe], U.mul(U.inv(ue[n[fe].iParent].r), ue[fe].r), e.reflexe[fe], on.chemin);
            (Xe !== e.reflexe[fe] && m.etape === "rouler" && on.coude > 0 && (e.reflexe[y[He][1]] = Lt(-on.coude)), (e.reflexe[fe] = Xe));
          }
        }
      if ((ze(ce), m.u >= 0.6 && we.fini(ue, m.t / Ze))) return (Ye(typeof we.suite == "function" ? we.suite(ue) : we.suite, ue), "soutien");
      if (m.t > Ze + Qe.attend) {
        if (m.total > on.renonce) return "rate";
        ((m.repris = (m.repris ?? 0) + 1), xe(ue));
      }
      return "soutien";
    },
    finir() {
      (m && (u.finir(), (e.reflexe = null), (e.reflexeVif = 1)), (m = null));
    },
    get etat() {
      return m;
    },
    get derriere() {
      return m?.k ? Ge() : null;
    },
    get cap() {
      return m?.cap;
    },
  };
}
var u5 = 0.012,
  p0 = 0.1,
  hf = (e, t) => Array.from({ length: e }, () => new Float64Array(t)),
  Kg = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function eb(e) {
  const t = e.length,
    n = e.map((r, i) => [...r, ...Array.from({ length: t }, (s, a) => (i === a ? 1 : 0))]);
  for (let r = 0; r < t; r++) {
    let i = r;
    for (let a = r + 1; a < t; a++) Math.abs(n[a][r]) > Math.abs(n[i][r]) && (i = a);
    [n[r], n[i]] = [n[i], n[r]];
    const s = n[r][r] || 1e-12;
    for (let a = 0; a < 2 * t; a++) n[r][a] /= s;
    for (let a = 0; a < t; a++)
      if (a !== r) {
        const o = n[a][r];
        if (o) for (let l = 0; l < 2 * t; l++) n[a][l] -= o * n[r][l];
      }
  }
  return n.map((r) => r.slice(t));
}
function p5(e, t, n) {
  const r = [
      [0, -n[2], n[1]],
      [n[2], 0, -n[0]],
      [-n[1], n[0], 0],
    ],
    i = hf(6, 6);
  for (let s = 0; s < 3; s++)
    for (let a = 0; a < 3; a++) {
      let o = 0;
      for (let l = 0; l < 3; l++) o += r[s][l] * r[a][l];
      ((i[s][a] = t[s * 3 + a] + e * o), (i[s][3 + a] = e * r[s][a]), (i[3 + a][s] = e * r[s][a]), (i[3 + s][3 + a] = s === a ? e : 0));
    }
  return i;
}
function f5(e, t, n, r) {
  const i = e.anatomie.geometrie,
    s = e.corps,
    a = e.lire(),
    o = i.length,
    l = [],
    u = [],
    f = [];
  for (let b = 0; b < o; b++) {
    const M = s[b].GetMotionProperties(),
      y = M.GetInverseInertiaDiagonal(),
      m = [1 / y.GetX(), 1 / y.GetY(), 1 / y.GetZ()],
      S = M.GetInertiaRotation(),
      C = U.mul(a[b].r, [S.GetX(), S.GetY(), S.GetZ(), S.GetW()]),
      E = U.tourner(C, [1, 0, 0]),
      A = U.tourner(C, [0, 1, 0]),
      D = U.tourner(C, [0, 0, 1]),
      v = new Float64Array(9);
    for (let I = 0; I < 3; I++) for (let _ = 0; _ < 3; _++) v[I * 3 + _] = E[I] * E[_] * m[0] + A[I] * A[_] * m[1] + D[I] * D[_] * m[2];
    if (
      (l.push(
        p5(
          i[b].masse,
          v,
          a[b].p.map((I, _) => I - n[_]),
        ),
      ),
      u.push(new Float64Array(6)),
      !i[b].art)
    ) {
      f.push(null);
      continue;
    }
    const L = U.tourner(
        a[b].r,
        i[b].art.point.map((I, _) => I - i[b].centre[_]),
      ),
      w = a[b].p.map((I, _) => I + L[_] - n[_]),
      R =
        i[b].art.type === "charniere"
          ? [U.tourner(a[b].r, i[b].art.axe)]
          : [E, A, D].map((I, _) => U.tourner(a[b].r, [_ === 0 ? 1 : 0, _ === 1 ? 1 : 0, _ === 2 ? 1 : 0]));
    f.push(R.map((I) => [...I, ...Kg(w, I)]));
  }
  for (let b = 0; b < 3; b++) u[t][3 + b] = -r[b];
  const p = [];
  for (let b = o - 1; b > 0; b--) {
    const M = f[b],
      y = M.length,
      m = hf(6, y),
      S = hf(y, y),
      C = new Float64Array(y),
      E = e.raideurAuChoc ? e.raideurAuChoc(b, u5) : 0.05,
      A = i[b].iParent;
    for (let L = 0; L < y; L++)
      for (let w = 0; w < 6; w++) {
        let R = 0;
        for (let I = 0; I < 6; I++) R += l[b][w][I] * M[L][I];
        m[w][L] = R;
      }
    for (let L = 0; L < y; L++) {
      for (let R = 0; R < y; R++) {
        let I = L === R ? E : 0;
        for (let _ = 0; _ < 6; _++) I += M[L][_] * m[_][R];
        S[L][R] = I;
      }
      let w = 0;
      for (let R = 0; R < 6; R++) w -= M[L][R] * u[b][R];
      C[L] = w;
    }
    const D = eb(S),
      v = hf(6, y);
    for (let L = 0; L < 6; L++)
      for (let w = 0; w < y; w++) {
        let R = 0;
        for (let I = 0; I < y; I++) R += m[L][I] * D[I][w];
        v[L][w] = R;
      }
    for (let L = 0; L < 6; L++) {
      for (let R = 0; R < 6; R++) {
        let I = l[b][L][R];
        for (let _ = 0; _ < y; _++) I -= v[L][_] * m[R][_];
        l[A][L][R] += I;
      }
      let w = u[b][L];
      for (let R = 0; R < y; R++) w += v[L][R] * C[R];
      u[A][L] += w;
    }
    p[b] = { Di: D, U: m, u: C };
  }
  const d = eb(l[0].map((b) => [...b])),
    c = [];
  c[0] = d.map((b) => {
    let M = 0;
    for (let y = 0; y < 6; y++) M -= b[y] * u[0][y];
    return M;
  });
  for (let b = 1; b < o; b++) {
    const { Di: M, U: y, u: m } = p[b],
      S = c[i[b].iParent],
      C = f[b],
      E = C.length,
      A = [];
    for (let v = 0; v < E; v++) {
      let L = m[v];
      for (let w = 0; w < 6; w++) L -= y[w][v] * S[w];
      A.push(L);
    }
    const D = M.map((v) => v.reduce((L, w, R) => L + w * A[R], 0));
    c[b] = S.map((v, L) => {
      let w = v;
      for (let R = 0; R < E; R++) w += C[R][L] * D[R];
      return w;
    });
  }
  const h = c[t],
    g = h[3] * r[0] + h[4] * r[1] + h[5] * r[2];
  return {
    masse: 1 / Math.max(1e-6, g),
    dv: (b) => {
      const M = a[b].p.map((m, S) => m - n[S]),
        y = Kg(c[b].slice(0, 3), M);
      return [c[b][3] + y[0], c[b][4] + y[1], c[b][5] + y[2]];
    },
  };
}
function d5(e, t, n, r, i) {
  const s = (u) => (u.m ? f5(u.m, u.i, n, r) : { masse: u.masse, dv: null }),
    a = s(e),
    o = s(t),
    l = (a.masse * o.masse) / (a.masse + o.masse);
  return { impulsion: l * i * (1 + p0), energie: 0.5 * l * i * i * (1 - p0 * p0), masses: [a.masse, o.masse], A: a, B: o };
}
function h5(e, t) {
  const n = e.anatomie.idDe(t);
  if (n.startsWith("main")) {
    const r = e.mains?.[n.at(-1)];
    return { poing: 22, serre: 25, ouverte: 85, ecartee: 95, prete: 60 }[r?.config] ?? 40;
  }
  return { tete: 45, avantbras: 40, bras: 60, tibia: 35, pied: 45, cuisse: 70, torse: 200, ventre: 200, bassin: 90 }[n.split("_")[0]] ?? 60;
}
var m5 = 2,
  f0 = 0.25,
  qa = Math.PI / 180,
  tb = 2.5,
  d0 = 0.072,
  Cl = 0,
  oa = 1,
  h0 = { seuil: 1, duree: 12, calculs: 200 };
function Si(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let n = t;
    return ((n = Math.imul(n ^ (n >>> 15), n | 1)), (n ^= n + Math.imul(n ^ (n >>> 7), n | 61)), ((n ^ (n >>> 14)) >>> 0) / 4294967296);
  };
}
var m0 = null,
  nb = new WeakMap();
function v5(e) {
  let t = nb.get(e);
  return (
    t ||
    ((t = new e.PhysicsStepListenerJS()),
    nb.set(e, t),
    (t.OnStep = (n) => {
      const r = e.wrapPointer(n, e.PhysicsStepListenerContext),
        i = r.mDeltaTime,
        s = r.mIsFirstStep;
      for (const a of m0?.mannequins ?? []) (a.avancerChoc(), a.sousPas?.(i, s));
    }),
    t)
  );
}
var FANTOME = 2;
function g5(e, { graine: t = null } = {}) {
  const n = new e.JoltSettings(),
    r = new e.ObjectLayerPairFilterTable(3);
  (r.EnableCollision(Cl, oa), r.EnableCollision(oa, oa), r.EnableCollision(Cl, FANTOME));
  const i = new e.BroadPhaseLayerInterfaceTable(3, 2);
  for (const [_, P] of [
    [Cl, 0],
    [oa, 1],
    [FANTOME, 1],
  ]) {
    const z = new e.BroadPhaseLayer(P);
    (i.MapObjectToBroadPhaseLayer(_, z), e.destroy(z));
  }
  ((n.mObjectLayerPairFilter = r),
    (n.mBroadPhaseLayerInterface = i),
    (n.mObjectVsBroadPhaseLayerFilter = new e.ObjectVsBroadPhaseLayerFilterTable(i, 2, r, 3)));
  const s = new e.JoltInterface(n);
  e.destroy(n);
  const a = s.GetPhysicsSystem(),
    o = a.GetBodyInterface();
  {
    const _ = a.GetPhysicsSettings();
    ((_.mNumPositionSteps = 4), a.SetPhysicsSettings(_));
  }
  const l = (_, P, z) => new e.Vec3(_, P, z),
    u = (_, P, z) => new e.RVec3(_, P, z),
    f = (_) => new e.Quat(_[0], _[1], _[2], _[3]),
    p = new e.Vec3(0, 0, 0),
    d = new e.RVec3(0, 0, 0),
    c = new e.Quat(0, 0, 0, 1),
    h = (_, P, z) => (p.Set(_, P, z), p),
    g = (_, P, z) => (d.Set(_, P, z), d),
    b = (_) => (c.Set(_[0], _[1], _[2], _[3]), c),
    M = (_) => {
      const P = o.CreateBody(_);
      return (e.destroy(_), P);
    },
    y = { Jolt: e, jolt: s, sys: a, bi: o, V: l, R: u, Q: f, v3: h, r3: g, qt: b, creerCorps: M, mannequins: [], objets: [], temps: 0 },
    m = new e.BodyCreationSettings(new e.BoxShape(h(30, 0.5, 30), 0.05), g(0, -0.5, 0), b(es), e.EMotionType_Static, Cl);
  ((m.mFriction = 0.9), (y.sol = M(m)), o.AddBody(y.sol.GetID(), e.EActivation_DontActivate), (y.masses = {}), (y.avant = []));
  const S = (y.evenements = a3({ horloge: () => y.temps })),
    C = (y.entites = o3(y));
  ((y.mouvement = l3(y)),
    (y.decrire = (_) => {
      const P = C.parNumero(_),
        z = P?.entite;
      return z
        ? z.genre === "mannequin"
          ? { genre: "partie", entite: z.id, perso: z.nom, groupe: z.objet.groupe, partie: P.partie, nom: z.objet.anatomie.idDe(P.partie) }
          : z.genre === "sol"
            ? { genre: "sol", entite: z.id }
            : { genre: z.genre, entite: z.id, u: _, nom: z.nom }
        : _ === 0
          ? { genre: "sol" }
          : { genre: "inconnu", u: _ };
    }),
    C.ajouter({ genre: "sol", nom: "sol", corps: [y.sol], codes: [0], donnees: { demi: [30, 0.5, 30] } }));
  const E = (_) => {
      const P = _.GetPosition(),
        z = _.GetRotation(),
        x = _.GetLinearVelocity();
      return { p: [P.GetX(), P.GetY(), P.GetZ()], r: [z.GetX(), z.GetY(), z.GetZ(), z.GetW()], v: [x.GetX(), x.GetY(), x.GetZ()] };
    },
    A = new e.ContactListenerJS(),
    D = (_) => {
      const P = _.GetLinearVelocity();
      return [P.GetX(), P.GetY(), P.GetZ()];
    },
    v = (_, P) => {
      const z = D(_),
        x = _.GetAngularVelocity(),
        T = x.GetX(),
        O = x.GetY(),
        N = x.GetZ(),
        q = _.GetPosition(),
        k = [P[0] - q.GetX(), P[1] - q.GetY(), P[2] - q.GetZ()];
      return [z[0] + O * k[2] - N * k[1], z[1] + N * k[0] - T * k[2], z[2] + T * k[1] - O * k[0]];
    },
    L = (_, P) => _[0] * P[0] + _[1] * P[1] + _[2] * P[2],
    w = (_, P, z, x) => {
      const T = v(_, z),
        O = v(P, z);
      return Math.abs((T[0] - O[0]) * x[0] + (T[1] - O[1]) * x[1] + (T[2] - O[2]) * x[2]);
    };
  ((y.ignorerMains = new Map()),
    (y.ignorerPaires = new Map()),
    (y.ignorer = new Map()),
    (A.OnContactValidate = (_, P) => {
      if (y.ignorer.size || y.ignorerMains.size) {
        const z = Number(e.wrapPointer(_, e.Body).GetUserData()),
          x = Number(e.wrapPointer(P, e.Body).GetUserData()),
          T = (q) => (q >= 500 && q < 900) || (q >= 1e3 && q < 2e3),
          [O, N] = T(z) ? [z, x] : [x, z];
        if (T(O) && qh(N)) {
          const q = y.ignorer.get(O + ":" + Xp(N)),
            k = y.ignorerMains.get(O + ":" + N);
          if ((q !== void 0 && q > y.temps) || (k !== void 0 && k > y.temps)) return e.ValidateResult_RejectAllContactsForThisBodyPair;
        }
      }
      if (y.ignorerPaires.size) {
        const z = Number(e.wrapPointer(_, e.Body).GetUserData()),
          x = Number(e.wrapPointer(P, e.Body).GetUserData()),
          T = y.ignorerPaires.get(z + ":" + x) ?? y.ignorerPaires.get(x + ":" + z);
        if (T !== void 0 && T > y.temps) return e.ValidateResult_RejectAllContactsForThisBodyPair;
      }
      return e.ValidateResult_AcceptAllContactsForThisBodyPair;
    }),
    (A.OnContactAdded = (_, P, z) => {
      const x = e.wrapPointer(_, e.Body),
        T = e.wrapPointer(P, e.Body),
        O = Number(x.GetUserData()),
        N = Number(T.GetUserData()),
        q = Xp(O),
        k = Xp(N);
      if (q === k || (q === 0 && k === 0)) return;
      const W = (Ee) => Ee === 0 || Ee >= 2e3,
        V = W(O) || W(N);
      if (V && Math.max(O, N) >= 2e3 && !qh(Math.min(O, N)) && Math.min(O, N) < 1e3) return;
      const oe = e.wrapPointer(z, e.ContactManifold),
        j = oe.get_mWorldSpaceNormal(),
        te = [j.GetX(), j.GetY(), j.GetZ()],
        Z = D(x),
        me = D(T),
        B = Math.abs((Z[0] - me[0]) * te[0] + (Z[1] - me[1]) * te[1] + (Z[2] - me[2]) * te[2]),
        Y = oe.GetWorldSpaceContactPointOn1(0),
        H = w(x, T, [Y.GetX(), Y.GetY(), Y.GetZ()], te);
      for (const Ee of y.mannequins)
        (Ee.groupe === q || Ee.groupe === k) &&
          (V && Ee.estPied(Ee.groupe === q ? O : N) ? Math.abs(L(Ee.elanCorps(), te)) : H) > h0.seuil &&
          Ee.encaisserChoc();
      if (B < (V ? 2.5 : 0.8)) return;
      const K = oe.GetWorldSpaceContactPointOn1(0),
        ne = O === 0 ? 1e6 : y.masses[O] || 1,
        Q = N === 0 ? 1e6 : y.masses[N] || 1;
      let se = ((ne * Q) / (ne + Q)) * B * 1.2,
        he = null;
      if (ms.nouveau && !V) {
        const Ee = (ke) => {
            const de = qh(ke) ? y.mannequins.find((Oe) => Oe.groupe === Xp(ke)) : null;
            return de ? { m: de, i: (ke % 100) - 1 } : { masse: y.masses[ke] || 1 };
          },
          Ae = Ee(O),
          le = Ee(N),
          Pe = d5(Ae, le, [K.GetX(), K.GetY(), K.GetZ()], te, H);
        ((se = Pe.impulsion),
          (he = {
            approche: H,
            energie: Pe.energie,
            masses: Pe.masses,
            surface: Math.min(Ae.m ? h5(Ae.m, Ae.i) : 60, le.m ? 200 : 60),
            normale: te,
          }));
      }
      S.publier("choc", {
        source: y.decrire(O),
        cible: y.decrire(N),
        donnees: { u1: O, u2: N, vitesse: B, impulsion: se, ...he, point: [K.GetX(), K.GetY(), K.GetZ()], v1: Z, v2: me, t: y.temps },
      });
    }),
    (A.OnContactPersisted = () => {}),
    (y.ecoute = A),
    (A.OnContactRemoved = () => {}),
    a.SetContactListener(A),
    a.AddStepListener(v5(e)),
    (y.graine = t),
    (y.hasard = t === null ? () => Math.random() : Si(t)),
    (y.nPas = 0),
    (y.apres = []),
    (y.pas = (_) => {
      for (const P of y.avant) P(_);
      for (const P of y.mannequins) P.avantPas(_);
      ((m0 = y), s.Step(_, m5), (m0 = null), (y.temps += _), y.nPas++);
      for (const P of y.apres) P(_);
    }),
    (y.lancerBoule = (_, P, z = 0.12, x = 4) => {
      const T = new e.BodyCreationSettings(new e.SphereShape(z), g(..._), b(es), e.EMotionType_Dynamic, oa);
      ((T.mOverrideMassProperties = e.EOverrideMassProperties_CalculateInertia),
        (T.mMassPropertiesOverride.mMass = x),
        (T.mRestitution = 0.3),
        (T.mFriction = 0.6),
        (T.mMotionQuality = e.EMotionQuality_LinearCast));
      const O = M(T);
      (o.AddBody(O.GetID(), e.EActivation_Activate), o.SetLinearVelocity(O.GetID(), h(...P)));
      const N = { corps: O, rayon: z };
      if (
        ((y.nObjets = (y.nObjets || 0) + 1),
        o.SetUserData(O.GetID(), 900 + (y.nObjets % 99)),
        (y.masses[900 + (y.nObjets % 99)] = x),
        y.objets.push(N),
        (N.entite = C.ajouter({
          genre: "boule",
          nom: "boule",
          corps: [O],
          codes: [900 + (y.nObjets % 99)],
          objet: N,
          lire: () => E(O),
          donnees: { masse: x, rayon: z },
        })),
        S.publier("boule.lancee", { cible: y.decrire(900 + (y.nObjets % 99)), donnees: { depart: [..._], vitesse: [...P], masse: x, rayon: z } }),
        y.objets.length > 12)
      ) {
        const q = y.objets.shift();
        (C.retirer(q.entite), o.RemoveBody(q.corps.GetID()), o.DestroyBody(q.corps.GetID()));
      }
      return N;
    }),
    (y.decor = []),
    (y.creerObjet = ({ nom: _, forme: P, pos: z, rot: x = es, masse: T, friction: O = 0.7, rebond: N = 0.1, dort: q = !0 }) => {
      const k =
          P.type === "boite"
            ? new e.BoxShape(h(...P.t), 0.02)
            : P.type === "cylindre"
              ? new e.CylinderShape(P.h, P.r, 0.02)
              : P.type === "capsule"
                ? new e.CapsuleShape(P.h, P.r)
                : new e.SphereShape(P.r),
        W = new e.BodyCreationSettings(k, g(...z), b(x), e.EMotionType_Dynamic, oa);
      ((W.mOverrideMassProperties = e.EOverrideMassProperties_CalculateInertia),
        (W.mMassPropertiesOverride.mMass = T),
        (W.mFriction = O),
        (W.mRestitution = N),
        ms.nouveau && P.type === "sphere" && (W.mAngularDamping = 2.5),
        (W.mMotionQuality = e.EMotionQuality_LinearCast));
      const V = M(W);
      o.AddBody(V.GetID(), q ? e.EActivation_DontActivate : e.EActivation_Activate);
      const oe = 500 + y.decor.length;
      (o.SetUserData(V.GetID(), oe), (y.masses[oe] = T));
      const j = { corps: V, nom: _, forme: P, masse: T, u: oe, depart: [z, x] };
      return (
        y.decor.push(j),
        (j.entite = C.ajouter({ genre: "decor", nom: _, corps: [V], codes: [oe], objet: j, lire: () => E(V), donnees: { masse: T, forme: P.type } })),
        j
      );
    }),
    (y.objetParNumero = (_) => y.decor[_ - 500]),
    (y.pousserObjet = (_, P) => {
      (o.ActivateBody(_.corps.GetID()), o.AddImpulse(_.corps.GetID(), h(...P)));
    }));
  const R = new Map();
  ((y.structures = []),
    (y.hauteurSol = () => 0),
    (y.frottementSol = () => 0.9),
    (y.demiArene = 12),
    (y.trouverChemin = null),
    (y.creerStructure = ({ nom: _, forme: P, pos: z, rot: x = es, friction: T = 0.8, materiau: O = null, praticable: N = !1 }) => {
      let q;
      if (P.type === "coque") {
        const j = new e.ConvexHullShapeSettings();
        j.mPoints.reserve?.(P.points.length);
        for (const Z of P.points) j.mPoints.push_back(h(...Z));
        j.mMaxConvexRadius = 0.02;
        const te = j.Create();
        if (te.HasError()) throw new Error("forme impossible pour " + _);
        ((q = te.Get()), q.AddRef(), e.destroy(te), e.destroy(j));
      } else q = P.type === "cylindre" ? new e.CylinderShape(P.h, P.r, 0.02) : new e.BoxShape(h(...P.t), 0.02);
      const k = new e.BodyCreationSettings(q, g(...z), b(x), e.EMotionType_Static, Cl);
      k.mFriction = T;
      const W = M(k);
      (P.type === "coque" && q.Release(), o.AddBody(W.GetID(), e.EActivation_DontActivate));
      const V = 2e3 + y.structures.length;
      (o.SetUserData(W.GetID(), V), (y.masses[V] = 1e6));
      const oe = { corps: W, nom: _, forme: P, u: V, pos: z, rot: x, materiau: O, praticable: N, friction: T };
      return (
        y.structures.push(oe),
        R.set(W.GetID().GetIndexAndSequenceNumber(), oe),
        (oe.entite = C.ajouter({ genre: "structure", nom: _, corps: [W], codes: [V], objet: oe, donnees: { materiau: O } })),
        oe
      );
    }));
  let I = null;
  return (
    (y.rayon = (_, P) => {
      const z = (I ??= {
        rayon: new e.RRayCast(),
        reglages: new e.RayCastSettings(),
        recueil: new e.CastRayClosestHitCollisionCollector(),
        couche: new e.BroadPhaseLayer(0),
        objets: new e.SpecifiedObjectLayerFilter(Cl),
        corps: new e.BodyFilter(),
        formes: new e.ShapeFilter(),
      });
      return (
        (z.large ??= new e.SpecifiedBroadPhaseLayerFilter(z.couche)),
        z.rayon.mOrigin.Set(_[0], _[1], _[2]),
        z.rayon.mDirection.Set(P[0] - _[0], P[1] - _[1], P[2] - _[2]),
        z.recueil.Reset(),
        a.GetNarrowPhaseQuery().CastRay(z.rayon, z.reglages, z.recueil, z.large, z.objets, z.corps, z.formes),
        z.recueil.HadHit() ? ((y.toucheParRayon = R.get(z.recueil.mHit.mBodyID.GetIndexAndSequenceNumber()) || null), z.recueil.mHit.mFraction) : null
      );
    }),
    (y.murs = []),
    (y.creerMur = ({ centre: _, demi: P, cap: z, duree: x = 0.35 }) => {
      const T = y.hauteurSol(_[0], _[2]),
        O = U.axeAngle([0, 1, 0], z),
        N = [_[0], T - P[1] - 0.05, _[2]];
      _ = [_[0], _[1] + T, _[2]];
      const q = new e.BodyCreationSettings(new e.BoxShape(h(...P), 0.03), g(...N), b(O), e.EMotionType_Kinematic, oa);
      q.mFriction = 0.9;
      const k = M(q);
      (o.AddBody(k.GetID(), e.EActivation_Activate), o.SetUserData(k.GetID(), 0));
      const W = { corps: k, centre: _, demi: P, cap: z, rot: O, t: 0, duree: x, depart: N };
      return (
        (W.id = S.publier("mur.cree", { donnees: { centre: [..._], demi: [...P], cap: z } }).id),
        (W.entite = C.ajouter({
          genre: "mur",
          nom: "mur de terre",
          corps: [k],
          codes: [0],
          objet: W,
          lire: () => ({ p: y.lireMur(W), demi: [...P], cap: z }),
          donnees: { centre: [..._], demi: [...P], cap: z },
        })),
        y.murs.push(W),
        W
      );
    }),
    y.avant.push((_) => {
      for (const P of y.murs)
        if (P.t < P.duree) {
          P.t = Math.min(P.duree, P.t + _);
          const z = P.t / P.duree,
            x = 1 - Pt(1 - z, 3),
            T = P.depart[1] + (P.centre[1] - P.depart[1]) * x;
          (o.MoveKinematic(P.corps.GetID(), g(P.centre[0], T, P.centre[2]), b(P.rot), _), z >= 1 && o.SetLinearVelocity(P.corps.GetID(), h(0, 0, 0)));
        }
    }),
    (y.retirerCorps = (_, P, z = {}) => {
      (P &&
        (S.publier("mur.retire", { cause: P.id, donnees: { centre: [...P.centre], ...(z.raison ? { raison: z.raison } : {}) } }),
        C.retirer(P.entite)),
        o.RemoveBody(_.GetID()),
        o.DestroyBody(_.GetID()));
    }),
    (y.lireMur = (_) => {
      const P = _.corps.GetPosition();
      return [P.GetX(), P.GetY(), P.GetZ()];
    }),
    (y.effacerMurs = () => {
      for (const _ of y.murs)
        (S.publier("mur.retire", { cause: _.id, donnees: { centre: [..._.centre] } }),
          C.retirer(_.entite),
          o.RemoveBody(_.corps.GetID()),
          o.DestroyBody(_.corps.GetID()));
      y.murs = [];
    }),
    (y.remettreDecor = () => {
      for (const _ of y.decor) {
        const P = _.corps.GetID();
        (o.SetPositionAndRotation(P, g(..._.depart[0]), b(_.depart[1]), e.EActivation_DontActivate),
          o.SetLinearVelocity(P, h(0, 0, 0)),
          o.SetAngularVelocity(P, h(0, 0, 0)),
          o.DeactivateBody(P));
      }
    }),
    (y.creerProjectile = ({
      pos: _,
      vel: P,
      rayon: z,
      masse: x = 0.2,
      gravite: T = 0,
      groupeLanceur: O = null,
      ignorerLanceur: N = 0.3,
      element: q = null,
    }) => {
      const k = new e.BodyCreationSettings(new e.SphereShape(z), g(..._), b(es), e.EMotionType_Dynamic, oa);
      ((k.mOverrideMassProperties = e.EOverrideMassProperties_CalculateInertia),
        (k.mMassPropertiesOverride.mMass = x),
        (k.mRestitution = 0),
        (k.mFriction = 0.3),
        (k.mLinearDamping = 0),
        (k.mGravityFactor = T),
        (k.mAllowSleeping = !1),
        (k.mMotionQuality = e.EMotionQuality_LinearCast));
      const W = M(k);
      (o.AddBody(W.GetID(), e.EActivation_Activate), o.SetLinearVelocity(W.GetID(), h(...P)), (y.nProjectiles = (y.nProjectiles || 0) + 1));
      const V = 1e3 + (y.nProjectiles % 999);
      (o.SetUserData(W.GetID(), V), (y.masses[V] = x), O !== null && y.ignorer.set(V + ":" + O, y.temps + N));
      const oe = { corps: W, u: V, rayon: z, element: q };
      return (
        (oe.entite = C.ajouter({
          genre: "projectile",
          nom: q,
          corps: [W],
          codes: [V],
          objet: oe,
          lire: () => E(W),
          donnees: { rayon: z, masse: x, element: q, gravite: T },
        })),
        oe
      );
    }),
    (y.retirerProjectile = (_) => {
      (C.retirer(_.entite), delete y.masses[_.u]);
      for (const P of [...y.ignorer.keys()]) P.startsWith(_.u + ":") && y.ignorer.delete(P);
      (o.RemoveBody(_.corps.GetID()), o.DestroyBody(_.corps.GetID()));
    }),
    (y.lireCorps = E),
    (y.lancerObjet = (_, P) => {
      (S.publier("objet.lance", { cible: y.decrire(_.u), donnees: { vitesse: [...P], masse: _.masse } }),
        o.ActivateBody(_.corps.GetID()),
        o.SetLinearVelocity(_.corps.GetID(), h(...P)),
        o.SetAngularVelocity(_.corps.GetID(), h(y.hasard() * 4 - 2, y.hasard() * 4 - 2, y.hasard() * 4 - 2)));
    }),
    (y.lireObjet = (_) => {
      const P = _.corps.GetPosition(),
        z = _.corps.GetRotation();
      return { p: [P.GetX(), P.GetY(), P.GetZ()], r: [z.GetX(), z.GetY(), z.GetZ(), z.GetW()] };
    }),
    y
  );
}
function b5(e, { x: t = 0, z: n = 0, cap: r = 0, groupe: i = 1, nom: s = null, niveau: a = "n16", gabarit: o = null } = {}) {
  const l = ml(o && ms.nouveau ? _3(o) : a),
    u = l.geometrie;
  if (l.nombre > s3) throw new Error("trop de segments pour le codage des corps : " + l.nombre);
  const f = ms.nouveau,
    { Jolt: p, sys: d, bi: c, v3: h, r3: g, qt: b, creerCorps: M } = e,
    y = e.evenements,
    m = new p.GroupFilterTable(u.length);
  for (const [Me, Te] of l.sansContact) m.DisableCollision(Me, Te);
  const S = U.axeAngle([0, 1, 0], r),
    C = (Me) => {
      const Te = U.tourner(S, Me);
      return [Te[0] + t, Te[1], Te[2] + n];
    },
    E = u.map((Me, Te) => {
      const G = Me.forme,
        pe = G.type === "boite" ? new p.BoxShape(h(...G.t), 0.02) : G.type === "sphere" ? new p.SphereShape(G.r) : new p.CapsuleShape(G.h, G.r),
        ve = new p.BodyCreationSettings(pe, g(...C(Me.centre)), b(S), p.EMotionType_Dynamic, oa);
      ((ve.mOverrideMassProperties = p.EOverrideMassProperties_CalculateInertia),
        (ve.mMassPropertiesOverride.mMass = Me.masse),
        (ve.mFriction = Me.nom.startsWith("pied") ? 1.2 : 0.6),
        (ve.mLinearDamping = 0.05),
        (ve.mAngularDamping = 0.6),
        (ve.mAllowSleeping = !1),
        /^(main|avantbras|pied|tibia)/.test(Me.nom) && (ve.mMotionQuality = p.EMotionQuality_LinearCast));
      const X = new p.CollisionGroup(m, i, Te);
      ve.mCollisionGroup = X;
      const re = M(ve);
      return (
        p.destroy(X),
        c.AddBody(re.GetID(), p.EActivation_Activate),
        c.SetUserData(re.GetID(), Li(i, Te)),
        (e.masses[Li(i, Te)] = Me.masse),
        re
      );
    }),
    A = (Me, Te) => {
      const G = Me.mSpringSettings;
      ((G.mMode = p.ESpringMode_StiffnessAndDamping),
        (G.mStiffness = Te * 2.5),
        (G.mDamping = Te * 0.18),
        Me.set_mMinTorqueLimit(-Te),
        Me.set_mMaxTorqueLimit(Te));
    },
    D = u.map((Me, Te) => {
      if (!Me.art) return null;
      const G = Me.art,
        pe = C(G.point),
        ve = U.tourner(S, G.axe),
        X = f && tu(Me);
      let re;
      if (G.type === "charniere") {
        const F = new p.HingeConstraintSettings();
        ((F.mSpace = p.EConstraintSpace_WorldSpace), (F.mPoint1 = F.mPoint2 = g(...pe)), (F.mHingeAxis1 = F.mHingeAxis2 = h(...ve)));
        const J = U.tourner(S, [0, -1, 0]);
        ((F.mNormalAxis1 = F.mNormalAxis2 = h(...J)),
          (F.mLimitsMin = (X || G).min * qa),
          (F.mLimitsMax = (X || G).max * qa),
          (F.mMaxFrictionTorque = 2),
          (re = p.castObject(F.Create(E[Me.iParent], E[Te]), p.HingeConstraint)),
          p.destroy(F),
          A(re.GetMotorSettings(), G.couple),
          re.SetMotorState(p.EMotorState_Position));
      } else {
        const F = new p.SwingTwistConstraintSettings();
        ((F.mSpace = p.EConstraintSpace_WorldSpace), (F.mPosition1 = F.mPosition2 = g(...pe)), (F.mTwistAxis1 = F.mTwistAxis2 = h(...ve)));
        const J = Math.abs(G.axe[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0],
          ge = U.tourner(S, J);
        if (
          ((F.mPlaneAxis1 = F.mPlaneAxis2 = h(...ge)),
          (F.mNormalHalfConeAngle = G.cone * qa),
          (F.mPlaneHalfConeAngle = G.cone * qa),
          (F.mTwistMinAngle = -G.torsion * qa),
          (F.mTwistMaxAngle = G.torsion * qa),
          X)
        ) {
          const Se = (Re) => h(...U.tourner(S, U.tourner(X.centre, Re)));
          ((F.mTwistAxis1 = Se(G.axe)),
            (F.mPlaneAxis1 = Se(J)),
            (F.mNormalHalfConeAngle = X.demiPlan),
            (F.mPlaneHalfConeAngle = X.demiNormale),
            (F.mTwistMinAngle = X.torsion[0]),
            (F.mTwistMaxAngle = X.torsion[1]));
        }
        ((F.mMaxFrictionTorque = 2), (re = p.castObject(F.Create(E[Me.iParent], E[Te]), p.SwingTwistConstraint)), p.destroy(F));
        for (const Se of [re.GetSwingMotorSettings(), re.GetTwistMotorSettings()]) A(Se, G.couple);
        (re.SetSwingMotorState(p.EMotorState_Position), re.SetTwistMotorState(p.EMotorState_Position));
      }
      return (d.AddConstraint(re), re);
    }),
    v = {
      corps: E,
      arts: D,
      cap: r,
      rotCap: S,
      equilibre: !0,
      tonus: 1,
      debout: !0,
      anatomie: l,
      pose: u.map((Me, Te) => (Te === 0 ? S.slice() : es.slice())),
    };
  (o && f && ((v.gabarit = o), (v.taille = u[3].centre[1] + u[3].forme.r)),
    (v.cible = v.pose.map((Me) => Me.slice())),
    e.mouvement.equiper(v),
    (v.lire = () =>
      u.map((Me, Te) => {
        const G = E[Te],
          pe = G.GetPosition(),
          ve = G.GetRotation();
        return { p: [pe.GetX(), pe.GetY(), pe.GetZ()], r: [ve.GetX(), ve.GetY(), ve.GetZ(), ve.GetW()] };
      })),
    (v.viserPose = (Me) => {
      v.pose = Me.map((Te) => Te.slice());
      for (const Te of E) c.ActivateBody(Te.GetID());
    }));
  const L = () => {
    u.forEach((Me, Te) => {
      const G = D[Te];
      if (!G) return;
      const pe = v.cible[Te];
      if (Me.art.type === "charniere") {
        const ve = f ? tu(Me) : Me.art;
        G.SetTargetAngle(Math.max(ve.min * qa, Math.min(ve.max * qa, Tg(pe, Me.art.axe))));
      } else G.SetTargetOrientationBS(b(pe));
    });
  };
  ((v.vitesse = 1), (v.elan = {}), (v.groupe = i), (v.forceArt = {}), (v.renfort = {}), (v.mou = {}));
  let w = 1,
    R = 0;
  ((v.sonne = {}),
    (v.relacherSousLeChoc = (Me, Te) => {
      for (const G of Me) Te >= 1 ? delete v.sonne[G] : (v.sonne[G] = Math.min(v.sonne[G] ?? 1, Te));
      N(Me);
    }),
    (v.rassembler = (Me) => {
      Me !== R && ((R = Me), N());
    }),
    (v.assouplir = (Me) => {
      Me !== w && ((w = Me), N());
    }));
  const I = (Me) =>
      Math.max(
        0.001,
        Math.max(v.tonus, R) *
          w *
          (v.sonne[Me] ?? 1) *
          (v.forceArt[Me] ?? 1) *
          (f ? 1 : (v.renfort[Me] ?? 1)) *
          (v.energie ? v.energie.muscle(Me) : 1),
      ),
    _ = f ? P3(v, u, I) : null,
    P = {},
    z = {};
  let x = {},
    T = {};
  const O = () => {
      const Me = v.lire(),
        Te = E.map((G) => {
          const pe = G.GetAngularVelocity();
          return [pe.GetX(), pe.GetY(), pe.GetZ()];
        });
      for (let G = 0; G < u.length; G++) {
        const pe = u[G].art,
          ve = D[G],
          X = u[G].iParent;
        if (!pe) continue;
        const re = U.mul(U.inv(Me[X].r), Me[G].r),
          { angles: F, vitesses: J } = $h(re, Me[G].r, Te[G], Te[X]),
          ge = (z[G] ??= {}),
          Se = (P[G] ?? 1) * (v.mou[G] ?? 1) * Math.max(0.02, 1 - (x[G] ?? 0));
        if (v.mouv?.plan) {
          const Mt = pe.couple * I(G) * Se,
            ht = pe.couple * I(G);
          for (const [_t, Et] of pe.type === "charniere"
            ? [["c", ve.GetMotorSettings()]]
            : [
                ["s", ve.GetSwingMotorSettings()],
                ["t", ve.GetTwistMotorSettings()],
              ])
            (A(Et, ht), Et.set_mMinTorqueLimit(-Mt), Et.set_mMaxTorqueLimit(Mt), (ge[_t] = null));
          continue;
        }
        const Re = _.moyen(G) * I(G) * tb * Se,
          Ve = (Mt, ht, _t, Et) => {
            const mt = (ge[Mt] ??= [0, 0, 0]);
            if (Math.abs(mt[0] - Re) > 0.01 * Re) {
              mt[0] = Re;
              const Ct = ht.mSpringSettings;
              ((Ct.mMode = p.ESpringMode_StiffnessAndDamping), (Ct.mStiffness = Re), (Ct.mDamping = Re * d0));
            }
            (Math.abs(mt[1] - _t) > 0.01 * _t || Math.abs(mt[2] - Et) > 0.01 * Et) &&
              ((mt[1] = _t), (mt[2] = Et), ht.set_mMinTorqueLimit(-_t), ht.set_mMaxTorqueLimit(Et));
          };
        if (pe.type === "charniere") {
          const Mt = [0, 1, 2].find((ht) => pe.axe[ht]);
          Ve("c", ve.GetMotorSettings(), _.capacite(G, Mt, -1, F[Mt], J[Mt]) * Se, _.capacite(G, Mt, 1, F[Mt], J[Mt]) * Se);
          continue;
        }
        const et = U.versVecteur(U.mul(U.inv(re), v.cible[G])),
          tt = [0, 1, 2].map((Mt) => Re * (et[Mt] - d0 * J[Mt])),
          rt = [0, 1, 2].find((Mt) => Math.abs(pe.axe[Mt]) > 0.9),
          ut = [0, 1, 2].filter((Mt) => Mt !== rt),
          dt = Math.hypot(tt[ut[0]], tt[ut[1]]),
          it = dt > 1e-6 ? tt.map((Mt) => Mt / dt) : [0, 0, 0].map((Mt, ht) => (ht === ut[0] ? 1 : 0)),
          st = _.selon(G, it, F, J, ut) * Se,
          gt = _.capacite(G, rt, Math.sign(tt[rt]) || 1, F[rt], J[rt]) * Se;
        (Ve("s", ve.GetSwingMotorSettings(), st, st), Ve("t", ve.GetTwistMotorSettings(), gt, gt));
      }
    },
    N = (Me = u.map((Te, G) => G)) => {
      if (f) {
        O();
        for (const Te of E) c.ActivateBody(Te.GetID());
        return;
      }
      for (const Te of Me) {
        const G = u[Te].art,
          pe = D[Te];
        if (!G) continue;
        const ve = Math.max(0.001, Math.max(v.tonus, R) * w * (v.sonne[Te] ?? 1) * (v.forceArt[Te] ?? 1) * (v.renfort[Te] ?? 1)),
          X = G.type === "charniere" ? [pe.GetMotorSettings()] : [pe.GetSwingMotorSettings(), pe.GetTwistMotorSettings()];
        for (const re of X) A(re, G.couple * ve);
      }
      for (const Te of E) c.ActivateBody(Te.GetID());
    };
  (f &&
    (v.raideurAuChoc = (Me, Te) => {
      if (!u[Me].art) return 0;
      const G = Math.min(1, 0.3 + 0.35 * Math.max(0, (v.elan[Me] ?? 1) - 1) + 0.7 * (T[Me] ?? 0)),
        pe = _.moyen(Me) * I(Me) * tb * G;
      return pe * d0 * Te + pe * Te * Te;
    }),
    (v.renforcer = (Me, Te) => {
      for (const G of Me) v.renfort[G] = Te;
      N(Me);
    }),
    (v.affaiblir = (Me, Te) => {
      for (const G of Me) v.forceArt[G] = Te;
      N(Me);
    }),
    (v.saisir = (Me, Te, G) => {
      v.tenu && v.lacher();
      const pe = E[Me].GetPosition(),
        ve = g(pe.GetX(), pe.GetY(), pe.GetZ()),
        X = new p.PointConstraintSettings();
      ((X.mSpace = p.EConstraintSpace_WorldSpace), (X.mPoint1 = ve), (X.mPoint2 = ve));
      const re = X.Create(E[Me], Te.corps[G]);
      (p.destroy(X),
        d.AddConstraint(re),
        (v.tenu = { c: re, autre: Te, iPartie: G, iMain: Me }),
        (v.tenu.id = y.publier("prise", { source: e.decrire(Li(i, Me)), cible: e.decrire(Li(Te.groupe, G)), donnees: { genre: "corps" } }).id));
    }),
    (v.prendreObjet = (Me, Te) => {
      (v.tenu && v.lacher(), c.ActivateBody(Te.corps.GetID()));
      const G = new p.FixedConstraintSettings();
      G.mAutoDetectPoint = !0;
      const pe = G.Create(E[Me], Te.corps);
      (p.destroy(G),
        d.AddConstraint(pe),
        (v.tenu = { c: pe, objet: Te, iMain: Me }),
        (v.tenu.id = y.publier("prise", { source: e.decrire(Li(i, Me)), cible: e.decrire(Te.u), donnees: { genre: "objet", masse: Te.masse } }).id),
        e.ignorer.set(Te.u + ":" + i, 1 / 0));
    }),
    (v.desequilibrer = (Me) => {
      f ? (v.surpris = Math.max(v.surpris || 0, v.reflexes ?? 0.18)) : (v.horsEquilibre = Math.max(v.horsEquilibre || 0, Me));
    }),
    (v.lacher = () => {
      v.tenu &&
        (d.RemoveConstraint(v.tenu.c),
        y.publier("lacher", {
          source: e.decrire(Li(i, v.tenu.iMain)),
          cible: v.tenu.objet ? e.decrire(v.tenu.objet.u) : e.decrire(Li(v.tenu.autre.groupe, v.tenu.iPartie)),
          cause: v.tenu.id,
        }),
        v.tenu.objet && e.ignorer.set(v.tenu.objet.u + ":" + i, e.temps + 0.45),
        (v.tenu = null));
    }));
  const q = { arme: 0.12, fin: 0.52, recule: 0.7, avance: 0.8, vif: 2.2, part: 0, hanches: 0.9, serre: 0.12, large: 0.45, mini: 0.5 },
    k = { t: -1, sens: 0, plus: 0 },
    W = (Me) => {
      const Te = Ee(Q),
        G = Ee(se),
        pe = Math.hypot(Te[0] - G[0], Te[2] - G[2]);
      ((k.t = 0), (k.sens = (Me === "d" ? 1 : -1) * Math.max(q.mini, Math.min(1, (pe - q.serre) / (q.large - q.serre)))));
    },
    V = () => v.mouv && v.mouv.genre !== "baisse",
    oe = (Me) => {
      k.t >= 0 && (k.t += Me) > q.fin + k.plus && (k.t = -1);
      const Te = k.t < q.arme + k.plus ? -q.recule : q.avance,
        G = f && k.t >= 0 ? { bassin: k.t > q.part ? q.hanches : 0, ventre: 0.3 * Te, torse: 0.7 * Te } : null,
        pe = f && !V() ? v.gestes?.avant(Me) : null;
      (u.forEach((ve, X) => {
        const re = v.reflexe?.[X],
          F = G?.[ve.nom];
        if (pe?.[X] && !re) {
          v.cible[X] = pe[X];
          return;
        }
        v.cible[X] = U.versAuPlus(
          v.cible[X],
          F ? U.mul(U.axeAngle([0, 1, 0], F * k.sens), re || v.pose[X]) : re || v.pose[X],
          (ve.vitesseGeste || 6) * v.vitesse * (F ? q.vif : re ? v.reflexeVif : v.elan[X] || 1) * Me,
        );
      }),
        L());
    };
  v.regler = ({ tonus: Me = v.tonus, equilibre: Te = v.equilibre } = {}) => {
    const G = Math.abs(Me - v.tonus) > 0.001;
    ((v.tonus = Me), (v.equilibre = Te), G && N());
  };
  const j = M(new p.BodyCreationSettings(new p.SphereShape(0.05), g(t, -3, n), b(es), p.EMotionType_Static, Cl));
  c.AddBody(j.GetID(), p.EActivation_DontActivate);
  const te = new p.SixDOFConstraintSettings();
  ((te.mSpace = p.EConstraintSpace_WorldSpace),
    (te.mPosition1 = te.mPosition2 = g(...C(u[0].centre))),
    (te.mAxisX1 = te.mAxisX2 = h(1, 0, 0)),
    (te.mAxisY1 = te.mAxisY2 = h(0, 1, 0)));
  const Z = ["TranslationX", "TranslationY", "TranslationZ", "RotationX", "RotationY", "RotationZ"].map(
    (Me) => p["SixDOFConstraintSettings_EAxis_" + Me],
  );
  for (const Me of Z) te.MakeFreeAxis(Me);
  const me = p.castObject(te.Create(j, E[0]), p.SixDOFConstraint);
  (p.destroy(te), d.AddConstraint(me));
  const B = Z.slice(3),
    Y = (Me) => {
      for (const Te of B) {
        const G = me.GetMotorSettings(Te),
          pe = G.mSpringSettings;
        ((pe.mMode = p.ESpringMode_StiffnessAndDamping),
          (pe.mStiffness = 1800),
          (pe.mDamping = 750),
          G.set_mMinTorqueLimit(-Me),
          G.set_mMaxTorqueLimit(Me),
          me.SetMotorState(Te, Me > 0 ? p.EMotorState_Position : p.EMotorState_Off));
      }
    };
  let H = -1;
  const K = (Me) => {
      Math.abs(Me - H) > 1 && (Y(Me), (H = Me));
    },
    ne = new p.Vec3(0, 0, 0),
    Q = l.indice("pied_g"),
    se = l.indice("pied_d"),
    he = u.reduce((Me, Te) => Me + Te.masse, 0);
  v.decalage = [0, -0.04];
  const Ee = (Me) => {
      const Te = E[Me].GetPosition();
      return [Te.GetX(), Te.GetY(), Te.GetZ()];
    },
    Ae = (Me) => {
      const Te = E[Me].GetLinearVelocity();
      return [Te.GetX(), Te.GetY(), Te.GetZ()];
    },
    le = (Me) => l.chaine("jambe_" + Me),
    Pe = (Me, Te, G = le(Me)) => {
      if (f) {
        for (const pe of G) P[pe] = Te;
        return;
      }
      for (const pe of G) {
        const ve = u[pe].art,
          X = D[pe],
          re = ve.couple * Te * Math.max(0.001, v.tonus, R),
          F = ve.type === "charniere" ? [X.GetMotorSettings()] : [X.GetSwingMotorSettings(), X.GetTwistMotorSettings()];
        for (const J of F) (J.set_mMinTorqueLimit(-re), J.set_mMaxTorqueLimit(re));
      }
    },
    ke = (Me, Te) => {
      const G = Te ? p.EMotorState_Position : p.EMotorState_Off;
      for (const pe of le(Me).slice(0, 2))
        u[pe].art.type === "charniere" ? D[pe].SetMotorState(G) : (D[pe].SetSwingMotorState(G), D[pe].SetTwistMotorState(G));
    },
    de = 0.12,
    Oe = 0.15,
    ye = 0.3,
    Le = (Me, Te) =>
      y.publier("marche.debut", { source: { genre: "mannequin", entite: v.entite?.id, perso: v.nom }, donnees: { dest: Me, course: Te } }).id,
    ee = (Me) => {
      const Te = v.suiteId,
        G = v.suite?.slice(0, 2) ?? null;
      ((v.suite = null),
        (v.suiteId = null),
        Te &&
          y.publier("marche.fin", {
            source: { genre: "mannequin", entite: v.entite?.id, perso: v.nom },
            cause: Te,
            donnees: { raison: Me, dest: G },
          }));
    };
  v.suspendreMarche = (Me) => {
    const Te = v.marche,
      G = Te?.id ?? null,
      pe = Ee(0);
    if (Te?.nFinal && Math.hypot(Te.dest[0] - pe[0], Te.dest[1] - pe[2]) < Ce) {
      De("arrivee");
      return;
    }
    (De("arretee", !0), (v.suite = Me), (v.suiteId = G));
  };
  const Ce = 0.5;
  v.allerVers = (Me, Te, { course: G = !1, droit: pe = !1, par: ve = null, reprise: X = !1 } = {}) => {
    if (v.mouv?.versCourse && v.marche === v.mouv.versCourse) {
      const it = v.marche;
      (y.publier("marche.fin", {
        source: { genre: "mannequin", entite: v.entite?.id, perso: v.nom },
        cause: it.id,
        donnees: { raison: "remplacee", dest: it.dest },
      }),
        (it.dest = [Me, Te]),
        (it.rediriger = { course: G, droit: pe, par: ve }),
        (it.id = y.publier("marche.debut", {
          source: { genre: "mannequin", entite: v.entite?.id, perso: v.nom },
          donnees: { dest: [Me, Te], course: G },
        }).id));
      return;
    }
    const re = {};
    for (const it of ["g", "d"]) for (const st of le(it)) re[st] = v.pose[st].slice();
    const F = (v.marche || v.frein)?.course,
      J = v.marche?.saut;
    De("remplacee");
    const ge = Ee(0),
      Se = ve && (e.trouverChemin?.([ge[0], ge[2]], ve, v, G ? Oe : de) || [ve]),
      Re = ve || pe ? Oe : ye,
      Ve = ve && [ve[0] - ge[0], ve[1] - ge[2]],
      et = ve && [Me - ve[0], Te - ve[1]],
      tt = ve && Se.length === 1 && Ve[0] * et[0] + Ve[1] * et[1] > 0.9999 * Math.hypot(...Ve) * Math.hypot(...et);
    if ((X || ee("remplacee"), f && v.frein?.surpris && !v.frein.installe && v.debout)) {
      ((v.suite = [Me, Te, { course: G, droit: pe, par: ve }]), (v.suiteId ??= Le([Me, Te], G)));
      return;
    }
    v.suite = null;
    const rt = v.frein;
    v.frein = null;
    const ut = f && G && rt?.f && !rt.course,
      dt = (!G || ut) && rt?.f ? { f: rt.f, v: rt.v, vm: rt.vm, cap: rt.cap } : {};
    (dt.f && (dt.f.but = dt.f.but?.fixe ? null : dt.f.but),
      (v.marche = {
        ...dt,
        dest: [Me, Te],
        jambes: re,
        chemin: ve && !tt ? [...Se, [Me, Te]] : (!pe && e.trouverChemin?.([ge[0], ge[2]], [Me, Te], v, G ? Re : de)) || [[Me, Te]],
        k: 0,
        sol: dt.f ? rt.sol : Ie(ge[0], ge[2]),
        essais: 0,
        attend: (v.debout === !1 && v.equilibre) || (!rt && (Ge(ut) || !!v.gestes?.courbe)),
        ...(v.debout !== !1 && !rt && Ge(ut) ? { pose: !0 } : {}),
        course: G && !ut ? Bt.debutCourse() : null,
        ...(ut ? { suspendue: !0 } : {}),
      }),
      F && !J && Bt.enchainer(v.marche, F, G),
      (v.marche.id = X && v.suiteId ? v.suiteId : Le([Me, Te], G)),
      (v.suiteId = null));
  };
  const De = (Me, Te = !1) => {
    if (!v.marche) return;
    const G = v.marche;
    v.marche = null;
    const pe = Ae(0),
      ve = Math.hypot(pe[0], pe[2]),
      X = Ee(0);
    ((Me === "arretee" || Me === "remplacee") &&
      v.debout &&
      !v.foulee?.etat &&
      !v.mouv?.versCourse &&
      (G.f || ve > 0.45) &&
      (v.frein = {
        ...G,
        frein: !0,
        nFinal: 0,
        pres: !1,
        installe: !1,
        t: 0,
        chemin: [[X[0] + pe[0] * (G.course ? 1 : 0.28), X[2] + pe[2] * (G.course ? 1 : 0.28)]],
        k: 0,
        tourne: !1,
      }),
      Te ||
        y.publier("marche.fin", {
          source: { genre: "mannequin", entite: v.entite?.id, perso: v.nom },
          cause: G.id,
          donnees: { raison: Me, dest: G.dest },
        }));
  };
  ((v.finirMarche = (Me) => De(Me)),
    (v.arreter = () => {
      (ee("arretee"), De("arretee"));
    }),
    (v.continuerToutDroit = () => {
      if (!v.marche) return;
      const Me = Ae(0),
        Te = Ee(0),
        G = Math.hypot(Me[0], Me[2]);
      if (G < 0.3) {
        v.arreter();
        return;
      }
      const pe = [Te[0] + (Me[0] / G) * 30, Te[2] + (Me[2] / G) * 30],
        ve = v.marche;
      Object.assign(ve, { dest: pe, chemin: [pe], k: 0, essais: 3, nFinal: 0, pres: !1, meilleur: void 0, ecoule: 0 });
    }));
  const qe = { g: u[l.indice("cuisse_g")].art.point, d: u[l.indice("cuisse_d")].art.point },
    $e = l.longueurs.cuisse,
    ae = l.longueurs.tibia;
  v.allure = { vitesse: 1.34, mise: 2.2 };
  const $ = o && f ? u[Q].forme.t[1] : 0.035,
    be = o && f ? [0, u[Q].art.point[1] - u[Q].centre[1], u[Q].art.point[2] - u[Q].centre[2]] : [0, 0.045, -0.05],
    Ie = (Me, Te) => {
      const G = e.hauteurSol(Me, Te),
        pe = v.energie ? v.energie.surface(Me, Te) : null;
      return pe !== null && pe > G ? pe : G;
    };
  v.hauteurMarche = 0.97;
  const Ge = (Me) => f && !Me && !v.frein && !v.mouv && Math.max(pt.semelle(Q), pt.semelle(se)) > 0.06,
    We = () => (f && v.marche?.attend ? v.frein : v.marche || v.frein),
    Je = (Me, Te, G) => {
      const pe = U.mul(U.axeAngle([0, 1, 0], G), U.axeAngle([1, 0, 0], Te)),
        ve = U.tourner(pe, be);
      return { A: Me.map((X, re) => X + ve[re]), R: pe };
    },
    ze = (Me, Te, G) => {
      const pe = Ee(0),
        ve = U.tourner(Te, [qe[Me][0], qe[Me][1] - u[0].centre[1], qe[Me][2]]);
      return [pe[0] + ve[0], G + ve[1], pe[2] + ve[2]];
    },
    je = (Me, Te, G, pe, ve = 0, X = at(G)) => {
      const re = ze(Me, G, pe),
        { A: F } = Je(Te, ve, X);
      return Math.hypot(F[0] - re[0], F[1] - re[1], F[2] - re[2]) - ($e + ae - 0.012);
    },
    nt = (Me, Te, G, pe = Ee(0)[1], ve = 0, X = at(G)) => {
      const re = ze(Me, G, pe),
        F = at(G),
        J = [Math.sin(F), 0, Math.cos(F)],
        { A: ge, R: Se } = Je(Te, ve, X);
      let Re = [ge[0] - re[0], ge[1] - re[1], ge[2] - re[2]],
        Ve = Math.hypot(...Re);
      Ve = Math.max(0.2, Math.min($e + ae - 0.005, Ve));
      const et = Re.map((Ut) => Ut / Math.hypot(...Re)),
        tt = Math.acos(Math.max(-1, Math.min(1, ($e * $e + Ve * Ve - ae * ae) / (2 * $e * Ve)))),
        rt = Math.PI - Math.acos(Math.max(-1, Math.min(1, ($e * $e + ae * ae - Ve * Ve) / (2 * $e * ae))));
      let ut = [et[1] * J[2] - et[2] * J[1], et[2] * J[0] - et[0] * J[2], et[0] * J[1] - et[1] * J[0]];
      const dt = Math.hypot(...ut) || 1;
      ut = ut.map((Ut) => Ut / dt);
      const it = U.tourner(U.axeAngle(ut, tt), et),
        st = U.tourner(U.inv(G), it),
        gt = [0, -1, 0],
        Mt = gt[0] * st[0] + gt[1] * st[1] + gt[2] * st[2];
      let ht = [gt[1] * st[2] - gt[2] * st[1], gt[2] * st[0] - gt[0] * st[2], gt[0] * st[1] - gt[1] * st[0]];
      const _t = Math.hypot(...ht);
      ht = _t < 1e-6 ? [1, 0, 0] : ht.map((Ut) => Ut / _t);
      const Et = U.axeAngle(ht, Math.acos(Math.max(-1, Math.min(1, Mt)))),
        mt = U.axeAngle([1, 0, 0], rt),
        Ct = U.mul(U.inv(U.mul(U.mul(G, Et), mt)), Se),
        [St, Rt, Ot] = le(Me);
      ((v.cible[St] = Et), (v.cible[Rt] = mt), (v.cible[Ot] = Ct));
    },
    xe = (Me) => {
      const Te = {};
      for (const G of ["g", "d"]) {
        let pe = es,
          ve = [0, 0, 0],
          X = u[0].centre;
        for (const re of le(G)) {
          const F = u[re].art.point;
          ((ve = ve.map(
            (J, ge) =>
              J +
              U.tourner(
                pe,
                F.map((Se, Re) => Se - X[Re]),
              )[ge],
          )),
            (pe = U.mul(pe, Me[re])),
            (ve = ve.map(
              (J, ge) =>
                J +
                U.tourner(
                  pe,
                  u[re].centre.map((Se, Re) => Se - F[Re]),
                )[ge],
            )),
            (X = u[re].centre));
        }
        Te[G] = [ve[0], ve[2]];
      }
      if (f) {
        const G = [0, 1].map((pe) => (Te.g[pe] + Te.d[pe]) / 2);
        for (const pe of ["g", "d"]) Te[pe] = Te[pe].map((ve, X) => ve - G[X]);
      }
      return Te;
    },
    Ye = (Me, Te, G = 0.35) => {
      for (; Me.k < Me.chemin.length - 1 && Math.hypot(Me.chemin[Me.k][0] - Te[0], Me.chemin[Me.k][1] - Te[2]) < G;) Me.k++;
      const pe = Me.chemin[Me.k];
      let ve = Math.hypot(pe[0] - Te[0], pe[1] - Te[2]);
      for (let X = Me.k; X < Me.chemin.length - 1; X++)
        ve += Math.hypot(Me.chemin[X + 1][0] - Me.chemin[X][0], Me.chemin[X + 1][1] - Me.chemin[X][1]);
      return ((Me.reste = ve), pe);
    },
    ce = (Me, Te, G) => {
      const pe = [-0.155, 0, 0.155].flatMap((ve) => [-0.055, 0.055].map((X) => Ie(Me + G[0] * ve + G[1] * X, Te + G[1] * ve - G[0] * X)));
      return (
        Math.max(...pe) - Math.min(...pe) < 0.08 ||
        (Math.abs(pe[0] + pe[4] - 2 * pe[2]) < 0.05 && Math.abs(pe[1] + pe[5] - 2 * pe[3]) < 0.05 && Math.abs(pe[4] - pe[0]) < 0.17)
      );
    },
    _e = (Me, Te, G, pe = null) => {
      const ve = (re) => {
        const F = Me + G[0] * re,
          J = Te + G[1] * re,
          ge = [-0.155, 0, 0.155].flatMap((Se) => [-0.055, 0.055].map((Re) => Ie(F + G[0] * Se + G[1] * Re, J + G[1] * Se - G[0] * Re)));
        return (
          Math.max(...ge) - Math.min(...ge) < 0.08 ||
          (Math.abs(ge[0] + ge[4] - 2 * ge[2]) < 0.05 && Math.abs(ge[1] + ge[5] - 2 * ge[3]) < 0.05 && Math.abs(ge[4] - ge[0]) < 0.17)
        );
      };
      let X = null;
      for (let re = 0; re <= 16; re++)
        for (const F of re ? [re * 0.03, -re * 0.03] : [0]) {
          if (!ve(F)) continue;
          let J = Math.abs(F);
          if (!J) return [Me, Te];
          if (pe) {
            const ge = Me + G[0] * F,
              Se = Te + G[1] * F,
              Re = (ge - pe.x) * G[0] + (Se - pe.z) * G[1],
              Ve = Math.abs(Ie(ge, Se) - pe.y);
            J += 3 * Math.max(0, Re - (Ve > 0.06 ? 0.58 : 0.8)) + (Ve > 0.25 ? 1 : 0);
          }
          (!X || J < X.c - 1e-6) && (X = { c: J, d: F });
        }
      return X ? [Me + G[0] * X.d, Te + G[1] * X.d] : [Me, Te];
    },
    ue = (Me, Te) => Math.atan2(Math.sin(Me - Te), Math.cos(Me - Te)),
    we = () => {
      const Me = [Q, se].map((Te) => {
        const G = E[Te].GetRotation(),
          pe = U.tourner([G.GetX(), G.GetY(), G.GetZ(), G.GetW()], [0, 0, 1]);
        return [pe[0], pe[2]];
      });
      return Math.atan2(Me[0][0] + Me[1][0], Me[0][1] + Me[1][1]);
    };
  v.capPieds = we;
  const Qe = 0.23,
    Ze = 0.05,
    He = 3,
    fe = { seuil: 0.5, etape: 0.85, vise: 0.2 },
    Xe = (Me) => {
      const Te = we();
      return Te + Math.max(-fe.etape, Math.min(fe.etape, ue(Me, Te)));
    },
    Ue = () => {
      const Me = pt.centre(),
        Te = at(v.pose[0]),
        G = {};
      for (const pe of ["g", "d"]) for (const ve of le(pe)) G[ve] = v.pose[ve].slice();
      v.frein = {
        frein: !0,
        installe: !0,
        pivote: !0,
        capEtape: Xe(Te),
        t: 0,
        jambes: G,
        dest: [Me[0], Me[2]],
        chemin: [[Me[0], Me[2]]],
        k: 0,
        sol: Ie(Me[0], Me[2]),
        essais: 3,
        tourne: !1,
        course: null,
      };
    };
  v.placer = (Me, Te, G) => {
    const pe = Ee(0),
      ve = {};
    for (const re of ["g", "d"]) for (const F of le(re)) ve[F] = v.pose[F].slice();
    v.marche && De("remplacee");
    const X = U.tourner(v.pose[0], [0, 0, 1]);
    ((v.pose[0] = U.mul(U.axeAngle([0, 1, 0], G - Math.atan2(X[0], X[2])), v.pose[0])),
      (v.frein = {
        frein: !0,
        installe: !0,
        pivote: !0,
        capEtape: Xe(G),
        t: 0,
        jambes: ve,
        dest: [Me, Te],
        chemin: [[Me, Te]],
        k: 0,
        sol: Ie(pe[0], pe[2]),
        essais: 3,
        tourne: !1,
        course: null,
      }));
  };
  const Fe = (Me, Te) => {
      const G = We();
      if ((G.frein && (G.t += Me), f && G.face !== void 0 && !G.frein && (G.pres || G.nFinal))) {
        const Ve = ue(G.face, at(v.pose[0]));
        v.pose[0] = U.mul(U.axeAngle([0, 1, 0], Math.max(-He * Me, Math.min(He * Me, Ve))), v.pose[0]);
      }
      const pe = G.frein && !G.installe,
        ve = Ee(0),
        X = Ae(0),
        re = Math.hypot(X[0], X[2]),
        F = G.pivote ? G.capEtape : at(v.pose[0]);
      if (f && pe && G.pose && re < 0.45 && Math.max(pt.semelle(Q), pt.semelle(se)) < 0.02) {
        const Ve = pt.centre(),
          et = pt.vitesseCentre(),
          tt = Math.sqrt(9.81 / 0.93);
        if (yt.deborde(Ve[0] + et[0] / tt, Ve[2] + et[2] / tt) === 0 && yt.aise(at(Te))) return ((v.frein = null), !1);
      }
      if (pe && G.pose && (re < 0.3 || G.t > 2.5) && !(f && G.t < 2.5 && Math.max(pt.semelle(Q), pt.semelle(se)) > 0.02)) {
        if (!G.replacer) return ((v.frein = null), !1);
        ((G.dest = [ve[0] + X[0] * 0.2, ve[2] + X[2] * 0.2]),
          Object.assign(G, { installe: !0, chemin: [G.dest], k: 0, ecoule: 0, meilleur: void 0 }));
      }
      const J = (Ve) => {
          const [et, tt] = (G.pieds ??= xe(G.jambes))[Ve],
            rt = G.chemin.at(-1);
          return [rt[0] + Math.cos(F) * et + Math.sin(F) * tt, rt[1] - Math.sin(F) * et + Math.cos(F) * tt];
        },
        ge = (Ve) => {
          for (const et of ["g", "d"]) for (const tt of le(et)) v.pose[tt] = (Ve ? Ve[tt] : es).slice();
        },
        Se = G.f,
        Re = G.frein ? G.installe : !0;
      if ((pe || ge(G.nFinal ? G.jambes : null), Re)) {
        if (
          ((G.meilleur === void 0 || (G.reste ?? 9) < G.meilleur - 0.05) && ((G.meilleur = G.reste), (G.ecoule = 0)),
          f && !G.frein && G.cap !== void 0 && !G.nFinal)
        ) {
          const Ve = G.chemin[G.k],
            et = Math.abs(ue(Math.atan2(Ve[0] - ve[0], Ve[1] - ve[2]), G.cap));
          (G.tourMini === void 0 || et < G.tourMini - 0.15) && ((G.tourMini = et), (G.ecoule = 0));
        }
        if (!G.frein && !G.nFinal && G.ecoule > 1.6 && G.essais < 3 && e.trouverChemin)
          (G.essais++,
            (G.ecoule = 0),
            (G.meilleur = void 0),
            (G.chemin = e.trouverChemin([ve[0], ve[2]], G.dest, v, G.course || G.suspendue ? ye : de)),
            (G.k = 0));
        else if (G.ecoule > (G.nFinal ? 3.5 : 2.2) + (G.aCouru ? 1.5 : 0)) return (ge(G.jambes), G.frein ? (v.frein = null) : De("bloquee"), !1);
        if (!Se || Se.t === 0) {
          const Ve = (dt) => {
              const it = Ee(dt === "g" ? Q : se),
                st = J(dt);
              return Math.hypot(it[0] - st[0], it[2] - st[1]);
            },
            et = (dt) => {
              const it = J(dt.libre),
                st = J(dt.appui),
                gt = Ee(dt.appui === "g" ? Q : se);
              return Math.hypot(it[0] - gt[0], it[1] - gt[2]) < Math.max(0.42, Math.hypot(it[0] - st[0], it[1] - st[1]) + 0.12);
            },
            tt = () => {
              const dt = pt.centre(),
                it = pt.vitesseCentre(),
                st = Math.sqrt(9.81 / 0.93),
                gt = G.chemin.at(-1),
                Mt = Ee(Q),
                ht = Ee(se);
              return (
                Math.hypot((Mt[0] + ht[0]) / 2 - gt[0], (Mt[2] + ht[2]) / 2 - gt[1]) < Qe + 0.02 * Math.max(0, G.nFinal - 2) &&
                Math.max(pt.semelle(Q), pt.semelle(se)) < 0.03 &&
                yt.deborde(dt[0] + it[0] / st, dt[2] + it[2] / st) === 0 &&
                yt.aise(F)
              );
            },
            rt =
              f && Se && !G.frein
                ? (() => {
                    const dt = pt.centre(),
                      it = pt.vitesseCentre(),
                      st = Math.sqrt(9.81 / 0.93);
                    return yt.deborde(dt[0] + it[0] / st, dt[2] + it[2] / st);
                  })()
                : 0;
          (rt > Ze && G.nFinal && (G.reprises = (G.reprises || 0) + 1) < 5 && (G.nFinal = 0), Ye(G, ve));
          const ut = G.k >= G.chemin.length - 1 && (G.nFinal || (G.reste < 0.45 && re < 0.5 && rt <= Ze && (!Se || et(Se))));
          if (G.pivote && ut && (G.nFinal || 0) >= 2 && G.nFinal % 2 === 0 && G.etapeA !== G.nFinal && Math.abs(ue(at(v.pose[0]), G.capEtape)) > 0.05)
            return ((G.etapeA = G.nFinal), (G.capEtape = Xe(at(v.pose[0]))), (G.pieds = null), Fe(Me, Te));
          if (
            ut &&
            (G.nFinal || !Se) &&
            ((Math.max(Ve("g"), Ve("d")) < (f ? 0.15 : 0.1) && tn.stable(ve, X) && !(f && G.pivote && Math.abs(ue(F, we())) > fe.vise)) ||
              (f && G.nFinal >= 2 && tt()) ||
              (G.nFinal || 0) >= (G.pivote ? 9 : 7))
          )
            return (ge(G.jambes), G.frein ? (v.frein = null) : De("arrivee"), !1);
          if (ut && Se) {
            const dt = Se.libre,
              it = J(dt),
              st = J(Se.appui),
              gt = Ie(...it),
              Mt = Ve(Se.appui) < 0.09,
              ht = [(it[0] + st[0]) / 2, (it[1] + st[1]) / 2];
            ((G.nFinal = (G.nFinal || 0) + 1),
              (Se.but = {
                x: it[0],
                z: it[1],
                y: gt,
                cap: F,
                fixe: !0,
                suite: Mt ? ht : [it[0] + (ht[0] - it[0]) * 0.2, it[1] + (ht[1] - it[1]) * 0.2],
              }));
          }
        }
      }
      return tn.avancer(Me, Te, G, Ye);
    },
    at = (Me) => {
      const Te = U.tourner(Me, [0, 0, 1]);
      return Math.atan2(Te[0], Te[2]);
    },
    pt = {
      monde: e,
      S: u,
      corps: E,
      anat: l,
      lireP: Ee,
      lireV: Ae,
      jambe: le,
      jambeVers: nt,
      sol: Ie,
      capCourant: at,
      masseTotale: he,
      iPg: Q,
      iPd: se,
      PIED: $,
      versDirection: (Me) => {
        const Te = [-Me[2], 0, Me[0]],
          G = Math.hypot(...Te);
        return U.axeAngle(G < 1e-6 ? [1, 0, 0] : Te.map((pe) => pe / G), Math.acos(Math.max(-1, Math.min(1, -Me[1]))));
      },
      tenir: K,
      freiner: (Me = null) => {
        const Te = Ee(0),
          G = Ae(0),
          pe = {};
        for (const ve of ["g", "d"]) for (const X of le(ve)) pe[X] = v.pose[X].slice();
        v.frein = {
          frein: !0,
          surpris: !0,
          t: 0,
          jambes: pe,
          dest: [Te[0], Te[2]],
          chemin: [[Te[0] + G[0] * (Me ? 1 : 0.28), Te[2] + G[2] * (Me ? 1 : 0.28)]],
          k: 0,
          sol: Ie(Te[0], Te[2]),
          essais: 3,
          tourne: !1,
          replacer: !0,
          course: Me,
        };
      },
      jambeSouple: (Me, Te) => Pe(Me, Te),
      moteurs: ke,
      chevilleFerme: (Me, Te) => Pe(Me, Te, [Me === "g" ? Q : se]),
      appliquer: L,
      adherence: (Me, Te) => Math.sqrt(1.2 * e.frottementSol(Me, Te)) * (v.energie ? 1 + (2 * v.energie.ancre()) / (he * 9.81) : 1),
      adherenceMur: (Me) => Math.sqrt(1.2 * (Me.structure?.friction ?? 0.8)),
      fini: (Me) => {
        (De(Me), (v.frein = null));
      },
      orienter: (Me) => me.SetTargetOrientationBS(b(Me)),
      frotter: (Me, Te) => E[Me].SetFriction(Te),
      pousser: (Me, Te) => {
        const G = Ee(Me),
          pe = v.aides;
        for (const ve of [0, 1, 2]) ((pe.F[ve] += Te[ve]), (pe.C[ve] += G[(ve + 1) % 3] * Te[(ve + 2) % 3] - G[(ve + 2) % 3] * Te[(ve + 1) % 3]));
        (ne.Set(Te[0], Te[1], Te[2]), c.AddForce(E[Me].GetID(), ne, p.EActivation_Activate));
      },
      tordre: (Me, Te) => {
        for (const G of [0, 1, 2]) v.aides.C[G] += Te[G];
        (ne.Set(Te[0], Te[1], Te[2]), c.AddTorque(E[Me].GetID(), ne, p.EActivation_Activate));
      },
      debout: (Me) => {
        v.cible[0] = U.axeAngle([0, 1, 0], Me);
      },
      poserPied: _e,
      portee: je,
      SURPRIS: f0,
    };
  if (f) {
    const Me = (Te, G) => {
      const pe = v.prises?.porte() ?? [];
      if (!pe.length) return Te;
      const ve = he + pe.reduce((X, re) => X + re.masse, 0);
      return Te.map(
        (X, re) =>
          (X * he) / ve +
          pe.reduce((F, J) => {
            const ge = G(J.corps);
            return F + ([ge.GetX(), ge.GetY(), ge.GetZ()][re] * J.masse) / ve;
          }, 0),
      );
    };
    ((pt.centre = () => {
      const Te = [0, 0, 0];
      return (
        u.forEach((G, pe) => {
          const ve = Ee(pe);
          for (const X of [0, 1, 2]) Te[X] += (ve[X] * G.masse) / he;
        }),
        Me(Te, (G) => G.GetPosition())
      );
    }),
      (pt.vitesseCentre = () => {
        const Te = [0, 0, 0];
        return (
          u.forEach((G, pe) => {
            const ve = Ae(pe);
            for (const X of [0, 1, 2]) Te[X] += (ve[X] * G.masse) / he;
          }),
          Me(Te, (G) => G.GetLinearVelocity())
        );
      }),
      (pt.borner = (Te, G, pe) => {
        const ve = u[G].art,
          X = u[G].iParent,
          re = Te.l[G].r,
          F = U.inv(re),
          J = U.mul(U.inv(Te.l[X].r), re),
          { angles: ge, vitesses: Se } = $h(J, re, Te.w[G], Te.w[X]),
          Re = U.tourner(F, pe);
        if (ve.type === "charniere") {
          const tt = [0, 1, 2].find((dt) => ve.axe[dt]),
            rt = _.capacite(G, tt, Math.sign(Re[tt]) || 1, ge[tt], Se[tt]),
            ut = [0, 0, 0];
          return ((ut[tt] = Math.max(-rt, Math.min(rt, Re[tt]))), { n: U.tourner(re, ut), part: Math.abs(Re[tt]) / rt });
        }
        let Ve = 0;
        const et = Re.map((tt, rt) => {
          const ut = _.capacite(G, rt, Math.sign(tt) || 1, ge[rt], Se[rt]);
          return ((Ve = Math.max(Ve, Math.abs(tt) / ut)), Math.max(-ut, Math.min(ut, tt)));
        });
        return { n: U.tourner(re, et), part: Ve };
      }),
      (pt.muscles = _),
      (pt.jambeLongue = $e + ae - 0.008),
      (pt.CHEVILLE = be),
      (pt.platLa = ce),
      (pt.hautBassin = u[0].centre[1] - qe.g[1] + $e + ae + (o ? u[Q].art.point[1] : 0.08) - 0.008),
      (pt.echelle = pt.jambeLongue / 0.862));
  }
  if (f) {
    const Me = (v.prises = pt.prises = n5(v, pt, I));
    ((v.mains = Me.mains),
      (v.saisir = (Te, G, pe) => Me.fermer(Te === Me.iMain.g ? "g" : "d", { autre: G, iPartie: pe })),
      (v.prendreObjet = (Te, G) => Me.fermer(Te === Me.iMain.g ? "g" : "d", { objet: G })),
      (v.lacher = () => Me.lacherTout("voulu")));
  }
  const yt = (v.appuis = f ? (pt.appuis = Z3(v, pt)) : null);
  f &&
    ((v.gestes = pt.gestes = s5(v, pt)),
    (pt.prendre = (Me, Te) => {
      x[Me] = Math.min(1, Math.max(x[Me] ?? 0, Te));
    }),
    (v.soutien = pt.soutien = o5(v, pt)),
    (pt.relevement = l5(v, pt)),
    (pt.lever = c5(v, pt)),
    (v.releveDerriere = () => pt.lever.derriere),
    (v.releveEtat = () => pt.lever.etat ?? pt.relevement.etat),
    (v.os = u),
    Object.defineProperty(v, "detailSoutien", {
      set: (Me) => {
        pt.detailSoutien = Me;
      },
      get: () => pt.detailSoutien,
    }));
  const Bt = L3(v, pt),
    tn = $3(v, pt);
  ((v.aides = { F: [0, 0, 0], C: [0, 0, 0] }),
    (v.lireAides = () => {
      const Me = [0, 0, 0];
      u.forEach((X, re) => {
        const F = Ee(re);
        for (const J of [0, 1, 2]) Me[J] += (F[J] * X.masse) / he;
      });
      const { F: Te, C: G } = v.aides,
        pe = H > 0 ? me.GetTotalLambdaMotorRotation() : null,
        ve = pe ? [pe.GetX(), pe.GetY(), pe.GetZ()].map((X) => X * 120) : [0, 0, 0];
      return {
        F: [...Te],
        C: [0, 1, 2].map((X) => G[X] - (Me[(X + 1) % 3] * Te[(X + 2) % 3] - Me[(X + 2) % 3] * Te[(X + 1) % 3])),
        lien: ve,
        centre: Me,
      };
    }));
  let ln = 0;
  const mn = (Me) => D.find(Boolean).SetNumVelocityStepsOverride(Me);
  ((v.estPied = (Me) => Me === Li(i, Q) || Me === Li(i, se)),
    (v.elanCorps = () => {
      const Me = [0, 0, 0];
      return (
        E.forEach((Te, G) => {
          const pe = Te.GetLinearVelocity(),
            ve = u[G].masse / he;
          ((Me[0] += pe.GetX() * ve), (Me[1] += pe.GetY() * ve), (Me[2] += pe.GetZ() * ve));
        }),
        Me
      );
    }),
    (v.encaisserChoc = () => {
      (mn(h0.calculs), (ln = h0.duree));
    }),
    (v.avancerChoc = () => {
      ln && --ln === 0 && mn(0);
    }));
  const nn = f ? (Me) => Math.round(Me * 16384) / 16384 : (Me) => Me;
  let Xt = {};
  ((pt.effort = (Me, Te) => {
    const G = (Xt[Me] ??= [0, 0, 0]);
    for (const pe of [0, 1, 2]) ((G[pe] += Te[pe]), (v.aides.C[pe] += Te[pe]));
  }),
    (v.sousPas = (Me, Te) => {
      if (!v.court && !v.porte) return;
      const G = Te ? {} : Xt;
      ((Xt = {}), (v.aides.C = [0, 0, 0]));
      const pe = E[0].GetRotation();
      if ((v.court ? Bt.foulee.avancer(Me, [pe.GetX(), pe.GetY(), pe.GetZ(), pe.GetW()], v.court.C, v.court.ordre) : v.porte(Me), v.energie))
        for (const ve of Object.keys(Xt)) {
          const X = E[ve].GetAngularVelocity(),
            re = Xt[ve];
          Ln += Math.abs(re[0] * X.GetX() + re[1] * X.GetY() + re[2] * X.GetZ()) * Me;
        }
      for (const ve of new Set([...Object.keys(G), ...Object.keys(Xt)])) {
        const X = G[ve] ?? [0, 0, 0],
          re = Xt[ve] ?? [0, 0, 0];
        (ne.Set(nn(re[0]) - nn(X[0]), nn(re[1]) - nn(X[1]), nn(re[2]) - nn(X[2])), E[ve].AddTorque(ne));
      }
    }),
    (v.piedLeve = (Me) => {
      if (["vol", "flexion", "impulsion"].includes(v.mouv?.phase)) return !0;
      const Te = We();
      return Te?.course ? Te.course.appui !== Me : Te?.f?.libre === Me || yt?.etat?.libre === Me;
    }));
  let Ln = 0;
  const Sn = {};
  ((v.energie = null),
    (v.socle = null),
    (v.travailMusculaire = () => {
      const Me = Ln;
      return ((Ln = 0), Me);
    }),
    (v.musclesABout = () =>
      Object.keys(T)
        .filter((Me) => T[Me] > 0.95)
        .map(Number)));
  const hn = (Me) => {
    const Te = v.energie,
      G = Te.ancre(),
      pe = Te.stabilise();
    for (const [ve, X] of [
      ["g", Q],
      ["d", se],
    ]) {
      const re = Ee(X),
        F = e.hauteurSol(re[0], re[2]),
        J = Te.surface(re[0], re[2]),
        ge = re[1] - $ - Ie(re[0], re[2]);
      G && ge < 0.02 && !v.piedLeve(ve) && (ne.Set(0, -G, 0), c.AddForce(E[X].GetID(), ne, p.EActivation_Activate), Te.compter("ancre", G * Me));
      const Se = yt?.dernier.F[ve] ?? 0,
        Re = J !== null && J > F + 0.01 && ge > -0.03 && ge < 0.12 && Se < Te.plafondSurface;
      let Ve = Sn[ve];
      if (Re && !Ve) {
        const et = new p.BodyCreationSettings(
          new p.BoxShape(h(0.14, 0.02, 0.2), 0.005),
          g(re[0], J - 0.02, re[2]),
          b([0, 0, 0, 1]),
          p.EMotionType_Static,
          0,
        );
        ((et.mFriction = 1), (Ve = Sn[ve] = { b: c.CreateBody(et), la: !1 }), Ve.b.SetUserData(2990 + (ve === "g" ? 0 : 1)), p.destroy(et));
      }
      Ve &&
        (Re && c.SetPosition(Ve.b.GetID(), g(re[0], J - 0.02, re[2]), p.EActivation_DontActivate),
        Re !== Ve.la && (Re ? c.AddBody(Ve.b.GetID(), p.EActivation_Activate) : c.RemoveBody(Ve.b.GetID()), (Ve.la = Re)),
        Re && Te.compter("surface", Math.max(Se, 40) * Me));
    }
    if (pe) {
      const ve = E[0].GetRotation(),
        X = U.tourner([ve.GetX(), ve.GetY(), ve.GetZ(), ve.GetW()], [0, 1, 0]),
        re = E[0].GetAngularVelocity(),
        F = [-420 * X[2] - 45 * re.GetX(), 420 * X[0] - 45 * re.GetZ()],
        J = Math.hypot(...F),
        ge = J > pe ? pe / J : 1;
      (ne.Set(F[0] * ge, 0, F[1] * ge), c.AddTorque(E[0].GetID(), ne, p.EActivation_Activate), Te.compter("stabilite", J * ge * Me));
    }
    Te.avancer(Me);
  };
  if (
    ((v.avantPas = (Me) => {
      ((v.aides.F = [0, 0, 0]),
        (v.aides.C = [0, 0, 0]),
        (v.court = null),
        (v.porte = null),
        v.socle && v.socle.avancer(Me),
        v.energie && hn(Me),
        f && v.prises.avant(Me),
        oe(Me),
        f && (O(), (T = x), (x = {})));
      if (v.menerGuide?.(Me)) return;
      const Te = E[0].GetRotation(),
        G = [Te.GetX(), Te.GetY(), Te.GetZ(), Te.GetW()],
        pe = U.tourner(G, [0, 1, 0]);
      (v.horsEquilibre > 0 && (v.horsEquilibre -= Me),
        v.socle &&
          !v.frein &&
          (v.marche?.course || v.marche?.suspendue) &&
          !v.marche.attend &&
          !v.marche.elance &&
          (!v.marche.f || v.marche.f.t < v.marche.f.Td) &&
          Bt.sElancer(v.marche));
      const ve = Bt.avant(Me, G, pe);
      if (
        (ve && (tn.finir(), yt?.finir()), (ve || !We()?.course) && Bt.foulee.finir(), (v.debout = pe[1] > (Bt.plie ? 0.1 : 0.55) && Bt.surPied()), ve)
      ) {
        ((v.frein = null), !v.debout && !v.marche?.attend && De("chute"), !v.debout && v.suite && ee("chute"));
        return;
      }
      if (f && v.marche?.attend && !v.frein) {
        const it = v.marche;
        ((it.aplomb = (it.aplomb ?? 0) + Me),
          (it.pose ? it.aplomb > 0.8 || Math.max(pt.semelle(Q), pt.semelle(se)) < 0.02 : it.aplomb > 2 || (v.aplomb() && !v.gestes?.courbe)) &&
            (it.pret = !0));
      }
      if (v.marche?.attend && (!f || v.marche.pret)) {
        const it = v.marche,
          st = Ee(0);
        ((it.attend = !1),
          (it.sol = Ie(st[0], st[2])),
          (it.k = 0),
          it.saut || (it.chemin = e.trouverChemin?.([st[0], st[2]], it.dest, v, it.course ? ye : de) || [it.dest]),
          it.course && (it.course = Bt.debutCourse()));
      }
      if (v.marche?.rediriger && v.marche.course?.foulees >= 1 && v.debout) {
        const it = v.marche,
          st = it.rediriger,
          gt = Ee(0);
        ((it.rediriger = null),
          (it.chemin = st.droit ? [it.dest] : e.trouverChemin?.([gt[0], gt[2]], it.dest, v, st.course ? ye : de) || [it.dest]),
          (it.k = 0),
          (it.ecoule = 0),
          (it.meilleur = void 0),
          Bt.enchainer(it, it.course, st.course));
      }
      if ((v.marche?.suspendue && v.debout && Bt.repartir(v.marche), We()?.course && v.equilibre && v.debout && !(v.horsEquilibre > 0))) {
        const it = v.marche ? e.mouvement.proprioMarche(v) : { genre: "retour", id: null },
          st = e.mouvement.contexte(it.genre, it.id),
          gt = Bt.courir(Me, G, pe, We(), Ye);
        if ((e.mouvement.restaurer(st), gt)) return;
      }
      const X =
        Math.min(
          ...[Q, se].map((it) => {
            const st = Ee(it);
            return st[1] - Ie(st[0], st[2]);
          }),
        ) > 0.25;
      X && (v.frein = null);
      const re = v.equilibre && v.debout && !X && !(v.horsEquilibre > 0) ? 250 * v.tonus * (v.surpris > 0 ? f0 : 1) : 0;
      (K(f ? 0 : re), re > 0 && me.SetTargetOrientationBS(b(v.cible[0])));
      const F = U.tourner(v.pose[0], [0, 0, 1]),
        J = U.tourner(G, [0, 0, 1]);
      let ge = Math.atan2(F[0], F[2]) - Math.atan2(J[0], J[2]);
      ge = Math.atan2(Math.sin(ge), Math.cos(ge));
      const Se = !f && re > 0 && Math.abs(ge) > 0.12;
      if (Se !== v.pivote) {
        v.pivote = Se;
        for (const it of [Q, se]) c.SetFriction(E[it].GetID(), Se ? 0.12 : 1.2);
      }
      if ((v.frein && !v.debout && (v.frein = null), v.suite)) {
        if (!v.debout || v.marche) ee(v.debout ? "remplacee" : "chute");
        else if (!v.frein || v.frein.installe) {
          const [it, st, gt] = v.suite;
          ((v.suite = null), v.allerVers(it, st, { ...gt, reprise: !0 }));
        }
      }
      if (re > 0 && We()) {
        const it = v.marche ? e.mouvement.proprioMarche(v) : { genre: "retour", id: null },
          st = e.mouvement.contexte(it.genre, it.id),
          gt = Fe(Me, G);
        if ((e.mouvement.restaurer(st), gt)) {
          f && (yt.finir(), (v.porte = yt.marcher));
          return;
        }
      } else v.marche && !v.debout && De("chute");
      if ((tn.finir(), f)) {
        if (
          re > 0 &&
          !(v.surpris > 0) &&
          !yt.etat?.libre &&
          Math.abs(ue(at(v.pose[0]), we())) > fe.seuil &&
          yt.etat &&
          !v.gestes?.courbe &&
          Math.max(pt.semelle(Q), pt.semelle(se)) < 0.04 &&
          (Ue(), Fe(Me, G))
        ) {
          (yt.finir(), (v.porte = yt.marcher));
          return;
        }
        re > 0 &&
        Math.min(
          ...[Q, se].map((it) => {
            const st = Ee(it);
            return st[1] - Ie(st[0], st[2]);
          }),
        ) < 0.16
          ? (yt.preparer(Me, G), (v.porte = yt.debout))
          : yt.finir();
        return;
      }
      let Re = E[Q].GetPosition();
      const Ve = Re.GetX(),
        et = Re.GetY(),
        tt = Re.GetZ();
      Re = E[se].GetPosition();
      const rt = Re.GetX(),
        ut = Re.GetY(),
        dt = Re.GetZ();
      if (re > 0 && Math.min(et - Ie(Ve, tt), ut - Ie(rt, dt)) < 0.16) {
        let it = 0,
          st = 0,
          gt = 0,
          Mt = 0;
        for (let Nt = 0; Nt < E.length; Nt++) {
          const kt = E[Nt],
            lt = u[Nt].masse / he,
            bt = kt.GetPosition();
          ((it += bt.GetX() * lt), (st += bt.GetZ() * lt));
          const jt = kt.GetLinearVelocity();
          ((gt += jt.GetX() * lt), (Mt += jt.GetZ() * lt));
        }
        const ht = Math.atan2(F[0], F[2]),
          _t = [Math.sin(ht) * v.decalage[1], Math.cos(ht) * v.decalage[1]];
        let Et = (Ve + rt) / 2 + _t[0],
          mt = (tt + dt) / 2 + _t[1],
          Ct = 1800 * (Et - it) - 650 * gt,
          St = 1800 * (mt - st) - 650 * Mt;
        const Rt = 140 * v.tonus * (v.surpris > 0 ? f0 : 1),
          Ot = Math.hypot(Ct, St);
        Ot > Rt && ((Ct *= Rt / Ot), (St *= Rt / Ot));
        const Ut = -700 * v.tonus * E[0].GetLinearVelocity().GetY();
        (ne.Set(Ct, Ut, St), c.AddForce(E[0].GetID(), ne, p.EActivation_Activate));
      }
    }),
    (v.depart = { x: t, z: n, cap: r }),
    (v.relever = (Me = v.depart) => {
      const Te = U.axeAngle([0, 1, 0], Me.cap),
        G = Ie(Me.x, Me.z),
        pe = (F) => {
          const J = U.tourner(Te, F);
          return [J[0] + Me.x, J[1] + G, J[2] + Me.z];
        },
        ve = Me.place,
        X = ve ? Math.min(ve[Q].p[1], ve[se].p[1]) - $ - G : 0,
        re = e.mouvement.contexte("relever");
      if (
        (v.lacher(),
        (v.frein = null),
        (v.suite = null),
        (v.suiteId = null),
        Bt.oublier(),
        (v.debout = !0),
        u.forEach((F, J) => {
          const ge = E[J].GetID();
          (ve
            ? c.SetPositionAndRotation(ge, g(ve[J].p[0], ve[J].p[1] - X, ve[J].p[2]), b(ve[J].r), p.EActivation_Activate)
            : c.SetPositionAndRotation(ge, g(...pe(F.centre)), b(Te), p.EActivation_Activate),
            c.SetLinearVelocity(ge, h(0, 0, 0)),
            c.SetAngularVelocity(ge, h(0, 0, 0)));
        }),
        v.viserPose(Me.pose ? Me.pose.map((F) => F.slice()) : u.map((F, J) => (J === 0 ? Te.slice() : es.slice()))),
        (v.cible = v.pose.map((F) => F.slice())),
        L(),
        f && ve)
      ) {
        const F = v.cible.map((Ve) => Ve.slice()),
          J = ve[0].r,
          ge = {};
        let Se = ve[0].p[1] - X;
        const Re = $e + ae - 0.02;
        for (const Ve of ["g", "d"]) {
          const et = Ve === "g" ? Q : se,
            tt = ve[et].p,
            rt = U.tourner(ve[et].r, [0, 0, 1]),
            ut = Math.atan2(rt[0], rt[2]),
            dt = Ie(tt[0], tt[2]) + $;
          ge[Ve] = { p: [tt[0], dt, tt[2]], capP: ut };
          const { A: it } = Je(ge[Ve].p, 0, ut),
            st = ze(Ve, J, 0),
            gt = it[0] - st[0],
            Mt = it[2] - st[2];
          Se = Math.min(Se, it[1] - st[1] + Math.sqrt(Math.max(0.1, Re * Re - gt * gt - Mt * Mt)));
        }
        for (const [Ve, et] of u.entries())
          !le("g").includes(Ve) &&
            !le("d").includes(Ve) &&
            c.SetPosition(E[Ve].GetID(), g(ve[Ve].p[0], ve[Ve].p[1] - ve[0].p[1] + Se, ve[Ve].p[2]), p.EActivation_Activate);
        for (const Ve of ["g", "d"]) {
          nt(Ve, ge[Ve].p, J, Se, 0, ge[Ve].capP);
          let et = J,
            tt = null,
            rt = u[0].centre,
            ut = Ee(0);
          for (const dt of le(Ve)) {
            const it = u[dt].art.point,
              st = U.tourner(
                et,
                it.map((Mt, ht) => Mt - rt[ht]),
              );
            ((tt = ut.map((Mt, ht) => Mt + st[ht])), (et = U.mul(et, v.cible[dt])));
            const gt = U.tourner(
              et,
              u[dt].centre.map((Mt, ht) => Mt - it[ht]),
            );
            ((ut = tt.map((Mt, ht) => Mt + gt[ht])),
              (rt = u[dt].centre),
              c.SetPositionAndRotation(E[dt].GetID(), g(...ut), b(et), p.EActivation_Activate));
          }
        }
        ((v.cible = F.map((Ve, et) => (le("g").includes(et) || le("d").includes(et) ? v.cible[et] : Ve))), L(), yt.finir());
      }
      (e.mouvement.restaurer(re), y.publier("mannequin.replace", { source: { genre: "mannequin", perso: v.nom } }));
    }),
    (v.etatExact = () =>
      E.map((Me, Te) => ({
        p: Ee(Te),
        r: ((G) => [G.GetX(), G.GetY(), G.GetZ(), G.GetW()])(Me.GetRotation()),
        v: Ae(Te),
        w: ((G) => [G.GetX(), G.GetY(), G.GetZ()])(Me.GetAngularVelocity()),
      }))),
    (v.poserEtat = (Me, Te = null, G = 0, pe = 0) => {
      (v.lacher(),
        (v.frein = null),
        (v.suite = null),
        Bt.oublier(),
        Me.forEach((ve, X) => {
          const re = E[X].GetID();
          (c.SetPositionAndRotation(re, g(ve.p[0] + G, ve.p[1], ve.p[2] + pe), b(ve.r), p.EActivation_Activate),
            c.SetLinearVelocity(re, h(...ve.v)),
            c.SetAngularVelocity(re, h(...ve.w)));
        }),
        Te && ((v.cible = Te.map((ve) => ve.slice())), L()));
    }),
    (v.pousser = (Me, Te) => c.AddImpulse(E[Me].GetID(), h(...Te))),
    (v.forcer = (Me, Te) => c.AddForce(E[Me].GetID(), h(...Te), p.EActivation_Activate)),
    (v.pretALever = () => !0),
    (v.elancer = v.pousser),
    f)
  ) {
    v.pretALever = (Te) => yt.leveDepuis(Te) > 0.1;
    const Me = (Te, G, pe, ve) => {
      const X = v.lire(),
        re = E.map((J) => {
          const ge = J.GetAngularVelocity();
          return [ge.GetX(), ge.GetY(), ge.GetZ()];
        }),
        F = X[Te].p;
      for (let J = Te; /^(main|avantbras|bras|pied|tibia|cuisse)/.test(u[J].nom); J = u[J].iParent) {
        const ge = U.tourner(
            X[J].r,
            u[J].art.point.map((tt, rt) => tt - u[J].centre[rt]),
          ),
          Se = F.map((tt, rt) => tt - X[J].p[rt] - ge[rt]),
          Re = [Se[1] * G[2] - Se[2] * G[1], Se[2] * G[0] - Se[0] * G[2], Se[0] * G[1] - Se[1] * G[0]].map((tt) => tt / pe),
          Ve = pt.borner({ l: X, w: re }, J, Re),
          et = Ve.n.map((tt) => Math.round(tt * pe * 16384) / 16384);
        ((x[J] = Math.min(1, (x[J] ?? 0) + Ve.part)),
          ve(J, et),
          ve(
            u[J].iParent,
            et.map((tt) => -tt),
          ));
      }
    };
    ((v.forcer = (Te, G) => Me(Te, G, 1, (pe, ve) => c.AddTorque(E[pe].GetID(), h(...ve), p.EActivation_Activate))),
      (v.arrete = (Te) => {
        const G = pt.vitesseCentre();
        return Math.hypot(G[0], G[2]) < Te;
      }),
      (v.tranquille = () => {
        const Te = pt.vitesseCentre(),
          G = yt.charge("g");
        return Math.hypot(Te[0], Te[2]) < 0.1 && G > 0.25 && G < 0.75;
      }),
      (v.aplomb = () => {
        const Te = pt.centre(),
          G = pt.vitesseCentre(),
          pe = Math.sqrt(9.81 / 0.93),
          ve = Ee(0),
          X = E[0].GetRotation();
        return (
          !v.frein?.surpris &&
          ve[1] - Ie(ve[0], ve[2]) > 0.85 &&
          Math.hypot(G[0], G[2]) < 0.3 &&
          yt.deborde(Te[0] + G[0] / pe, Te[2] + G[2] / pe) === 0 &&
          yt.aise(at([X.GetX(), X.GetY(), X.GetZ(), X.GetW()]))
        );
      }),
      (v.appuisEtat = () => yt.etat),
      (v.K = pt),
      (v.entrainer = (Te, G) => {
        const pe = (re, F, J) => c.AddForce(re.corps[F].GetID(), h(...J), p.EActivation_Activate),
          ve = l.indice("torse");
        (pe(
          Te,
          ve,
          G.map((re) => re * 0.6),
        ),
          pe(
            Te,
            0,
            G.map((re) => re * 0.4),
          ),
          pe(
            v,
            ve,
            G.map((re) => -re * 0.4),
          ),
          pe(
            v,
            0,
            G.map((re) => -re * 0.6),
          ));
        const X = v.lire();
        v.prises.contre = [
          { p: X[ve].p, F: G.map((re) => -re * 0.4) },
          { p: X[0].p, F: G.map((re) => -re * 0.6) },
        ];
      }),
      (v.balayer = (Te, G, pe) => {
        const ve = (F, J, ge) => c.AddForce(F.corps[J].GetID(), h(...ge), p.EActivation_Activate);
        (ve(Te, l.indice("tibia_" + G), pe),
          ve(
            v,
            0,
            pe.map((F) => -F),
          ));
        const X = v.prises.contre,
          re = v.lire();
        X && X.push({ p: re[0].p, F: pe.map((F) => -F) });
      }),
      (v.vriller = (Te, G, pe = 0) => {
        (W(Te), (k.plus = pe), G && (k.t = q.arme));
      }),
      (v.pretAFrapper = () => !v.marche && !v.frein && Math.max(pt.semelle(Q), pt.semelle(se)) < 0.02),
      (v.elancer = () => {}));
  }
  return (
    (v.detruire = () => {
      if (!v.detruit) {
        (v.lacher(), v.prises?.detruire());
        for (const Me of e.mannequins) Me !== v && (Me.prises ? Me.prises.disparu(v) : Me.tenu?.autre === v && Me.lacher());
        d.RemoveConstraint(me);
        for (const Me of D) Me && d.RemoveConstraint(Me);
        for (const Me of [...E, j]) (c.RemoveBody(Me.GetID()), c.DestroyBody(Me.GetID()));
        for (const Me of Object.values(Sn)) (Me.la && c.RemoveBody(Me.b.GetID()), c.DestroyBody(Me.b.GetID()));
        (u.forEach((Me, Te) => {
          delete e.masses[Li(i, Te)];
        }),
          p.destroy(ne),
          e.mannequins.splice(e.mannequins.indexOf(v), 1),
          (v.detruit = !0),
          e.entites.retirer(v.entite),
          y.publier("mannequin.detruit", { cible: { genre: "mannequin", groupe: i } }));
      }
    }),
    e.mannequins.push(v),
    (v.nom = s || "mannequin " + i),
    f && ((v.os = u), (v.sabre = aUnSabre(s) ? { etat: "fourreau", deux: false } : null), cvEquiper(v)),
    (v.entite = e.entites.ajouter({
      genre: "mannequin",
      nom: v.nom,
      corps: E,
      codes: u.map((Me, Te) => Li(i, Te)),
      objet: v,
      donnees: { groupe: i, x: t, z: n, cap: r },
      lire: () => {
        const Me = v.lire(),
          Te = E[0].GetLinearVelocity(),
          G = v.tenu ? e.entites.deObjet(v.tenu.objet || v.tenu.autre) : null;
        return {
          p: Me[0].p,
          r: Me[0].r,
          v: [Te.GetX(), Te.GetY(), Te.GetZ()],
          debout: !!v.debout,
          marche: !!v.marche,
          incapable: !!v.incapable,
          tient: G ? G.id : null,
          regions: e.mouvement.etat(v),
          parties: Me.map((pe, ve) => ({ nom: l.idDe(ve), p: pe.p, r: pe.r })),
        };
      },
    })),
    y.publier("mannequin.cree", { cible: { genre: "mannequin", groupe: i }, donnees: { x: t, z: n, cap: r } }),
    v
  );
}
var mu = Math.PI / 180,
  bs = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  v0 = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  mf = (e) => {
    const t = Math.hypot(...e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  g0 = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  M5 = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function b0(e = 0) {
  return qt.map((t, n) => (n === 0 ? U.axeAngle([0, 1, 0], e) : es.slice()));
}
function Va(e, t) {
  const n = [];
  return (
    qt.forEach((r, i) => {
      if (i === 0) {
        n.push({ p: t.slice(), r: e[0].slice() });
        return;
      }
      const s = n[r.iParent],
        a = qt[r.iParent],
        o = U.mul(s.r, e[i]),
        l = v0(s.p, U.tourner(s.r, bs(r.art.point, a.centre)));
      n.push({ p: v0(l, U.tourner(o, bs(r.centre, r.art.point))), r: o, joint: l });
    }),
    (n[0].joint = n[0].p),
    n
  );
}
function vf(e, t) {
  const n = qt[t];
  return v0(e[t].p, U.tourner(e[t].r, bs(n.bout, n.centre)));
}
function gf(e, t) {
  const n = qt[e].art;
  if (!n) return t;
  if (ms.nouveau) return Ii(qt[e], t);
  if (n.type === "charniere") {
    const d = Math.max(n.min * mu, Math.min(n.max * mu, Tg(t, n.axe)));
    return U.axeAngle(n.axe, d);
  }
  let r = t[3] < 0 ? t.map((d) => -d) : t;
  const i = g0([r[0], r[1], r[2]], n.axe);
  let s = [n.axe[0] * i, n.axe[1] * i, n.axe[2] * i, r[3]];
  const a = Math.hypot(...s);
  s = a < 1e-9 ? es.slice() : s.map((d) => d / a);
  let o = U.mul(r, U.inv(s)),
    l = 2 * Math.atan2(g0([s[0], s[1], s[2]], n.axe), s[3]);
  (l > Math.PI && (l -= 2 * Math.PI), (l = Math.max(-n.torsion * mu, Math.min(n.torsion * mu, l))));
  const u = U.versVecteur(o),
    f = Math.hypot(...u),
    p = n.cone * mu;
  return (f > p && (o = U.axeAngle(mf(u), p)), U.mul(o, U.axeAngle(n.axe, l)));
}
function rb(e, t, n, r, i) {
  const s = t[n].joint,
    a = mf(bs(r, s)),
    o = mf(bs(i, s)),
    l = g0(a, o);
  if (l > 0.99999) return e;
  let u = M5(a, o);
  Math.hypot(...u) < 1e-6 && (u = [0, 1, 0]);
  const f = U.axeAngle(mf(u), Math.acos(Math.max(-1, Math.min(1, l)))),
    p = e.map((d) => d.slice());
  return ((p[n] = gf(n, U.mul(U.inv(t[qt[n].iParent].r), U.mul(f, t[n].r)))), p);
}
function ib(e, t, n, r) {
  const i = Va(e, t),
    s = qt[n];
  if (n === 0) {
    const a = bs(r, t);
    if (Math.hypot(a[0], a[2]) < 0.03) return e;
    const o = Math.atan2(a[0], a[2]),
      l = la(e[0]),
      u = e.map((f) => f.slice());
    return ((u[0] = U.mul(U.axeAngle([0, 1, 0], o - l), e[0])), u);
  }
  if (/^(main|pied)_/.test(s.nom)) {
    const a = s.iParent,
      o = qt[a].iParent,
      l = qt[a].art,
      u = i[o].joint,
      f = i[a].joint,
      p = i[n].joint,
      d = bs(r, bs(vf(i, n), p)),
      c = Math.hypot(...bs(f, u)),
      h = Math.hypot(...bs(p, f)),
      g = Math.max(Math.abs(c - h) + 0.01, Math.min(c + h - 0.002, Math.hypot(...bs(d, u)))),
      b = Math.PI - Math.acos(Math.max(-1, Math.min(1, (c * c + h * h - g * g) / (2 * c * h))));
    let M = e.map((m) => m.slice());
    M[a] = gf(a, U.axeAngle(l.axe, l.max > 0 ? b : -b));
    const y = Va(M, t);
    return rb(M, y, o, y[n].joint, d);
  }
  return rb(e, i, n, vf(i, n), r);
}
var Ht = [1, 0, 0],
  rs = [0, 0, 1],
  bf = {
    repos: { label: "Repos", f: () => ({}) },
    garde: {
      label: "Garde",
      f: () => ({
        cuisse_g: U.axeAngle(Ht, -0.35),
        tibia_g: U.axeAngle(Ht, 0.6),
        pied_g: U.axeAngle(Ht, -0.25),
        cuisse_d: U.axeAngle(Ht, -0.2),
        tibia_d: U.axeAngle(Ht, 0.45),
        pied_d: U.axeAngle(Ht, -0.25),
        bras_g: U.mul(U.axeAngle(Ht, -0.9), U.axeAngle(rs, 0.25)),
        avantbras_g: U.axeAngle(Ht, -1.9),
        bras_d: U.mul(U.axeAngle(Ht, -0.6), U.axeAngle(rs, -0.25)),
        avantbras_d: U.axeAngle(Ht, -2.1),
        torse: U.axeAngle(Ht, 0.12),
        tete: U.axeAngle(Ht, -0.12),
      }),
    },
    accroupi: {
      label: "Accroupi",
      f: () => ({
        cuisse_g: U.axeAngle(Ht, -1.05),
        tibia_g: U.axeAngle(Ht, 1.75),
        pied_g: U.axeAngle(Ht, -0.7),
        cuisse_d: U.axeAngle(Ht, -1.05),
        tibia_d: U.axeAngle(Ht, 1.75),
        pied_d: U.axeAngle(Ht, -0.7),
        ventre: U.axeAngle(Ht, 0.3),
        torse: U.axeAngle(Ht, 0.25),
        tete: U.axeAngle(Ht, -0.4),
        bras_g: U.axeAngle(Ht, -0.8),
        bras_d: U.axeAngle(Ht, -0.8),
        avantbras_g: U.axeAngle(Ht, -0.6),
        avantbras_d: U.axeAngle(Ht, -0.6),
        _bassin: U.axeAngle(Ht, 0.35),
      }),
    },
    brasleves: { label: "Bras levés", f: () => ({ bras_g: U.axeAngle(rs, 2.8), bras_d: U.axeAngle(rs, -2.8), tete: U.axeAngle(Ht, -0.3) }) },
    coup: {
      label: "Coup de poing",
      f: () => ({
        cuisse_g: U.axeAngle(Ht, -0.45),
        tibia_g: U.axeAngle(Ht, 0.5),
        pied_g: U.axeAngle(Ht, -0.1),
        cuisse_d: U.axeAngle(Ht, 0.25),
        tibia_d: U.axeAngle(Ht, 0.3),
        pied_d: U.axeAngle(Ht, -0.4),
        bras_d: U.axeAngle(Ht, -1.55),
        avantbras_d: U.axeAngle(Ht, -0.05),
        bras_g: U.axeAngle(Ht, -0.9),
        avantbras_g: U.axeAngle(Ht, -2),
        ventre: U.axeAngle([0, 1, 0], 0.25),
        torse: U.mul(U.axeAngle([0, 1, 0], 0.3), U.axeAngle(Ht, 0.1)),
      }),
    },
  },
  _5 = {
    HanBushi: () => ({
      cuisse_g: U.mul(U.axeAngle(Ht, -0.52), U.axeAngle(rs, 0.12)),
      tibia_g: U.axeAngle(Ht, 0.62),
      pied_g: U.axeAngle(Ht, -0.1),
      cuisse_d: U.mul(U.axeAngle(Ht, 0.3), U.axeAngle(rs, -0.16)),
      tibia_d: U.axeAngle(Ht, 0.42),
      pied_d: U.axeAngle(Ht, -0.6),
      bras_g: U.mul(U.axeAngle(Ht, 0.35), U.axeAngle(rs, 0.3)),
      avantbras_g: U.axeAngle(Ht, -1.15),
      bras_d: U.mul(U.axeAngle(Ht, -0.55), U.axeAngle(rs, -0.22)),
      avantbras_d: U.axeAngle(Ht, -0.95),
      ventre: U.axeAngle(Ht, 0.08),
      torse: U.axeAngle(Ht, 0.1),
      tete: U.axeAngle(Ht, -0.16),
    }),
    Hatori: () => ({
      cuisse_g: U.mul(U.axeAngle(Ht, -0.38), U.axeAngle(rs, 0.1)),
      tibia_g: U.axeAngle(Ht, 0.45),
      pied_g: U.axeAngle(Ht, -0.07),
      cuisse_d: U.mul(U.axeAngle(Ht, 0.22), U.axeAngle(rs, -0.12)),
      tibia_d: U.axeAngle(Ht, 0.3),
      pied_d: U.axeAngle(Ht, -0.45),
      bras_g: U.mul(U.axeAngle(Ht, -0.85), U.axeAngle(rs, 0.1)),
      avantbras_g: U.axeAngle(Ht, -0.75),
      bras_d: U.mul(U.axeAngle(Ht, -0.45), U.axeAngle(rs, -0.1)),
      avantbras_d: U.axeAngle(Ht, -1.25),
      torse: U.axeAngle(Ht, 0.06),
      tete: U.axeAngle(Ht, -0.08),
    }),
  };
function Mf(e, t) {
  const n = b0(t);
  for (const [r, i] of Object.entries(_5[e]?.() || {})) n[Be[r]] = gf(Be[r], i);
  return n;
}
function vu(e, t) {
  const n = bf[e].f(),
    r = b0(t);
  for (const [i, s] of Object.entries(n)) i === "_bassin" ? (r[0] = U.mul(r[0], s)) : (r[Be[i]] = gf(Be[i], s));
  return r;
}
function la(e) {
  const t = U.tourner(e, [0, 0, 1]);
  return Math.atan2(t[0], t[2]);
}
var is = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  Ll = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Yn = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  gu = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  y5 = (e) => Math.sqrt(gu(e, e)),
  ca = (e) => {
    const t = y5(e) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  x5 = (e, t, n) => Math.max(t, Math.min(n, e)),
  Lo = [0, 1, 0],
  M0 = (e) => U.axeAngle([1, 0, 0], e),
  sb = (e) => U.axeAngle(Lo, e),
  ab = (e) => U.axeAngle([0, 0, 1], e),
  ir = {
    devant: 0.32,
    marge: 0.17,
    large: 0.13,
    avant: 0.04,
    enjambe: 0.16,
    zone: [0.18, 0.46],
    cote: 0.2,
    tourne: 0.28,
    essais: 3,
    approche: 0.05,
    temps: 2.6,
    saisir: 0.52,
    saisirZone: [0.36, 0.64],
    serre: 1.7,
    bas: 0.75,
  };
function _0(e = 0) {
  const t = {};
  for (const [n, r] of [
    ["g", 1],
    ["d", -1],
  ])
    ((t[Be["cuisse_" + n]] = U.mul(ab(0.17 * r), U.mul(sb(0.22 * r), M0(-0.14)))),
      (t[Be["tibia_" + n]] = M0(0.26)),
      (t[Be["pied_" + n]] = U.mul(M0(-0.12), ab(-0.17 * r))));
  return t;
}
var S5 = 0.05;
function E5(e, t) {
  const n = (d) => {
      const c = d.lire(),
        h = c[Be.pied_g].p,
        g = c[Be.pied_d].p;
      return [(h[0] + g[0]) / 2, (h[2] + g[2]) / 2];
    },
    r = (d) => {
      const c = U.tourner(d, [0, 0, 1]);
      return Math.atan2(c[0], c[2]);
    },
    i = (d, c) => Math.atan2(Math.sin(d - c), Math.cos(d - c)),
    s = (d) => (/^(caisse|brique)$/.test(d.type) ? "une " : "un ") + (d.label || d.type),
    a = (d, c) => {
      for (const h of Object.keys(c)) d.pose[h] = c[h].slice();
    },
    o = (d) => {
      const c = {};
      for (const h of ["g", "d"]) for (const g of ["cuisse_", "tibia_", "pied_"]) c[Be[g + h]] = d.pose[Be[g + h]].slice();
      return c;
    },
    l = (d, c) => {
      const h = r(d.pose[0]);
      d.pose[0] = U.mul(sb(c - h), d.pose[0]);
    };
  function u(d, c, h) {
    const g = c.objet,
      b = d.gestes,
      M = d.prises,
      y = e.lireObjet(g),
      m = n(d),
      S = (c.W ??= { essais: 0, jambes: o(d), petit: cu(g.forme), avant: c.poseAvant }),
      C = [y.p[0] - m[0], y.p[2] - m[1]],
      E = Math.hypot(...C) || 1,
      A = Math.atan2(C[0], C[1]),
      D = y.p[1] - e.hauteurSol(y.p[0], y.p[2]),
      v = (L, w) => {
        b.finir();
        for (const R of ["g", "d"]) M.liens[R] || M.oublier(R);
        return (w && t(c.nomM + w), a(d, S.jambes), { fin: L });
      };
    if (c.phase === "debut" && !S.dessus) {
      S.dessus = !0;
      const L = (I) => I.forme.r ?? Math.max(I.forme.t[0], I.forme.t[2]),
        w = (I) => I.forme.t?.[1] ?? I.forme.h ?? I.forme.r,
        R = e.decor.find(
          (I) =>
            I !== g &&
            I.type &&
            !e.mannequins.some((_) => _.tenu?.objet === I) &&
            (() => {
              const _ = e.lireObjet(I).p;
              return (
                _[1] > y.p[1] + 0.6 * w(g) && _[1] < y.p[1] + w(g) + w(I) + 0.08 && Math.hypot(_[0] - y.p[0], _[2] - y.p[2]) < (L(g) + L(I)) * 0.85
              );
            })(),
        );
      if (R) return ((c.objet = R), (S.petit = cu(R.forme)), null);
    }
    if (c.phase === "debut" && b.courbe) return null;
    if (c.phase === "debut") {
      const L = S.petit ? 0 : Math.max(...(g.forme.t ? [g.forme.t[0], g.forme.t[2]] : [g.forme.r ?? 0.15])),
        w = S.petit ? jg(g, y, [m[0], y.p[1] + 0.6, m[1]]).p : y.p,
        R = ca([m[0] - w[0], 0, m[1] - w[2]]),
        I = L > 0.18 || g.forme.type === "boite",
        _ = S.petit ? ir.devant : L + (I ? ir.marge : ir.enjambe),
        P = Math.hypot(m[0] - w[0], m[1] - w[2]),
        z = Math.atan2(w[0] - m[0], w[2] - m[1]);
      if (!S.petit && g.masse > 14 * (d.force || 1) * 2.2) return v("trop lourd", " n'arrive pas à soulever " + s(g) + ".");
      const x = P > (S.petit ? ir.zone[0] : _ - 0.07) && P < (S.petit ? ir.zone[1] : _ + ir.large),
        T = D > ir.bas || S.campe;
      if ((l(d, z), ((x && Math.abs(i(d.capPieds(), z)) < (S.petit ? ir.tourne : 0.3)) || S.essais > ir.essais) && T))
        ((c.phase = "prendre"), (c.t = 0));
      else {
        const O = P > 0.9 && I ? _ + ir.avant : _,
          N = P < 1 ? [w[0] + R[0] * O, w[2] + R[2] * O] : (c.autour?.(g, O) ?? [w[0] + R[0] * O, w[2] + R[2] * O]);
        (D <= ir.bas && a(d, _0()),
          (S.campe = !0),
          S.essais++,
          P > 0.9
            ? (d.allerVers(N[0], N[1], { course: !!c.course }), d.marche && !S.petit && (d.marche.face = Math.atan2(w[0] - N[0], w[2] - N[1])))
            : d.placer(N[0], N[1], Math.atan2(w[0] - N[0], w[2] - N[1])),
          (c.phase = "approche"),
          (c.t = 0));
      }
      return null;
    }
    if (c.phase === "approche") {
      if (!d.marche && !d.frein && c.t > 0.2) c.phase = "debut";
      else if (c.t > 20) return v("manquee", " n'arrive pas jusqu'à l'objet.");
      return null;
    }
    if (c.phase === "prendre") {
      if (d.frein && S.vise) return ((S.interrompu = !0), b.redresser(), (c.t = 0), null);
      if (S.interrompu) return ((S.interrompu = S.vise = S.pose = !1), S.essais++, b.finir(), (c.phase = "debut"), null);
      if (!(d.pretAFrapper() || c.t > 0.6) && !S.vise) return null;
      const L = d.lire(),
        w = d.capPieds(),
        R = S.petit ? w + x5(i(r(d.pose[0]), w), -0.3, 0.3) : w,
        I = [Math.sin(R), 0, Math.cos(R)],
        _ = [Math.cos(R), 0, -Math.sin(R)];
      if (S.petit) {
        S.c ??= d.prises.liens.d ? "g" : "d";
        const P = S.c,
          z = P === "g" ? 1 : -1;
        if (M.liens[P]) return ((c.phase = "relever"), (c.t = 0), t(c.nomM + " ramasse " + s(g) + " (" + g.masse + " kg)."), null);
        const x = b.epaule(P, L),
          T = jg(g, y, is(is(x, Yn(I, 0.1)), [0, -0.2, 0]));
        if (
          !(S.main?.z && Math.abs(gu(S.main.z, T.axe ?? Lo)) > 0.8 ? Yn(T.axe, Math.sign(gu(S.main.z, T.axe))) : null) ||
          (S.choixA ?? 9) > c.t - 0.12
        ) {
          let V = null;
          const oe = T.axe ?? _,
            j = ca(Ll(Yn(_, -z), Yn(oe, gu(Yn(_, -z), oe)))),
            te = ca(Ll(Lo, Yn(oe, gu(Lo, oe))));
          for (const Z of [0, 0.45, 0.9, -0.45])
            for (const me of [1, -1]) {
              const B = ca(is(Yn(te, Math.cos(Z)), Yn(j, Math.sin(Z)))),
                Y = Yn(oe, me),
                H = b.bras(P, { p: T.p, n: Yn(B, -1), z: Y }, L),
                K = (H.poignet ?? 0) + 2 * Math.max(0, H.trop) + 0.1 * Math.abs(Z);
              (!V || K < V.note) && (V = { note: K, N: B, z: Y });
            }
          ((S.main = V), (S.choixA ??= c.t + 0.5));
        }
        const N = S.main.N,
          q = Ll(T.p, Yn(T.n, T.rayon)),
          k = S.pose || (b.ecart(P) < 0.035 && c.t > 0.25);
        S.pose ||= k && c.t > 0.3;
        const W = S.pose ? -0.004 : ir.approche;
        (S.vise || (M.approcher(P, { objet: g }), (S.vise = !0)),
          b.viser({ [P]: { p: is(q, Yn(N, T.rayon + W)), n: Yn(N, -1), z: S.main.z } }, { cap: R }),
          S.pose && M.reste(P) < 0.02 && M.fermer(P, { objet: g }));
      } else {
        const P = Gg(g, y, I, _),
          z = {};
        if (M.liens.g && M.liens.d)
          return ((c.phase = "relever"), (c.t = 0), t(c.nomM + " ramasse " + s(g) + " (" + g.masse + " kg), à deux mains."), null);
        if (!S.vise) {
          for (const T of ["g", "d"]) M.approcher(T, { objet: g });
          S.vise = !0;
        }
        if (g.forme.type !== "boite")
          for (const T of ["g", "d"]) {
            const O = ca(is(Yn(P[T].n, 0.9), [0, -0.42, 0])),
              N = (g.forme.type === "sphere", g.forme.r);
            g.forme.type === "sphere" && ((P[T] = { p: is(y.p, Yn(O, N)), n: O }), ((S.normales ??= {})[T] = O));
          }
        S.pose ||= Math.max(b.ecart("g"), b.ecart("d")) < 0.05 && c.t > 0.3;
        const x = S.pose ? -0.03 : ir.approche;
        for (const T of ["g", "d"]) z[T] = { p: is(P[T].p, Yn(P[T].n, x)), n: Yn(P[T].n, -1), z: ca(is(Yn(Lo, 0.55), Yn(I, 0.8))) };
        if ((b.viser(z, { cap: R }), S.pose)) for (const T of ["g", "d"]) M.reste(T) < 0.015 && M.fermer(T, { objet: g }, { deux: !0 });
      }
      if (c.t > ir.temps + (S.petit ? 0 : 0.6)) {
        if (S.essais < ir.essais) {
          for (const P of ["g", "d"]) (M.lacher(P), M.oublier(P));
          return (b.finir(), (S.vise = S.pose = !1), (S.campe = !1), S.essais++, (c.phase = "debut"), (c.t = 0), null);
        }
        return (M.lacherTout(), v("manquee", " n'arrive pas à saisir l'objet."));
      }
      return null;
    }
    if (c.phase === "relever") {
      if (!d.tenu?.objet) return v("objet perdu", " laisse échapper " + s(g) + ".");
      if (!b.etat) {
        const L = d.lire()[0].p;
        b.accroupir(L[1] - e.hauteurSol(L[0], L[2]), 0);
      }
      if (S.petit) {
        const L = S.c,
          w = L === "g" ? 1 : -1;
        if (
          (S.leve || ((S.leve = !0), (b.etat.portage = { [L]: { f: 0.36, l: 0.2 * w, h: 0.1, n: [-w, 0, 0], z: [0, 0.8, 0.6] } })),
          b.redresser(),
          (c.t > 0.45 && Math.abs(b.h - 0.95) < 0.04) || c.t > 1.6)
        ) {
          const R = b.etat.pose;
          for (const I of ["bras_", "avantbras_", "main_"]) d.pose[Be[I + L]] = R[Be[I + L]].slice();
          return (b.finir(), a(d, S.jambes), { fin: "terminee" });
        }
      } else {
        const L = g.forme,
          w = L.t ? Math.max(L.t[0], L.t[2]) : L.r;
        (S.leve ||
          ((S.leve = !0),
          (b.etat.vite = 1 / (1 + g.masse / 30)),
          (b.etat.portage = { deux: !0, objet: g, f: 0.2 + w, h: 0.12, ...(L.type === "sphere" ? { n: S.normales, rayon: w } : {}) })),
          b.redresser());
        const R = U.tourner(d.lire()[Be.torse].r, Lo)[1];
        if ((c.t > 0.6 && Math.abs(b.h - 0.95) < 0.04 && b.etat.p < 0.2 && R > 0.8) || c.t > 4)
          return ((b.etat.reste = !0), (b.etat.vite = 1), a(d, S.jambes), { fin: "terminee" });
      }
    }
    return null;
  }
  function f(d, c, h) {
    const g = d.gestes,
      b = d.prises,
      M = c.membre === "main_g" ? "g" : "d",
      y = M === "g" ? 1 : -1,
      m = n(d),
      S = { autre: c.adv, iPartie: c.iCible },
      C = c.adv.lire()[c.iCible],
      E = c.adv.anatomie.geometrie[c.iCible].forme,
      A = (c.W ??= { essais: 0, jambes: o(d) }),
      D = [C.p[0] - m[0], C.p[2] - m[1]],
      v = Math.hypot(...D) || 1,
      L = Math.atan2(D[0], D[1]),
      w = (R, I) => (g.finir(), b.liens[M] || b.oublier(M), I && t(c.nomM + I), { fin: R });
    if (c.phase === "debut" && g.courbe) return null;
    if (c.phase === "debut") {
      if ((l(d, L), v > ir.saisirZone[1] || (v < ir.saisirZone[0] - 0.08 && A.essais < 1))) {
        const R = [C.p[0] - (D[0] / v) * ir.saisir, C.p[2] - (D[1] / v) * ir.saisir];
        (A.essais++, v > 1.1 ? d.allerVers(R[0], R[1], { course: !!c.course }) : d.placer(R[0], R[1], L), (c.phase = "approche"), (c.t = 0));
      } else ((c.phase = "saisir"), (c.t = 0));
      return null;
    }
    if (c.phase === "approche" && !A.vu) {
      const R = d.corps[0].GetLinearVelocity(),
        I = Math.max(0, (R.GetX() * D[0] + R.GetZ() * D[1]) / v);
      if (((A.la ??= [C.p[0], C.p[2]]), v < ir.saisirZone[1] + 0.06 + 0.28 * I && c.t > 0.1)) return ((A.vu = !0), d.arreter(), (c.t = 0), null);
      if (Math.hypot(C.p[0] - A.la[0], C.p[2] - A.la[1]) > 0.4 && c.t > 0.4 && v > 1)
        return (
          (A.la = [C.p[0], C.p[2]]),
          (c.t = 0),
          d.allerVers(C.p[0] - (D[0] / v) * ir.saisir, C.p[2] - (D[1] / v) * ir.saisir, { course: !!c.course }),
          null
        );
    }
    if (c.phase === "approche" && A.vu)
      return (
        !d.marche &&
          ((d.pretAFrapper() && c.t > 0.1) || c.t > 1.5) &&
          ((A.vu = !1), (c.phase = v > ir.saisirZone[1] + 0.05 && A.essais < ir.essais ? "debut" : "saisir"), (c.t = 0)),
        null
      );
    if (c.phase === "approche") {
      if (!d.marche && !d.frein && c.t > 0.2) ((c.phase = A.essais >= ir.essais ? "saisir" : "debut"), (c.t = c.phase === "saisir" ? 0 : c.t));
      else {
        if (c.t > 20) return w("manquee", " n'arrive pas jusqu'à lui.");
        v < 0.42 && d.marche && c.t > 0.3 && d.arreter();
      }
      return null;
    }
    if (c.phase === "saisir") {
      if (b.liens[M]) return "pris";
      l(d, L);
      const R = d.lire(),
        I =
          c.t > 0.15 && !A.autre
            ? ["bras_g", "avantbras_g", "bras_d", "avantbras_d", "torse", "ventre"]
                .map((V) => Be[V])
                .filter((V) => V !== c.iCible)
                .map((V) => {
                  const oe = c.adv.lire()[V],
                    j = R[Be["main_" + M]].p;
                  return { i: V, d: Sl(c.adv.anatomie.geometrie[V].forme, U.tourner(U.inv(oe.r), Ll(j, oe.p))).d };
                })
                .sort((V, oe) => V.d - oe.d)[0]
            : null;
      if (
        ((A.bute = I && I.d < 0.062 && b.reste(M) > 0.07 ? (A.bute ?? 0) + h : 0),
        I && (A.bute > S5 || (I.d < 0.17 && b.reste(M) > 0.055 && c.t > 0.6)))
      )
        return ((A.autre = !0), (A.vise = A.pose = !1), (c.iCible = I.i), b.oublier(M), null);
      const _ = g.epaule(M, R),
        P = U.inv(C.r),
        z = U.tourner(P, Ll(_, C.p));
      let x = ca(U.tourner(C.r, Sl(E, z).n));
      const T = E.type === "capsule";
      !T && x[1] < -0.3 && (x = ca([x[0], -0.3, x[2]]));
      const O = U.tourner(P, x);
      let N = 0,
        q = 0.4;
      for (let V = 0; V < 18; V++) {
        const oe = (N + q) / 2;
        Sl(E, Yn(O, oe)).d < 0 ? (N = oe) : (q = oe);
      }
      const k = is(C.p, Yn(x, N));
      let W = ca(Ll([0, 1, 0], Yn(x, x[1])));
      if (T) {
        const V = U.tourner(C.r, Lo);
        if (!A.sens || (A.sensA ?? 9) > c.t - 0.12) {
          let oe = null;
          for (const j of [1, -1]) {
            const te = g.bras(M, { p: k, n: Yn(x, -1), z: Yn(V, j) }, R).poignet ?? 0;
            (!oe || te < oe.e) && (oe = { e: te, k: j });
          }
          ((A.sens = oe.k), (A.sensA ??= c.t + 0.4));
        }
        W = Yn(V, A.sens);
      }
      if (
        (A.vise || (b.approcher(M, S), (A.vise = !0)),
        (A.haut ??= k[1] > 1.15 ? 0 : 1),
        !A.haut && (R[Be["main_" + M]].p[1] > k[1] - 0.02 || c.t > 0.5) && (A.haut = c.t),
        (A.pose ||= A.haut && c.t > 0.15 && (g.ecart(M) < 0.09 || (b.reste(M) < 0.05 && c.t > 0.3))),
        g.viser(
          { [M]: { p: A.haut ? is(k, Yn(x, A.pose ? -0.015 : 0.05)) : is(is(k, Yn(x, 0.16)), [0, 0.14, 0]), n: Yn(x, -1), z: W, vif: 1.3 } },
          { cap: L, portee: 0.45, pMax: 0.55 },
        ),
        A.pose && b.reste(M) < (T && c.t < 0.9 ? 0.02 : 0.055) && b.fermer(M, S),
        c.t > (A.autre ? 2.2 : 1.5))
      )
        return A.essais < 2 && v > 0.55
          ? (A.essais++, (A.vise = A.pose = !1), b.oublier(M), g.finir(), (c.phase = "debut"), (c.t = 0), null)
          : w("manquee", " manque sa saisie.");
    }
    return null;
  }
  function p(d, c) {
    const h = d.gestes,
      g = h.etat?.pose;
    if (g) for (const b of ["bras_", "avantbras_", "main_"]) d.pose[Be[b + c]] = g[Be[b + c]].slice();
    h.finir();
  }
  return { ramasser: u, saisir: f, garder: p };
}
var jr = {
    cale: 1.6,
    pres: 0.46,
    force: 420,
    haut: 1.1,
    monte: 0.08,
    dure: [0.15, 0.5],
    part: 1.7,
    contact: 0.85,
    passe: 0.9,
    loin: 0.3,
    portee: 0.62,
    aide: 0.5,
  },
  ob = { force: 260, temps: 0.35 },
  Us = { recul: 1.15, cale: 2.5, contact: 0.75, bout: 0.95, temps: 2.5, force: 1.3, haut: 0.3 },
  _f = Math.hypot,
  lb = (e, t) => Math.atan2(Math.sin(e - t), Math.cos(e - t));
function w5() {
  return function (t, n, r) {
    const i = (n.autre ??= t.tenu.autre),
      s = t.gestes,
      a = t.prises,
      o = (n.P ??= { etape: "placer", t: 0 }),
      l = t.lire(),
      u = i.lire()[0].p,
      f = l[0].p,
      p = Math.atan2(u[0] - f[0], u[2] - f[2]),
      d = _f(u[0] - f[0], u[2] - f[2]);
    o.t += r;
    const c = (A) => {
        ((o.etape = A), (o.t = 0));
      },
      h = a.liens.d ? "d" : "g";
    if (o.etape === "placer" && Math.abs(lb(Math.atan2(n.point[0] - u[0], n.point[1] - u[2]), p)) < 0.6)
      return (
        (o.jambes = {}),
        (o.main = h),
        t.lacher(),
        (o.devant = !0),
        t.placer(u[0] - Math.sin(p) * Us.recul, u[2] - Math.cos(p) * Us.recul, p),
        c("elan"),
        null
      );
    if (o.etape === "elan") {
      if (!((o.t > 0.2 && !t.frein && t.pretAFrapper()) || o.t > Us.cale)) return null;
      ((o.dir = [Math.sin(p), Math.cos(p)]), t.allerVers(u[0] + o.dir[0] * 0.4, u[2] + o.dir[1] * 0.4, { droit: !0 }));
      for (const A of ["g", "d"]) a.configurer(A, "ouverte");
      return (c("charge"), null);
    }
    if (o.etape === "charge") {
      const A = p;
      for (const D of ["g", "d"]) {
        const v = s.epaule(D, l),
          L = i.lire()[Be.torse],
          w = [L.p[0] - v[0], L.p[1] - v[1], L.p[2] - v[2]],
          R = _f(...w) || 1,
          I = Math.min(0.5, R - 0.1);
        s.viser(
          { [D]: { p: v.map((_, P) => _ + (w[P] / R) * I), n: w.map((_) => _ / R), z: [0, 1, 0], vif: 1.5 } },
          { cap: A, portee: 0.55, pMax: 0.35 },
        );
      }
      if (d < Us.contact) (c("lancer"), (o.dir = [Math.sin(p), Math.cos(p)]));
      else return o.t > Us.temps || (o.t > 0.3 && !t.marche) ? (s.finir(), t.marche && t.arreter(), (n.vite = 0), "rate") : null;
    }
    if (o.etape === "placer") {
      o.jambes = {};
      const A = _0();
      for (const D of Object.keys(A)) ((o.jambes[D] = t.pose[D].slice()), (t.pose[D] = A[D]));
      return (t.placer(u[0] - Math.sin(p) * jr.pres, u[2] - Math.cos(p) * jr.pres, p), c("caler"), null);
    }
    if (o.etape === "caler") {
      if (!((o.t > 0.2 && t.pretAFrapper() && t.tranquille()) || o.t > jr.cale)) return null;
      const A = [n.point[0] - u[0], n.point[1] - u[2]],
        D = _f(...A) || 1;
      let v = Math.atan2(A[0] / D, A[1] / D);
      const L = lb(v, p);
      (Math.abs(L) > Math.PI - jr.passe && (v = p + (Math.PI - jr.passe) * (Math.sign(L) || 1)),
        (o.dir = [Math.sin(v), Math.cos(v)]),
        (o.main = h),
        Math.abs(L) < 0.6 && (t.lacher(), a.configurer(h, "ouverte")),
        t.vriller(L > 0 ? "d" : "g", !0),
        c("lancer"));
    }
    o.parti ||
      ((o.parti = !0),
      (i.surpris = Math.max(i.surpris || 0, i.reflexes || 0)),
      (o.elan = t.socle?.elancer(jr.dure[1], 1) ? 1 + jr.aide * t.socle.fiche.intensite : 1));
    const g = o.main,
      b = o.devant ? [o.dir[0] * Us.force, Us.haut, o.dir[1] * Us.force] : [o.dir[0], jr.haut, o.dir[1]],
      M = Be["main_" + g],
      y = s.epaule(g, l),
      m = l[M].p.map((A, D) => A + b[D] * jr.loin - y[D]),
      S = Math.min(1, jr.portee / _f(...m));
    o.devant ||
      s.viser(
        { [g]: { p: y.map((A, D) => A + m[D] * S), n: U.tourner(l[M].r, a.mains[g].n), z: U.tourner(l[M].r, [0, -1, 0]), vif: 2 } },
        { cap: p, portee: 0.6, pMax: 0.4 },
      );
    const C = i.K.vitesseCentre(),
      E = C[0] * o.dir[0] + C[2] * o.dir[1];
    if (
      (d < (o.devant ? Us.bout : jr.contact) &&
        t.entrainer(
          i,
          b.map((A) => A * jr.force * o.elan * (t.force || 1) * (t.tonus || 1) * Math.min(1, o.t / jr.monte)),
        ),
      !o.devant && o.t < ob.temps && d < jr.contact)
    ) {
      o.jambe ??= (() => {
        const D = i.lire(),
          v = (L) => {
            const w = D[Be["pied_" + L]].p;
            return w[0] * o.dir[0] + w[2] * o.dir[1];
          };
        return v("g") > v("d") ? "g" : "d";
      })();
      const A = ob.force * o.elan * (t.force || 1) * (t.tonus || 1) * Math.min(1, o.t / jr.monte);
      t.balayer(i, o.jambe, [-o.dir[0] * A, 0, -o.dir[1] * A]);
    }
    if (o.t > jr.dure[1] || d > (o.devant ? Us.bout : jr.contact) || (o.t > jr.dure[0] && E > jr.part)) {
      (s.finir(), o.devant && t.marche && t.arreter());
      for (const A of Object.keys(o.jambes)) t.pose[A] = o.jambes[A];
      return ((n.vite = E), E > 0.7 ? "lance" : "rate");
    }
    return null;
  };
}
var jn = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  A5 = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Zn = (e, t) => e.map((n) => n * t),
  T5 = (e) => Math.hypot(...e),
  yf = (e) => Zn(e, 1 / (T5(e) || 1)),
  xf = (e) => ((e = Math.max(0, Math.min(1, e))), e * e * (3 - 2 * e)),
  Il = {
    crochet: { membre: { place: 0.34, portee: 0.6 }, arme: 0.24, duree: 0.2, large: 0.42, devant: 0.05, traverse: 0.22, coude: [0.9, 0.35, -0.2] },
    uppercut: {
      membre: { place: 0.38, portee: 0.58 },
      arme: 0.26,
      duree: 0.15,
      large: 0.06,
      devant: 0.16,
      bas: 0.42,
      traverse: 0.25,
      coude: [0.25, -0.9, -0.3],
    },
    poussee: {
      membre: { place: 0.46, portee: 0.62 },
      arme: 0.18,
      duree: 0.34,
      traverse: 0.35,
      force: 0.8,
      coude: [0.8, -0.5, -0.2],
      deux: !0,
      main: "ouverte",
    },
    circulaire: {
      membre: { place: 0.6, loin: 0.66, portee: 0.88 },
      arme: 0.3,
      duree: 0.26,
      large: 0.5,
      devant: 0.2,
      traverse: 0.3,
      monte: 0.02,
      soutient: 0.9,
    },
  },
  P5 = (e, t) => (Il[t] ? { ...e, ...Il[t].membre } : e);
function cb(e, t, n) {
  const r = yf([t[0] - e[0], 0, t[2] - e[2]]),
    i = [r[2], 0, -r[0]];
  return { f: r, cote: Zn(i, n === "g" ? 1 : -1) };
}
function R5(e, t, n, r, i) {
  const s = Il[e],
    { f: a, cote: o } = cb(t, n, r);
  if ((e === "circulaire" && n[1] > t[1] + s.monte && (n = [n[0], t[1] + s.monte, n[2]]), e === "poussee")) {
    const d = xf(i),
      c = jn(n, Zn(o, 0.09));
    return { p: jn(jn(t, Zn(A5(c, t), 0.45 + 0.55 * d)), Zn(a, (s.traverse * Math.max(0, i - 0.6)) / 0.4)), sens: a };
  }
  if (e === "uppercut") {
    const d = jn(jn(t, Zn(o, s.large)), jn(Zn(a, s.devant), [0, -s.bas, 0])),
      c = jn(n, [0, (s.traverse * Math.max(0, i - 0.7)) / 0.3, 0]),
      h = xf(i),
      g = jn(n, jn(Zn(a, -0.12), [0, -0.3, 0]));
    return { p: y0(d, g, c, h), sens: yf(jn([0, 1, 0], Zn(a, 0.35))) };
  }
  if (e === "circulaire") {
    const d = jn(jn(t, Zn(o, s.large)), jn(Zn(a, s.devant), [0, (n[1] - t[1]) * 0.8, 0])),
      c = jn(n, jn(Zn(o, 0.05 - (s.traverse * Math.max(0, i - 0.6)) / 0.4), Zn(a, -0.02))),
      h = jn(n, jn(Zn(o, 0.5), Zn(a, -0.1)));
    return {
      p: y0(d, h, c, xf(i)),
      sens: yf(jn(jn(Zn(o, -1), Zn(a, 0.45)), [0, s.soutient, 0])),
      genou: jn(jn(Zn(a, 1), Zn(o, 0.35)), [0, 0.35, 0]),
    };
  }
  const l = jn(jn(t, Zn(o, s.large)), jn(Zn(a, s.devant), [0, n[1] - t[1], 0])),
    u = jn(n, Zn(o, (-s.traverse * Math.max(0, i - 0.6)) / 0.4)),
    f = jn(n, jn(Zn(o, 0.34), Zn(a, -0.04))),
    p = xf(i);
  return { p: y0(l, f, u, p), sens: yf(jn(Zn(o, -1), Zn(a, 0.35))) };
}
var y0 = (e, t, n, r) => [0, 1, 2].map((i) => Pt(1 - r, 2) * e[i] + 2 * r * (1 - r) * t[i] + r * r * n[i]);
function C5(e, t, n, r) {
  const i = Il[e].coude,
    { f: s, cote: a } = cb(t, n, r);
  return jn(jn(Zn(a, i[0]), [0, i[1], 0]), Zn(s, i[2]));
}
var ss = Math.PI / 180,
  L5 = [1, 0, 0],
  ub = [0, 1, 0],
  Sf = [0, 0, 1],
  Io = (e) => U.axeAngle(L5, e * ss),
  bu = (e) => U.axeAngle(ub, e * ss),
  x0 = (e) => U.axeAngle(Sf, e * ss),
  ua = (e, t) => Ii(qt[e], t),
  pb = (e) => (e === "g" ? 1 : -1),
  fb = {
    tronc: ["ventre", "torse"],
    tete: ["tete"],
    ...Object.fromEntries(
      ["g", "d"].flatMap((e) => [
        ["bras_" + e, ["bras_" + e, "avantbras_" + e, "main_" + e]],
        ["jambe_" + e, ["cuisse_" + e, "tibia_" + e, "pied_" + e]],
      ]),
    ),
  },
  I5 = Object.keys(fb),
  Do = (e) => fb[e].map((t) => Be[t]);
function D5(e, { leve: t = 0, vers: n = 0, tourne: r = 0, coude: i = 8, poignet: s = 0, paume: a = 0 } = {}) {
  const o = pb(e),
    l = n * ss,
    u = U.mul(U.axeAngle([-Math.cos(l), 0, o * Math.sin(l)], t * ss), bu(-r * o)),
    [f, p, d] = Do("bras_" + e);
  return { [f]: ua(f, u), [p]: ua(p, Io(-i)), [d]: ua(d, U.mul(bu(-a * o), Io(-s))) };
}
function N5(e, { leve: t = 0, ecarte: n = 0, tourne: r = 0, genou: i = 0, pointe: s = 0 } = {}) {
  const a = pb(e),
    [o, l, u] = Do("jambe_" + e);
  return { [o]: ua(o, U.mul(x0(n * a), U.mul(bu(r * a), Io(-t)))), [l]: ua(l, Io(i)), [u]: ua(u, Io(s)) };
}
function O5({ penche: e = 0, tourne: t = 0, incline: n = 0 } = {}) {
  const [r, i] = Do("tronc"),
    s = (a) => U.mul(bu(t * a[1]), U.mul(x0(-n * a[2]), Io(e * a[0])));
  return { [r]: ua(r, s([0.5, 0.28, 0.48])), [i]: ua(i, s([0.5, 0.72, 0.52])) };
}
function db({ baisse: e = 0, tourne: t = 0, incline: n = 0 } = {}) {
  const r = Be.tete;
  return { [r]: ua(r, U.mul(bu(t), U.mul(x0(-n), Io(e)))) };
}
function hb({ bras: e = {}, jambes: t = {}, buste: n, tete: r } = {}) {
  const i = {};
  for (const s of ["g", "d"]) (e[s] && Object.assign(i, D5(s, e[s])), t[s] && Object.assign(i, N5(s, t[s])));
  return (n && Object.assign(i, O5(n)), r && Object.assign(i, db(r)), i);
}
function U5(e) {
  const t = (p) => U.mul(U.inv(e[qt[p].iParent].r), e[p].r),
    n = (p) => {
      const d = t(p);
      return (2 * Math.atan2(d[0], d[3])) / ss;
    },
    r = (p, d) => Math.acos(Math.max(-1, Math.min(1, p[0] * d[0] + p[1] * d[1] + p[2] * d[2]))) / ss,
    i = (p) => (((p % 360) + 540) % 360) - 180,
    s = {};
  for (const p of ["g", "d"]) {
    const d = U.tourner(U.inv(e[Be.torse].r), U.tourner(e[Be["bras_" + p]].r, [0, -1, 0])),
      c = U.tourner(U.inv(e[0].r), U.tourner(e[Be["cuisse_" + p]].r, [0, -1, 0]));
    ((s["epaule_" + p] = r(d, [0, -1, 0])),
      (s["coude_" + p] = Math.abs(i(n(Be["avantbras_" + p])))),
      (s["hanche_" + p] = Math.atan2(c[2], -c[1]) / ss),
      (s["genou_" + p] = i(n(Be["tibia_" + p]))),
      (s["cheville_" + p] = i(n(Be["pied_" + p]))));
  }
  const a = U.tourner(e[Be.torse].r, ub),
    o = U.tourner(e[0].r, Sf),
    l = Math.hypot(o[0], o[2]) || 1;
  s.buste = Math.atan2((a[0] * o[0] + a[2] * o[2]) / l, a[1]) / ss;
  const u = U.tourner(U.inv(e[0].r), U.tourner(e[Be.torse].r, Sf));
  s.torsion = Math.atan2(u[0], u[2]) / ss;
  const f = U.tourner(U.inv(e[Be.torse].r), U.tourner(e[Be.tete].r, Sf));
  return ((s.tete = Math.atan2(f[0], f[2]) / ss), (s.nuque = -Math.asin(Math.max(-1, Math.min(1, f[1]))) / ss), s);
}
var Ef = {
  debout: "debout",
  accroupi: "accroupi",
  assis: "assis sur un siège",
  assis_sol: "assis par terre",
  genoux: "à genoux",
  quatre_pattes: "à quatre pattes",
  dos: "allongé sur le dos",
  ventre: "allongé sur le ventre",
  cote: "allongé sur le côté",
  air: "en l'air",
  chute: "en train de tomber",
  releve: "en train de se relever",
};
function Mu(e, t) {
  if (e.pose_tenue) return e.pose_tenue;
  const n = e.lire(),
    r = n[0].p,
    i = r[1] - t.hauteurSol(r[0], r[2]),
    s = U.tourner(n[0].r, [0, 1, 0]),
    a = U.tourner(n[Be.torse].r, [0, 0, 1]),
    o = ["pied_g", "pied_d"].map((l) => {
      const u = n[Be[l]].p;
      return u[1] - t.hauteurSol(u[0], u[2]);
    });
  return Math.min(...o) > 0.2 && i > 0.6
    ? "air"
    : e.mouv?.genre === "releve"
      ? "releve"
      : e.mouv?.genre === "chute" && (i > 0.45 || e.reste)
        ? "chute"
        : e.debout !== !1
          ? i > 0.78
            ? "debout"
            : "accroupi"
          : Math.abs(s[1]) < 0.55
            ? a[1] > 0.5
              ? "dos"
              : a[1] < -0.5
                ? "ventre"
                : "cote"
            : i > 0.35
              ? "genoux"
              : "assis_sol";
}
function mb(e, t, n = 0.025) {
  const r = e.lire(),
    i = [];
  return (
    qt.forEach((s, a) => {
      const o = s.forme,
        l =
          o.type === "capsule"
            ? [1, -1].map((u) => {
                const f = U.tourner(r[a].r, [0, u * o.h, 0]);
                return [r[a].p[0] + f[0], r[a].p[1] + f[1] - o.r, r[a].p[2] + f[2]];
              })
            : o.type === "sphere"
              ? [[r[a].p[0], r[a].p[1] - o.r, r[a].p[2]]]
              : [1, -1].flatMap((u) =>
                  [1, -1].flatMap((f) =>
                    [1, -1].map((p) => {
                      const d = U.tourner(r[a].r, [u * o.t[0], f * o.t[1], p * o.t[2]]);
                      return [r[a].p[0] + d[0], r[a].p[1] + d[1], r[a].p[2] + d[2]];
                    }),
                  ),
                );
      for (const u of l) {
        const f = F5(t, u);
        if (u[1] - f.h < n && u[1] - f.h > -0.08) {
          i.push({ os: s.nom, sur: f.nom, p: u });
          break;
        }
      }
    }),
    i
  );
}
function F5(e, [t, n, r]) {
  let i = e.hauteurSol(t, r),
    s = "sol";
  for (const a of e.structures) {
    if (a.praticable || a.forme.type !== "boite" || !a.pos) continue;
    const [o, l, u] = a.forme.t,
      f = U.tourner(U.inv(a.rot ?? [0, 0, 0, 1]), [t - a.pos[0], 0, r - a.pos[2]]),
      p = a.pos[1] + l;
    Math.abs(f[0]) <= o && Math.abs(f[2]) <= u && p > i && p < n + 0.12 && ((i = p), (s = a.nom));
  }
  return { h: i, nom: s };
}
function z5(e, t, { de: n = 0.2, a: r = 1.1, rayon: i = 9 } = {}) {
  const s = t.lire()[0].p;
  return e.structures
    .filter((a) => !a.praticable && a.forme.type === "boite" && a.nom !== "limite")
    .map((a) => {
      const [o, l, u] = a.forme.t,
        f = a.rot ?? [0, 0, 0, 1],
        p = U.tourner(U.inv(f), [s[0] - a.pos[0], 0, s[2] - a.pos[2]]),
        d = Math.max(0, Math.abs(p[0]) - o),
        c = Math.max(0, Math.abs(p[2]) - u);
      return {
        nom: a.nom,
        h: a.pos[1] + l - e.hauteurSol(s[0], s[2]),
        d: Math.hypot(d, c),
        x: a.pos[0],
        z: a.pos[2],
        demi: [o, u],
        rot: f,
        structure: a,
      };
    })
    .filter((a) => a.h >= n && a.h <= r && a.d <= i)
    .sort((a, o) => a.d - o.d);
}
var wf = (e) => {
  const t = U.tourner(e, [0, 0, 1]);
  if (Math.abs(t[1]) < 0.7) return Math.atan2(t[0], t[2]);
  const n = U.tourner(e, [0, 1, 0]),
    r = t[1] < 0 ? 1 : -1;
  return Math.atan2(r * n[0], r * n[2]);
};
function S0(e, t, n, r, i = {}) {
  const s = t.K;
  return {
    m: t,
    monde: e,
    adv: n,
    p: r,
    ...i,
    get s() {
      return t.lire();
    },
    os: (a) => t.lire()[Be[a]].p,
    get bassin() {
      return t.lire()[0].p;
    },
    get cap() {
      return wf(t.lire()[0].r);
    },
    get av() {
      const a = wf(t.lire()[0].r);
      return [Math.sin(a), 0, Math.cos(a)];
    },
    get ga() {
      const a = wf(t.lire()[0].r);
      return [Math.cos(a), 0, -Math.sin(a)];
    },
    paume(a) {
      const o = t.lire(),
        l = Be["main_" + a],
        u = U.tourner(o[l].r, [(a === "g" ? -1 : 1) * ka.epais, 0, 0]);
      return o[l].p.map((f, p) => f + u[p]);
    },
    haut: (a) => {
      const o = t.lire()[Be[a]].p;
      return o[1] - e.hauteurSol(o[0], o[2]);
    },
    get posture() {
      return Mu(t, e);
    },
    get vite() {
      const a = s.vitesseCentre();
      return Math.hypot(a[0], a[1], a[2]);
    },
    get tonus() {
      return t.tonus;
    },
    supports: (a) => z5(e, t, a),
    get piliers() {
      return Qp(e);
    },
    get appuis() {
      return mb(t, e);
    },
    objets: (a) => {
      const o = t.lire()[0].p;
      return e.decor
        .filter((l) => !a || l.type === a)
        .map((l) => {
          const u = e.lireObjet(l);
          return { objet: l, type: l.type, p: u.p, r: u.r, d: Math.hypot(u.p[0] - o[0], u.p[2] - o[2]) };
        })
        .sort((l, u) => l.d - u.d);
    },
    point(a, o, l) {
      const u = t.lire()[0].p,
        f = wf(t.lire()[0].r),
        p = u[0] + Math.sin(f) * a + Math.cos(f) * o,
        d = u[2] + Math.cos(f) * a - Math.sin(f) * o;
      return [p, e.hauteurSol(u[0], u[2]) + l, d];
    },
  };
}
function Dl(e, t) {
  const n = e.lire(),
    r = e.K.centre();
  return {
    t: t.temps,
    p: Object.fromEntries(qt.map((i, s) => [i.nom, n[s].p.slice()])),
    r: n.map((i) => i.r.slice()),
    cap: e.K.capCourant(n[0].r),
    centre: r.slice(),
    posture: Mu(e, t),
    debout: e.debout !== !1,
  };
}
var E0 = {
    deplacements: "Se déplacer",
    rotations: "Se tourner et regarder",
    postures: "Se tenir",
    bras: "Les bras",
    jambes: "Les jambes",
    gestes: "Gestes et attitudes",
    objets: "Avec des objets",
    combat: "Combat",
    esquives: "Esquives et bonds",
    chutes: "Tomber et se relever",
  },
  vb = { lent: 0.6, normal: 1, vif: 1.55 },
  Tt = {
    cote: (e = "d") => ({ genre: "cote", valeurs: ["g", "d"], defaut: e }),
    cotes: (e = "d") => ({ genre: "cote", valeurs: ["g", "d", "deux"], defaut: e }),
    nombre: (e, t, n, r = "", i = null) => ({
      genre: "nombre",
      min: e,
      max: t,
      defaut: n,
      unite: r,
      pas: i ?? (t - e > 20 ? 5 : t - e > 3 ? 0.5 : 0.1),
    }),
    fois: (e = 1, t = 12) => ({ genre: "nombre", min: 1, max: t, defaut: e, unite: "fois", pas: 1, entier: !0 }),
    choix: (e, t) => ({ genre: "choix", valeurs: e, defaut: t }),
  },
  B5 = {
    vitesse: { genre: "choix", valeurs: Object.keys(vb), defaut: "normal" },
    ampleur: { genre: "nombre", min: 0.4, max: 1.3, defaut: 1, unite: "", pas: 0.1 },
    tenir: { genre: "nombre", min: 0, max: 30, defaut: null, unite: "s", pas: 0.5 },
  },
  w0 = (e) => ({ ...e.params, ...(e.natif ? {} : B5) });
function pa(e, t = {}) {
  const n = {},
    r = [];
  for (const [i, s] of Object.entries(w0(e))) {
    const a = t?.[i];
    if (a == null) {
      n[i] = s.defaut;
      continue;
    }
    if (s.genre === "compo") {
      ((n[i] = compoSure(a)), n[i].etapes.length || r.push(i + " : aucune étape à jouer"));
      continue;
    }
    if (s.genre === "nombre") {
      const o = +a;
      Number.isFinite(o)
        ? (n[i] = Math.max(s.min, Math.min(s.max, s.entier ? Math.round(o) : o)))
        : (r.push(i + " : nombre attendu"), (n[i] = s.defaut));
    } else s.valeurs.includes(a) ? (n[i] = a) : (r.push(i + " : " + s.valeurs.join(", ")), (n[i] = s.defaut));
  }
  for (const i of Object.keys(t ?? {})) i in n || r.push("paramètre inconnu : " + i);
  return { p: n, erreurs: r };
}
var k5 = [
    "bras",
    "jambes",
    "buste",
    "tete",
    "regard",
    "mains",
    "bassin",
    "aller",
    "placer",
    "porter",
    "souple",
    "lacher",
    "retient",
    "lever",
    "renoncer",
    "doigts",
    "rester",
    "campe",
    "relacher",
    "pese",
    "si",
    "saisir",
    "guide",
  ],
  j5 = new Set(["nom", "duree", "tenir", "jusqua", "max", "faut", "vite", ...k5]),
  A0 = (e, t, n = null) => (typeof e.etapes == "function" ? e.etapes(t, n) : e.etapes),
  Ni = (e, t) => (typeof e.prend == "function" ? e.prend(t) : (e.prend ?? []));
function G5(e) {
  const t = [],
    n = (s) => t.push((e?.id ?? "?") + " : " + s);
  if (!e || typeof e != "object") return ["fiche : objet attendu"];
  if (
    (/^[a-z0-9_]+$/.test(e.id ?? "") || n("identifiant invalide"),
    E0[e.famille] || n("famille inconnue " + e.famille),
    e.titre || n("sans titre"),
    !Array.isArray(e.mots) || !e.mots.length)
  )
    n("aucun mot ne la désigne");
  else
    for (const s of e.mots)
      try {
        new RegExp(s);
      } catch {
        n("mots illisibles : " + s);
      }
  for (const s of [...(e.de ?? []), ...(e.vers ? [e.vers] : [])]) Ef[s] || n("posture inconnue " + s);
  for (const [s, a] of Object.entries(e.params ?? {})) (!a?.genre || a.defaut === void 0) && n("paramètre mal décrit " + s);
  if (e.natif) return (typeof e.natif != "function" && n("natif : fonction attendue"), t);
  const { p: r } = pa(e);
  for (const s of Ni(e, r)) I5.includes(s) || n("région inconnue " + s);
  let i = null;
  try {
    i = A0(e, r);
  } catch (s) {
    return (n("ses étapes ne se construisent pas : " + s.message), t);
  }
  if (
    (!Array.isArray(i) || !i.length
      ? n("sans étape")
      : i.forEach((s, a) => {
          s.nom || n("étape " + (a + 1) + " sans nom");
          for (const o of Object.keys(s)) j5.has(o) || n("étape " + s.nom + " : " + o + " inconnu");
          !(s.duree > 0) &&
            !s.jusqua &&
            !s.aller &&
            !s.placer &&
            !s.porter &&
            !s.lever &&
            !(s.tenir > 0) &&
            n("étape " + s.nom + " : ni durée ni but mesuré");
        }),
    !Array.isArray(e.attendu) || !e.attendu.length)
  )
    n("ne dit pas ce que l'on doit constater");
  else for (const s of e.attendu) (typeof s[0] != "string" || typeof s[1] != "function") && n("résultat attendu mal écrit");
  return t;
}
var nr = Math.PI / 180,
  _u = (e, t) => Math.hypot(e[0] - t[0], e[2] - t[2]),
  No = (e) => (e === "deux" ? ["g", "d"] : [e]),
  Af = (e) => (e === "g" ? "d" : "g"),
  an = (e, t) => Object.fromEntries(No(e).map((n) => [n, typeof t == "function" ? t(n) : t])),
  Tr = (e, t) => Array.from({ length: e }, (n, r) => t(r)).flat(),
  fa = (e) => No(e.cote).map((t) => "bras_" + t),
  Tf = (e) => ["jambe_g", "jambe_d", "tronc"],
  li = (e, t) => Math.atan2(Math.sin(e - t), Math.cos(e - t)),
  Vi = ["debout", "accroupi", "assis", "assis_sol", "genoux"],
  Nl = [
    "banc",
    "tabouret",
    "bloc",
    "table",
    "mur",
    "pilier",
    "marche",
    "haie",
    "caisse",
    "coffre",
    "tonneau",
    "rocher",
    "baton",
    "partenaire",
    "centre",
  ];
function Pr(e, t) {
  const n = e.bassin;
  if (t === "centre") return { x: 0, y: 1, z: 0, h: 0, rayon: 0 };
  if (t === "partenaire") {
    const l = e.adv?.lire();
    return l ? { x: l[0].p[0], y: l[3].p[1], z: l[0].p[2], h: 1.7, rayon: 0.25, perso: !0 } : null;
  }
  const r = e.objets(t)[0];
  if (r) {
    const l = r.objet.forme,
      u = l.type === "boite" ? Math.max(l.t[0], l.t[2]) : l.r;
    return { x: r.p[0], y: r.p[1], z: r.p[2], h: r.p[1] + (l.type === "boite" ? l.t[1] : (l.h ?? l.r)), rayon: u, objet: r.objet };
  }
  let i = e.monde.structures.filter((l) => l.nom === t);
  if ((t === "marche" && (i = i.filter((l) => l.pos[1] > 0.4)), !i.length)) return null;
  const s = (l) => Math.hypot(l.pos[0] - n[0], l.pos[2] - n[2]),
    a = i.sort((l, u) => s(l) - s(u))[0],
    o = a.forme;
  return {
    x: a.pos[0],
    y: a.pos[1],
    z: a.pos[2],
    h: a.pos[1] + (o.type === "boite" ? o.t[1] : o.h),
    rayon: o.type === "boite" ? 0 : o.r,
    demi: o.type === "boite" ? [o.t[0], o.t[2]] : null,
    structure: a,
    praticable: a.praticable,
  };
}
function yu(e, t) {
  if (e.demi) {
    const [s, a] = e.demi,
      o = t[0] - e.x,
      l = t[2] - e.z,
      u = Math.max(-s, Math.min(s, o)),
      f = Math.max(-a, Math.min(a, l));
    let p = [o - u, l - f];
    const d = Math.hypot(...p);
    return (d < 1e-4 ? (p = [0, l < 0 ? -1 : 1]) : (p = [p[0] / d, p[1] / d]), { x: e.x + u, z: e.z + f, n: p, d });
  }
  const n = t[0] - e.x,
    r = t[2] - e.z,
    i = Math.hypot(n, r) || 1;
  return { x: e.x + (n / i) * e.rayon, z: e.z + (r / i) * e.rayon, n: [n / i, r / i], d: i - e.rayon };
}
function T0(e, t, n = 0.5) {
  const r = Pr(e, t);
  if (!r) return null;
  if (t === "centre") return { x: 0, z: 0 };
  if (r.praticable) return { x: r.x, z: r.z };
  const i = yu(r, e.bassin);
  return { x: i.x + i.n[0] * n, z: i.z + i.n[1] * n, face: Math.atan2(-i.n[0], -i.n[1]), L: r };
}
var q5 = (e, t) => ({
    nom: "se placer",
    placer: (n) => {
      const r = Pr(n, e);
      if (!r || r.praticable) return {};
      const i = yu(r, n.bassin),
        s = li(Math.atan2(-i.n[0], -i.n[1]), n.cap);
      return { avant: Math.max(-0.3, Math.min(0.35, i.d - t)), tourne: Math.abs(s) > 0.15 ? s / nr : 0 };
    },
    max: 4,
  }),
  gb = (e, t = 1.1) => {
    if (!e?.monde?.rayon) return [];
    const n = e.bassin,
      r = e.av,
      i = e.ga;
    let s = t;
    for (const a of [0.25, 0.6])
      for (const o of [-0.2, 0.2]) {
        const l = [n[0] + i[0] * o + r[0] * 0.1, e.monde.hauteurSol(n[0], n[2]) + a, n[2] + i[2] * o + r[2] * 0.1],
          u = t + 0.1,
          f = e.monde.rayon(l, [l[0] - r[0] * u, l[1], l[2] - r[2] * u]);
        f !== null && (s = Math.min(s, f * u - 0.1));
      }
    return s > t - 0.05
      ? []
      : [
          {
            nom: "s'écarter de ce qu'il a derrière lui",
            placer: () => ({ avant: Math.min(1.5, t - s) }),
            jusqua: (a) => !a.m.marche && !a.m.frein && a.m.aplomb() && a.vite < 0.12,
            max: 6,
          },
        ];
  };
function bb(e, t, n, r = 0.1) {
  const i = e.bassin;
  if (!t.demi) {
    const c = yu(t, i);
    return { x: c.x + c.n[0] * n, z: c.z + c.n[1] * n, face: Math.atan2(-c.n[0], -c.n[1]), bord: c };
  }
  const [s, a] = t.demi,
    o = i[0] - t.x,
    l = i[2] - t.z,
    u = Math.abs(o) - s > Math.abs(l) - a,
    f = u ? [Math.sign(o) || 1, 0] : [0, Math.sign(l) || 1],
    p = (c, h) => Math.max(-Math.max(0, h - r), Math.min(Math.max(0, h - r), c)),
    d = u ? { x: t.x + f[0] * s, z: t.z + p(l, a), n: f } : { x: t.x + p(o, s), z: t.z + f[1] * a, n: f };
  return { x: d.x + f[0] * n, z: d.z + f[1] * n, face: Math.atan2(-f[0], -f[1]), bord: d };
}
var Ol = (e, t = {}) => ({
    nom: "se placer",
    placer: (n) => {
      const r = e(n);
      if (!r) return {};
      const i = n.bassin,
        s = [r.x - i[0], r.z - i[2]],
        a = n.av,
        o = n.ga,
        l = li(r.face, n.cap);
      return {
        avant: Math.max(-0.4, Math.min(0.5, s[0] * a[0] + s[1] * a[2])),
        gauche: Math.max(-0.4, Math.min(0.4, s[0] * o[0] + s[1] * o[2])),
        tourne: Math.abs(l) > 0.1 ? l / nr : 0,
      };
    },
    jusqua: (n) => !n.m.marche && !n.m.frein && (n.m.aplomb() || n.vite < 0.05),
    max: 5,
    ...t,
  }),
  V5 = { devant: [1, 0], derriere: [-1, 0], gauche: [0, 1], droite: [0, -1] },
  H5 = (e, t, n) => _u(e.p.bassin, t.p.bassin) > n,
  X5 = [
    {
      id: "marcher",
      famille: "deplacements",
      titre: "Marcher",
      mots: ["\\b(marche|avance|va (tout )?(droit|devant)|fai[st] (quelques|deux|trois|quatre|cinq|\\d+) pas|me deplace|se deplace)\\b"],
      params: { distance: Tt.nombre(0.5, 12, 2.5, "m"), sens: Tt.choix(["devant", "gauche", "droite", "derriere"], "devant") },
      prend: ["jambe_g", "jambe_d"],
      etapes: (e) => [
        {
          nom: "marcher",
          aller: (t) => {
            const [n, r] = V5[e.sens],
              i = t.point(n * e.distance, r * e.distance, 0);
            return { x: i[0], z: i[2] };
          },
        },
      ],
      attendu: [
        ["il a parcouru la distance demandée", (e, t, n, r) => Math.abs(_u(e.p.bassin, t.p.bassin) - r.distance) < 0.5],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "courir",
      famille: "deplacements",
      titre: "Courir",
      mots: ["\\b(court|cours|fonce|sprinte|galope|trottine)\\b"],
      params: { distance: Tt.nombre(3, 14, 7, "m") },
      prend: ["jambe_g", "jambe_d", "bras_g", "bras_d", "tronc"],
      etapes: (e) => [
        {
          nom: "courir",
          aller: (t) => {
            const n = t.point(e.distance, 0, 0),
              r = t.monde.demiArene - 1;
            return { x: Math.max(-r, Math.min(r, n[0])), z: Math.max(-r, Math.min(r, n[2])), course: !0 };
          },
        },
      ],
      attendu: [
        ["il a avancé en courant", (e, t, n, r) => H5(e, t, Math.min(2, r.distance * 0.5))],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "aller_vers",
      famille: "deplacements",
      titre: "Aller vers un endroit",
      mots: [
        "\\b(va|vais|marche|avance|me dirige|se dirige|rejoint|rejoins|m'approche|s'approche|approche|retourne|monte|court|cours|fonce)\\b.*\\b(vers|jusqu|au|a la|a l'|devant|pres|du|de la|sur)\\b",
      ],
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "banc"), allure: Tt.choix(["marche", "course"], "marche") },
      prend: ["jambe_g", "jambe_d"],
      etapes: (e) => [
        {
          nom: "aller",
          aller: (t) => {
            const n = T0(t, e.lieu, e.lieu === "partenaire" ? 0.9 : 0.42);
            return n && { ...n, course: e.allure === "course" };
          },
        },
      ],
      attendu: [
        [
          "il est arrivé devant",
          (e, t, n, r, i) => {
            const s = Pr(i, r.lieu);
            return r.lieu === "centre"
              ? Math.hypot(t.p.bassin[0], t.p.bassin[2]) < 0.6
              : s.praticable
                ? Math.hypot(s.x - t.p.bassin[0], s.z - t.p.bassin[2]) < 0.8
                : yu(s, t.p.bassin).d < (r.lieu === "partenaire" ? 1.5 : r.allure === "course" ? 1.4 : 0.85);
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "reculer",
      famille: "deplacements",
      titre: "Reculer face à soi",
      mots: ["\\b(recule|marche a reculons|pas en arriere)\\b"],
      params: { distance: Tt.nombre(0.3, 2.5, 0.7, "m") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) => {
        const t = Math.max(1, Math.round(e.distance / 0.36));
        return Tr(t, (n) => ({ nom: "pas " + (n + 1), placer: { avant: -e.distance / t } }));
      },
      attendu: [
        [
          "il a reculé",
          (e, t, n, r) => {
            const i = [t.p.bassin[0] - e.p.bassin[0], t.p.bassin[2] - e.p.bassin[2]];
            return -(i[0] * Math.sin(e.cap) + i[1] * Math.cos(e.cap)) > r.distance * 0.55;
          },
        ],
        ["il regarde toujours du même côté", (e, t) => Math.abs(li(e.cap, t.cap)) < 0.45],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "pas_cote",
      famille: "deplacements",
      titre: "Pas de côté",
      mots: ["\\bpas (de|sur le|sur la|a|vers la|vers) (cote|gauche|droite)", "\\b(me decale|se decale|decale)\\b"],
      params: { cote: Tt.cote("g"), distance: Tt.nombre(0.6, 2, 0.8, "m") },
      natif: (e) => ({ action: { type: "esquiver", dash: !0, direction: e.cote === "g" ? "gauche" : "droite", distance: e.distance } }),
    },
    {
      id: "pas_avant",
      famille: "deplacements",
      titre: "Un petit pas en avant",
      mots: ["\\bpetit pas( en avant)?\\b", "\\bun pas( en avant| vers l'avant)?\\b"],
      params: { distance: Tt.nombre(0.15, 0.5, 0.3, "m") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) => [{ nom: "pas", placer: { avant: e.distance } }],
      attendu: [
        [
          "il a avancé",
          (e, t, n, r) => {
            const i = [t.p.bassin[0] - e.p.bassin[0], t.p.bassin[2] - e.p.bassin[2]];
            return i[0] * Math.sin(e.cap) + i[1] * Math.cos(e.cap) > r.distance * 0.5;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "eloigner",
      famille: "deplacements",
      titre: "S'éloigner du partenaire",
      mots: ["\\b(m'eloigne|s'eloigne|eloigne|prends mes distances|prend ses distances)\\b"],
      params: { distance: Tt.nombre(1, 8, 2.5, "m") },
      prend: ["jambe_g", "jambe_d"],
      etapes: (e) => [
        {
          nom: "s'éloigner",
          aller: (t) => {
            const n = t.adv.lire()[0].p,
              r = t.bassin,
              i = [r[0] - n[0], r[2] - n[2]],
              s = Math.hypot(...i) || 1,
              a = t.monde.demiArene - 1;
            return { x: Math.max(-a, Math.min(a, r[0] + (i[0] / s) * e.distance)), z: Math.max(-a, Math.min(a, r[2] + (i[1] / s) * e.distance)) };
          },
        },
      ],
      attendu: [
        [
          "il est plus loin qu'avant",
          (e, t, n, r, i) => {
            const s = i.adv.lire()[0].p;
            return Math.hypot(t.p.bassin[0] - s[0], t.p.bassin[2] - s[2]) > Math.hypot(e.p.bassin[0] - s[0], e.p.bassin[2] - s[2]) + 0.5;
          },
        ],
      ],
    },
    {
      id: "tourner_autour",
      famille: "deplacements",
      titre: "Faire le tour de quelque chose",
      mots: ["\\b(tourne|marche) autour\\b", "\\b(fais|fait) le tour\\b", "\\bcontourne\\b"],
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "pilier"), cote: Tt.cote("g") },
      prend: ["jambe_g", "jambe_d"],
      etapes: (e) =>
        Tr(6, (t) => ({
          nom: "côté " + (t + 1),
          aller: (n) => {
            const r = Pr(n, e.lieu);
            if (!r) return null;
            const i = n.depart.p.bassin,
              s = Math.atan2(i[0] - r.x, i[2] - r.z),
              a = (r.demi ? Math.hypot(...r.demi) : r.rayon) + 0.75,
              o = s + ((e.cote === "g" ? -1 : 1) * (t + 1) * Math.PI) / 3;
            return { x: r.x + Math.sin(o) * a, z: r.z + Math.cos(o) * a };
          },
        })),
      attendu: [
        [
          "il est passé derrière",
          (e, t, n, r, i) => {
            const s = Pr(i, r.lieu),
              a = n["côté 3"].p.bassin,
              o = [e.p.bassin[0] - s.x, e.p.bassin[2] - s.z],
              l = [a[0] - s.x, a[2] - s.z];
            return o[0] * l[0] + o[1] * l[1] < 0;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "cent_pas",
      famille: "deplacements",
      titre: "Faire les cent pas",
      mots: ["\\bcent pas\\b", "\\b(va|vais|marche) et (vient|viens)\\b", "\\ballers?[ -]retours?\\b"],
      params: { fois: Tt.fois(2, 5), distance: Tt.nombre(1.5, 5, 2, "m") },
      prend: ["jambe_g", "jambe_d"],
      etapes: (e) =>
        Tr(e.fois, (t) =>
          [1, 0].map((n) => ({
            nom: (n ? "aller " : "retour ") + (t + 1),
            aller: (r) => {
              const i = r.depart.p.bassin,
                s = r.depart.cap;
              return { x: i[0] + Math.sin(s) * e.distance * n, z: i[2] + Math.cos(s) * e.distance * n };
            },
          })),
        ),
      attendu: [
        ["il est revenu là d'où il partait", (e, t) => _u(e.p.bassin, t.p.bassin) < 0.6],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
  ],
  Pf = (e, t) => li(t.cap, e.cap) / nr,
  xu = (e) => {
    const t = e.r[3],
      n = U.tourner(t, [0, 0, 1]);
    return { cap: Math.atan2(n[0], n[2]), haut: Math.asin(n[1]) / nr };
  },
  W5 = (e, t) => Math.atan2(t.x - e.bassin[0], t.z - e.bassin[2]),
  Mb = { gauche: { tourne: 65 }, droite: { tourne: -65 }, haut: { baisse: -45 }, bas: { baisse: 42 }, devant: {}, derriere: { tourne: 72 } },
  $5 = [
    {
      id: "se_tourner",
      famille: "rotations",
      titre: "Se tourner",
      mots: ["\\b(me tourne|se tourne|tourne|pivote|quart de tour)\\b"],
      params: { cote: Tt.cote("g"), angle: Tt.nombre(15, 180, 90, "degres") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) => [{ nom: "pivoter", placer: { tourne: (e.cote === "g" ? 1 : -1) * e.angle }, max: 9 }],
      attendu: [
        [
          "il a tourné de l'angle demandé",
          (e, t, n, r) => {
            const i = Pf(e, t) * (r.cote === "g" ? 1 : -1),
              s = r.angle > 160 && i < 0 ? i + 360 : i;
            return Math.abs(s - r.angle) < 18;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "demi_tour",
      famille: "rotations",
      titre: "Demi-tour",
      mots: ["\\bdemi[ -]tour\\b", "\\b(me|se) retourne\\b"],
      params: { cote: Tt.cote("g") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) =>
        Tr(2, (t) => ({
          nom: "quart " + (t + 1),
          placer: (n) => ({ tourne: li(n.depart.cap + ((e.cote === "g" ? 1 : -1) * (t + 1) * Math.PI) / 2, n.cap) / nr }),
          max: 7,
        })),
      attendu: [
        ["il regarde de l'autre côté", (e, t) => Math.abs(Math.abs(Pf(e, t)) - 180) < 20],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "tour_complet",
      famille: "rotations",
      titre: "Tour complet sur soi-même",
      mots: ["\\btour complet\\b", "\\btour sur (moi|soi|lui)\\b", "\\btourne sur (moi|soi|lui)\\b"],
      params: { cote: Tt.cote("g") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) =>
        Tr(4, (t) => ({
          nom: "quart " + (t + 1),
          placer: (n) => ({ tourne: li(n.depart.cap + ((e.cote === "g" ? 1 : -1) * (t + 1) * Math.PI) / 2, n.cap) / nr }),
          max: 7,
        })),
      attendu: [
        ["à mi-chemin il tournait le dos", (e, t, n) => Math.abs(Math.abs(Pf(e, n["quart 2"])) - 180) < 25],
        ["il est revenu face à son point de départ", (e, t) => Math.abs(Pf(e, t)) < 20],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "faire_face",
      famille: "rotations",
      titre: "Se mettre face à quelque chose",
      mots: [
        "\\b(fais|fait) face\\b",
        "\\b(me|se) (tourne|met|mets) (vers|face)\\b(?! (la|ma|sa) (gauche|droite))",
        "\\btourne vers\\b(?! (la|ma|sa) (gauche|droite))",
      ],
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "partenaire") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) =>
        Tr(2, (t) => ({
          nom: t ? "finir de se tourner" : "se tourner",
          placer: (n) => {
            const r = Pr(n, e.lieu),
              i = r ? li(W5(n, r), n.cap) / nr : 0;
            return { tourne: t ? i : Math.max(-95, Math.min(95, i)) };
          },
          max: 7,
        })),
      attendu: [
        [
          "il lui fait face",
          (e, t, n, r, i) => {
            const s = Pr(i, r.lieu);
            return Math.abs(li(Math.atan2(s.x - t.p.bassin[0], s.z - t.p.bassin[2]), t.cap)) < 0.35;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "regarder",
      famille: "rotations",
      titre: "Tourner la tête",
      de: Vi,
      mots: [
        "\\b(regarde|tourne la tete|tete)\\b.*\\b(gauche|droite|haut|ciel|bas|sol|pieds|devant|derriere)\\b",
        "\\b(leve|baisse) (la tete|les yeux|le regard)\\b",
      ],
      params: { ou: Tt.choix(Object.keys(Mb), "gauche") },
      prend: ["tete"],
      etapes: (e) => [{ nom: "tourner la tête", tete: Mb[e.ou], ...(e.ou === "derriere" ? { buste: { tourne: 35 } } : {}), duree: 0.45, tenir: 0.9 }],
      attendu: [
        [
          "sa tête est tournée où il faut",
          (e, t, n, r) => {
            const i = xu(e),
              s = xu(t),
              a = li(s.cap, i.cap) / nr;
            return r.ou === "gauche"
              ? a > 35
              : r.ou === "droite"
                ? a < -35
                : r.ou === "haut"
                  ? s.haut > i.haut + 25
                  : r.ou === "bas"
                    ? s.haut < i.haut - 22
                    : r.ou === "derriere"
                      ? a > 60
                      : !0;
          },
        ],
      ],
    },
    {
      id: "regarder_lieu",
      famille: "rotations",
      titre: "Regarder quelque chose",
      de: Vi,
      mots: ["\\b(regarde|observe|fixe|surveille|suis du regard|suit du regard|jette un oeil|scrute)\\b"],
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "partenaire") },
      prend: ["tete"],
      etapes: (e) => [
        {
          nom: "regarder",
          regard: (t) => {
            const n = Pr(t, e.lieu);
            return n && [n.x, n.y, n.z];
          },
          duree: 0.7,
          tenir: 1.5,
        },
      ],
      attendu: [
        [
          "sa tête s'est tournée vers lui, autant que sa nuque le permet",
          (e, t, n, r, i) => {
            const s = Pr(i, r.lieu),
              a = xu(t),
              o = t.p.tete,
              l = Math.atan2(s.x - o[0], s.z - o[2]),
              u = t.cap,
              f = li(l, u) / nr,
              p = Math.max(-68, Math.min(68, f));
            return Math.abs(li(a.cap, u) / nr - p) < 16;
          },
        ],
      ],
    },
    {
      id: "regarder_autour",
      famille: "rotations",
      titre: "Regarder autour de soi",
      de: Vi,
      mots: ["\\bregarde (tout )?(autour|partout|aux alentours)\\b", "\\bobserve les alentours\\b", "\\binspecte (les lieux|la salle|l'endroit)\\b"],
      params: {},
      prend: ["tete", "tronc"],
      etapes: () => [
        { nom: "à gauche", tete: { tourne: 60 }, buste: { tourne: 14 }, duree: 0.6, tenir: 0.35 },
        { nom: "à droite", tete: { tourne: -60 }, buste: { tourne: -14 }, duree: 1, tenir: 0.35 },
        { nom: "devant", tete: {}, buste: {}, duree: 0.5 },
      ],
      attendu: [["il a regardé des deux côtés", (e, t, n) => (li(xu(n["à gauche"]).cap, e.cap) - li(xu(n["à droite"]).cap, e.cap)) / nr > 90]],
    },
    {
      id: "tourner_buste",
      famille: "rotations",
      titre: "Tourner le buste",
      de: Vi,
      mots: ["\\btourne (le|mon|son) (buste|torse|tronc)\\b", "\\btorsion\\b"],
      params: { cote: Tt.cote("g"), angle: Tt.nombre(10, 50, 38, "degres") },
      prend: ["tronc"],
      etapes: (e) => [{ nom: "tourner", buste: { tourne: (e.cote === "g" ? 1 : -1) * e.angle }, duree: 0.6, tenir: 0.4 }],
      attendu: [
        [
          "ses épaules ont tourné",
          (e, t, n, r) => {
            const i = (s) => {
              const a = U.tourner(s.r[2], [0, 0, 1]);
              return Math.atan2(a[0], a[2]);
            };
            return (li(i(t), i(e)) / nr) * (r.cote === "g" ? 1 : -1) > r.angle * 0.55;
          },
        ],
      ],
    },
    {
      id: "incliner_buste",
      famille: "rotations",
      titre: "Incliner le buste sur le côté",
      de: Vi,
      mots: ["\\b(incline|penche)\\b.*\\b(cote|gauche|droite)\\b"],
      params: { cote: Tt.cote("g"), angle: Tt.nombre(5, 34, 24, "degres") },
      prend: ["tronc"],
      etapes: (e) => [{ nom: "incliner", buste: { incline: (e.cote === "g" ? 1 : -1) * e.angle }, duree: 0.6, tenir: 0.4 }],
      attendu: [
        [
          "son buste s'est incliné du bon côté",
          (e, t, n, r) => {
            const i = (s) => {
              const a = U.tourner(s.r[2], [0, 1, 0]);
              return (a[0] * Math.cos(s.cap) - a[2] * Math.sin(s.cap)) * (r.cote === "g" ? 1 : -1);
            };
            return i(t) - i(e) > Math.sin(r.angle * nr) * 0.5;
          },
        ],
      ],
    },
  ],
  Y5 = [1, 0, 0],
  _b = [0, 1, 0],
  P0 = (e) => U.axeAngle(Y5, e),
  Rf = (e) => U.axeAngle(_b, e),
  yb = (e) => Math.hypot(...e),
  Z5 = ["g", "d"],
  J5 = new Set(["bassin", "ventre", "torse"].map((e) => Be[e])),
  Q5 = new Set(["pied_g", "pied_d"].map((e) => Be[e])),
  Su = ["ventre", "torse", "tete"].map((e) => Be[e]),
  Ei = { cuisse: 0.122, glisse: 0.5, redresse: 1.5, penche: 1.15, vitePenche: 2, avance: 0.12, pret: 0.01, dedans: 0.075, attend: 3.2, perdu: 0.35 },
  K5 = hb({ bras: { g: { leve: 78, vers: 6, coude: 14 }, d: { leve: 78, vers: 6, coude: 14 } } }),
  eE = (e, t) => {
    const n = Be["pied_" + t],
      r = qt[n],
      i = U.tourner(
        e[n].r,
        r.art.point.map((s, a) => s - r.centre[a]),
      );
    return e[n].p.map((s, a) => s + i[a]);
  };
function tE(e, t, { genre: n, siege: r, cap: i = null }) {
  const s = e.K,
    a = s.soutien,
    o = e.lire(),
    l = { genre: n, siege: r, t: 0, etat: "poser", cap: i ?? s.capCourant(o[0].r), p: o[0].p.slice(), R: o[0].r.slice(), vide: 0, sur: 0 };
  ((l.pieds = Object.fromEntries(
    Z5.map((d) => {
      const c = o[Be["pied_" + d]],
        h = U.tourner(c.r, [0, 0, 1]),
        g = eE(o, d),
        b = t.hauteurSol(g[0], g[2]);
      return [d, { cheville: [g[0], b + qt[Be["pied_" + d]].art.point[1], g[2]], R: Rf(Math.atan2(h[0], h[2])) }];
    }),
  )),
    (l.but = [r.place?.[0] ?? l.p[0], r.h + Ei.cuisse, r.place?.[1] ?? l.p[2]]),
    e.gestes.finir(!0),
    e.arreter(),
    (e.frein = null),
    (e.suite = null));
  const u = (d, c, h) => {
      const g = c.map((M, y) => M - d[y]),
        b = yb(g);
      return b <= h ? c.slice() : d.map((M, y) => M + (g[y] * h) / b);
    },
    f = () => [Math.sin(l.cap), 0, Math.cos(l.cap)];
  ((l.avancer = (d, c, h) => {
    l.t += d;
    const g = e.lire(),
      b = a.etat?.F ?? {},
      M = (b.bassin ?? 0) + (b.cuisse_g ?? 0) + (b.cuisse_d ?? 0);
    if (
      ((l.sur = M),
      (l.vide = M > 40 || l.t < 1.3 ? 0 : l.vide + d),
      !e.equilibre || !(e.tonus > 0.12) || e.horsEquilibre > 0 || h[1] < 0.35 || !r.existe() || (l.etat !== "lever" && l.vide > Ei.perdu))
    )
      return p("perdu");
    l.etat !== "lever" && (e.marche || e.suite) && l.lever();
    let y = 0;
    if (l.etat === "lever") {
      ((l.tl += d), (l.incl = Math.min(Ei.penche, l.incl + Ei.vitePenche * e.vitesse * d)), (y = l.incl));
      const S = s.centre(),
        C = s.vitesseCentre(),
        E = Math.sqrt(9.81 / 0.75),
        A = f(),
        D = s.appuis.deborde(S[0] + C[0] / E - A[0] * Ei.dedans, S[2] + C[2] / E - A[2] * Ei.dedans);
      l.sort = D;
      const v = Ei.avance * Math.min(1, l.tl / 0.6);
      if (
        ((l.but = [l.assis[0] + A[0] * v, r.h + Ei.cuisse + 0.02 * Math.min(1, l.tl / 0.6), l.assis[2] + A[2] * v]),
        (D < Ei.pret && l.tl > 0.35) || l.tl > Ei.attend)
      )
        return p("debout");
    }
    (l.etat === "poser" && l.t > 0.6 && M < 150 && (l.but[1] = Math.max(r.h + Ei.cuisse - 0.09, l.but[1] - 0.2 * d)),
      (l.p = u(l.p, l.but, Ei.glisse * d)),
      (l.R = U.versAuPlus(l.R, U.mul(Rf(l.cap), P0(y * 0.6)), (l.etat === "lever" ? 3 : Ei.redresse) * d)),
      l.etat === "poser" &&
        l.t > 0.5 &&
        M > 100 &&
        U.tourner(g[0].r, _b)[1] > 0.95 &&
        yb(s.vitesseCentre()) < 0.12 &&
        ((l.etat = "tenir"), (l.assis = g[0].p.slice()), (l.but[1] = Math.max(l.but[1], g[0].p[1] - 0.005))));
    const m = Object.fromEntries(Su.map((S) => [S, e.pose[S].slice()]));
    return (
      y && ((m[Su[0]] = U.mul(m[Su[0]], P0(y * 0.25))), (m[Su[1]] = U.mul(m[Su[1]], P0(y * 0.25))), Object.assign(m, K5)),
      a.viser({ p: l.p, R: l.R, v: [0, 0, 0], pieds: l.pieds, pose: m, passif: J5, siege: r, evite: l.etat === "tenir" ? Q5 : null, vif: 1.2 }),
      a.posture(),
      (e.pose[0] = Rf(l.cap)),
      !0
    );
  }),
    (l.lever = () => {
      l.etat !== "lever" && ((l.assis ??= e.lire()[0].p.slice()), (l.etat = "lever"), (l.tl = 0), (l.incl = 0));
    }));
  function p(d) {
    return (
      a.finir(),
      (e.reflexe = null),
      (e.reflexeVif = 1),
      (e.posture = null),
      (e.pose_tenue = null),
      (l.fin = d),
      d === "debout" && (e.gestes.seRedresser(), s.debout(l.cap), (e.pose[0] = Rf(l.cap))),
      t.evenements.publier("posture.fin", { source: { genre: "perso", nom: e.nom }, donnees: { genre: n, raison: d } }),
      !1
    );
  }
  return (
    (l.finir = p),
    (e.posture = l),
    (e.pose_tenue = n),
    t.evenements.publier("posture.debut", { source: { genre: "perso", nom: e.nom }, donnees: { genre: n, sur: r.nom } }),
    l
  );
}
function nE(e, t) {
  const n = t.structure,
    [r, i, s] = n.forme.t,
    a = n.pos[1] + i,
    o = n.rot ?? [0, 0, 0, 1],
    l = U.inv(o);
  return {
    nom: n.nom,
    h: a,
    dedans: (u, f) => {
      const p = U.tourner(l, [u - n.pos[0], 0, f - n.pos[2]]);
      return Math.abs(p[0]) <= r && Math.abs(p[2]) <= s;
    },
    existe: () => e.structures.includes(n),
  };
}
var Ul = (e) => {
    const t = U.tourner(e.r[2], [0, 1, 0]);
    return Math.atan2(t[0] * Math.sin(e.cap) + t[2] * Math.cos(e.cap), t[1]) / nr;
  },
  rE = ["banc", "tabouret"],
  Oo = (e, t) => {
    if (e.siege) return e.siege;
    const n = Pr(e, t.lieu);
    return n?.structure ? (e.siege = { ...nE(e.monde, n), L: n, ...iE(n, e.bassin) }) : null;
  };
function iE(e, t) {
  const [n, r] = e.demi,
    i = [t[0] - e.x, t[2] - e.z],
    s =
      n > r * 1.3
        ? [0, Math.sign(i[1]) || 1]
        : r > n * 1.3
          ? [Math.sign(i[0]) || 1, 0]
          : Math.abs(i[0]) / n > Math.abs(i[1]) / r
            ? [Math.sign(i[0]), 0]
            : [0, Math.sign(i[1]) || 1],
    a = s,
    o = Math.max(0, (a[0] ? r : n) - 0.28),
    l = Math.max(-o, Math.min(o, a[0] ? i[1] : i[0])),
    u = e.x + (a[0] ? a[0] * n : l),
    f = e.z + (a[1] ? a[1] * r : l),
    p = Math.min(0.24, 2 * (a[0] ? n : r) - 0.12);
  return { bord: { x: u, z: f }, n: a, place: [u - a[0] * p, f - a[1] * p] };
}
var sE = (e, t) => (t[0] - e.bord.x) * e.n[0] + (t[2] - e.bord.z) * e.n[1],
  aE = (e, t) => (t[0] - e.bord.x) * e.n[1] - (t[2] - e.bord.z) * e.n[0],
  oE = [
    {
      id: "s_asseoir",
      famille: "postures",
      titre: "S'asseoir",
      mots: ["\\b(m'|s')?(assois|asseois|assieds|assied|assoit|asseoit|asseoir)\\b", "\\bprends? place\\b", "\\bpose(r)? (mes|ses) fesses\\b"],
      lieu: !0,
      vers: "assis",
      garde: !0,
      params: { lieu: Tt.choix(rE, "banc") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) => [
        {
          nom: "s'approcher",
          aller: (t) => {
            const n = Oo(t, e);
            return n && { x: n.bord.x + n.n[0] * 0.34, z: n.bord.z + n.n[1] * 0.34 };
          },
        },
        {
          nom: "tourner le dos",
          placer: (t) => {
            const n = Oo(t, e);
            return ((t.face = Math.atan2(...n.n)), { tourne: li(t.face, t.cap) / nr });
          },
          max: 8,
        },
        {
          nom: "se caler",
          placer: (t) => {
            const n = Oo(t, e);
            return {
              avant: Math.max(-0.35, Math.min(0.2, 0.14 - sE(n, t.bassin))),
              gauche: Math.max(-0.15, Math.min(0.15, -aE(n, t.bassin))),
              tourne: Math.abs(li(t.face, t.cap)) > 0.15 ? li(t.face, t.cap) / nr : 0,
            };
          },
          max: 4,
        },
        {
          nom: "fléchir et reculer le bassin",
          bassin: (t) => ({ h: Oo(t, e).h - t.monde.hauteurSol(t.bassin[0], t.bassin[2]) + Ei.cuisse - 0.015, penche: 1.25 }),
          bras: an("deux", { leve: 38, vers: 6, coude: 30 }),
          duree: 0.8,
          jusqua: (t) => t.bassin[1] < Oo(t, e).h + Ei.cuisse + 0.03,
          max: 3,
          faut: !0,
        },
        { nom: "poser son poids", porter: (t) => ({ genre: "assis", siege: Oo(t, e), cap: t.face }), duree: 0.5, max: 4, faut: !0 },
        { nom: "poser les mains", bras: an("deux", { leve: 30, vers: 12, tourne: 12, coude: 62 }), duree: 0.6 },
      ],
      attendu: [
        ["son poids est sur le siège", (e, t, n, r, i) => i.m.posture?.genre === "assis" && i.m.posture.sur > 200],
        ["son bassin est au-dessus du siège", (e, t, n, r, i) => Oo(i, r).dedans(t.p.bassin[0], t.p.bassin[2])],
        ["son buste est droit", (e, t) => Math.abs(Ul(t)) < 22],
        ["ses pieds touchent le sol", (e, t, n, r) => ["pied_g", "pied_d"].every((i) => t.p[i][1] < 0.1)],
      ],
    },
    {
      id: "se_lever",
      famille: "postures",
      titre: "Se lever de son siège",
      de: ["assis"],
      vers: "debout",
      mots: ["\\b(me|se) (leve|releve)\\b", "\\b(me|se) (remets|remet) debout\\b"],
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: () => [{ nom: "pencher le buste et pousser", lever: !0, duree: 0.5, max: 5, faut: !0 }],
      attendu: [["il est debout", (e, t) => t.debout && t.p.bassin[1] > 0.88]],
    },
    {
      id: "s_accroupir",
      famille: "postures",
      titre: "S'accroupir",
      mots: ["\\b((m'|s')?accroupis?t?|accroupir)\\b", "\\b(me|se) baisse\\b"],
      vers: "accroupi",
      garde: !0,
      params: { hauteur: Tt.nombre(0.5, 0.75, 0.58, "m") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) => [
        {
          nom: "descendre",
          bassin: { h: e.hauteur, penche: 0.95 },
          duree: 0.7,
          jusqua: (t) => t.haut("bassin") < e.hauteur + 0.06,
          max: 3,
          faut: !0,
          tenir: 0.3,
        },
      ],
      attendu: [
        ["son bassin est descendu", (e, t, n, r) => t.p.bassin[1] < r.hauteur + 0.1],
        ["il tient sur ses pieds", (e, t) => t.debout && ["pied_g", "pied_d"].every((n) => t.p[n][1] < 0.12)],
      ],
    },
    {
      id: "se_redresser",
      famille: "postures",
      titre: "Se redresser",
      de: ["accroupi"],
      vers: "debout",
      mots: ["\\b(me|se) (redresse|releve)\\b", "\\b(me|se) (remets|remet|releve) debout\\b"],
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: () => [{ nom: "pousser sur ses jambes", bassin: null, duree: 0.6 }],
      attendu: [["il est debout", (e, t) => t.debout && t.p.bassin[1] > 0.88]],
    },
    {
      id: "se_pencher",
      famille: "postures",
      titre: "Se pencher en avant",
      mots: ["\\b(me|se) penche( en avant| vers l'avant)?\\b", "\\bpenche (le|mon|son) (buste|torse|corps)\\b"],
      params: { angle: Tt.nombre(15, 85, 50, "degres") },
      prend: ["tronc", "jambe_g", "jambe_d"],
      etapes: (e) => [
        {
          nom: "se pencher",
          bassin: { h: 0.93, penche: (e.angle * nr) / 0.92 },
          duree: 0.8,
          jusqua: (t) => U.tourner(t.s[2].r, [0, 1, 0])[1] < Math.cos((e.angle - 8) * nr),
          max: 2.5,
          tenir: 0.6,
        },
        { nom: "se redresser", bassin: null, duree: 0.7 },
      ],
      attendu: [
        ["son buste s'est penché", (e, t, n, r) => Ul(n["se pencher"]) - Ul(e) > r.angle * 0.7],
        ["il s'est redressé sans tomber", (e, t) => t.debout && Ul(t) < 25],
      ],
    },
    {
      id: "toucher_pieds",
      famille: "postures",
      titre: "Toucher ses pieds",
      mots: ["\\btouche (mes|ses|les) (pieds|orteils|chevilles)\\b"],
      params: {},
      prend: ["tronc", "jambe_g", "jambe_d", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "descendre",
          mains: (e) =>
            Object.fromEntries(
              ["g", "d"].map((t) => {
                const n = e.os("pied_" + t),
                  r = e.av;
                return [t, { p: [n[0] + r[0] * 0.13, n[1] + 0.1, n[2] + r[2] * 0.13], n: [0, -1, 0], z: r }];
              }),
            ),
          duree: 1.1,
          jusqua: (e) => ["g", "d"].every((t) => e.haut("main_" + t) < 0.3),
          max: 3,
          tenir: 0.4,
        },
        { nom: "remonter", lacher: !0, bassin: null, duree: 0.9 },
      ],
      attendu: [
        ["ses mains sont descendues à ses pieds", (e, t, n) => ["g", "d"].every((r) => n.descendre.p["main_" + r][1] < 0.34)],
        ["il s'est redressé sans tomber", (e, t) => t.debout && t.p.bassin[1] > 0.86],
      ],
    },
    {
      id: "cambrer",
      famille: "postures",
      titre: "Se cambrer en arrière",
      mots: ["\\b(me|se) cambre\\b", "\\b(me|se) penche en arriere\\b"],
      params: {},
      prend: ["tronc", "tete"],
      etapes: () => [{ nom: "se cambrer", buste: { penche: -28 }, tete: { baisse: -30 }, duree: 0.7, tenir: 0.5 }],
      attendu: [
        ["son buste est parti en arrière", (e, t) => Ul(t) < Ul(e) - 10],
        ["il n'est pas tombé", (e, t) => t.debout],
      ],
    },
    {
      id: "tenue_ordinaire",
      famille: "postures",
      titre: "Reprendre sa tenue ordinaire",
      mots: [
        "\\b(position|tenue|posture) (normale|ordinaire|de repos|neutre|initiale|de base)\\b",
        "\\b(me|se) detend(s)?\\b",
        "\\b(me|se) remets? (en place|normalement)\\b",
        "\\barrete tout\\b",
      ],
      params: {},
      prend: [],
      etapes: () => [{ nom: "revenir", duree: 0.8 }],
      attendu: [["il est debout, calme", (e, t) => t.debout]],
    },
    {
      id: "s_asseoir_sol",
      famille: "postures",
      titre: "S'asseoir par terre",
      tombe: !0,
      mots: ["\\b(m'|s')?(assois|asseois|assieds|assied|assoit|asseoit|asseoir)\\b.*\\b(par terre|au sol|sur le sol)\\b", "\\bassis par terre\\b"],
      de: ["debout", "accroupi"],
      vers: "assis_sol",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: (e, t) => [
        ...gb(t, 1.2),
        { nom: "s'accroupir", bassin: { h: 0.52, penche: 0.8 }, duree: 0.8, jusqua: (n) => n.haut("bassin") < 0.6, max: 2.5 },
        {
          nom: "se laisser aller sur ses mains",
          lacher: !0,
          rester: "assis_sol",
          renoncer: 1.2,
          souple: 0.45,
          tete: { baisse: 38 },
          buste: { penche: 20 },
          bras: an("deux", { leve: 75, vers: 40, coude: 20 }),
          duree: 0.4,
          jusqua: (n) => n.m.pose_tenue === "assis_sol",
          max: 5,
          faut: !0,
        },
        {
          nom: "se redresser sur ses mains",
          souple: 1,
          buste: { penche: 32 },
          tete: { baisse: 12 },
          bras: an("deux", { leve: 48, vers: 150, coude: 6 }),
          jambes: an("deux", { leve: 104, ecarte: 14, genou: 100 }),
          duree: 0.7,
          tenir: 0.15,
        },
        {
          nom: "ramener les mains sur ses genoux",
          buste: { penche: 38 },
          tete: { baisse: 4 },
          bras: an("deux", { leve: 58, vers: 16, coude: 28 }),
          jambes: an("deux", { leve: 110, ecarte: 14, genou: 100 }),
          duree: 0.8,
          tenir: 0.4,
        },
      ],
      attendu: [
        ["il est assis au sol", (e, t) => t.p.bassin[1] < 0.2 && t.p.torse[1] > 0.32],
        ["le buste relevé, il ne bouge plus", (e, t, n, r, i) => t.p.tete[1] > 0.55 && i.vite < 0.3],
      ],
    },
    {
      id: "s_allonger",
      famille: "postures",
      titre: "S'allonger sur le dos",
      tombe: !0,
      mots: [
        "\\b(m'|s')?(allonge|etend|etends)\\b(?!.*\\b(bras|jambes?|ventre)\\b)",
        "\\b(me|se) couche\\b(?!.*\\bventre\\b)",
        "\\bsur (le|mon|son) dos\\b",
      ],
      de: ["debout", "accroupi"],
      vers: "dos",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: (e, t) => [
        ...gb(t, 1.8),
        { nom: "s'accroupir", bassin: { h: 0.52, penche: 0.8 }, duree: 0.8, jusqua: (n) => n.haut("bassin") < 0.6, max: 2.5 },
        {
          nom: "se laisser aller en arrière",
          lacher: !0,
          rester: "dos",
          renoncer: 1.2,
          souple: 0.45,
          tete: { baisse: 38 },
          buste: { penche: 20 },
          bras: an("deux", { leve: 75, vers: 40, coude: 20 }),
          duree: 0.4,
          jusqua: (n) => n.m.pose_tenue === "dos",
          max: 5,
          faut: !0,
        },
        {
          nom: "dérouler le dos",
          souple: 0.6,
          tete: { baisse: 15 },
          bras: an("deux", { leve: 78, vers: 88, coude: 12 }),
          jambes: { g: { leve: 4, ecarte: 6 }, d: { leve: 4, ecarte: 6 } },
          buste: {},
          duree: 0.8,
          jusqua: (n) => n.haut("torse") < 0.2,
          max: 2.5,
        },
        { nom: "se détendre", souple: 0.5, tete: {}, bras: an("deux", { leve: 22, vers: 88, coude: 15 }), duree: 0.8, tenir: 0.3 },
      ],
      attendu: [
        ["il est couché sur le dos", (e, t) => t.p.bassin[1] < 0.22 && t.p.torse[1] < 0.3 && U.tourner(t.r[2], [0, 0, 1])[1] > 0.7],
        ["il ne bouge plus", (e, t, n, r, i) => i.vite < 0.3],
      ],
    },
    {
      id: "s_allonger_assis",
      famille: "postures",
      titre: "S'allonger depuis le sol",
      tombe: !0,
      mots: [
        "\\b(m'|s')?(allonge|etend|etends)\\b(?!.*\\b(bras|jambes?|ventre)\\b)",
        "\\b(me|se) couche\\b(?!.*\\bventre\\b)",
        "\\bsur (le|mon|son) dos\\b",
      ],
      de: ["assis_sol"],
      vers: "dos",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "poser les mains derrière soi",
          souple: 1,
          tete: { baisse: 38 },
          buste: { penche: 32 },
          bras: an("deux", { leve: 50, vers: 150, coude: 10 }),
          jambes: an("deux", { leve: 95, ecarte: 12, genou: 95 }),
          duree: 0.55,
        },
        {
          nom: "descendre sur les coudes",
          tete: { baisse: 40 },
          buste: { penche: 30 },
          bras: an("deux", { leve: 42, vers: 155, coude: 80 }),
          jambes: an("deux", { leve: 60, ecarte: 9, genou: 70 }),
          duree: 0.7,
        },
        {
          nom: "dérouler le dos",
          rester: "dos",
          souple: 0.6,
          tete: { baisse: 15 },
          bras: an("deux", { leve: 78, vers: 88, coude: 12 }),
          jambes: { g: { leve: 4, ecarte: 6 }, d: { leve: 4, ecarte: 6 } },
          buste: {},
          duree: 0.8,
          jusqua: (e) => e.haut("torse") < 0.2,
          max: 2.5,
        },
        { nom: "se détendre", souple: 0.5, tete: {}, bras: an("deux", { leve: 22, vers: 88, coude: 15 }), duree: 0.8, tenir: 0.3 },
      ],
      attendu: [
        ["il est couché sur le dos", (e, t) => t.p.bassin[1] < 0.22 && t.p.torse[1] < 0.3 && U.tourner(t.r[2], [0, 0, 1])[1] > 0.7],
        ["il ne bouge plus", (e, t, n, r, i) => i.vite < 0.3],
      ],
    },
    {
      id: "se_retourner",
      famille: "postures",
      titre: "Se retourner sur le ventre",
      tombe: !0,
      mots: ["\\b(me|se) (retourne|tourne|mets?|roule|couche|allonge) sur (le|mon|son) ventre\\b", "\\bsur (le|mon|son) ventre\\b"],
      de: ["dos"],
      vers: "ventre",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        { nom: "rouler", souple: 1, rester: "ventre", duree: 0.4, jusqua: (e) => e.m.pose_tenue === "ventre", max: 9, faut: !0, tenir: 0.4 },
      ],
      attendu: [["il est couché sur le ventre", (e, t) => t.p.bassin[1] < 0.25 && U.tourner(t.r[2], [0, 0, 1])[1] < -0.6]],
    },
    {
      id: "quatre_pattes",
      famille: "postures",
      titre: "Se mettre à quatre pattes",
      tombe: !0,
      mots: ["\\ba quatre pattes\\b"],
      de: ["ventre", "dos"],
      vers: "quatre_pattes",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "pousser sur ses mains et ses genoux",
          souple: 1,
          rester: "quatre_pattes",
          duree: 0.4,
          jusqua: (e) => e.m.pose_tenue === "quatre_pattes",
          max: 14,
          faut: !0,
          tenir: 0.8,
        },
      ],
      attendu: [
        ["son bassin est porté, à hauteur de cuisse", (e, t) => t.p.bassin[1] > 0.38 && t.p.bassin[1] < 0.62],
        [
          "ses mains et ses genoux le portent",
          (e, t, n, r, i) => {
            const s = i.m.soutien.etat?.F ?? {};
            return (s.main_g ?? 0) + (s.main_d ?? 0) > 100 && (s.tibia_g ?? 0) + (s.tibia_d ?? 0) > 150;
          },
        ],
      ],
    },
    {
      id: "s_asseoir_dos",
      famille: "postures",
      titre: "S'asseoir, allongé sur le dos",
      tombe: !0,
      mots: ["\\b(m'|s')?(assois|asseois|assieds|assied|assoit|asseoit|asseoir)\\b", "\\b(me|se) redresse\\b"],
      de: ["dos"],
      vers: "assis_sol",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "plier les jambes, le menton vers la poitrine",
          rester: "assis_sol",
          souple: 1,
          tete: { baisse: 35 },
          buste: { penche: 20 },
          bras: an("deux", { leve: 20, vers: 150, coude: 75 }),
          jambes: an("deux", { leve: 45, ecarte: 12, genou: 85 }),
          duree: 0.6,
        },
        {
          nom: "enrouler le dos",
          buste: { penche: 60 },
          tete: { baisse: 35 },
          bras: an("deux", { leve: 62, vers: 160, coude: 10 }),
          jambes: an("deux", { leve: 100, ecarte: 14, genou: 95 }),
          duree: 0.7,
          jusqua: (e) => e.haut("tete") > 0.5,
          max: 2,
        },
        {
          nom: "ramener les mains sur ses genoux",
          buste: { penche: 38 },
          tete: { baisse: 4 },
          bras: an("deux", { leve: 58, vers: 16, coude: 28 }),
          jambes: an("deux", { leve: 110, ecarte: 14, genou: 100 }),
          duree: 0.8,
          tenir: 0.4,
        },
      ],
      attendu: [
        ["il est assis au sol", (e, t) => t.p.bassin[1] < 0.22 && t.p.torse[1] > 0.32],
        ["le buste relevé, il ne bouge plus", (e, t, n, r, i) => t.p.tete[1] > 0.55 && i.vite < 0.3],
      ],
    },
    {
      id: "s_aplatir",
      famille: "postures",
      titre: "Se laisser descendre à plat ventre",
      tombe: !0,
      mots: ["\\b(me|se) (mets?|couche|allonge|laisse) .*\\bventre\\b", "\\ba plat ventre\\b"],
      de: ["quatre_pattes"],
      vers: "ventre",
      garde: !0,
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "plier les bras",
          rester: "ventre",
          renoncer: 0.6,
          souple: 0.6,
          tete: { baisse: -20 },
          bras: an("deux", { leve: 95, vers: 35, coude: 100 }),
          jambes: { g: { leve: 2, ecarte: 8 }, d: { leve: 2, ecarte: 8 } },
          buste: {},
          duree: 0.6,
          jusqua: (e) => e.m.pose_tenue === "ventre",
          max: 6,
          faut: !0,
          tenir: 0.4,
        },
      ],
      attendu: [["il est couché sur le ventre", (e, t) => t.p.bassin[1] < 0.25 && U.tourner(t.r[2], [0, 0, 1])[1] < -0.6]],
    },
    {
      id: "se_relever",
      famille: "postures",
      titre: "Se relever",
      tombe: !0,
      mots: ["\\b(me|se) (releve|leve|redresse)\\b", "\\b(me|se) (remets?) debout\\b"],
      de: ["dos", "ventre", "cote", "quatre_pattes", "assis_sol"],
      vers: "debout",
      params: {},
      prend: ["jambe_g", "jambe_d", "tronc", "tete", "bras_g", "bras_d"],
      etapes: () => [
        {
          nom: "se relever par ses propres appuis",
          souple: 1,
          rester: null,
          duree: 0.6,
          jusqua: (e) => e.posture === "debout" && !e.m.mouv && !e.m.gestes.etat && e.vite < 0.4,
          max: 20,
          faut: !0,
        },
        { nom: "reprendre sa tenue", bras: an("deux", { leve: 7, vers: 60, coude: 12 }), buste: {}, tete: {}, duree: 0.45 },
      ],
      attendu: [["il est debout", (e, t) => t.debout && t.p.bassin[1] > 0.85]],
    },
  ],
  Ha = (e, t) => e.p["main_" + t],
  lE = (e, t) => {
    const n = Be["bras_" + t],
      r = U.tourner(e.r[n], [0, 0.15, 0]);
    return e.p["bras_" + t].map((i, s) => i + r[s]);
  },
  Uo = (e, t) => {
    const n = lE(e, t),
      r = Ha(e, t),
      i = r.map((o, l) => o - n[l]),
      s = Math.hypot(...i),
      a = t === "g" ? 1 : -1;
    return {
      haut: i[1] / s,
      devant: (i[0] * Math.sin(e.cap) + i[2] * Math.cos(e.cap)) / s,
      dehors: ((i[0] * Math.cos(e.cap) - i[2] * Math.sin(e.cap)) / s) * a,
      long: s,
    };
  },
  Eu = (e) => (t, n, r, i, s) => No(i.cote).every((a) => e(Uo(n, a), Uo(t, a), i, a, n, r)),
  wu = "(le|les|un|mon|son|mes|ses|deux|l'autre) (deux )?(bras|mains?)( gauche| droite?)?",
  R0 = { cote: Tt.cotes("deux") },
  cE = [
    {
      id: "lever_bras",
      famille: "bras",
      titre: "Lever le bras",
      de: Vi,
      mots: ["\\b(leve|hisse|dresse) " + wu, "\\b(bras|mains?) en l'air\\b"],
      params: { cote: Tt.cotes("d"), hauteur: Tt.nombre(30, 178, 165, "degres") },
      prend: fa,
      etapes: (e) => [{ nom: "lever", bras: an(e.cote, { leve: e.hauteur, vers: 18, coude: 8 }), duree: 0.45 + e.hauteur / 320, tenir: 0.8 }],
      attendu: [
        ["sa main est à la hauteur demandée", Eu((e, t, n) => Math.abs(Math.acos(Math.max(-1, Math.min(1, -e.haut))) / nr - n.hauteur) < 24)],
      ],
    },
    {
      id: "tendre_bras",
      famille: "bras",
      titre: "Tendre le bras devant soi",
      de: Vi,
      mots: ["\\b(tend|tends|allonge|avance) " + wu],
      params: { cote: Tt.cotes("d") },
      prend: fa,
      etapes: (e) => [{ nom: "tendre", bras: an(e.cote, { leve: 92, vers: 4, coude: 4 }), duree: 0.6, tenir: 0.8 }],
      attendu: [["sa main est droit devant, bras tendu", Eu((e) => e.devant > 0.85 && e.long > 0.5)]],
    },
    {
      id: "ecarter_bras",
      famille: "bras",
      titre: "Écarter les bras",
      de: Vi,
      mots: ["\\b(ecarte|ouvre|deploie|etend|etends) " + wu, "\\bbras en croix\\b"],
      params: R0,
      prend: fa,
      etapes: (e) => [{ nom: "écarter", bras: an(e.cote, { leve: 88, vers: 88, coude: 5 }), duree: 0.7, tenir: 0.8 }],
      attendu: [["ses bras sont ouverts sur les côtés", Eu((e) => e.dehors > 0.8 && Math.abs(e.haut) < 0.4)]],
    },
    {
      id: "baisser_bras",
      famille: "bras",
      titre: "Baisser les bras",
      de: ["debout", "accroupi"],
      mots: ["\\b(baisse|relache|laisse (tomber|retomber)) " + wu, "\\bbras (le long du corps|ballants)\\b"],
      params: R0,
      prend: fa,
      garde: !0,
      etapes: (e) => [{ nom: "baisser", bras: an(e.cote, { leve: 3, vers: 90, coude: 10 }), duree: 0.7 }],
      attendu: [["ses mains pendent le long du corps", Eu((e) => e.haut < -0.88)]],
    },
    {
      id: "plier_bras",
      famille: "bras",
      titre: "Plier le bras",
      de: Vi,
      mots: ["\\b(plie|replie|flechis|flechit) " + wu],
      params: { cote: Tt.cotes("d"), fois: Tt.fois(1, 10) },
      prend: fa,
      etapes: (e) =>
        Tr(e.fois, (t) => [
          { nom: "plier " + (t + 1), bras: an(e.cote, { leve: 12, vers: 20, coude: 135 }), duree: 0.5, tenir: 0.15 },
          ...(t < e.fois - 1 ? [{ nom: "tendre " + (t + 1), bras: an(e.cote, { leve: 8, vers: 20, coude: 10 }), duree: 0.5 }] : []),
        ]),
      attendu: [["sa main est remontée près de son épaule", Eu((e) => e.long < 0.34)]],
    },
    {
      id: "croiser_bras",
      famille: "bras",
      titre: "Croiser les bras",
      de: Vi,
      mots: ["\\b(croise) (les|mes|ses) bras\\b", "\\bbras croises\\b"],
      params: {},
      prend: ["bras_g", "bras_d"],
      garde: !0,
      etapes: (e, t) => [
        ...(t?.posture === "assis_sol"
          ? [{ nom: "ramener les mains vers soi, par-dessus ses genoux", bras: an("deux", { leve: 24, vers: 40, coude: 125 }), duree: 0.45 }]
          : []),
        { nom: "amener", bras: { g: { leve: 40, vers: 2, tourne: 48, coude: 80 }, d: { leve: 54, vers: 8, tourne: 40, coude: 76 } }, duree: 0.55 },
        {
          nom: "croiser",
          bras: { g: { leve: 40, vers: -26, tourne: 88, coude: 88 }, d: { leve: 46, vers: -22, tourne: 74, coude: 90 } },
          duree: 0.5,
        },
      ],
      attendu: [
        [
          "ses avant-bras sont devant sa poitrine",
          (e, t) =>
            ["g", "d"].every((n) => {
              const r = Ha(t, n),
                i = t.p.torse;
              return Math.abs(r[1] - i[1]) < 0.28 && (r[0] - i[0]) * Math.sin(t.cap) + (r[2] - i[2]) * Math.cos(t.cap) > 0.08;
            }),
        ],
        [
          "chaque main est passée vers l'autre côté",
          (e, t) =>
            ["g", "d"].every((n) => {
              const r = Ha(t, n),
                i = t.p.torse;
              return ((r[0] - i[0]) * Math.cos(t.cap) - (r[2] - i[2]) * Math.sin(t.cap)) * (n === "g" ? 1 : -1) < 0.09;
            }),
        ],
      ],
    },
    {
      id: "mains_hanches",
      famille: "bras",
      titre: "Mains sur les hanches",
      de: ["debout", "assis"],
      mots: ["\\b(mains?|poings?) sur (les|mes|ses|la) hanches?\\b"],
      params: { cote: Tt.cotes("deux") },
      prend: fa,
      garde: !0,
      etapes: (e) => [{ nom: "poser", bras: an(e.cote, { leve: 36, vers: 100, tourne: 76, coude: 90 }), duree: 0.65 }],
      attendu: [
        [
          "ses mains sont à ses hanches",
          (e, t, n, r) =>
            No(r.cote).every((i) => {
              const s = Ha(t, i),
                a = t.p.bassin;
              return Math.abs(s[1] - a[1]) < 0.24 && Math.hypot(s[0] - a[0], s[2] - a[2]) < 0.36;
            }),
        ],
      ],
    },
    {
      id: "bras_dos",
      famille: "bras",
      titre: "Les mains dans le dos",
      de: ["debout"],
      mots: ["\\b(mains?|bras) (dans|derriere) (le|mon|son) dos\\b"],
      params: { cote: Tt.cotes("deux") },
      prend: fa,
      garde: !0,
      etapes: (e) => [{ nom: "passer derrière", bras: an(e.cote, { leve: 38, vers: 150, tourne: 60, coude: 55 }), duree: 0.7 }],
      attendu: [
        [
          "ses mains sont derrière lui",
          (e, t, n, r) =>
            No(r.cote).every((i) => {
              const s = Ha(t, i),
                a = t.p.ventre;
              return (s[0] - a[0]) * Math.sin(t.cap) + (s[2] - a[2]) * Math.cos(t.cap) < -0.08;
            }),
        ],
      ],
    },
    {
      id: "moulinet",
      famille: "bras",
      titre: "Faire tourner le bras",
      de: Vi,
      mots: ["\\bmoulinets?\\b", "\\b(fais|fait) tourner (le|les|mon|son|mes|ses) bras\\b", "\\brotations? d(u|es) (bras|epaules?)\\b"],
      params: { cote: Tt.cotes("d"), fois: Tt.fois(3, 8) },
      prend: fa,
      etapes: (e) =>
        Tr(e.fois, (t) =>
          [
            ["devant", 88, 5],
            ["haut", 172, 30],
            ["côté", 95, 100],
            ["bas", 10, 90],
          ].map(([n, r, i]) => ({ nom: n + " " + (t + 1), bras: an(e.cote, { leve: r, vers: i, coude: 6 }), duree: 0.24, vite: 1 })),
        ),
      attendu: [
        [
          "sa main est passée en haut puis en bas",
          (e, t, n, r) => No(r.cote).every((i) => Uo(n["haut 1"], i).haut > 0.45 && Uo(n["bas 1"], i).haut < -0.45),
        ],
      ],
    },
    {
      id: "etirer",
      famille: "bras",
      titre: "S'étirer",
      de: Vi,
      mots: ["\\b(m'|s')?etire\\b", "\\betirements?\\b"],
      params: {},
      prend: ["bras_g", "bras_d", "tronc", "tete"],
      etapes: () => [
        { nom: "monter les bras", bras: an("deux", { leve: 150, vers: 50, coude: 30 }), duree: 1 },
        {
          nom: "s'étirer",
          bras: an("deux", { leve: 178, vers: 25, coude: 3 }),
          buste: (e) => (e.posture === "assis_sol" ? { penche: 26 } : { penche: -14 }),
          tete: { baisse: -20 },
          duree: 0.8,
          tenir: 1,
        },
        {
          nom: "relâcher",
          bras: an("deux", { leve: 70, vers: 88, coude: 20 }),
          buste: (e) => (e.posture === "assis_sol" ? { penche: 38 } : {}),
          tete: {},
          duree: 0.8,
        },
      ],
      attendu: [
        [
          "ses deux mains sont montées au-dessus de sa tête",
          (e, t, n) => ["g", "d"].every((r) => Ha(n["s'étirer"], r)[1] > n["s'étirer"].p.tete[1] + 0.15),
        ],
      ],
    },
    {
      id: "balancer_bras",
      famille: "bras",
      titre: "Balancer les bras",
      de: ["debout", "accroupi"],
      mots: ["\\bbalance (les|mes|ses) bras\\b"],
      params: { fois: Tt.fois(3, 8) },
      prend: ["bras_g", "bras_d"],
      etapes: (e) =>
        Tr(e.fois, (t) => [
          { nom: "un " + (t + 1), bras: { g: { leve: 42, vers: 0, coude: 15 }, d: { leve: 32, vers: 180, coude: 8 } }, duree: 0.42 },
          { nom: "deux " + (t + 1), bras: { d: { leve: 42, vers: 0, coude: 15 }, g: { leve: 32, vers: 180, coude: 8 } }, duree: 0.42 },
        ]),
      attendu: [
        [
          "ses bras sont passés l'un devant, l'autre derrière",
          (e, t, n) => Uo(n["un 1"], "g").devant > 0.3 && Uo(n["un 1"], "d").devant < -0.15 && Uo(n["deux 1"], "d").devant > 0.3,
        ],
      ],
    },
    {
      id: "secouer_bras",
      famille: "bras",
      titre: "Secouer les bras",
      de: ["debout", "accroupi"],
      mots: ["\\bsecoue (les|mes|ses) (bras|mains)\\b", "\\b(me|se) degourdit?s? les bras\\b"],
      params: R0,
      prend: fa,
      etapes: (e) =>
        Tr(4, (t) => [
          { nom: "plier " + (t + 1), bras: an(e.cote, { leve: 14, vers: 70, coude: 45 }), duree: 0.15 },
          { nom: "lâcher " + (t + 1), bras: an(e.cote, { leve: 6, vers: 80, coude: 8 }), duree: 0.15 },
        ]),
      attendu: [
        [
          "ses mains ont bougé vite",
          (e, t, n, r) => No(r.cote).some((i) => Math.hypot(...Ha(n["plier 2"], i).map((s, a) => s - Ha(n["lâcher 2"], i)[a])) > 0.06),
        ],
      ],
    },
  ],
  as = (e, t) => e.p["pied_" + t],
  uE = (e, t) => (e.p["cuisse_" + t][1] + e.p["tibia_" + t][1]) / 2,
  Au = (e, t) => (n) => n.haut("pied_" + e) > t,
  C0 = (e) => (t) => t.haut("pied_" + e) < 0.06,
  Tu = (e, t) => (t[0] - e.p.bassin[0]) * Math.sin(e.cap) + (t[2] - e.p.bassin[2]) * Math.cos(e.cap),
  pE = (e, t, n) => ((t[0] - e.p.bassin[0]) * Math.cos(e.cap) - (t[2] - e.p.bassin[2]) * Math.sin(e.cap)) * (n === "g" ? 1 : -1),
  Fl = "(la|une|ma|sa) jambe",
  zl = ["il n'est pas tombé", (e, t) => t.debout],
  L0 = (e) => ({ nom: "reposer", jambes: { [e]: { leve: 6, genou: 12, pointe: 0 } }, duree: 0.5, jusqua: C0(e), max: 2 }),
  xb = (e) => ({ nom: "passer son poids", jambes: { [e]: { leve: 46, genou: 74, pointe: 8 } }, duree: 0.55, jusqua: Au(e, 0.13), max: 3, faut: !0 }),
  Sb = (e) => ({ nom: "ramener", jambes: { [e]: { leve: 40, genou: 66, pointe: 5 } }, buste: {}, duree: 0.45 }),
  Pu = (e, t, n, r, i, s, a = {}) => ({
    id: e,
    famille: "jambes",
    titre: t,
    mots: n,
    params: { cote: Tt.cote("d"), ...a.params },
    prend: Tf,
    etapes: (o) => [
      xb(o.cote),
      {
        nom: "lever",
        jambes: { [o.cote]: typeof r == "function" ? r(o) : r },
        ...(a.buste ? { buste: a.buste(o.cote) } : {}),
        duree: a.duree ?? 0.6,
        jusqua: Au(o.cote, i),
        max: 2,
        tenir: 0.6,
        retient: !0,
      },
      ...(a.buste ? [Sb(o.cote)] : []),
      L0(o.cote),
    ],
    attendu: [[s[0], (o, l, u, f) => s[1](u.lever, f.cote, f)], zl],
  }),
  fE = [
    Pu(
      "lever_genou",
      "Lever le genou",
      ["\\b(leve|monte) (le|un|mon|son) genou\\b"],
      (e) => ({ leve: e.hauteur, genou: Math.min(125, e.hauteur + 12), pointe: 12 }),
      0.2,
      ["son genou est monté", (e, t, n) => uE(e, t) > 0.5 + 0.2 * Math.sin((n.hauteur - 40) / 57)],
      { params: { hauteur: Tt.nombre(40, 105, 80, "degres") } },
    ),
    Pu(
      "tendre_jambe",
      "Tendre la jambe devant soi",
      ["\\b(tend|tends|leve|allonge|avance) " + Fl + "\\b"],
      { leve: 48, genou: 8, pointe: 15 },
      0.16,
      ["son pied est devant lui, décollé du sol", (e, t) => Tu(e, as(e, t)) > 0.32],
      { duree: 0.7, buste: () => ({ penche: -6 }) },
    ),
    Pu(
      "jambe_cote",
      "Lever la jambe sur le côté",
      ["\\b(leve|tend|tends|ecarte) " + Fl + "\\b.*\\b(cote|exterieur)\\b", "\\becarte " + Fl + "\\b"],
      { ecarte: 42, leve: 8, genou: 14 },
      0.1,
      ["son pied est sorti sur le côté", (e, t) => pE(e, as(e, t), t) > 0.3],
      { duree: 0.7, buste: (e) => ({ incline: e === "g" ? -10 : 10 }) },
    ),
    Pu(
      "jambe_arriere",
      "Lever la jambe derrière soi",
      ["\\b(leve|tend|tends) " + Fl + "\\b.*\\b(derriere|arriere)\\b"],
      { leve: -10, genou: 58, pointe: 25 },
      0.13,
      ["son pied est derrière lui", (e, t) => Tu(e, as(e, t)) < -0.2],
      { duree: 1.1, buste: () => ({ penche: 10 }) },
    ),
    Pu(
      "talon_fesse",
      "Talon à la fesse",
      ["\\btalons?\\b.*\\bfesses?\\b", "\\bplie " + Fl + "\\b"],
      { leve: -4, genou: 112, pointe: 20 },
      0.3,
      ["son talon est remonté derrière lui", (e, t) => as(e, t)[1] > 0.38 && Tu(e, as(e, t)) < -0.08],
      { buste: () => ({ penche: 6 }) },
    ),
    {
      id: "sur_un_pied",
      famille: "jambes",
      titre: "Tenir sur un pied",
      mots: ["\\b(sur|a) (un (seul )?pied|une (seule )?jambe|cloche[ -]pied)\\b", "\\b(tiens|tient) sur un pied\\b", "\\bposition de la grue\\b"],
      params: { cote: Tt.cote("g"), tenir: Tt.nombre(1, 20, 3, "s") },
      prend: Tf,
      etapes: (e) => {
        const t = Af(e.cote);
        return [
          {
            nom: "passer son poids",
            jambes: { [t]: { leve: 55, genou: 85, pointe: 10 } },
            duree: 0.8,
            jusqua: Au(t, 0.16),
            max: 3,
            faut: !0,
            tenir: 3,
            retient: !0,
          },
          { nom: "tenir", duree: 0.05 },
          L0(t),
        ];
      },
      attendu: [
        ["l'autre pied est resté en l'air", (e, t, n, r) => as(n.tenir, Af(r.cote))[1] > 0.15],
        ["il a tenu sans se déplacer", (e, t, n, r) => _u({ ...e.p["pied_" + r.cote] }, { ...n.tenir.p["pied_" + r.cote] }) < 0.12],
        zl,
      ],
    },
    {
      id: "monter_genoux",
      famille: "jambes",
      titre: "Marcher sur place",
      mots: ["\\b(marche|pietine) sur place\\b", "\\bmontees? de genoux?\\b", "\\bmonte les genoux\\b"],
      params: { fois: Tt.fois(4, 12) },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) =>
        Tr(e.fois, (t) => {
          const n = t % 2 ? "d" : "g",
            r = Af(n);
          return [
            {
              nom: "genou " + (t + 1),
              jambes: { [n]: { leve: 62, genou: 78, pointe: 10 } },
              bras: { [r]: { leve: 38, coude: 60 }, [n]: { leve: 18, vers: 180, coude: 40 } },
              duree: 0.45,
              jusqua: Au(n, 0.15),
              max: 2,
            },
            { nom: "pose " + (t + 1), jambes: { [n]: { leve: 6, genou: 12 } }, duree: 0.35, jusqua: C0(n), max: 1.5 },
          ];
        }),
      attendu: [
        ["ses pieds se sont levés l'un après l'autre", (e, t, n) => as(n["genou 1"], "g")[1] > 0.13 && as(n["genou 2"], "d")[1] > 0.13],
        ["il n'a pas avancé", (e, t) => _u(e.p.bassin, t.p.bassin) < 0.4],
        zl,
      ],
    },
    {
      id: "balancer_jambe",
      famille: "jambes",
      titre: "Balancer la jambe",
      mots: ["\\bbalance " + Fl + "\\b"],
      params: { cote: Tt.cote("d"), fois: Tt.fois(2, 6) },
      prend: Tf,
      etapes: (e) => [
        xb(e.cote),
        ...Tr(e.fois, (t) => [
          { nom: "devant " + (t + 1), jambes: { [e.cote]: { leve: 54, genou: 36, pointe: 15 } }, duree: 0.7 },
          { nom: "derrière " + (t + 1), jambes: { [e.cote]: { leve: -6, genou: 62, pointe: 20 } }, buste: { penche: 6 }, duree: 0.8 },
        ]),
        Sb(e.cote),
        L0(e.cote),
      ],
      attendu: [
        [
          "son pied est passé de devant à derrière",
          (e, t, n, r) => Tu(n["devant 1"], as(n["devant 1"], r.cote)) - Tu(n["derrière 1"], as(n["derrière 1"], r.cote)) > 0.3,
        ],
        zl,
      ],
    },
    {
      id: "taper_pied",
      famille: "jambes",
      titre: "Taper du pied",
      mots: ["\\b(tape|frappe) du pied\\b", "\\btape(r)? le sol du pied\\b"],
      params: { cote: Tt.cote("d"), fois: Tt.fois(2, 6) },
      prend: Tf,
      etapes: (e) =>
        Tr(e.fois, (t) => [
          { nom: "lever " + (t + 1), jambes: { [e.cote]: { leve: 50, genou: 74, pointe: 0 } }, duree: 0.4, jusqua: Au(e.cote, 0.14), max: 2.5 },
          {
            nom: "taper " + (t + 1),
            jambes: { [e.cote]: { leve: 6, genou: 12 } },
            duree: 0.14,
            vite: 1.3,
            jusqua: C0(e.cote),
            max: 1.5,
            tenir: 0.12,
          },
        ]),
      attendu: [["son pied s'est levé puis reposé", (e, t, n, r) => as(n["lever 1"], r.cote)[1] > 0.1 && as(n["taper 1"], r.cote)[1] < 0.07], zl],
    },
    {
      id: "flexions",
      famille: "jambes",
      titre: "Fléchir les jambes",
      mots: ["\\bflexions?\\b", "\\b(flechis|flechit|plie) (les|mes|ses) (jambes|genoux)\\b", "\\bsquats?\\b"],
      params: { fois: Tt.fois(1, 8), bas: Tt.nombre(0.55, 0.85, 0.68, "m") },
      prend: ["jambe_g", "jambe_d", "tronc"],
      etapes: (e) =>
        Tr(e.fois, (t) => [
          {
            nom: "descendre " + (t + 1),
            bassin: { h: e.bas, penche: 0.7 },
            duree: 0.6,
            jusqua: (n) => n.haut("bassin") < e.bas + 0.05,
            max: 2.5,
            tenir: 0.2,
          },
          { nom: "remonter " + (t + 1), bassin: null, duree: 0.6 },
        ]),
      attendu: [
        ["son bassin est descendu", (e, t, n, r) => e.p.bassin[1] - n["descendre 1"].p.bassin[1] > (0.99 - r.bas) * 0.65],
        ["il s'est redressé", (e, t) => t.p.bassin[1] > e.p.bassin[1] - 0.08],
        zl,
      ],
    },
  ],
  hi = (e, t) => e.p["main_" + t],
  Cf = (e) => {
    const t = U.mul(U.inv(e.r[2]), e.r[3]),
      n = U.tourner(t, [0, 0, 1]);
    return { tourne: Math.atan2(n[0], n[2]) / nr, baisse: -Math.asin(n[1]) / nr };
  },
  Lf = (e, t, n, r) => Math.hypot(...hi(e, t).map((i, s) => i - e.p[n][s])) < r,
  Ru = (e) => {
    const t = U.tourner(e.r[2], [0, 1, 0]);
    return Math.atan2(t[0] * Math.sin(e.cap) + t[2] * Math.cos(e.cap), t[1]) / nr;
  },
  ci = (e, t, n, r) => ({ id: e, famille: "gestes", titre: t, mots: n, de: Vi, ...r }),
  dE = [
    ci("oui", "Hocher la tête", ["\\b(hoche|opine)\\b", "\\b(fais|fait|dis|dit) oui\\b", "\\bacquiesce\\b"], {
      params: { fois: Tt.fois(2, 6) },
      prend: ["tete"],
      etapes: (e) =>
        Tr(e.fois, (t) => [
          { nom: "baisser " + (t + 1), tete: { baisse: 24 }, duree: 0.24 },
          { nom: "relever " + (t + 1), tete: { baisse: -6 }, duree: 0.24 },
        ]),
      attendu: [["sa tête est descendue puis remontée", (e, t, n) => Cf(n["baisser 1"]).baisse - Cf(n["relever 1"]).baisse > 12]],
    }),
    ci("non", "Secouer la tête", ["\\bsecoue la tete\\b", "\\b(fais|fait|dis|dit) non\\b", "\\bnon de la tete\\b"], {
      params: { fois: Tt.fois(2, 6) },
      prend: ["tete"],
      etapes: (e) =>
        Tr(e.fois, (t) => [
          { nom: "gauche " + (t + 1), tete: { tourne: 28 }, duree: 0.26 },
          { nom: "droite " + (t + 1), tete: { tourne: -28 }, duree: 0.3 },
        ]),
      attendu: [["sa tête est allée d'un côté puis de l'autre", (e, t, n) => Cf(n["gauche 1"]).tourne - Cf(n["droite 1"]).tourne > 26]],
    }),
    ci(
      "saluer_main",
      "Saluer de la main",
      [
        "\\b(salue|fais|fait)\\b.*\\b(de la main|coucou|signe de la main)\\b",
        "\\bagite la main\\b",
        "\\bcoucou\\b",
        "\\b(je|il|elle) (le |la )?salue\\b(?! (en|bien) (m|s)'inclin)",
      ],
      {
        params: { cote: Tt.cote("d"), fois: Tt.fois(3, 8) },
        prend: (e) => ["bras_" + e.cote],
        etapes: (e) => [
          { nom: "lever la main", bras: { [e.cote]: { leve: 84, vers: 60, tourne: -58, coude: 92 } }, duree: 0.6 },
          ...Tr(e.fois, (t) => [
            { nom: "dehors " + (t + 1), bras: { [e.cote]: { leve: 88, vers: 72, tourne: -74, coude: 62 } }, duree: 0.24 },
            { nom: "dedans " + (t + 1), bras: { [e.cote]: { leve: 84, vers: 60, tourne: -58, coude: 104 } }, duree: 0.24 },
          ]),
        ],
        attendu: [
          ["sa main est à hauteur de tête", (e, t, n, r) => hi(n["lever la main"], r.cote)[1] > n["lever la main"].p.torse[1] + 0.2],
          [
            "elle a balancé",
            (e, t, n, r) =>
              Math.hypot(...hi(n["dehors 2"] ?? n["dehors 1"], r.cote).map((i, s) => i - hi(n["dedans 2"] ?? n["dedans 1"], r.cote)[s])) > 0.07,
          ],
        ],
      },
    ),
    ci("s_incliner", "S'incliner pour saluer", ["\\b(m'|s')incline\\b", "\\breverence\\b", "\\bsalue\\b.*\\binclin"], {
      de: ["debout"],
      params: { angle: Tt.nombre(15, 60, 32, "degres") },
      prend: ["tronc", "tete", "bras_g", "bras_d", "jambe_g", "jambe_d"],
      etapes: (e) => [
        {
          nom: "s'incliner",
          bassin: { h: 0.94, penche: (e.angle * nr) / 0.92 },
          bras: an("deux", { leve: 10, vers: 30, coude: 8 }),
          duree: 0.9,
          jusqua: (t) => U.tourner(t.s[2].r, [0, 1, 0])[1] < Math.cos((e.angle - 7) * nr),
          max: 2,
          tenir: 0.7,
        },
        { nom: "se redresser", bassin: null, duree: 0.8 },
      ],
      attendu: [
        ["son buste s'est incliné", (e, t, n, r) => Ru(n["s'incliner"]) - Ru(e) > r.angle * 0.6],
        ["il s'est redressé", (e, t) => t.debout && Ru(t) < 20],
      ],
    }),
    ci("pointer", "Montrer du doigt", ["\\b(pointe|montre|designe|indique)\\b"], {
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "partenaire"), cote: Tt.cote("d") },
      prend: (e) => ["bras_" + e.cote, "tete"],
      etapes: (e) => [
        {
          nom: "pointer",
          regard: (t) => {
            const n = Pr(t, e.lieu);
            return n && [n.x, n.y, n.z];
          },
          bras: (t) => {
            const n = Pr(t, e.lieu);
            if (!n) return {};
            const r = t.os("bras_" + e.cote),
              i = t.s[2],
              s = U.tourner(U.inv(i.r), [n.x - r[0], n.y - r[1] - 0.12, n.z - r[2]]),
              a = e.cote === "g" ? 1 : -1,
              o = Math.hypot(s[0], s[2]),
              l = Math.max(-35, Math.min(150, Math.atan2(s[0] * a, s[2]) / nr));
            return { [e.cote]: { leve: 90 + Math.atan2(s[1], o) / nr, vers: l, coude: 4 } };
          },
          duree: 0.6,
          tenir: 1.2,
        },
      ],
      attendu: [
        [
          "son bras est tendu vers l'endroit, autant que son épaule le permet",
          (e, t, n, r, i) => {
            const s = Pr(i, r.lieu),
              a = t.p["bras_" + r.cote],
              o = hi(t, r.cote),
              l = [o[0] - a[0], o[2] - a[2]],
              u = [s.x - a[0], s.z - a[2]],
              f = Math.hypot(...l) * Math.hypot(...u) || 1,
              p = (l[0] * u[0] + l[1] * u[1]) / f;
            return Math.hypot(...o.map((d, c) => d - a[c])) > 0.28 && p > 0.3;
          },
        ],
      ],
    }),
    ci(
      "approche_toi",
      "Faire signe d'approcher",
      ["\\bfai[st] signe\\b.*\\b(venir|approcher?|viens)\\b", "\\bsigne (de venir|d'approcher?)\\b", "\\binvite\\b.*\\b(approcher?|venir)\\b"],
      {
        params: { cote: Tt.cote("d"), fois: Tt.fois(3, 6) },
        prend: (e) => ["bras_" + e.cote],
        etapes: (e) => [
          { nom: "tendre la main", bras: { [e.cote]: { leve: 62, vers: 15, coude: 25, paume: -70 } }, duree: 0.55 },
          ...Tr(e.fois, (t) => [
            { nom: "ramener " + (t + 1), bras: { [e.cote]: { leve: 56, vers: 15, coude: 85, paume: -70, poignet: 45 } }, duree: 0.28 },
            { nom: "ouvrir " + (t + 1), bras: { [e.cote]: { leve: 62, vers: 15, coude: 35, paume: -70, poignet: 0 } }, duree: 0.28 },
          ]),
        ],
        attendu: [
          [
            "sa main est revenue vers lui",
            (e, t, n, r) => Math.hypot(...hi(n["tendre la main"], r.cote).map((i, s) => i - hi(n["ramener 1"], r.cote)[s])) > 0.1,
          ],
        ],
      },
    ),
    ci(
      "stop",
      "Faire signe d'arrêter",
      ["\\b(fais|fait) (signe d'arreter?|stop)\\b", "\\bstop de la main\\b", "\\b(leve|tend|tends) la paume\\b", "\\bsigne d'arret"],
      {
        params: { cote: Tt.cote("d") },
        prend: (e) => ["bras_" + e.cote],
        etapes: (e) => [
          {
            nom: "opposer la paume",
            doigts: { [e.cote]: "ouverte" },
            bras: { [e.cote]: { leve: 84, vers: 6, coude: 14, paume: 85, poignet: -72 } },
            duree: 0.38,
            tenir: 1.2,
          },
        ],
        attendu: [
          [
            "sa main est devant lui, à hauteur d'épaule",
            (e, t, n, r) => {
              const i = hi(t, r.cote),
                s = t.p.torse;
              return (i[0] - s[0]) * Math.sin(t.cap) + (i[2] - s[2]) * Math.cos(t.cap) > 0.35 && i[1] > s[1] - 0.15;
            },
          ],
        ],
      },
    ),
    ci("hausser_epaules", "Hausser les épaules", ["\\bhausse les epaules\\b", "\\b(je|il|elle) (ne )?sais? pas\\b"], {
      params: {},
      prend: ["bras_g", "bras_d", "tete"],
      etapes: () => [
        {
          nom: "ouvrir les mains",
          bras: an("deux", { leve: 24, vers: 62, tourne: -35, coude: 88, paume: -75 }),
          tete: { incline: 12 },
          duree: 0.4,
          tenir: 0.7,
        },
      ],
      attendu: [["ses mains se sont ouvertes sur les côtés", (e, t) => ["g", "d"].every((n) => hi(t, n)[1] > t.p.bassin[1] + 0.05)]],
    }),
    ci("applaudir", "Applaudir", ["\\bapplaudit?s?\\b", "\\b(tape|frappe) (dans )?(mes|ses|des|les) mains\\b"], {
      params: { fois: Tt.fois(5, 12) },
      prend: ["bras_g", "bras_d"],
      etapes: (e) => [
        { nom: "monter les mains", bras: an("deux", { leve: 22, vers: 16, tourne: 10, coude: 106 }), duree: 0.45 },
        ...Tr(e.fois, (t) => [
          { nom: "taper " + (t + 1), bras: an("deux", { leve: 34, vers: 10, tourne: 44, coude: 98 }), duree: 0.13 },
          { nom: "ouvrir " + (t + 1), bras: an("deux", { leve: 22, vers: 16, tourne: 10, coude: 106 }), duree: 0.15 },
        ]),
      ],
      attendu: [
        [
          "ses mains se sont rapprochées l'une de l'autre",
          (e, t, n) => {
            const r = (i) => Math.hypot(...hi(i, "g").map((s, a) => s - hi(i, "d")[a]));
            return r(n["taper 2"] ?? n["taper 1"]) < 0.24 && r(n["monter les mains"]) > r(n["taper 2"] ?? n["taper 1"]) + 0.08;
          },
        ],
      ],
    }),
    ci("main_coeur", "La main sur le cœur", ["\\bmain sur (le|mon|son) coeur\\b", "\\bmain sur (la|ma|sa) poitrine\\b"], {
      params: { cote: Tt.cote("d") },
      prend: (e) => ["bras_" + e.cote],
      etapes: (e) => [{ nom: "poser la main", bras: { [e.cote]: { leve: 34, vers: -22, tourne: 72, coude: 110 } }, duree: 0.6, tenir: 1.2 }],
      attendu: [["sa main est sur sa poitrine", (e, t, n, r) => Lf(t, r.cote, "torse", 0.3)]],
    }),
    ci("reflechir", "Réfléchir, la main au menton", ["\\breflechi[ts]\\b", "\\bmain (au|sur le|sous le) menton\\b", "\\bpensif\\b"], {
      params: { cote: Tt.cote("d") },
      prend: ["bras_g", "bras_d", "tete"],
      etapes: (e) => [
        {
          nom: "porter la main au menton",
          bras: { [e.cote]: { leve: 72, vers: 0, tourne: 50, coude: 126 }, [Af(e.cote)]: { leve: 40, vers: -24, tourne: 85, coude: 82 } },
          tete: { baisse: 12, incline: 5 },
          duree: 0.75,
          tenir: 1.8,
        },
      ],
      attendu: [["sa main est près de son menton", (e, t, n, r) => Lf(t, r.cote, "tete", 0.34)]],
    }),
    ci(
      "essuyer_front",
      "S'essuyer le front",
      ["\\b(m'|s')?essuie\\b.*\\bfront\\b", "\\bmain (sur|a) (le|mon|son) front\\b", "\\bfront\\b.*\\bmain\\b"],
      {
        params: { cote: Tt.cote("d") },
        prend: (e) => ["bras_" + e.cote, "tete"],
        etapes: (e) => [
          {
            nom: "porter la main au front",
            bras: { [e.cote]: { leve: 120, vers: 12, tourne: 40, coude: 104 } },
            tete: { baisse: 10 },
            duree: 0.6,
            tenir: 0.2,
          },
          { nom: "essuyer", bras: { [e.cote]: { leve: 120, vers: 34, tourne: -5, coude: 126 } }, duree: 0.45 },
        ],
        attendu: [["sa main est passée devant son front", (e, t, n, r) => Lf(n["porter la main au front"], r.cote, "tete", 0.34)]],
      },
    ),
    ci(
      "victoire",
      "Lever les poings en signe de victoire",
      ["\\b(victoire|victorieux|triomphe)\\b", "\\bleve (les|mes|ses) (deux )?poings\\b", "\\bcelebre\\b"],
      {
        params: {},
        prend: ["bras_g", "bras_d", "tete"],
        etapes: () => [
          {
            nom: "brandir",
            doigts: { g: "poing", d: "poing" },
            bras: an("deux", { leve: 152, vers: 58, coude: 28 }),
            tete: { baisse: -18 },
            duree: 0.5,
            tenir: 1.3,
          },
        ],
        attendu: [["ses poings sont au-dessus de sa tête", (e, t) => ["g", "d"].every((n) => hi(t, n)[1] > t.p.tete[1] + 0.05)]],
      },
    ),
    ci("prier", "Joindre les mains", ["\\bjoint?s? les mains\\b", "\\bmains jointes\\b", "\\bprie\\b", "\\bmedite\\b"], {
      params: {},
      prend: ["bras_g", "bras_d", "tete"],
      etapes: () => [
        {
          nom: "joindre les mains",
          bras: an("deux", { leve: 58, vers: 22, tourne: 62, coude: 117, poignet: -30 }),
          tete: { baisse: 14 },
          duree: 0.8,
          tenir: 1.8,
        },
      ],
      attendu: [["ses mains se touchent presque, devant lui", (e, t) => Math.hypot(...hi(t, "g").map((n, r) => n - hi(t, "d")[r])) < 0.24]],
    }),
    ci("respirer", "Respirer profondément", ["\\brespire\\b", "\\breprends? (mon|son) souffle\\b", "\\bsouffle un (bon )?coup\\b"], {
      params: { fois: Tt.fois(2, 6) },
      prend: ["tronc", "bras_g", "bras_d", "tete"],
      etapes: (e) =>
        Tr(e.fois, (t) => [
          {
            nom: "inspirer " + (t + 1),
            buste: { penche: -9 },
            tete: { baisse: -8 },
            bras: an("deux", { leve: 20, vers: 78, coude: 16 }),
            duree: 1.3,
          },
          { nom: "souffler " + (t + 1), buste: { penche: 9 }, tete: { baisse: 10 }, bras: an("deux", { leve: 5, vers: 70, coude: 12 }), duree: 1.6 },
        ]),
      attendu: [["son buste s'est ouvert puis refermé", (e, t, n) => Ru(n["souffler 1"]) - Ru(n["inspirer 1"]) > 8]],
    }),
    ci("provoquer", "Provoquer", ["\\b(provoque|nargue|defie)\\b"], {
      de: ["debout"],
      params: { cote: Tt.cote("d") },
      prend: ["bras_g", "bras_d", "tete", "tronc"],
      etapes: (e) => [
        {
          nom: "ouvrir les bras",
          bras: an("deux", { leve: 52, vers: 78, tourne: -30, coude: 34, paume: -60 }),
          buste: { penche: -8 },
          tete: { baisse: -14 },
          duree: 0.6,
          tenir: 0.6,
        },
        ...Tr(2, (t) => [
          { nom: "viens " + (t + 1), bras: { [e.cote]: { leve: 60, vers: 15, coude: 80, paume: -70, poignet: 40 } }, duree: 0.26 },
          { nom: "approche " + (t + 1), bras: { [e.cote]: { leve: 64, vers: 15, coude: 38, paume: -70 } }, duree: 0.26 },
        ]),
      ],
      attendu: [
        [
          "il a ouvert les bras",
          (e, t, n) => {
            const r = n["ouvrir les bras"];
            return Math.hypot(...hi(r, "g").map((i, s) => i - hi(r, "d")[s])) > 0.95;
          },
        ],
      ],
    }),
    ci(
      "se_boucher_oreilles",
      "Se boucher les oreilles",
      ["\\bbouche les oreilles\\b", "\\bmains sur (les|mes|ses) oreilles\\b", "\\btiens? la tete\\b"],
      {
        params: {},
        prend: ["bras_g", "bras_d", "tete"],
        etapes: () => [
          {
            nom: "porter les mains à la tête",
            bras: an("deux", { leve: 118, vers: 36, tourne: -8, coude: 132 }),
            tete: { baisse: 14 },
            duree: 0.5,
            tenir: 1.4,
          },
        ],
        attendu: [["ses mains sont de chaque côté de sa tête", (e, t) => ["g", "d"].every((n) => Lf(t, n, "tete", 0.32))]],
      },
    ),
  ],
  I0 = ["caisse", "tonneau", "rocher", "baton", "plus_proche"],
  hE = ["devant", "gauche", "droite", "derriere"],
  mE = (e, t, n, r = null) => {
    const i = Pr(e, t);
    if (!i) return null;
    const s = e.os("bras_" + n),
      a = yu(i, s),
      o = e.monde.hauteurSol(s[0], s[2]);
    return i.h - o < 1.05 && !i.perso && !i.objet
      ? { p: [a.x - a.n[0] * 0.1, i.h + 0.02, a.z - a.n[1] * 0.1], n: [0, -1, 0], z: [-a.n[0], 0, -a.n[1]] }
      : {
          p: [a.x + a.n[0] * 0.02, r ?? Math.min(i.h - 0.05, Math.max(i.objet ? i.y : 0, o + (i.objet ? 0 : 1.25))), a.z + a.n[1] * 0.02],
          n: [-a.n[0], 0, -a.n[1]],
          z: [0, 1, 0],
        };
  },
  Eb = (e, t, n) => Math.min(Math.hypot(...e.paume(t).map((r, i) => r - n.p[i])), Math.hypot(...e.os("main_" + t).map((r, i) => r - n.p[i])) - 0.045),
  If = (e, t) => ({ ...e, p: e.p.map((n, r) => n - e.n[r] * t) }),
  wb = (e, t, n) => (e.cibles ??= Object.fromEntries(n.map((r) => [r, mE(e, t.lieu, r, n.length > 1 ? e.bassin[1] + 0.3 : null)]))),
  Cu = (e, t, n) => (r) => {
    const i = wb(r, e, t);
    return t.every((s) => i[s])
      ? ((r.pose ??= {}),
        Object.fromEntries(
          t.map(
            (s) => (
              n <= 0 && !r.pose[s] && Eb(r, s, i[s]) < 0.075 && (r.pose[s] = { ...i[s], p: r.paume(s) }),
              [s, n > 0 ? If(i[s], n) : r.pose[s] ? If(r.pose[s], n - 0.004) : If(i[s], -0.02)]
            ),
          ),
        ))
      : null;
  },
  Df =
    (e, t, n, r = 0) =>
    (i) => {
      const s = wb(i, e, t);
      return t.every((a) => s[a] && Eb(i, a, If(s[a], r)) < n);
    },
  Bl = (e, t) => e.map((n, r) => n + t[r]),
  D0 = (e, t) => e.map((n, r) => n - t[r]),
  Xa = (e, t) => e.map((n) => n * t),
  N0 = (e) => Math.hypot(...e),
  vE = (e) => Xa(e, 1 / (N0(e) || 1)),
  Nf = (e, t) => {
    const n = e.forme;
    if (n.type === "sphere") return n.r;
    const r = [0, 1, 2].map((i) =>
      Math.abs(
        U.tourner(
          t,
          [0, 1, 2].map((s) => +(s === i)),
        )[1],
      ),
    );
    return n.type === "boite"
      ? r[0] * n.t[0] + r[1] * n.t[1] + r[2] * n.t[2]
      : n.type === "cylindre"
        ? r[1] * n.h + Math.hypot(r[0], r[2]) * n.r
        : r[1] * n.h + n.r;
  },
  O0 = (e) => (e.forme.t ? Math.max(e.forme.t[0], e.forme.t[2]) : e.forme.type === "capsule" ? 0.05 : e.forme.r),
  Wa = (e) => (e.m.tenu?.objet ? { o: e.m.tenu.objet, ...e.monde.lireObjet(e.m.tenu.objet), deux: e.m.tenu.mains?.length > 1 } : null),
  Ab = (e) => {
    let t = 0,
      n = 0;
    for (const o of [0, 1, 2]) {
      const l = Math.abs(
        U.tourner(
          e,
          [0, 1, 2].map((u) => +(u === o)),
        )[1],
      );
      l > n && ((n = l), (t = o));
    }
    const r = U.tourner(
        e,
        [0, 1, 2].map((o) => +(o === t)),
      ),
      i = Math.sign(r[1]) || 1,
      s = [r[2] * i, 0, -r[0] * i],
      a = Math.hypot(...s);
    return a < 1e-6
      ? e
      : U.mul(
          U.axeAngle(
            s.map((o) => -o / a),
            Math.asin(Math.min(1, a)),
          ),
          e,
        );
  };
function gE(e, t) {
  const n = Wa(e);
  if (!n) return null;
  const r = Nf(n.o, n.deux ? Ab(n.r) : n.r),
    i = O0(n.o);
  if (t === "sol") {
    const l = e.s,
      u = e.av,
      f = l[19]?.p,
      p = ["pied_g", "pied_d"].map(e.os),
      d = Xa(Bl(p[0], p[1]), 0.5),
      c = n.deux ? i + 0.2 : 0.3,
      h = d[0] + u[0] * c,
      g = d[2] + u[2] * c;
    return { p: [h, e.monde.hauteurSol(h, g) + r, g], h: r };
  }
  const s = Pr(e, t);
  if (!s) return null;
  const a = (e.face ??= bb(e, s, 0.5, i)).bord,
    o = Math.min(i + 0.02, s.demi ? Math.min(...s.demi) : s.rayon);
  return { p: [a.x - a.n[0] * o, s.h + r, a.z - a.n[1] * o], h: r, dessus: s.h };
}
function bE(e, t) {
  const n = Wa(e);
  if (!n) return null;
  const r = {},
    i = U.inv(n.r);
  e.prise ??= Object.fromEntries(
    (n.deux ? ["g", "d"] : [e.m.tenu.mains?.[0] ?? "d"]).map((a) => {
      const o = e.s[Be["main_" + a]].r;
      return [
        a,
        { p: U.tourner(i, D0(e.paume(a), n.p)), n: U.tourner(i, U.tourner(o, [a === "g" ? -1 : 1, 0, 0])), z: U.tourner(i, U.tourner(o, [0, 0, 1])) },
      ];
    }),
  );
  const s = (e.droit ??= n.deux ? Ab(n.r) : n.r);
  for (const [a, o] of Object.entries(e.prise)) {
    const l = U.tourner(s, o.n);
    r[a] = { p: Bl(Bl(t, U.tourner(s, o.p)), Xa(l, n.deux ? 0.015 : 0)), n: l, z: U.tourner(s, o.z) };
  }
  return { ...r, plus: { reste: !1, portage: null, libre: !1, hauteur: void 0, cap: (e.capPose ??= e.cap) } };
}
var Tb = (e, t, n) => (r) => {
    ((r.lieu = e), (r.place ??= gE(r, e)));
    const i = Wa(r);
    if ((i && (r.objet ??= i.o), !r.place || !i)) return null;
    const s = (r.vers ??= { p: i.p.slice(), t: r.monde.temps }),
      a = Bl(r.place.p, [0, t, 0]),
      o = r.monde.temps - s.t,
      l = D0(a, s.p),
      u = N0(l);
    s.t = r.monde.temps;
    const f = N0(D0(s.p, i.p));
    return (u > 1e-6 && (s.p = Bl(s.p, Xa(l, Math.min(1, (n * (f > 0.12 ? 0.5 : 1) * o) / u)))), bE(r, s.p));
  },
  U0 = (e, t, n = 0.42) => {
    const r = Wa(e),
      i = Pr(e, t);
    if (!i || !r) return null;
    e.face ??= bb(e, i, 0, O0(r.o));
    const s = e.face.bord,
      a = n + (r.deux && n > 0.3 ? O0(r.o) : 0);
    return { ...e.face, x: s.x + s.n[0] * a, z: s.z + s.n[1] * a };
  },
  Pb = (e) => (t) => {
    const n = Wa(t),
      r = Pr(t, e),
      i = t.m.gestes.etat;
    return !n || !r || !i?.portage
      ? null
      : ((t.leve = r.h + Nf(n.o, n.r) + 0.17), { plus: { portage: { ...i.portage, h: Math.max(0.12, t.leve - 0.95) }, reste: !0 } });
  },
  ME = (e, t) => {
    const n = t.corps.GetLinearVelocity();
    return Math.hypot(n.GetX(), n.GetY(), n.GetZ());
  },
  Rb = (e, t, n = 0.03) => {
    const r = e.lieu === "sol" ? null : Pr(e, e.lieu);
    return r
      ? Math.abs(t[0] - r.x) < r.demi[0] - n && Math.abs(t[2] - r.z) < r.demi[1] - n
      : Math.hypot(t[0] - e.place.p[0], t[2] - e.place.p[2]) < 0.35;
  },
  _E = (e) => {
    const t = Wa(e);
    return !t || (e.place && t.p[1] - e.place.p[1] < 0.045 && Rb(e, t.p) && ME(e, t.o) < 0.6);
  },
  F0 = (e, t) => (e.gros || ((e.gros = e.objets(t)[0]?.objet ?? null), e.gros && (e.depart0 = e.monde.lireObjet(e.gros).p)), e.gros);
function z0(e, t) {
  const n = F0(e, t);
  if (!n) return null;
  const { p: r, r: i } = e.monde.lireObjet(n),
    s = e.bassin,
    a = n.forme.t;
  let o = 0,
    l = -9,
    u = null;
  for (const f of [0, 1, 2])
    for (const p of [1, -1]) {
      const d = U.tourner(
        i,
        [0, 1, 2].map((h) => p * +(h === f)),
      );
      if (Math.abs(d[1]) > 0.5) continue;
      const c = (s[0] - r[0]) * d[0] + (s[2] - r[2]) * d[2] - a[f];
      c > l && ((l = c), (o = f), (u = d));
    }
  return { o: n, p: r, n: [u[0], 0, u[2]], d: a[o], large: a[o === 0 ? 2 : 0], haut: r[1] + Nf(n, i) };
}
var Cb = (e) => U.tourner(e.s[Be.torse].r, [0, 1, 0])[1] > 0.92 && e.haut("bassin") > 0.88,
  kl = (e) => (t) => {
    const n = F0(t, e.objet);
    if (!n) return !1;
    const r = t.monde.lireObjet(n).p;
    return Math.hypot(r[0] - t.depart0[0], r[2] - t.depart0[2]) < e.distance - 0.06;
  },
  jl = (e, t) => (n) => {
    const r = z0(n, e);
    return r ? { x: r.p[0] + r.n[0] * (r.d + t), z: r.p[2] + r.n[2] * (r.d + t), face: Math.atan2(-r.n[0], -r.n[2]) } : null;
  },
  Lb =
    (e, t, n = 0.25) =>
    (r) => {
      const i = r.passe ?? 0;
      if (r.etape?.k !== i || r.etape.a !== t) {
        const p = z0(r, e);
        if (!p) return null;
        ((r.etape = { k: i, a: t, D: p, t: r.monde.temps }), (r.etape0 ??= Bl(p.p, Xa(p.n, 5))));
      }
      const { D: s, t: a } = r.etape,
        o = Math.min(t, n * (r.monde.temps - a)),
        l = [-s.n[2], 0, s.n[0]],
        u = Math.min(s.haut - 0.12, r.monde.hauteurSol(s.p[0], s.p[2]) + 0.95),
        f = t || r.m.prises.reste("g") < 0.03 || r.monde.temps - a > 0.7 ? -0.02 : 0.05;
      return {
        ...Object.fromEntries(
          ["g", "d"].map((p) => {
            const d = Xa(l, p === "g" ? 1 : -1);
            return [
              p,
              {
                p: [0, 1, 2].map((c) => (c === 1 ? u : s.p[c] + s.n[c] * (s.d - 0.09 + o) + d[c] * (s.large + f))),
                n: Xa(d, -1),
                z: vE([-s.n[0], 0.5, -s.n[2]]),
              },
            ];
          }),
        ),
        plus: { cap: Math.atan2(-s.n[0], -s.n[2]) },
      };
    },
  Ib =
    (e, t, n = 0.35) =>
    (r) => {
      const i = (r.etape ??= {}),
        s = r.passe ?? 0;
      if (i.k !== s || i.a !== t) {
        const d = z0(r, e);
        if (!d) return null;
        r.etape = { k: s, a: t, D: d, t: r.monde.temps, p0: d.p };
      }
      const { D: a, t: o } = r.etape,
        l = Math.min(t, t > 0 ? n * (r.monde.temps - o) : t),
        u = [-a.n[2], 0, a.n[0]],
        f = Math.min(a.haut - 0.09, r.monde.hauteurSol(a.p[0], a.p[2]) + 1.05),
        p = Math.min(a.large - 0.05, 0.19);
      return {
        ...Object.fromEntries(
          ["g", "d"].map((d) => [
            d,
            {
              p: [0, 1, 2].map((c) => (c === 1 ? f : a.p[c] + a.n[c] * (a.d - l)) + (c === 1 ? 0 : u[c] * p * (d === "g" ? 1 : -1))),
              n: Xa(a.n, -1),
              z: [0, 1, 0],
              vif: 1.3,
            },
          ]),
        ),
        plus: { cap: Math.atan2(-a.n[0], -a.n[2]) },
      };
    },
  yE = [
    {
      id: "toucher",
      famille: "objets",
      titre: "Toucher quelque chose",
      mots: ["\\b(touche|pose (la|ma|sa|une) main (sur|dessus|contre)|effleure|tate)\\b"],
      lieu: !0,
      params: { lieu: Tt.choix(Nl, "mur"), cote: Tt.cote("d") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) => [
        { nom: "s'approcher", aller: (t) => T0(t, e.lieu, e.lieu === "partenaire" ? 0.62 : e.lieu === "mur" || e.lieu === "pilier" ? 0.42 : 0.27) },
        ...(["table", "bloc"].includes(e.lieu) ? [q5(e.lieu, 0.32)] : []),
        { nom: "avancer la main", mains: Cu(e, [e.cote], 0.14), duree: 0.6, jusqua: Df(e, [e.cote], 0.09, 0.14), max: 3 },
        { nom: "toucher", mains: Cu(e, [e.cote], 0), duree: 0.4, jusqua: Df(e, [e.cote], 0.13), max: 2.5, tenir: 0.7, retient: !0 },
        { nom: "retirer la main", lacher: !0, bassin: null, duree: 0.5 },
      ],
      attendu: [
        ["sa paume a senti la surface", (e, t, n, r, i) => !!i.pose?.[r.cote]],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "pousser",
      famille: "objets",
      titre: "Pousser des deux mains",
      mots: ["\\bpousse\\b(?!.*\\b(adversaire|partenaire|lui|hatori|hanbushi)\\b)"],
      lieu: !0,
      params: { lieu: Tt.choix(["mur", "pilier", "table"], "mur") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) => [
        { nom: "s'approcher", aller: (t) => T0(t, e.lieu, 0.42) },
        { nom: "monter les mains", mains: Cu(e, ["g", "d"], 0.14), duree: 0.6, jusqua: Df(e, ["g", "d"], 0.11, 0.14), max: 3 },
        { nom: "poser les mains", mains: Cu(e, ["g", "d"], 0), duree: 0.4, jusqua: Df(e, ["g", "d"], 0.15), max: 2.5, tenir: 0.2 },
        { nom: "pousser", mains: Cu(e, ["g", "d"], -0.05), duree: 1.4, retient: !0 },
        { nom: "relâcher", lacher: !0, bassin: null, duree: 0.5 },
      ],
      attendu: [
        [
          "ses deux mains étaient posées dessus",
          (e, t, n, r, i) => ["g", "d"].every((s) => Math.hypot(...n.pousser.p["main_" + s].map((a, o) => a - i.cibles[s].p[o])) < 0.22),
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "pousser_objet",
      famille: "objets",
      titre: "Pousser un objet lourd",
      mots: ["\\bpousse\\b.*\\b(coffre|caisse|malle)\\b"],
      params: { objet: Tt.choix(["coffre"], "coffre"), distance: Tt.nombre(0.2, 3, 0.8, "m") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) => [
        { nom: "s'approcher", aller: jl(e.objet, 0.48) },
        Ol(jl(e.objet, 0.42)),
        ...Array.from({ length: 2 + Math.ceil(e.distance / 0.15) }, (t, n) => [
          {
            si: kl(e),
            nom: n ? "reposer les mains" : "poser les mains",
            mains: (r) => ((r.passe = n), Ib(e.objet, -0.01)(r)),
            duree: 0.45,
            jusqua: (r) => ["g", "d"].every((i) => r.m.gestes.ecart(i) < 0.09),
            max: 1.5,
          },
          {
            si: kl(e),
            nom: "pousser",
            pese: 0.05,
            mains: Ib(e.objet, 0.2),
            duree: 0.9,
            jusqua: (r) => {
              const i = r.etape.D,
                s = r.monde.lireObjet(i.o).p;
              return Math.hypot(s[0] - i.p[0], s[2] - i.p[2]) > 0.13;
            },
            max: 0.3,
          },
          { si: (r) => r.etape?.k === n, nom: "se redresser", lacher: !0, pese: 0, bassin: null, duree: 0.3, jusqua: Cb, max: 1.5 },
          { ...Ol(jl(e.objet, 0.4)), si: kl(e), nom: "suivre" },
        ]).flat(),
      ],
      attendu: [
        [
          "l'objet a avancé",
          (e, t, n, r, i) => {
            const s = i.monde.lireObjet(i.gros).p;
            return ((i.fait = Math.hypot(s[0] - i.depart0[0], s[2] - i.depart0[2])), i.fait > 0.5 * r.distance);
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "tirer_objet",
      famille: "objets",
      titre: "Tirer un objet lourd",
      mots: ["\\b(tire|traine|remorque)\\b.*\\b(coffre|caisse|malle)\\b"],
      params: { objet: Tt.choix(["coffre"], "coffre"), distance: Tt.nombre(0.2, 1, 0.4, "m") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      etapes: (e) => [
        { nom: "s'approcher", aller: jl(e.objet, 0.48) },
        Ol(jl(e.objet, 0.42)),
        ...Array.from({ length: 2 + Math.ceil(e.distance / 0.12) }, (t, n) => [
          {
            si: kl(e),
            nom: n ? "reprendre" : "prendre par les côtés",
            mains: (r) => ((r.passe = n), Lb(e.objet, 0)(r)),
            duree: 0.5,
            saisir: (r) => F0(r, e.objet),
            jusqua: (r) => r.m.prises.liens.g && r.m.prises.liens.d,
            max: 2.5,
          },
          {
            si: kl(e),
            nom: "tirer",
            pese: -0.05,
            mains: Lb(e.objet, 0.24),
            duree: 0.9,
            jusqua: (r) => {
              const i = r.etape.D,
                s = r.monde.lireObjet(i.o).p;
              return Math.hypot(s[0] - i.p[0], s[2] - i.p[2]) > 0.16;
            },
            max: 0.5,
          },
          {
            si: (r) => r.etape?.k === n,
            nom: "lâcher et se redresser",
            relacher: !0,
            lacher: !0,
            pese: 0,
            bassin: null,
            duree: 0.3,
            jusqua: Cb,
            max: 1.5,
          },
          { ...Ol(jl(e.objet, 0.42)), si: kl(e), nom: "reculer" },
        ]).flat(),
      ],
      attendu: [
        [
          "l'objet est venu vers lui",
          (e, t, n, r, i) => {
            const s = i.monde.lireObjet(i.gros).p,
              a = Math.hypot(i.depart0[0] - i.etape0[0], i.depart0[2] - i.etape0[2]),
              o = Math.hypot(s[0] - i.etape0[0], s[2] - i.etape0[2]);
            return a - o > 0.5 * r.distance;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "ramasser",
      famille: "objets",
      titre: "Ramasser un objet",
      mots: ["\\b(ramasse|prends?|attrape|saisis|souleve|porte)\\b.*\\b(objet|caisse|tonneau|rocher|pierre|baton|balle)\\b", "\\bramasse\\b"],
      params: { objet: Tt.choix(I0, "plus_proche") },
      natif: (e) => ({ action: { type: "ramasser", objetType: e.objet } }),
    },
    {
      id: "deposer",
      famille: "objets",
      titre: "Poser ce que l'on tient",
      mots: ["\\b(re)?(pose|depose)\\b(?!.*\\bmains?\\b)", "\\bmets?\\b.*\\b(sur|par terre|au sol)\\b"],
      params: { lieu: Tt.choix(["sol", "table", "bloc", "banc", "tabouret"], "sol"), objet: Tt.choix(I0, "plus_proche") },
      prend: ["jambe_g", "jambe_d", "tronc", "bras_g", "bras_d"],
      porte: !0,
      etapes: (e, t) => [
        ...(e.lieu === "sol"
          ? [{ nom: "écarter les pieds", placer: () => ({}), campe: !0, max: 5 }]
          : [{ nom: "s'approcher", aller: (n) => U0(n, e.lieu) }, Ol((n) => U0(n, e.lieu))]),
        ...(e.lieu === "sol"
          ? []
          : [
              {
                nom: "lever l'objet",
                mains: Pb(e.lieu),
                duree: 0.5,
                jusqua: (n) => {
                  const r = Wa(n);
                  return !r || r.p[1] > n.leve - 0.05;
                },
                max: 2,
              },
              Ol((n) => U0(n, e.lieu, 0.3), { nom: "avancer d'un pas", mains: Pb(e.lieu) }),
              {
                nom: "avancer au-dessus",
                mains: Tb(e.lieu, 0.13, 0.5),
                duree: 0.1,
                jusqua: (n) => {
                  const r = Wa(n);
                  return !r || Math.hypot(r.p[0] - n.place.p[0], r.p[2] - n.place.p[2]) < 0.08;
                },
                max: 4,
              },
            ]),
        {
          nom: "descendre",
          ...(e.lieu === "bloc" ? { pese: 0.08 } : {}),
          mains: Tb(e.lieu, -0.01, 0.4),
          duree: 0.05,
          jusqua: _E,
          max: e.lieu === "sol" ? 9 : 4,
        },
        { nom: "ouvrir les mains", pese: 0, relacher: !0, duree: 0.25 },
        { nom: "se redresser", lacher: !0, bassin: null, duree: 0.6 },
      ],
      attendu: [
        [
          "l'objet est à sa place",
          (e, t, n, r, i) => {
            const s = i.objet;
            if (!s || !i.place) return !1;
            const { p: a, r: o } = i.monde.lireObjet(s),
              l = i.lieu === "sol" ? i.monde.hauteurSol(a[0], a[2]) : Pr(i, i.lieu).h;
            return Rb(i, a, 0) && Math.abs(a[1] - l - Nf(s, o)) < 0.05;
          },
        ],
        ["il est resté debout", (e, t) => t.debout],
      ],
    },
    {
      id: "poser",
      famille: "objets",
      titre: "Lâcher ce que l'on tient",
      mots: ["\\b(lache|laisse tomber)\\b"],
      params: {},
      natif: () => ({ action: { type: "lacher" } }),
    },
    {
      id: "lancer",
      famille: "objets",
      titre: "Lancer ce que l'on tient",
      mots: ["\\b(lance|jette|balance)\\b"],
      porte: !0,
      params: { objet: Tt.choix(I0, "plus_proche"), sens: Tt.choix(hE, "devant"), distance: Tt.nombre(1, 8, 4, "m") },
      natif: (e) => ({ action: { type: "lancerObjet", direction: e.sens, distance: e.distance } }),
    },
  ],
  Db = { tete: "tete", torse: "torse", ventre: "ventre", jambe: "cuisse_g" },
  xE = Object.keys(Db),
  Nb = (e) => (e === "g" ? "main_g" : "main_d"),
  Gl = (e, t, n, r, i, s) => ({
    id: e,
    famille: "combat",
    titre: t,
    mots: n,
    params: { ...(r ? {} : { cote: Tt.cote("d") }), zone: Tt.choix(xE, s) },
    natif: (a, o) => ({
      action: { type: "frappe", membre: r ?? Nb(a.cote), cible: { perso: o.adversaire, os: Db[a.zone] }, ...(i ? { style: i } : {}) },
    }),
  }),
  SE = [
    Gl("direct", "Coup de poing direct", ["\\bdirect\\b", "\\bcoup de poing\\b", "\\b(frappe|cogne|tape)\\b"], null, null, "tete"),
    Gl("crochet", "Crochet", ["\\bcrochet\\b"], null, "crochet", "tete"),
    Gl("uppercut", "Uppercut", ["\\buppercut\\b"], null, "uppercut", "tete"),
    Gl("repousser", "Repousser de la paume", ["\\b(repousse|bouscule|pousse)\\b"], null, "poussee", "torse"),
    Gl("coup_pied", "Coup de pied", ["\\bcoup de pied\\b", "\\bfront kick\\b"], "pied_d", null, "ventre"),
    Gl("pied_circulaire", "Coup de pied circulaire", ["\\b(pied|coup) circulaire\\b", "\\bbalaye|balayage\\b"], "pied_d", "circulaire", "jambe"),
    {
      id: "saisir",
      famille: "combat",
      titre: "Saisir le partenaire",
      mots: ["\\b(saisis|saisit|attrape|agrippe|empoigne|accroche)\\b"],
      params: { cote: Tt.cote("d") },
      natif: (e, t) => ({ action: { type: "saisie", membre: Nb(e.cote), cible: { perso: t.adversaire, os: "avantbras_g" } } }),
    },
    {
      id: "projeter",
      famille: "combat",
      titre: "Projeter le partenaire",
      mots: ["\\b(projette|fais voler)\\b"],
      params: { sens: Tt.choix(["devant", "gauche", "droite", "derriere"], "gauche") },
      natif: (e) => ({ action: { type: "projeter", direction: e.sens, distance: 2 } }),
    },
    {
      id: "garde",
      famille: "combat",
      titre: "Se mettre en garde",
      mots: ["\\b(en garde|(ma|sa|la) garde|me protege|se protege|protege)\\b"],
      params: { zone: Tt.choix(["tete", "torse", "parade"], "tete") },
      natif: (e) => ({ action: { type: "garde", zone: e.zone } }),
    },
  ],
  EE = [
    {
      id: "esquive",
      famille: "esquives",
      titre: "Esquiver",
      mots: ["\\besquive\\b", "\\bevite\\b"],
      params: { sens: Tt.choix(["gauche", "droite", "arriere", "bas"], "gauche") },
      natif: (e) => ({ action: { type: "esquiver", direction: e.sens } }),
    },
    {
      id: "esquive_buste",
      famille: "esquives",
      titre: "Esquiver du buste",
      mots: ["\\besquive\\b.*\\b(buste|torse|tete)\\b"],
      params: { sens: Tt.choix(["gauche", "droite", "arriere"], "gauche") },
      natif: (e) => ({ action: { type: "esquiver", direction: e.sens, buste: !0 } }),
    },
    {
      id: "dash",
      famille: "esquives",
      titre: "Dash",
      mots: ["\\b(dash|dashe|glisse|file)\\b"],
      params: { sens: Tt.choix(["avant", "gauche", "droite", "arriere"], "gauche"), distance: Tt.nombre(1, 4, 2, "m") },
      natif: (e) => ({ action: { type: "esquiver", dash: !0, direction: e.sens, distance: e.distance } }),
    },
    {
      id: "saut_place",
      famille: "esquives",
      titre: "Sauter sur place",
      mots: ["\\b(saute|bondis|bondit|saut)\\b.*\\b(sur place|en l'air|vers le haut)\\b", "\\b(saute|saut)\\b"],
      params: {},
      natif: () => ({ action: { type: "sauter", vers: "haut" } }),
    },
    {
      id: "bond",
      famille: "esquives",
      titre: "Bondir",
      mots: ["\\b(saute|bondis|bondit|bond|saut)\\b.*\\b(avant|devant|gauche|droite|arriere|derriere|metres?)\\b", "\\b(bondis|bondit|bond)\\b"],
      params: { sens: Tt.choix(["devant", "gauche", "droite", "derriere"], "devant"), distance: Tt.nombre(0.8, 5, 2, "m") },
      natif: (e) => ({ action: { type: "sauter", vers: e.sens, distance: e.distance } }),
    },
    {
      id: "saut_elan",
      famille: "esquives",
      titre: "Sauter avec de l'élan",
      mots: ["\\b(saute|bondis|bondit|saut)\\b.*\\belan\\b", "\\bprends? (de l'|mon |son )elan\\b"],
      params: { distance: Tt.nombre(3, 8, 5, "m") },
      natif: (e) => ({ action: { type: "sauter", vers: "devant", distance: e.distance, elan: !0 } }),
    },
  ],
  Ob = { avant: { penche: 40 }, arriere: { penche: -28 }, gauche: { incline: 34 }, droite: { incline: -34 } },
  Ub = (e) => e.haut("bassin") < 0.45,
  Fb = (e) => e.posture === "debout" && e.vite < 0.4,
  wE = [
    {
      id: "se_laisser_tomber",
      famille: "chutes",
      titre: "Se laisser tomber",
      tombe: !0,
      mots: ["\\b(me|se) laisse (tomber|chuter)\\b", "\\b(tombe|chute)\\b"],
      params: { sens: Tt.choix(Object.keys(Ob), "avant") },
      prend: ["tronc", "jambe_g", "jambe_d", "tete"],
      etapes: (e) => [
        { nom: "basculer", buste: Ob[e.sens], tete: {}, duree: 0.45 },
        { nom: "tomber", renoncer: 0.8, souple: 0.5, duree: 0.3, jusqua: Ub, max: 3, faut: !0, tenir: 0.5 },
        { nom: "se relever", souple: 1, buste: {}, duree: 0.5, jusqua: Fb, max: 14 },
      ],
      attendu: [
        ["il est allé au sol", (e, t, n) => n.tomber.p.bassin[1] < 0.5],
        ["il s'est relevé tout seul", (e, t) => t.debout && t.p.bassin[1] > 0.8],
      ],
    },
    {
      id: "s_effondrer",
      famille: "chutes",
      titre: "S'effondrer",
      tombe: !0,
      mots: ["\\b(m'|s')(effondre|ecroule|evanoui[ts]?)\\b", "\\bjambes (lachent|cedent)\\b"],
      params: {},
      prend: ["tronc", "jambe_g", "jambe_d", "bras_g", "bras_d", "tete"],
      etapes: () => [
        { nom: "ses jambes cèdent", souple: 0.04, buste: { penche: 12 }, duree: 0.4, jusqua: Ub, max: 2.5, faut: !0 },
        { nom: "rester au sol", souple: 0.04, duree: 1.2 },
        { nom: "se relever", souple: 1, buste: {}, duree: 0.5, jusqua: Fb, max: 14 },
      ],
      attendu: [
        ["il est tombé", (e, t, n) => n["rester au sol"].p.bassin[1] < 0.45],
        ["il s'est relevé tout seul", (e, t) => t.debout && t.p.bassin[1] > 0.8],
      ],
    },
  ],
  Lu = new Map(),
  AE = [];
function TE(e) {
  const t = G5(e);
  return (Lu.has(e?.id) && t.push(e.id + " : existe déjà"), t.length ? (AE.push(...t), t) : (Lu.set(e.id, Object.freeze(e)), []));
}
for (const e of [X5, $5, oE, cE, fE, dE, yE, SE, EE, wE].flat()) TE(e);
var Jr = (e) => Lu.get(e) ?? null,
  B0 = () => [...Lu.values()],
  PE = () =>
    Object.keys(E0)
      .map((e) => ({ id: e, titre: E0[e], fiches: B0().filter((t) => t.famille === e) }))
      .filter((e) => e.fiches.length);
function Of(e, t) {
  const n = [].concat(t);
  if (n.includes(e)) return [];
  const r = new Set([e]),
    i = [[e, []]];
  for (; i.length;) {
    const [s, a] = i.shift();
    for (const o of Lu.values())
      if (o.vers && o.passage !== !1 && (o.de ?? ["debout"]).includes(s) && !r.has(o.vers)) {
        const l = [...a, o.id];
        if (n.includes(o.vers)) return l;
        (r.add(o.vers), i.push([o.vers, l]));
      }
  }
  return null;
}
var zb = 12;
function k0(e) {
  const t = [];
  if (!Array.isArray(e) || !e.length || e.length > zb) return { suite: [], erreurs: ["suite : de 1 à " + zb + " mouvements"] };
  const n = (r) => {
    const i = Jr(r?.id);
    if (!i) return (t.push("mouvement inconnu : " + r?.id), null);
    if (i.natif) return (t.push(i.id + " : se demande comme une action, pas dans une suite"), null);
    const s = pa(i, r.params);
    return (t.push(...s.erreurs.map((a) => i.id + " : " + a)), { id: i.id, params: s.p });
  };
  return {
    suite: e
      .map((r) => {
        const i = n(r);
        return (i && r.avec && (i.avec = r.avec.map(n).filter(Boolean)), i);
      })
      .filter(Boolean),
    erreurs: t,
  };
}
var Bb = new Set(["ventre", "torse", "tete"].map((e) => Be[e])),
  RE = new Set(["jambe_g", "jambe_d"].flatMap(Do)),
  CE = [0, 0, 0, 1],
  LE = (e) => Math.hypot(...e),
  Uf = (e, t, n) => Math.max(t, Math.min(n, e)),
  IE = (e, t) => Math.atan2(Math.sin(e - t), Math.cos(e - t)),
  kb = (e) => {
    const t = LE(e);
    return t < 1e-7
      ? CE.slice()
      : U.axeAngle(
          e.map((n) => n / t),
          t,
        );
  },
  ql = { vifMuscles: 2.6, retour: 0.75, variation: 0.05, max: 4, regard: 5 };
function DE(e) {
  const t = e.evenements,
    n = new WeakMap();
  t.abonner("mannequin.replace", (v) => {
    for (const L of e.mannequins) L.nom === v.source.perso && (n.delete(L), (L.pose_tenue = L.reste = null));
  });
  const r = (v) => v.debout !== !1 && !v.pose_tenue && !v.mouv && !v.gestes?.etat,
    i = (v) => {
      let L = n.get(v);
      return (
        (!L || (!L.change.size && !v.marche && !v.frein && r(v))) &&
          ((L = { pose: r(v) ? v.pose.map((w) => w.slice()) : (L?.pose ?? b0()), change: new Set() }), n.set(v, L)),
        L
      );
    };
  function s(v, L, w, R) {
    const I = v.m,
      _ = (I.gestes.etat?.hautLibre && Bb.has(L)) || (I.posture && Bb.has(L)) ? I.pose[L] : I.cible[L],
      P = v.os.get(L),
      z = P && P.t < P.T ? P.w : [0, 0, 0],
      x = U.versVecteur(U.mul(U.inv(_), w));
    (v.os.set(L, { i: L, par: v3(qt[L], _, w), de: _.slice(), vers: w, d: x, w0: z.map((T) => Uf(T, -4, 4)), w: z, t: 0, T: Math.max(0.08, R) }),
      (I.elan[L] = ql.vifMuscles));
  }
  function a(v, L) {
    const w = v.m;
    for (const [R, I] of v.os) {
      I.t += L;
      const _ = Math.min(1, I.t / I.T),
        P = _ * _ * _ * (10 - 15 * _ + 6 * _ * _),
        z = _ * (1 - 6 * _ * _ + 8 * Pt(_, 3) - 3 * Pt(_, 4)) * I.T,
        x = [0, 1, 2].map((O) => I.d[O] * P + I.w0[O] * z),
        T = I.par ? I.par.en(I.par.de.map((O, N) => O + I.par.d[N] * P)) : U.mul(I.de, kb(x));
      ((I.w = U.versVecteur(U.mul(U.inv(I.avant ?? I.de), T)).map((O) => O / L)),
        (I.avant = T),
        (w.pose[R] = Ii(qt[R], T)),
        _ >= 1 && (v.os.delete(R), delete w.elan[R]));
    }
  }
  const o = (v, L) => L.some((w) => v.os.has(w));
  function l(v, L, w = !1) {
    const R = Jr(L.id),
      I = pa(R, L.params).p,
      _ = S0(e, v.m, v.adv, I, { hasard: e.hasard, depart: Dl(v.m, e) }),
      P = 0.6 + 0.4 * Uf(v.m.tonus ?? 1, 0, 1),
      z = () => 1 + ql.variation * (2 * e.hasard() - 1),
      x = {
        F: R,
        p: I,
        C: _,
        etapes: A0(R, I, _),
        k: -1,
        t: 0,
        avant: _.depart,
        photos: {},
        vite: vb[I.vitesse] * P * (v.m.vitesse || 1),
        alea: z(),
        ampleur: (I.ampleur ?? 1) * z(),
        prend: new Set(Ni(R, I).flatMap(Do)),
        seconde: w,
        fini: !1,
        note: null,
      };
    return ((x.retient = x.etapes.some((T) => T.retient)), f(v, x), x);
  }
  const u = (v, L) => (typeof v == "function" ? v(L.C) : v);
  function f(v, L) {
    for (
      L.k >= 0 && (L.photos[L.etapes[L.k].nom] = Dl(v.m, e)), L.k++, L.t = 0, L.tenu = 0, L.atteint = !1, L.lance = !1;
      L.etapes[L.k]?.si && !L.etapes[L.k].si(L.C, L);
    )
      L.k++;
    const w = L.etapes[L.k];
    if (!w) {
      ((L.fini = !0), (L.apres = Dl(v.m, e)));
      return;
    }
    const R = v.m,
      I = i(R),
      _ = ((w.duree ?? 0.5) * L.alea) / (L.vite * (w.vite ?? 1));
    L.duree = _;
    const P = hb({ bras: u(w.bras, L), jambes: u(w.jambes, L), buste: u(w.buste, L), tete: u(w.tete, L) });
    if (w.bras && !w.bassin) {
      const z = R.lire()[Be.torse].r;
      if (U.tourner(z, [0, 1, 0])[1] < 0.93) {
        const T = U.axeAngle([0, 1, 0], R.K.capCourant(z)),
          O = U.mul(U.inv(z), T);
        for (const N of ["bras_g", "bras_d"]) {
          const q = Be[N];
          P[q] && (P[q] = Ii(qt[q], U.mul(O, P[q])));
        }
      }
    }
    for (const [z, x] of Object.entries(P)) {
      const T = +z;
      let O = x;
      if (Math.abs(L.ampleur - 1) > 0.005) {
        const N = U.versVecteur(U.mul(U.inv(I.pose[T]), x));
        O = Ii(qt[T], U.mul(I.pose[T], kb(N.map((q) => q * L.ampleur))));
      }
      (s(v, T, O, _), I.change.add(T), L.prend.add(T));
    }
    if (w.bassin !== void 0) {
      const z = u(w.bassin, L);
      z
        ? (R.gestes.accroupir(z.h, z.penche ?? 0.5), (R.gestes.etat.hautLibre = !0), (L.baisse = !0))
        : (L.baisse || R.gestes.etat) && (R.gestes.redresser(), (L.redresse = !0));
    }
    if ((w.lacher && (R.gestes.finir(!!w.renoncer), (L.baisse = !1)), w.aller)) {
      const z = u(w.aller, L);
      if (((L.but = z), z)) {
        (R.allerVers(z.x, z.z, { course: !!z.course }), z.face !== void 0 && R.marche && (R.marche.face = z.face));
        const x = R.lire()[0].p;
        L.loin = Math.hypot(z.x - x[0], z.z - x[2]);
      } else L.rate = "introuvable";
    }
    if (w.placer) {
      const z = u(w.placer, L),
        x = R.K.centre(),
        T = L.C.cap,
        O = z.avant ?? 0,
        N = z.gauche ?? 0;
      ((L.essais = 0),
        (L.cap = T + ((z.tourne ?? 0) * Math.PI) / 180),
        (L.but = { x: x[0] + Math.sin(T) * O + Math.cos(T) * N, z: x[2] + Math.cos(T) * O - Math.sin(T) * N, pas: Math.hypot(O, N) }),
        (L.arrive = !1));
    }
    if (w.porter) {
      const z = u(w.porter, L);
      z ? (tE(R, e, z), (L.porte = !0), (L.baisse = !1)) : (L.rate = "introuvable");
    }
    if ((w.lever && (R.posture && R.posture.lever(), (L.porte = !1)), w.doigts && R.prises))
      for (const [z, x] of Object.entries(w.doigts)) R.prises.liens[z] || (R.prises.configurer(z, x), (v.doigts ??= new Set()).add(z));
    if (
      (w.rester !== void 0 && ((R.reste = w.rester), w.rester || (R.pose_tenue = R.posture ? R.pose_tenue : null)),
      w.relacher && R.lacher(),
      w.pese !== void 0 && ((R.versAvant = w.pese), (v.pese = !0)),
      w.campe)
    ) {
      const z = _0();
      for (const x of Object.keys(z)) ((R.pose[+x] = z[x].slice()), I.change.add(+x), L.prend.add(+x));
    }
    (w.renoncer && (R.horsEquilibre = Math.max(R.horsEquilibre ?? 0, w.renoncer)), w.souple !== void 0 && (R.assouplir(w.souple), (L.souple = !0)));
    if (w.guide) {
      const z = v.suite[v.k + 1];
      for (const x of [...I.change]) (I.change.delete(x), v.os.delete(x), delete R.elan[x], (R.pose[x] = I.pose[x].slice()));
      const x = w.guide(L.p, L.C, R);
      typeof x == "string"
        ? (L.rate = x)
        : (L.guide = R.guider(x, { adv: v.adv, vite: L.vite * (x.allure ?? 1), ampleur: L.p.ampleur ?? 1, enchaine: !!z && !!Jr(z.id)?.geste, repere: x.repere ?? null }));
    }
  }
  function p(v, L, w) {
    const R = v.m;
    if (w.aller) {
      if (R.marche || R.suite || (R.frein && !R.frein.installe)) return !1;
      const I = R.lire()[0].p,
        _ = L.but;
      if (!_ || Math.hypot(_.x - I[0], _.z - I[2]) > (_.course ? 1.2 : 0.45)) return (L.t > 0.5 && (L.rate = "bloque"), !1);
    }
    if (w.placer && !L.arrive) return !1;
    if (L.redresse) {
      if (R.gestes.etat && R.gestes.h < 0.9) return !1;
      (R.gestes.finir(), (L.redresse = L.baisse = !1));
    }
    return L.porte && !R.posture
      ? ((L.rate = "a perdu ses appuis"), !1)
      : (w.porter && R.posture?.etat !== "tenir") || (w.lever && (R.posture || R.debout === !1 || R.gestes.etat)) || (w.jusqua && !w.jusqua(L.C, L))
        ? !1
        : L.t >= L.duree - 1e-6;
  }
  function d(v, L, w) {
    if (L.fini) return;
    const R = L.etapes[L.k],
      I = v.m;
    if (((L.t += w), R.placer && !L.arrive && !I.marche && !I.frein)) {
      const _ = I.K.centre(),
        P = L.C.cap,
        z = Math.hypot(L.but.x - _[0], L.but.z - _[2]);
      (L.lance ? z < Math.max(0.13, L.but.pas * 0.3) : L.but.pas < 0.07 && !R.campe) && Math.abs(IE(L.cap, P)) < 0.2
        ? (L.arrive = !0)
        : !L.lance || (L.essais = (L.essais ?? 0) + 1) < 4
          ? ((L.lance = !0), I.placer(L.but.x, L.but.z, L.cap))
          : (L.arrive = !0);
    }
    if (R.regard) {
      const _ = u(R.regard, L);
      _ && c(v, L, _, w);
    }
    if (R.mains) {
      const _ = u(R.mains, L);
      if (_) {
        const { plus: P = {}, ...z } = _;
        (I.gestes.viser(z, P), (L.baisse = !0));
        for (const x of ["g", "d"]) if (_[x]) for (const T of Do("bras_" + x)) (i(I).change.add(T), L.prend.add(T));
      }
    }
    if (R.saisir) {
      const _ = u(R.saisir, L),
        P = I.prises;
      if (_ && P)
        for (const z of ["g", "d"])
          P.liens[z] ||
            (L.approche?.has(z)
              ? P.reste(z) < 0.015 && P.fermer(z, { objet: _ }, { deux: !0 })
              : ((L.approche ??= new Set()).add(z), P.approcher(z, { objet: _ }), (v.doigts ??= new Set()).add(z)));
    }
    if (L.rate) {
      ((L.fini = !0), (L.note = L.rate), (L.apres = Dl(I, e)));
      return;
    }
    if (!L.atteint)
      if (p(v, L, R)) L.atteint = !0;
      else {
        const _ = R.aller ? 4 + (L.loin ?? 1) / (L.but?.course ? 1.2 : 0.55) : L.duree + (R.max ?? (R.placer ? 7 : ql.max));
        if (L.t > _) {
          if (R.faut || R.aller) {
            ((L.fini = !0), (L.note = "inatteignable"), (L.apres = Dl(I, e)));
            return;
          }
          L.atteint = !0;
        }
      }
    if (L.atteint) {
      const _ = (L.retient ? R.retient : L.k === L.etapes.length - 1) ? (L.p.tenir ?? R.tenir ?? 0) : (R.tenir ?? 0);
      (L.tenu += w) >= _ && f(v, L);
    }
  }
  function c(v, L, w, R) {
    const I = v.m,
      _ = I.lire(),
      P = Be.tete,
      z = U.tourner(U.inv(_[Be.torse].r), [w[0] - _[P].p[0], w[1] - _[P].p[1], w[2] - _[P].p[2]]),
      x = db({ tourne: Uf(Math.atan2(z[0], z[2]) * 57.3, -72, 72), baisse: Uf(-Math.atan2(z[1], Math.hypot(z[0], z[2])) * 57.3, -45, 45) });
    (i(I).change.add(P), L.prend.add(P), v.os.delete(P), (I.elan[P] = 2));
    const T = I.gestes.etat,
      O = T?.hautLibre && T.p ? U.mul(U.axeAngle([1, 0, 0], 0.35 * T.p), x[P]) : x[P];
    I.pose[P] = U.versAuPlus(I.pose[P], O, ql.regard * L.vite * R);
  }
  function h(v) {
    const L = v.suite[v.k];
    if (!L) return !1;
    const w = Jr(L.id),
      R = v.m.mural ? "debout" : (v.posture ?? Mu(v.m, e)),
      I = w.de ?? ["debout"];
    if (v.m.mural && !w.mural) {
      // il quitte la paroi avant tout autre geste
      v.m.guide?.id !== "descendre" && descendreDuMur(v.m);
      return "attend";
    }
    if (v.m.guide?.id === "descendre") return "attend";
    if (
      !v.m.pose_tenue &&
      ["chute", "releve", "air", "dos", "ventre", "cote", "genoux", "assis_sol"].includes(R) &&
      !I.includes(R) &&
      (v.terre = (v.terre ?? 0) + 1) < 900
    )
      return "attend";
    if (w.vers && !I.includes(R) && !L.passage && R !== w.vers) {
      const T = Of(R, w.vers),
        O = Of(R, I);
      if (T && T.length <= (O?.length ?? 99))
        return (v.suite.splice(v.k, 1, ...T.map((N, q) => ({ id: N, params: {}, passage: q < T.length - 1 }))), h(v));
    }
    if (!I.includes(R) && !v.passages) {
      const T = Of(R, I);
      if (!T) return (v.bilan.push({ id: w.id, titre: w.titre, resultat: "impossible", pourquoi: "il est " + R }), null);
      if (T.length) return (v.suite.splice(v.k, 0, ...T.map((O) => ({ id: O, params: {}, passage: !0 }))), (v.passages = T.length), h(v));
    }
    const _ =
        R === "debout" &&
        [L, ...(L.avec ?? [])].some((T) => {
          const O = Jr(T.id);
          return Ni(O, pa(O, T.params).p).some((N) => N.startsWith("jambe"));
        }),
      P = v.m;
    if (_) {
      const T = A0(w, pa(w, L.params).p)[0].aller;
      if (w.geste && v.k && Jr(v.suite[v.k - 1].id)?.geste && !v.suite[v.k - 1].passage);
      else if ((P.marche && !T && P.arreter(), !T && (P.marche || P.frein || P.suite || !P.aplomb()) && (v.attend = (v.attend ?? 0) + 1) < 120))
        return "attend";
    }
    if (w.vers === "debout" && (v.garde.clear(), ["dos", "ventre", "cote", "assis_sol", "quatre_pattes"].includes(R))) {
      const T = i(v.m);
      for (const O of [...T.change]) RE.has(O) && (T.change.delete(O), v.os.delete(O), delete v.m.elan[O], (v.m.pose[O] = T.pose[O].slice()));
    }
    ((v.attend = 0), v.passages && v.passages--, (v.pistes = [l(v, L)]));
    for (const T of L.avec ?? []) {
      const O = pa(Jr(T.id), T.params).p,
        N = Ni(Jr(T.id), O);
      if (v.pistes.some((q) => Ni(q.F, q.p).some((k) => N.includes(k)))) {
        v.bilan.push({ id: T.id, titre: Jr(T.id).titre, resultat: "impossible", pourquoi: "ces mouvements se servent des mêmes membres" });
        continue;
      }
      v.pistes.push(l(v, T, !0));
    }
    const z = i(v.m),
      x = new Set(v.pistes.flatMap((T) => [...T.prend, ...Ni(T.F, T.p).flatMap(Do)]));
    for (const T of z.change) !x.has(T) && !v.garde.has(T) && g(v, T, ql.retour);
    return (
      t.publier("mouvement.debut", {
        source: { genre: "perso", nom: v.m.nom },
        donnees: { id: w.id, rang: v.k, total: v.suite.length, avec: (L.avec ?? []).map((T) => T.id), passage: !!L.passage },
      }),
      !0
    );
  }
  function g(v, L, w) {
    const R = i(v.m);
    (R.change.delete(L), v.garde.delete(L), L !== 0 && s(v, L, R.pose[L], w));
  }
  function b(v, L) {
    const w = L.note
        ? []
        : (L.F.attendu ?? []).map(([_, P]) => {
            let z = !1;
            try {
              z = !!P(L.avant, L.apres, L.photos, L.p, L.C);
            } catch {
              z = !1;
            }
            return { texte: _, ok: z };
          }),
      R = !L.note && w.every((_) => _.ok),
      I = {
        id: L.F.id,
        titre: L.p?.compo?.nom ?? L.F.titre,
        params: L.p,
        resultat: R ? "reussi" : "manque",
        ...(L.note ? { pourquoi: L.note } : {}),
        attendu: w,
        duree: e.temps - L.avant.t,
      };
    return (
      v.bilan.push(I),
      t.publier("mouvement.fin", {
        source: { genre: "perso", nom: v.m.nom },
        donnees: { id: I.id, resultat: I.resultat, attendu: w, duree: I.duree },
      }),
      R
    );
  }
  function M(v, L, w) {
    const R = {
      m: v,
      adv: w,
      suite: L.map((I) => ({ ...I })),
      k: 0,
      pistes: [],
      os: new Map(),
      garde: new Set(n.get(v)?.change ?? []),
      bilan: [],
      passages: 0,
      manques: 0,
      t: 0,
    };
    return (i(v), (R.ok = h(R)), (v.menee = R), R);
  }
  function y(v, L) {
    const w = v.m;
    if (((v.t += L), v.ok === "attend" && (a(v, L), (v.ok = h(v)), v.ok === "attend"))) return null;
    if (!v.ok) return S(v, "impossible");
    if (v.retour)
      return (
        a(v, L),
        !v.os.size && (!w.gestes?.etat || (w.gestes.etat.libre && !w.gestes.etat.seul))
          ? S(v, v.retour)
          : w.debout === !1 && !w.pose_tenue
            ? S(v, "desequilibre")
            : (v.tr = (v.tr ?? 0) + L) > 3
              ? S(v, v.retour)
              : null
      );
    const R = v.pistes.some((P) => P.F.tombe);
    if (w.debout === !1 && !R && !w.pose_tenue) return S(v, "desequilibre");
    for (const P of v.pistes) d(v, P, L);
    a(v, L);
    const [I] = v.pistes;
    if (!I.fini) return null;
    for (const P of v.pistes)
      if (!P.fini) {
        if ((P.attente === void 0 && (P.attente = 0), (P.attente += L) < 6)) return null;
        ((P.fini = !0), (P.apres = Dl(w, e)));
      }
    let _ = !0;
    for (const P of v.pistes) _ = b(v, P) && _;
    _ || v.manques++;
    for (const P of v.pistes) if (P.F.garde) for (const z of P.prend) v.garde.add(z);
    if ((I.F.vers && (w.posture_voulue = I.F.vers), !_ && v.suite[v.k + 1] && I.note)) return m(v, "manquee");
    if ((v.k++, v.suite[v.k])) {
      for (const P of v.pistes) P.baisse && !P.F.garde && w.gestes.finir();
      return ((v.ok = h(v)), null);
    }
    return m(v, v.manques ? "manquee" : "reussie");
  }
  function m(v, L) {
    v.retour = L;
    const w = i(v.m);
    for (const R of v.pistes) R.baisse && !R.F.garde && v.m.gestes.finir();
    for (const R of [...w.change]) v.garde.has(R) || g(v, R, ql.retour / (v.pistes[0]?.vite || 1));
    return null;
  }
  function S(v, L) {
    const w = v.m;
    if ((v.pese && (w.versAvant = 0), v.doigts)) for (const R of v.doigts) w.prises.liens[R] || w.prises.oublier(R);
    for (const R of v.os.keys()) delete w.elan[R];
    for (const R of v.pistes) R.souple && w.assouplir(1);
    return (
      v.pistes.some((R) => (R.F.garde ? !1 : R.baisse)) && w.gestes?.etat && !w.gestes.etat.seul && w.gestes.finir(w.debout === !1),
      delete w.elan[Be.tete],
      w.menee === v && (w.menee = null),
      { fin: L }
    );
  }
  function C(v) {
    v.gestes &&
      (v.menee && S(v.menee, "remplacee"),
      v.gestes?.etat && !v.gestes.etat.seul && !v.gestes.etat.reste && v.gestes.finir(),
      (v.posture_voulue = null),
      E(v));
  }
  function E(v) {
    (v.posture?.lever(), v.reste && ((v.reste = null), v.posture || (v.pose_tenue = null)));
  }
  return {
    auxJambes: (v) =>
      !!v.pistes.some(
        (L) => L.F.vers || L.baisse || L.etapes.some((w) => w.aller || w.placer || w.jambes) || Ni(L.F, L.p).some((w) => w.startsWith("jambe")),
      ),
    seLever: E,
    commencer: M,
    avancer: y,
    quitter: S,
    liberer: C,
    lire: (v) => {
      const L = v.menee;
      return L
        ? {
            suite: L.suite.map((w) => w.id),
            rang: L.k,
            retour: !!L.retour,
            pistes: L.pistes.map((w) => ({
              id: w.F.id,
              titre: w.p?.compo?.nom ?? w.F.titre,
              etape: w.etapes[w.k]?.nom ?? "fini",
              k: w.k,
              etapes: w.etapes.map((R) => R.nom),
              part: Math.min(1, w.t / (w.duree || 1)),
              atteint: w.atteint,
            })),
          }
        : null;
    },
    posture: (v) => Mu(v, e),
    rendre: (v) => n.get(v)?.change.size ?? 0,
  };
}
var Hi = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Qr = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  fr = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  Ms = (e) => Math.hypot(...e),
  Fs = (e) => fr(e, 1 / (Ms(e) || 1)),
  mi = {
    main_d: {
      label: "poing droit",
      bout: "main_d",
      chaine: ["bras_d", "avantbras_d", "main_d"],
      portee: 0.66,
      arret: 0.42,
      place: 0.6,
      epaule: "bras_d",
    },
    main_g: {
      label: "poing gauche",
      bout: "main_g",
      chaine: ["bras_g", "avantbras_g", "main_g"],
      portee: 0.66,
      arret: 0.42,
      place: 0.6,
      epaule: "bras_g",
    },
    pied_d: {
      label: "pied droit",
      bout: "pied_d",
      chaine: ["cuisse_d", "tibia_d", "pied_d"],
      portee: 0.92,
      arret: 0.76,
      place: 0.62,
      loin: 0.77,
      epaule: "cuisse_d",
    },
  };
function Vl(e, t) {
  const n = e.lire(),
    r = qt[Be[t]],
    i = qt[r.iParent];
  return Qr(n[r.iParent].p, U.tourner(n[r.iParent].r, Hi(r.art.point, i.centre)));
}
var NE = 1.5,
  Ff = { vite: 0.12, dure: 0.35, arme: 0.36 },
  OE = (e, t, n, r, i) => {
    if (!e.pretAFrapper || (i.t > 0 && i.plie === !1) || i.t > 0.12) return !1;
    const s = e.lire()[Be[t.chaine[0]]].r,
      a = U.tourner(s, [0, -1, 0]),
      o = Fs(Hi(Qr(r, [0, 0.09, 0]), n));
    return Math.acos(Math.max(-1, Math.min(1, a[0] * o[0] + a[1] * o[1] + a[2] * o[2]))) > NE;
  },
  jb = ["bassin", "ventre", "torse", "cuisse_g", "tibia_g", "pied_g", "cuisse_d", "tibia_d", "pied_d"],
  Fo = { buste: 0.12, jambes: 0.35, elance: 0.3, apres: 0.2, vite: 0.4, avance: 0.05, recul: 3.5 },
  UE = (e, t) => {
    const n = Math.min(1, 0.15 + t / Fo.elance);
    jb.forEach((r, i) => {
      e.elan[Be[r]] = (i < 3 ? Fo.buste : Fo.jambes) * n;
    });
  },
  da = { haut: 0.12, dessus: 0.45, plie: 2, pres: 0.18, attend: 0.6, pose: [0.12, 1.6], renonce: 1.4, avance: 0.06 },
  zf = { de: 1.2, a: 2.8, garde: 0.3, max: 2 },
  Iu = { marge: 0.12, freine: 0.4, freineBras: 0.15, bouge: 0.4, attend: 0.4 },
  FE = 9,
  zE = 0.6,
  BE = (e, t) => Math.atan2(t[0] - e[0], t[2] - e[2]);
function zs(e, t) {
  const n = e.lire()[0].p,
    r = BE(n, t),
    i = U.tourner(e.pose[0], [0, 0, 1]);
  e.pose[0] = U.mul(U.axeAngle([0, 1, 0], r - Math.atan2(i[0], i[2])), e.pose[0]);
}
function Bf(e, t, n) {
  const r = e.lire(),
    i = e.pose.map((a) => a.slice());
  i[0] = r[0].r;
  let s = i;
  for (let a = 0; a < 3; a++) s = ib(s, r[0].p, Be[t.bout], n);
  for (const a of t.chaine) e.pose[Be[a]] = s[Be[a]];
}
function Gb(e, t, n, r) {
  const i = e.corps[t].GetLinearVelocity(),
    s = e.lire()[t].p,
    a = [600 * (n[0] - s[0]) - 30 * i.GetX(), 600 * (n[1] - s[1]) - 30 * i.GetY(), 600 * (n[2] - s[2]) - 30 * i.GetZ()],
    o = Ms(a),
    l = r * (e.tonus || 1);
  e.forcer(t, o > l ? fr(a, l / o) : a);
}
function j0(e, t, n, r, i, s) {
  const a = t.membre.at(-1),
    o = R5(t.style, r, i, a, s);
  if (t.membre.startsWith("pied")) {
    const f = e.lire(),
      p = e.soutien.jambe([{ p: f[0].p, r: f[0].r }], a, o.p, o.genou);
    for (const d of n.chaine) p[Be[d]] && (e.pose[Be[d]] = p[Be[d]]);
    return o;
  }
  const l = e.lire(),
    u = e.gestes.bras(a, { p: o.p, n: o.sens, z: t.style === "crochet" ? [0, 1, 0] : [0, 1, 0], coude: C5(t.style, r, i, a) }, l);
  for (const f of n.chaine) e.pose[Be[f]] = u[Be[f]];
  return o;
}
function qb(e, t, n, r) {
  const i = t.lire()[0].p,
    s = Math.atan2(i[0] - n[0], i[2] - n[2]),
    a = [n[0] + Math.sin(s) * r, n[2] + Math.cos(s) * r];
  if (!e.trouverChemin) return a;
  let o = null,
    l = 1 / 0;
  for (let u = 0; u < 12; u++) {
    const f = s + ((u % 2 ? 1 : -1) * Math.ceil(u / 2) * Math.PI) / 6,
      p = [n[0] + Math.sin(f) * r, n[2] + Math.cos(f) * r],
      d = e.trouverChemin([i[0], i[2]], p, t),
      c = d.at(-1);
    if (Math.hypot(c[0] - p[0], c[1] - p[1]) > 0.05) continue;
    let h = Math.hypot(d[0][0] - i[0], d[0][1] - i[2]);
    for (let g = 1; g < d.length; g++) h += Math.hypot(d[g][0] - d[g - 1][0], d[g][1] - d[g - 1][1]);
    h < l - 0.05 && ((l = h), (o = p));
  }
  return o || a;
}
function Bs(e, t, n, r) {
  const i = e.lire(),
    s = Be[t.chaine[0]],
    a = qt[s].iParent,
    o = Vl(e, t.chaine[0]),
    l = Fs(U.tourner(U.inv(i[a].r), Hi(n, o))),
    u = [0, -1, 0],
    f = u[0] * l[0] + u[1] * l[1] + u[2] * l[2];
  let p = [u[1] * l[2] - u[2] * l[1], u[2] * l[0] - u[0] * l[2], u[0] * l[1] - u[1] * l[0]];
  const d = Ms(p);
  ((p = d < 1e-6 ? [1, 0, 0] : fr(p, 1 / d)), (e.pose[s] = U.axeAngle(p, Math.acos(Math.max(-1, Math.min(1, f))))));
  const c = Be[t.chaine[1]],
    h = qt[c].art;
  ((e.pose[c] = U.axeAngle(h.axe, r)), (e.pose[Be[t.chaine[2]]] = [0, 0, 0, 1]));
}
function kE(e, t, n = () => {}) {
  const r = new Map(),
    i = E5(e, t),
    s = w5(),
    a = DE(e),
    o = e.evenements;
  function l(w, R = "terminee") {
    const I = r.get(w);
    I &&
      (r.delete(w),
      o.publier("action.fin", {
        source: { genre: "perso", nom: I.nomM },
        cause: I.idEv,
        donnees: { type: I.type, raison: R, duree: e.temps - I.debut },
      }));
  }
  o.abonner("mannequin.replace", (w) => {
    for (const [R, I] of [...r]) R.nom === w.source.perso && A(R, I, !0, "remplacee");
  });
  function u(w, R, I, _, P) {
    if (w.incapable) {
      (t(I + " ne peut pas agir pour l'instant."),
        o.publier("action.refusee", { source: { genre: "perso", nom: I }, donnees: { type: R.type, raison: "incapable" } }));
      return;
    }
    const z = r.get(w);
    if ((z && A(w, z, !0, "remplacee"), R.type === "mouvement" && !w.gestes)) {
      t(I + " ne sait pas faire cela avec ce corps.");
      return;
    }
    (R.type !== "mouvement" && a.liberer(w),
      R.type === "frappe" &&
        (n(w, R.membre.startsWith("pied") ? 5 : 3),
        w.prises && R.membre.startsWith("main") && w.prises.configurer(R.membre.at(-1), Il[R.style]?.main ?? "poing")),
      R.type === "saisie" && n(w, 3),
      R.type === "projeter" && w.tenu && n(w, 8),
      R.type === "ramasser" && n(w, 2),
      R.type === "lancerObjet" && w.tenu?.objet && n(w, 4 + w.tenu.objet.masse / 4),
      R.type === "frapperSol" && n(w, 4),
      R.type === "esquiver" && !R.dash && n(w, R.direction === "bas" || R.buste ? 2 : 5));
    const x = { ...R, t: 0, phase: "debut", poseAvant: w.pose.map((O) => O.slice()), nomM: I, adv: _, nomAdv: P },
      T = e.mouvement.contexte(null);
    if (
      (r.set(w, x),
      (x.debut = e.temps),
      (x.idEv = o.publier("action.debut", {
        source: { genre: "perso", nom: I },
        cible:
          x.iCible !== void 0
            ? { genre: "partie", nom: P, partie: x.iCible, nomPartie: qt[x.iCible]?.nom }
            : x.objet
              ? e.decrire(x.objet.u)
              : x.point
                ? { genre: "point", point: [...x.point] }
                : null,
        donnees: { type: x.type, membre: x.membre || null, zone: x.zone || null },
      }).id),
      e.mouvement.contexte("action", x.idEv),
      x.type === "mouvement" && (x.E = a.commencer(w, x.suite, _)),
      x.type === "garde" && x.zone === "parade" && w.gestes)
    ) {
      if ((E(w, "tete"), w.prises)) for (const O of ["g", "d"]) w.prises.configurer(O, "ouverte");
      ((x.phase = "parer"), n(w, 2), t(I + " guette le coup pour le dévier."));
    } else if (x.type === "garde") {
      if ((x.zone === "parade" && (x.zone = "tete"), E(w, x.zone), w.prises)) for (const O of ["g", "d"]) w.prises.configurer(O, "poing");
      (l(w, "immediate"), t(I + " se met en garde " + (x.zone === "tete" ? "haute" : "basse") + "."));
    }
    (x.type === "lacher" && (w.tenu && t(I + " lâche prise."), w.lacher(), l(w, "immediate")),
      x.type === "projeter" && !w.tenu?.autre && (t(I + " ne tient personne : la projection n'a pas lieu."), l(w, "impossible : rien en main")),
      x.type === "lancerObjet" && !w.tenu?.objet && (t(I + " n'a rien en main : rien à lancer."), l(w, "impossible : rien en main")),
      e.mouvement.restaurer(T));
  }
  const f = { normal: 2.4, max: 4, arret: 0.75 },
    p = { attend: 0.9, travers: 1.4, dehors: 0.22, colle: 0.24, loin: 1, dure: 1.8 },
    d = { cote: 2.3, arriere: 1.7 },
    c = 1.15,
    h = 0.3,
    g = 7,
    b = ["avantbras_g", "main_g", "avantbras_d", "main_d"].map((w) => Be[w]),
    M = ["bassin", "ventre", "torse", "bras_g", "bras_d", "avantbras_g", "main_g", "avantbras_d", "main_d"].map((w) => Be[w]),
    y = (w, R) => {
      const I = w.lire(),
        _ = R.lire();
      return Math.hypot(I[0].p[0] - _[0].p[0], I[0].p[2] - _[0].p[2]) > 1.6
        ? !1
        : b.some((P) => M.some((z) => Ms(Hi(I[P].p, _[z].p)) < p.colle || Ms(Hi(_[P].p, I[z].p)) < p.colle));
    };
  function m(w, R, I) {
    const _ = w.lire()[0].p,
      P = [_[0], _[2]],
      z = (x, T) => {
        (T && t(R.nomM + T), A(w, R, !0, x));
      };
    if (R.phase === "debut") {
      if (w.mouv) {
        R.t > 1 && z("manquee", " n'est pas en état de bondir.");
        return;
      }
      const dep = cvDeplacement(R, w, { bond: R.point ? Kh(e, P, R.point, w).montee : 4.4, appui: R.appui });
      if (dep) {
        const x = R.point ? Math.hypot(R.point[0] - P[0], R.point[1] - P[1]) : 0;
        (n(w, R.type === "sauter" ? 6 + Math.min(4, x) * 1.5 : R.dash ? 4 + 1.5 * Math.min(4, R.distance ?? 4) : 0),
          (R.clip = w.guider(dep, { adv: R.adv, vite: Math.max(0.75, w.vitesse || 1) })),
          (R.phase = "vol"),
          (R.t = 0));
        return;
      }
      if (R.type === "esquiver") {
        if (R.direction === "bas" && w.gestes && !w.pretAFrapper() && R.t < 0.7) return;
        if (R.direction === "bas") {
          ((R.idM = w.seBaisser()), (R.phase = "vol"));
          return;
        }
        if (R.buste) {
          ((R.idM = w.pencher?.(R.direction === "gauche" ? [1, 0] : R.direction === "droite" ? [-1, 0] : [0, -1])), (R.phase = "vol"));
          return;
        }
        const x = U.tourner(w.lire()[0].r, [0, 0, 1]),
          T = Math.hypot(x[0], x[2]) || 1,
          O = [x[0] / T, x[2] / T],
          N = [O[1], -O[0]],
          q = { gauche: N, droite: [-N[0], -N[1]], arriere: [-O[0], -O[1]], avant: O }[R.direction];
        if (R.dash) {
          const k = R.adv?.lire()[0].p,
            W = k ? Math.hypot(k[0] - P[0], k[2] - P[1]) : 9,
            V = R.direction === "avant" && k && W > 0.5 ? [(k[0] - P[0]) / W, (k[2] - P[1]) / W] : q,
            oe = Math.max(0.6, Math.min(R.distance ?? f.normal, f.max, R.direction === "avant" ? Math.max(0.6, W - f.arret) : 9));
          if (R.direction === "avant" && k) {
            const j = Math.atan2(V[0], V[1]) - Math.atan2(O[0], O[1]);
            if (Math.abs(Math.atan2(Math.sin(j), Math.cos(j))) > 0.4 && R.t < 0.7) {
              zs(w, k);
              return;
            }
          }
          if (!w.pretADasher(V) && R.t < 0.8) return;
          ((R.idM = w.dasher({ dir: V, distance: oe })), (R.prix = 4 + 1.5 * oe));
        } else {
          const k = !w.gestes || w.pretADasher(q);
          if (!k && R.t < h) return;
          const W =
            !k &&
            (() => {
              const oe = w.K.centre(),
                j = w.K.vitesseCentre(),
                te = j[0] * q[0] + j[2] * q[1];
              return (
                Math.hypot(j[0] - te * q[0], j[2] - te * q[1]) > p.travers || w.K.appuis.deborde(oe[0] + j[0] / 3.3, oe[2] + j[2] / 3.3) > p.dehors
              );
            })();
          if (W && R.t < p.attend) return;
          const V = w.gestes && R.adv && y(w, R.adv);
          if (w.gestes && (V || W)) {
            const oe = w.K.centre();
            (w.placer(oe[0] + q[0] * p.loin, oe[2] + q[1] * p.loin, Math.atan2(O[0], O[1])), (R.phase = "pas"), (R.t = 0));
            return;
          }
          R.idM = w.gestes
            ? w.dasher({ dir: q, distance: R.direction === "arriere" ? d.arriere : R.direction === "avant" ? c : d.cote, genre: "esquive" })
            : w.sauter({ vers: [P[0] + q[0] * c, P[1] + q[1] * c], montee: 1.5, vif: !0, genre: "esquive" });
        }
      } else {
        const x = R.point ? Math.hypot(R.point[0] - P[0], R.point[1] - P[1]) : 0;
        R.prix = 6 + Math.min(4, x) * 1.5;
        const T = U.tourner(w.lire()[0].r, [0, 0, 1]),
          O = x > 0.3 ? Math.atan2(R.point[0] - P[0], R.point[1] - P[1]) - Math.atan2(T[0], T[2]) : 0;
        if (((R.ecart = Math.abs(Math.atan2(Math.sin(O), Math.cos(O)))), R.appui)) {
          const N = I3(e, P, R.appui, R.point);
          if (!N) {
            z("manquee", " ne trouve pas où prendre appui.");
            return;
          }
          const q = R.point || [N.point[0] + N.normale[0] * 1.6, N.point[1] + N.normale[1] * 1.6],
            k = Kh(e, [N.point[0] + N.normale[0] * 0.6, N.point[1] + N.normale[1] * 0.6], q, w);
          ((R.idM = w.sauterSurAppui({ appui: N, vers: q, dessus: k.obstacle > 1.1 && k.bord < 3.8 })), (R.phase = "elan"), (R.mur = N));
          return;
        }
        if (R.elan) {
          const N = Kh(e, P, R.point, w);
          ((R.idM = w.sauterEnCourant({ vers: R.point, montee: N.montee, recul: N.recul })), (R.phase = "elan"));
          return;
        }
        if (R.ecart > 0.5 && R.ecart < 2.3) {
          (zs(w, [R.point[0], 0, R.point[1]]), (R.phase = "tourner"), (R.t = 0));
          return;
        }
        ((R.phase = "tourner"), (R.t = 9));
      }
    }
    if (R.phase === "pas") {
      (!w.frein || R.t > p.dure) && z("terminee", null);
      return;
    }
    if (R.phase === "tourner") {
      const x = U.tourner(w.lire()[0].r, [0, 0, 1]);
      if (
        (R.t >= 9
          ? 0
          : Math.abs(
              Math.atan2(
                Math.sin(Math.atan2(R.point[0] - P[0], R.point[1] - P[1]) - Math.atan2(x[0], x[2])),
                Math.cos(Math.atan2(R.point[0] - P[0], R.point[1] - P[1]) - Math.atan2(x[0], x[2])),
              ),
            )) > 0.35 &&
        R.t < 0.9
      )
        return;
      R.idM = w.sauter({ vers: R.point || null, montee: R.point ? Kh(e, P, R.point, w).montee : g });
    }
    if (R.phase === "elan") {
      w.mouv?.plan ? ((R.phase = "vol"), (R.t = 0), n(w, R.prix)) : !w.marche && R.t > 0.1 && z("manquee", " n'arrive pas à prendre son élan.");
      return;
    }
    if (R.clip) {
      const g = R.clip;
      if (!g.fini && w.guide === g) return;
      (R.clip = null), g.raison === "fini" || g.raison === "enchaine" ? z("terminee", R.type === "esquiver" ? null : " saute et retombe sur ses pieds.") : z("manquee", " est arrêté dans son élan.");
      return;
    }
    if (R.phase !== "vol") {
      if (!R.idM) {
        z("manquee", " n'a plus la force de bondir.");
        return;
      }
      (R.prix && n(w, R.prix), (R.phase = "vol"), (R.t = 0));
      return;
    }
    (w.mouv?.plan && (R.mouv = w.mouv),
      w.mouv ||
        (R.mur && R.mouv?.mur?.fait !== "appui"
          ? z("manquee", " manque son appui.")
          : z("terminee", R.type === "esquiver" ? null : R.mur ? " prend appui et retombe sur ses pieds." : " saute et retombe sur ses pieds.")));
  }
  const S = { dure: 1.6, loin: 1, vite: 1.2, devant: 0.26, dehors: 0.16, F: 200, garde: 0.45 };
  function C(w, R, I) {
    if (R.t > S.dure || (R.vu !== void 0 && R.t - R.vu > S.garde)) {
      E(w, "tete");
      for (const te of ["bras_g", "avantbras_g", "main_g", "bras_d", "avantbras_d", "main_d"]) delete w.elan[Be[te]];
      l(w, R.vu !== void 0 ? "paree" : "terminee");
      return;
    }
    const _ = w.lire(),
      P = _[Be.torse].p,
      z = w.K.capCourant(_[0].r),
      x = [Math.sin(z), 0, Math.cos(z)],
      T = [x[2], 0, -x[0]],
      O = R.adv.lire();
    let N = null;
    for (const te of ["main_g", "main_d", "pied_g", "pied_d"]) {
      const Z = O[Be[te]].p,
        me = R.adv.corps[Be[te]].GetLinearVelocity(),
        B = Hi(P, Z),
        Y = Ms(B),
        H = (me.GetX() * B[0] + me.GetY() * B[1] + me.GetZ() * B[2]) / (Y || 1);
      Y < S.loin &&
        H > S.vite &&
        B[0] * x[0] + B[2] * x[2] < 0.1 &&
        (!N || H / Y > N.note) &&
        (N = { n: te, p: Z, D: Y, note: H / Y, v: [me.GetX(), me.GetY(), me.GetZ()] });
    }
    if (!N) return;
    R.vu ??= R.t;
    const q = (N.p[0] - P[0]) * T[0] + (N.p[2] - P[2]) * T[2],
      k = (R.bras ??= q >= 0 ? "g" : "d"),
      W = k === "g" ? 1 : -1,
      V = [0, 1, 2].map((te) => N.p[te] + N.v[te] * 0.05),
      oe = [
        P[0] + x[0] * S.devant + T[0] * (q + W * S.dehors),
        Math.max(0.75 + P[1] - 1.25, Math.min(P[1] + 0.45, V[1])),
        P[2] + x[2] * S.devant + T[2] * (q + W * S.dehors),
      ],
      j = w.gestes.bras(k, { p: oe, n: Fs(Qr(fr(T, W), x)), z: [0, 1, 0], coude: [T[0] * W * 0.5, -1, T[2] * W * 0.5] }, _);
    for (const te of ["bras_" + k, "avantbras_" + k, "main_" + k]) ((w.pose[Be[te]] = j[Be[te]]), (w.elan[Be[te]] = 4));
    (w.forcer(Be["main_" + k], fr(Fs(Qr(fr(T, W), fr(x, 0.4))), S.F * 0.5)),
      w.forcer(Be["avantbras_" + k], fr(Fs(Qr(fr(T, W), fr(x, 0.4))), S.F * 0.5)));
  }
  function E(w, R) {
    const I = w.lire(),
      _ = I[0].r,
      P = I[0].p,
      z = R === "tete" ? 1.52 : 1.28,
      x = U.tourner(_, [0, 0, 1]),
      T = U.tourner(_, [1, 0, 0]),
      O = (N, q) => [P[0] + x[0] * q + T[0] * N, z + (P[1] - 0.99), P[2] + x[2] * q + T[2] * N];
    (Bf(w, mi.main_d, O(-0.1, 0.27)), Bf(w, mi.main_g, O(0.1, 0.32)));
  }
  function A(w, R, I, _) {
    if (R.clip) {
      (w.guide === R.clip && w.lacherGuide(_ === "remplacee" ? "enchaine" : "arrete"), l(w, _));
      return;
    }
    if (R.type === "mouvement") {
      (R.E && a.quitter(R.E, _), l(w, _));
      return;
    }
    const P = mi[R.membre] || mi.main_d;
    if (P) {
      w.renforcer(
        P.chaine.map((z) => Be[z]),
        1,
      );
      for (const z of P.chaine) delete w.elan[Be[z]];
    }
    if ((R.type === "frappe" && R.pose && (w.versAvant = 0), w.gestes && R.type === "projeter" && (w.gestes.finir(), R.P?.jambes)))
      for (const z of Object.keys(R.P.jambes)) w.pose[z] = R.P.jambes[z];
    if (w.pretAFrapper && R.type === "ramasser") {
      w.versAvant = 0;
      for (const z of jb) delete w.elan[Be[z]];
    }
    if (
      (R.type === "frappe" && w.prises && P.bout.startsWith("main") && !w.prises.liens[P.bout.at(-1)] && w.prises.oublier(P.bout.at(-1)),
      R.type === "frappe" && !I)
    )
      for (const z of P.chaine) w.pose[Be[z]] = R.poseAvant[Be[z]];
    if (w.gestes && R.W && !R.fini) {
      w.gestes.etat?.reste || w.gestes.finir();
      for (const z of ["g", "d"]) w.prises.liens[z] || w.prises.oublier(z);
      for (const z of Object.keys(R.W.jambes)) w.pose[z] = R.W.jambes[z].slice();
    }
    l(w, _);
  }
  e.avant.push((w) => {
    const R = e.mouvement.contexte(null);
    for (const [I, _] of [...r]) {
      if ((e.mouvement.contexte("action", _.idEv), (_.t += w), I.incapable)) {
        (_.phase !== "debut" && t(_.nomM + " est sonné : son action s'arrête."), A(I, _, !0, "incapable"));
        continue;
      }
      if (_.type === "mouvement") {
        const x = a.avancer(_.E, w);
        x && l(I, x.fin);
        continue;
      }
      if (I.mural || I.guide?.id === "descendre") {
        (I.mural && descendreDuMur(I), (_.t -= w));
        continue;
      }
      if (_.phase === "debut" && I.debout === !1 && I.equilibre && _.t < 9) {
        (a.seLever(I), (_.releve = 0));
        continue;
      }
      if (_.phase === "debut" && I.aplomb && _.releve !== void 0 && _.releve < 2 && !I.aplomb()) {
        _.releve += w;
        continue;
      }
      if (I.debout === !1) {
        (_.phase !== "debut" && t(_.nomM + " perd l'équilibre : son action s'arrête."), A(I, _, !0, "desequilibre"));
        continue;
      }
      if (_.clip && _.type === "frappe") {
        const fin = cvMenerCoup(_, I, w);
        fin && ((_.fini = !0), l(I, fin));
        continue;
      }
      const P0 = _.style && I.gestes ? P5(mi[_.membre], _.style) : mi[_.membre],
        P = P0 && I.guider && I.gestes && _.type === "frappe" ? { ...P0, ...cvAllonge(_, I) } : P0,
        z = I.gestes ? Il[_.style] : null;
      if (I.gestes && _.type === "frappe" && I.frein?.surpris && !(_.phase === "frapper" && !_.membre.startsWith("pied")) && _.phase !== "retour") {
        if (((_.t -= w), (_.attendu = (_.attendu ?? 0) + w), _.phase !== "debut" && _.phase !== "approche")) {
          for (const x of P.chaine)
            ((I.pose[Be[x]] = _.poseAvant[Be[x]].slice()),
              (I.elan[Be[x]] = 1.5),
              I.frein.jambes?.[Be[x]] && (I.frein.jambes[Be[x]] = _.poseAvant[Be[x]].slice()));
          (I.renforcer(
            P.chaine.map((x) => Be[x]),
            1,
          ),
            (_.phase = "debut"),
            (_.t = 0),
            (_.pose = _.pret = _.leve = _.la = void 0));
        }
        _.attendu > 3 && (t(_.nomM + " cherche son équilibre : son coup ne part pas."), A(I, _, !0, "desequilibre"));
        continue;
      }
      if (I.gestes && (_.type === "ramasser" || _.type === "saisie")) {
        _.autour ??= (T, O) => qb(e, I, e.lireObjet(T).p, O);
        const x = _.type === "ramasser" ? i.ramasser(I, _, w) : i.saisir(I, _, w);
        if (x === "pris") {
          const T = _.membre === "main_g" ? "g" : "d";
          (i.garder(I, T), t(_.nomM + " saisit " + os(_.iCible) + " de " + _.nomAdv + "."), (_.fini = !0), l(I, "reussie"));
        } else x?.fin && ((_.fini = !0), A(I, _, !0, x.fin));
        continue;
      }
      if (_.type === "frappe" || _.type === "saisie") {
        I.gestes &&
          _.type === "frappe" &&
          _.phase === "armer" &&
          ((_.vues ??= []).push(_.adv.lire()[_.iCible].p.slice()), _.vues.length > FE && _.vues.shift());
        const x =
            I.gestes && _.type === "frappe" && _.phase === "frapper"
              ? (_.fixe ??= (_.vues?.[0] ?? _.adv.lire()[_.iCible].p).slice())
              : _.adv.lire()[_.iCible].p,
          T = Vl(I, P.epaule),
          O = Ms(Hi(x, T));
        if (_.phase === "debut")
          if ((zs(I, x), O > P.portee + 0.05)) {
            const N = I.lire()[0].p,
              q = Fs([x[0] - N[0], 0, x[2] - N[2]]),
              k = Hi([x[0], 0, x[2]], fr(q, I.pretAFrapper ? (_.type === "saisie" ? zE : I.gestes && P.loin ? P.loin : P.place) : P.arret)),
              W = Math.hypot(k[0] - N[0], k[2] - N[2]),
              V = U.tourner(I.lire()[0].r, [0, 0, 1]);
            if (
              I.socle &&
              !_.entre &&
              !I.frein &&
              !I.marche &&
              !I.mouv &&
              Math.hypot(I.corps[0].GetLinearVelocity().GetX(), I.corps[0].GetLinearVelocity().GetZ()) < 0.5 &&
              W > zf.de &&
              W < zf.a &&
              (V[0] * q[0] + V[2] * q[2]) / (Math.hypot(V[0], V[2]) || 1) > 0.85 &&
              !I.guider &&
              I.pretADasher?.([q[0], q[2]]) &&
              I.dasher({ dir: [q[0], q[2]], distance: Math.max(1, Math.min(zf.max, W - (_.membre?.startsWith("pied") ? 0.1 : zf.garde))) })
            ) {
              ((_.entre = !0), (_.phase = "approche"), (_.bond = !0), (_.t = 0));
              continue;
            }
            (I.allerVers(k[0], k[2], { course: !!_.course }), (_.phase = "approche"), (_.t = 0));
          } else ((_.phase = "armer"), (_.t = 0));
        if (_.phase === "approche" && _.bond) {
          if (I.mouv) continue;
          ((_.bond = !1), (_.phase = "debut"), (_.t = 0));
          continue;
        }
        if (_.phase === "approche" && I.mouv?.versCourse) {
          _.t = 0;
          continue;
        }
        if (_.phase === "approche" && I.gestes) {
          const N = I.lire()[0].p,
            q = _.adv.lire()[0].p,
            k = Math.hypot(N[0] - q[0], N[2] - q[2]),
            W = I.corps[0].GetLinearVelocity(),
            V = [(q[0] - N[0]) / (k || 1), (q[2] - N[2]) / (k || 1)],
            oe = Math.max(0, W.GetX() * V[0] + W.GetZ() * V[1]),
            j = (P.loin ?? P.place) + (z ? 0.03 : Iu.marge);
          if (((_.la ??= [q[0], q[2]]), k < j + oe * (z ? 0.18 : _.membre?.startsWith("pied") ? Iu.freine : Iu.freineBras) && _.t > 0.1))
            (I.arreter(), (_.phase = "armer"), (_.t = 0));
          else if (Math.hypot(q[0] - _.la[0], q[2] - _.la[1]) > Iu.bouge && _.t - (_.reprise ?? 0) > Iu.attend && k > j + 0.2) {
            ((_.la = [q[0], q[2]]),
              (_.reprise = _.t),
              I.allerVers(x[0] - V[0] * (P.loin ?? P.place), x[2] - V[1] * (P.loin ?? P.place), { course: !!_.course }));
            continue;
          }
          if (_.phase === "armer") continue;
        }
        if (_.phase === "approche") {
          ((!I.marche && !I.suite && _.t > 0.2) || (!I.pretAFrapper && O <= P.portee - 0.02) || _.t > (I.pretAFrapper ? 20 : 6)) &&
            (I.arreter(), (_.phase = "armer"), (_.t = 0));
          continue;
        }
        if (_.phase === "armer" && _.type === "frappe" && I.guider && I.gestes) {
          cvMenerCoup(_, I, w);
          continue;
        }
        if (_.phase === "armer") {
          if ((zs(I, x), I.gestes && _.type === "frappe" && _.membre.startsWith("pied"))) {
            if (!_.pose && _.t < da.pose[1] && !(_.t > da.pose[0] && I.pretAFrapper() && I.tranquille())) continue;
            if (!_.pose) {
              _.pose = _.t;
              for (const W of P.chaine) ((I.elan[Be[W]] = 2), (_.poseAvant[Be[W]] = I.pose[Be[W]].slice()));
            }
            const N = Qr(x, [0, x[1] > T[1] ? da.dessus : da.haut, 0]);
            if (((I.versAvant = da.avance), z ? j0(I, _, P, T, x, 0) : Bs(I, P, N, da.plie), !I.pretALever(_.membre.at(-1)))) {
              if (_.t - _.pose < da.renonce) continue;
              (t(_.nomM + " ne trouve pas son équilibre pour frapper du pied."), A(I, _, !0, "manquee"));
              continue;
            }
            for (const W of P.chaine) I.elan[Be[W]] = 3;
            const q = U.tourner(I.lire()[Be[P.chaine[0]]].r, [0, -1, 0]),
              k = Fs(Hi(N, T));
            ((_.leve = (_.leve ?? 0) + w),
              ((z
                ? _.leve > z.arme && I.lire()[Be[P.bout]].p[1] > Math.min(x[1], T[1]) - 0.3
                : Math.acos(Math.max(-1, Math.min(1, q[0] * k[0] + q[1] * k[1] + q[2] * k[2]))) < da.pres) ||
                _.leve > da.attend) &&
                ((_.phase = "frapper"), (_.t = 0)));
            continue;
          }
          if (z) {
            const N = _.membre.at(-1),
              q = _.membre.startsWith("pied");
            if (_.pret === void 0 && !(I.pretAFrapper() || _.t > 0.7)) continue;
            (_.pret === void 0 && ((_.pret = _.t), I.vriller(N)), j0(I, _, P, T, x, 0));
            for (const k of P.chaine) I.elan[Be[k]] = 3;
            _.t - _.pret >= z.arme && ((_.phase = "frapper"), (_.t = 0));
            continue;
          }
          if (_.t < w * 1.5) {
            const N = I.lire(),
              q = U.tourner(N[0].r, [0, 0, 1]);
            _.membre.startsWith("pied") ? Bs(I, P, Qr(T, Qr(fr(q, 0.35), [0, -0.3, 0])), 1.7) : Bs(I, P, Qr(T, Qr(fr(q, 0.12), [0, -0.3, 0])), -2.5);
            for (const k of P.chaine) I.elan[Be[k]] = 3;
          }
          (I.pretAFrapper &&
            _.type === "frappe" &&
            !_.membre.startsWith("pied") &&
            _.pret === void 0 &&
            ((I.pretAFrapper() && (_.t > Ff.dure || I.arrete(Ff.vite))) || _.t > 0.7) &&
            ((_.pret = _.t), I.vriller(_.membre.at(-1), !1, Ff.arme - 0.24)),
            _.t - (_.pret ?? 0) >= (_.type === "saisie" ? 0.08 : _.membre.startsWith("pied") ? 0.3 : Ff.arme) &&
              (!I.pretAFrapper || _.type !== "frappe" || _.membre.startsWith("pied") || _.pret !== void 0) &&
              (!_.membre.startsWith("pied") || _.t > 0.9 || I.pretALever(_.membre.at(-1))) &&
              ((_.phase = "frapper"), (_.t = 0)));
        }
        if (_.phase === "frapper") {
          if (z) {
            const N = _.membre.startsWith("pied"),
              q = _.t / z.duree,
              k = j0(I, _, P, T, x, Math.min(1, q));
            if (_.t < w * 1.5) {
              for (const W of P.chaine) I.elan[Be[W]] = 4;
              I.renforcer(
                P.chaine.map((W) => Be[W]),
                3,
              );
            }
            if (q < 1.05) {
              const W = (N ? 520 : 340) * (I.force || 1);
              (I.forcer(Be[P.bout], fr(k.sens, W * 0.55)), I.forcer(Be[P.chaine[1]], fr(k.sens, W * 0.45)));
            }
            if (_.t > z.duree + 0.08) {
              ((_.phase = "retour"),
                (_.t = 0),
                I.renforcer(
                  P.chaine.map((W) => Be[W]),
                  1,
                ));
              for (const W of P.chaine) ((I.elan[Be[W]] = 1.5), (I.pose[Be[W]] = _.poseAvant[Be[W]]));
            }
            continue;
          }
          if (
            (_.type === "saisie"
              ? (Bf(I, P, x), Gb(I, Be[P.bout], x, 90))
              : Bs(
                  I,
                  P,
                  Qr(x, [0, I.gestes && _.iCible <= 1 ? 0 : 0.09, 0]),
                  _.membre.startsWith("pied") ? 0.1 : (_.plie = OE(I, P, T, x, _)) ? -2.3 : -0.1,
                ),
            _.t < w * 1.5)
          ) {
            for (const N of P.chaine) I.elan[Be[N]] = _.type === "frappe" ? 4 : 2.5;
            if (
              (I.renforcer(
                P.chaine.map((N) => Be[N]),
                _.type === "frappe" ? 3 : 1.6,
              ),
              _.type === "frappe")
            ) {
              const N = I.lire(),
                q = N[Be[P.bout]].p,
                k = Fs(Hi(Qr(x, [0, 0.05, 0]), q)),
                W = _.membre.startsWith("pied"),
                V = W ? 6 : 7.5;
              (I.elancer(Be[P.bout], fr(k, qt[Be[P.bout]].masse * V)), I.elancer(Be[P.chaine[1]], fr(k, qt[Be[P.chaine[1]]].masse * V * 0.6)));
            }
          }
          if (_.type === "frappe" && _.t < 0.13) {
            const N = I.lire(),
              q = N[Be[P.bout]].p,
              k = Fs(Hi(Qr(x, [0, 0.05, 0]), q)),
              W = (_.membre.startsWith("pied") ? 520 : 340) * (I.force || 1);
            _.plie ? I.forcer(Be[P.chaine[0]], fr(k, W)) : (I.forcer(Be[P.bout], fr(k, W * 0.6)), I.forcer(Be[P.chaine[1]], fr(k, W * 0.4)));
          }
          if (_.type === "saisie") {
            const N = I.lire()[Be[P.bout]].p,
              q = qt[_.iCible].forme,
              k = q.type === "sphere" || q.type === "capsule" ? q.r : Math.max(...q.t) * 0.8;
            if (Ms(Hi(N, x)) < k + 0.12) {
              (I.saisir(Be[P.bout], _.adv, _.iCible),
                t(_.nomM + " saisit " + os(_.iCible) + " de " + _.nomAdv + "."),
                I.renforcer(
                  P.chaine.map((W) => Be[W]),
                  1.4,
                ));
              for (const W of P.chaine) delete I.elan[Be[W]];
              l(I, "reussie");
              continue;
            }
            _.t > 0.7 && (t(_.nomM + " manque sa saisie."), A(I, _, !0, "manquee"));
          } else if (_.t > 0.28) {
            ((_.phase = "retour"),
              (_.t = 0),
              I.renforcer(
                P.chaine.map((N) => Be[N]),
                1,
              ));
            for (const N of P.chaine) I.elan[Be[N]] = 1.5;
            for (const N of P.chaine) I.pose[Be[N]] = _.poseAvant[Be[N]];
          }
        }
        _.phase === "retour" && _.t > 0.4 && A(I, _, !0);
      }
      if (_.type === "ramasser") {
        const x = _.objet,
          T = e.lireObjet(x).p,
          O = I.lire()[0].p,
          N = Math.hypot(T[0] - O[0], T[2] - O[2]),
          q = mi.main_d,
          k = I.pretAFrapper ? Math.max(0, (x.forme.r ?? Math.max(x.forme.t[0], x.forme.t[2] ?? 0)) - 0.15) : 0,
          W = 0.38 + k * Fo.recul;
        if (
          (_.phase === "debut" &&
            (zs(I, T),
            N > (_.second ? 0.45 : 0.62) + W - 0.38
              ? (I.allerVers(...qb(e, I, T, W), { course: !!_.course }), (_.phase = "approche"), (_.t = 0))
              : ((_.phase = "prendre"), (_.t = 0))),
          _.phase === "approche")
        ) {
          ((!I.marche && !I.suite && _.t > 0.2) || N < W + 0.02 || _.t > 8) && (I.arreter(), (_.phase = "prendre"), (_.t = 0));
          continue;
        }
        if (_.phase === "prendre" && I.pretAFrapper && !_.pose) {
          if ((_.t < w * 1.5 && (zs(I, T), (I.versAvant = Fo.avance)), !(_.t > 0.4 && I.pretAFrapper()) && _.t < 2)) continue;
          ((_.pose = !0), (_.t = w));
        }
        if (_.phase === "prendre") {
          if (_.t < w * 1.5) {
            if ((zs(I, T), T[1] < 0.7)) {
              const j = vu("accroupi", 0);
              for (const te of ["cuisse_g", "tibia_g", "pied_g", "cuisse_d", "tibia_d", "pied_d"]) I.pose[Be[te]] = j[Be[te]];
              if (
                ((I.pose[Be.ventre] = U.axeAngle([1, 0, 0], 0.55)),
                (I.pose[Be.torse] = U.axeAngle([1, 0, 0], 0.45)),
                T[1] - e.hauteurSol(T[0], T[2]) < 0.3)
              ) {
                for (const Z of ["g", "d"])
                  ((I.pose[Be["cuisse_" + Z]] = U.axeAngle([1, 0, 0], -1.38)),
                    (I.pose[Be["tibia_" + Z]] = U.axeAngle([1, 0, 0], 2.15)),
                    (I.pose[Be["pied_" + Z]] = U.axeAngle([1, 0, 0], -0.6)));
                const te = Math.atan2(T[0] - O[0], T[2] - O[2]);
                I.pose[0] = U.mul(U.axeAngle([0, 1, 0], te), U.axeAngle([1, 0, 0], 0.45));
              }
            }
            for (const j of q.chaine) I.elan[Be[j]] = I.pretAFrapper ? Fo.vite : 1.5;
          }
          (I.pretAFrapper && UE(I, _.t), (I.pretAFrapper && _.t < Fo.apres) || (Bf(I, q, T), Gb(I, Be.main_d, T, 90)));
          const V = I.lire()[Be.main_d].p,
            oe = x.forme.r ?? Math.max(...(x.forme.t || [0.2]));
          Ms(Hi(V, T)) < oe + 0.2
            ? (I.prendreObjet(Be.main_d, x),
              t(
                _.nomM + " ramasse " + (x.type === "caisse" || x.type === "brique" ? "une " : "un ") + (x.label || x.type) + " (" + x.masse + " kg).",
              ),
              (_.phase = "relever"),
              (_.t = 0),
              (I.pose = _.poseAvant.map((j) => j.slice())))
            : _.t > 1.2 && !_.second && N > 0.17 + W
              ? ((_.second = !0), (I.pose = _.poseAvant.map((j) => j.slice())), (_.phase = "debut"), (_.t = 0))
              : _.t > 2.5 && (t(_.nomM + " n'arrive pas à saisir l'objet."), (I.pose = _.poseAvant.map((j) => j.slice())), A(I, _, !0, "manquee"));
        }
        if (_.phase === "relever") {
          const V = I.lire(),
            oe = U.tourner(V[0].r, [0, 0, 1]);
          (Bs(I, q, Qr(Vl(I, "bras_d"), Qr(fr(oe, 0.4), [0, -0.2, 0])), -1.1), _.t > 0.5 && A(I, _, !0));
        }
        continue;
      }
      if (_.type === "sauter" || _.type === "esquiver") {
        m(I, _, w);
        continue;
      }
      if (_.type === "garde") {
        C(I, _, w);
        continue;
      }
      if (_.type === "lancerObjet") {
        const x = I.tenu;
        if (!x?.objet) {
          A(I, _, !0, _.phase === "retour" ? "terminee" : "objet perdu");
          continue;
        }
        const T = mi.main_d,
          O = _.iCible !== void 0 ? _.adv.lire()[_.iCible].p : [_.point[0], 0.25, _.point[1]];
        if ((_.phase === "debut" && (zs(I, O), (_.phase = "armer"), (_.t = 0)), _.phase === "armer")) {
          const N = I.lire(),
            q = U.tourner(N[0].r, [0, 0, 1]);
          Bs(I, T, Qr(Vl(I, "bras_d"), Qr(fr(q, -0.3), [0, 0.35, 0])), -1.6);
          for (const k of T.chaine) I.elan[Be[k]] = 2;
          if (_.t > 0.3) {
            ((_.phase = "lancer"), (_.t = 0));
            for (const k of T.chaine) I.elan[Be[k]] = 4;
          }
        }
        if (_.phase === "lancer" && (Bs(I, T, O, -0.1), _.t > 0.09)) {
          const N = x.objet,
            q = e.lireObjet(N).p,
            k = [O[0] - q[0], O[1] - q[1], O[2] - q[2]],
            W = Math.hypot(k[0], k[2]),
            V = (7 + 4 * (I.force || 1)) * Math.sqrt(10 / (N.masse + 5)) * (I.tonus || 1),
            oe = Math.max(0.22, W / (V * 0.8)),
            j = (k[1] + 4.905 * oe * oe) / oe;
          let te = [k[0] / oe, j, k[2] / oe];
          const Z = Ms(te);
          (Z > V && (te = fr(te, V / Z)),
            I.lacher(),
            e.lancerObjet(N, te),
            t(
              _.nomM +
                " lance " +
                (/^(caisse|brique)$/.test(N.type) ? "la " : "le ") +
                (N.label || N.type) +
                " à " +
                Ms(te).toFixed(0) +
                " m/s" +
                (Z > V ? " (trop lourd pour atteindre la cible)" : "") +
                ".",
            ),
            (_.phase = "retour"),
            (_.t = 0),
            (I.pose = _.poseAvant.map((me) => me.slice())));
        }
        _.phase === "retour" && _.t > 0.4 && A(I, _, !0);
        continue;
      }
      if (_.type === "frapperSol") {
        const x = mi.main_d,
          T = I.lire(),
          O = U.tourner(T[0].r, [0, 0, 1]);
        if (_.phase === "debut") {
          const N = T[0].p[0] + O[0] * 0.45,
            q = T[0].p[2] + O[2] * 0.45;
          _.point = [N, e.hauteurSol(N, q), q];
          const k = vu("accroupi", 0);
          for (const W of ["cuisse_g", "tibia_g", "pied_g", "cuisse_d", "tibia_d", "pied_d", "ventre", "torse"]) I.pose[Be[W]] = k[Be[W]];
          ((_.phase = "armer"), (_.t = 0));
        }
        if (_.phase === "armer" && (Bs(I, x, Qr(Vl(I, "bras_d"), [0, 0.3, 0]), -1.8), _.t > 0.35)) {
          ((_.phase = "frapper"), (_.t = 0));
          for (const N of x.chaine) I.elan[Be[N]] = 4;
          I.renforcer(
            x.chaine.map((N) => Be[N]),
            3,
          );
        }
        if (_.phase === "frapper") {
          (Bs(I, x, _.point, -0.1), I.forcer(Be.main_d, [0, -260 * (I.force || 1), 0]));
          const [N, q, k] = T[Be.main_d].p,
            W = e.hauteurSol(N, k);
          (q - W < 0.13 || _.t > 0.5) &&
            (o.publier("effet", {
              source: { genre: "perso", nom: _.nomM },
              cause: _.idEv,
              donnees: { genre: "poussiere", point: [N, W, k], force: I.force || 1 },
            }),
            t(_.nomM + " frappe le sol : un nuage de poussière se soulève."),
            (_.phase = "retour"),
            (_.t = 0),
            (I.pose = _.poseAvant.map((V) => V.slice())),
            I.renforcer(
              x.chaine.map((V) => Be[V]),
              1,
            ));
        }
        _.phase === "retour" && _.t > 0.5 && A(I, _, !0);
        continue;
      }
      if (_.type === "projeter") {
        const x = I.tenu;
        if (!x?.autre && _.P?.etape !== "lancer" && !_.P?.devant) {
          A(I, _, !0, "prise perdue");
          continue;
        }
        if (I.gestes) {
          _.phase === "debut" && ((_.phase = "tirer"), (_.t = 0));
          const T = s(I, _, w);
          T &&
            (I.lacher(),
            t(
              _.nomM +
                (T === "lance"
                  ? (_.P?.devant ? " repousse " : " projette ") + _.nomAdv + (_.P?.devant ? " de toutes ses forces." : ".")
                  : " tire de toutes ses forces, mais " + _.nomAdv + " tient bon."),
            ),
            A(I, _, !0, T === "lance" ? "terminee" : "manquee"));
          continue;
        }
        if ((_.phase === "debut" && (zs(I, [_.point[0], 0, _.point[1]]), (_.phase = "tirer"), (_.t = 0)), _.phase === "tirer" && _.t > 0.18)) {
          const T = x.autre.lire()[0].p,
            O = Math.hypot(_.point[0] - T[0], _.point[1] - T[2]),
            N = Fs([_.point[0] - T[0], 0, _.point[1] - T[2]]),
            q = Math.min(160, 60 + O * 30) * (I.tonus || 1) * (I.force || 1);
          x.autre.desequilibrer(0.8);
          for (const [k, W] of [
            [0, 0.45],
            [Be.torse, 0.4],
            [Be[qt[x.iPartie].nom], 0.15],
          ])
            x.autre.pousser(k, [N[0] * q * W, q * W * 0.45, N[2] * q * W]);
          (t(_.nomM + " projette " + _.nomAdv + " vers le point visé (" + O.toFixed(1).replace(".", ",") + " m)."), (_.phase = "lacher"), (_.t = 0));
        }
        _.phase === "lacher" && _.t > 0.06 && (I.lacher(), A(I, _, !0));
      }
    }
    e.mouvement.restaurer(R);
  });
  const D = new Set(["vol", "frapper", "lancer", "tirer", "lacher", "retour", "relever"]);
  function v(w) {
    w.oublierElan();
    const R = r.get(w);
    R && !(D.has(R.phase) && R.type !== "frapperSol") && A(w, R, !0, "oubliee");
  }
  function L(w) {
    const R = r.get(w);
    R?.type === "mouvement" ? a.auxJambes(R.E) && A(w, R, !0, "remplacee") : R || a.liberer(w);
  }
  return { lancer: u, oublier: v, enCours: (w) => r.get(w), meneur: a, cederJambes: L };
}
var os = (e) => {
    const t = qt[e].label.toLowerCase();
    return (/^(tête|main|cuisse)/.test(t) ? "la " : "le ") + t;
  },
  G0 = 3.6,
  Hl = {
    HanBushi: { force: 7, vitesse: 6, reflexes: 8, dexterite: 8, precision: 8, observation: 6, resistance: 6, mana: 5, endurance: 8, detente: G0 },
    Hatori: { force: 4, vitesse: 7, reflexes: 6, dexterite: 6, precision: 6, observation: 7, resistance: 4, mana: 9, endurance: 5, detente: G0 },
    Mouk: { force: 9, vitesse: 3, reflexes: 4, dexterite: 4, precision: 5, observation: 5, resistance: 9, mana: 6, endurance: 9, detente: G0 },
  },
  ls = {
    tete: { label: "Tête", gravite: 1.6 },
    torse: { label: "Torse", gravite: 0.8 },
    ventre: { label: "Ventre", gravite: 1 },
    bras_g: { label: "Bras gauche", gravite: 0.7 },
    bras_d: { label: "Bras droit", gravite: 0.7 },
    jambe_g: { label: "Jambe gauche", gravite: 0.6 },
    jambe_d: { label: "Jambe droite", gravite: 0.6 },
  };
for (const e of Object.keys(ls))
  ls[e].parties = ml("n16")
    .segmentsDeZone(e)
    .map((t) => ml("n16").idDe(t));
var _s = {
    frappe_main: 3,
    frappe_pied: 5,
    saisie: 3,
    projeter: 8,
    // l'arène fait 60 m : on la traverse en courant et l'on arrive essoufflé, pas évanoui
    marche_par_m: 0.25,
    course_par_m: 0.75,
    sauter: 6,
    saut_par_m: 1.5,
    esquiver: 5,
    se_baisser: 2,
    se_relever: 4,
  },
  q0 = 4,
  jE = 5,
  GE = 0.3;
function qE(e, t, n) {
  const r = e.evenements,
    i = r.lecteur("choc");
  for (const c of t)
    ((c.stats = Hl[c.nom]),
      (c.m.perso = c),
      (c.zones = Object.fromEntries(Object.keys(ls).map((h) => [h, 0]))),
      (c.etourdi = 0),
      (c.souffle = 0),
      (c.ko = 0),
      (c.endurance = 100),
      (c.mana = 100),
      (c.brulure = 0),
      (c.zoneBrulee = "torse"),
      (c.m.vitesse = c.m.vif = 0.7 + c.stats.vitesse * 0.05),
      (c.m.force = c.stats.force / 6),
      (c.m.detente = c.stats.detente ?? 1),
      (c.m.reflexes = 0.26 - 0.012 * c.stats.reflexes),
      (c.dernierePos = null));
  const s = (c) => {
      const h = e.entites.parNumero(c),
        g = h?.entite;
      if (g) {
        if (g.genre === "sol" || g.genre === "mur") return { sol: !0 };
        if (g.genre === "structure") return { sol: !0, structure: g.nom, praticable: !!g.objet?.praticable };
        if (g.genre === "boule") return { objet: !0, nom: "Boule" };
        if (g.genre === "projectile") return { projectile: !0 };
        if (g.genre === "decor") return { objet: !0, nom: (g.objet.label || "objet").replace(/^./, (b) => b.toUpperCase()) };
        if (g.genre === "mannequin") {
          const b = t.find((M) => M.m === g.objet);
          return b && { perso: b, i: h.partie };
        }
      }
    },
    a = (c) => c.perso.m.anatomie.idDe(c.i),
    o = new Map(),
    l = (c, h = 1) => c.toFixed(h).replace(".", ",");
  function u(c, h, g, b, M, y, m, S = null, C = null) {
    const E = c.m.anatomie,
      A = E.zoneDe(h),
      D = ls[A],
      v = c.stats.resistance,
      L = b && !C ? b.stats.force : 5;
    if (C && c.m.energie) {
      const I = c.m.energie.protege(C.energie);
      I > 0 && ((C = { ...C, energie: C.energie - I }), (g *= Math.sqrt(Math.max(0, C.energie / (C.energie + I)))));
    }
    const w = C
      ? C.energie <= q0
        ? 0
        : 14 * D.gravite * Math.log(1 + (C.energie - q0) / 25) * Math.sqrt(Math.sqrt(45 / C.surface)) * Pt(5 / v, 0.7)
      : g <= 2
        ? 0
        : 14 * D.gravite * Math.log(1 + (g - 2) / 6) * Pt(L / 5, 0.5) * Pt(5 / v, 0.7);
    if (w < 1) return;
    ((c.zones[A] = Math.min(100, c.zones[A] + w)), (c.endurance = Math.max(0, c.endurance - w * 0.25)));
    let R = "";
    if (A === "tete") {
      const I = C ? 7 : 4,
        _ = g <= I ? 0 : (2.2 * Math.log(1 + (g - I) / I) * L) / v;
      _ > 5
        ? ((c.ko = Math.max(c.ko, _ * 1.5)), (R = " K.O. pour " + l(c.ko) + " s !"))
        : _ > 0.15 && ((c.etourdi = Math.max(c.etourdi, _)), (R = " Étourdi " + l(_) + " s."));
    }
    if ((A === "ventre" || A === "torse") && g > 5 && m !== "foudre" && m !== "feu") {
      const I = C ? 9 : 5,
        _ = g <= I ? 0 : (2.2 * Math.log(1 + (g - I) / I) * (A === "ventre" ? 1 : 0.6) * L) / v;
      _ > 0.3 && ((c.souffle = Math.max(c.souffle, _)), (R = " Souffle coupé " + l(_) + " s."));
    }
    if (
      ((A.startsWith("bras") || A.startsWith("jambe")) &&
        (c.zones[A] >= 100
          ? (R = " " + D.label + " hors d'usage.")
          : w > 6 && (R = " " + D.label + " affaibli" + (A.startsWith("jambe") ? "e" : "") + ".")),
      m === "feu" && ((c.brulure = Math.max(c.brulure, 2 + g * 0.15)), (c.zoneBrulee = A), (R += " Brûlé " + l(c.brulure) + " s.")),
      m === "foudre")
    ) {
      let I = 0.6 + (g * 0.06 * 5) / v;
      (c.nerfs !== void 0 && ((I *= 1 - 0.8 * c.nerfs), (c.nerfs = Math.min(1, c.nerfs + 0.7))),
        (c.etourdi = Math.max(c.etourdi, I)),
        (R += " Paralysé " + l(I) + " s."));
    }
    return (
      n((M || "Choc") + " → " + D.label.toLowerCase() + " de " + c.nom + " (" + l(w, 0) + " dégâts)." + R),
      r.publier("blessure", {
        source: b ? { genre: "perso", nom: b.nom, label: M || "Choc" } : { genre: "autre", label: M || "Choc" },
        cible: { genre: "perso", nom: c.nom, partie: h, nomPartie: E.idDe(h), os: E.idDe(h), zone: A },
        cause: S,
        donnees: {
          degats: w,
          impulsion: g,
          point: [...y],
          element: m || null,
          effet: R.trim(),
          zone: c.zones[A],
          endurance: c.endurance,
          etourdi: c.etourdi,
          souffle: c.souffle,
          ko: c.ko,
          brulure: c.brulure,
        },
      })
    );
  }
  (r.abonner("locomotion.debut", (c) => {
    if (c.donnees.genre === "releve" && c.donnees.essai === 1) {
      const h = t.find((g) => g.m.nom === c.source.perso);
      h && (h.endurance = Math.max(0, h.endurance - _s.se_relever));
    }
  }),
    e.avant.push((c) => {
      for (const h of i.lire()) {
        if (!r.prendre(h, "blessures")) continue;
        const g = h.donnees,
          b = Math.hypot(...g.v1),
          M = Math.hypot(...g.v2),
          [y, m] = b >= M ? [g.u1, g.u2] : [g.u2, g.u1],
          S = s(y),
          C = s(m);
        if (S?.projectile || C?.projectile) {
          r.noter(h, "blessures", "projectile : traité par les pouvoirs");
          continue;
        }
        if (S?.perso && C?.sol) {
          // une marche, un tablier de pont, une pierre plate : c'est du sol, le pied qui s'y pose ne se blesse pas
          if ((!C.structure && S.perso.m.guide) || ((!C.structure || C.praticable) && (S.perso.m.guide || S.perso.m.foulee?.etat) && /^(pied|tibia)/.test(a(S)))) {
            r.noter(h, "blessures", "appui voulu");
            continue;
          }
          const v = S.perso.m.debout && /^(pied|tibia)/.test(a(S));
          if (g.vitesse < (v ? 6.5 * Math.sqrt(S.perso.m.detente) : 3.2)) {
            r.noter(h, "blessures", "chute trop lente");
            continue;
          }
          const L = y + "-sol";
          if (o.has(L) && g.t - o.get(L) < 0.5) {
            r.noter(h, "blessures", "même chute, déjà comptée");
            continue;
          }
          o.set(L, g.t);
          const w = u(
            S.perso,
            S.i,
            (g.vitesse - 2.5) * 3,
            null,
            C.structure ? "Choc contre un obstacle (" + C.structure + ")" : "Chute",
            g.point,
            void 0,
            h.id,
          );
          r.noter(h, "blessures", w ? "blessure " + w.id : "sans dégâts");
          continue;
        }
        if (!C?.perso || (!S?.perso && !S?.objet)) {
          r.noter(h, "blessures", "sans victime");
          continue;
        }
        if (g.masses ? g.energie < q0 : g.impulsion < 2.5) {
          r.noter(h, "blessures", "trop faible");
          continue;
        }
        const E = y + "-" + m;
        if (o.has(E) && g.t - o.get(E) < 0.3) {
          r.noter(h, "blessures", "même coup, déjà compté");
          continue;
        }
        o.set(E, g.t);
        const kG = S.perso?.m.guide ? cvPartDuCoup(S.perso.m.guide, S.perso.m.os[S.i].nom, C.perso.nom, C.perso.m.os[C.i].nom) : 1;
        kG < 1 && ((g.impulsion *= kG), g.energie !== undefined && (g.energie *= kG));
        const A = S.perso ? S.perso.m.anatomie.segment(S.i).label + " de " + S.perso.nom : S.nom,
          D = u(C.perso, C.i, g.impulsion, S.perso, A, g.point, void 0, h.id, g.masses ? g : null);
        r.noter(h, "blessures", D ? "blessure " + D.id : "sans dégâts");
      }
      for (const h of t) {
        const g = h.incapable;
        (h.endurance <= 0 && (h.epuise = !0),
          h.nerfs && (h.nerfs = Math.max(0, h.nerfs - c / 7)),
          (h.etourdi = Math.max(0, h.etourdi - c)),
          (h.souffle = Math.max(0, h.souffle - c)),
          (h.ko = Math.max(0, h.ko - c)),
          h.brulure > 0 &&
            ((h.brulure = Math.max(0, h.brulure - c)),
            (h.zones[h.zoneBrulee] = Math.min(100, h.zones[h.zoneBrulee] + 2.5 * c)),
            (h.endurance = Math.max(0, h.endurance - 1.5 * c))),
          h.m.energie?.actifs.length || (h.mana = Math.min(100, h.mana + (c * 1.2 * h.stats.mana) / 6)));
        const b = h.m.lire()[0].p;
        (h.dernierePos && h.m.marche
          ? (h.endurance = Math.max(
              // courir seul essouffle et ralentit, sans jamais faire tomber
              Math.min(h.endurance, 8),
              h.endurance - Math.hypot(b[0] - h.dernierePos[0], b[2] - h.dernierePos[2]) * (h.m.marche.course ? _s.course_par_m : _s.marche_par_m),
            ))
          : !h.m.marche && !h.incapable && (h.endurance = Math.min(100, h.endurance + (c * 0.6 * h.stats.endurance) / 6)),
          (h.dernierePos = b),
          (h.incapable = h.ko > 0 || h.etourdi > 0 || h.souffle > 0),
          (h.m.incapable = h.incapable),
          h.incapable &&
            !g &&
            (h.m.arreter(),
            h.m.lacher(),
            r.publier("etat.incapable", { cible: { genre: "perso", nom: h.nom }, donnees: { ko: h.ko, etourdi: h.etourdi, souffle: h.souffle } })),
          !h.incapable && g && (n(h.nom + " peut agir de nouveau."), r.publier("etat.retabli", { cible: { genre: "perso", nom: h.nom } })),
          f(h));
      }
    }));
  function f(c) {
    const h = c.endurance;
    h >= jE && (c.epuise = !1);
    let g = c.epuise ? 0.02 : c.m.prises ? 1 - GE * (1 - h / 100) : 0.25 + (0.75 * h) / 100;
    (c.ko > 0 ? (g = 0.03) : c.etourdi > 0 && (g *= 0.55), c.mana < 1 && (g *= 0.8));
    const b = 1 - (c.zones.jambe_g + c.zones.jambe_d) / 250;
    for (const m of ["g", "d"]) c.m.jambes[m] = Math.max(0.12, 1 - c.zones["jambe_" + m] / 115);
    c.m.haleine = Math.max(0.4, Math.min(1, 0.32 + h / 44));
    (c.m.regler({ tonus: g, equilibre: !c.epuise && c.ko <= 0 && b > 0.25 }),
      (c.m.vitesse = (0.7 + c.stats.vitesse * 0.05) * (c.etourdi > 0 ? 0.5 : c.souffle > 0 ? 0.6 : 1) * (c.mana < 1 ? 0.7 : 1)));
    for (const m of ["bras_g", "bras_d", "jambe_g", "jambe_d", "tete", "ventre", "torse"]) {
      const S = Math.max(0.12, 1 - c.zones[m] / 115);
      Math.abs((c.forceZone?.[m] ?? 1) - S) > 0.02 &&
        ((c.forceZone = c.forceZone || {}), (c.forceZone[m] = S), c.m.affaiblir(c.m.anatomie.segmentsDeZone(m), S));
    }
    const M = e.mouvement.contexte("reflexe"),
      y = c.m.anatomie.indice("ventre");
    (c.souffle > 0 && !c.pliePourSouffle && ((c.pliePourSouffle = c.m.pose[y].slice()), (c.m.pose[y] = [Math.sin(0.25), 0, 0, Math.cos(0.25)])),
      c.souffle <= 0 && c.pliePourSouffle && ((c.m.pose[y] = c.pliePourSouffle), (c.pliePourSouffle = null)),
      e.mouvement.restaurer(M));
  }
  function p(c) {
    for (const h in c.zones) c.zones[h] = 0;
    (c.nerfs !== void 0 && (c.nerfs = 0),
      (c.etourdi = c.souffle = c.ko = 0),
      (c.endurance = 100),
      (c.mana = 100),
      (c.brulure = 0),
      (c.epuise = !1),
      (c.incapable = !1),
      c.m.energie?.arreter(),
      (c.m.incapable = !1));
  }
  return {
    soigner: p,
    depenser: (c, h) => {
      c.endurance = Math.max(0, c.endurance - h);
    },
    blesser: u,
  };
}
var Vb = {
  brique: { label: "brique", couleur: "#b9ad97", masse: 12 },
  caisse: { label: "caisse", couleur: "#b5793f", masse: 9 },
  coffre: { label: "coffre", couleur: "#7d5a3c", masse: 20, friction: 0.15 },
  tonneau: { label: "tonneau", couleur: "#8b5a35", masse: 16 },
  rocher: { label: "rocher", couleur: "#8d9096", masse: 7 },
  baton: { label: "bâton", couleur: "#6f4a2b", masse: 2 },
};
function Hb(e, t, n, r, i) {
  const s = Vb[t],
    a = e.creerObjet({ nom: t, forme: n, pos: r, rot: i, masse: s.masse, ...(s.friction ? { friction: s.friction } : {}) });
  return ((a.type = t), (a.label = s.label), a);
}
function VE(e) {
  const t = [],
    n = (o, l, u, f) => {
      const p = Hb(e, o, l, u, f);
      return (t.push(p), p);
    };
  for (let o = 0; o < 4; o++) {
    const l = o % 2 ? 0.3 : 0,
      u = o % 2 ? 4 : 5;
    for (let f = 0; f < u; f++)
      n("brique", { type: "boite", t: [0.25 / 2, 0.4 / 2 - 0.002, 0.6 / 2 - 0.004] }, [-3, 0.4 / 2 + o * 0.4, -1.5 + l + 0.6 / 2 + f * 0.6]);
  }
  return (
    n("caisse", { type: "boite", t: [0.22, 0.22, 0.22] }, [2, 0.22, -2.6]),
    n("caisse", { type: "boite", t: [0.22, 0.22, 0.22] }, [2.55, 0.22, -2.05]),
    n("caisse", { type: "boite", t: [0.18, 0.18, 0.18] }, [2.25, 0.62, -2.3]),
    n("tonneau", { type: "cylindre", h: 0.32, r: 0.24 }, [2.1, 0.32, 2.5]),
    n("rocher", { type: "sphere", r: 0.15 }, [1.1, 0.15, -2.3]),
    n("rocher", { type: "sphere", r: 0.13 }, [-1.3, 0.13, 2.5]),
    n("baton", { type: "capsule", h: 0.55, r: 0.03 }, [1.2, 0.03, 0.6], U.axeAngle([1, 0, 0], Math.PI / 2)),
    t
  );
}
var kf = 0.3,
  jf = 0.25,
  Xb = 0.36,
  V0 = 0.24,
  HE = [0.3, 0.7, 1.1, 1.6];
function XE(e, t, n) {
  const r = e.forme;
  if (r.type === "coque")
    return Math.hypot(t[0] - e.pos[0], t[2] - e.pos[2]) < e.rayonSol + n && t[1] < e.pos[1] + e.hautSol && t[1] > e.pos[1] + e.basSol - 0.1;
  const i = U.tourner(U.inv(e.rot || [0, 0, 0, 1]), [t[0] - e.pos[0], t[1] - e.pos[1], t[2] - e.pos[2]]);
  if (r.type === "boite") {
    const o = i.map((l, u) => Math.max(0, Math.abs(l) - r.t[u]));
    return o[0] * o[0] + o[1] * o[1] + o[2] * o[2] < n * n;
  }
  const s = Math.max(0, Math.hypot(i[0], i[2]) - r.r),
    a = Math.max(0, Math.abs(i[1]) - r.h);
  return s * s + a * a < n * n;
}
function WE(e, t) {
  const n = [],
    r = new Set(e.mannequins.map((s) => s.tenu?.objet).filter(Boolean)),
    i = (s, a, o, l) => {
      const u = Math.max(1, Math.ceil(o / 0.2));
      for (let f = -u; f <= u; f++) n.push({ x: s[0] + (a[0] * o * f) / u, z: s[2] + (a[2] * o * f) / u, r: l });
    };
  for (const s of e.entites.lister("decor")) {
    const a = s.objet,
      o = a?.forme;
    if (!o || r.has(a)) continue;
    const { p: l, r: u } = e.lireObjet(a);
    if (!(l[1] - e.hauteurSol(l[0], l[2]) > 2))
      if (o.type === "boite")
        n.push({
          x: l[0],
          z: l[2],
          r:
            0.85 *
            Math.hypot(
              ...o.t
                .slice()
                .sort((f, p) => p - f)
                .slice(0, 2),
            ),
        });
      else if (o.type === "sphere") n.push({ x: l[0], z: l[2], r: o.r });
      else {
        const f = U.tourner(u, [0, 1, 0]);
        Math.abs(f[1]) > 0.8 ? n.push({ x: l[0], z: l[2], r: o.r }) : i(l, f, o.h, o.r);
      }
  }
  for (const s of e.murs) i(s.centre, U.tourner(s.rot, [1, 0, 0]), s.demi[0], s.demi[2]);
  for (const s of e.mannequins)
    if (s !== t) {
      const a = s.lire()[0].p;
      n.push({ x: a[0], z: a[2], r: 0.3 });
    }
  return n;
}
function $E(e) {
  const t = Math.round((e.demi * 2) / jf),
    n = new Float32Array(t * t),
    r = new Uint8Array(t * t),
    i = (p) => -e.demi + (p + 0.5) * jf,
    s = e.solides.filter((p) => !p.praticable);
  for (const p of s)
    p.forme.type === "coque" &&
      ((p.rayonSol = Math.max(...p.forme.points.map((d) => Math.hypot(d[0], d[2])))),
      (p.hautSol = Math.max(...p.forme.points.map((d) => d[1]))),
      (p.basSol = Math.min(...p.forme.points.map((d) => d[1]))));
  for (let p = 0; p < t; p++)
    for (let d = 0; d < t; d++) {
      const c = i(d),
        h = i(p),
        g = e.hauteurSol(c, h),
        b = p * t + d;
      if (((n[b] = g), Math.max(Math.abs(c), Math.abs(h)) > e.demi - 0.6)) {
        r[b] = 1;
        continue;
      }
    }
  for (const M of s) {
    const y = M.forme,
      m = Xb + 0.05 + (y.t ? Math.hypot(...y.t) : y.points ? Math.max(...y.points.map((d) => Math.hypot(...d))) : Math.hypot(y.r, y.h ?? 0)),
      S = (d) => Math.max(0, Math.min(t - 1, Math.floor((d + e.demi) / jf)));
    for (let p = S(M.pos[2] - m); p <= S(M.pos[2] + m); p++)
      for (let d = S(M.pos[0] - m); d <= S(M.pos[0] + m); d++) {
        const c = p * t + d;
        r[c] || (HE.some((g) => XE(M, [i(d), n[c] + g, i(p)], Xb)) && (r[c] = 1));
      }
  }
  for (let p = 1; p < t - 1; p++)
    for (let d = 1; d < t - 1; d++) {
      const c = p * t + d;
      [1, -1, t, -t].some((h) => Math.abs(n[c + h] - n[c]) > V0) && (r[c] = 1);
    }
  const a = [];
  for (let p = 1; p < t - 1; p++)
    for (let d = 1; d < t - 1; d++) {
      const c = p * t + d,
        h = (b) => Math.abs(n[c + b] - n[c]),
        g = (b) => {
          const M = h(b),
            y = h(-b);
          return M > 0.02 && M < 0.08 && y > 0.02 && y < 0.08;
        };
      ((g(1) && Math.max(h(t), h(-t)) > 0.08) || (g(t) && Math.max(h(1), h(-1)) > 0.08)) && a.push(c);
    }
  for (const p of a) r[p] = 1;
  const o = new Uint8Array(r);
  for (let p = 1; p < t - 1; p++)
    for (let d = 1; d < t - 1; d++) {
      const c = p * t + d;
      [1, -1, t, -t].some((h) => r[c + h]) && (o[c] = 1);
    }
  const l = new Float32Array(t * t),
    u = new Float32Array(t * t),
    f = (p, d) => n[d * t + p];
  for (let p = 1; p < t - 1; p++)
    for (let d = 1; d < t - 1; d++) {
      let c = 0,
        h = 0;
      for (const [b, M] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        for (let y = 1; y <= 2; y++) {
          const m = [d + b * y, p + M * y],
            S = [d + b * (y - 1), p + M * (y - 1)];
          if (m[0] < 0 || m[1] < 0 || m[0] >= t || m[1] >= t) break;
          const C = f(...m) - f(...S);
          Math.abs(C) > 0.075 && ((c += b * C), (h += M * C));
        }
      const g = Math.hypot(c, h);
      g > 0.01 && ((l[p * t + d] = c / g), (u[p * t + d] = h / g));
    }
  // là où l'on aurait de l'eau jusqu'aux cuisses : on passe à gué s'il le faut, mais un pont proche vaut mieux
  let gue = null;
  if (e.eau) {
    gue = new Uint8Array(t * t);
    for (let p = 0; p < t; p++)
      for (let d = 0; d < t; d++) {
        const s = e.eau(i(d), i(p));
        s !== null && s - n[p * t + d] > 0.35 && (gue[p * t + d] = 1);
      }
  }
  return { n: t, haut: n, plein: r, large: o, gue, bx: l, bz: u, pos: i, indice: (p) => Math.max(0, Math.min(t - 1, Math.floor((p + e.demi) / jf))) };
}
function Wb(e, t, n, r = [], i = 0, s = !1, gue = null) {
  const { n: a, haut: o, plein: l, large: u, bx: f, bz: p, pos: d, indice: c } = e,
    h = (N, q, k) => (s || i >= kf) && (f[N] || p[N]) && Math.abs(f[N] * q + p[N] * k) < 0.6,
    g = new Uint8Array(i >= kf ? u : l);
  if (i >= kf)
    for (const N of [t, n]) {
      const q = c(N[0] - 0.9),
        k = c(N[0] + 0.9),
        W = c(N[1] - 0.9),
        V = c(N[1] + 0.9);
      for (let oe = W; oe <= V; oe++) for (let j = q; j <= k; j++) g[oe * a + j] = l[oe * a + j];
    }
  for (const N of r) {
    const q = N.r + Xb - 0.04 + i,
      k = Math.hypot(t[0] - N.x, t[1] - N.z),
      W = Math.hypot(n[0] - N.x, n[1] - N.z),
      V = Math.min(q, k - 0.2, W < 0.3 ? q : W - 0.2);
    if (V <= 0) continue;
    const oe = c(N.x - V),
      j = c(N.x + V),
      te = c(N.z - V),
      Z = c(N.z + V);
    for (let me = te; me <= Z; me++) for (let B = oe; B <= j; B++) Math.hypot(d(B) - N.x, d(me) - N.z) < V && (g[me * a + B] = 1);
  }
  const b = (N) => c(N[1]) * a + c(N[0]),
    M = (N) => !g[b(N)],
    // la ligne droite est-elle libre, sans plus d'eau que permis ?
    y = (N, q, eau = 0) => {
      const k = Math.hypot(q[0] - N[0], q[1] - N[1]),
        W = Math.max(1, Math.ceil(k / 0.08));
      let V = o[b(N)],
        oe = 0;
      const j = (q[0] - N[0]) / (k || 1),
        te = (q[1] - N[1]) / (k || 1);
      for (let Z = 0; Z <= W; Z++) {
        const me = b([N[0] + ((q[0] - N[0]) * Z) / W, N[1] + ((q[1] - N[1]) * Z) / W]);
        if (g[me] || Math.abs(o[me] - V) > V0 || (h(me, j, te) && ++oe > 5)) return !1;
        if (gue?.[me] && (eau -= k / W) < 0) return !1;
        V = o[me];
      }
      return !0;
    };
  if (y(t, n)) return [n.slice()];
  const m = (N) => {
      const q = c(N[0]),
        k = c(N[1]);
      let W = -1,
        V = 1 / 0;
      for (let oe = 0; oe < a; oe++) {
        for (let j = Math.max(0, k - oe); j <= Math.min(a - 1, k + oe); j++)
          for (let te = Math.max(0, q - oe); te <= Math.min(a - 1, q + oe); te++) {
            if (Math.max(Math.abs(te - q), Math.abs(j - k)) !== oe || g[j * a + te]) continue;
            const Z = Math.hypot(d(te) - N[0], d(j) - N[1]);
            Z < V && ((V = Z), (W = j * a + te));
          }
        if (W >= 0 && oe * jf > V) break;
      }
      return W;
    },
    S = m(t),
    C = m(n);
  if (S < 0 || C < 0) return [n.slice()];
  const E = new Float64Array(a * a).fill(1 / 0),
    A = new Int32Array(a * a).fill(-1),
    D = new Uint8Array(a * a),
    v = [],
    L = (N) => {
      const q = Math.abs((N % a) - (C % a)),
        k = Math.abs(((N / a) | 0) - ((C / a) | 0));
      return Math.max(q, k) + 0.41421356 * Math.min(q, k);
    },
    w = (N, q) => N[0] < q[0] || (N[0] === q[0] && N[1] < q[1]),
    R = (N) => {
      let q = v.push(N) - 1;
      for (; q;) {
        const k = (q - 1) >> 1;
        if (!w(v[q], v[k])) break;
        (([v[q], v[k]] = [v[k], v[q]]), (q = k));
      }
    },
    I = () => {
      const N = v[0],
        q = v.pop();
      if (v.length) {
        v[0] = q;
        let k = 0;
        for (;;) {
          let W = k;
          for (const V of [2 * k + 1, 2 * k + 2]) V < v.length && w(v[V], v[W]) && (W = V);
          if (W === k) break;
          (([v[k], v[W]] = [v[W], v[k]]), (k = W));
        }
      }
      return N;
    };
  ((E[S] = 0), R([L(S), S]));
  let _ = S,
    P = L(S);
  for (; v.length;) {
    const [, N] = I();
    if (D[N]) continue;
    D[N] = 1;
    const q = L(N);
    if ((q < P && ((P = q), (_ = N)), N === C)) break;
    const k = N % a,
      W = (N / a) | 0;
    for (const [V, oe] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      const j = k + V,
        te = W + oe;
      if (j < 0 || te < 0 || j >= a || te >= a) continue;
      const Z = te * a + j;
      if (g[Z] || D[Z] || Math.abs(o[Z] - o[N]) > V0 || (V && oe && (g[W * a + j] || g[te * a + k]))) continue;
      const me = V && oe ? 1.41421356 : 1,
        B = E[N] + me * (h(Z, V / me, oe / me) ? 5 : gue?.[Z] ? 3 : 1);
      B < E[Z] - 1e-9 && ((E[Z] = B), (A[Z] = N), R([B + L(Z), Z]));
    }
  }
  if (_ !== C && i >= kf) return Wb(e, t, n, r, 0.15, s, gue);
  const z = [];
  for (let N = _; N >= 0; N = A[N]) z.push([d(N % a), d((N / a) | 0)]);
  (z.reverse(), _ === C && M(n) && y(z.at(-1), n, 1) && z.push(n.slice()));
  // l'eau traversée depuis le départ, pour ne couper au plus court que là où l'on est déjà mouillé
  const nage = [0];
  for (let N = 1; N < z.length; N++) nage.push(nage[N - 1] + (gue?.[b(z[N])] ? Math.hypot(z[N][0] - z[N - 1][0], z[N][1] - z[N - 1][1]) : 0));
  const x = [];
  let T = M(t) ? t : z[0],
    O = 0;
  for (T !== t && x.push(T); O < z.length - 1;) {
    let N = z.length - 1;
    for (; N > O + 1 && !y(T, z[N], nage[N] - nage[O] + (nage[N] > nage[O] ? 0.6 : 0));) N--;
    (x.push(z[N]), (T = z[N]), (O = N));
  }
  return x.length ? x : [z.at(-1)];
}
var YE = {
    pierre: { label: "pierre", densite: 2400, friction: 0.8, rupture: 9e3 },
    bois: { label: "bois", densite: 650, friction: 0.7, rupture: 2500 },
    tuile: { label: "tuile", densite: 1900, friction: 0.7, rupture: 1500 },
    platre: { label: "plâtre", densite: 1200, friction: 0.7, rupture: 1200 },
    terre: { label: "terre", densite: 1600, friction: 0.95, rupture: 4e3 },
  },
  Gr = (e, t, n) => ({ type: "boite", t: [e / 2, t / 2, n / 2] }),
  zo = (e, t) => ({ type: "cylindre", r: e, h: t / 2 });
function ZE(e, t, n = 0.72) {
  const r = [],
    s = Math.PI * (3 - Math.sqrt(5));
  for (let a = 0; a < 22; a++) {
    const o = 1 - (2 * (a + 0.5)) / 22,
      l = Math.sqrt(1 - o * o),
      u = a * s,
      f = t * (0.78 + 0.34 * e());
    r.push([Math.cos(u) * l * f * 1.12, o * f * n, Math.sin(u) * l * f]);
  }
  return r;
}
function JE() {
  const e = Si(20261223),
    t = [],
    n = [],
    r = (c, h, g, b, M, y = {}) => {
      const m = { nom: c, piece: h, forme: g, pos: b, rot: [0, 0, 0, 1], materiau: M, ...y };
      return (t.push(m), m);
    },
    i = 20,
    s = -12.6,
    a = 13;
  for (let c = 0; c < 3; c++) {
    const h = s - c * 0.45,
      g = -19.6;
    r("marche", "marche", Gr(c < 2 ? 8.4 : a, 0.2, h - g), [0, 0.1 + c * 0.2, (h + g) / 2], "pierre", { praticable: !0, niveau: c });
  }
  for (const c of [-1, 1])
    r("muret", "marche", Gr((a - 8.4) / 2, 0.4, 6.1), [c * (8.4 / 2 + (a - 8.4) / 4), 0.2, -16.55], "pierre", { praticable: !0, niveau: 1 });
  r(
    "pente",
    "pente",
    {
      type: "coque",
      points: [
        [0, 0, -2],
        [0, 0, 2],
        [3.4, 0, -2],
        [3.4, 0, 2],
        [0, 0.6, -2],
        [0, 0.6, 2],
      ],
    },
    [a / 2, 0, -16.4],
    "pierre",
    { praticable: !0, pente: { x0: a / 2, x1: a / 2 + 3.4, z0: -18.4, z1: -14.4, h: 0.6 } },
  );
  for (const c of [-14.3, -17.9])
    for (const h of [-5.2, -2.4, 2.4, 5.2])
      (r("socle de colonne", "socleColonne", zo(0.6, 0.25), [h, 0.725, c], "pierre"), r("colonne", "colonne", zo(0.42, 5.6), [h, 3.65, c], "bois"));
  const o = (c, h, g) => r("porte", "porte", Gr(2, 4.5, 0.18), [c, 2.87, -16.1], "bois", { rot: U.axeAngle([0, 1, 0], h), cote: g });
  (o(-1.05, 0, -1), o(1.45, -0.62, 1));
  for (const c of [-1, 1]) r("panneau", "panneau", Gr(1.96, 4.5, 0.2), [c * 3.8, 2.87, -16.1], "bois");
  (r("linteau", "linteau", Gr(12.8, 0.5, 0.5), [0, 5.55, -14.3], "bois"),
    r("linteau", "linteau", Gr(12.8, 0.5, 0.5), [0, 5.55, -17.9], "bois"),
    r("linteau", "linteauBas", Gr(12.2, 0.32, 0.36), [0, 4.75, -14.3], "bois"),
    r("plafond", "plafond", Gr(13.4, 0.35, 5.4), [0, 6.55, -16.1], "bois"),
    r("toit", "toitBas", { type: "coque", points: $b(8.6, 5, 4.6, 1.6, 1.5) }, [0, 6.7, -16.1], "tuile", {
      toit: { a: 8.6, b: 5, a2: 4.6, b2: 1.6, h: 1.5 },
    }),
    r("étage", "etage", Gr(8.6, 1.7, 2.7), [0, 8.95, -16.1], "platre"),
    r("toit", "toitHaut", { type: "coque", points: $b(6.9, 4.1, 4.4, 0.12, 2.3) }, [0, 9.8, -16.1], "tuile", {
      toit: { a: 6.9, b: 4.1, a2: 4.4, b2: 0.12, h: 2.3 },
    }));
  const l = (c, h, g, b, M = {}) => {
    (r("socle", "soclePilier", Gr(g * 2.9, 0.34, g * 2.9), [c, 0.17, h], "pierre", { rot: U.axeAngle([0, 1, 0], M.cap || 0) }),
      r("base", "basePilier", zo(g * 1.2, 0.36), [c, 0.52, h], "pierre"),
      r("pilier", "pilier", zo(g, b), [c, 0.7 + b / 2, h], "pierre", { graine: Math.floor(e() * 1e6), ...M }));
  };
  (l(-2.5, -3.4, 0.74, 5, { cap: 0.08 }),
    l(3.5, -6, 0.7, 4.7, { cap: -0.1, anneau: !0 }),
    l(8.4, -2.4, 0.72, 1.7, { cap: 0.2, anneau: !0 }),
    l(-9.2, 0.2, 0.74, 1.3, { cap: 0.35 }),
    l(-8.8, -8.6, 0.7, 4.2, { cap: 0 }),
    l(10.2, 6.6, 0.7, 3.4, { cap: 0.5 }),
    l(-7.6, 9.4, 0.72, 2.2, { cap: -0.3 }));
  for (const [c, h, g] of [
    [0.15, -5.6, 1.42],
    [1.52, -5.35, 1.36],
  ])
    r("tambour", "tambour", zo(0.68, 1.28), [c, 0.68, h], "pierre", {
      rot: U.mul(U.axeAngle([0, 1, 0], g), U.axeAngle([1, 0, 0], Math.PI / 2)),
      graine: Math.floor(e() * 1e6),
    });
  for (const c of [-1, 1])
    [
      [8.4, 3.1],
      [10.3, 2.3],
      [12.1, 1.5],
      [13.7, 0.8],
    ].forEach(([h, g], b) => r("mur en ruine", "ruine", Gr([2.2, 1.9, 1.8, 1.5][b], g, 1.1), [c * (h + (c > 0 ? 2.4 : 0)), g / 2, -18.6], "pierre"));
  const u = (c, h, g, b = 1) => {
    const M = 3 * b,
      y = 0.27 * b;
    (r("tronc", "tronc", zo(y, M), [c, M / 2, h], "bois", { arbre: n.length }),
      n.push({ x: c, z: h, essence: g, taille: b, hauteur: M, rayon: y, graine: Math.floor(e() * 1e6) }));
  };
  (u(-6.6, -5.4, "vert", 1.05),
    u(-13, -9.5, "orange", 1.15),
    u(-14.5, 3.5, "jaune", 1.1),
    u(9.6, -9.4, "jaune", 1.25),
    u(13.6, -6.2, "vert", 1.2),
    u(14.6, -12.6, "jaune", 1.1),
    u(15.2, 2.6, "orange", 1.05),
    u(-12.8, 13.2, "vert", 1.15),
    u(5.5, 15.2, "jaune", 1.1),
    u(-3.5, 17, "orange", 1));
  for (const [c, h, g] of [
    [-4.9, -1.5, 0.42],
    [2.3, -4.3, 0.36],
    [6.2, -7.6, 0.5],
    [6.9, 2.9, 0.45],
    [-6.2, 4.6, 0.55],
    [1.4, 8.3, 0.5],
    [11.4, -4.6, 0.6],
    [-11, -4.5, 0.7],
    [16.5, 8.5, 0.9],
    [-16.8, -1.8, 0.8],
    [-1.2, 12.6, 0.42],
    [12, 12.8, 0.6],
  ])
    r("rocher", "rocher", { type: "coque", points: ZE(e, g) }, [c, g * 0.28, h], "pierre", { rot: U.axeAngle([0, 1, 0], e() * 6.28), rayon: g });
  const f = { x: 13.4, z: 14, bas: 4.6, haut: 1.8, h: 0.75 },
    p = [];
  for (let c = 0; c < 24; c++) {
    const h = (c / 24) * Math.PI * 2;
    p.push([Math.cos(h) * f.bas, 0, Math.sin(h) * f.bas], [Math.cos(h) * f.haut, f.h, Math.sin(h) * f.haut]);
  }
  r("butte", "butte", { type: "coque", points: p }, [f.x, 0, f.z], "terre", { praticable: !0, butte: f });
  for (const [c, h, g, b] of [
    [0, i, 40.6, 0.6],
    [0, -i, 40.6, 0.6],
    [i, 0, 0.6, 40.6],
    [-i, 0, 0.6, 40.6],
  ])
    (r("bordure", "bordure", Gr(g, 0.45, b), [c * 1.015, 0.225, h * 1.015], "pierre"),
      r("limite", null, Gr(g + 1, 12, b), [c * 1.03, 6, h * 1.03], "pierre", { invisible: !0 }));
  const d = [
    ["caisse", { type: "boite", t: [0.22, 0.22, 0.22] }, [-5.6, 0.22, 1.6]],
    ["caisse", { type: "boite", t: [0.22, 0.22, 0.22] }, [-5.05, 0.22, 1.9]],
    ["caisse", { type: "boite", t: [0.18, 0.18, 0.18] }, [-5.35, 0.62, 1.75]],
    ["tonneau", { type: "cylindre", h: 0.32, r: 0.24 }, [5.9, 0.32, -1.2]],
    ["tonneau", { type: "cylindre", h: 0.32, r: 0.24 }, [6.5, 0.32, -1.5]],
    ["rocher", { type: "sphere", r: 0.15 }, [-1, 0.15, 0.6]],
    ["rocher", { type: "sphere", r: 0.13 }, [2, 0.13, 2.8]],
    ["rocher", { type: "sphere", r: 0.14 }, [4.6, 0.14, 1.9]],
    ["baton", { type: "capsule", h: 0.55, r: 0.03 }, [-1.7, 0.03, 4.4], U.axeAngle([1, 0, 0], Math.PI / 2)],
  ];
  for (let c = 0; c < 3; c++)
    for (let h = 0; h < 4 - (c % 2); h++)
      d.push(["brique", { type: "boite", t: [0.125, 0.198, 0.296] }, [7.6, 0.2 + c * 0.4, 4.2 + (c % 2) * 0.3 + h * 0.6]]);
  return {
    nom: "ginkgos",
    titre: "Porte des Ginkgos",
    demi: i,
    solides: t,
    arbres: n,
    objets: d,
    butte: f,
    departs: [
      { x: -3, z: 3.4, posture: !0 },
      { x: 3.4, z: 0.4, posture: !0 },
    ],
  };
}
function $b(e, t, n, r, i) {
  const s = [];
  for (const a of [-1, 1]) for (const o of [-1, 1]) s.push([a * e, 0, o * t], [a * e, 0.12, o * t], [a * n, i, o * r]);
  return s;
}
var QE = [
  ["tabouret", 0.36, 0.2, 0.2, -2.6, -2.4],
  ["banc", 0.45, 0.8, 0.2, -4.4, -2.4],
  ["bloc", 0.6, 0.35, 0.35, -6.4, -2.4],
  ["table", 0.9, 0.6, 0.35, -8.4, -2.4],
];
function KE() {
  const e = [],
    n = (i, s, a, o, l, u = {}) => {
      const f = { nom: i, piece: s, forme: a, pos: o, rot: [0, 0, 0, 1], materiau: l, ...u };
      return (e.push(f), f);
    };
  for (const [i, s, a, o, l, u] of QE) n(i, "gabarit", Gr(a * 2, s, o * 2), [l, s / 2, u], "bois", { support: s, teinte: "siege" });
  (n("mur", "gabarit", Gr(5, 2.6, 0.3), [0, 1.3, -8.5], "pierre", { teinte: "mur" }),
    n("pilier", "poteau", zo(0.2, 2.6), [4.2, 1.3, -2.6], "bois", { teinte: "mur" }));
  for (let i = 0; i < 3; i++) {
    const s = -5.2 - i * 0.45,
      a = -8.4;
    n("marche", "gabarit", Gr(2.4, 0.2, s - a), [7.4, 0.1 + i * 0.2, (s + a) / 2], "pierre", { praticable: !0, niveau: i, teinte: "marche" });
  }
  (n(
    "pente",
    "pente",
    {
      type: "coque",
      points: [
        [0, 0, -1],
        [0, 0, 1],
        [3.4, 0, -1],
        [3.4, 0, 1],
        [0, 0.6, -1],
        [0, 0.6, 1],
      ],
    },
    [8.6, 0, -7.4],
    "pierre",
    { praticable: !0, pente: { x0: 8.6, x1: 12, z0: -8.4, z1: -6.4, h: 0.6 } },
  ),
    n("haie", "gabarit", Gr(1.6, 0.3, 0.12), [4.6, 0.15, 2.2], "bois", { teinte: "marche" }));
  for (const [i, s, a, o] of [
    [0, 14, 28.6, 0.4],
    [0, -14, 28.6, 0.4],
    [14, 0, 0.4, 28.6],
    [-14, 0, 0.4, 28.6],
  ])
    (n("bordure", "gabarit", Gr(a, 0.3, o), [i * 1.015, 0.15, s * 1.015], "pierre", { teinte: "marche" }),
      n("limite", null, Gr(a + 1, 12, o), [i * 1.03, 6, s * 1.03], "pierre", { invisible: !0 }));
  const r = [
    ["coffre", { type: "boite", t: [0.32, 0.45, 0.32] }, [3.2, 0.45, 5.4]],
    ["caisse", { type: "boite", t: [0.2, 0.2, 0.2] }, [-2.2, 0.2, 3.2]],
    ["caisse", { type: "boite", t: [0.2, 0.2, 0.2] }, [-3.6, 0.2, 3.6]],
    ["tonneau", { type: "cylindre", h: 0.32, r: 0.24 }, [-5.2, 0.32, 3.2]],
    ["rocher", { type: "sphere", r: 0.13 }, [-1.6, 0.13, 4.8]],
    ["rocher", { type: "sphere", r: 0.14 }, [-3, 0.14, 5.2]],
    ["baton", { type: "capsule", h: 0.55, r: 0.03 }, [-4.4, 0.03, 5], U.axeAngle([1, 0, 0], Math.PI / 2)],
  ];
  return {
    nom: "entrainement",
    titre: "Salle d'entraînement",
    demi: 14,
    solides: e,
    arbres: [],
    objets: r,
    departs: [
      { x: 0, z: 0, cap: Math.PI },
      { x: 7.5, z: 6.5, cap: -2.2 },
    ],
  };
}
var H0 = {
    essai: () => ({
      nom: "essai",
      titre: "Terrain d'essai",
      demi: 12,
      solides: [],
      arbres: [],
      objets: null,
      departs: [
        { x: 0, z: -1.5, cap: 0 },
        { x: 0, z: 1.5, cap: Math.PI },
      ],
    }),
    ginkgos: JE,
    entrainement: KE,
  },
  ZF = Object.keys(H0);
function Du(e) {
  if (!H0[e]) throw new Error("arène inconnue : " + e);
  const t = H0[e](),
    [n, r] = t.departs;
  ((n.cap ??= Math.atan2(r.x - n.x, r.z - n.z)),
    (r.cap ??= Math.atan2(n.x - r.x, n.z - r.z)),
    (t.hauteurSol = ew(
      t.solides.filter((s) => s.praticable),
      t.relief,
    )));
  const i = t.demi - 0.7;
  return (
    (t.borner = t.solides.length
      ? (s, a) => [Math.max(-i, Math.min(i, s)), Math.max(-i, Math.min(i, a))]
      : (s, a) => {
          const o = Math.hypot(s, a);
          return o > t.demi ? [s * (t.demi / o), a * (t.demi / o)] : [s, a];
        }),
    t
  );
}
function ew(e, relief = null) {
  const t = e.map((n) => {
    if (n.pente) {
      const { x0: f, x1: p, z0: d, z1: c, h } = n.pente;
      return (g, b) => (g < f || g > p || b < d || b > c ? -99 : (h * (p - g)) / (p - f));
    }
    if (n.butte) {
      const f = n.butte;
      return (p, d) => {
        const c = Math.hypot(p - f.x, d - f.z);
        return c >= f.bas ? -99 : c <= f.haut ? f.h : (f.base ?? 0) + ((f.h - (f.base ?? 0)) * (f.bas - c)) / (f.bas - f.haut);
      };
    }
    const [r, i, s] = n.forme.t,
      [a, o, l] = n.pos,
      u = o + i;
    return (f, p) => (Math.abs(f - a) <= r && Math.abs(p - l) <= s ? u : -99);
  });
  return (n, r) => {
    let i = relief ? relief.lire(n, r) : 0;
    for (const s of t) {
      const a = s(n, r);
      a > i && (i = a);
    }
    return i;
  };
}
var Yb = new Map();
function tw(e, t) {
  const n = Du(t);
  ((e.hauteurSol = n.hauteurSol), (e.demiArene = n.demi), (e.eau = n.eau ?? null));
  n.relief && poserRelief(e, n.relief);
  const r = Yb.get(t) || Yb.set(t, $E(n)).get(t);
  e.trouverChemin = (s, a, o = null, l = 0) => Wb(r, s, a, WE(e, o), l, ms.nouveau, o?.surEau || o?.concentre ? null : r.gue);
  for (const s of n.solides)
    s.corps = e.creerStructure({
      nom: s.nom,
      forme: s.forme,
      pos: s.pos,
      rot: s.rot,
      friction: YE[s.materiau].friction,
      materiau: s.materiau,
      praticable: !!s.praticable,
    });
  const i = n.objets ? n.objets.map(([s, a, o, l]) => Hb(e, s, a, o, l)) : VE(e);
  return { arene: n, objets: i };
}
var Xi = {
    feu: { label: "Feu", couleur: "#ff7a1a" },
    eau: { label: "Eau", couleur: "#3fa9f5" },
    terre: { label: "Terre", couleur: "#c8925a" },
    vent: { label: "Vent", couleur: "#d8f3ff" },
    foudre: { label: "Foudre", couleur: "#f5e94a" },
  },
  Bo = {
    projectile: { label: "Projectile", cout: (e) => 6 + 4 * e },
    mur: { label: "Mur", cout: (e) => 10 + 5 * e },
    souffle: { label: "Souffle", cout: (e) => 5 + 4 * e },
    pics: { label: "Pics", cout: (e) => 8 + 5 * e },
    eclair: { label: "Éclair", cout: (e) => 12 + 6 * e },
    orbe: { label: "Orbe lente", cout: (e) => 8 + 4 * e },
    onde: { label: "Onde de choc", cout: (e) => 8 + 4 * e },
    bouclier: { label: "Bouclier", cout: (e) => 8 + 3 * e },
  },
  Nu = { base: 12, parPuissance: 8, max: 4, pres: 0.25, contre: { feu: 0.8, eau: 1.3, terre: 1.5, foudre: 1.2, vent: 0.6 } },
  vi = { HanBushi: ["feu"], Hatori: ["eau", "terre", "foudre", "vent"], Mouk: ["terre"] },
  nw = {
    feu: { prepare: [0.45, 0.07], vite: [11, 1.4], vise: 0.05 },
    eau: { prepare: [0.4, 0.07], vite: [12, 1.5], vise: 0.05 },
    terre: { prepare: [0.5, 0.08], vite: [10, 1.2], vise: 0.08 },
    vent: { prepare: [0.3, 0.06], vite: [17, 2], vise: 0.05 },
    foudre: { prepare: [0.55, 0.08], vite: [22, 2.5], vise: 0.12 },
  },
  Xl = {
    projectile: nw,
    eclair: { prepare: [0.65, 0.09], vise: 0.26 },
    souffle: { prepare: [0.42, 0.06], vise: 0.1 },
    pics: { prepare: [0.4, 0.06], vise: 0.05, delai: 0.5 },
    mur: { prepare: [0.22, 0.05], vise: 0 },
    orbe: { prepare: [0.5, 0.06], vite: [4.2, 0.35], vise: 0.05 },
    onde: { prepare: [0.45, 0.06], vise: 0 },
    bouclier: { prepare: [0.18, 0.03], vise: 0 },
  },
  Gf = (e, t) => (e === "projectile" ? Xl.projectile[t] : Xl[e]),
  Zb = (e, t) => {
    const n = t || !["projectile", "mur", "souffle", "pics", "eclair"].includes(e.forme) ? Gf(e.forme, e.element) : null;
    return n ? n.prepare[0] + n.prepare[1] * e.puissance : 0.2 + 0.08 * e.puissance;
  },
  ha = { rayon: 0.72, parPuissance: 0.05, devant: 0.5, dure: 2.2, parPuissanceDure: 0.35, tient: 14, tientPar: 9, arc: 0.25 },
  ks = { vite: 11, portee: 2.4, parPuissance: 0.7, J: 5, parPuissanceJ: 2.4, sauteAu: 0.45, saute: 0.15 },
  Rr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  Ou = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  gi = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  cs = (e) => Math.hypot(...e),
  ma = (e) => gi(e, 1 / (cs(e) || 1)),
  Jb = (e) => {
    const t = qt[e].forme;
    return t.type === "boite" ? Math.max(...t.t) * 0.9 : t.r + (t.h || 0) * 0.6;
  },
  $a = (e, t, n) => (Bo[e].cout(t) * 6) / n.mana;
function rw(e, t, n, r, { physique: i = !0, cadence: s = !1 } = {}) {
  const a = [],
    o = new Map(),
    l = (_) => t.find((P) => P !== _),
    u = e.evenements,
    f = (_) => ({ genre: "perso", nom: _.nom }),
    p = i ? u.lecteur("choc") : null,
    d = (_) => ({
      element: _.element,
      forme: _.forme,
      puissance: _.puissance,
      nom: _.nom || null,
      cible: _.cible?.perso ? { perso: _.cible.perso.nom, partie: _.cible.i } : _.cible?.point ? { point: [..._.cible.point] } : null,
    });
  if (s) for (const _ of t) _.nerfs = 0;
  const c = (_) => _.toFixed(1).replace(".", ",");
  function h(_, P, z, x, T, O, N, q = null, k = null) {
    const W = ma(Rr(P.m.lire()[z].p, _.m.lire()[0].p)),
      V = T === "vent" || T === "eau" ? 1.6 : T === "terre" ? 1.2 : 0.6;
    (P.m.pousser(z, gi([W[0], 0.25, W[2]], x * V)),
      P.m.pousser(0, gi([W[0], 0.15, W[2]], x * V * 0.6)),
      T === "vent" && x > 20 && P.m.desequilibrer(0.5));
    const oe = T === "vent" ? x * 0.35 : x,
      j = u.publier("pouvoir.touche", {
        source: f(_),
        cible: { genre: "partie", nom: P.nom, partie: z, nomPartie: qt[z].nom },
        cause: q,
        donnees: { element: T, nom: O, impulsion: x, point: [...N], choc: k },
      });
    n.blesser(P, z, oe, _, O, N, T, j.id);
  }
  function g(_, P) {
    const z = (O) => (u.publier("pouvoir.refuse", { source: f(_), donnees: { ...d(P), raison: O } }), !1);
    if (_.incapable) return (r(_.nom + " ne peut pas agir pour l'instant."), z("incapable"));
    if (!vi[_.nom]?.includes(P.element))
      return (r(_.nom + " ne maîtrise pas l'élément " + Xi[P.element].label.toLowerCase() + "."), z("element non maitrise"));
    const x = $a(P.forme, P.puissance, _.stats);
    if (_.mana < x) {
      const O = [5, 4, 3, 2, 1].find((N) => $a(P.forme, N, _.stats) <= _.mana);
      if (!O) return (r(_.nom + " n'a plus assez de mana (" + Math.round(_.mana) + " %)."), z("mana"));
      (r(_.nom + " n'a pas assez de mana : la technique part à la puissance " + O + " au lieu de " + P.puissance + "."),
        (P = { ...P, puissance: O }));
    }
    ((_.mana -= $a(P.forme, P.puissance, _.stats)), _.m.arreter());
    const T = u.publier("pouvoir.incantation", { source: f(_), donnees: d(P) }).id;
    return (o.set(_, { tech: P, t: 0, duree: Zb(P, s), poseAvant: _.m.pose.map((O) => O.slice()), id: T }), !0);
  }
  function b(_, P, z = null) {
    const x = _.mur,
      T = e.lireMur(x),
      O = a.indexOf(_);
    O < 0 ||
      (a.splice(O, 1),
      e.murs.splice(e.murs.indexOf(x), 1),
      e.retirerCorps(x.corps, x, { raison: P, ...(z ? { cause: z } : {}) }),
      r("Le mur de terre s'effondre : " + P + "."),
      u.publier("effet", { cause: z, donnees: { genre: "poussiere", point: [T[0], T[1] - x.demi[1], T[2]] } }));
  }
  function M(_, P, z, x = null) {
    for (const T of a) {
      if (T.type !== "mur") continue;
      const O = T.mur,
        N = U.tourner(U.inv(O.rot), Rr(_, e.lireMur(O))),
        q = Nu.pres;
      if (!(Math.abs(N[0]) > O.demi[0] + q || Math.abs(N[1]) > O.demi[1] + q || Math.abs(N[2]) > O.demi[2] + q))
        return ((O.usure += P * (Nu.contre[z] ?? 1)), O.usure >= O.solidite && b(T, "il a trop encaissé", x), !0);
    }
    return !1;
  }
  function y(_, P) {
    if (e.structures.length && e.rayon(_, P) !== null) return !0;
    for (const z of e.murs) {
      const x = e.lireMur(z),
        T = U.inv(z.rot);
      for (let O = 1; O < 12; O++) {
        const N = Ou(_, gi(Rr(P, _), O / 12)),
          q = U.tourner(T, Rr(N, x));
        if (Math.abs(q[0]) < z.demi[0] && Math.abs(q[1]) < z.demi[1] && Math.abs(q[2]) < z.demi[2] + 0.05) return !0;
      }
    }
    return !1;
  }
  function m(_, P) {
    for (let z = 1; z < 40; z++) {
      const x = Ou(_, gi(Rr(P, _), z / 40));
      for (const T of e.murs) {
        const O = U.tourner(U.inv(T.rot), Rr(x, e.lireMur(T)));
        if (Math.abs(O[0]) < T.demi[0] && Math.abs(O[1]) < T.demi[1] && Math.abs(O[2]) < T.demi[2] + 0.05) return x;
      }
    }
    return null;
  }
  const S = (_) => {
    const P = _.porteur.m.lire(),
      z = _.porteur.m.K ? _.porteur.m.K.capCourant(P[0].r) : 0,
      x = P[Be.torse].p;
    return { c: [x[0] + Math.sin(z) * ha.devant, x[1] - 0.12, x[2] + Math.cos(z) * ha.devant], av: [Math.sin(z), 0, Math.cos(z)] };
  };
  function C(_, P) {
    for (const z of a) {
      if (z.type !== "bouclier" || z.porteur !== _) continue;
      const { av: x } = S(z),
        T = _.m.lire()[Be.torse].p,
        O = ma([P[0] - T[0], 0, P[2] - T[2]]);
      if (O[0] * x[0] + O[2] * x[2] > ha.arc) return z;
    }
    return null;
  }
  function E(_, P, z) {
    return (
      (_.usure += P),
      (_.touche = _.t),
      u.publier("effet", { cause: z, donnees: { genre: "impact", element: _.element, point: S(_).c, force: P * 0.6 } }),
      _.usure < _.tient ? !1 : (a.splice(a.indexOf(_), 1), r("Le bouclier de " + _.porteur.nom + " se brise."), !0)
    );
  }
  const A = (_, P = 1.2) => (_.vise ? _.vise : _.cible?.perso ? _.cible.perso.m.lire()[_.cible.i].p : [_.cible.point[0], P, _.cible.point[1]]),
    D = 0.14,
    v = 0.3;
  function L(_, P, z) {
    const x = Rr(z, P),
      T = cs(x) || 1,
      O = gi(x, 1 / T);
    let N = { i: 0, d: 9 };
    for (let q = 0; q < qt.length; q++) {
      const k = Rr(_[q].p, P),
        W = Math.max(0, Math.min(T + 1.5, k[0] * O[0] + k[1] * O[1] + k[2] * O[2])),
        V = Math.max(0, cs(Rr(k, gi(O, W))) - Jb(q));
      V < N.d - 1e-6 && (N = { i: q, d: V });
    }
    return N;
  }
  function w(_, P, z = null) {
    const x = u.publier("pouvoir.lance", { source: f(_), cause: z, donnees: d(P) }).id,
      T = _.m.lire(),
      O = T[Be.main_d].p,
      N = P.puissance,
      q = P.element,
      k = P.nom || Xi[q].label + " (" + Bo[P.forme].label.toLowerCase() + ")",
      W = l(_);
    if (P.forme === "projectile") {
      const V = s && Xl.projectile[q],
        oe = A(P),
        j = V ? V.vite[0] + V.vite[1] * N : 9 + 2.5 * N + (q === "foudre" ? 10 : q === "vent" ? 6 : 0),
        te = q === "eau" || q === "terre" ? 1 : 0,
        Z = ma(Rr(oe, O)),
        me = cs(Rr(oe, O)),
        B = me / j,
        Y = gi(Z, j);
      Y[1] += te * 4.905 * B;
      const H = {
        type: "projectile",
        element: q,
        pos: Ou(O, gi(Z, 0.15)),
        vel: Y,
        grav: te,
        rayon: 0.08 + 0.035 * N,
        J: 4 + 2.5 * N,
        lanceur: _,
        nom: k,
        t: 0,
        lance: x,
      };
      (i && (H.corps = e.creerProjectile({ pos: H.pos, vel: Y, rayon: H.rayon, gravite: te, groupeLanceur: _.m.groupe, element: q })),
        a.push(H),
        r(_.nom + " lance " + k + " (puissance " + N + ")."));
    }
    if (P.forme === "orbe") {
      const V = A(P),
        oe = Xl.orbe.vite[0] + Xl.orbe.vite[1] * N,
        j = ma(Rr(V, O)),
        te = gi(j, oe),
        Z = {
          type: "projectile",
          orbe: !0,
          element: q,
          pos: Ou(O, gi(j, 0.3)),
          vel: te,
          grav: 0,
          rayon: 0.17 + 0.04 * N,
          J: 7 + 4 * N,
          lanceur: _,
          nom: k,
          t: 0,
          dure: 6,
          lance: x,
        };
      (i && (Z.corps = e.creerProjectile({ pos: Z.pos, vel: te, rayon: Z.rayon, gravite: 0, groupeLanceur: _.m.groupe, element: q })),
        a.push(Z),
        r(_.nom + " lâche " + k + " : elle avance lentement."));
    }
    if (P.forme === "onde") {
      const V = T[0].p;
      (a.push({
        type: "onde",
        element: q,
        centre: [V[0], e.hauteurSol(V[0], V[2]) + 0.05, V[2]],
        rayon: 0.3,
        portee: ks.portee + ks.parPuissance * N,
        J: ks.J + ks.parPuissanceJ * N,
        lanceur: _,
        nom: k,
        t: 0,
        vie: (ks.portee + ks.parPuissance * N) / ks.vite + 0.25,
        deja: new Set(),
        lance: x,
      }),
        r(_.nom + " libère " + k + " tout autour de lui."));
    }
    if (P.forme === "bouclier") {
      for (const V of a.filter((oe) => oe.type === "bouclier" && oe.porteur === _)) a.splice(a.indexOf(V), 1);
      (a.push({
        type: "bouclier",
        element: q,
        porteur: _,
        rayon: ha.rayon + ha.parPuissance * N,
        tient: ha.tient + ha.tientPar * N,
        usure: 0,
        touche: -9,
        t: 0,
        vie: ha.dure + ha.parPuissanceDure * N,
        lance: x,
      }),
        r(_.nom + " dresse un bouclier devant lui."));
    }
    if (P.forme === "eclair") {
      const V = P.cible?.perso ? P.cible : { perso: W, i: Be.torse },
        oe = V.perso.m.lire(),
        j = P.vise ?? oe[V.i].p,
        te = P.vise ? L(oe, O, j) : { i: V.i, d: 0 };
      a.push({ type: "eclair", element: q, de: O, vers: j, t: 0, vie: 0.35 });
      const Z = C(V.perso, O);
      if (y(O, j)) {
        (r("L'éclair de " + _.nom + " frappe " + (e.murs.length ? "le mur de terre" : "un obstacle") + "."), (a[a.length - 1].vers = j));
        const me = m(O, j);
        me && ((a[a.length - 1].vers = me), M(me, 8 + 5 * N, q, x));
      } else
        te.d > D
          ? r("L'éclair de " + _.nom + " tombe à côté : " + V.perso.nom + " n'y était plus.")
          : Z
            ? ((a[a.length - 1].vers = S(Z).c), E(Z, 8 + 5 * N, x))
            : cs(Rr(j, O)) < 6 + 2 * N
              ? h(_, V.perso, te.i, (8 + 5 * N) * (1 - ((1 - v) * te.d) / D), q === "foudre" ? "foudre" : q, k, j, x)
              : r("L'éclair de " + _.nom + " se perd : la cible est trop loin.");
    }
    if (P.forme === "mur") {
      let V = A(P, 0);
      if (P.cible?.perso) {
        const Z = T[0].p;
        V = [Z[0] + (V[0] - Z[0]) * 0.45, 0, Z[2] + (V[2] - Z[2]) * 0.45];
      }
      const oe = Math.atan2(V[0] - T[0].p[0], V[2] - T[0].p[2]),
        j = [0.8 + 0.25 * N, 0.45 + 0.18 * N, 0.15],
        te = [V[0], j[1], V[2]];
      if (q === "terre") {
        const Z = e.creerMur({ centre: te, demi: j, cap: oe });
        ((Z.solidite = Nu.base + Nu.parPuissance * N), (Z.usure = 0), a.push({ type: "mur", element: q, mur: Z, demi: j, cap: oe, t: 0 }));
        const me = a.filter((B) => B.type === "mur");
        me.length > Nu.max && b(me[0], "le plus ancien retombe en terre");
      } else
        a.push({
          type: "zone",
          element: q,
          centre: te,
          demi: j,
          cap: oe,
          t: 0,
          vie: 5 + N,
          J: 2 + 1.5 * N,
          lanceur: _,
          nom: k,
          deja: new Set(),
          lance: x,
        });
      r(_.nom + " fait surgir " + k + ".");
    }
    if (P.forme === "souffle") {
      const V = A(P),
        oe = ma([V[0] - T[0].p[0], 0, V[2] - T[0].p[2]]),
        j = 2.5 + 0.8 * N;
      a.push({ type: "souffle", element: q, origine: O, dir: oe, portee: j, t: 0, vie: 0.6 });
      const te = C(W, O);
      te && cs(Rr(W.m.lire()[0].p, O)) < j && E(te, 5 + 3 * N, x);
      for (let Z = 0; Z < qt.length && !te; Z++) {
        const me = W.m.lire()[Z].p,
          B = Rr(me, O),
          Y = Math.hypot(B[0], B[2]),
          H = (B[0] * oe[0] + B[2] * oe[2]) / (Y || 1);
        if (Y < j && H > 0.82 && !y(O, me)) {
          const K = (1 - Y / j) * (4 + 3 * N);
          (W.m.pousser(Z, [oe[0] * K * 1.5, 0.6 * K, oe[2] * K * 1.5]),
            Z === Be.torse && h(_, W, Z, (q === "vent" ? 10 : 6) + 3 * N * (1 - Y / j), q, k, me, x));
        }
      }
      for (const Z of e.decor) {
        const me = e.lireObjet(Z).p,
          B = Rr(me, O),
          Y = Math.hypot(B[0], B[2]),
          H = (B[0] * oe[0] + B[2] * oe[2]) / (Y || 1);
        if (Y < j && H > 0.82 && !y(O, me)) {
          const K = (1 - Y / j) * (2 + 2 * N) * Math.min(4, Z.masse / 3);
          e.pousserObjet(Z, [oe[0] * K, 0.3 * K, oe[2] * K]);
        }
      }
      r(_.nom + " déchaîne " + k + ".");
    }
    if (P.forme === "pics") {
      const V = P.vise ?? (P.cible?.perso ? P.cible.perso.m.lire()[0].p : A(P, 0));
      (a.push({
        type: "pics",
        element: q,
        centre: [V[0], e.hauteurSol(V[0], V[2]), V[2]],
        rayon: 0.4 + 0.12 * N,
        t: 0,
        vie: 2.5,
        delai: s ? Xl.pics.delai : 0.3,
        J: 7 + 4 * N,
        lanceur: _,
        nom: k,
        fait: !1,
        lance: x,
      }),
        r(_.nom + " fait jaillir " + k + " du sol."));
    }
  }
  e.avant.push((_) => {
    const P = new Map();
    if (p)
      for (const x of p.lire()) {
        const T = [x.donnees.u1, x.donnees.u2].filter((O) => O >= 1e3 && O < 2e3);
        if (T.length && u.prendre(x, "pouvoirs")) for (const O of T) (P.has(O) || P.set(O, []), P.get(O).push(x));
      }
    const z = e.mouvement.contexte(null);
    for (const [x, T] of [...o]) {
      if ((e.mouvement.contexte("pouvoir", T.id), (T.t += _), x.incapable)) {
        (o.delete(x),
          (x.m.pose = T.poseAvant),
          r(x.nom + " est interrompu : son pouvoir échoue."),
          u.publier("pouvoir.interrompu", { source: f(x), cause: T.id, donnees: d(T.tech) }));
        continue;
      }
      const O = T.tech.vise
        ? T.tech.vise
        : T.tech.cible?.perso
          ? T.tech.cible.perso.m.lire()[T.tech.cible.i].p
          : [T.tech.cible.point[0], 0.3, T.tech.cible.point[1]];
      (T.t < _ * 1.5 && zs(x.m, O), Bs(x.m, mi.main_d, T.tech.forme === "mur" || T.tech.forme === "pics" ? [O[0], 0.2, O[2]] : O, -0.15));
      const N = s ? Gf(T.tech.forme, T.tech.element) : null;
      (N?.vise && !T.tech.vise && T.t >= T.duree - N.vise && T.tech.cible?.perso && (T.tech = { ...T.tech, vise: O.slice() }),
        T.t >= T.duree && (o.delete(x), w(x, T.tech, T.id), (x.retourPose = { pose: T.poseAvant, t: 0.35 })));
    }
    e.mouvement.contexte("retour");
    for (const x of t)
      if (x.retourPose && ((x.retourPose.t -= _), x.retourPose.t <= 0)) {
        for (const T of mi.main_d.chaine) x.m.pose[Be[T]] = x.retourPose.pose[Be[T]];
        x.retourPose = null;
      }
    e.mouvement.restaurer(z);
    for (const x of [...a]) {
      if (((x.t += _), x.type === "projectile" && x.corps)) {
        const T = e.lireCorps(x.corps.corps);
        ((x.pos = T.p), (x.vel = T.v));
        let O = x.t > (x.dure ?? 3) || x.pos[1] < -1;
        for (const N of a) {
          if (O || N.type !== "bouclier" || N.porteur === x.lanceur) continue;
          const { c: q, av: k } = S(N),
            W = Rr(x.pos, q),
            V = W[0] * k[0] + W[2] * k[2];
          if (Math.abs(V) < 0.12 + x.rayon + cs(x.vel) * _ && cs(W) < N.rayon + x.rayon && x.vel[0] * k[0] + x.vel[2] * k[2] < 0) {
            O = !0;
            const oe = E(N, x.J, x.lance);
            r("Le bouclier de " + N.porteur.nom + " arrête " + x.nom + (oe ? ", et cède" : "") + ".");
            break;
          }
        }
        for (const N of P.get(x.corps.u) || []) {
          if (O) {
            u.noter(N, "pouvoirs", "projectile déjà arrêté");
            continue;
          }
          const q = N.donnees,
            k = q.u1 === x.corps.u ? q.u2 : q.u1,
            W = q.u1 === x.corps.u ? q.v1 : q.v2,
            V = e.entites.parNumero(k),
            oe = V?.entite;
          if (oe?.genre === "mannequin") {
            const j = t.find((te) => te.m === oe.objet);
            (j && h(x.lanceur, j, V.partie, x.J, x.element, x.nom, q.point, x.lance, N.id),
              u.noter(N, "pouvoirs", j ? "touche " + j.nom : "mannequin sans personnage"));
          } else
            oe?.genre === "decor"
              ? (e.pousserObjet(oe.objet, gi(ma(W), x.J * 0.8)), u.noter(N, "pouvoirs", "objet poussé"))
              : u.noter(N, "pouvoirs", "arrêté par " + (oe?.genre || "inconnu"));
          ((x.pos = q.point.slice()), (O = !0), M(q.point, x.J, x.element, x.lance));
        }
        O &&
          (e.retirerProjectile(x.corps),
          a.splice(a.indexOf(x), 1),
          u.publier("effet", { cause: x.lance, donnees: { genre: "impact", element: x.element, point: [...x.pos], force: x.J } }));
        continue;
      }
      if (x.type === "projectile") {
        ((x.vel[1] -= 9.81 * x.grav * _), (x.pos = Ou(x.pos, gi(x.vel, _))));
        let T = x.t > 3 || x.pos[1] < x.rayon * 0.5;
        for (const O of t) {
          if (T || (O === x.lanceur && x.t < 0.3)) continue;
          const N = O.m.lire();
          for (let q = 0; q < qt.length && !T; q++)
            cs(Rr(N[q].p, x.pos)) < x.rayon + Jb(q) && (h(x.lanceur, O, q, x.J, x.element, x.nom, x.pos, x.lance), (T = !0));
        }
        for (const O of e.decor) {
          if (T) break;
          const N = e.lireObjet(O).p,
            q = O.forme.r ?? Math.max(...O.forme.t);
          cs(Rr(N, x.pos)) < x.rayon + q && (e.pousserObjet(O, gi(ma(x.vel), x.J * 0.8)), (T = !0));
        }
        for (const O of e.murs) {
          if (T) break;
          const N = e.lireMur(O),
            q = U.tourner(U.inv(O.rot), Rr(x.pos, N));
          if (Math.abs(q[0]) < O.demi[0] + x.rayon && Math.abs(q[1]) < O.demi[1] + x.rayon && Math.abs(q[2]) < O.demi[2] + x.rayon) {
            ((T = !0), M(x.pos, x.J, x.element, x.lance));
            break;
          }
        }
        T &&
          (a.splice(a.indexOf(x), 1),
          u.publier("effet", { cause: x.lance, donnees: { genre: "impact", element: x.element, point: [...x.pos], force: x.J } }));
        continue;
      }
      if (x.type === "zone")
        for (const T of t) {
          if (T === x.lanceur) continue;
          const O = T.m.lire();
          for (let N of [0, Be.torse, Be.tibia_g, Be.tibia_d]) {
            const q = U.tourner(U.axeAngle([0, 1, 0], -x.cap), Rr(O[N].p, x.centre));
            if (Math.abs(q[0]) < x.demi[0] && Math.abs(q[1]) < x.demi[1] + 0.1 && Math.abs(q[2]) < x.demi[2] + 0.2) {
              const k = T.nom + N + Math.floor(x.t);
              x.deja.has(k) || (x.deja.add(k), h(x.lanceur, T, N, x.J, x.element, x.nom, O[N].p, x.lance));
            }
          }
        }
      if (x.type === "onde") {
        x.rayon = Math.min(x.portee, 0.3 + ks.vite * x.t);
        for (const T of t) {
          if (T === x.lanceur || x.deja.has(T)) continue;
          const O = T.m.lire(),
            N = O[0].p,
            q = [N[0] - x.centre[0], 0, N[2] - x.centre[2]],
            k = cs(q);
          if (k > x.rayon || k > x.portee) continue;
          x.deja.add(T);
          const W = ma(q),
            V = O[Be.torse].p;
          if (y([x.centre[0], x.centre[1] + 0.7, x.centre[2]], V)) {
            const me = m([x.centre[0], x.centre[1] + 0.7, x.centre[2]], V);
            me && M(me, x.J, x.element, x.lance);
            continue;
          }
          const oe = Math.min(O[Be.pied_g].p[1], O[Be.pied_d].p[1]) - e.hauteurSol(N[0], N[2]),
            j = oe > ks.sauteAu,
            te = C(T, x.centre);
          if (te) {
            E(te, x.J, x.lance);
            continue;
          }
          const Z = x.J * (1 - (0.5 * k) / x.portee) * (j ? ks.saute : 1);
          if (j) {
            r(T.nom + " passe au-dessus de l'onde.");
            continue;
          }
          for (const [me, B] of [
            [0, 1.6],
            [Be.torse, 1.2],
            [Be.cuisse_g, 0.4],
            [Be.cuisse_d, 0.4],
          ])
            T.m.pousser(me, gi([W[0], 0.12, W[2]], Z * B));
          h(x.lanceur, T, Be.torse, Z * 0.5, x.element, x.nom, V, x.lance);
        }
        for (const T of e.decor) {
          if (x.deja.has(T)) continue;
          const O = e.lireObjet(T).p,
            N = [O[0] - x.centre[0], 0, O[2] - x.centre[2]],
            q = cs(N);
          if (q > x.rayon || q > x.portee) continue;
          x.deja.add(T);
          const k = ma(N);
          e.pousserObjet(T, gi([k[0], 0.3, k[2]], x.J * 0.5 * Math.min(4, T.masse / 3) * (1 - (0.5 * q) / x.portee)));
        }
      }
      if (x.type === "pics" && !x.fait && x.t >= x.delai) {
        x.fait = !0;
        for (const T of t) {
          if (T === x.lanceur) continue;
          const O = T.m.lire()[0].p;
          Math.hypot(O[0] - x.centre[0], O[2] - x.centre[2]) < x.rayon + 0.2 &&
            (T.m.desequilibrer(0.6),
            T.m.pousser(0, [0, x.J * 2.2, 0]),
            T.m.pousser(Be.torse, [0, x.J * 1.2, 0]),
            h(x.lanceur, T, Be.tibia_g, x.J, x.element, x.nom, x.centre, x.lance));
        }
        for (const T of e.decor) {
          const O = e.lireObjet(T).p;
          Math.hypot(O[0] - x.centre[0], O[2] - x.centre[2]) < x.rayon && e.pousserObjet(T, [0, x.J * T.masse * 0.25, 0]);
        }
      }
      x.vie !== void 0 && x.t > x.vie && a.splice(a.indexOf(x), 1);
    }
  });
  function R() {
    for (const _ of a) _.corps && e.retirerProjectile(_.corps);
    ((a.length = 0), o.clear(), e.effacerMurs());
  }
  return {
    lancer: g,
    actifs: a,
    effacer: R,
    oublier: (_) => {
      o.delete(_);
    },
    enCours: (_) => o.has(_),
    dureeDe: (_) => Zb(_, s),
    centreBouclier: S,
    cadence: s,
    viseDe: (_) => (s ? (o.get(_)?.tech.vise?.slice() ?? null) : null),
    prepare: (_) => {
      const P = o.get(_);
      return P
        ? {
            element: P.tech.element,
            forme: P.tech.forme,
            reste: Math.max(0, P.duree - P.t),
            vise: s ? Gf(P.tech.forme, P.tech.element).vise : 0,
            vite: s ? (Gf(P.tech.forme, P.tech.element).vite ?? [0, 0]).reduce((z, x) => z + x * P.tech.puissance) : 0,
          }
        : null;
    },
  };
}
var ko = ["pilier", "arbre", "mur", "porte", "rocher", "caisse", "tonneau", "centre"],
  iw = { pilier: /^(?:pilier|colonne)$/, arbre: /^tronc$/, mur: /^(?:mur en ruine|mur|panneau|porte)$/, porte: /^porte$/, rocher: /^rocher$/ },
  Qb = 0.55,
  sw = 1.2,
  Kb = 0.45;
function eM(e, t) {
  const n = [],
    r = (a, o, l) => (u) => {
      const f = U.inv(l),
        p = U.tourner(f, [u[0], 0, u[1]]);
      return Math.min(Math.abs(p[0]) > 1e-6 ? a / Math.abs(p[0]) : 99, Math.abs(p[2]) > 1e-6 ? o / Math.abs(p[2]) : 99);
    },
    i = (a) =>
      Object.entries(iw)
        .filter(([, o]) => o.test(a))
        .map(([o]) => o),
    s = (a) => e === "proche" || i(a).includes(e);
  for (const a of t.structures) {
    if (a.praticable || !i(a.nom).length || !s(a.nom)) continue;
    const o = a.forme,
      l = a.pos[1] + (o.type === "cylindre" ? o.h : o.type === "boite" ? o.t[1] : (a.rayon ?? 0.4) * 0.75);
    n.push({
      x: a.pos[0],
      z: a.pos[2],
      haut: l - t.hauteurSol(a.pos[0], a.pos[2]),
      bord: o.type === "boite" ? r(o.t[0], o.t[2], a.rot) : () => (o.type === "cylindre" ? o.r : (a.rayon ?? 0.4) * 1.15),
      large: o.type === "boite" ? Math.max(o.t[0], o.t[2]) : o.type === "cylindre" ? o.r : (a.rayon ?? 0.4),
    });
  }
  for (const a of n)
    for (const o of t.structures)
      if (/^(?:socle|base)/.test(o.nom) && Math.hypot(o.pos[0] - a.x, o.pos[2] - a.z) < 0.1) {
        const l = o.forme,
          u = a.bord,
          f = l.type === "boite" ? r(l.t[0], l.t[2], o.rot) : () => l.r;
        a.bord = (p) => Math.max(u(p), f(p));
      }
  if (e === "mur" || e === "proche")
    for (const a of t.murs) {
      const o = t.lireMur(a);
      n.push({ x: o[0], z: o[2], haut: o[1] + a.demi[1], bord: r(a.demi[0], a.demi[2], a.rot), large: a.demi[0], sorti: !0 });
    }
  if (["caisse", "tonneau", "rocher"].includes(e)) {
    for (const a of t.decor)
      if (a.type === e) {
        const o = t.lireObjet(a).p,
          l = a.forme;
        n.push({ x: o[0], z: o[2], haut: 0.5, bord: () => l.r ?? Math.max(l.t?.[0] ?? 0.2, l.t?.[2] ?? 0.2), large: l.r ?? l.t?.[0] ?? 0.2 });
      }
  }
  return n;
}
function qf(e, { pa: t, av: n, gauche: r, pb: i = null, rb: s = null }, a) {
  const o = (g, b) => {
    const M = (a.demiArene ?? 12) - 0.6;
    return [Math.max(-M, Math.min(M, g)), Math.max(-M, Math.min(M, b))];
  };
  if (e.vers === "derriere_lui") {
    const g = U.tourner(s, [0, 0, 1]),
      b = Math.hypot(g[0], g[2]) || 1;
    return { dest: o(i[0] - (g[0] / b) * 0.85, i[2] - (g[2] / b) * 0.85) };
  }
  if (e.lieu === "centre") return { dest: [0, 0] };
  const l = (g) => {
    const b = [g.x - t[0], g.z - t[2]],
      M = Math.hypot(...b) || 1,
      y = (b[0] * r[0] + b[1] * r[1]) / M,
      m = (b[0] * n[0] + b[1] * n[1]) / M;
    return { gauche: y > 0.2, droite: y < -0.2, devant: m > 0.4, derriere: m < -0.4 }[e.cote] ?? !0;
  };
  let u = eM(e.lieu, a)
    .map((g) => ({ ...g, d: Math.hypot(g.x - t[0], g.z - t[2]) }))
    .sort((g, b) => g.d - b.d);
  const f = u.filter(l);
  if ((e.cote && f.length && (u = f), e.vers === "cachette" && i)) {
    const g = e.lieu === "proche" ? u.filter((M) => M.haut > sw && M.large > 0.4 && M.d < 14) : u,
      b = eM("proche", a);
    for (const M of g) {
      const y = [M.x - i[0], M.z - i[2]],
        m = Math.hypot(...y) || 1;
      ((y[0] /= m), (y[1] /= m));
      const S = M.bord(y) + Qb,
        C = [t[0] - M.x, t[2] - M.z],
        E = Math.hypot(...C) || 1,
        A = [-y[1], y[0]],
        D = (C[0] * A[0] + C[1] * A[1]) / E,
        v = [M.x + y[0] * S - A[0] * D * Kb, M.z + y[1] * S - A[1] * D * Kb],
        L = o(...v);
      if (!(
        Math.hypot(L[0] - v[0], L[1] - v[1]) > 0.15 ||
        b.some((w) => {
          if (Math.hypot(w.x - M.x, w.z - M.z) < 0.01) return !1;
          const R = [L[0] - w.x, L[1] - w.z],
            I = Math.hypot(...R) || 1e-6;
          return I < w.bord([R[0] / I, R[1] / I]) + 0.3;
        })
      ))
        return { dest: L, abri: M };
    }
    return { introuvable: g.length ? "pas la place de se cacher derrière" : "rien où se cacher à proximité" };
  }
  const p = u[0];
  if (!p) return { introuvable: `aucun ${e.lieu === "proche" ? "abri" : e.lieu} ici` };
  if (e.brut) return { dest: [p.x, p.z] };
  const d = [t[0] - p.x, t[2] - p.z],
    c = Math.hypot(...d) || 1;
  ((d[0] /= c), (d[1] /= c));
  const h = Math.min(c, p.bord(d) + Qb);
  return { dest: o(p.x + d[0] * h, p.z + d[1] * h) };
}
var aw = new Set(Qc.map((e) => e.id)),
  ow = ["frappe", "saisie", "projeter", "garde", "lacher", "ramasser", "lancerObjet", "frapperSol", "pouvoir", "sauter", "esquiver", "mouvement"],
  tM = { frappe: ["main_d", "main_g", "pied_d"], saisie: ["main_d", "main_g", "pied_d"] },
  lw = ["feu", "eau", "terre", "vent", "foudre"],
  nM = ["projectile", "mur", "souffle", "pics", "eclair", "orbe", "onde", "bouclier"],
  cw = ["chat", "boutons", "script"],
  X0 = ["adversaire", "recul", "avant", "gauche", "droite", "derriere_lui", "lieu", "cachette"],
  rM = ["marche", "course"],
  W0 = ["haut", "devant", "gauche", "droite", "derriere", "adversaire", "par_dessus"],
  $0 = ["gauche", "droite", "arriere", "bas"],
  Y0 = ["avant", "gauche", "droite", "arriere"],
  Z0 = 4,
  iM = { main: ["direct", "crochet", "uppercut", "poussee"], pied: ["direct", "circulaire"] },
  sM = (e) =>
    e.buste && ["gauche", "droite", "arriere"].includes(e.direction)
      ? { buste: !0 }
      : e.dash
        ? { dash: !0, ...(Number.isFinite(+e.distance) && +e.distance > 0 ? { distance: Math.min(Z0, +e.distance) } : {}) }
        : {},
  aM = (e) => (iM[String(e.membre ?? "main_d").startsWith("pied") ? "pied" : "main"].includes(e.style) ? { style: e.style } : {}),
  J0 = ["pilier", "arbre", "mur", "proche"],
  Ya = ["devant", "gauche", "droite", "derriere"],
  Q0 = ["caisse", "tonneau", "rocher", "baton", "brique", "plus_proche"],
  oM = 5,
  Vf = 60,
  Uu = (e) => typeof e == "number" && Number.isFinite(e),
  Wl = (e) => Array.isArray(e) && e.length === 2 && e.every(Uu) && Math.abs(e[0]) <= Vf && Math.abs(e[1]) <= Vf,
  uw = (e) => Array.isArray(e) && e.length === 4 && e.every(Uu) && Math.abs(Math.hypot(...e) - 1) < 0.001;
function lM(e, { persos: t = [], objets: n = [], segments: r = ml("n16").nombre } = {}) {
  const i = [],
    s = (a, o, l) => i.push({ champ: a, code: o, message: l });
  if (!e || typeof e != "object") return { ok: !1, erreurs: [{ champ: "", code: "format", message: "l'intention doit être un objet" }] };
  (t.includes(e.acteur) || s("acteur", "inconnu", `personnage inconnu : ${e.acteur}`),
    e.origine !== void 0 && !cw.includes(e.origine) && s("origine", "valeur", `origine inconnue : ${e.origine}`),
    e.etapes !== void 0 &&
      (!Array.isArray(e.etapes) || e.etapes.length < 1 || e.etapes.length > oM
        ? s("etapes", "format", `etapes : de 1 à ${oM} étapes`)
        : ((e.action !== void 0 || e.deplacement !== void 0) &&
            s("etapes", "format", "une intention à étapes met son action et son déplacement dans les étapes"),
          e.etapes.forEach((a, o) => {
            if (!a || typeof a != "object") return s(`etapes.${o}`, "format", "étape : objet attendu");
            a.si !== void 0 && !["reussie", "toujours"].includes(a.si) && s(`etapes.${o}.si`, "valeur", "si : reussie ou toujours");
            for (const l of cM({ ...a, acteur: e.acteur }, { persos: t, objets: n, segments: r }, !0))
              i.push({ ...l, champ: `etapes.${o}.` + l.champ });
          }))));
  for (const a of cM(e, { persos: t, objets: n, segments: r }, !1)) i.push(a);
  return { ok: i.length === 0, erreurs: i };
}
function cM(e, { persos: t, objets: n, segments: r }, i) {
  const s = [],
    a = (f, p, d) => s.push({ champ: f, code: p, message: d });
  (e.pose !== void 0 &&
    !(Array.isArray(e.pose) && e.pose.length === r && e.pose.every(uw)) &&
    a("pose", "format", `la pose doit contenir ${r} rotations unitaires [x, y, z, w]`),
    e.deplacement !== void 0 &&
      e.deplacement !== null &&
      (i && e.deplacement?.vers !== void 0
        ? (X0.includes(e.deplacement.vers) || a("deplacement.vers", "valeur", `vers : ${X0.join(", ")}`),
          e.deplacement.distance !== void 0 && !Uu(e.deplacement.distance) && a("deplacement.distance", "format", "distance : nombre"),
          ["lieu", "cachette"].includes(e.deplacement.vers) &&
            ![...ko, ...(e.deplacement.vers === "cachette" ? ["proche"] : [])].includes(e.deplacement.lieu) &&
            a("deplacement.lieu", "valeur", `lieu : ${ko.join(", ")}`))
        : Wl(e.deplacement?.dest) || a("deplacement.dest", "format", "destination [x, z] invalide ou hors de l'arène")),
    e.deplacement?.allure !== void 0 && !rM.includes(e.deplacement.allure) && a("deplacement.allure", "valeur", `allure : ${rM.join(", ")}`));
  const o = (f, p) => {
    (Ya.includes(p.direction) || a(f, "valeur", `direction : ${Ya.join(", ")}`),
      p.distance !== void 0 && !Uu(p.distance) && a(f.replace("direction", "distance"), "format", "distance : nombre"));
  };
  e.paroles !== void 0 &&
    e.paroles !== null &&
    (typeof e.paroles != "string" || e.paroles.length > 500) &&
    a("paroles", "format", "paroles : texte de 500 caractères au plus");
  const l = e.action,
    u = (f, p) => {
      if (!p || typeof p != "object") return a(f, "manquant", "cible { perso, os } attendue");
      (t.includes(p.perso)
        ? p.perso === e.acteur && a(f + ".perso", "valeur", "un personnage ne se vise pas lui-même")
        : a(f + ".perso", "inconnu", `personnage inconnu : ${p.perso}`),
        p.os !== void 0
          ? aw.has(p.os) || a(f + ".os", "inconnu", `os inconnu : ${p.os}`)
          : (Number.isInteger(p.partie) && p.partie >= 0 && p.partie < r) || a(f + ".partie", "valeur", `partie du corps invalide : ${p.partie}`));
    };
  if (l != null)
    if (!ow.includes(l.type)) a("action.type", "inconnu", `action inconnue : ${l.type}`);
    else if (l.type === "mouvement") for (const f of k0(l.suite).erreurs) a("action.suite", "valeur", f);
    else if (l.type === "frappe" || l.type === "saisie")
      (tM[l.type].includes(l.membre) || a("action.membre", "valeur", `membre invalide : ${l.membre}`),
        u("action.cible", l.cible),
        l.style !== void 0 &&
          !iM[String(l.membre).startsWith("pied") ? "pied" : "main"].includes(l.style) &&
          a("action.style", "valeur", `forme de coup inconnue pour ce membre : ${l.style}`));
    else if (l.type === "projeter")
      i && l.lieu !== void 0
        ? ko.includes(l.lieu) || a("action.lieu", "valeur", `lieu : ${ko.join(", ")}`)
        : i && l.direction !== void 0
          ? o("action.direction", l)
          : Wl(l.point) || a("action.point", "format", "point [x, z] invalide ou hors de l'arène");
    else if (l.type === "garde") ["tete", "torse", "parade"].includes(l.zone) || a("action.zone", "valeur", `zone de garde invalide : ${l.zone}`);
    else if (l.type === "ramasser")
      i && l.objetType !== void 0
        ? Q0.includes(l.objetType) || a("action.objetType", "valeur", `objetType : ${Q0.join(", ")}`)
        : n.includes(l.objet) || a("action.objet", "inconnu", `objet introuvable : ${l.objet}`);
    else if (l.type === "lancerObjet")
      l.cible !== void 0
        ? u("action.cible", l.cible)
        : i && l.direction !== void 0
          ? o("action.direction", l)
          : Wl(l.point) || a("action.point", "format", "cible { perso, os } ou point [x, z] attendu");
    else if (l.type === "esquiver") {
      const f = l.dash ? Y0 : $0;
      (f.includes(l.direction) || a("action.direction", "valeur", `direction : ${f.join(", ")}`),
        l.distance !== void 0 && !(l.distance > 0 && l.distance <= Z0) && a("action.distance", "valeur", `distance : de 0 à ${Z0} m`));
    } else
      l.type === "sauter"
        ? i && l.vers !== void 0
          ? (W0.includes(l.vers) || a("action.vers", "valeur", `vers : ${W0.join(", ")}`),
            l.distance !== void 0 && !Uu(l.distance) && a("action.distance", "format", "distance : nombre"),
            l.appui !== void 0 && !J0.includes(l.appui) && a("action.appui", "valeur", `appui : ${J0.join(", ")}`))
          : (l.point !== void 0 && !Wl(l.point) && a("action.point", "format", "point [x, z] invalide ou hors de l'arène"),
            l.appui !== void 0 && !Wl(l.appui) && a("action.appui", "format", "appui [x, z] invalide ou hors de l'arène"),
            l.elan && !l.point && a("action.point", "manquant", "un saut avec élan a besoin d'un point où retomber"))
        : l.type === "pouvoir" &&
          (lw.includes(l.element) || a("action.element", "valeur", `élément invalide : ${l.element}`),
          nM.includes(l.forme) || a("action.forme", "valeur", `forme invalide : ${l.forme}`),
          (Number.isInteger(l.puissance) && l.puissance >= 1 && l.puissance <= 5) || a("action.puissance", "valeur", "puissance : entier de 1 à 5"),
          l.nom !== void 0 && l.nom !== null && typeof l.nom != "string" && a("action.nom", "format", "nom : texte"),
          i && l.cible === void 0 && l.direction !== void 0
            ? l.direction !== "derriere_lui" && o("action.direction", l)
            : l.cible?.point !== void 0
              ? Wl(l.cible.point) || a("action.cible.point", "format", "point [x, z] invalide")
              : u("action.cible", l.cible));
  return s;
}
function pw(e, t, n, r, i = [t, n]) {
  const s = JSON.parse(JSON.stringify(e));
  delete s.si;
  const a = t.m.lire()[0],
    o = a.p,
    l = n.m.lire()[0].p,
    u = U.tourner(a.r, [0, 0, 1]),
    f = Math.atan2(u[0], u[2]),
    p = [Math.sin(f), Math.cos(f)],
    d = [Math.cos(f), -Math.sin(f)],
    c = [l[0] - o[0], l[2] - o[2]],
    h = Math.hypot(...c) || 1,
    g = [c[0] / h, c[1] / h],
    b = (m) => (m === "gauche" ? d : m === "droite" ? [-d[0], -d[1]] : m === "derriere" ? [-p[0], -p[1]] : p),
    M = s.deplacement;
  if (["derriere_lui", "lieu", "cachette"].includes(M?.vers)) {
    const m = qf(M, { pa: o, av: p, gauche: d, pb: l, rb: n.m.lire()[0].r }, r);
    m.introuvable
      ? ((s.introuvable = m.introuvable), (s.deplacement = null))
      : (s.deplacement = { dest: m.dest, ...(M.allure ? { allure: M.allure } : {}) });
  } else if (M?.vers) {
    const m = Math.max(0.3, Math.min(M.allure === "course" ? 10 : 4, +M.distance || 1)),
      S =
        M.vers === "adversaire"
          ? [l[0] - g[0] * 0.65, l[2] - g[1] * 0.65]
          : M.vers === "recul"
            ? [o[0] - g[0] * m, o[2] - g[1] * m]
            : M.vers === "avant"
              ? [o[0] + p[0] * m, o[2] + p[1] * m]
              : [o[0] + d[0] * m * (M.vers === "gauche" ? 1 : -1), o[2] + d[1] * m * (M.vers === "gauche" ? 1 : -1)];
    s.deplacement = { dest: S, ...(M.allure ? { allure: M.allure } : {}) };
  }
  const y = s.action;
  if (
    (y?.type === "projeter" && y.lieu && (s.action = { type: "projeter", point: uM(y, { pa: o, av: p, gauche: d, pb: l }, r) }),
    y?.type === "pouvoir" && !y.cible && y.direction)
  ) {
    const { direction: m, distance: S, ...C } = y,
      E = Math.max(0.5, Math.min(6, +S || 1.5)),
      A = b(m);
    s.action = { ...C, cible: { point: m === "derriere_lui" ? [l[0] + g[0], l[2] + g[1]] : [o[0] + A[0] * E, o[2] + A[1] * E] } };
  }
  if (y?.type === "projeter" && y.direction) {
    const m = Math.max(0.5, Math.min(4, +y.distance || 2)),
      S = b(y.direction);
    s.action = { type: "projeter", point: [l[0] + S[0] * m, l[2] + S[1] * m] };
  }
  if (y?.type === "lancerObjet" && !y.cible && y.direction) {
    const m = Math.max(1, Math.min(10, +y.distance || 4)),
      S = b(y.direction);
    s.action = { type: "lancerObjet", point: [o[0] + S[0] * m, o[2] + S[1] * m] };
  }
  if (y?.type === "sauter" && y.vers) {
    const m = pM(y, { pa: o, pb: l, av: p, gauche: d, uB: g, dB: h }, r);
    (m.introuvable && (s.introuvable = m.introuvable), (s.action = m.action));
  }
  if (y?.type === "ramasser" && y.objetType) {
    const m = i.map((E) => E.m.tenu?.objet).filter(Boolean),
      S = r.decor
        .filter((E) => !m.includes(E))
        .map((E) => {
          const A = r.lireObjet(E).p;
          return { o: E, d: Math.hypot(A[0] - o[0], A[2] - o[2]) };
        })
        .filter((E) => E.d < (E.o.type === y.objetType ? 12 : 4))
        .sort((E, A) => E.d - A.d),
      C = S.find((E) => E.o.type === y.objetType) || S[0];
    ((s.action = C ? { type: "ramasser", objet: r.entites.deObjet(C.o).id } : null), C || (s.introuvable = "aucun objet à moins de 4 m"));
  }
  return s;
}
function uM(e, { pa: t, av: n, gauche: r, pb: i }, s) {
  const a = qf({ vers: "lieu", lieu: e.lieu, cote: e.cote, brut: !0 }, { pa: i, av: n, gauche: r }, s);
  if (a.introuvable) return [i[0] + n[0] * 2, i[2] + n[1] * 2];
  const o = [a.dest[0] - i[0], a.dest[1] - i[2]],
    l = Math.hypot(...o) || 1,
    u = Math.min(4, l);
  return [i[0] + (o[0] / l) * u, i[2] + (o[1] / l) * u];
}
function pM(e, { pa: t, pb: n, av: r, gauche: i, uB: s, dB: a }, o) {
  const l = Math.max(0.4, Math.min(10, +e.distance || 1.5)),
    u = (d) => [t[0] + d[0] * l, t[2] + d[1] * l],
    f = { type: "sauter" };
  let p = !!e.elan;
  if (
    (e.vers === "adversaire"
      ? (f.point = [n[0] - s[0] * 0.75, n[2] - s[1] * 0.75])
      : e.vers === "par_dessus"
        ? ((f.point = [n[0] + s[0] * 1, n[2] + s[1] * 1]), (p ||= a > 1.6))
        : e.vers !== "haut" &&
          (f.point = u(e.vers === "gauche" ? i : e.vers === "droite" ? [-i[0], -i[1]] : e.vers === "derriere" ? [-r[0], -r[1]] : r)),
    f.point && Math.hypot(f.point[0] - t[0], f.point[1] - t[2]) > 5 && (p = !0),
    f.point)
  )
    for (const d of [0, 1]) f.point[d] = Math.max(-Vf, Math.min(Vf, f.point[d]));
  if (e.appui) {
    const d = (g) => {
        const b = [g.x - t[0], g.z - t[2]],
          M = Math.hypot(...b) || 1,
          y = (b[0] * i[0] + b[1] * i[1]) / M,
          m = (b[0] * r[0] + b[1] * r[1]) / M;
        return { gauche: y > 0.2, droite: y < -0.2, devant: m > 0.4, derriere: m < -0.4 }[e.cote] ?? !0;
      },
      c = Qp(o)
        .filter((g) => e.appui === "proche" || g.genre === e.appui)
        .map((g) => ({ s: g, d: Math.hypot(g.x - t[0], g.z - t[2]) }))
        .filter((g) => g.d > 1 && g.d < 12)
        .sort((g, b) => g.d - b.d),
      h = c.find((g) => d(g.s)) || c[0];
    if (!h) return { action: null, introuvable: "rien où prendre appui à moins de 12 m" };
    f.appui = [h.s.x, h.s.z];
  } else p && f.point && (f.elan = !0);
  return { action: f };
}
var Za = {
    tete: "tete",
    torse: "torse",
    ventre: "ventre",
    bassin: "bassin",
    bras_g: "bras_g",
    bras_d: "bras_d",
    main_g: "main_g",
    main_d: "main_d",
    jambe_g: "cuisse_g",
    jambe_d: "cuisse_d",
    avantbras_g: "avantbras_g",
    avantbras_d: "avantbras_d",
    tibia_g: "tibia_g",
    tibia_d: "tibia_d",
    pied_g: "pied_g",
    pied_d: "pied_d",
  },
  fM = (e) => ({
    vers: e.vers,
    ...(e.vers === "derriere_lui" ? {} : { lieu: ko.includes(e.lieu) ? e.lieu : e.vers === "cachette" ? "proche" : "pilier" }),
    ...(Ya.includes(e.cote) ? { cote: e.cote } : {}),
    ...(e.allure === "course" ? { allure: "course" } : {}),
  }),
  dM = (e) => ({
    type: "sauter",
    vers: W0.includes(e.vers) ? e.vers : "haut",
    distance: +e.distance || 1.5,
    ...(e.elan ? { elan: !0 } : {}),
    ...(J0.includes(e.appui) ? { appui: e.appui } : {}),
    ...(Ya.includes(e.cote) ? { cote: e.cote } : {}),
  });
function fw(e, t) {
  const n = {};
  (e.si === "toujours" && (n.si = "toujours"),
    e.deplacement?.vers &&
      X0.includes(e.deplacement.vers) &&
      (n.deplacement = ["derriere_lui", "lieu", "cachette"].includes(e.deplacement.vers)
        ? fM(e.deplacement)
        : { vers: e.deplacement.vers, distance: +e.deplacement.distance || 1, ...(e.deplacement.allure === "course" ? { allure: "course" } : {}) }));
  const r = e.action,
    i = (s) => Za[s] || "torse";
  if (r?.type === "frappe" || r?.type === "saisie") {
    const s = tM.frappe.includes(r.membre) ? r.membre : "main_d";
    ((n.action = {
      type: r.type,
      membre: r.type === "saisie" && s === "pied_d" ? "main_d" : s,
      cible: { perso: t, os: i(r.cible) },
      ...(r.type === "frappe" ? aM({ membre: s, style: r.style }) : {}),
      ...(r.course || e.deplacement?.allure === "course" ? { course: !0 } : {}),
    }),
      delete n.deplacement);
  } else if (r?.type === "projeter" && ko.includes(r.lieu))
    n.action = { type: "projeter", lieu: r.lieu, ...(Ya.includes(r.cote) ? { cote: r.cote } : {}) };
  else if (r?.type === "projeter")
    n.action = { type: "projeter", direction: Ya.includes(r.direction) ? r.direction : "devant", distance: +r.distance || 2 };
  else if (r?.type === "garde") n.action = { type: "garde", zone: ["torse", "parade"].includes(r.zone) ? r.zone : "tete" };
  else if (r?.type === "lacher") n.action = { type: "lacher" };
  else if (r?.type === "ramasser") n.action = { type: "ramasser", objetType: Q0.includes(r.objet) ? r.objet : "plus_proche" };
  else if (r?.type === "lancer")
    n.action =
      r.cible && Za[r.cible]
        ? { type: "lancerObjet", cible: { perso: t, os: i(r.cible) } }
        : { type: "lancerObjet", direction: Ya.includes(r.direction) ? r.direction : "devant", distance: +r.distance || 4 };
  else if (r?.type === "frapper_sol") n.action = { type: "frapperSol" };
  else if (r?.type === "mouvement") {
    const s = gesteSuite(r);
    s.length && ((n.action = { type: "mouvement", suite: s }), delete n.deplacement);
  } else if (r?.type === "sauter") n.action = dM(r);
  else if (r?.type === "esquiver")
    n.action = { type: "esquiver", direction: (r.dash ? Y0 : $0).includes(r.direction) ? r.direction : r.dash ? "avant" : "arriere", ...sM(r) };
  else if (r?.type === "pouvoir") {
    const s = nM.includes(r.forme) ? r.forme : "projectile";
    n.action = {
      type: "pouvoir",
      element: r.element,
      forme: s,
      puissance: Math.max(1, Math.min(5, Math.round(+r.puissance || 3))),
      nom: r.nom ? String(r.nom).slice(0, 40) : "",
      ...(!Za[r.cible] && [...Ya, "derriere_lui"].includes(r.direction)
        ? { direction: r.direction, distance: +r.distance || 1.5 }
        : { cible: { perso: t, os: ["mur", "pics"].includes(s) ? "bassin" : i(r.cible) } }),
    };
  }
  return n;
}
function dw(e, t, n, r, i = "boutons") {
  const s = {
      acteur: t.nom,
      origine: i,
      pose: e.pose.map((o) => o.slice()),
      deplacement: e.dest ? { dest: e.dest.slice(), ...(e.allure === "course" ? { allure: "course" } : {}) } : null,
      action: null,
      paroles: e.paroles || null,
    },
    a = e.action;
  if (a)
    if (a.type === "pouvoir") {
      const o = a.tech,
        l = o.cible?.perso
          ? { perso: o.cible.perso.nom, os: o.cible.perso.m.anatomie.idDe(o.cible.i) }
          : o.cible?.point
            ? { point: o.cible.point.slice() }
            : void 0;
      s.action = { type: "pouvoir", element: o.element, forme: o.forme, puissance: o.puissance, nom: o.nom || "", cible: l };
    } else
      ((s.action = { type: a.type }),
        a.membre !== void 0 && (s.action.membre = a.membre),
        a.iCible !== void 0 && (s.action.cible = { perso: n.nom, os: n.m.anatomie.idDe(a.iCible) }),
        a.point !== void 0 && (s.action.point = a.point.slice()),
        a.zone !== void 0 && (s.action.zone = a.zone),
        a.direction !== void 0 && (s.action.direction = a.direction),
        a.elan && (s.action.elan = !0),
        a.appui && (s.action.appui = a.appui.slice()),
        a.suite && (s.action.suite = JSON.parse(JSON.stringify(a.suite))),
        e.allure === "course" && ["frappe", "saisie", "ramasser"].includes(a.type) && (s.action.course = !0),
        a.objet && (s.action.objet = r.entites.deObjet(a.objet)?.id));
  return (
    e.suite?.length &&
      ((s.etapes = [{ deplacement: s.deplacement, action: s.action }, ...e.suite.map((o) => JSON.parse(JSON.stringify(o)))]),
      delete s.deplacement,
      delete s.action),
    s
  );
}
var hw = {
    terminee: "accomplie",
    reussie: "accomplie",
    immediate: "accomplie",
    manquee: "echouee",
    incapable: "interrompue",
    desequilibre: "interrompue",
    "objet perdu": "interrompue",
    "prise perdue": "interrompue",
    remplacee: "remplacee",
    refusee: "refusee",
  },
  mw = { arrivee: "accomplie", bloquee: "echouee", chute: "interrompue", arretee: "remplacee", remplacee: "remplacee" },
  vw = { lance: "accomplie", interrompu: "interrompue", refuse: "refusee" },
  hM = (e, t) => (t.os !== void 0 ? e.m.anatomie.indice(t.os) : t.partie),
  gw = (e) => (e.startsWith("impossible") ? "impossible" : hw[e] || "accomplie");
function bw(e, t, n, r) {
  const i = e.evenements,
    s = new Map(),
    a = (C) => t.find((E) => E.nom === C),
    o = () => ({ persos: t.map((C) => C.nom), objets: e.entites.lister("decor").map((C) => C.id) });
  function l(C, E, A = {}) {
    return (
      s.delete(C.id),
      (C.resultat = E),
      i.publier("intention.fin", {
        source: { genre: "perso", nom: C.acteur },
        cause: C.id,
        donnees: { resultat: E, composantes: { ...C.composantes }, duree: e.temps - C.t, ...A },
      }),
      E
    );
  }
  function u(C) {
    if (Object.keys(C.attente).length) return null;
    const E = C.composantes,
      A = E.action ? gw(E.action) : E.pouvoir ? vw[E.pouvoir.split(" ")[0]] || "refusee" : (E.marche && mw[E.marche]) || "accomplie";
    return l(C, A);
  }
  i.abonner(["action.fin", "marche.fin", "pouvoir.lance", "pouvoir.interrompu"], (C) => {
    for (const E of [...s.values()]) {
      const A = E.attente;
      if (C.type === "action.fin" && C.cause === A.action) ((E.composantes.action = C.donnees.raison), delete A.action);
      else if (C.type === "marche.fin" && C.cause === A.marche) ((E.composantes.marche = C.donnees.raison), delete A.marche);
      else if ((C.type === "pouvoir.lance" || C.type === "pouvoir.interrompu") && C.cause === A.pouvoir)
        ((E.composantes.pouvoir = C.type === "pouvoir.lance" ? "lance" : "interrompu"), (E.composantes.pouvoirLance = C.id), delete A.pouvoir);
      else continue;
      u(E);
    }
  });
  const f = new Map(),
    p = [];
  function d(C, E) {
    f.has(C.id) &&
      (f.delete(C.id),
      i.publier("intention.fin", {
        source: { genre: "perso", nom: C.acteur },
        cause: C.id,
        donnees: {
          resultat: E,
          etapes: C.resultats.slice(),
          etapesJouees: C.resultats.length,
          etapesPrevues: C.it.etapes.length,
          duree: e.temps - C.t,
        },
      }));
  }
  function c(C, E = "remplacee") {
    for (const A of [...f.values()]) (!C || A.acteur === C) && d(A, E);
  }
  function h(C) {
    const E = a(C.acteur),
      A = t.find((w) => w !== E),
      D = pw(C.it.etapes[C.k], E, A, e, t);
    if (D.introuvable) return (C.resultats.push("impossible"), d(C, "impossible"));
    const v = { acteur: C.acteur, origine: C.it.origine ?? "script", action: D.action ?? null };
    (C.k === 0 && C.it.pose && (v.pose = C.it.pose),
      D.deplacement !== void 0 && (v.deplacement = D.deplacement),
      C.k === 0 && C.it.paroles && (v.paroles = C.it.paroles));
    const L = M(v, { sequence: C.id, etape: C.k });
    ((C.courante = L.id), L.resultat && p.push([C, L.resultat]));
  }
  (i.abonner("intention.fin", (C) => {
    for (const E of f.values()) C.cause === E.courante && p.push([E, C.donnees.resultat]);
  }),
    e.avant.push(() => {
      for (const [C, E] of p.splice(0)) {
        if (!f.has(C.id)) continue;
        (C.resultats.push(E), (C.courante = null));
        const A = C.it.etapes[C.k + 1],
          D = a(C.acteur);
        if (!A) {
          d(C, E);
          continue;
        }
        if (D.incapable) {
          d(C, "interrompue");
          continue;
        }
        if (E !== "accomplie" && A.si !== "toujours") {
          d(C, E);
          continue;
        }
        (C.k++, h(C));
      }
    }));
  function g(C) {
    const E = i.publier("intention.recue", {
        source: { genre: "perso", nom: C.acteur ?? null },
        donnees: { intention: JSON.parse(JSON.stringify(C)), enchainement: !0 },
      }),
      A = { id: E.id, acteur: C.acteur ?? null, t: e.temps, attente: {}, composantes: {} },
      D = lM(C, o());
    if (!D.ok) return { id: E.id, ok: !1, resultat: l(A, "invalide", { erreurs: D.erreurs }), erreurs: D.erreurs };
    const v = a(C.acteur);
    if (v.incapable)
      return { id: E.id, ok: !1, resultat: l(A, "refusee"), erreurs: [{ champ: "acteur", code: "incapable", message: v.nom + " ne peut pas agir" }] };
    c(C.acteur);
    const L = { id: E.id, acteur: C.acteur, it: JSON.parse(JSON.stringify(C)), k: 0, resultats: [], courante: null, t: e.temps };
    return (f.set(L.id, L), h(L), { id: E.id, ok: !0, resultat: f.has(L.id) ? null : "impossible", erreurs: [] });
  }
  function b(C) {
    return C && typeof C == "object" && C.etapes !== void 0 ? g(C) : (C?.acteur && c(C.acteur), M(C));
  }
  function M(C, E = null) {
    const A = i.publier("intention.recue", {
        source: { genre: "perso", nom: C?.acteur ?? null },
        donnees: { intention: JSON.parse(JSON.stringify(C ?? null)), ...(E || {}) },
      }),
      D = { id: A.id, acteur: C?.acteur ?? null, t: e.temps, attente: {}, composantes: {} },
      v = lM(C, o());
    if (!v.ok) return { id: A.id, ok: !1, resultat: l(D, "invalide", { erreurs: v.erreurs }), erreurs: v.erreurs };
    const L = a(C.acteur),
      w = t.find((T) => T !== L);
    if (L.incapable)
      return (
        (D.composantes.etat = "incapable"),
        { id: A.id, ok: !1, resultat: l(D, "refusee"), erreurs: [{ champ: "acteur", code: "incapable", message: L.nom + " ne peut pas agir" }] }
      );
    s.set(D.id, D);
    const R = i.stats().dernierId,
      I = e.mouvement?.contexte("intention", D.id);
    (C.deplacement && n.cederJambes?.(L.m),
      C.pose && L.m.viserPose(C.pose),
      C.deplacement !== void 0 &&
        (C.deplacement ? L.m.allerVers(...C.deplacement.dest, { course: C.deplacement.allure === "course" }) : L.m.arreter()));
    const _ = C.action;
    if (_?.type === "pouvoir") {
      const T = _.cible.point ? { point: _.cible.point.slice() } : { perso: a(_.cible.perso), i: hM(a(_.cible.perso), _.cible) };
      r.lancer(L, { element: _.element, forme: _.forme, puissance: _.puissance, nom: _.nom ?? "", cible: T });
    } else if (_) {
      const T = { type: _.type };
      (_.membre !== void 0 && (T.membre = _.membre),
        _.cible !== void 0 && (T.iCible = hM(a(_.cible.perso), _.cible)),
        _.point !== void 0 && (T.point = _.point.slice()),
        _.zone !== void 0 && (T.zone = _.zone),
        _.suite !== void 0 && (T.suite = k0(_.suite).suite),
        _.direction !== void 0 && (T.direction = _.direction),
        _.elan && (T.elan = !0),
        _.dash && ((T.dash = !0), _.distance !== void 0 && (T.distance = _.distance)),
        _.style !== void 0 && (T.style = _.style),
        _.buste && (T.buste = !0),
        _.course && (T.course = !0),
        _.appui !== void 0 && (T.appui = _.appui.slice()),
        _.objet !== void 0 && (T.objet = e.entites.get(_.objet).objet),
        n.lancer(L.m, T, L.nom, w.m, w.nom));
    }
    e.mouvement?.restaurer(I);
    const P = i.consulter({ depuisId: R }),
      z = (T) => P.find((O) => O.type === "action.fin" && O.cause === T);
    for (const T of P)
      if (T.source?.nom === L.nom || T.source?.perso === L.nom)
        if (T.type === "marche.debut") D.attente.marche = T.id;
        else if (T.type === "action.debut") {
          const N = z(T.id);
          N ? (D.composantes.action = N.donnees.raison) : (D.attente.action = T.id);
        } else
          T.type === "action.refusee"
            ? (D.composantes.action = "refusee")
            : T.type === "pouvoir.incantation"
              ? (D.attente.pouvoir = T.id)
              : T.type === "pouvoir.refuse" && (D.composantes.pouvoir = "refuse " + T.donnees.raison);
    D.attente.marche &&
      P.some((T) => T.type === "marche.fin" && T.cause === D.attente.marche) &&
      ((D.composantes.marche = P.find((T) => T.type === "marche.fin" && T.cause === D.attente.marche).donnees.raison), delete D.attente.marche);
    const x = u(D);
    return { id: A.id, ok: !0, resultat: x, erreurs: [] };
  }
  return {
    executer: b,
    enCours: (C) =>
      [...s.values()]
        .filter((E) => !C || E.acteur === C)
        .map((E) => ({ id: E.id, acteur: E.acteur, attente: { ...E.attente }, composantes: { ...E.composantes } })),
    enchainements: (C) =>
      [...f.values()]
        .filter((E) => !C || E.acteur === C)
        .map((E) => ({ id: E.id, acteur: E.acteur, etape: E.k, etapes: E.it.etapes.length, resultats: E.resultats.slice() })),
    annuler: (C = null) => c(C, "interrompue"),
  };
}
var mM = (110 * Math.PI) / 180,
  Mw = 12,
  Wi = (e, t = 2) => Math.round(e * Pt(10, t)) / Pt(10, t);
function _w(e, t) {
  const n = (c) => c.nom,
    r = (c) => t.find((h) => h.nom === c),
    i = (c, h) => c.m.lire()[c.m.anatomie.indice(h)],
    s = (c) => i(c, "tete");
  function a(c, h) {
    const g = s(c),
      b = U.tourner(g.r, [0, 0, 1]),
      M = Math.atan2(b[0], b[2]),
      y = h[0] - g.p[0],
      m = h[2] - g.p[2],
      S = Math.hypot(y, m);
    let C = Math.atan2(y, m) - M;
    C = Math.atan2(Math.sin(C), Math.cos(C));
    const E = Math.abs(C) < Math.PI / 6 ? "devant" : Math.abs(C) > (5 * Math.PI) / 6 ? "derriere" : C > 0 ? "gauche" : "droite";
    return { distance: Wi(S), direction: E, angle: Wi((C * 180) / Math.PI, 0), hauteur: Wi(h[1]) };
  }
  function o(c, h, g = null) {
    if (e.structures.length && e.rayon(c, h) !== null) return !0;
    for (const b of e.murs) {
      if (b === g) continue;
      const M = e.lireMur(b),
        y = U.inv(b.rot);
      for (let m = 1; m < 16; m++) {
        const S = [0, 1, 2].map((E) => c[E] + ((h[E] - c[E]) * m) / 16),
          C = U.tourner(y, [S[0] - M[0], S[1] - M[1], S[2] - M[2]]);
        if (Math.abs(C[0]) < b.demi[0] && Math.abs(C[1]) < b.demi[1] && Math.abs(C[2]) < b.demi[2] + 0.02) return !0;
      }
    }
    return !1;
  }
  function l(c, h, g = null) {
    const b = a(c, h);
    return (Math.abs(b.angle) * Math.PI) / 180 > mM ? !1 : !o(s(c).p, h, g);
  }
  function u(c) {
    return {
      debout: !!c.m.debout,
      au_sol: !c.m.debout,
      sonne: c.ko > 0 || c.etourdi > 0,
      ko: c.ko > 0,
      plie_en_deux: c.souffle > 0,
      tient: c.m.tenu?.autre ? "un adversaire" : c.m.tenu?.objet ? c.m.tenu.objet.label || "un objet" : null,
      marche: !!c.m.marche,
    };
  }
  function f(c) {
    const h = r(c);
    if (!h) return { erreur: "personnage inconnu" };
    const g = { observateur: c, t: Wi(e.temps, 2), personnages: [], objets: [], murs: [] };
    for (const b of t) {
      if (b === h) continue;
      const M = i(b, "torse").p;
      l(h, M) || l(h, i(b, "tete").p) ? g.personnages.push({ nom: n(b), ...a(h, M), ...u(b) }) : g.personnages.push({ nom: n(b), visible: !1 });
    }
    for (const b of e.decor) {
      const M = e.entites.deObjet(b),
        y = e.lireObjet(b).p,
        m = a(h, y);
      m.distance > 8 ||
        !l(h, y) ||
        g.objets.push({ id: M?.id, nom: b.label || b.nom, masse: b.masse, ...m, tenu_par: t.find((S) => S.m.tenu?.objet === b)?.nom || null });
    }
    (g.objets.sort((b, M) => b.distance - M.distance), (g.objets = g.objets.slice(0, 8)));
    for (const b of e.murs) {
      const M = e.lireMur(b);
      l(h, M, b) && g.murs.push({ ...a(h, M), largeur: Wi(b.demi[0] * 2), hauteur_mur: Wi(b.demi[1] * 2) });
    }
    return g;
  }
  function p(c, h = c) {
    const g = r(c);
    if (!g) return { erreur: "personnage inconnu" };
    if (c !== h) {
      const b = r(h);
      return b && l(b, i(g, "torse").p) ? { nom: c, ...u(g) } : { nom: c, visible: !1 };
    }
    return {
      nom: c,
      endurance: Wi(g.endurance, 0),
      mana: Wi(g.mana, 0),
      debout: !!g.m.debout,
      incapable: !!g.incapable,
      ko: Wi(g.ko, 1),
      etourdi: Wi(g.etourdi, 1),
      souffle_coupe: Wi(g.souffle, 1),
      brulure: Wi(g.brulure || 0, 1),
      zones_blessees: Object.fromEntries(
        Object.entries(g.zones)
          .filter(([, b]) => b > 0)
          .map(([b, M]) => [b, Wi(M, 0)]),
      ),
      tient: g.m.tenu?.autre
        ? { genre: "adversaire", nom: t.find((b) => b.m === g.m.tenu.autre)?.nom, partie: g.m.tenu.autre.anatomie.idDe(g.m.tenu.iPartie) }
        : g.m.tenu?.objet
          ? { genre: "objet", nom: g.m.tenu.objet.label, masse: g.m.tenu.objet.masse }
          : null,
      en_marche: !!g.m.marche,
    };
  }
  function d(c, h) {
    const g = r(c);
    if (!g) return !1;
    const b = [h.source?.nom, h.source?.perso, h.cible?.nom, h.cible?.perso].filter(Boolean);
    if (b.includes(c)) return !0;
    const M = h.donnees?.point;
    if (M && M.length === 3) return l(g, M) || a(g, M).distance < Mw;
    const y = r(b[0]);
    return y ? l(g, i(y, "torse").p) : !1;
  }
  return { voir: f, etat: p, percoit: d, voitPoint: l, relatif: a, masque: o };
}
var yw = {
    accomplie: "réussie",
    echouee: "manquée",
    interrompue: "interrompue",
    remplacee: "remplacée par une autre",
    impossible: "impossible",
    refusee: "refusée",
    invalide: "invalide",
  },
  $l = (e, t = 1) => Math.round(e * Pt(10, t)) / Pt(10, t);
function xw(e) {
  if (!e) return "rien";
  const t = e.action,
    n = [];
  if ((e.deplacement?.dest && n.push(e.deplacement.allure === "course" ? "courir" : "se déplacer"), t)) {
    const r = t.cible?.perso ? " " + (t.cible.os || ml("n16").idDe(t.cible.partie) || "partie " + t.cible.partie) + " de " + t.cible.perso : "";
    n.push(
      {
        frappe: "frapper (" + t.membre + ")" + r,
        saisie: "saisir" + r,
        projeter: "projeter l'adversaire",
        garde: "se mettre en garde",
        lacher: "lâcher prise",
        ramasser: "ramasser un objet",
        lancerObjet: "lancer l'objet tenu" + r,
        frapperSol: "frapper le sol",
        sauter: t.appui ? "sauter en prenant appui" : t.elan ? "sauter avec élan" : "sauter",
        esquiver: t.direction === "bas" ? "se baisser" : "esquiver (" + t.direction + ")",
        pouvoir: "lancer " + (t.nom || t.element + " (" + t.forme + ")") + " puissance " + t.puissance,
      }[t.type] || t.type,
    );
  }
  return (n.length || n.push(e.pose ? "prendre une pose" : "rien"), n.join(", "));
}
function Sw(e, t, n) {
  const r = e.evenements;
  function i(o, { depuisId: l } = {}) {
    const u = r.consulter({ type: "intention.recue", filtre: (c) => c.source?.nom === o }),
      f = l ?? (u.length ? u.at(-1).id - 1 : 0),
      p = r.consulter({ depuisId: f }),
      d = {
        personnage: o,
        depuis: p.length ? $l(p[0].t, 2) : $l(e.temps, 2),
        jusqu_a: $l(e.temps, 2),
        mes_intentions: [],
        blessures_infligees: [],
        blessures_subies: [],
        etats: [],
        adversaire: [],
        autres: [],
      };
    for (const c of p)
      if (c.type === "intention.recue" && c.source?.nom === o) {
        const h = r.consulter({ type: "intention.fin", filtre: (g) => g.cause === c.id })[0];
        d.mes_intentions.push({
          voulue: xw(c.donnees.intention),
          resultat: h ? yw[h.donnees.resultat] || h.donnees.resultat : "en cours",
          details: h?.donnees.composantes || null,
        });
      } else if (c.type === "blessure") {
        const h = { cible: c.cible.nom, zone: c.cible.zone, degats: $l(c.donnees.degats, 0), effet: c.donnees.effet || null, par: c.source.label };
        c.cible.nom === o
          ? d.blessures_subies.push(h)
          : c.source.nom === o
            ? d.blessures_infligees.push(h)
            : n.percoit(o, c) && d.autres.push({ genre: "blessure", ...h });
      } else if (c.type === "etat.incapable" || c.type === "etat.retabli")
        (c.cible.nom === o || n.percoit(o, c)) &&
          d.etats.push({
            perso: c.cible.nom,
            etat:
              c.type === "etat.incapable"
                ? c.donnees.ko > 0
                  ? "K.O."
                  : c.donnees.souffle > 0
                    ? "souffle coupé"
                    : "étourdi"
                : "peut agir de nouveau",
            t: $l(c.t, 2),
          });
      else if (["action.debut", "pouvoir.lance", "prise", "objet.lance", "mur.cree"].includes(c.type)) {
        const h = c.source?.nom || c.source?.perso;
        h &&
          h !== o &&
          n.percoit(o, c) &&
          d.adversaire.push({
            t: $l(c.t, 2),
            geste:
              c.type === "action.debut"
                ? c.donnees.type
                : c.type === "pouvoir.lance"
                  ? "pouvoir " + c.donnees.element + " (" + c.donnees.forme + ")"
                  : c.type,
            cible: c.cible?.nomPartie ? c.cible.nomPartie + " de " + c.cible.nom : c.cible?.perso ? c.cible.nom + " de " + c.cible.perso : null,
          });
      }
    return ((d.texte = s(d)), d);
  }
  function s(o) {
    const l = [];
    for (const u of o.mes_intentions) l.push(`Dernière intention de ${o.personnage} : ${u.voulue} → ${u.resultat}.`);
    return (
      o.blessures_infligees.length &&
        l.push(
          "Coups portés : " +
            o.blessures_infligees
              .map((u) => `${u.zone} de ${u.cible} (${u.degats} dégâts${u.effet ? ", " + u.effet.replace(/\.$/, "") : ""})`)
              .join(" ; ") +
            ".",
        ),
      o.blessures_subies.length &&
        l.push(
          "Coups reçus : " +
            o.blessures_subies
              .map((u) => `${u.zone} par ${u.par} (${u.degats} dégâts${u.effet ? ", " + u.effet.replace(/\.$/, "") : ""})`)
              .join(" ; ") +
            ".",
        ),
      o.adversaire.length &&
        l.push(
          "Gestes vus de l'adversaire : " +
            o.adversaire
              .slice(-6)
              .map((u) => u.geste + (u.cible ? " vers " + u.cible : ""))
              .join(", ") +
            ".",
        ),
      o.etats.length && l.push("États : " + o.etats.map((u) => `${u.perso} ${u.etat}`).join(", ") + "."),
      l.join(" ") || "Rien de notable depuis le dernier tour."
    );
  }
  function a(o) {
    const l = { type: "object", properties: {} };
    return [
      {
        name: "voir_scene",
        description:
          "Ce que voit maintenant le personnage joué : adversaire (distance en mètres, direction devant/gauche/droite/derriere, debout ou au sol, sonné, ce qu'il tient), objets proches ramassables, murs de terre.",
        inputSchema: l,
        execute: () => n.voir(o),
      },
      {
        name: "etat_personnage",
        description:
          "État détaillé du personnage joué (endurance, mana, blessures par zone, ce qu'il tient). Avec un autre nom : seulement ce qui se voit de ce personnage.",
        inputSchema: { type: "object", properties: { nom: { type: "string", description: "nom du personnage ; vide = le personnage joué" } } },
        execute: (u = {}) => n.etat(u.nom || o, o),
      },
      {
        name: "compte_rendu",
        description:
          "Détail de ce qui s'est passé depuis le dernier tour du personnage joué : résultat de sa dernière intention, coups portés et reçus, gestes vus de l'adversaire, états.",
        inputSchema: l,
        execute: () => {
          const u = i(o);
          return (delete u.texte, u);
        },
      },
    ];
  }
  return { compteRendu: i, outilsPour: a };
}
var Yl = (e, t, n) => Math.max(t, Math.min(n, e)),
  Ja = {
    soutiens: {
      muscles: { plafond: 1, prix: 0.012, garde: 0.6 },
      ancre: { plafond: 1500, prix: 0.0012 },
      surface: { plafond: 2600, prix: 0.0016 },
      stabilite: { plafond: 320, prix: 0.02 },
      protection: { plafond: 60, prix: 0.25 },
      hisse: { plafond: 520, prix: 0.004 },
    },
    debit: 5,
    tendons: 0.6,
    usure: 1.2,
    contrecoup: { duree: 3, force: 0.65 },
  };
function vM(e, { reserve: t, maitrise: n = 1, blesser: r = () => {}, dire: i = () => {} }) {
  const s = {},
    a = {},
    o = {},
    l = Ja.soutiens;
  let u = 0,
    f = 1,
    p = 0;
  const d = (g, b) => {
      b > 0 && ((u += b), (o[g] = (o[g] ?? 0) + b));
    },
    c = (g) => (p <= 0 && t.lire() > 0 && s[g] ? s[g] : null),
    h = {
      demander(g, b) {
        if (!l[g]) throw new Error("soutien inconnu : " + g);
        b ? (s[g] = b) : delete s[g];
      },
      arreter() {
        for (const g of Object.keys(s)) delete s[g];
      },
      plafondSurface: l.surface.plafond,
      get actifs() {
        return Object.keys(s).filter((g) => c(g));
      },
      get tremble() {
        return p;
      },
      get bilan() {
        return { ...o };
      },
      get debit() {
        return u;
      },
      get part() {
        return f;
      },
      muscle(g) {
        const b = c("muscles"),
          M = p > 0 ? Ja.contrecoup.force : 1;
        return !b || (b.zones && !b.zones.includes(e.anatomie.idDe(g))) ? M : M * (1 + f * Yl(b.gain, 0, l.muscles.plafond));
      },
      ancre() {
        const g = c("ancre");
        return g ? f * Yl(g.force, 0, l.ancre.plafond) : 0;
      },
      surface(g, b) {
        const M = c("surface");
        return M ? M.hauteur(g, b) : null;
      },
      stabilise() {
        const g = c("stabilite");
        return g ? f * Yl(g.couple, 0, l.stabilite.plafond) : 0;
      },
      protege(g) {
        const b = c("protection");
        if (!b || g <= 0) return 0;
        const M = Math.min(g, Yl(b.joules, 0, l.protection.plafond) * f, t.lire() / l.protection.prix);
        return (d("protection", M * l.protection.prix), M);
      },
      compter(g, b) {
        d(g, b * l[g].prix);
      },
      avancer(g) {
        p > 0 && (p -= g);
        const b = c("muscles");
        if (b) {
          const S = f * Yl(b.gain, 0, l.muscles.plafond),
            C = e.travailMusculaire?.() ?? 0;
          if ((d("muscles", ((C * S) / (1 + S)) * l.muscles.prix + l.muscles.garde * S * g), S > Ja.tendons))
            for (const E of e.musclesABout?.() ?? [])
              (!b.zones || b.zones.includes(e.anatomie.idDe(E))) && r(E, ((Ja.usure * (S - Ja.tendons)) / (1 - Ja.tendons)) * g);
        }
        const M = Ja.debit * n * g,
          y = u;
        ((u = 0), y > 0 && t.prendre(y / Math.max(0.4, n)));
        const m = y > 0 ? Yl((M * f) / y, 0.1, 1) : 1;
        ((f = m < f ? m : Math.min(m, f + 1.5 * g)),
          t.lire() <= 0 &&
            Object.keys(s).length &&
            p <= 0 &&
            (h.arreter(), (p = Ja.contrecoup.duree), (f = 1), i(e.nom + " a vidé son énergie : ses forces le lâchent.")));
      },
    };
  return h;
}
function Ew(e, { dire: t = () => {} } = {}) {
  return (e.m.energie ??= vM(e.m, {
    maitrise: e.stats.mana / 6,
    reserve: {
      lire: () => e.mana,
      prendre: (n) => {
        e.mana = Math.max(0, e.mana - n);
      },
    },
    dire: t,
    blesser: (n, r) => {
      const i = e.m.anatomie.zoneDe(n);
      e.zones[i] = Math.min(100, e.zones[i] + r);
    },
  }));
}
var ww = 1;
function K0(e, t) {
  const { monde: n, persos: r, orchestrateur: i, blessures: s, pouvoirs: a } = t,
    o = e.donnees || {},
    l = (u) => r.find((f) => f.nom === u);
  if (e.type === "intention") return i.executer(o.intention);
  if (e.type === "pousser") return l(o.perso)?.m.pousser(o.partie, o.impulsion);
  if (e.type === "boule") return n.lancerBoule(o.depart, o.vitesse, o.rayon, o.masse);
  if (e.type === "relever") {
    for (const u of r) (u.m.arreter(), u.m.relever(), s.soigner(u));
    (n.remettreDecor(), a.effacer(), i.annuler(), t.issue?.recommencer(), t.chronique?.recommencer());
    return;
  }
  if (e.type === "endurance") {
    const u = l(o.perso);
    u && (u.endurance = o.valeur);
    return;
  }
  if (e.type === "energie") {
    const u = l(o.perso);
    u && Ew(u, { dire: t.dire }).demander(o.soutien, o.valeur && o.soutien === "surface" ? { hauteur: () => o.valeur.y } : o.valeur);
    return;
  }
  if (e.type === "abandonner") return t.issue?.abandonner(o.perso) ?? !1;
  throw new Error("commande inconnue : " + e.type);
}
function Fu(e) {
  let t = 2166136261;
  const n = (r) => {
    const i = new Float64Array([r]),
      s = new Uint32Array(i.buffer);
    for (const a of s) ((t ^= a), (t = Math.imul(t, 16777619) >>> 0));
  };
  for (const r of e.entites.lister())
    for (const i of r.corps) {
      const s = i.GetPosition(),
        a = i.GetRotation(),
        o = i.GetLinearVelocity();
      (n(s.GetX()), n(s.GetY()), n(s.GetZ()), n(a.GetX()), n(a.GetY()), n(a.GetZ()), n(a.GetW()), n(o.GetX()), n(o.GetY()), n(o.GetZ()));
    }
  return t.toString(16).padStart(8, "0");
}
function Aw(e, { config: t = {}, tousLes: n = 60 } = {}) {
  const { monde: r } = e,
    i = { version: ww, graine: r.graine, config: t, commandes: [], empreintes: [] };
  r.apres.push(() => {
    r.nPas % n === 0 && i.empreintes.push([r.nPas, Fu(r)]);
  });
  function s(o, l = {}) {
    const u = { pas: r.nPas, type: o, donnees: JSON.parse(JSON.stringify(l)) };
    return (i.commandes.push(u), K0(u, e));
  }
  return {
    commande: s,
    suite: (o, l) => JSON.parse(JSON.stringify({ commandes: i.commandes.slice(o), empreintes: i.empreintes.slice(l), pas: r.nPas })),
    journal: () => JSON.parse(JSON.stringify({ ...i, finPas: r.nPas })),
  };
}
function Tw(e, t, { tousLes: n = 2, minutes: r = 6, aspect: i = null, mines: s = null } = {}) {
  const a = Math.ceil((r * 60 * 60) / n),
    o = [],
    l = [],
    u = e.evenements.lecteur(["blessure", "effet"]);
  let f = !0;
  const p = (m, S, C) => {
    const E = C.GetPosition(),
      A = C.GetRotation();
    ((m[S] = E.GetX()),
      (m[S + 1] = E.GetY()),
      (m[S + 2] = E.GetZ()),
      (m[S + 3] = A.GetX()),
      (m[S + 4] = A.GetY()),
      (m[S + 5] = A.GetZ()),
      (m[S + 6] = A.GetW()));
  };
  function d() {
    const m = [...t.flatMap((E) => E.m.corps), ...e.decor.map((E) => E.corps)],
      S = new Float32Array(m.length * 7);
    m.forEach((E, A) => p(S, A * 7, E));
    const C = [];
    for (const E of e.entites.lister()) {
      if (!["boule", "projectile", "mur"].includes(E.genre)) continue;
      const A = new Float32Array(7);
      (p(A, 0, E.corps[0]),
        C.push({
          id: E.id,
          genre: E.genre,
          p: [A[0], A[1], A[2]],
          r: [A[3], A[4], A[5], A[6]],
          rayon: E.objet?.rayon,
          demi: E.objet?.demi,
          element: E.objet?.element,
        }));
    }
    (o.push({
      t: e.temps,
      pas: e.nPas,
      fixes: S,
      autres: C,
      aspect: i?.() ?? null,
      mines: s?.() ?? null,
      mains: t.map((E) => (E.m.mains ? [E.m.mains.g.config, E.m.mains.d.config] : null)),
      signes: t.map(signesDe),
    }),
      o.length > a && o.shift());
  }
  e.apres.push(() => {
    for (const m of u.lire())
      l.push({
        t: m.t,
        genre: m.type === "blessure" ? "eclat" : m.donnees.genre,
        point: m.donnees.point,
        force: m.type === "blessure" ? m.donnees.impulsion : m.donnees.force,
        element: m.donnees.element,
        ...(m.donnees.qui ? { qui: m.donnees.qui, vers: m.donnees.vers } : {}),
      });
    for (; l.length && o.length && l[0].t < o[0].t;) l.shift();
    f && e.nPas % n === 0 && d();
  });
  function c(m) {
    if (!o.length) return null;
    let S = 0,
      C = o.length - 1;
    if (m <= o[0].t) return o[0];
    for (; S < C;) {
      const E = (S + C + 1) >> 1;
      o[E].t <= m ? (S = E) : (C = E - 1);
    }
    return o[S];
  }
  const h = (m) => o[o.indexOf(m) + 1] ?? null;
  function g(m, S) {
    for (let C = 0; C < m.fixes.length / 7; C++) {
      const E = C * 7,
        A = m.fixes;
      S(C, [A[E], A[E + 1], A[E + 2]], [A[E + 3], A[E + 4], A[E + 5], A[E + 6]]);
    }
  }
  return {
    imageA: c,
    imageApres: h,
    lireImage: g,
    effetsEntre: (m, S) => l.filter((C) => C.t > m && C.t <= S),
    bornes: () => (o.length ? { debut: o[0].t, fin: o.at(-1).t, images: o.length } : null),
    memoire: () => o.reduce((m, S) => m + S.fixes.byteLength + S.autres.length * 80, 0),
    suspendre: () => {
      f = !1;
    },
    reprendre: () => {
      f = !0;
    },
    vider: () => {
      ((o.length = 0), (l.length = 0));
    },
  };
}
var Pw = ["tete", "torse", "ventre"],
  Rw = 100,
  Cw = { tete: "à la tête", torse: "à la poitrine", ventre: "au ventre" },
  gM = (e) => Pw.find((t) => e.zones[t] >= Rw) ?? null;
function Lw(e, t, { actif: n = !1, dire: r = () => {} } = {}) {
  let i = null;
  const s = t.map(() => 0),
    a = (l) => t.find((u) => u !== l);
  function o(l, u, f = null) {
    return i || !n
      ? !1
      : ((i = { raison: l, vaincu: u?.nom ?? null, vainqueur: u ? a(u).nom : null, t: e.temps, ...(f ? { zone: f } : {}) }),
        r(
          u
            ? i.vainqueur + " gagne : " + (l === "abandon" ? u.nom + " abandonne." : u.nom + " est mort, blessé " + Cw[f] + ".")
            : "Les deux combattants sont morts : personne ne gagne.",
        ),
        e.evenements.publier("duel.fin", {
          source: u ? { genre: "perso", nom: i.vainqueur } : null,
          cible: u ? { genre: "perso", nom: u.nom } : null,
          donnees: { ...i },
        }),
        !0);
  }
  return (
    n &&
      e.apres.push((l) => {
        if (
          (t.forEach((f, p) => {
            s[p] = f.ko > 0 ? s[p] + l : 0;
          }),
          i)
        )
          return;
        const u = t.filter(gM);
        if (u.length) {
          u.length > 1 ? o("double_mort", null) : o("mort", u[0], gM(u[0]));
          for (const f of u) f.ko = Math.max(f.ko, 3600);
        }
      }),
    {
      get fini() {
        return !!i;
      },
      get resultat() {
        return i && { ...i };
      },
      get raison() {
        return i?.raison ?? null;
      },
      get vaincu() {
        return i?.vaincu ?? null;
      },
      get vainqueur() {
        return i?.vainqueur ?? null;
      },
      compte: (l) => s[t.findIndex((u) => u.nom === l)] ?? 0,
      abandonner: (l) =>
        o(
          "abandon",
          t.find((u) => u.nom === l),
        ),
      recommencer() {
        ((i = null), s.fill(0));
      },
    }
  );
}
var bM = { course: 7, marche: 2.5 },
  Iw = 4,
  Dw = 2,
  Nw = 6,
  Ow = 3,
  Uw = (e, t, n) => Math.max(t, Math.min(n, e)),
  Fw = [
    "devant lui",
    "devant lui, à gauche",
    "à sa gauche",
    "derrière lui, à gauche",
    "derrière lui",
    "derrière lui, à droite",
    "à sa droite",
    "devant lui, à droite",
  ];
function MM(e, t = "vue") {
  const n = t === "contact" ? 0 : Uw(0.2 - 0.015 * e.stats.observation, 0.04, 0.2) * (t === "ouie" ? 1.6 : 1);
  return (e.m.reflexes + n) * (1 + 0.5 * (1 - e.endurance / 100));
}
function zw(e, t, n, { actif: r = !1, actions: i = null, pouvoirs: s = null } = {}) {
  const a = e.evenements,
    o = t.map(() => ({ voit: !0, dernier: null, alertes: [], ignore: 0, laisse: 0, bas: 0 })),
    l = (M) => t.findIndex((y) => y.nom === M),
    u = (M) => M.m.lire()[0].p;
  function f(M) {
    const y = M.m,
      m = i?.enCours(y),
      S = y.mouv?.genre;
    return S === "chute"
      ? "tomber"
      : S === "releve"
        ? "se relever"
        : S === "esquive"
          ? "esquiver"
          : S === "baisse"
            ? "se baisser"
            : y.mouv?.plan
              ? "bondir"
              : s?.enCours(M)
                ? "concentrer son énergie"
                : m?.type === "mouvement" && gesteVise(y)
                  ? "armer un coup"
                : m && ["armer", "frapper"].includes(m.phase)
                  ? m.type === "saisie"
                    ? "tendre la main"
                    : "armer un coup"
                  : m && ["tirer", "lacher"].includes(m.phase)
                    ? "le projeter"
                    : m && ["prendre", "relever"].includes(m.phase)
                      ? "ramasser quelque chose"
                      : m?.phase === "lancer"
                        ? "lancer un objet"
                        : y.marche?.course || y.frein?.course
                          ? "courir"
                          : y.marche
                            ? "avancer"
                            : null;
  }
  const p = new Set(["tendre la main", "armer un coup", "le projeter", "lancer un objet", "concentrer son énergie"]),
    d = (M, y, m, S = y === "contact" ? 3 : 1, C = null) => {
      const E = o[M];
      if (S <= E.ignore || E.alertes.some((D) => D.niveau >= S)) return;
      const A = { t: e.temps, genre: y, texte: m, niveau: S };
      if (y === "ouie" && C) {
        const D = n.relatif(t[M], C).angle,
          v = ((Math.round(D / 45) % 8) + 8) % 8,
          L = U.tourner(t[M].m.lire()[Be.tete].r, [0, 0, 1]);
        ((A.texte += " " + Fw[v]), (A.cap = Math.atan2(L[0], L[2]) + (v * Math.PI) / 4));
      }
      E.alertes.push(A);
    },
    c = (M, y) => y.t + MM(t[M], y.genre) - e.temps,
    h = (M) => o[M].alertes.findLast((y) => c(M, y) <= 1e-9) ?? null;
  function g() {
    t.forEach((M, y) => {
      const m = t[1 - y],
        S = o[y],
        C = m.m.lire(),
        E = !(M.ko > 0) && (n.voitPoint(M, C[Be.torse].p) || n.voitPoint(M, C[Be.tete].p));
      if (((S.voit = E), E && (S.dernier = { t: e.temps, parties: C, debout: !!m.m.debout }), M.ko > 0)) return;
      const A = f(m);
      if (!A) return;
      if (E) return d(y, "vue", `${M.nom} voit ${m.nom} ${A}`, p.has(A) ? 2 : 1);
      const D = u(M),
        v = C[0].p,
        L = Math.hypot(D[0] - v[0], D[2] - v[2]),
        w = m.m.marche?.course ? bM.course : m.m.marche ? bM.marche : 0;
      L < w && d(y, "ouie", `${M.nom} entend des pas`, 1, v);
    });
  }
  if (r) {
    const M = a.lecteur(["choc", "prise", "blessure", "pouvoir.lance", "mur.cree", "objet.lance", "pouvoir.touche"]);
    (g(),
      e.apres.push((y) => {
        t.forEach((m, S) => {
          const C = o[S];
          ((C.bas = m.m.debout ? 0 : C.bas + y), C.ignore && e.temps - C.laisse > Nw && (C.ignore = 0));
        });
        for (const m of M.lire())
          t.forEach((S, C) => {
            if (S.ko > 0) return;
            const E = [m.cible, m.source].some((D) => D && (D.perso === S.nom || (D.nom === S.nom && D.genre === "perso")));
            if (m.type === "choc") {
              const D = [m.source, m.cible].some((v) => ["sol", "structure", "mur"].includes(v?.genre));
              E && !D
                ? d(C, "contact", ...(m.donnees.impulsion >= Iw ? [`${S.nom} est touché`, 3] : [`${S.nom} est frôlé`, 1]))
                : !E && !o[C].voit && m.donnees.vitesse > 3 && n.percoit(S.nom, m) && d(C, "ouie", `${S.nom} entend un choc`, 1, m.donnees.point);
              return;
            }
            const A = m.source?.nom ?? m.source?.perso;
            if (m.type === "blessure" || m.type === "pouvoir.touche" ? m.cible?.nom === S.nom : m.type === "prise" && m.cible?.perso === S.nom)
              return d(C, "contact", m.type === "prise" ? `${S.nom} est saisi` : `${S.nom} est touché`);
            A &&
              A !== S.nom &&
              ["pouvoir.lance", "objet.lance", "mur.cree"].includes(m.type) &&
              n.percoit(S.nom, m) &&
              d(
                C,
                o[C].voit ? "vue" : "ouie",
                o[C].voit ? `${S.nom} voit ${A} ${m.type === "objet.lance" ? "lancer un objet" : "lancer un sort"}` : `${S.nom} entend quelque chose`,
                2,
                t[1 - C].m.lire()[0].p,
              );
          });
        e.nPas % Ow === 0 && g();
      }));
  }
  function b(M, y) {
    const m = o[M],
      S = t[M],
      C = t[1 - M];
    if (!r || !y || m.voit || !m.dernier || S.m.tenu?.autre === C.m || C.m.tenu?.autre === S.m) return { intention: y, note: null };
    const E = m.dernier.parties[0].p,
      A = [E[0], E[2]],
      D = u(S),
      v = Math.hypot(A[0] - D[0], A[1] - D[2]) || 1,
      L = [(A[0] - D[0]) / v, (A[1] - D[2]) / v];
    let w = !1;
    const R = (P) => [A[0] - L[0] * P, A[1] - L[1] * P],
      I = (P) => {
        const z = { ...P },
          x = P.action,
          T = P.deplacement;
        if (
          (T?.vers === "adversaire" && ((z.deplacement = { dest: R(0.65), ...(T.allure ? { allure: T.allure } : {}) }), (w = !0)),
          ["derriere_lui", "cachette"].includes(T?.vers))
        ) {
          const O = U.tourner(S.m.lire()[0].r, [0, 0, 1]),
            N = Math.hypot(O[0], O[2]) || 1,
            q = [O[0] / N, O[2] / N],
            k = qf(T, { pa: D, av: q, gauche: [q[1], -q[0]], pb: E, rb: m.dernier.parties[0].r }, e);
          ((z.deplacement = k.dest ? { dest: k.dest, ...(T.allure ? { allure: T.allure } : {}) } : null), (w = !0));
        }
        if (x?.type === "pouvoir" && x.direction === "derriere_lui") {
          const { direction: O, distance: N, ...q } = x;
          ((z.action = { ...q, cible: { point: [A[0] + L[0], A[1] + L[1]] } }), (w = !0));
        }
        if ((x?.type === "frappe" || x?.type === "saisie") && x.cible)
          ((z.action = null), (z.deplacement = { dest: R(0.65), ...(x.course ? { allure: "course" } : {}) }), (w = !0));
        else if (x?.type === "lancerObjet" && x.cible) ((z.action = { type: "lancerObjet", point: A.slice() }), (w = !0));
        else if (x?.type === "pouvoir" && x.cible?.perso) ((z.action = { ...x, cible: { point: A.slice() } }), (w = !0));
        else if (x?.type === "sauter" && ["adversaire", "par_dessus"].includes(x.vers)) {
          const { vers: O, distance: N, ...q } = x;
          ((z.action = { ...q, point: O === "par_dessus" ? [A[0] + L[0], A[1] + L[1]] : R(0.75) }), (w = !0));
        }
        return z;
      },
      _ = y.etapes ? { ...y, etapes: y.etapes.map(I) } : I(y);
    return w ? { intention: _, note: `${S.nom} ne voit pas ${C.nom} : il agit là où il l'a vu pour la dernière fois` } : { intention: y, note: null };
  }
  return {
    corriger: b,
    actif: r,
    voit: (M) => o[M].voit,
    dernier: (M) => o[M].dernier,
    alerte: (M) => h(M) ?? o[M].alertes.at(-1) ?? null,
    agir() {
      for (const M of o) ((M.alertes = []), (M.ignore = 0));
    },
    laisser(M) {
      const y = o[M];
      ((y.ignore = Math.max(y.ignore, h(M)?.niveau ?? 0)), (y.laisse = e.temps), (y.alertes = y.alertes.filter((m) => m.niveau > y.ignore)));
    },
    peut(M, y) {
      const m = 1 - M,
        S = t[m],
        C = t[M],
        E = o[m];
      if (!r) return { ok: !0, qui: m, motif: "libre", texte: "" };
      if (S.incapable) {
        const v = Math.max(S.ko, S.etourdi, S.souffle),
          L = S.ko > 0 ? "est inconscient" : S.etourdi > 0 ? "est sonné" : "a le souffle coupé";
        return y && !C.incapable
          ? { ok: !0, qui: M, motif: "enchaine", texte: `${S.nom} ${L} : ${C.nom} enchaîne` }
          : { ok: !1, qui: m, motif: "incapable", texte: `${S.nom} ${L}`, dans: v };
      }
      if (y) return { ok: !0, qui: m, motif: "tour", texte: `${C.nom} a fini : à ${S.nom}` };
      if (C.epuise || o[M].bas > Dw)
        return { ok: !0, qui: m, motif: "tour", texte: `${C.nom} est ${C.epuise ? "à bout de forces" : "à terre"} : à ${S.nom}` };
      const A = h(m);
      if (A) return { ok: !0, qui: m, motif: A.genre, niveau: A.niveau, texte: A.texte };
      const D = E.alertes.at(-1);
      return D
        ? { ok: !1, qui: m, motif: "reflexe", texte: D.texte, dans: Math.min(...E.alertes.map((v) => c(m, v))) }
        : { ok: !1, qui: m, motif: "rien", texte: E.ignore ? `${S.nom} laisse faire` : `${S.nom} n'a rien remarqué` };
    },
  };
}
var ys = { regard: 2, bras: 1.15, jambe: 1.35, vise: 0.3, passe: 0.75, calme: 0.5, approche: 0.45, blesse: 2, voit: 14 },
  Bw = 9.81,
  kw = { portee: 1, ouverture: 1, sort: 2, coup: 3, saisie: 3, projection: 3, projectile: 3, touche: 4, tenu: 4 },
  jw = { feu: "Du feu", eau: "De l'eau", terre: "De la terre", vent: "Du vent", foudre: "De la foudre" },
  Gw = {
    tete: "sa tête",
    torse: "son torse",
    ventre: "son ventre",
    bassin: "son bassin",
    cuisse: "sa cuisse",
    tibia: "sa jambe",
    pied: "son pied",
    bras: "son bras",
    avantbras: "son bras",
    main: "sa main",
  },
  qw = { main_d: "du poing droit", main_g: "du poing gauche", pied_d: "de pied" };
function Vw(e, t, { actif: n = !1, vigilance: r, actions: i, pouvoirs: s, delai: a, perception: o, orchestrateur: l }) {
  const u = e.evenements,
    f = t.map(() => ({ vus: new Map(), pret: null, dernier: -9, bas: 0 })),
    p = (D, v) => Math.hypot(D[0] - v[0], D[2] - v[2]),
    d = (D) => D.m.lire()[0].p,
    c = (D) => {
      const v = D.m.corps[0].GetLinearVelocity();
      return [v.GetX(), v.GetY(), v.GetZ()];
    },
    h = (D) => !!(i.enCours(D.m) || D.m.marche || s.enCours(D) || l.enchainements(D.nom).length || (D.m.mouv && D.m.mouv.genre !== "chute"));
  function g(D) {
    const v = t[D],
      L = t[1 - D],
      w = [],
      R = i.enCours(L.m),
      I = d(v),
      _ = d(L),
      P = p(I, _),
      z = c(v),
      x = c(L),
      T = [(I[0] - _[0]) / (P || 1), (I[2] - _[2]) / (P || 1)],
      O = (x[0] - z[0]) * T[0] + (x[2] - z[2]) * T[1],
      N = x[0] * T[0] + x[2] * T[1],
      q = R && R.adv === v.m,
      k = q && R.membre ? mi[R.membre] : null;
    if (q && (R.type === "frappe" || R.type === "saisie")) {
      const oe = v.m.lire()[R.iCible]?.p,
        j = Gw[v.m.anatomie.idDe(R.iCible).split("_")[0]] ?? "lui",
        te = R.membre.startsWith("pied"),
        Z = te ? ys.jambe : ys.bras;
      if (R.phase === "approche" || R.phase === "debut") {
        const me = P - Z;
        me > 0.1 &&
          N > 0.4 &&
          w.push({
            cle: "portee:" + R.idEv,
            genre: "portee",
            reste: me / Math.max(0.5, O),
            texte: `${v.nom} voit ${L.nom} avancer sur lui`,
            detail: `${L.nom} vient au contact.`,
          });
      } else if (["armer", "saisir", "frapper"].includes(R.phase) && oe) {
        const me = Math.hypot(...Vl(L.m, k.epaule).map((H, K) => H - oe[K])),
          B = me < k.portee + ys.vise,
          Y =
            R.type === "saisie"
              ? 0.35
              : R.clip
              ? Math.max(0, R.tCoup - R.clip.t)
              : R.phase === "frapper"
                ? Math.max(0, 0.14 - R.t)
                : te
                  ? R.leve === void 0
                    ? 0.8
                    : Math.max(0.15, 0.5 - R.leve)
                  : R.pret === void 0
                    ? L.m.pretAFrapper?.()
                      ? 0.4
                      : 0.6
                    : Math.max(0.1, 0.36 - R.t + R.pret);
        (B || R.type === "saisie") &&
          w.push(
            R.type === "saisie"
              ? {
                  cle: "saisie:" + R.idEv,
                  genre: "saisie",
                  reste: Y,
                  texte: `${v.nom} voit ${L.nom} tendre la main vers ${j}`,
                  detail: `${L.nom} veut le saisir.`,
                }
              : {
                  cle: "coup:" + R.idEv,
                  genre: "coup",
                  reste: Y,
                  texte: `${v.nom} voit ${L.nom} armer un coup ${qw[R.membre] ?? ""} vers ${j}`,
                  detail: "Il est à portée : ce coup va toucher.",
                  pied: te,
                  bas: !/tête|torse/.test(j),
                },
          );
      }
    }
    if (R?.type === "mouvement") {
      const oe = gesteVise(L.m);
      if (oe && P < oe.portee) {
        const j = Gw[oe.os.split("_")[0]] ?? "lui";
        w.push({
          cle: "coup:" + R.idEv + "." + oe.rang,
          genre: "coup",
          reste: oe.reste,
          texte: `${v.nom} voit ${L.nom} ${oe.lame ? "lever sa lame" : "armer un coup"} vers ${j}`,
          detail: "Il est à portée : ce coup va toucher.",
          pied: oe.pied,
          bas: !/tête|torse/.test(j),
        });
      }
    }
    if (
      (R?.type === "projeter" &&
        L.m.tenu?.autre === v.m &&
        w.push({
          cle: "projection:" + R.idEv,
          genre: "projection",
          reste: 0.4,
          texte: `${v.nom} sent ${L.nom} le projeter`,
          detail: "Il le tient et tire de tout son poids.",
          senti: !0,
        }),
      !q && L.m.marche && N > 0.4 && P > ys.bras + 0.1)
    ) {
      const oe = (P - ys.bras) / Math.max(0.5, O);
      w.push({
        cle: "portee:" + (L.m.marche.id ?? L.m.marche.dest?.map((j) => j.toFixed(1)).join()),
        genre: "portee",
        reste: oe,
        texte: `${v.nom} voit ${L.nom} avancer sur lui`,
        detail: `${L.nom} arrive à portée.`,
      });
    }
    const W = s.cadence ? s.prepare(L) : s.enCours(L);
    W &&
      w.push({
        cle: "sort:" + M.get(L.nom),
        genre: "sort",
        reste: null,
        texte: `${v.nom} voit ${L.nom} concentrer son énergie`,
        detail: "Un sort se prépare.",
        ...(s.cadence && !["mur", "bouclier"].includes(W.forme)
          ? {
              detail: `${jw[W.element]} se rassemble dans sa main : ${W.forme === "eclair" ? "il va frapper d'un trait, là où il sera au dernier instant" : W.forme === "onde" ? "cela va partir tout autour de lui, au ras du sol" : W.forme === "pics" ? "le sol va s'ouvrir sous ses pieds" : "cela va partir vers lui"}.`,
              reste: W.reste + (W.vite ? Math.max(0, P - 0.6) / W.vite : 0) + (W.forme === "pics" ? 0.5 : 0),
              arme: W.forme,
            }
          : {}),
      });
    for (const oe of ["projectile", "decor"])
      for (const j of e.entites.lister(oe)) {
        const te = oe === "decor" && !y.has(j.id) ? null : j.lire?.();
        if (!te?.p) continue;
        const Z = te.v ?? y.get(j.id)?.v;
        if (!Z || Math.hypot(...Z) < 2.5 || m.get(j.id) === v.nom) continue;
        const me = v.m.lire()[Be.torse].p,
          B =
            j.donnees?.gravite === 0 || (oe === "projectile" && j.donnees?.gravite !== void 0 && !j.donnees.gravite)
              ? 0
              : Bw * (oe === "projectile" ? (j.donnees?.gravite ?? 0) : 1);
        let Y = 9,
          H = null;
        for (let K = 0.02; K < 1.6; K += 0.04) {
          const ne = [te.p[0] + (Z[0] - z[0]) * K, te.p[1] + Z[1] * K - 0.5 * B * K * K, te.p[2] + (Z[2] - z[2]) * K],
            Q = Math.max(Math.hypot(ne[0] - me[0], ne[2] - me[2]) - 0.15, Math.max(0, Math.abs(ne[1] - 1) - 0.85));
          Q < Y && ((Y = Q), (H = K));
        }
        Y < ys.passe - 0.25 &&
          H > 0.05 &&
          w.push({
            cle: "projectile:" + j.id,
            genre: "projectile",
            reste: H,
            texte: `${v.nom} voit ${oe === "decor" ? L.nom + " lancer un objet" : "le sort"} venir droit sur lui`,
            detail: `${oe === "decor" ? "L'objet" : "Le sort"} va le toucher.`,
            point: te.p,
          });
      }
    return (
      !i.enCours(v.m) &&
        !v.m.mouv &&
        v.m.debout !== !1 &&
        P < 1.7 &&
        !(L.ko > 0) &&
        ((L.m.frein?.surpris && Math.hypot(x[0], x[2]) > 0.55) || (L.m.mouv?.genre === "chute" && L.m.mouv.t < 0.3)) &&
        w.push({
          cle: "ouverture:" + Math.floor(e.temps / 3),
          genre: "ouverture",
          reste: 0.6,
          texte: `${v.nom} voit ${L.nom} perdre l'équilibre`,
          detail: "C'est le moment d'en profiter, ou de souffler.",
        }),
      w
    );
  }
  function b(D, v) {
    if (v.reste === null || ["tenu", "touche"].includes(v.genre)) return [];
    const L = t[D],
      w = 1 / (Math.max(0.5, L.m.vitesse) * (0.6 + 0.4 * L.m.tonus));
    return (
      v.genre === "ouverture"
        ? [
            ["le frapper", 0.45],
            ["le saisir", 0.55],
          ]
        : v.genre === "portee"
          ? [
              ["frapper le premier", 0.55],
              ["reculer", 0.6],
              ["esquiver sur le côté", 0.45],
            ]
          : v.genre === "coup"
            ? [["lever sa garde", 0.16], ...(v.bas ? [] : [["se baisser", 0.5]]), ["esquiver", 0.36]]
            : v.genre === "saisie"
              ? [
                  ["repousser sa main", 0.2],
                  ["reculer", 0.45],
                ]
              : v.genre === "projectile"
                ? [
                    ["se baisser", 0.32],
                    ["esquiver sur le côté", 0.45],
                    ["se protéger", 0.16],
                  ]
                : v.genre === "sort"
                  ? v.arme === "pics"
                    ? [["s'écarter d'un dash", 0.65]]
                    : v.arme === "onde"
                      ? [
                          ["sauter par-dessus", 0.5],
                          ["dresser un bouclier", 0.3],
                        ]
                      : v.arme === "souffle"
                        ? [["dresser un bouclier", 0.3]]
                        : [
                            ["dresser un bouclier", 0.3],
                            ["esquiver sur le côté", 0.42],
                            ["s'écarter d'un dash", 0.55],
                          ]
                  : []
    ).map(([I, _]) => ({ mot: I, temps: _ * w, ok: _ * w <= v.reste + 0.05 }));
  }
  const M = new Map(),
    y = new Map(),
    m = new Map(),
    S = t.map(() => []);
  if (n) {
    (u.abonner("pouvoir.incantation", (v) => M.set(v.source?.nom, v.id)),
      u.abonner(["objet.lance", "pouvoir.lance", "prise", "lacher", "blessure"], (v) => {
        if (v.type === "objet.lance") {
          const R = v.cible?.id ?? v.cible?.entite;
          if (R !== void 0) {
            y.set(R, { v: v.donnees.vitesse, t: e.temps });
            const I = t.find((_) => i.enCours(_.m)?.type === "lancerObjet");
            I && m.set(R, I.nom);
          }
          return;
        }
        if (v.type === "pouvoir.lance") {
          C = v.source?.nom ?? null;
          return;
        }
        const L = t.findIndex((R) => R.nom === (v.cible?.perso ?? v.cible?.nom));
        if (L < 0) return;
        const w = t[1 - L];
        if (
          (v.type === "prise" &&
            v.donnees.genre === "corps" &&
            S[L].push({
              cle: "tenu:" + v.id,
              genre: "tenu",
              reste: null,
              texte: `${t[L].nom} est saisi par ${w.nom}`,
              detail: "Il peut se débattre, frapper, ou le saisir à son tour.",
              senti: !0,
            }),
          v.type === "blessure" && v.donnees.degats >= ys.blesse && v.source?.nom === w.nom)
        ) {
          const R = i.enCours(w.m);
          (R && ["coup:", "portee:"].some((_) => f[L].vus.get(_ + R.idEv)?.fait)) ||
            S[L].push({
              cle: "touche:" + (R?.idEv ?? v.id),
              genre: "touche",
              reste: null,
              texte: `${t[L].nom} est touché`,
              detail: "Il ne l'avait pas vu venir.",
              senti: !0,
            });
        }
      }));
    let D = new Set();
    e.apres.push(() => {
      for (const v of e.entites.lister("projectile")) D.has(v.id) || (D.add(v.id), C && m.set(v.id, C));
      for (const [v, L] of y) e.temps - L.t > 3 && (y.delete(v), m.delete(v));
      e.nPas % ys.regard === 0 && E();
    });
  }
  let C = null;
  function E() {
    t.forEach((D, v) => {
      const L = f[v];
      if (((L.bas = D.m.debout ? 0 : L.bas + ys.regard / 60), D.incapable)) {
        ((L.pret = null), (S[v].length = 0));
        return;
      }
      const w = r.voit(v),
        R = [...S[v].splice(0), ...g(v)];
      L.pret = null;
      let I = null;
      for (const _ of R) {
        if (!_.senti && !w && !(_.point && o.voitPoint(D, _.point))) continue;
        let P = L.vus.get(_.cle);
        if ((P || ((P = { t: e.temps, fait: null }), L.vus.set(_.cle, P), _.senti && (P.garde = _)), P.fait)) continue;
        const z = kw[_.genre],
          x = _.cle.slice(_.cle.indexOf(":") + 1);
        if ([...L.vus].find(([q, k]) => k.fait === "repondu" && q !== _.cle && q.endsWith(":" + x)) && h(D)) continue;
        const O = [...L.vus].some(([q, k]) => q !== _.cle && q.endsWith(":" + x) && e.temps - k.t > a(D, "vue"));
        if (P.t + a(D, _.senti || O ? "contact" : "vue") - e.temps > 1e-9) {
          _.senti && S[v].push(_);
          continue;
        }
        (_.genre === "portee" && _.reste > ys.approche + 0.35) ||
          (z < 3 && (e.temps - L.dernier < ys.calme || (h(D) && _.genre !== "sort"))) ||
          ((!I || z > I.niveau) && (I = { ..._, qui: v, niveau: z }));
      }
      if ((I && ((I.idees = b(v, I)), (L.pret = I)), L.vus.size > 60)) for (const _ of [...L.vus.keys()].slice(0, 20)) L.vus.delete(_);
    });
  }
  const A = (D, v, L) => {
    const w = Math.max(D.ko, D.etourdi, D.souffle),
      R = D.ko > 0 ? "est inconscient" : D.etourdi > 0 ? "est sonné" : "a le souffle coupé";
    return { s: w, etat: R };
  };
  return {
    actif: n,
    occupe: h,
    maintenant(D) {
      const v = f[1 - D].pret,
        L = f[D].pret;
      return v && L ? (L.niveau > v.niveau ? L : v) : (v ?? L);
    },
    decider(D, v) {
      if (!D) return;
      const L = f[D.qui],
        w = L.vus.get(D.cle) ?? { t: e.temps };
      ((w.fait = v ? "repondu" : "laisse"), L.vus.set(D.cle, w), (L.dernier = e.temps), (L.pret = null));
    },
    memoire: () => f.map((D) => [...D.vus].slice(-12).map(([v, L]) => [v, L.t, L.fait ?? null])),
    rappeler(D, v) {
      return (
        f.forEach((L, w) => {
          for (const [R, I, _] of D?.[w] ?? []) L.vus.set(R, { t: I, fait: _ });
          L.pret = null;
        }),
        v ? { ...v, idees: b(v.qui, v) } : null
      );
    },
    peut(D, v) {
      const L = 1 - D,
        w = t[L],
        R = t[D],
        I = this.maintenant(D);
      if (I) return { ok: !0, qui: I.qui, motif: "moment", niveau: I.niveau, texte: I.texte, moment: I };
      if (w.incapable) {
        const { s: _, etat: P } = A(w);
        return v && !R.incapable
          ? { ok: !0, qui: D, motif: "enchaine", texte: `${w.nom} ${P} : ${R.nom} enchaîne` }
          : { ok: !1, qui: L, motif: "incapable", texte: `${w.nom} ${P}`, dans: _ };
      }
      return v && h(w)
        ? { ok: !1, qui: L, motif: "rien", texte: `${w.nom} poursuit son action` }
        : v
          ? { ok: !0, qui: L, motif: "tour", texte: `${R.nom} a fini : à ${w.nom}` }
          : (R.epuise || f[D].bas > 2) && !h(w)
            ? { ok: !0, qui: L, motif: "tour", texte: `${R.nom} est ${R.epuise ? "à bout de forces" : "à terre"} : à ${w.nom}` }
            : { ok: !1, qui: L, motif: "rien", texte: "Le combat suit son cours" };
    },
  };
}
var em = { reflexes: 0.35, vitesse: 0.25, observation: 0.2, dexterite: 0.2 },
  Hw = 1.5,
  Xw = {
    reflexes: "ses réflexes sont meilleurs",
    vitesse: "il est plus rapide",
    observation: "il est plus attentif",
    dexterite: "il est plus agile",
  },
  Ww = (e) => Object.entries(em).reduce((t, [n, r]) => t + r * e[n], 0);
function $w(e, t) {
  const n = e.map(Ww),
    r = Math.abs(n[0] - n[1]),
    i = n[1] > n[0] ? 1 : 0,
    s = Math.min(1, 0.5 + (0.5 * r) / Hw),
    a = Si(((t ?? 0) ^ 1540483477) >>> 0)() < s ? i : 1 - i,
    o = e[a],
    l = e[1 - a],
    u = Object.keys(em)
      .map((f) => [f, em[f] * (o[f] - l[f])])
      .sort((f, p) => p[1] - f[1])[0];
  return {
    premier: a,
    chance: a === i ? s : 1 - s,
    vivacite: n,
    raison: a === i && r > 1e-9 && u[1] > 0 ? Xw[u[0]] : "ils sont proches, le sort a décidé",
  };
}
var _M = (e) => ({
  nom: e,
  tours: 0,
  coups: 0,
  coupsPortes: 0,
  degats: 0,
  plusFort: null,
  sorts: 0,
  sortsPortes: 0,
  objetsLances: 0,
  prises: 0,
  projections: 0,
  esquives: 0,
  sauts: 0,
  gardes: 0,
  chutes: 0,
  aTerre: 0,
  distance: 0,
  inconscient: 0,
});
function Yw(e, t, { actif: n = !1 } = {}) {
  let r = t.map((l) => _M(l.nom)),
    i = 0,
    s = null;
  const a = (l) => r.find((u) => u.nom === l);
  function o() {
    ((r = t.map((l) => _M(l.nom))), (i = 0), (s = null));
  }
  if (n) {
    const l = e.evenements,
      u = l.lecteur([
        "intention.recue",
        "action.debut",
        "action.fin",
        "blessure",
        "pouvoir.lance",
        "pouvoir.touche",
        "objet.lance",
        "prise",
        "locomotion.debut",
      ]);
    (u.lire(),
      e.apres.push((f) => {
        i += f;
        const p = t.map((d) => d.m.lire()[0].p);
        (t.forEach((d, c) => {
          if (s) {
            const h = Math.hypot(p[c][0] - s[c][0], p[c][2] - s[c][2]);
            h < 0.5 && (r[c].distance += h);
          }
          (d.m.debout || (r[c].aTerre += f), d.ko > 0 && (r[c].inconscient += f));
        }),
          (s = p));
        for (const d of u.lire()) {
          const c = a(d.source?.perso ?? d.source?.nom);
          if (d.type === "blessure") {
            const h = d.source?.genre === "perso" && d.source.nom !== d.cible.nom ? a(d.source.nom) : null;
            if (!h) continue;
            const { degats: g } = d.donnees;
            ((h.degats += g),
              d.donnees.element || h.coupsPortes++,
              (!h.plusFort || g > h.plusFort.degats) &&
                (h.plusFort = { degats: g, zone: d.cible.zone, partie: d.cible.partie, label: d.source.label, t: d.t }));
          } else if (c)
            if (d.type === "intention.recue") d.donnees.etape === void 0 && c.tours++;
            else if (d.type === "action.debut") {
              const h = { frappe: "coups", esquiver: "esquives", sauter: "sauts", garde: "gardes", lancerObjet: "objetsLances" }[d.donnees.type];
              h && c[h]++;
            } else
              d.type === "action.fin"
                ? d.donnees.type === "projeter" && d.donnees.raison === "reussie" && c.projections++
                : d.type === "pouvoir.lance"
                  ? c.sorts++
                  : d.type === "pouvoir.touche"
                    ? c.sortsPortes++
                    : d.type === "prise"
                      ? d.donnees.genre === "corps" && c.prises++
                      : d.type === "locomotion.debut" && d.donnees.genre === "chute" && c.chutes++;
          else continue;
        }
      }));
  }
  return {
    get duree() {
      return i;
    },
    fiches: () => r.map((l) => ({ ...l, plusFort: l.plusFort && { ...l.plusFort } })),
    recommencer: o,
  };
}
var Zw = 3,
  yM = 0.35,
  Jw = 1.5;
function Qw(e, t, n, { actif: r = !1 } = {}) {
  let i = 0,
    s = !1,
    a = null;
  return {
    actif: () => r,
    regler(o) {
      r = !!o;
    },
    commencer(o) {
      ((i = e.temps), (a = null), (s = !o || (!o.action && !o.deplacement && !o.etapes?.length)));
    },
    figer(o) {
      if (!r || !o.ok) return !1;
      const l = e.temps,
        u = l - i;
      if (o.motif === "moment") return !0;
      if (["vue", "ouie", "contact"].includes(o.motif)) return o.niveau >= 2;
      if (((a ??= l), o.motif === "enchaine")) return !s && u >= yM;
      if (o.motif !== "tour" || u < (s ? Jw : yM)) return !1;
      const f = t[o.qui].m;
      return (f.debout && !f.mouv) || l - a >= Zw;
    },
  };
}
function xM(e, t, n) {
  const r = new WeakMap(),
    i = e.evenements.lecteur(["pouvoir.incantation", "pouvoir.lance", "pouvoir.interrompu", "blessure"]);
  let s = 0,
    a = new Map(),
    o = new Map(),
    l = -1;
  const u = (d) => (r.has(d) || r.set(d, ++s), r.get(d)),
    f = (d) => t.findIndex((c) => c.nom === d);
  function p() {
    for (const d of i.lire()) {
      const c = f(d.source?.nom);
      d.type === "pouvoir.incantation"
        ? a.set(c, {
            i: c,
            element: d.donnees.element,
            forme: d.donnees.forme,
            t0: d.t,
            duree: n.dureeDe?.(d.donnees) ?? 0.2 + 0.08 * d.donnees.puissance,
          })
        : d.type !== "blessure"
          ? a.delete(c)
          : d.donnees.element === "foudre" && o.set(f(d.cible.nom), e.temps + Math.max(0.35, d.donnees.etourdi));
    }
    for (const [d, c] of a) n.enCours(t[d]) || a.delete(d);
    for (const [d, c] of o) e.temps > c && o.delete(d);
  }
  return function () {
    p();
    const c = t.flatMap((h, g) => (h.brulure > 0 && h.zoneBrulee ? [{ i: g, zone: h.zoneBrulee, reste: h.brulure }] : []));
    return !n.actifs.length && !a.size && !o.size && !c.length
      ? null
      : {
          sorts: n.actifs.map((h) => {
            const g = { id: u(h), type: h.type, element: h.element, t: h.t };
            if ((h.vie !== void 0 && (g.vie = h.vie), h.type === "projectile"))
              Object.assign(g, { pos: [...h.pos], vel: [...h.vel], rayon: h.rayon });
            else if (h.type === "mur") Object.assign(g, { centre: [...e.lireMur(h.mur)], rot: [...h.mur.rot], demi: h.demi });
            else if (h.type === "zone") Object.assign(g, { centre: h.centre, demi: h.demi, cap: h.cap });
            else if (h.type === "eclair") Object.assign(g, { de: [...h.de], vers: [...h.vers] });
            else if (h.type === "souffle") Object.assign(g, { origine: [...h.origine], dir: [...h.dir], portee: h.portee });
            else if (h.type === "pics") Object.assign(g, { centre: h.centre, rayon: h.rayon, delai: h.delai });
            else if (h.type === "onde") Object.assign(g, { centre: [...h.centre], rayon: h.rayon, portee: h.portee });
            else if (h.type === "bouclier") {
              const b = n.centreBouclier(h);
              Object.assign(g, { centre: b.c, av: b.av, rayon: h.rayon, tient: 1 - h.usure / h.tient, touche: h.t - h.touche });
            }
            return g;
          }),
          charges: [...a.values()].map((h) => ({
            i: h.i,
            element: h.element,
            k: Math.min(1, (e.temps - h.t0) / h.duree),
            ...(h.forme === "orbe" ? { forme: h.forme } : {}),
            ...(h.forme === "eclair" && n.viseDe?.(t[h.i]) ? { vise: n.viseDe(t[h.i]) } : {}),
          })),
          foudres: [...o.keys()],
          brule: c,
        };
  };
}
var Kw = ["neutre", "determine", "cri", "concentre", "effort", "douleur", "surpris", "sonne", "epuise", "ko"];
function SM(e, t, n, r) {
  const i = e.evenements.lecteur(["blessure", "pouvoir.lance", "objet.lance", "pouvoir.incantation"]),
    s = t.map(() => ({ douleur: -1, cri: -1, element: "" })),
    a = (u) => t.findIndex((f) => f.nom === u);
  function o() {
    for (const u of i.lire())
      if (u.type === "blessure") {
        const f = a(u.cible?.nom),
          p = u.donnees.degats ?? 0;
        f >= 0 && p >= 1 && (s[f].douleur = Math.max(s[f].douleur, e.temps + 0.35 + Math.min(0.9, p / 22)));
      } else if (u.type === "pouvoir.incantation") {
        const f = a(u.source?.nom);
        f >= 0 && (s[f].element = u.donnees.element);
      } else {
        const f = a(u.source?.nom);
        f >= 0 && (s[f].cri = e.temps + 0.45);
      }
  }
  const l = (u, f) => {
    const p = u.m,
      d = n.enCours(p),
      c = t[1 - f],
      h = p.mouv?.genre;
    return u.ko > 0
      ? "ko"
      : e.temps < s[f].douleur
        ? "douleur"
        : u.etourdi > 0 || u.souffle > 0
          ? "sonne"
          : h === "chute"
            ? "surpris"
            : e.temps < s[f].cri
              ? "cri"
              : u.brulure > 0
                ? "douleur"
                : (d && ["frapper", "lancer", "tirer"].includes(d.phase)) || p.mouv?.plan
                  ? "cri"
                  : r.enCours(u)
                    ? "concentre " + s[f].element
                    : c?.m.tenu?.autre === p || p.tenu?.objet || p.tenu?.autre || (d && ["prendre", "relever"].includes(d.phase))
                      ? "effort"
                      : d || p.marche?.course || h === "esquive" || h === "baisse" || p.garde
                        ? "determine"
                        : u.endurance < 18
                          ? "epuise"
                          : "neutre";
  };
  return () => (o(), t.map(l));
}
var In = (e) => e.toFixed(1).replace(".", ","),
  eA = (e) => e.toFixed(2).replace(".", ","),
  tm = (e) => (/^(caisse|brique)$/.test(e) ? "la " : "le "),
  tA = 6,
  nA = 0.05;
function rA(e, t, n, r, { actif: i = !1 } = {}) {
  const s = (c) => {
      const h = e.lireObjet(c);
      return { p: h.p.slice(), r: h.r.slice(), t: 0, perdu: !1, actuel: !0 };
    },
    a = t.map(() => new Map(r.map((c) => [c, s(c)]))),
    o = (c, h) => Math.hypot(c[0] - h[0], c[1] - h[1], c[2] - h[2]),
    l = (c, h) => Math.abs(c[0] * h[0] + c[1] * h[1] + c[2] * h[2] + c[3] * h[3]) < 0.9985;
  function u() {
    for (const c of r) {
      const h = e.lireObjet(c);
      t.forEach((g, b) => {
        const M = a[b].get(c);
        if (o(h.p, M.p) < nA && !l(h.r, M.r)) {
          ((M.actuel = !0), (M.perdu = !1));
          return;
        }
        ((M.actuel = !1),
          !(g.ko > 0) &&
            (g.m.tenu?.objet === c || n.voitPoint(g, h.p)
              ? ((M.p = h.p.slice()), (M.r = h.r.slice()), (M.t = e.temps), (M.actuel = !0), (M.perdu = !1))
              : !M.perdu && n.voitPoint(g, M.p) && (M.perdu = !0)));
      });
    }
  }
  i &&
    e.apres.push(() => {
      e.nPas % tA === 0 && u();
    });
  const f = (c) =>
      c.type === "projectile"
        ? [c.pos]
        : c.type === "eclair"
          ? [c.de, c.vers]
          : c.type === "souffle"
            ? [c.origine, c.origine.map((h, g) => h + c.dir[g] * c.portee * 0.5)]
            : c.type === "pics" || c.type === "onde" || c.type === "bouclier"
              ? [[c.centre[0], c.centre[1] + 0.4, c.centre[2]]]
              : [c.centre, [c.centre[0], c.centre[1] + c.demi[1] * 0.9, c.centre[2]]],
    p = t.map(() => new Set());
  function d(c, h) {
    const g = i && h?.action?.type === "ramasser" && r.find((M) => e.entites.deObjet(M)?.id === h.action.objet),
      b = g && a[c].get(g);
    return !b || b.actuel
      ? { intention: h, note: null }
      : {
          intention: { ...h, action: null, deplacement: { dest: [b.p[0], b.p[2]], ...(h.action.course ? { allure: "course" } : {}) } },
          note: `${t[c].nom} va là où il a vu ${tm(g.type)}${g.label} pour la dernière fois`,
        };
  }
  return {
    actif: i,
    corriger: d,
    objet: (c, h) => a[c].get(h) ?? null,
    voitSort(c, h) {
      if (p[c].has(h.id)) return !0;
      const g = f(h).some((b) => n.voitPoint(t[c], b));
      return (g && ["mur", "zone"].includes(h.type) && p[c].add(h.id), g);
    },
    montre(c, h) {
      return h.type === "mur" || this.voitSort(c, h);
    },
    voitPoint: (c, h) => n.voitPoint(t[c], h),
  };
}
var Zl = (e, t, n) => Math.max(t, Math.min(n, e)),
  EM = { quantite: 1, intensite: 0.5, precision: 0.5, tenue: 2, niveaux: { stabilite: 1, adherence: 1, assistance: 1 } },
  iA = {
    HanBushi: { quantite: 0.9, intensite: 0.75, precision: 0.85, tenue: 1.6, niveaux: { stabilite: 2, adherence: 1, assistance: 2 } },
    Hatori: { quantite: 1.4, intensite: 0.6, precision: 0.65, tenue: 3, niveaux: { stabilite: 2, adherence: 1, assistance: 2 } },
    Mouk: { quantite: 1, intensite: 0.8, precision: 0.35, tenue: 2, niveaux: { stabilite: 1, adherence: 1, assistance: 1 } },
  },
  sA = { stabilite: [3], adherence: [2, 3], assistance: [3] },
  aA = (e) => {
    const t = iA[e] ?? {};
    return { ...EM, ...t, niveaux: { ...EM.niveaux, ...t.niveaux } };
  },
  gr = {
    couple: 160,
    ancre: 900,
    muscles: 0.6,
    seuil: [0.02, 0.14],
    delai: [0.16, 0.04],
    montee: 12,
    retombe: 3,
    reserve: 6,
    repos: 0.5,
    hisse: [160, 520],
    hisseVite: 0.35,
    leve: [50, 38],
    faible: 0.25,
  },
  oA = ["cuisse_g", "cuisse_d", "tibia_g", "tibia_d", "pied_g", "pied_d", "bassin", "ventre", "torse"];
function lA(e, { fiche: t = aA(e.nom), dire: n = () => {} } = {}) {
  const r = e.m,
    i = r.K,
    s =
      r.energie ??
      (r.energie = vM(r, {
        maitrise: 0.6 + 0.8 * t.precision,
        reserve: {
          lire: () => e.mana,
          prendre: (b) => {
            e.mana = Math.max(0, e.mana - b / t.quantite);
          },
        },
        dire: n,
        blesser: (b, M) => {
          const y = r.anatomie.zoneDe(b);
          e.zones[y] = Math.min(100, e.zones[y] + M);
        },
      })),
    a = t.niveaux,
    o = oA.map((b) => r.anatomie.indice?.(b) ?? null).filter((b) => b !== null);
  let l = 0,
    u = 0,
    f = 0,
    p = !0,
    d = null;
  const c =
    (e.socle =
    r.socle =
      {
        fiche: t,
        energie: s,
        get force() {
          return l;
        },
        get usage() {
          return u;
        },
        get actif() {
          return p;
        },
        set actif(b) {
          ((p = b), b || h());
        },
        niveau: (b) => a[b] ?? 0,
        sait: (b, M) => (a[b] ?? 0) >= M && !sA[b]?.includes(M),
        elancer(b, M = 1) {
          return !c.sait("assistance", 2) || e.mana <= gr.reserve ? !1 : ((d = { t: b, part: M }), !0);
        },
      });
  c.hisser = () => {
    const b = p && a.assistance >= 1 && e.mana > gr.reserve && s.tremble <= 0;
    return {
      oui: b,
      max: b ? gr.hisse[0] + (gr.hisse[1] - gr.hisse[0]) * (0.4 + 0.6 * t.intensite) : gr.hisse[0],
      lever: b ? gr.leve.map((M) => M * (0.4 + 0.6 * t.intensite)) : [0, 0],
      vite: b ? 1 + gr.hisseVite * t.intensite : 1,
    };
  };
  function h() {
    l = 0;
    for (const b of ["stabilite", "ancre", "muscles"]) s.demander(b, null);
  }
  function g() {
    if (!a.stabilite || !r.equilibre || r.incapable || r.horsEquilibre > 0) return 0;
    const b = r.mouv?.genre;
    if (b === "chute" || b === "releve" || (r.mouv?.plan && !(r.mouv.phase === "reception" && a.stabilite >= 2))) return 0;
    const M = !!r.marche;
    if (M && a.stabilite < 2) return 0;
    const y = i.centre(),
      m = i.vitesseCentre(),
      S = Math.sqrt(9.81 / Math.max(0.5, y[1] - i.sol(y[0], y[2]))),
      C = i.appuis.deborde(y[0] + m[0] / S, y[2] + m[2] / S),
      E = i.lireP(0),
      A = r.lire()[0].r,
      D = 1 - 2 * (Pt(A[0], 2) + Pt(A[2], 2)),
      v = r.gestes?.h ? 0 : Zl((0.94 - D) / 0.2, 0, 1),
      L = r.marche?.attend ? r.frein : (r.marche ?? r.frein),
      w = L?.f,
      R = w && w.t > w.Td,
      I = !L?.course && R && !L.surpris ? Zl(((L.loin ?? 0) - 0.12) / 0.15, 0, 1) : 0;
    return M
      ? r.frein?.surpris
        ? 1
        : Math.max(v, I, L?.course || R ? 0 : Zl((C - 0.1) / 0.15, 0, 1))
      : Math.max(r.frein?.surpris ? 0.5 : 0, Zl((C - gr.seuil[0]) / (gr.seuil[1] - gr.seuil[0]), 0, 1), E ? v : 0);
  }
  return (
    (c.avancer = (b) => {
      if (!p) return;
      let M = g();
      const y = e.mana > gr.reserve && s.tremble <= 0;
      (y || (M = 0), (f = M > 0.05 ? f + b : 0));
      const m = gr.delai[0] + (gr.delai[1] - gr.delai[0]) * t.precision,
        S = f > m ? M : 0;
      ((l += Zl(S - l, -gr.retombe * b, gr.montee * b)),
        l < 0.01 && !S && (l = 0),
        (u = Zl(u + (l > 0.05 ? (l * b) / t.tenue : -gr.repos * b), 0, 1.5)));
      const C = u < 1 ? 1 : Math.max(gr.faible, 1 - 2 * (u - 1));
      d && ((d.t -= b) <= 0 || !y) && (d = null);
      const E = d ? d.part : 0,
        A = r.mouv?.genre === "releve" && r.mouv.seul && y && a.assistance >= 1 ? t.intensite : 0,
        D = l * C * t.intensite,
        v = E * t.intensite;
      s.demander("stabilite", D ? { couple: gr.couple * D } : null);
      const L = gr.ancre * (a.adherence ? Math.max(D, v) : 0);
      s.demander("ancre", L > 1 ? { force: L } : null);
      const w = gr.muscles * Math.max(D, v, A);
      s.demander("muscles", w > 0.01 ? { gain: w, zones: null } : null);
    }),
    c
  );
}
var Or = 1 / 60,
  cA = 6,
  Hf = ["HanBushi", "Hatori"],
  wM = "ginkgos";
function jo(e, { arene: t = wM, noms: n = Hf, graine: r, regles: i = null, noter: s = () => {}, parler: a = () => {} }) {
  const o = g5(e, { graine: r }),
    l = Du(t).departs.map((H, K) => ({ nom: n[K], ...H })),
    u = l.map((H, K) => ({ nom: H.nom, m: b5(o, { x: H.x, z: H.z, cap: H.cap, groupe: K + 1, nom: H.nom }) })),
    { arene: f, objets: p } = tw(o, t);
  l.forEach((H, K) => {
    if (!H.posture) return;
    const ne = Mf(H.nom, H.cap),
      Q = u[K].m;
    ((Q.depart = { x: H.x, z: H.z, cap: H.cap, pose: ne, place: Va(ne, [H.x, 1, H.z]) }), Q.relever());
  });
  const d = qE(o, u, s);
  if (i?.energie && ms.nouveau) for (const H of u) lA(H, { dire: s });
  equiperEnergie(o, u, s);
  equiperTranche(o, u, d.blesser);
  const c = kE(o, s, (H, K) =>
      d.depenser(
        u.find((ne) => ne.m === H),
        K,
      ),
    ),
    h = rw(o, u, d, s, { cadence: !!i?.cadence }),
    g = bw(o, u, c, h),
    b = _w(o, u),
    M = Sw(o, u, b),
    y = zw(o, u, b, { actif: !!i?.reactions, actions: c, pouvoirs: h }),
    m = rA(o, u, b, p, { actif: !!i?.reactions }),
    S = Vw(o, u, { actif: !!i?.moments, vigilance: y, actions: c, pouvoirs: h, perception: b, orchestrateur: g, delai: MM }),
    C = Qw(o, u, y, { actif: !!i?.pauses }),
    E = Lw(o, u, { actif: !!i?.fin, dire: s }),
    A = Yw(o, u, { actif: !!i?.fin }),
    D = Aw(
      { monde: o, persos: u, orchestrateur: g, blessures: d, pouvoirs: h, issue: E, chronique: A, dire: s },
      { config: { persos: l.map((H) => ({ nom: H.nom, x: H.x, z: H.z, cap: H.cap })), arene: t, ...(i ? { regles: i } : {}) } },
    ),
    v = Tw(o, u, { aspect: xM(o, u, h), mines: SM(o, u, c, h) }),
    L = i?.initiative
      ? $w(
          u.map((H) => H.stats),
          o.graine,
        )
      : null;
  for (const H of u) H.grimoire = [];
  let w = !0,
    R = L?.premier ?? 0,
    I = 0,
    _ = null;
  o.evenements.abonner("intention.fin", (H) => {
    H.cause === _ && (_ = null);
  });
  const P = () => u[R],
    z = () => u[1 - R],
    x = () => eA(o.temps) + " s",
    T = () => {
      ((w = !1), (I = 0));
    };
  function O(H, K = null) {
    if (w) return 0;
    I += H;
    let ne = 0;
    for (; I >= Or && ne < cA;)
      if ((K?.(), o.pas(Or), (I -= Or), ne++, C.figer(Z()))) {
        W();
        break;
      }
    return ne;
  }
  function N() {
    if (!w || E.fini) return !1;
    const H = P();
    return (
      s(
        H.nom +
          " est " +
          (H.ko > 0 ? "K.O." : H.souffle > 0 ? "le souffle coupé" : "étourdi") +
          " : il ne peut rien faire avant " +
          In(Math.max(H.ko, H.etourdi, H.souffle)) +
          " s. Le temps reprend.",
      ),
      (V = null),
      (oe = null),
      C.commencer(null),
      T(),
      !0
    );
  }
  function q(H = null) {
    return !w || E.fini ? !1 : ((_ = H), (V = null), T(), !0);
  }
  function k(H, K = null) {
    if (!w || E.fini) return !1;
    const ne = P(),
      Q = m.corriger(R, H),
      se = y.corriger(R, Q.intention);
    (Q.note ?? se.note) && s((Q.note ?? se.note) + ".");
    const he = !!(se.intention?.action || se.intention?.deplacement || se.intention?.etapes?.length);
    (S.decider(oe, he), (oe = null), y.agir(), C.commencer(se.intention));
    const Ee = D.commande("intention", { intention: se.intention });
    ((_ = Ee.resultat ? null : Ee.id),
      Ee.ok || s("Intention refusée : " + Ee.erreurs.map((le) => le.message).join(" ; ") + "."),
      (V = null),
      K && (a(R, K), s(ne.nom + " : « " + K + " »")));
    const Ae = !se.intention?.action && !se.intention?.deplacement && !se.intention?.etapes?.length && !K;
    return (s(ne.nom + (Ae && C.actif() ? " attend." : " agit.") + " Le temps reprend à t = " + x() + "."), T(), !0);
  }
  function W() {
    if (w || E.fini) return !1;
    const H = Z();
    return H.ok
      ? ((oe = H.moment ?? null),
        (V = oe || (H.qui !== R && ["vue", "ouie", "contact"].includes(H.motif)) ? R : null),
        (R = H.qui),
        (w = !0),
        s("Temps figé à t = " + x() + " : " + (H.motif === "libre" ? P().nom + " réagit." : H.texte + ".")),
        !0)
      : !1;
  }
  let V = null,
    oe = null;
  function j() {
    return !w || V === null || E.fini
      ? !1
      : (y.laisser(R),
        S.decider(oe, !1),
        s(P().nom + (S.actif && S.occupe(P()) ? " poursuit ce qu'il faisait." : " laisse faire.")),
        (oe = null),
        (R = V),
        (V = null),
        T(),
        !0);
  }
  function te(H, K = null) {
    if ((me(H), !w || !S.actif)) return;
    const ne = K ? S.rappeler(K.memoire, K.moment) : S.maintenant(1 - H);
    ne?.qui === H && ((oe = ne), (V = K?.pris ?? 1 - H));
  }
  const Z = () =>
    w || E.fini ? { ok: !1, qui: R, motif: E.fini ? "fini" : "fige", texte: "" } : S.actif ? S.peut(R, _ === null) : y.peut(R, _ === null);
  function me(H) {
    return !w || H === R || !u[H] ? !1 : ((R = H), (V = null), (oe = null), s(u[H].nom + " prépare son action."), !0);
  }
  const B = (H) => (y.actif && !y.voit(H) && y.dernier(H)?.parties) || u[1 - H].m.lire();
  function Y(H, K) {
    const ne = { element: K.element, forme: K.forme, puissance: K.puissance, nom: K.nom.slice(0, 40) };
    return (
      (H.grimoire = H.grimoire.filter((Q) => Q.nom.toLowerCase() !== ne.nom.toLowerCase())),
      H.grimoire.push(ne),
      s(
        H.nom +
          " nomme sa technique « " +
          ne.nom +
          " » (" +
          Xi[ne.element].label.toLowerCase() +
          ", " +
          Bo[ne.forme].label.toLowerCase() +
          ", puissance " +
          ne.puissance +
          ").",
      ),
      ne
    );
  }
  return {
    monde: o,
    persos: u,
    arene: f,
    objetsDecor: p,
    blessures: d,
    actions: c,
    pouvoirs: h,
    orchestrateur: g,
    retour: M,
    enregistreur: v,
    creerAspect: () => xM(o, u, h),
    creerMines: () => SM(o, u, c, h),
    issue: E,
    chronique: A,
    initiative: L,
    regles: i ?? {},
    commande: D.commande,
    journal: D.journal,
    suite: D.suite,
    get fige() {
      return w;
    },
    get fraction() {
      return w ? 1 : Math.min(1, I / Or);
    },
    distant: !1,
    place: null,
    attente: null,
    get monTour() {
      return w;
    },
    get cadre() {
      return R;
    },
    get iActif() {
      return R;
    },
    actif: P,
    autre: z,
    horloge: x,
    get temps() {
      return o.temps;
    },
    get regard() {
      return !w && P().ko > 0 && !(z().ko > 0) ? 1 - R : R;
    },
    fermer() {
      e.destroy(o.jolt);
    },
    moments: S,
    get moment() {
      return w ? oe : null;
    },
    vigilance: y,
    connaissance: m,
    masque: b.masque,
    pauses: C,
    peutReagir: Z,
    corpsConnu: B,
    laisser: j,
    get peutLaisser() {
      return w && V !== null && !E.fini;
    },
    avancer: O,
    get avance() {
      return I;
    },
    passer: N,
    continuer: q,
    jouer: k,
    reagir: W,
    choisirActif: me,
    retrouver: te,
    get arret() {
      return S.actif && w ? { moment: oe, pris: V, memoire: S.memoire() } : null;
    },
    nommerTechnique: Y,
    positionObjet: (H) => o.lireObjet(H).p,
  };
}
var Qa = globalThis.fichiersDuDuel ?? null,
  uA = async () => (Qa && (await Qa.pret), (Qa ? globalThis.JoltDuFichier : await import("jolt-physics")).default()),
  pA = () => (Qa ? null : import.meta.resolve?.("jolt-physics")),
  fA = () => (Qa ? new Worker(Qa.fil) : new Worker(new URL("./fantome/travail.js", import.meta.url), { type: "module" })),
  dA = () => !!(Qa ? Qa.fil : import.meta.resolve),
  hA = {
    marche: ["sol"],
    frappe: ["partie"],
    saisie: ["partie"],
    projeter: ["sol"],
    ramasser: ["objet"],
    lancerObjet: ["partie", "sol"],
    pouvoir: ["partie", "sol"],
    sauter: ["sol"],
    appui: ["sol"],
  },
  nm = (e) => e.nom || Xi[e.element].label + " (" + Bo[e.forme].label.toLowerCase() + ")";
function rm(e, { noter: t = () => {} } = {}) {
  const { monde: n, persos: r, objetsDecor: i } = e,
    { actif: s, autre: a } = e;
  let o = null,
    l = "marche";
  function u() {
    const B = s().m;
    return (
      (o = {
        texte: null,
        pose: B.pose.map((Y) => Y.slice()),
        dest: B.marche ? B.marche.dest.slice() : null,
        action: null,
        paroles: null,
        allure: l,
      }),
      o
    );
  }
  const f = () => e.vigilance.corriger(e.iActif, dw(o, s(), a(), n, o.origine || "boutons")).intention,
    p = () => e.corpsConnu(e.iActif),
    d = () => e.vigilance.actif && !e.vigilance.voit(e.iActif);
  function c(B = o.pose) {
    const Y = s().m.lire()[0].p,
      H = Va(B, [Y[0], 1, Y[2]]),
      K = Math.min(H[Be.pied_g].p[1], H[Be.pied_d].p[1]) - 0.035;
    return [Y[0], 1 - K + n.hauteurSol(Y[0], Y[2]), Y[2]];
  }
  const h = (B = o.pose) => Va(B, c(B));
  function g(B) {
    ((o.pose = vu(B, la(o.pose[0]))), t("Pose « " + bf[B].label + " » préparée pour " + s().nom + "."));
  }
  const b = (B, Y, H) => {
      o.pose = ib(o.pose, B, Y, H);
    },
    M = (B) => t("Pose ajustée : " + qt[B].label.toLowerCase() + ".");
  function y([B, Y]) {
    const H = e.arene.borner(B, Y),
      K = m(H).at(-1);
    o.dest = Math.hypot(K[0] - H[0], K[1] - H[1]) < 0.01 ? H : K;
  }
  const m = (B = o.dest) => {
    const Y = s().m.lire()[0].p;
    return n.trouverChemin([Y[0], Y[2]], B, s().m);
  };
  let S = { cle: null, valeur: null };
  function C() {
    if (!o.dest) return null;
    const B = s().m,
      Y = B.lire()[0].p,
      H = [n.nPas, e.iActif, ...o.dest].join();
    if (S.cle === H) return S.valeur;
    const K = [[Y[0], Y[2]], ...m()];
    let ne = 0;
    for (let Q = 1; Q < K.length; Q++) ne += Math.hypot(K[Q][0] - K[Q - 1][0], K[Q][1] - K[Q - 1][1]);
    return ((S = { cle: H, valeur: { points: K, longueur: ne, duree: L(ne) } }), S.valeur);
  }
  const E = 0.42,
    A = { cuisse_d: -1.35, tibia_d: 0.25, ventre: -0.12, bras_g: -0.7, avantbras_g: -1.4 };
  function D() {
    const B = o.action;
    if (!B || !["frappe", "saisie", "ramasser"].includes(B.type) || (B.iCible === void 0 && !B.objet)) return null;
    const Y = s().m,
      H = Y.lire()[0].p,
      K = B.objet ? n.lireObjet(B.objet).p : p()[B.iCible].p,
      ne = [n.nPas, e.iActif, B.type, B.membre, ...K].join();
    if (v.cle === ne) return v.valeur;
    const Q = B.objet ? E : mi[B.membre].arret,
      se = Math.hypot(K[0] - H[0], K[2] - H[2]) || 1,
      he = se - Q > 0.15,
      Ee = he ? [K[0] - ((K[0] - H[0]) / se) * Q, K[2] - ((K[2] - H[2]) / se) * Q] : [H[0], H[2]],
      Ae = [[H[0], H[2]], ...(he ? m(Ee) : [])],
      le = Ae.at(-1),
      Pe = Math.atan2(K[0] - le[0], K[2] - le[1]),
      ke = vu(B.objet ? "accroupi" : B.membre === "pied_d" ? "repos" : "coup", Pe);
    if (B.membre === "pied_d") for (const [Oe, ye] of Object.entries(A)) ke[Be[Oe]] = [Math.sin(ye / 2), 0, 0, Math.cos(ye / 2)];
    if (B.membre === "main_g")
      for (const Oe of ["bras", "avantbras", "main"]) {
        const ye = Be[Oe + "_g"],
          Le = Be[Oe + "_d"],
          ee = ([Ce, De, qe, $e]) => [Ce, -De, -qe, $e];
        [ke[ye], ke[Le]] = [ee(ke[Le]), ee(ke[ye])];
      }
    let de = 0;
    for (let Oe = 1; Oe < Ae.length; Oe++) de += Math.hypot(Ae[Oe][0] - Ae[Oe - 1][0], Ae[Oe][1] - Ae[Oe - 1][1]);
    return ((v = { cle: ne, valeur: { points: Ae, longueur: de, pose: ke } }), v.valeur);
  }
  let v = {};
  const L = (B) => (o.allure === "course" ? 1.1 + B / (s().m.vitesseCourse() * 0.8) : s().m.allure.mise + B / (s().m.allure.vitesse * s().m.vitesse)),
    w = (B) => {
      ((l = o.allure = B === "course" ? "course" : "marche"),
        t(s().nom + (B === "course" ? " se déplacera en courant." : " se déplacera en marchant.")));
    };
  function R() {
    const B = s().m.lire()[0].p,
      Y = Math.hypot(o.dest[0] - B[0], o.dest[1] - B[2]);
    Y < 0.25 ? ((o.dest = null), t("Déplacement annulé.")) : t(s().nom + " ira à " + In(Y) + " m.");
  }
  function I(B) {
    ((o.action = {
      type: B.type,
      zone: B.zone,
      ...(B.direction ? { direction: B.direction } : {}),
      ...(B.dash ? { dash: !0 } : B.buste ? { buste: !0 } : {}),
      ...(B.suite ? { suite: JSON.parse(JSON.stringify(B.suite)) } : {}),
    }),
      (B.type === "esquiver" || B.type === "sauter" || B.type === "mouvement") && (o.dest = null),
      t(s().nom + " : " + B.label.toLowerCase() + " prévu" + (/^(garde|esquive)/i.test(B.label) ? "e" : "") + "."));
  }
  const _ = () => {
    o.action = null;
  };
  function P(B, Y) {
    const H = s(),
      K = a(),
      ne = Y.partie;
    if (B.type === "marche") (y(Y.point), R());
    else if (B.type === "sauter") {
      const Q = e.arene.borner(...Y.point),
        se = H.m.lire()[0].p,
        he = Math.hypot(Q[0] - se[0], Q[1] - se[2]);
      ((o.dest = null),
        (o.action = { type: "sauter", point: Q, ...(B.appui ? { appui: B.appui } : B.elan ? { elan: !0 } : {}) }),
        t(H.nom + (B.appui ? " prendra appui puis sautera vers ce point." : " sautera à " + In(he) + " m" + (B.elan ? ", avec élan." : "."))));
    } else if (B.type === "pouvoir") {
      const Q = B.tech;
      (ne === void 0 ? (Q.cible = { point: Y.point }) : (Q.cible = { perso: K, i: ["mur", "pics"].includes(Q.forme) ? 0 : ne }),
        (o.action = { type: "pouvoir", tech: Q }),
        t(
          H.nom +
            " prépare " +
            nm(Q) +
            " (puissance " +
            Q.puissance +
            ", " +
            Math.round($a(Q.forme, Q.puissance, H.stats)) +
            " % de mana)" +
            (Q.cible.perso ? " vers " + os(Q.cible.i) + " de " + K.nom : " vers ce point") +
            ".",
        ));
    } else if (B.type === "ramasser") {
      const Q = Y.objet;
      ((o.action = { type: "ramasser", objet: Q }), t(H.nom + " ramassera " + tm(Q.type) + Q.label + " (" + Q.masse + " kg)."));
    } else
      B.type === "lancerObjet"
        ? ne !== void 0
          ? ((o.action = { type: "lancerObjet", iCible: ne }), t(H.nom + " lancera ce qu'il tient sur " + os(ne) + " de " + K.nom + "."))
          : ((o.action = { type: "lancerObjet", point: Y.point }), t(H.nom + " lancera ce qu'il tient vers ce point."))
        : B.type === "projeter"
          ? ((o.action = { type: "projeter", point: Y.point }), t(H.nom + " projettera " + K.nom + " vers ce point, s'il le tient."))
          : ((o.action = { type: B.type, membre: B.membre, iCible: ne, ...(B.style ? { style: B.style } : {}) }),
            t(
              H.nom +
                (B.type === "saisie" ? " saisira " : " visera ") +
                os(ne) +
                " de " +
                K.nom +
                (B.type === "frappe" ? " (" + (T[B.style] ?? mi[B.membre].label) + ")" : "") +
                ".",
            ));
  }
  function z([B, Y]) {
    const H = Qp(n)
      .map((K) => ({ s: K, d: Math.hypot(K.x - B, K.z - Y) }))
      .sort((K, ne) => K.d - ne.d)[0];
    return !H || H.d > 2
      ? (t("Rien où prendre appui ici : clique près d'un pilier, d'un mur ou d'un arbre."), null)
      : (t("Appui choisi : " + H.s.nom + ". Clique maintenant où retomber."), [H.s.x, H.s.z]);
  }
  const x = {
      frappe: 1,
      saisie: 0.9,
      projeter: 1,
      ramasser: 1.2,
      lancerObjet: 0.9,
      frapperSol: 1.1,
      garde: 0.4,
      lacher: 0.2,
      sauter: 1.9,
      esquiver: 0.8,
    },
    T = { crochet: "crochet", uppercut: "uppercut", circulaire: "coup de pied circulaire", poussee: "poussée" },
    O = {
      frappe: "Coup",
      saisie: "Saisie",
      projeter: "Projection",
      ramasser: "Ramasser",
      lancerObjet: "Lancer",
      frapperSol: "Coup au sol",
      garde: "Garde",
      lacher: "Lâcher",
      pouvoir: "Sort",
      sauter: "Saut",
      esquiver: "Esquive",
      mouvement: "Geste",
    },
    N = () => o.pose.some((B, Y) => B.some((H, K) => Math.abs(H - s().m.pose[Y][K]) > 0.01)),
    q = (B) => B.replace(/^(la |le |les |l')/, "");
  function k() {
    const B = s(),
      Y = C(),
      H = o.action,
      K = [],
      ne = N();
    let Q = 0,
      se = 0,
      he = 0,
      Ee = null;
    Y && (K.push({ nom: o.allure === "course" ? "Course" : "Marche", duree: Y.duree }), (Q += Y.longueur));
    const Ae = (le, Pe, ke) => {
      if (["frappe", "saisie", "ramasser"].includes(le) && ke) {
        const de = D()?.longueur || 0;
        de > 0.15 && (K.push({ nom: "Approche", duree: L(de) }), (Q += de));
      }
      (K.push({ nom: O[le], duree: le === "pouvoir" ? (e.pouvoirs?.dureeDe(Pe.tech) ?? 0.2 + 0.08 * Pe.tech.puissance) : le === "mouvement" ? gesteDuree(Pe.suite) : x[le], fort: !0 }),
        le === "pouvoir"
          ? (se += $a(Pe.tech.forme, Pe.tech.puissance, B.stats))
          : le === "sauter"
            ? (he +=
                _s.sauter +
                (Pe.point ? Math.min(4, Math.hypot(Pe.point[0] - B.m.lire()[0].p[0], Pe.point[1] - B.m.lire()[0].p[2])) * _s.saut_par_m : 0))
            : le === "esquiver"
              ? (he += Pe.direction === "bas" ? _s.se_baisser : _s.esquiver)
              : (he += le === "frappe" ? _s[Pe.membre?.startsWith("pied") ? "frappe_pied" : "frappe_main"] : _s[le] || 0));
    };
    if (H) {
      const le = H.objet ? n.lireObjet(H.objet).p : H.iCible !== void 0 ? p()[H.iCible].p : null;
      (Ae(H.type, H, le),
        (Ee =
          {
            pouvoir: () => nm(H.tech),
            frappe: () =>
              (T[H.style] ? T[H.style] + (H.membre === "main_g" && H.style !== "poussee" ? " du gauche" : "") : mi[H.membre].label) +
              ", " +
              q(os(H.iCible)),
            saisie: () => q(os(H.iCible)),
            ramasser: () => H.objet.label,
            esquiver: () =>
              (H.dash ? "dash " : H.buste ? "du buste " : "") +
              { gauche: "à gauche", droite: "à droite", arriere: "en arrière", bas: "se baisse", avant: "en avant" }[H.direction],
            sauter: () => (H.appui ? "en prenant appui" : H.elan ? "avec élan" : H.point ? "arrêté" : "sur place"),
            lancerObjet: () => (H.iCible !== void 0 ? "vers " + os(H.iCible) : "vers le sol"),
            garde: () => ({ tete: "haute", torse: "basse", parade: "parade" })[H.zone],
            mouvement: () => H.suite.map(gesteRaconte).join(", puis "),
          }[H.type]?.() ?? null));
    }
    for (const le of o.suite || [])
      (le.deplacement && K.push({ nom: le.deplacement.allure === "course" ? "Course" : "Marche", duree: L(+le.deplacement.distance || 1) }),
        le.action && K.push({ nom: O[le.action.type] || "Action", duree: le.action.type === "mouvement" ? gesteDuree(le.action.suite) : x[le.action.type] || 0.6, fort: !0 }));
    return (
      ne && !K.length && K.push({ nom: "Pose", duree: 0.8 }),
      !K.length && !o.paroles
        ? null
        : ((he += Q * (o.allure === "course" ? _s.course_par_m : _s.marche_par_m)),
          {
            etapes: K,
            duree: K.reduce((le, Pe) => le + Pe.duree, 0),
            metres: Q,
            detours: Y ? Y.points.length - 2 : 0,
            detail: Ee,
            suite: o.suite?.length || 0,
            paroles: o.paroles,
            mana: { avant: B.mana, cout: se },
            endurance: { avant: B.endurance, cout: he },
          })
    );
  }
  function W() {
    const B = s(),
      Y = a(),
      H = B.m.lire()[0],
      K = p()[0],
      ne = d(),
      Q = Math.hypot(K.p[0] - H.p[0], K.p[2] - H.p[2]),
      se = la(H.r),
      he = Math.atan2(K.p[0] - H.p[0], K.p[2] - H.p[2]),
      Ee = (Math.abs(Math.atan2(Math.sin(he - se), Math.cos(he - se))) * 180) / Math.PI,
      Ae = (le) =>
        [
          le.ko > 0 && "K.O.",
          le.etourdi > 0 && "étourdi",
          le.souffle > 0 && "souffle coupé",
          !le.m.debout && "au sol",
          ...Object.entries(le.zones)
            .filter(([, Pe]) => Pe > 30)
            .map(([Pe, ke]) => ls[Pe].label.toLowerCase() + " blessé(e) à " + Math.round(ke) + " %"),
        ]
          .filter(Boolean)
          .join(", ") || "en forme";
    return (
      `le personnage joué est ${B.nom}, son adversaire ${Y.nom}, à ${Q.toFixed(1)} m, ${Ee < 30 ? "droit devant lui" : Ee < 100 ? "sur le côté" : "derrière lui"}${ne ? ` quand il l'a vu pour la dernière fois : ${B.nom} ne voit pas ${Y.nom} en ce moment` : ""}. ${B.nom} ${B.m.tenu?.autre ? "TIENT " + Y.nom + " par " + os(B.m.tenu.iPartie) : "ne tient personne"}${Y.m.tenu?.autre ? " et il est tenu par " + Y.nom : ""}. État de ${B.nom} : ${Ae(B)}, endurance ${Math.round(B.endurance)} %. État de ${Y.nom} : ${ne ? "inconnu" : Ae(Y)}. ` +
      (B.m.tenu?.objet ? `${B.nom} tient en main un(e) ${B.m.tenu.objet.label} de ${B.m.tenu.objet.masse} kg. ` : "") +
      `${B.nom} maîtrise : ${(vi[B.nom] || []).join(", ") || "aucun élément"} ; mana ${Math.round(B.mana)} %. ` +
      (B.grimoire?.length
        ? "Grimoire de " +
          B.nom +
          " : " +
          B.grimoire.map((le) => `« ${le.nom} » (${le.element}, ${le.forme}, puissance ${le.puissance})`).join(", ") +
          ". "
        : "") +
      (B.m.sabre ? `${B.nom} a un sabre, ${B.m.sabre.etat === "main" ? "en main" : "au fourreau"}. ` : "") +
      (B.m.mural ? `${B.nom} tient à la verticale sur une paroi. ` : B.m.concentre ? `L'énergie de ${B.nom} tient ses appuis : il peut marcher sur l'eau. ` : "") +
      (V(H.p) ? "Appuis proches : " + V(H.p) + ". " : "") +
      "Objets proches : " +
      (oe(H.p)
        .map((le) => `${le.o.label} (${le.o.masse} kg) à ${le.d.toFixed(1)} m`)
        .join(", ") || "aucun") +
      "."
    );
  }
  function V(B) {
    const Y = U.tourner(s().m.lire()[0].r, [0, 0, 1]),
      H = Math.hypot(Y[0], Y[2]) || 1,
      K = [Y[0] / H, Y[2] / H];
    return Qp(n)
      .map((ne) => ({ s: ne, d: Math.hypot(ne.x - B[0], ne.z - B[2]) }))
      .filter((ne) => ne.d < 10)
      .sort((ne, Q) => ne.d - Q.d)
      .slice(0, 3)
      .map(({ s: ne, d: Q }) => {
        const se = [(ne.x - B[0]) / Q, (ne.z - B[2]) / Q],
          he = se[0] * K[0] + se[1] * K[1],
          Ee = se[0] * K[1] - se[1] * K[0];
        return `${ne.genre} à ${Q.toFixed(0)} m ${he > 0.75 ? "devant" : he < -0.75 ? "derrière" : Ee > 0 ? "à gauche" : "à droite"}`;
      })
      .join(", ");
  }
  function oe(B) {
    const Y = r.map((K) => K.m.tenu?.objet).filter(Boolean),
      H = (K) => (e.connaissance?.actif ? e.connaissance.objet(e.iActif, K) : null);
    return i
      .filter((K) => {
        const ne = H(K);
        return ne && !ne.actuel ? !ne.perdu : !Y.includes(K);
      })
      .map((K) => {
        const ne = H(K)?.p ?? n.lireObjet(K).p;
        return { o: K, d: Math.hypot(ne[0] - B[0], ne[2] - B[2]) };
      })
      .filter((K) => K.d < 4)
      .sort((K, ne) => K.d - ne.d);
  }
  function j(B) {
    B.etapes?.length && !B.action && !B.deplacement && (B = { ...B, deplacement: B.etapes[0].deplacement, action: B.etapes[0].action });
    const Y = s(),
      H = a(),
      K = Y.m.lire()[0],
      ne = p()[0].p,
      Q = K.p,
      se = la(K.r),
      he = [Math.sin(se), Math.cos(se)],
      Ee = [Math.cos(se), -Math.sin(se)],
      Ae = [ne[0] - Q[0], ne[2] - Q[2]],
      le = Math.hypot(...Ae) || 1,
      Pe = [Ae[0] / le, Ae[1] / le];
    ((o.action = null),
      (o.dest = null),
      (o.allure = B.deplacement?.allure === "course" || B.action?.course ? "course" : "marche"),
      B.pose && bf[B.pose] && (o.pose = vu(B.pose, se)));
    const ke = B.deplacement,
      de = Math.max(0.3, Math.min(ke?.allure === "course" ? 10 : 4, +ke?.distance || 1));
    if (ke?.vers === "adversaire") o.dest = [ne[0] - Pe[0] * 0.65, ne[2] - Pe[1] * 0.65];
    else if (ke?.vers === "recul") o.dest = [Q[0] - Pe[0] * de, Q[2] - Pe[1] * de];
    else if (ke?.vers === "avant") o.dest = [Q[0] + he[0] * de, Q[2] + he[1] * de];
    else if (["derriere_lui", "lieu", "cachette"].includes(ke?.vers)) {
      const ye = qf(fM(ke), { pa: Q, av: he, gauche: Ee, pb: ne, rb: p()[0].r }, n);
      ye.dest ? (o.dest = ye.dest) : t(Y.nom + " : " + ye.introuvable + ".");
    } else if (ke?.vers === "gauche" || ke?.vers === "droite") {
      const ye = ke.vers === "gauche" ? 1 : -1;
      o.dest = [Q[0] + Ee[0] * de * ye, Q[2] + Ee[1] * de * ye];
    }
    const Oe = B.action;
    if (Oe?.type === "frappe" || Oe?.type === "saisie") {
      const ye = Be[Za[Oe.cible] || "torse"],
        Le = mi[Oe.membre] ? Oe.membre : "main_d";
      ((o.action = {
        type: Oe.type,
        membre: Oe.type === "saisie" && Le === "pied_d" ? "main_d" : Le,
        iCible: ye,
        ...(Oe.type === "frappe" ? aM({ membre: Le, style: Oe.style }) : {}),
      }),
        (o.dest = null));
    } else if (Oe?.type === "projeter" && ko.includes(Oe.lieu))
      o.action = { type: "projeter", point: uM(Oe, { pa: Q, av: he, gauche: Ee, pb: ne }, n) };
    else if (Oe?.type === "projeter") {
      const ye = Math.max(0.5, Math.min(4, +Oe.distance || 2)),
        Le = Oe.direction === "gauche" ? Ee : Oe.direction === "droite" ? [-Ee[0], -Ee[1]] : Oe.direction === "derriere" ? [-he[0], -he[1]] : he;
      o.action = { type: "projeter", point: [ne[0] + Le[0] * ye, ne[2] + Le[1] * ye] };
    } else if (Oe?.type === "garde") o.action = { type: "garde", zone: ["torse", "parade"].includes(Oe.zone) ? Oe.zone : "tete" };
    else if (Oe?.type === "lacher") o.action = { type: "lacher" };
    else if (Oe?.type === "esquiver")
      ((o.action = {
        type: "esquiver",
        direction: (Oe.dash ? Y0 : $0).includes(Oe.direction) ? Oe.direction : Oe.dash ? "avant" : "arriere",
        ...sM(Oe),
      }),
        (o.dest = null));
    else if (Oe?.type === "sauter") {
      const ye = pM(dM(Oe), { pa: Q, pb: ne, av: he, gauche: Ee, uB: Pe, dB: le }, n);
      ((o.action = ye.action), (o.dest = null), ye.introuvable && t(Y.nom + " : " + ye.introuvable + "."));
    } else if (Oe?.type === "mouvement") {
      const ye = gesteSuite(Oe);
      ye.length && ((o.action = { type: "mouvement", suite: ye }), (o.dest = null));
    } else if (Oe?.type === "ramasser") {
      const ye = oe(Q),
        Le = ye.find((ee) => ee.o.type === Oe.objet) || ye[0];
      Le && (o.action = { type: "ramasser", objet: Le.o });
    } else if (Oe?.type === "lancer")
      if (Oe.cible && Za[Oe.cible]) o.action = { type: "lancerObjet", iCible: Be[Za[Oe.cible]] };
      else {
        const ye = Math.max(1, Math.min(10, +Oe.distance || 4)),
          Le = Oe.direction === "gauche" ? Ee : Oe.direction === "droite" ? [-Ee[0], -Ee[1]] : Oe.direction === "derriere" ? [-he[0], -he[1]] : he;
        o.action = { type: "lancerObjet", point: [Q[0] + Le[0] * ye, Q[2] + Le[1] * ye] };
      }
    else if (Oe?.type === "frapper_sol") o.action = { type: "frapperSol" };
    else if (Oe?.type === "pouvoir") {
      const ye = Y.grimoire?.find((ee) => Oe.nom && ee.nom.toLowerCase() === String(Oe.nom).toLowerCase()),
        Le = {
          element: ye?.element || Oe.element,
          forme: Bo[ye?.forme || Oe.forme] ? ye?.forme || Oe.forme : "projectile",
          puissance: Math.max(1, Math.min(5, Math.round(+(ye?.puissance || Oe.puissance) || 3))),
          nom: ye?.nom || (Oe.nom ? String(Oe.nom).slice(0, 40) : ""),
        };
      if ((Xi[Le.element] || (Le.element = (vi[Y.nom] || ["feu"])[0]), Oe.cible && Za[Oe.cible]))
        Le.cible = { perso: H, i: ["mur", "pics"].includes(Le.forme) ? 0 : Be[Za[Oe.cible]] };
      else if (Oe.direction === "derriere_lui") Le.cible = { point: [ne[0] + Pe[0], ne[2] + Pe[1]] };
      else if (Oe.direction) {
        const ee = Math.max(0.5, Math.min(6, +Oe.distance || 1.5)),
          Ce = Oe.direction === "gauche" ? Ee : Oe.direction === "droite" ? [-Ee[0], -Ee[1]] : Oe.direction === "derriere" ? [-he[0], -he[1]] : he;
        Le.cible = { point: [Q[0] + Ce[0] * ee, Q[2] + Ce[1] * ee] };
      } else
        Le.cible = ["mur", "bouclier", "onde"].includes(Le.forme)
          ? { point: [Q[0] + Pe[0] * 1.2, Q[2] + Pe[1] * 1.2] }
          : { perso: H, i: ["pics"].includes(Le.forme) ? 0 : Be.torse };
      (Le.nom && !ye && Y.grimoire.push({ element: Le.element, forme: Le.forme, puissance: Le.puissance, nom: Le.nom }),
        (o.action = { type: "pouvoir", tech: Le }));
    }
    ((o.paroles = B.paroles || null),
      (o.origine = "chat"),
      (o.suite =
        Array.isArray(B.etapes) && B.etapes.length > 1
          ? B.etapes
              .slice(1, 4)
              .map((ye) => fw(ye, H.nom))
              .filter((ye) => ye.action || ye.deplacement)
          : null));
  }
  function te() {
    const B = o?.action,
      Y = s();
    if (!B) return null;
    if (B.type === "pouvoir" && B.tech) {
      if (!(vi[Y.nom] || []).includes(B.tech.element)) return `${Y.nom} ne maîtrise pas l'élément ${Xi[B.tech.element].label.toLowerCase()}`;
      if ($a(B.tech.forme, 1, Y.stats) > Y.mana) return `${Y.nom} n'a plus assez de mana (${Math.round(Y.mana)} %)`;
    }
    if (B.type === "mouvement") return gesteImpossible(B.suite, Y);
    return B.type === "projeter" && !Y.m.tenu?.autre
      ? `${Y.nom} ne tient personne`
      : B.type === "lancerObjet" && !Y.m.tenu?.objet
        ? `${Y.nom} n'a rien en main`
        : null;
  }
  function Z() {
    const B = o.action,
      Y = () => (B.iCible !== void 0 ? os(B.iCible) : ""),
      H =
        B &&
        {
          pouvoir: () => "utilise " + (B.tech ? nm(B.tech) : "un pouvoir"),
          ramasser: () => "ramasse un objet",
          lancerObjet: () => "lance ce qu'il tient",
          frapperSol: () => "frappe le sol",
          sauter: () => (B.appui ? "prend appui et saute" : "saute"),
          esquiver: () =>
            B.dash
              ? "fait un dash " + { gauche: "à gauche", droite: "à droite", arriere: "en arrière", avant: "vers l'avant" }[B.direction]
              : B.direction === "bas"
                ? "se baisse"
                : "esquive",
          frappe: () => "frappe " + Y(),
          saisie: () => "saisit " + Y(),
          projeter: () => "projette l'adversaire",
          garde: () => (B.zone === "parade" ? "guette le coup pour le parer" : "se met en garde"),
          lacher: () => "lâche prise",
          mouvement: () => B.suite.map(gesteRaconte).join(", puis "),
        }[B.type]?.();
    return [o.dest && (o.allure === "course" ? "court" : "se déplace"), H, o.paroles && "parle"].filter(Boolean).join(", ") || "rien de jouable";
  }
  async function me(B, Y) {
    const H = s(),
      K = await B.interpreter(Y, W(), !!H.m.tenu?.autre, !!H.m.tenu?.objet, H.grimoire, {
        compteRendu: e.retour.compteRendu(H.nom).texte,
        outils: e.retour.outilsPour(H.nom),
        adversaire: a().nom,
        maitrise: vi[H.nom] || [],
        sabre: !!H.m.sabre,
        mural: !!H.m.mural,
        creations: e.creations?.() ?? null,
      });
    if (s() !== H || !e.fige) return !1;
    const ne = [K.action, ...(K.etapes || []).map((se) => se.action)].filter(
      (se) => se?.type === "pouvoir" && Xi[se.element] && !(vi[H.nom] || []).includes(se.element),
    );
    (ne.length &&
      (K.ecart = [
        K.ecart,
        `${H.nom} ne maîtrise pas l'élément ${Xi[ne[0].element].label.toLowerCase()} (seulement ${(vi[H.nom] || []).map((se) => Xi[se].label.toLowerCase()).join(", ")})`,
      ]
        .filter(Boolean)
        .join(" ; ")),
      j(K),
      (o.texte = Y.trim()),
      (o.compris = K.comprehension || null),
      (o.ecart = K.ecart || null),
      (o.par = K.par));
    const Q = o.suite?.length;
    return (
      t(
        "« " +
          Y.slice(0, 140) +
          " » → " +
          (K.comprehension || Z()) +
          (Q ? " (+ " + Q + " étape" + (Q > 1 ? "s" : "") + " à suivre)" : "") +
          " (" +
          K.par +
          ", " +
          In(K.duree) +
          " s)" +
          (K.erreur ? " [Claude indisponible : " + K.erreur + "]" : ""),
      ),
      K.ecart && t("Pas encore jouable : " + K.ecart),
      t("Plan prêt pour " + H.nom + " : vérifie le fantôme, puis valide."),
      !0
    );
  }
  return {
    get plan() {
      return o;
    },
    nouveau: u,
    intention: f,
    ancre: c,
    fantome: h,
    choisirAllure: w,
    appuiPres: z,
    get allure() {
      return o?.allure ?? l;
    },
    choisirPose: g,
    ajusterPose: b,
    poseAjustee: M,
    viserDestination: y,
    destinationChoisie: R,
    chemin: m,
    trajet: C,
    approche: D,
    poseChangee: N,
    apercu: k,
    impossible: te,
    agir: I,
    oublierAction: _,
    viser: P,
    situation: W,
    appliquerIntention: j,
    resume: Z,
    lireTexte: me,
  };
}
var AM = new Set(
    "accrochee accrochees accrochent accroches accroupi accroupie accroupies accroupirez adversaires affaibli affaiblie affaiblies affaibliraient affaiblirez agrippee agrippees agrippent agrippes ajustee ajustees ajustent ajustes ambrasse ambrassent ambrasses amorcee amorcees amorcent amorces aneanti aneantie aneanties aneantiraient aneantirez aplati aplatie aplaties aplatiraient aplatirez appliquee appliquees appliquent appliques approchee approchees approchent approches appuient appuierai appuieraient appuierais appuierait appuierez appuies appuis appuye appuyee appuyees appuyes arbore arbres arete aretes arrachee arrachees arrachent arraches arretee arretees arretent arretes arriera arrierai arrieraient arrierais arrierait arrieree arrierees arrierent arrierer arrieres arrierez assenee assenees assenent assenes asseye assommee assommees assomment assommes assone assoupi assoupie assoupies assoupiraient assoupirez assourdi assourdie assourdies assourdiraient assourdirez attaquee attaquees attaquent attaques atterri atterriez atterriraient atterrirez attique attiree attirees attirent attires attrapee attrapees attrapent attrapes avancat avancee avancees avancent avances avanie bacon baisai baisaient baisais baisait baise baisee baisees baisent baises baisez baissa baissai baissaient baissais baissait baissee baissees baissent baisser baisses baissez balade balafree balafrees balafrent balafres balai balaie balaient balaierai balaieraient balaierais balaierait balaierez balaies balais balancee balancees balancent balances balane balayee balayees balayent balayes bales ballai ballaient ballais ballait balle ballent baller ballerai balleraient ballerais ballerait ballerent ballerez balles ballet ballets ballez bals bandit baron barrieres basin basins basse bassina bassine bassins basson batisse batons battons biloque blesai blesaient blesais blesait blese blesee blesees blesent bleser bleserai bleseraient bleserais bleserait bleserent bleserez bleses blesez blessee blessees blessent blesses bloc blocs blondir blondis blondit bloquee bloquees bloquent bloques boesse boesses bombardee bombardees bombardent bombardes bondais bondait bondas bondat bonder bondes bondi bondiez bondiraient bondirez bonds bonis borique boucle boucler boucliers boucliez boude bouee bougee bougees bougent bouges boula boulai boulaie boulaient boulaies boulais boulait boulee boulees boulent bouler boules boulet boulets boulez boulier boume bousculee bousculees bousculent bouscules bouse boute boxee boxees boxent boxers boxes brandi brandie brandies brandillee brandillees brandillent brandilles brandiraient brandirez brandy braque brassin bric brick bricks brigue briqua briquai briquaient briquais briquait briquee briquees briquent briquer briques briquet briquets briquez brisee brisees brisent brises brisque brulee brulees brulent brules busse bustes butte cachee cachees cachent caches cachet cachets caisses calmee calmees calment calmes canalisee canalisees canalisent canalises canche canisse cantre casai casaient casais casait case casee casees casent caser caserai caseraient caserais caserait caserent caserez cases casez cash casher cassee cassees cassent casses catche causse ceci cendre centra centrai centraient centrais centrait centree centrees centrent centrer centres centrez cenure cessee cessees cessent cesses change chargee chargees chargent charges charme charte chenille cherchee cherchees cherchent cherches chevilla chevillai chevillaient chevillais chevillait chevillee chevillees chevillent cheviller chevilles chevillez chopee chopees chopent chopes choppai choppaient choppais choppait choppe choppent chopper chopperai chopperaient chopperais chopperait chopperent chopperez choppes choppez chutee chutees chutent chutes cibles cintre claquee claquees claquent claques claquet claquets clisse codes coeur coeurs cognee cognees cognent cognes cohue cohues coincee coincees coincent coinces coites colere coleres collee collees collent colles collet collets colley colleys colonie colonnes cols colt colts commandee commandees commandent commandes comtes concentree concentrees concentrent concentres conde cones contes contournee contournees contournent contournes contraire contraires contree contrees contrent contres converti convertie converties convertiraient convertirez cool coptes corde corps cotai cotaient cotais cotait cotas cotee cotees cotent coter cotez coties cotis cotonne cotte cottes couchee couchees couchent couches coud couda coudai coudaient coudais coudait coudant coudee coudees coudent couder coudes coudez coudre couds coulant coule coupant coupee coupees coupent couperet couperets coupes cour courante courants courbant courez courraient courrais courrez coursa coursant course courte courts courus cous cousant couse cout coutant coute coutes couts couvant couve couvrant crachee crachees crachent craches cravachee cravachees cravachent cravaches crevee crevees crevent creves criee criees crient cries cris crisse crochai crochaient crochais crochait crochat croche crochee crochees crochent crocher croches crocheta crochete crochets crochez croisee croisees croisent croises croissaient croissais croissait croisse croissent croisses croissez cuisaient cuisais cuisait cuise cuisent cuises cuisez cuisses curant deboulee deboulees deboulent deboules decade decalee decalees decalent decales decape decave decele decent deces decidee decidees decident decides decile decochee decochees decochent decoches decouche decroche dedale deesse deesses defoncee defoncees defoncent defonces degagee degagees degagent degages degainee degainees degainent degaines degaze dehale deicide deicides delaine depara deparai deparaient deparais deparait deparat depare deparee deparees deparent depares deparez depars departe departi departs depassee depassees depassent depasses deplacee deplacees deplacent deplaces deploient deploierai deploieraient deploierais deploierait deploierez deploies deploye deployee deployees deployes deport deportee deportees deportent deportes deposee deposees deposent deposes derage derniere derobee derobees derobent derobes deroche derrieres desarmee desarmees desarment desarmes desequilibree desequilibrees desequilibrent desequilibres desert deserts desserrai desserraient desserrais desserrait desserre desserree desserrees desserrent desserres desserrez dessers dessert desserts desuet desuets detalent detales detallai detallaient detallais detallait detalle detallee detallees detallent detaller detallerai detalleraient detallerais detallerait detallerent detallerez detalles detallez detournee detournees detournent detournes devale devants deversee deversees deversent deverses deviant deviee deviees devient devies devint devis devoree devorees devorent devores dilection directe directions directs dirent dirigee dirigees dirigent diriges disloquee disloquees disloquent disloques dissous distanca distancai distancaient distancais distancait distancee distancees distancent distancer distances distancez distancie distante donnee donnees donnent donnes dressee dressees dressent dresses droites droits dronte ducale durci durcie durcies durciraient durcirez ebloui eblouie eblouies eblouiraient eblouirez ebranlee ebranlees ebranlent ebranles ebrase ecart ecartee ecartees ecartent ecartes ecarts echappee echappees echappent echappes eclaira eclairai eclairaient eclairais eclairait eclaire eclairee eclairees eclairent eclaires eclairez eclairs eclatee eclatees eclatent eclates ecoeurai ecoeuraient ecoeurais ecoeurait ecoeure ecoeuree ecoeurees ecoeurent ecoeures ecoeurez ecrasee ecrasees ecrasent ecrases ecroulee ecroulees ecroules effectuee effectuees effectuent effectues effleuree effleurees effleurent effleures effondree effondrees effondrent effondres elancee elancees elancent elances elargi elargie elargies elargiraient elargirez electriques electrocutee electrocutees electrocutent electrocutes elevee elevees elevent eleves eloignee eloignees eloignent eloignes embrasee embrasees embrasent embrases embrassai embrassaient embrassais embrassait embrasse embrassee embrassees embrassent embrasser embrasserai embrasseraient embrasserais embrasserait embrasserent embrasserez embrasses embrassez embussiez empeigne empoignee empoignees empoignent empoignes encaissee encaissees encaissent encaisses encarte encerclee encerclees encerclent encercles enchainee enchainees enchainent enchaines endorme enduite enfermee enfermees enferment enfermes enfilee enfilees enfilent enfiles enflames enflammee enflammees enflamment enflammes enfoncee enfoncees enfoncent enfonces enfoui enfouie enfouies enfouiraient enfouirez englouti engloutie englouties engloutiraient engloutirez enlacee enlacees enlacent enlaces ennemie ennemies ennemis enormes enroulee enroulees enroulent enroules entaillee entaillees entaillent entailles entour entouree entourees entourent entoures entours entrainee entrainees entrainent entraines enveloppee enveloppees enveloppent enveloppes envie envoi envoient envoies envoile envois envole envoye envoyee envoyees envoyes epale epaula epaulai epaulaient epaulais epaulait epaulee epaulees epaulent epauler epaules epaulez epeule erigee erigees erigent eriges escaliers espalier esquire esquivat esquivee esquivees esquivent esquives essaierai essaieraient essaierais essaierait essaierez estomacs estomaquai estomaquaient estomaquais estomaquait estomaque estomaquee estomaquees estomaquent estomaques estomaquez etal etalee etalees etalent etales etals etrange etranglee etranglees etranglent etrangles evente eventee eventer eventra eventrai eventraient eventrais eventrait eventree eventrees eventrent eventrer eventres eventrez evide evitee evitees evitent evites executee executees executent executes expulsee expulsees expulsent expulses faire fauchee fauchees fauchent fauches fauchet fauchets faufil faufilee faufilees faufilent faufiles faufils feint feinta feintai feintaient feintais feintait feintee feintees feintent feinter feintes feintez feints fente ferrai ferraient ferrais ferrait ferre ferree ferrees ferrent ferrer ferrerai ferreraient ferrerais ferrerait ferrerent ferrerez ferres ferret ferrets ferrez fers feue feues feus feux fiente filaire filaires filee filees filent files filet filets fille filles fils fini finie finies finiraient finirez fixee fixees fixent fixes flache flambe flambes flammee flammees flana flancs flane flanquai flanquaient flanquais flanquait flanque flanquee flanquees flanquent flanques flanquez flans flecha flechai flechaient flechais flechait flechee flechees flechent flecher fleches flechez flechi flechie flechies flechiez flechiraient flechirez flemme flemmes floche foncee foncees foncent fonces fonde fonte forcee forcees forcent forceps forces formee formees forment formeret formerets formes foudres foudroient foudroierai foudroieraient foudroierais foudroierait foudroierez foudroies foudroye foudroyee foudroyees foudroyes fouettee fouettees fouettent fouettes fourni fournie fournies fourniraient fournirez fourre foutre fracassee fracassees fracassent fracasses fracturee fracturees fracturent fractures franchi franchie franchies franchiraient franchirez frape frapes frappante frappants frappat frappee frappees frappent frappes frappeur freinte frolee frolees frolent froles fronce fusee fusees fusent fuses fusse fussent fusses gache gagnee gagnees gagnent gagnes gaiete gaietes galopee galopees galopent galopes garanti garantie garanties garantiraient garantirez garce gardee gardees gardent gardes garee gaucher gauches gauchi gauchie gaucho gaude geliez gener generee generees generent generes giflee giflees giflent gifles glissee glissees glissent glisses gorgea gorgeai gorgeaient gorgeais gorgeait gorgee gorgees gorgent gorger gorges gorget gorgets gorgez gouge grandi grandie grandies grandiraient grandirez griffee griffees griffent griffes grime grimee grimpee grimpees grimpent grimpes grippe gryphee gryphees guete guetes guettee guettees guettent guettes guimpe hancha hanchee hancher hanches hanchez hateriez hurlee hurlees hurlent hurles immobilisee immobilisees immobilisent immobilises immobilisme immobiliste immobilite impregnee impregnees impregnent impregnes inclinee inclinees inclinent inclines investi investie investies investiraient investirez invoquee invoquees invoquent invoques jailli jailliraient jaillirez jambee jambees jetees jetes jettent jetterai jetteraient jetterais jetterait jetterez jettes kache kaches khol khols krach krachs kriss lacant lacee lacer laceree lacerees lacerent laceres lachee lachees lachent laches lacte laiche laissee laissees laissent laisses laize laizes lamai lamaient lamais lamait lamee lamees lament lames lamez lancat lancee lancees lancent lances lanceur lancier lande lander lange langer lanice lanier laser lasers lasser lasserai lasseraient lasserais lasserait lasserent lasserez lesai lesaient lesais lesait lese lesee lesees lesent leser leserai leseraient leserais leserait leserent leserez leses lesez lestement levee levees levent leves liber liberee liberees liberent liberes libers longee longees longent longes machant mache machoires maias maies mail maillai maillaient maillais maillait maille maillee maillees mailler maillerai mailleraient maillerais maillerait maillerent maillerez mailles maillet maillets maillez mails maint maints maitre maitres malins manche marchand marchands marchante marchants marchat marchent marches marins martel martelee martelees martelent marteles matchant matche materialisee materialisees materialisent materialises matins matraquee matraquees matraquent matraques melee melees melent meles menee menees menent menes mention mentons mentor meres mestre mestres metra metrai metraient metrais metrait metras metree metrees metrent metrer metrez metro metros mettes mettraient mettrais mettre mettrez meure meures milieux millet mimee mimees miment mimes mitres moelle moelles mole moles molle molles mollets mollit mols monstre montee montees montent montes montree montrees montrent montres monture mugi mugiraient mugirez murai muraient murailla muraillai muraillaient muraillais muraillait muraillee muraillees muraillent murailler murailles muraillez murais murait mure muree murees murent mures muret murets murex murez murs nuques observee observees observent observes occupee occupees occupent occupes ondulee ondulees ondulent ondules ordonnee ordonnees ordonnent ordonnes oreiller oreilles ormille orseille oseille ouvree ouvrees ouvrent ouvres paissance paissant palace palier paliers panade parada paradai paradaient paradais paradait paradent parader parades paradez parafe parage paree parees parent parere pareres pares pariade pars part parts passee passees passent passes patientent patientes pausai pausaient pausais pausait pause pausent pauser pauserai pauseraient pauserais pauserait pauserent pauserez pauses pausez peaussai peaussaient peaussais peaussait peausse peaussent peausser peausserai peausseraient peausserais peausserait peausserent peausserez peausses peaussez penchee penchees penchent penches percee percees percent percept percepts perces percutee percutees percutent percutes perforee perforees perforent perfores perse perses perturbee perturbees perturbent perturbes picote pierra pierrai pierraient pierrais pierrait pierree pierrees pierrent pierrer pierres pierrez pietre piler piliez piller pilonnee pilonnees pilonnent pilonnes pilote pipier pipiers pissant pivot pivotee pivotees pivotent pivotes pivots placee placees placent places placet placets plage plaie planaire planaires planee planees planent planes planque plantaire plantaires plantee plantees plantent plantes plaquee plaquees plaquent plaques plate plique plissant ploient ploierai ploieraient ploierais ploierait ploierez ploies plongee plongees plongent plonges ploque ploye ployee ployees ployes plusse poignaient poignais poignait poignardee poignardees poignardent poignardes poigne poignee poignees poignent poignes poignets poignez poignit poins point points poissant poisse poitrines polaque portee portees portent portes posee posees posent poses positionnee positionnees positionnent positionnes postee postees postent posters postes pouce pouces poussee poussees poussent pousses poutse precaire precaires precipice precipitee precipitees precipitent precipites prend preparee preparees preparent prepares present pressee pressees pressent presses profitent profites projectiles projection projetees projetes projeteur projettent projetterai projetteraient projetterais projetterait projetterez projettes promette propulsee propulsees propulsent propulses protections protee protegee protegees protegent proteges protele provoquee provoquees provoquent provoques puiez puisant puissances puissante puissants puissent puits punissant puys pylone pylones quittee quittees quittent quittes quottai quottaient quottais quottait quotte quottent quottes quottez radasse rafales rafle raidi raidie raidies ralasse ralenti ralentie ralenties ralentiraient ralentirez ramassat ramassee ramassees ramassent ramasses ramenee ramenees ramenent ramenes rampent rampes rapasse rapprochee rapprochees rapprochent rapproches rasasse ratee ratees ratent rates ravale rayasse rebondi rebondiraient rebondirez rebroussee rebroussees rebroussent rebrousses recalant recale recaler recelant recele receler recentree recentrees recentrent recentres recherchee recherchees recherchent recherches recolant recole recoler recue recul reculat reculee reculees reculent recules recurant recure recurer recusant recuse recuser redie redies redirai rediraient redirais redirait redire redirent redirez redis redit redits redressee redressees redressent redresses reessaierai reessaieraient reessaierais reessaierait reessaierez reessayer reessayerai reessayeraient reessayerais reessayerait reessayerent reessayerez refugiee refugiees refugient refugies regardee regardees regardent regardes regule rejailli rejailliraient rejaillirez rejete rejetee rejetees rejetes rejettent rejetterai rejetteraient rejetterais rejetterait rejetterez rejettes relachee relachees relachent relaches relancee relancees relancent relances relevee relevees relevent releves remontee remontees remontent remontes renfermee renfermees renferment renfermes renforcee renforcees renforcent renforces renversee renversees renversent renverses renvoi renvoient renvoies renvois renvoye renvoyee renvoyees renvoyes repliquee repliquees repliquent repliques reposee reposees reposent reposes repoussee repoussees repoussent repousses repusse ressaierai ressaieraient ressaierais ressaierait ressaierez ressayer ressayerai ressayeraient ressayerais ressayerait ressayerent ressayerez resserree resserrees resserrent resserres ressers ressert restee restees restent restes retenti retentiez retentiraient retentirez retombee retombees retombent retombes retournee retournees retournent retournes retrouvee retrouvees retrouvent retrouves reussi reussie reussies reussiraient reussirez rimasse ripostent ripostes risquee risquees risquent risques roche rochers roches rochet rochier rocker rotule rouble rouee rouge rougi rougie rougies rougiraient rougirez rouie roulades roulage roulee roulees roulent roules route rucher rugi rugiraient rugirez saisi saisie saisies saisiraient saisirez saite sante saucant sauce saucer sauge saule saunant saune sauner saurant saure saurer sautat sautee sautees sautent sautes sauteur sauts sauvant sauvee sauvees sauvent sauves secouee secouees secouent secoues seize serai seraient serais serait serez serree serrees serrent serres sers sert shootai shootaient shootais shootait shootant shoote shootee shootees shootent shooter shooterai shooteraient shooterais shooterait shooterent shooterez shootes shootez soeur soeurs soleils sotte sottes soudage soue soues soufflee soufflees soufflent souffles soufflet soufflets souffleur souffre souhait souhaits soulagea soulageai soulageaient soulageais soulageait soulagee soulagees soulagent soulager soulages soulagez soulane soulee soulevee soulevees soulevent souleves sprintent sprintes submergee submergees submergent submerges surgi surgiraient surgirez surir surmontee surmontees surmontent surmontes tachee tachees tachent taches tailladee tailladees tailladent taillades tante tantes tapee tapees tapent tapes tempe temples tentee tentees tentent tentes tetai tetaient tetais tetait tetee tetees tetent tetes tetez tette tettes tibial tibias tiree tirees tirent tires tiret tirets tirs toise tombee tombees tombent tombes tonneaux torde toree torses torve touchee touchees touchent touches tourbant tourbe tourie tournante tournants tournat tournee tournees tournent tournes tourte trainee trainees trainent traines tranchee tranchees tranchent tranches tranchet tranchets transpercee transpercees transpercent transperces traversee traversees traversent traverses treize tressee tressees tressent tresses trottee trottees trottent trottes trottinent trottines uppercuts utilisee utilisees utilisent utilises vagua vaguai vaguaient vaguais vaguait vaguent vaguer vagues vaguez vair vaire vairee vairees vaires vairs value vaque vendre venere vente venter ventree ventrees ventres ventru ventrue verrai verraient verrais verrait verre verree verrees verres verrez vert verts vicaire vicaires vice vices vidage vinage viol violai violaient violais violait violant viole violee violees violenta violente violents violes violet violets violez viols virage virolent visages viscere visceres visee visees visent vises visnage vissage vissages vissai vissaient vissais vissait visse vissee vissees vissent visser visserai visseraient visserais visserait visserent visserez visses vissez vitesses voilent volee volees volent voles volet volets volley volleys vols volt voltigent voltiges volts zezaie zezaient zezaierai zezaieraient zezaierais zezaierait zezaierez zezaies zezayai zezayaient zezayais zezayait zezaye zezayee zezayees zezayent zezayer zezayerai zezayeraient zezayerais zezayerait zezayerent zezayerez zezayes zezayez zigzag zigzags zigzaguent zigzagues".split(
      " ",
    ),
  ),
  im = (e) =>
    e
      .replace(/œ/g, "oe")
      .replace(/Œ/g, "OE")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’`´‘]/g, "'")
      .replace(/(\d),(\d)/g, "$1.$2"),
  sm =
    "accroch agripp ajust amorc appuy appliqu approch arrach arrêt assen assomm attaqu attir attrap avanc balanc balay bless bloqu bouscul boug box brandill bris brul cach calm canalis cass cess charg cherch chop chut cibl claqu cogn coinc coll command concentr contourn contr contre-attaqu couch coup crach cre crev cri crispt crois décal décid décoch défonc dégag dégain dégring dép dépass déplac déploy déport dépos dérob désarm dés déséquilibr détal détourn dévers dévi dirig donn dress ébranl écart échapp éclat écras écroul effectu effondr élanc électrocut élev éloign embras empoign encaiss encercl enchain enferm enfil enflamm enfonc enlac enroul entaill entour entrain enchaîn envelopp envoy érig esquiv essay étal étrangl évit exécut expuls fauch faufil fer fil fix fonc forc form foudroy fouett fracass frapp frol gagn gard génér gifl gliss grimp guett hurl immobilis impregn inclin incant invoqu jet lach lanc laiss lev libér long ordonn march martel matérialis mêl men mim mont montr observ occup ondul ouvr par pass patient pench percut perfor pilonn pivot plac plant plaqu ploy plong poignard port pos positionn post pouss précipit prépar press profit projet propuls protég provoqu quitt ramass ramen ramp rapproch rat ravanc rebrouss recherch recul redress refugi regard rejet relach relanc relev remont renferm renforc renvers renvoy répliqu repos repouss resserr rest retomb retourn retrouv ricochet ripost risqu roul ru saut sauv secou serr soulev souffl submerg surmont tap tâch tacl taillad tent tir tomb touch tourn train tranch transperc travers tress vis vol voltig zigzagu tomb utilis plan effleur dévor bombard cravach fractur disloqu perc hach matraqu lacér griff balafr perturb secou fondr repliqu reculz sprint galop trott trottin déboul fus déplac recentr"
      .split(/\s+/)
      .map(im),
  TM = {
    jet: "jette",
    projet: "projette",
    rejet: "rejette",
    envoy: "envoie",
    renvoy: "renvoie",
    appuy: "appuie",
    essay: "essaie",
    ploy: "ploie",
    deploy: "deploie",
    foudroy: "foudroie",
    ouvr: "ouvre",
  },
  mA = "a ai as ames ates erent ais ait ions iez aient era erai eras erons erez eront erais erait eriez eraient asse ons ez".split(" "),
  PM =
    "bond rebond sais surg jaill rejaill accroup brand franch flech ralent invest applat aplat rug mug eblou engour enfou reuss atterr raid grand flech elarg fin fourn garant roug bl affaibl assoup convert assourd durc retent englout anéant"
      .split(" ")
      .map(im),
  vA = "irent issait issais issaient ira irai iront irait irais issent issons issez isse imes".split(" "),
  gA =
    "court:courut coururent courait courais couraient courra courrai courront courrait couru coure coures courent|disparait:disparut disparaissait disparaitra|apparait:apparut|accourt:accourut accourait|parcourt:parcourut parcourait|prend:prit prirent prenait prenais prenaient prendra prendrai prendront prendrait prenne prenez prenons|reprend:reprit reprirent reprenait reprendra|surprend:surprit surprenait|met:mit mirent mettait mettais mettaient mettra mettrai mettrait mette mettez mettons|remet:remit remettait remettra|fait:fit firent faisait faisais faisaient fera ferai feront ferait fasse faites faisons|tient:tint tinrent tenait tenais tiendra tiendrai tienne|retient:retint retenait retiendra|maintient:maintint maintenait|vient:vint vinrent venait viendra|revient:revint revenait|parvient:parvint parvenait|va:alla allerent allait allais allaient ira irai iront irait aille allons allez|tend:tendit tendait tendra|etend:etendit etendait|attend:attendit attendait attendra|descend:descendit descendait descendra|defend:defendit defendait|fend:fendit fendait|pourfend:pourfendit|rend:rendit rendait|bat:battit battait battra|abat:abattit abattirent abattait abattra abattrai|combat:combattit combattait|rabat:rabattit rabattait|rompt:rompit rompait|suit:suivit suivait suivra|poursuit:poursuivit poursuivait|fuit:fuyait fuira fuirent|enfuit:enfuyait enfuira enfuirent|tord:tordit tordait tordra|mord:mordit mordait|repond:repondit repondait|fond:fondit fondait|voit:vit voyait|rejoint:rejoignit rejoignait rejoindra|atteint:atteignit atteignait atteindra|feint:feignit feignait|etreint:etreignit etreignait|reduit:reduisit reduisait|produit:produisit produisait|conduit:conduisit|construit:construisit|detruit:detruisit|introduit:introduisit|sort:sortit sortait sortira|part:partit partait partira|ressort:ressortit|sert:servit servait|dort:dormit|ouvre:ouvrit ouvrait|couvre:couvrit couvrait|recouvre:recouvrit recouvrait|offre:offrit|recoit:recut recevait|deploie:deploya deployait|veut:voulut voulait voudrais voudrait|peut:put pouvait|doit:dut devait|est:fut etait|a:eut avait|assoit:assit|dit:disait|jette:jete jetee|projette:projete projetee"
      .split("|")
      .map((e) => e.split(":")),
  js = new Map();
for (const e of sm) {
  const t = TM[e] ?? e + "e";
  for (const n of mA) js.set(e + n, t);
  if (/g$/.test(e)) for (const n of ["ea", "eai", "eas", "eait", "eais", "eaient", "eons", "eant"]) n !== "eant" && js.set(e + n, t);
}
for (const e of PM) for (const t of vA) js.set(e + t, e + "it");
for (const [e, t] of gA) for (const n of t.split(" ")) js.set(n, e);
for (const e of ["envoyer", "par", "bras", "pas", "cas", "gars", "lames", "dames", "ames", "armes", "ions", "para"]) e !== "para" && js.delete(e);
(js.set("enverra", "envoie"), js.set("enverrai", "envoie"));
var bA = (e) => e.replace(/[a-z]+(?:-[a-z]+)*/g, (t) => js.get(t) ?? t),
  MA = {
    ver: "vers",
    ds: "dans",
    dc: "donc",
    pr: "pour",
    avc: "avec",
    ac: "avec",
    av: "avec",
    qd: "quand",
    ms: "mais",
    tt: "tout",
    tte: "toute",
    vs: "contre",
    ptit: "petit",
    ptite: "petite",
    gd: "grand",
    adv: "adversaire",
    pdt: "pendant",
    bcp: "beaucoup",
    chui: "je suis",
    jsuis: "je suis",
    jvais: "je vais",
    kil: "qu'il",
    ki: "qui",
    koi: "quoi",
    ke: "que",
    c: "c'est",
    g: "j'ai",
    stp: "",
    svp: "",
    mtn: "maintenant",
    apres: "apres",
    ap: "apres",
    puit: "puis",
    pui: "puis",
    dabord: "d'abord",
    dun: "d'un",
    dune: "d'une",
    deau: "d'eau",
    dair: "d'air",
    lui: "lui",
    ladversaire: "l'adversaire",
    larbre: "l'arbre",
    lestomac: "l'estomac",
    lepaule: "l'epaule",
    sapproche: "s'approche",
    seloigne: "s'eloigne",
  },
  RM = (e) => Xf.has(e) || js.has(e) || (!LM(e) && CM(e) !== null);
function _A(e) {
  return (
    (e = e.replace(/[a-z]+/g, (t, n, r) => (r[n - 1] === "'" || r[n + t.length] === "'" || r[n - 1] === "-" ? t : (MA[t] ?? t)))),
    (e = e
      .replace(/\bj(lui|le|la|les|me|te|leur)\b/g, "je $1")
      .replace(/\bj(?=[aeiouh][a-z]{3,})([a-z]+)/g, (t, n) => (RM(n) ? "j'" + n : t))
      .replace(/\bj([b-df-hj-np-tv-z][a-z]{3,})\b/g, (t, n) => (RM(n) ? "je " + n : t))
      .replace(/\b(je|j'|il|elle|on) m([aeiou][a-z]{4,})\b/g, (t, n, r) => (Xf.has(r) ? n + " m'" + r : t))
      .replace(/\bj ([aeiou])/g, "j'$1")),
    e
      .replace(/\bcoups? d(?:e|u) (?:point|poin|pong)s?\b/g, "coup de poing")
      .replace(/\bcous? d(e|u) (pieds?|poings?|tete|boule|genoux?|coude)\b/g, "coup d$1 $2")
      .replace(/\b(je|j'|il|elle|on) cour\b/g, "$1 cours")
      .replace(/^(\W*(?:un |l')?)eclaire\b/, "$1eclair")
  );
}
var am =
    "accroche accroupis accroupit adversaire agrippe appui arbre arriere assene attaque attrape avance avant-bras balance balaye barriere baisse baton bloque bond bondir bondis bondit bouclier boule bouscule bras brique buste cache caisse charge cheville coince colle colonne concentre contourne contre-attaque cote coude coup coups cours court crochet cuisse decale decoche degage degaine depart derriere dessus dessous devant direct direction distance donne dos droit droite eclair ecarte ecrase electrique elance eloigne empoigne encaisse enflamme ennemi enorme ensuite envoie epaule esquive esquiver estomac etrangle eventre evite feinte feu flamme flammes fleche fonce foudre frappe frapper garde gauche genou genoux gorge grimpe immobilise jambe jambes jette lache lame lance lancer leve machoire main mains marche menton metre metres milieu mollet montre mur muraille nuque oreille pare parade pied pieds pierre pilier piliers pivote place plaque plexus plonge poignet poing poings poitrine pousse precipite prends projectile projette projeter protege puis puissance puissant rafale ramasse rapproche recule reculer repousse riposte rocher roulade roule saisis saisit saute sauter soleil soulage souffle souffler souleve sous surgir tape tete tibia tonneau torse tourne uppercut vague vent ventre vers violent visage vise vitesse protection flanc cotes hanche bassin colonne temple escalier centre doucement rapidement lentement courant sautant reculant avancant marchant frappant esquivant tournant ramassant lancant hatori hanbushi mouk".split(
      /\s+/,
    ),
  Xf = new Set([...am, ...sm.map((e) => TM[e] ?? e + "e"), ...sm.map((e) => e + "er"), ...PM.flatMap((e) => [e + "it", e + "is", e + "ir"])]);
function om(e) {
  return (
    (e = e.replace(/(?<=...)(?:ent|es)$/, "e")),
    /e$/.test(e) || (e = e.replace(/(?<=..)[sxtdpz]+$/, "")),
    e
      .replace(/oeu?/g, "e")
      .replace(/ph/g, "f")
      .replace(/eaux?|aux?/g, "o")
      .replace(/(?:ai|ei|ay|ey)(?![mn])/g, "e")
      .replace(/(.)\1+/g, "$1")
      .replace(/ch/g, "H")
      .replace(/gn/g, "N")
      .replace(/(?<=n)gs?$/, "")
      .replace(/sc(?=[eiy])|c(?=[eiy])/g, "s")
      .replace(/qu?|k|c/g, "k")
      .replace(/g(?=[eiy])/g, "j")
      .replace(/gu(?=[eiy])/g, "g")
      .replace(/h/g, "")
      .replace(/z/g, "s")
      .replace(/y/g, "i")
      .replace(/(?:ain|ein|aim|in|im|un|um)(?![aeiou])/g, "I")
      .replace(/(?:en|em|an|am)(?![aeiou])/g, "A")
      .replace(/(?:on|om)(?![aeiou])/g, "O")
      .replace(/(.)\1+/g, "$1")
      .replace(/(?<=..)e$/, "")
  );
}
function yA(e, t) {
  if (Math.abs(e.length - t.length) > 1) return !1;
  let n = 0;
  for (; n < e.length && e[n] === t[n];) n++;
  return n === e.length && n === t.length
    ? !0
    : e.slice(n + 1) === t.slice(n + 1) ||
        e.slice(n) === t.slice(n + 1) ||
        e.slice(n + 1) === t.slice(n) ||
        (e[n] === t[n + 1] && e[n + 1] === t[n] && e.slice(n + 2) === t.slice(n + 2));
}
var Wf = new Map();
for (const e of [...Xf].reverse()) Wf.set(om(e), e);
for (const e of am) Wf.set(om(e), e);
function CM(e) {
  if (e.length < 4 || Xf.has(e) || js.has(e)) return null;
  const t = om(e);
  if (t.length >= 3 && Wf.has(t)) return Wf.get(t);
  if (e.length >= 5) {
    for (const n of am) if (n[0] === e[0] && n.length >= 5 && (e.length >= 6 || n[1] === e[1]) && yA(e, n)) return n;
  }
  return null;
}
var LM = (e) => AM.has(e) || AM.has(e.replace(/(?:es|s|e|nt|x)$/, "")),
  xA = (e) => e.replace(/[a-z]{4,}/g, (t) => (LM(t) ? t : (CM(t) ?? t))),
  $f = (e) => bA(xA(_A(im(e)))),
  lm = 4,
  IM = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, quelques: 2.86, plusieurs: 3 },
  DM = 0.7,
  SA = [
    [
      "tete",
      /\b(?:tete|visage|figure|face|menton|machoire|nez|tempe|front|crane|joue|oeil|yeux|gueule|bouche|oreille|cou|gorge|nuque|cheveux|tronche|arcade|pommettes?|levres?|dents|trachee|glotte|pomme d'adam|barbe|chignon|natte|tresse|capuche|trogne|minois|occiput|caboche|carotide|jugulaire)\b/,
    ],
    ["ventre", /\b(?:ventre|estomac|foie|plexus|abdomen|bide|tripes|nombril|abdos)\b/],
    [
      "torse",
      /\b(?:torse|poitrine|cotes|dos|omoplates?|buste|sternum|coeur|col|manteau|veste|haori|flancs?|echarpe|poumons?|reins?|clavicules?|echine|vertebres?|colonne vertebrale|aisselles?|trapezes?|kimono|tunique|chemise|corps(?! a corps))\b|\bdans la cote\b/,
    ],
    ["bassin", /\b(?:hanches?|bassin|entrejambe|parties|ceinture|taille|fesses?|bas-ventre|aine|testicules|couilles|bourses)\b/],
    ["avantbras", /\b(?:avant-bras|avant bras|coude)\b/],
    ["main", /\b(?:mains?|poignets?|doigts?)\b/],
    ["bras", /\b(?:bras|epaules?|biceps|manches?|triceps)\b/],
    ["tibia", /\b(?:genoux?|tibias?|mollets?|chevilles?|rotules?|jarrets?|tendons?(?: d'achille)?|menisques?)\b|\b(?:ses|les) appuis\b/],
    ["jambe", /\b(?:jambes?|cuisses?|quadriceps|patt?es?|guiboles?|cannes)\b/],
    ["pied", /\b(?:pieds?|orteils?|talons?)\b/],
  ],
  NM = [
    ["caisse", /\bcaisses?\b/],
    ["tonneau", /\b(?:tonneaux?|barils?|futs?)\b/],
    ["rocher", /\b(?:rochers?|pierres?|cailloux?|rocs?)\b/],
    ["baton", /\b(?:batons?|perches?|branches?|gourdins?)\b/],
    ["brique", /\b(?:briques?|moellons?)\b/],
  ],
  OM = [
    ["pilier", /\b(?:piliers?|colonnes?)\b/],
    ["arbre", /\b(?:arbres?|troncs?|ginkgos?)\b/],
    ["porte", /\b(?:porte|portail|temple|estrade|escaliers?|marches)\b/],
    ["mur", /\b(?:murs?|muraille|ruines?)\b/],
    ["rocher", /\b(?:rochers?|rocs?)\b/],
    ["caisse", /\bcaisses?\b/],
    ["tonneau", /\b(?:tonneaux?|barils?)\b/],
    ["centre", /\b(?:centre|milieu)\b/],
  ],
  Yf =
    /\b(?:cour(?:s|t|ir|ant|u)|fonce\w*|charge(?:s|r|ant)?|sprint\w*|precipit\w*|ruer?|rues?|elanc\w*|a toute (?:vitesse|allure)|au pas de course|galop\w*|bondis en courant)\b/,
  UM = /\b(?:lui|hatori|hanbushi|mouk|adversaire|ennemi|cible)\b/,
  cm = [
    ["foudre", /\b(?:foudr\w*|eclairs?|electri\w*|electrocut\w*|tonnerre|decharges?|etincelles?|arcs? electriques?)\b/],
    ["feu", /\b(?:feux?|flammes?|brasier|incendi\w*|enflamm\w*|embras\w*|brul\w*|ardente?s?)\b/],
    ["eau", /\b(?:eaux?|vagues?|aqua\w*|maree|torrent|deluge|geyser)\b/],
    ["vent", /\b(?:vents?|rafales?|bourrasques?|tornade|tempete|cyclone)\b|\b(?:lame|souffle|boule|courant|coup) d'air\b/],
  ],
  EA = [
    ["bouclier", /\b(?:boucliers?|egides?)\b/],
    ["mur", /\b(?:murs?|murailles?|parois?|remparts?|barrieres?)\b/],
    [
      "pics",
      /\b(?:pics?|piques?|pointes?|pieux|stalagmites?|epines?|herse)\b|\bjailli\w*\b(?=.*\b(?:sous|du sol|de terre)\b)|\b(?:sous|du sol)\b.*\bjailli\w*/,
    ],
    [
      "souffle",
      /\b(?:langues? (?=de f)|gerbes? (?=de f)|flots?|souffl\w*|rafales?|bourrasques?|vagues?|torrents?|tornade|cone|balai\w*|repouss\w*|tempete|maree|deluge|propuls\w*|cyclone|tourbillon\w*|geyser)\b|\b(?:autour de moi|m'entour\w*)\b/,
    ],
  ];
function wA(e) {
  const t = "\\d+(?:\\.\\d+)?|\\b(?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques|plusieurs)",
    n = e.match(/(\d+) ?(?:cm|centimetres?)\b/);
  if (n) return +n[1] / 100;
  if (/\b(?:demi-metre|demi metre|un demi-pas)\b/.test(e)) return 0.5;
  const r = e.match(/\b(dizaine|vingtaine|quinzaine|douzaine) de (metres?|pas)\b/);
  if (r) {
    const o = { dizaine: 10, douzaine: 12, quinzaine: 15, vingtaine: 20 }[r[1]];
    return r[2] === "pas" ? Math.round(o * DM * 10) / 10 : o;
  }
  const i =
    e.match(new RegExp(`(${t})\\s*(?:petits? |grands? |bons? )?(m\\b|metres?\\b|pas\\b)(?: (et demi|cinquante|vingt|trente|\\d\\d)\\b)?`)) ??
    e.match(/(\d+)(m)(\d\d)\b/);
  if (!i) return null;
  const s = IM[i[1]] ?? +i[1],
    a = i[3] ? ({ "et demi": 0.5, cinquante: 0.5, vingt: 0.2, trente: 0.3 }[i[3]] ?? +i[3] / 100) : 0;
  return Math.round((i[2] === "pas" ? s * DM : s + a) * 10) / 10;
}
function Kn(e) {
  for (const [t, n] of SA) {
    const r = e.match(n);
    if (!r) continue;
    if (["tete", "ventre", "torse", "bassin"].includes(t)) return t;
    const i = e.slice(r.index + r[0].length).match(/^\s+(gauche|droite?)\b/);
    return t + "_" + (i?.[1].startsWith("d") ? "d" : "g");
  }
  return null;
}
var AA = (e) => {
    for (const [t, n] of OM) {
      const r = e.match(n);
      if (r) {
        const i = e.slice(r.index + r[0].length).match(/^\s+(?:de |a |sur (?:la|ma) |a (?:la|ma) )*(gauche|droite|derriere|devant)\b/);
        return { lieu: t, ...(i ? { cote: i[1] } : {}) };
      }
    }
    return null;
  },
  FM = (e) =>
    /\b(?:sur|vers|par|de|du) (?:le |mon |son |un )?(?:cote|flanc) (?:gauche|droite?)\b/.test(e)
      ? /\b(?:cote|flanc) gauche\b/.test(e)
        ? "gauche"
        : "droite"
      : /\b(?:en arriere|derriere|dans mon dos|a reculons)\b/.test(e)
        ? "derriere"
        : /\ba (?:ma |la |sa )?gauche\b|\b(?:sur|vers|par) (?:ma |la |sa )?gauche\b/.test(e)
          ? "gauche"
          : /\ba (?:ma |la |sa )?droite\b|\b(?:sur|vers|par) (?:ma |la |sa )?droite\b/.test(e)
            ? "droite"
            : /\b(?:en avant|devant)\b/.test(e)
              ? "devant"
              : null,
  um = (e) =>
    /\b(?:la|le|ma|mon) (?:[a-z]+ ){0,4}(?:la |le )?plus (?:puissante?|forte?|grosse?|grande?|violente?)\b|\b(?:enormes?|immenses?|gigantesques?|colossale?s?|titanesques?|monstrueuses?|geante?s?|demesuree?s?|phenomenale?s?|devastat\w*|dechain\w*|maximale?|toute ma puissance|toutes mes forces|surpuissante?s?)\b/.test(
      e,
    )
      ? 5
      : /\b(?:grande?s?|gros(?:se)?s?|puissante?s?|fort(?:e|es|s)?|violente?s?|massive?s?|massif|large|epais(?:se)?)\b/.test(e)
        ? 4
        : /\b(?:petite?s?|legers?|legere?s?|faibles?|minces?|minuscules?|fine?|timide)\b/.test(e)
          ? 1
          : 3,
  TA =
    /(?:[;:!?\n]|\.(?!\d))+|,|\b(?:puis|ensuite|apres quoi|enfin|et|avant (?:de|que)|pour|afin de|tout en|alors|finalement)\b|\b(?:avant|afin) d'|\ben (?=(?:me |m'|le |l'|lui )?(?!avant\b|courant\b|sprintant\b|marchant\b|trottinant\b|avant-)[a-z]+ant\b)/;
function PA(e) {
  ((e = e.replace(
    /(?<!\b(?:saisi|attrap|agripp|empoign|frapp|vis|cass|bris|tir|tord|bloqu|cibl)\w* )\b(?:l[ea]s?|un|son|ses|mes|mon) (?:poings?|mains?|bras|paumes?) (?:bien )?(?:leve|serre|ferme|tendu|crispe|ouvert|joint|croise)e?s?\b|\bles (?:yeux|sourcils) \w+s\b|(?<=[,;] ?)(?:les|ses|mes) (?:poings|mains|bras) (?:a (?:la )?hauteur|devant|pres|contre|au niveau|en avant|ramenes|colles)\b[^,.;!?]*/g,
    " ",
  )),
    (e = e.replace(/\bqui (?:tient|porte|serre|est|a|me|m'|le|la)\b[^,.;!?]*/g, " ")),
    (e = e
      .replace(/\b(?:au lieu|plutot que) d(?:e |')[^,.;!?]*/g, " ")
      .replace(/\bsans\b(?!.*\bbouger\b)[^,.;!?]*?(?=[,.;!?]|\bet\b|\bpuis\b|$)/g, " ")
      .replace(
        /\b(?:(?:au moment ou|pendant|tandis|alors|avant|apres|voyant|tant|une fois|le temps|pour|afin|des|sans|jusqu'a ce|en esperant|de sorte|depuis) )?(?:qu'|que |quand |lorsqu'|lorsque |s'|si (?:jamais )?|ou )(?:ils?|elles?|on|hatori|hanbushi|mouk|(?:l'|mon |son )(?:adversaire|ennemi|opposant))\b[^,.;!?]*?(?=\s(?:et|puis|mais|pour) |[,.;!?]|$)/g,
        " ",
      )),
    (e = e
      .replace(/\bce que (?:j'ai|je tiens|je porte|il a|il tient|elle a|elle tient)(?: (?:dans|entre) (?:les|mes|ses) mains| en main)?\b/g, "l'objet")
      .replace(/\b(objet|chose|truc) (?:a|pour) (?:lui )?(?:lancer|jeter|utiliser|frapper)\b/g, "$1")),
    (e = e.replace(/\bentre (lui|elle|moi|hatori|hanbushi|mouk|l'adversaire) et /g, "entre $1 & ")),
    (e = e
      .replace(/(?<!\bsuis |\best |\btiens )\bprete? a (?!encaiss|recevoir|par)[^,.;!?]*?(?=\s(?:et|puis|mais) |[,.;!?]|$)/g, " ")
      .replace(/\ba (?:portee|distance)(?: de (?:la |ma |mon |son |mes |ses )?[a-z]+)?\b/g, " ")),
    (e = e
      .replace(/^([^.;!?]*?\S)\s*,?\s*\bapres (?:avoir|etre|m'etre|l'avoir|s'etre)\b\s*([^.;!?]*)/, (r, i, s) =>
        /[a-z]/.test(i) ? s + " puis " + i : r,
      )
      .replace(/\bapres (?:avoir|etre|m'etre|l'avoir|s'etre)\b/g, " ")),
    (e = e.replace(/\b(?:encore et )+encore\b|\bsans (?:relache|arret|cesse|m'arreter)\b|\ba plusieurs reprises\b|\bparties? du corps\b/g, " ")));
  const t = [];
  let n = "";
  for (; e;) {
    const r = e.match(TA),
      i = (r ? e.slice(0, r.index) : e).trim();
    if ((/[a-z0-9]/.test(i) && (t.push({ s: i, lien: n }), (n = "")), !r)) break;
    ((n += " " + r[0].trim()), (e = e.slice(r.index + r[0].length)));
  }
  return t;
}
function Zf(e) {
  const t = e.match(
    /\blui (?:ecras|cass|bris|broy|fracass|demoli|eclat|frapp|tap|cogn|martel|vis|touch|defonc|explos|piétin|pietin)\w* (?:violemment |fort |encore )?(?:le |la |l'|les )(?:pieds?|genoux?|coudes?|poings?|mains?|orteils?|chevilles?)\b(?: gauche| droite?)?/,
  );
  if (t) return { membre: /\b(?:pieds?|orteils?|genoux?|chevilles?)\b/.test(t[0]) ? "pied_d" : "main_d", reste: e, ecart: null, dit: !0 };
  const n = [
    [/\bcoups? d'epaule\b|\bde l'epaule\b|\b(?:mon |avec l')epaule\b/, "main_d", "le coup d'épaule : un coup de poing à la place", "torse"],
    [/\bcoups? de (?:tete|boule)\b/, "main_d", "le coup de tête : un coup de poing à la place"],
    [
      /\bcoups? (?:de|du) coude(?: (gauche|droite?))?\b|\b(?:mon|du|le) coude(?: (gauche|droite?))?\b/,
      "main",
      "le coup de coude : un coup de poing à la place",
    ],
    [
      /\bcoups? (?:de|du) genou(?: (gauche|droite?))?\b|\b(?:mon|du) genou(?: (gauche|droite?))?\b/,
      "pied",
      "le coup de genou : un coup de pied à la place",
    ],
    [
      /\bbalay\w*(?: de la jambe)?\b|\bfauch\w*(?= .*\b(?:jambes?|chevilles?|pieds?|appuis?)\b)|\bcroche-pieds?\b|\bcroche-pattes?\b|\bcroc-en-jambe\b/,
      "pied",
      "le balayage : un coup de pied dans la jambe à la place",
    ],
    [
      /\b(?:grande?s? |gros |violente?s? )?(?:coups? de pieds?|kick|high kick|low kick|(?:mon|son|le|du|au) (?:pied|talon)|pied)(?: (gauche|droite?))?(?! s)\b/,
      "pied",
      null,
    ],
    [/\b(?:crochets?|directs?|uppercuts?|jabs?|swings?)(?: du| de la| de)?(?: poing| main)?(?: (gauche|droite?))?\b/, "main", null],
    [/\bune (gauche|droite)\b/, "main", null],
    [/\b(?:coups? (?:de|du) poings?|(?:mon|son|le|du|au|ses|mes|les) poings?|poings?)(?: (gauche|droite?))?\b/, "main", null],
    [/\b(?:de|avec) (?:la |ma |sa )?main(?: (gauche|droite?))?\b/, "main", null],
    [/\bdu (gauche|droit)\b/, "main", null],
  ];
  for (const [r, i, s, a] of n) {
    const o = e.match(r);
    if (!o) continue;
    const l = o.slice(1).find(Boolean),
      u = l === "gauche";
    return {
      membre: i === "main_d" ? i : i === "pied" ? "pied_d" : u ? "main_g" : "main_d",
      reste: e.slice(0, o.index) + " " + e.slice(o.index + o[0].length),
      ecart: s ?? (i === "pied" && u ? "le coup de pied gauche : il frappe du pied droit" : null),
      balaye: /balay|fauch|croche-p|croc-en/.test(o[0]),
      dit: !0,
      defaut: a,
    };
  }
  return { membre: "main_d", reste: e, ecart: null };
}
var RA = (e, t) =>
    t === "pied_d"
      ? /\bcirculaires?\b|\bmawashi\b|\b(?:high|middle|low) ?kick\b|\bfouett\w*/.test(e)
        ? { style: "circulaire" }
        : {}
      : /\bupp?ercuts?\b/.test(e)
        ? { style: "uppercut" }
        : /\bcrochets?\b|\bswings?\b/.test(e)
          ? { style: "crochet" }
          : {},
  zM = /\b(?:epees?|sabres?|katanas?|couteaux?|dagues?|armes?|kunais?|shurikens?|marteau|hache|fleches?|arc)\b/,
  $i =
    /\b(?:frapp\w*|frape\w*|tap(?:e|es|er|ant)|cogn\w*|coups?|poings?|crochets?|directs?|uppercuts?|jabs?|gifl\w*|claqu\w*|attaqu\w*|attaques?|assen\w*|tranch\w*|martel\w*|box\w*|kick|decoch\w*|percut\w*|balay\w*|contre-attaqu\w*|ripost\w*|repliqu\w*|fauch\w*(?= .*\b(?:jambes?|chevilles?|pieds?|appuis?)\b)|plant\w* (?:mon|son) (?:poing|pied|talon|coude|genou)|savate|penalty|(?:avec|de) (?:mon |l')epaule|entaill\w*|transperc\w*|taillad\w*)\b|\bune (?:gauche|droite)\b|\b(?:patates?|beignes?|baffes?|mandales?|marrons?|torgnoles?|pain dans|tartes?|chataignes?)\b|\b(?:croche-pieds?|croche-pattes?|croc-en-jambe)\b/,
  BM = /\b(?:crev\w*|cass\w*|bris\w*|defonc\w*|eclat\w*|explos\w*|demoli\w*|fracass\w*|ecras\w*|abat\w*|enfonc\w*)\b/;
function kM(e, t) {
  const n = [],
    r = (x) => ({ ...x, ecarts: [...n, ...(x.ecarts || [])] }),
    i = wA(e),
    s = Yf.test(e) || /\brentr\w* dedans avec\b/.test(e),
    a = FM(e),
    o = NM.find(([, x]) => x.test(e))?.[0] ?? null,
    inventee = t.creations?.[/\bmacreation(\d+)\b/.exec(e)?.[1] ?? -1];
  if (inventee) return r({ action: { type: "mouvement", suite: [{ id: "composition", params: { compo: inventee } }] } });
  if (
    /\b(?:bouge|bouger|remue) pas\b|\b(?:reste|demeure)\w* (?:immobile|sur place|la|en place)\b|\battend\w*\b|\bpatient\w*\b|\bobserv\w*\b|\bne (?:fais|fait) rien\b|\bsans bouger\b|\b(?:passe|saute) (?:mon|son|ce) tour\b|\b(?:m'|s')arret\w*\b|\bstopp?(?:e|er)?\b/.test(
      e,
    )
  )
    return r({ attendre: !0 });
  if (/\b(?:soign|guer|pans)(?:e|er|es|is|it|ir)\b/.test(e)) return r({ rien: !0, ecarts: ["se soigner"] });
  if (/\b(?:il|elle|hatori|hanbushi|mouk|l'adversaire|mon adversaire) (?:me |m')(?!appro|elanc|ecart|eloign)/.test(e)) return null;
  if (/\bfai(?:s|t|re) (?:passer|basculer|voler|tourner|rouler) (?:par-dessus|par dessus|au-dessus d[eu]) (?:moi|mon|ma|mes)\b/.test(e))
    return r({ action: { type: "projeter", direction: "derriere" } });
  if (/\b(?:en signe de (?:paix|reddition|treve|respect)|tend\w* l'oreille|prete\w* l'oreille)\b/.test(e)) return r({ attendre: !0 });
  if (/\bcrois\w* (?:les|mes|ses) (?:bras|avant-bras|poings|poignets|mains)\b/.test(e) && !$i.test(e))
    return r({ action: { type: "garde", zone: /\b(?:ventre|torse|buste|poitrine|corps)\b/.test(e) ? "torse" : "tete" } });
  if (
    (/\bpouss\w* (?:un|des|mon|son) \w+\b/.test(e) && /\b(?:cri|cris|hurlement|rugissement|soupir|grognement)\b/.test(e)) ||
    (/\b(?:regard\w*|fix(?:e|er)|souri\w*|ris|rit|cri(?:e|er)|hurl\w*|respir\w*|souffle un (?:coup|peu)|reflechi\w*|salu\w*|nargu\w*|provoqu\w*|toise|ricane|m'incline|s'incline|(?:fais|fait) (?:signe|peur)|menac\w*|intimid\w*|hausse les epaules|hoche|applaudi\w*|m'etire|baille)\b/.test(
      e,
    ) &&
      !$i.test(e) &&
      !Yf.test(e) &&
      !/\b(?:recul|avanc|(?<!d')approch|marche)\w*/.test(e))
  )
    return r({ attendre: !0 });
  if (/\b(?:je )?me rends?\b(?! (?:compte|pres|vers|a |au |derriere|dans))|\b(?:j'|je )?(?:abandonn\w*|capitul\w*)\b|\bdeclar\w* forfait\b/.test(e))
    return r({ rien: !0, ecarts: ["abandonner : c'est un bouton, « Abandonner »"] });
  if (/\b(?:parl\w*|murmur\w*|chuchot\w*|repond\w*|expliqu\w*|discut\w*|insult\w*|remerci\w*|felicit\w*)\b/.test(e) && !$i.test(e) && !Yf.test(e))
    return r({ attendre: !0 });
  const gd = gesteDit(e, t);
  if (gd) return r(gd);
  if (
    /\bme (?:releve|redresse|remets debout|repose|concentre|calme)\b|\b(?:recuper\w*|repren\w*|retrouv\w*) (?:mon|son|le) (?:souffle|calme|energie|equilibre)\b|\b(?:concentr\w*|rassembl\w*|accumul\w*) (?:mon|son|de l'|toute mon) ?(?:energie|mana|esprit)\b|\bmedit\w*/.test(
      e,
    )
  )
    return r({ attendre: !0 });
  if (/\bn(?:e |')[^,]*?\b(?:pas|plus|jamais|rien|aucun\w*)\b/.test(e)) return r({ nie: !0 });
  const l = (t.grimoire || []).find((x) => e.includes($f(x.nom)));
  if (l)
    return r({
      action: { type: "pouvoir", element: l.element, forme: l.forme, puissance: l.puissance, nom: l.nom, cible: Kn(e.replace($f(l.nom), " ")) },
    });
  if (
    /\b(?:enflamm\w*|embras\w*|entour\w*|impregn\w*|renforc\w*|charg\w*|electrifi\w*|recouvr\w*|envelopp\w*|canalis\w*)\b/.test(e) &&
    !/\b(?:dans|entre) (?:ma|mes|sa|ses|la|les) (?:mains?|paumes?)\b/.test(e) &&
    /\b(?:mes|mon|ma|ses|son|sa) (?:deux )?(?:poings?|mains?|corps|epee|sabre|lame|pieds?|jambes?|bras|peau|muscles?|coups?)\b/.test(e) &&
    !/\b(?:sur|vers|contre|dans) (?:lui|son|sa|ses|hatori|hanbushi|mouk|l'adversaire)\b/.test(e)
  )
    return r({ rien: !0, ecarts: ["renforcer son corps ou une arme avec un élément"] });
  if (
    /\b(?:concentr\w*|rassembl\w*|accumul\w*|condens\w*)\b/.test(e) &&
    /\b(?:dans|sur|autour de) (?:mes|mon|ses|son) (?:poings?|pieds?|jambes?|coudes?|genoux?|bras|corps|epee|sabre)\b/.test(e)
  )
    return r({ rien: !0, ecarts: ["renforcer son corps ou une arme avec un élément"] });
  if (
    /\b(?:charg|renforc|enflamm|embras|impregn|envelopp|entour|electrifi|electris|infus)\w* (?:un|mon|mes|ce|le|chaque) (?:[a-z]+ )?(?:coups?|poings?|crochet|uppercut|pied|direct)\b/.test(
      e,
    ) &&
    /\bcoups?\b|\bcrochet|\buppercut|\bdirect\b/.test(e)
  ) {
    const x = Zf(e);
    return r({
      action: {
        type: "frappe",
        membre: x.membre,
        cible: Kn(x.reste) ?? (x.membre === "pied_d" ? "ventre" : "tete"),
        ...(s && !/\bcharg/.test(e) ? { course: !0 } : {}),
      },
      ecarts: ["renforcer son corps ou une arme avec un élément"],
    });
  }
  const u = /\b(?:par|a) terre\b/.test(e),
    f =
      /\b(?:boules?|lames?|fleches?|spheres?|balles?|disques?|jets?|projectiles?|blocs?|orbes?|dards?|javelots?|meteores?|comete)\b|\blances? d(?:e |')/.test(
        e,
      ),
    p = /\bun(?:e)? (?:[a-z]+ )?(?:pic|pieu|pointe|epine)\b/.test(e) && /\b(?:lanc|envoi|projet|jet|tir|balanc)\w*/.test(e),
    d = /\b(?:orbes?|boules?|spheres?) (?:[\w']+ )*lentes?\b/.test(e)
      ? "orbe"
      : p || (f && !/\b(?:murs?|murailles?|remparts?|barrieres?|pics?|pieux|souffl\w*)\b/.test(e))
        ? null
        : (EA.find(([, x]) => x.test(e))?.[0] ?? null),
    c =
      "(?:boules?|lames?|fleches?|spheres?|jets?|rafales?|bourrasques?|vagues?|murs?|murailles?|remparts?|barrieres?|eclairs?|torrents?|tornades?|flammes?|decharges?|colonnes?|pics?|lances?|tempetes?|souffles?|deluges?|geysers?|cercles?)",
    h = new RegExp(`\\b(?:un|une|d'un|d'une|mon|ma|mes|deux|trois|plusieurs|quelques) (?:[a-z]+ ){0,2}${c}\\b`).test(e),
    g = h
      ? e.replace(
          /\b(?:les|la|le|ses|son|sa|aux|au|l'|cette|ce) ?(?:flammes?|feu|eclairs?|foudre|eau|vagues?|vent|terre)\b(?=.*\b(?:un|une|mon|ma|mes)\b)/g,
          " ",
        )
      : e;
  let b = cm.find(([, x]) => x.test(g))?.[0] ?? null;
  if (!b && /\blevit\w*|\btelekinesie\b/.test(e) && /\b(?:rochers?|pierres?|blocs?|cailloux|debris|gravats)\b/.test(e))
    return r({ action: { type: "pouvoir", element: "terre", forme: "projectile", puissance: um(e), cible: null } });
  const M = /^(?:un |une |des |mon |petite? |grande? |gros )*(?:murs?|murailles?|remparts?|barrieres?|pics?)\s*$/.test(e);
  !b &&
    ((/\bterre\b/.test(e) && !u) ||
      (/\b(?:pierres?|roches?|rochers?)\b/.test(e) && (p || ["mur", "pics"].includes(d) || /\b(?:lame|lance|fleche|boule) de\b/.test(e))) ||
      (d === "pics" && /\b(?:sol|sous)\b/.test(e)) ||
      M ||
      (d === "mur" && /\b(?:dress\w*|cre(?:e|er|ant)|erig\w*|elev\w*|fai(?:s|t|re)|surgi\w*|lev(?:e|er)|invoqu\w*)\b/.test(e))) &&
    (b = !t.maitrise?.length || t.maitrise.includes("terre") || /\b(?:terre|pierres?|roches?|rochers?)\b/.test(e) ? "terre" : t.maitrise[0]);
  const y = /\bondes? (?:de choc|circulaires?|d'energie|repoussantes?|de force)\b|\bonde\b.*\brepouss\w*/.test(e);
  !b && y && (b = !t.maitrise?.length || t.maitrise.includes("vent") ? "vent" : t.maitrise[0]);
  const m =
      y ||
      /^\W*que (?:le|la|les|l')|\b(?:mitraill\w*|cribl\w*|pilonn\w*|canard\w*|electris\w*|incendi\w*|embras\w*|invoqu\w*|sous (?:lui|ses pieds))\b/.test(
        e,
      ) ||
      /\b(?:lanc\w*|envoi\w*|envoy\w*|jet(?:te|er|ant)\w*|balanc\w*|projet\w*|decoch\w*|cre(?:e|er|ant)|fai(?:s|t|re)|dress\w*|lev(?:e|er)|elev\w*|invoqu\w*|convoqu\w*|crach\w*|souffl\w*|liber\w*|relach\w*|lach\w*|dechain\w*|gener\w*|form\w*|concentr\w*|utilis\w*|tir(?:e|er)|surgi\w*|jailli\w*|defer\w*|part|partent|foudroi\w*|electrocut\w*|enflamm\w*|brul\w*|embras\w*|encercl\w*|entour\w*|submerg\w*|repouss\w*|bombard\w*|frapp\w*|touch\w*|mets?|attaqu\w*|canalis\w*|charg\w*|abat\w*|materialis\w*|erig\w*|plac\w*|pos(?:e|er)|vis(?:e|er)|pleuvoir|declench\w*|produi\w*|matraqu\w*|abatt?\w*|aspergeur?|arros\w*|propuls\w*|expuls\w*|command\w*|appel\w*)\b/.test(
        e,
      ),
    S = f || d || /\b(?:eclairs?|flamm\w*|etincelles?)\b/.test(e);
  if (
    b &&
    !/\b(?:ramass\w*|esquiv\w*|evit\w*)\b|\b(?:le|un|du) vent (?:souffl|se lev|tourn)\w*|\bfeu de camp\b|\brafales? de coups\b/.test(e) &&
    (m || h || (S && !/\bje (?!t)/.test(e)))
  ) {
    const x =
        y && /\bondes? de choc\b/.test(e) && !/\b(?:repouss|circulair)\w*/.test(e)
          ? "onde"
          : d === "orbe"
            ? "orbe"
            : y || (!f && /\b(?:embras|incendi|enflamm|brul)\w* (?:l'air|l'espace|tout|la zone|les alentours)\b/.test(e))
              ? "souffle"
              : (d ??
                (/\b(?:sol|terre) sous (?:lui|elle|ses pieds|hatori|hanbushi|mouk|l'adversaire)\b/.test(e) ? "pics" : null) ??
                (b === "foudre" && !f ? "eclair" : (/\bcrach\w*/.test(e) || b === "vent") && !f ? "souffle" : "projectile")),
      T = Kn(
        e
          .replace(
            /\bsous (?:ses|les) pieds\b|\b(?:tends?|tendre|leve|ouvre|joins?|joint|ecarte|plante|pose|plaque|claque|frappe) (?:la|le|ma|les|mes|sa|ses|mon) (?:mains?|bras|paumes?|doigts?|poings?)\b|\b(?:la|les|ma|mes|(?:de|depuis|entre|par|avec) (?:sa|ses|mes|ma|la|les)|du bout des) (?:mains?|paumes?|doigts?|bouche|gueule|poings?|levres?)\b|\bautour de (?:moi|lui)\b/g,
            " ",
          )
          .replace(/\b(?:je|j')\b/.test(e) ? /(?!)/ : /\bdans (?:sa|ses) (?:mains?|paumes?|doigts?|bouche|gueule|poings?)\b/g, " "),
      ),
      O = /\b(?:pendant|durant|en plein|au milieu d'|au sommet d')\b.*\b(?:saut|bond|vol)\b|\ben (?:sautant|bondissant|l'air)\b/.test(e)
        ? { avant: { type: "sauter", vers: "haut" } }
        : {};
    if (/\bderriere (?:lui|elle|hatori|hanbushi|mouk|l'adversaire)\b/.test(e))
      return r({ ...O, action: { type: "pouvoir", element: b, forme: x, puissance: um(e), direction: "derriere_lui" } });
    const N = !T && a ? { direction: a === "devant" ? "devant" : a, distance: i ?? 1.5 } : {};
    return r({ ...O, action: { type: "pouvoir", element: b, forme: x, puissance: um(e), cible: T, ...N } });
  }
  const C =
    e.match(
      /\b(?:de |d'|la |du |l')(glace|metal|acier|bois|lumiere|ombre|tenebres?|poison|acide|sable|lave|magma|plantes?|lianes?|gravite|sang)\b/,
    ) ?? e.match(/\b(?:du|le|onde de|vague de) (son)\b/);
  if (C && m && !$i.test(e)) return r({ rien: !0, ecarts: [`« ${C[1]} » : ce n'est pas un élément du jeu (feu, eau, terre, vent, foudre)`] });
  if (
    !b &&
    !t.objet &&
    /\b(?:un|une|mon|ma|le|la) (?:sort|sortilege|jutsu|technique|pouvoir|magie|attaque magique|attaque elementaire)\b/.test(e) &&
    !/\bcorps\b/.test(e)
  )
    return r({ rien: !0, ecarts: ["quel sort ? dis son élément (feu, eau, terre, vent, foudre) et sa forme"] });
  if (
    /\b(?:frapp\w*|tap\w*|cogn\w*|martel\w*|poing\w*).{0,14}\b(?:le|au|contre le) sol\b|\btap\w* (?:du|des) pieds?\b.*\b(?:terre|sol)\b|\btrembler (?:le sol|la terre)\b|\bpoussiere\b/.test(
      e,
    )
  )
    return r({ action: { type: "frapper_sol" } });
  const E = AA(e),
    A = /(?<!d'|ses |les )\bappui\b|\b(?:rebondi\w*|m'appuie)\b|\belan (?:contre|sur)\b/.test(e);
  if (/\b(?:prends?|prendre|prend) (?:(?:mon |de l'|son )?elan|de la vitesse)\b/.test(e) && !/\bsaut|\bbond/.test(e) && !A) return r({ elan: !0 });
  if (/\b(?:me|se|te) (?:jet(?:te|tes|er)|lanc\w*|precipit\w*)\b/.test(e) && !/\bprecipit/.test(e))
    return r(
      /\b(?:sur|vers|contre) (?:lui|elle|hatori|hanbushi|mouk|l'adversaire|son|mon)\b/.test(e)
        ? { rue: !0, action: { type: "sauter", vers: "adversaire" } }
        : {
            action: {
              type: "esquiver",
              direction: /\b(?:a terre|au sol|a plat)\b/.test(e)
                ? "bas"
                : a === "derriere"
                  ? "arriere"
                  : a === "droite" || /\bdroite?\b/.test(e)
                    ? "droite"
                    : a === "gauche" || /\b(?:gauche|cote)\b/.test(e)
                      ? "gauche"
                      : "arriere",
            },
          },
    );
  if (/\b(?:retomb\w*|atterri\w*|me receptionne|se receptionne)\b/.test(e))
    return r({
      retombe: /\bderriere (?:lui|elle|hatori|hanbushi|mouk|l'adversaire|son|mon)\b/.test(e)
        ? "par_dessus"
        : /\b(?:sur|devant|pres de) (?:lui|elle|hatori|hanbushi|mouk|l'adversaire|son|mon)\b|\blui\b.*\bdessus\b/.test(e)
          ? "adversaire"
          : a,
    });
  if (
    (/\b(?:saut(?:e|es|er|ant)?|bond(?:i|is|it|ir|issant)?|salto|pirouette|cabriole)\b/.test(e) && !/\bcoups? de (?:pied|poing) saute/.test(e)) ||
    A ||
    /\b(?:par|au)[- ]dessus (?:de|d'|du|hatori|hanbushi|mouk|lui)?/.test(e)
  ) {
    const x = /\b(?:par|au)[- ]dessus\b/.test(e),
      T = x && (o || E) && /\bdessus d(?:e la |e l'|u |es |'un |'une |e )(?!lui|elle|hatori|hanbushi|mouk|l'adv|mon adv|son adv)/.test(e),
      O =
        /\b(?:sur|vers|jusqu'a|devant|contre) (?:lui|hatori|hanbushi|mouk|l'adversaire)\b/.test(e) ||
        (/\blui\b.*\bdessus\b|\bsaut\w* dessus\b|\blui saut\w*/.test(e) && !x),
      N = A && !/\bsaut|\bbond/.test(e) && !x,
      q = FM(e.replace(/\b(?:pilier|colonne|arbre|tronc|mur|porte) (?:de |a |sur (?:la|ma) )*(?:gauche|droite)\b/, " "));
    if (E && ["rocher", "caisse", "tonneau"].includes(E.lieu) && !x && !O && !A && !i && /\bsur (?:le|la|les|un|une|des|l')\b/.test(e))
      return r({ deplacement: { vers: "lieu", ...E, ...(s ? { allure: "course" } : {}) } });
    const k = T
      ? "devant"
      : x
        ? "par_dessus"
        : /\bhors de (?:sa |ma )?portee\b/.test(e)
          ? "derriere"
          : O
            ? "adversaire"
            : /\brecul\w*|\barriere\b/.test(e)
              ? "derriere"
              : !q && /\b(?:sur|de|vers) (?:le |un )?cote\b/.test(e)
                ? "gauche"
                : (q ?? (i ? "devant" : null));
    return r({
      action: {
        type: "sauter",
        vers: k,
        ...(i || ["devant", "derriere", "gauche", "droite"].includes(k) ? { distance: i ?? 1.5 } : {}),
        ...(s || /\belan\b/.test(e) ? { elan: !0 } : {}),
      },
      ...(E && /\b(?:sur|contre) /.test(e) ? { surLieu: E } : {}),
      ...(A
        ? {
            appui: {
              appui: ["pilier", "arbre", "porte", "mur"].includes(E?.lieu) ? E.lieu.replace("porte", "mur") : "proche",
              ...(E?.cote ? { cote: E.cote } : {}),
            },
            appuiSeul: N,
          }
        : {}),
    });
  }
  if (
    o &&
    (/\broul(?:e|er|es)\b|\bpouss\w* (?:le|la|un|une|ce|cette)\b/.test(e) ||
      (BM.test(e) && /\bsur (?:sa|son|ses|le|la|lui|hatori|hanbushi|mouk)\b|\blui\b.*\bdessus\b/.test(e)))
  )
    return r({ avant: t.objet ? null : { type: "ramasser", objet: o }, action: { type: "lancer", cible: Kn(e) ?? "torse" } });
  if (/\bdash\w*|\b(?:me|se) propuls\w*|\b(?:pas|bond) eclair\b|\bshunpo\b/.test(e))
    return r({
      action: {
        type: "esquiver",
        dash: !0,
        direction:
          /\b(?:arriere|recul\w*|m'eloign\w*|s'eloign\w*)\b/.test(e) || a === "derriere"
            ? "arriere"
            : /\bgauche\b/.test(e)
              ? "gauche"
              : /\bdroite?\b/.test(e) && !/\btout droit\b/.test(e)
                ? "droite"
                : /\bcote\b/.test(e)
                  ? "gauche"
                  : "avant",
        ...(i ? { distance: Math.min(4, i) } : {}),
      },
    });
  if (/\bgenoux? (?:a|au) (?:terre|sol)\b|\b(?:a|sur) (?:les |mes )?genoux\b|\bm'agenouill\w*|\bs'agenouill\w*/.test(e) && !$i.test(e))
    return r({ pose: "accroupi" });
  if (
    /\b(?:me|se|te) (?:baiss\w*|accroupi\w*)|\b[ms]'accroupi\w*|\b(?:me|se) laiss\w* (?:tomber|choir|glisser)\b|\b(?:me|se) couch\w*|\b[ms]'allong\w*|\ba plat ventre\b|\bplong\w* sous\b|\bcentre de gravite\b|\b(?:me|se) penche\b/.test(
      e,
    )
  )
    return /\bderriere\b/.test(e) && E
      ? r({ deplacement: { vers: "cachette", ...E } })
      : /accroupi/.test(e) && !/\bsous\b/.test(e)
        ? r({ pose: "accroupi" })
        : r({ action: { type: "esquiver", direction: "bas" } });
  if (/\blaiss\w* (?:\w+ ){0,3}passer\b/.test(e)) return r({ vague: !0, action: { type: "esquiver", direction: "arriere" } });
  if (
    /\bj?esquiv\w*|\bevit\w*|\bgliss\w* (?:sur|de|vers) (?:le |un )?cote\b|\bpas (?:de cote|chasse)\b|\broulad\w*|\broul(?:e|er|es)\b|\bplonge\b|\bderob\w*/.test(
      e,
    ) &&
    !/\bfein/.test(e)
  )
    return (
      /\broul|\bplonge/.test(e) && n.push("la roulade : une esquive à la place"),
      r({
        vague: !a && !/\b(?:gauche|droite?|cote|sous)\b/.test(e),
        action: {
          type: "esquiver",
          direction: /\bsous\b/.test(e)
            ? "bas"
            : a === "gauche" || a === "droite"
              ? a
              : a === "derriere"
                ? "arriere"
                : /\bgauche\b/.test(e)
                  ? "gauche"
                  : /\bdroite?\b/.test(e)
                    ? "droite"
                    : /\bcote\b/.test(e)
                      ? "gauche"
                      : "arriere",
        },
      })
    );
  if (/\b(?:m'|s')ecart\w* (?:de |du )(?:sa |la |son |l')?(?:trajectoire|chemin|axe|ligne|passage)\b/.test(e))
    return r({ vague: !a, action: { type: "esquiver", direction: a === "droite" ? "droite" : "gauche" } });
  if (/\bfein\w*|\bfai(?:s|t|re) semblant\b/.test(e)) return r({ rien: !0, ecarts: ["la feinte"] });
  if (/\b(?:pivot\w*|tourne sur|change de (?:direction|cap)|me retourne|fais demi-tour)\b/.test(e) && !$i.test(e))
    return r({ rien: !0, ...(/\bpivot|\btourne/.test(e) ? { ecarts: ["le pivot"] } : {}) });
  if (
    /\b(?:prends?|garde\w*|prendre|mets?|creuse) (?:mes|ses|de la|des|mon|la) distances?\b|\bfui(?:s|t|r)\b(?!.*\bvers le\b)|\bpren\w* la fuite\b(?!.*\bvers le\b)|\b(?:m'|s')enfui\w*|\bhors de (?:sa |ma )?portee\b|\bromp(?:s|t|re) (?:le contact|la distance|le combat)\b|\bbats? en retraite\b|\b(?:me|se) (?:barre|casse|tire)\b|\bdecamp\w*|\bjambes a mon cou\b|\ba l'oppose\b|\bdans (?:la direction opposee|l'autre (?:sens|direction))\b|\bloin d(?:e |')(?:lui|elle|hatori|hanbushi|mouk|l'adversaire|mon adversaire)\b/.test(
      e,
    )
  )
    return r({
      dite: i !== null,
      deplacement: { vers: "recul", distance: i ?? 2, ...(s || /jambes a mon cou/.test(e) ? { allure: "course" } : {}) },
    });
  if (/\btend\w* (?:la|ma|une|sa) jambe\b/.test(e)) return r({ action: { type: "frappe", membre: "pied_d", cible: "tibia_g" } });
  if (/\btourn\w* (?:le|les) (?:dos|talons)\b/.test(e)) return r({ dite: i !== null, deplacement: { vers: "recul", distance: i ?? 1.2 } });
  if (/\brentr\w* dans le (?:lard|tas)\b/.test(e)) return r({ deplacement: { vers: "adversaire", allure: "course" } });
  if (/\b(?:march|pietin|saut)\w* (?:sur )?(?:le|son|ses|les) (?:pieds?|orteils?)\b/.test(e))
    return r({ action: { type: "frappe", membre: "pied_d", cible: Kn(e) } });
  if (
    /\b(?:redui\w*|combl\w*|raccourci\w*|referm\w*) (?:la distance|l'ecart|l'espace|le vide)\b|\b(?:au contact|au corps a corps)\b/.test(e) &&
    !$i.test(e)
  )
    return r({ deplacement: { vers: "adversaire", ...(s ? { allure: "course" } : {}) } });
  if (E && /\b(?:comme|en guise de|pour) (?:couvert\w*|abri|bouclier|protection|rempart|ecran|cachette)\b/.test(e))
    return r({ deplacement: { vers: "cachette", ...E } });
  if (E && /\b(?:me|se|m'|s') ?(?:plac\w*|mets?|gliss\w*|interpos\w*|post\w*) entre\b/.test(e))
    return r({ deplacement: { vers: "lieu", ...E, ...(s ? { allure: "course" } : {}) } });
  if (i && /\bentre (?:nous|(?:lui|elle|hatori|hanbushi|mouk) & moi|moi & \w+)\b/.test(e))
    return r({ dite: !0, deplacement: { vers: "recul", distance: i } });
  if (
    E &&
    !t.tient &&
    /\b(?:me|se|m'|s') ?(?:plaqu\w*|coll\w*|adoss\w*|appui\w*|plac\w*|post\w*|position\w*|install\w*|mets?)\b|\bpren\w* (?:place|position)\b/.test(
      e,
    ) &&
    !/\b(?:entre|garde|couvert)\b/.test(e)
  )
    return r({ deplacement: { vers: /\bderriere\b/.test(e) ? "cachette" : "lieu", ...E, ...(s ? { allure: "course" } : {}) } });
  if (/\blui (?:bloqu\w*|immobilis\w*|coinc\w*|tord\w*)\b/.test(e) && Kn(e)) return r({ action: { type: "saisie", membre: "main_d", cible: Kn(e) } });
  if (/\bbaiss\w* (?:(?:ma|la|sa) garde|(?:les|mes|ses) (?:bras|poings|mains))\b/.test(e)) return r({ pose: "repos" });
  if (/\b(?:lev|remont|mont|ramen|serr)\w* (?:les|mes|ses) (?:poings|mains|bras|avant-bras)\b/.test(e) && !/\b(?:frapp|cogn|abat)\w*/.test(e))
    return r({ posture: !0, action: { type: "garde", zone: /\b(?:ventre|torse|corps|cotes|flancs?)\b/.test(e) ? "torse" : "tete" } });
  if (
    /\b(?:en|ma|sa|la) garde\b|\bgarde (?:haute|basse|levee|relevee|fermee|serree)\b|\bproteg\w*|\bbloqu\w*|\bpar(?:e|er|es|ant|ade)\b|\bdefen(?:d|ds|dre|se)\b|\bcouvr\w*|\bsur (?:mes|ses) gardes\b|\b(?:position|posture) (?:de combat|de garde|defensive|de defense)\b|\bme couvre\b|\bencaiss\w*|\b(?:devi\w*|detourn\w*|intercept\w*|repouss\w*|amorti\w*|absorb\w*|recevoir|recoi\w*|attends?) (?:le|la|son|ses|sa|les|l'|ce|cette) ?(?:coups?|attaques?|poings?|pieds?|frappes?|crochet|direct|choc|assauts?|impact)\b/.test(
      e,
    )
  )
    return r({
      action: {
        type: "garde",
        zone: /\bdevi\w*/.test(e) ? "parade" : /\b(?:ventre|torse|corps|cotes|basse|flancs?|estomac|poitrine)\b/.test(e) ? "torse" : "tete",
      },
    });
  const D = /\b(?:lanc\w*|jet(?:te|tes|er|tant|ant)|balanc\w*|envoi\w*|envoy\w*|projett\w*|projet\w*)\b/.test(e),
    v = /\b(?:le|la|les|l'|lui)\b/.test(e),
    L = t.objet;
  if (/\b(?:pos(?:e|er|es)|lach\w*|laisse tomber|depos\w*)\b/.test(e) && (o || L) && !/\bpose\b.*\bmain\b/.test(e))
    return r({ action: { type: "lacher" } });
  if (D && !$i.test(e) && (o || (L && (v || /\bobjet\b/.test(e))))) {
    const x = /\b(?:droit )?devant (?:lui|elle|moi|soi)\b/.test(e),
      T = x ? null : Kn(e),
      O = !x && (T || /\b(?:lui|dessus|sur|hatori|hanbushi|mouk|vers)\b/.test(e)),
      N = { type: "lancer", ...(O ? { cible: T ?? "torse" } : { direction: a ?? "devant", distance: i ?? 4 }) };
    return r({ avant: L ? null : { type: "ramasser", objet: o }, action: N });
  }
  if (/\bramass\w*/.test(e) && !o) return r({ action: { type: "ramasser", objet: t.vu ?? "plus_proche", ...(s ? { course: !0 } : {}) } });
  if (
    /\b(?:ramass\w*|prends?|prendre|saisi\w*|soulev\w*|attrap\w*|empoign\w*|recuper\w*|m'empar\w*|s'empar\w*|m'arm\w*|s'arm\w*|cherch\w*)\b/.test(
      e,
    ) &&
    !/\bcoups?\b/.test(e) &&
    (o || /\b(?:objet|quelque chose|ce qui traine|truc)\b/.test(e))
  )
    return r({ action: { type: "ramasser", objet: o ?? "plus_proche", ...(s ? { course: !0 } : {}) } });
  if (/\b(?:me|se) (?:degag\w*|liber\w*|debat\w*|defai\w*)\b/.test(e))
    return r(t.tient ? { action: { type: "lacher" } } : { deplacement: { vers: "recul", distance: i ?? 1.2 }, ecarts: ["se dégager : il recule"] });
  if (
    t.tient &&
    /\b(?:tien(?:s|t)|retien(?:s|t)|maintien(?:s|t)|garde) (?:toujours |bien |fermement )?\b|\b(?:le|la) (?:tien|retien|maintien)(?:s|t)\b/.test(e) &&
    !$i.test(e) &&
    !o
  )
    return r({ attendre: !0 });
  if (/\b(?:le|la|l') ?retourn\w*\b/.test(e) && !$i.test(e)) return t.tient ? r({ attendre: !0 }) : null;
  if (!t.tient && /\b(?:prend|arrach|vol|derob|confisqu)\w* (?:son|sa|ses)\b/.test(e) && Kn(e))
    return r({ action: { type: "saisie", membre: "main_d", cible: Kn(e) } });
  if (!t.tient && /\btir\w* (?:sur |par )?(?:son|sa|ses|la|le|les)\b|\b(?:bras|mains?) autour d(?:e|u)\b/.test(e) && Kn(e))
    return r({ action: { type: "saisie", membre: "main_d", cible: Kn(e.replace(/^.*\b(?:bras|mains?) autour d(?:e|u)\b/, " ")) ?? "torse" } });
  if (/\b(?:lach\w*|relach\w*|liber\w*)\b/.test(e)) return r({ action: { type: "lacher" } });
  if (/\b(?:tir(?:e|er|es|ant)|train\w*|entrain\w*)\b/.test(e) && t.tient) return r({ deplacement: { vers: "recul", distance: i ?? 1 } });
  if (/\b(?:pouss\w*|repouss\w*|bouscul\w*)\b/.test(e))
    return r({
      action: {
        type: "frappe",
        membre: "main_d",
        style: "poussee",
        cible: Kn(e.replace(/\b(?:des|de|avec|a) (?:les |mes |ses )?(?:deux |2 )?(?:mains?|paumes?|bras)\b/g, " ")) ?? "torse",
        ...(s ? { course: !0 } : {}),
      },
      ecarts: ["pousser : des deux mains, au torse"],
    });
  if (
    (/\b(?:cles?|prises?) (?:de |d'|a |au |sur )/.test(e) && !/\b(?:decoch|lanc|envoi)\w*/.test(e)) ||
    /\bbras-le-corps\b|\betrein\w*|\bclinch\b/.test(e)
  )
    return r({
      action: { type: "saisie", membre: "main_d", cible: /bras-le-corps/.test(e) ? "torse" : (Kn(e) ?? "torse"), ...(s ? { course: !0 } : {}) },
    });
  if (/\bassomm\w*|\b(?:mets?|mettre) (?:ko|k\.?o\.?|au tapis)\b|\bsonn(?:e|er)\b/.test(e))
    return r({ action: { type: "frappe", membre: "main_d", cible: "tete", ...(s ? { course: !0 } : {}) } });
  const w = /\b(?:je|il|elle|et) contre\b|\bcontre (?:du|d'un|avec)\b/.test(e),
    R = /\b(?:dans|sur|contre) (?:mes|mon|ma) (?!adversaire)\w+/.test(e),
    I =
      !R &&
      ($i.test(e) ||
        w ||
        /\brentr\w* dedans avec\b/.test(e) ||
        (BM.test(e) && Kn(e)) ||
        (/\b(?:mets?|remets?|colle|donne) une\b/.test(e) && Kn(e)) ||
        (/\bvis(?:e|er|es|ant)\b/.test(e) && Kn(e)) ||
        (/\b(?:mets?|mettre|colle\w*|plac\w*|plant\w*|envoi\w*|balanc\w*)\b/.test(e) &&
          /\b(?:poings?|pied|genou|talon|tibia|coude|droite|gauche)\b/.test(e)));
  if (R && $i.test(e)) return null;
  if (
    (D && !I && !/\bune? \w+$/.test(e)) ||
    (!I &&
      /\b(?:renvers\w*|fauch\w*|plaqu\w*|bascul\w*|catapult\w*|propuls\w*|expedi\w*|eject\w*|fai(?:s|t|re) (?:tomber|chuter|basculer|trebucher|voler|valser)|mets? (?:a terre|au sol)|envoi\w* (?:valser|voler|au tapis|au sol|a terre))\b/.test(
        e,
      ))
  ) {
    const x = E && /\b(?:contre|sur|dans|vers)\b/.test(e) ? E : null;
    return r({ action: { type: "projeter", ...(x ? { lieu: x.lieu } : { direction: a ?? "devant" }), distance: i ?? 2 } });
  }
  if (/\bsoulev\w*\b/.test(e) && t.tient) return r({ rien: !0, ecarts: ["le soulever"] });
  if (
    /\b(?:saisi\w*|attrap\w*|agripp\w*|empoign\w*|chop(?:e|er|es)|ceintur\w*|etrangl\w*|immobilis\w*|accroch\w*|tiens?|tient|tenant|retiens?|retenant|empech\w*|enlac\w*|soulev\w*)\b/.test(
      e,
    ) &&
    !/\bcoups?\b/.test(e)
  ) {
    const x = e.match(/\bmain (gauche|droite)\b/),
      T = x && /\b(?:de|avec) (?:la |ma |sa )?main (?:gauche|droite)\b/.test(e) ? x[1] : null;
    return (
      /etrangl/.test(e) && n.push("étrangler : il le saisit à la tête"),
      r({
        action: {
          type: "saisie",
          membre: T === "gauche" ? "main_g" : "main_d",
          cible:
            Kn(e.replace(/\b(?:de|avec) (?:la |ma |sa )?main (?:gauche|droite)\b|(?<!\b(?:par|a|de|sur|dans) )\b(?:le |la |l')ceintur\w*/g, " ")) ??
            (/etrangl/.test(e) ? "tete" : "torse"),
          ...(s ? { course: !0 } : {}),
        },
      })
    );
  }
  if (I) {
    const x = Zf(e),
      T =
        zM.test(e) ||
        /\bcoups? de (?:baton|perche|branche|gourdin|caisse|brique|pierre)\b/.test(e) ||
        /\b(?:tranch\w*|transperc\w*|entaill\w*|taillad\w*)\b/.test(e);
    (x.ecart && n.push(x.ecart),
      (T || (t.objet && /\bavec(?: (?:lui|elle|l'objet|ca|celui-ci))?\s*$/.test(e))) && n.push("les armes : il frappe à main nue"));
    const O = /\b(?:series?|rafales?|avalanche|enchaine\w*|pluie|multitude) (?:de |les )(?:\w+ )?(?:coups?|poings?|directs?|crochets?)\b/.test(e)
        ? 3
        : Math.min(
            3,
            Math.round(IM[e.match(/\b(deux|trois|quatre|cinq|plusieurs) (?:\w+ )?(?:coups?|directs?|crochets?|poings?|fois)\b/)?.[1]] ?? 1),
          ),
      N =
        x.balaye && /\bjambes\b/.test(e)
          ? "tibia_g"
          : (Kn(x.reste) ?? (x.balaye ? "tibia_g" : (x.defaut ?? (x.membre === "pied_d" ? "ventre" : "tete"))));
    return (
      /^(?:tibia|pied)_/.test(N) && !x.dit && !T && (x.membre = "pied_d"),
      r({
        action: { type: "frappe", membre: x.membre, cible: N, ...RA(e, x.membre), ...(s ? { course: !0 } : {}) },
        fois: O,
        ...(/\b(?:aerien\w*|en l'air|en plein (?:vol|saut)|saute)\b/.test(e) ? { enLair: !0 } : {}),
      })
    );
  }
  if (zM.test(e) && /\b(?:degain\w*|sors|tire|prends|brandi\w*|empoign\w*)\b/.test(e))
    return r({ rien: !0, ecarts: ["les armes : il se bat à main nue"] });
  const _ = (x) => r({ dite: i !== null, deplacement: { ...x, ...(s ? { allure: "course" } : {}) } });
  /\bteleport\w*/.test(e) && n.push("se téléporter : il y va à pied");
  const P = /\bramp(?:e|er|es|ant)\b|\ba quatre pattes\b/.test(e);
  if ((P && n.push("ramper : il marche"), E && /\bmets?\b.*\bentre\b/.test(e))) return _({ vers: "cachette", ...E });
  if (/\b(?:cach\w*|planqu\w*|abri|abriter|a couvert|m'abrite|refugi\w*)\b/.test(e))
    return _({ vers: "cachette", lieu: E?.lieu ?? (/\bderriere\s*$/.test(e) && t.lieu ? t.lieu : "proche"), ...(E?.cote ? { cote: E.cote } : {}) });
  if (
    /\b(?:contourn\w*|dans son dos|par[- ]derriere)\b|\btourn\w* autour\b/.test(e) ||
    (/\b(?:pass\w*|vais|va|cours|court|gliss\w*|file|aller|courir|place|arriv\w*|surgi\w*|teleport\w*)\b/.test(e) &&
      /\bderriere (?:lui|hatori|hanbushi|mouk|l'adversaire)\b/.test(e))
  )
    return _({ vers: "derriere_lui" });
  const z =
    /\b(?:recul\w*|avanc\w*|approch\w*|rapproch\w*|march\w*|vais|va|aller|deplac\w*|decal\w*|eloign\w*|ecart\w*|rejoin\w*|pas (?:en|vers|a|sur)|recoll\w*|revien\w*|fui(?:s|t|r)|fuite|regagn\w*|travers\w*|gliss\w*|retourne|monte|grimpe|fais .*\bpas|fait .*\bpas|fai(?:s|t|re) (?:[a-z0-9.]+ ){1,2}metres?|dirig\w*|remont\w*|file|filer|fil(?:es|ant)|long(?:e|er|eant)|teleport\w*)\b|\bfai(?:s|t|re) le tour\b|\brentre\w* dedans\b/.test(
      e,
    ) ||
    s ||
    P;
  return E && /\bderriere\b/.test(e) && !z
    ? _({ vers: "cachette", ...E })
    : z
      ? /\btravers\w* (?:la cour|l'arene|le terrain|la place)\b/.test(e)
        ? _({ vers: "avant", distance: i ?? 4 })
        : /\bremont\w*\b/.test(e) && !i && !E && !a
          ? null
          : /\ba .{1,14}\b(?:metres?|m|pas) d(?:e |')(?:lui|elle|hatori|hanbushi|mouk|l'adversaire)\b/.test(e)
            ? _({ vers: "adversaire" })
            : /\blong(?:e|er|eant)\b/.test(e) && (a === "gauche" || a === "droite")
              ? _({ vers: a, distance: i ?? 1.5 })
              : /\b(?:recul\w*|en arriere)\b/.test(e) && !(E && /\b(?:jusqu'|vers|contre|derriere)/.test(e))
                ? _({ vers: "recul", distance: i ?? 1.2 })
                : /\bm'ecart\w*|\bs'ecart\w*/.test(e) && (a === "gauche" || a === "droite")
                  ? _({ vers: a, distance: i ?? 1.5 })
                  : /\b(?:eloign\w*|m'ecart\w*|s'ecart\w*)\b/.test(e)
                    ? _({ vers: "recul", distance: i ?? (s ? 4 : 2) })
                    : E && (!/\b(?:du|de la|de l'|d'un|d'une) (?:pilier|arbre|mur)\b/.test(e) || /\ble tour\b|\bautour\b/.test(e))
                      ? _({ vers: /\bderriere\b/.test(e) ? "cachette" : "lieu", ...E })
                      : a === "gauche" || a === "droite"
                        ? _({ vers: a, distance: i ?? 1.5 })
                        : i
                          ? _({ vers: "avant", distance: i })
                          : a === "devant" && !UM.test(e)
                            ? _({ vers: "avant", distance: 2 })
                            : { ..._({ vers: "adversaire" }), flou: !UM.test(e) && !/\bdedans\b/.test(e) }
      : null;
}
var CA = (e) =>
    e
      .replace(/\s*,\s*(?=puissance (?:maximale|maxi?\b|minimale|\d))/g, " ")
      .replace(
        /(dedans)?\s*,\s*(?:le |mon |ma )?(coude|epaule|genou) (?:en avant|en premier|le premier|leve)\b/g,
        (t, n, r) => (n ?? "") + " avec mon " + r + (n ? " dans le torse" : ""),
      ),
  LA = (e) =>
    /^\W*(?:une? )?(?:gauche|droite)(?:[ ,]+(?:et |puis )?(?:une? )?(?:gauche|droite))+\W*$/.test(e)
      ? [...e.matchAll(/gauche|droite/g)].map((t) => "une " + t[0]).join(", ")
      : e,
  jM = "un coup donné en plein saut : il saute, et pourra frapper une fois retombé";
function pm(e, { tient: t = !1, objet: n = !1, grimoire: r = [], adversaire: i = "l'adversaire", maitrise: s = null, sabre: sabreCtx = !1, mural: muralCtx = !1, creations: creationsCtx = null } = {}) {
  const a = [...e.matchAll(/\*([^*]+)\*/g)].map((w) => w[1].trim()),
    o =
      (e
        .replace(
          /\*[^*]+\*/g,
          `
`,
        )
        .match(/^\s*[-–—]\s*(.+)$/m) || [])[1]?.trim() || null,
    l = nommerCreations(LA(CA($f(a.length ? a.join(" puis ") : e.replace(/^\s*[-–—]\s*.+$/gm, " ")))), creationsCtx),
    u = PA(l),
    f = { tient: t, objet: n, grimoire: r, maitrise: s, sabre: sabreCtx, mural: muralCtx, creations: creationsCtx },
    p = [];
  let d = null,
    c = null;
  for (const { s: w, lien: R } of u) {
    const I = NM.find(([, T]) => T.test(w))?.[0],
      _ = OM.find(([, T]) => T.test(w))?.[0];
    (I && (f.vu = I), _ && (f.lieu = _));
    const P = p.at(-1)?.action?.type === "pouvoir" ? p.at(-1).action : null;
    if (
      P &&
      /\b(?:la|le|l'|les|en|l'en) ?(?:relach|lach|lanc|envoi|projet|dirig|abat|liber|jet|asperg|arros|inond|bombard|propuls|repouss|expuls|recouvr|noi)\w*/.test(
        w,
      ) &&
      !cm.some(([, T]) => T.test(w))
    ) {
      ((P.cible = Kn(w) ?? P.cible), /\b(?:propuls|repouss)\w*/.test(w) && (P.forme = "souffle"), (d = null));
      continue;
    }
    if (P && !P.cible && !$i.test(w) && /\b(?:vis|cibl)(?:e|er|es|ant)\b/.test(w) && Kn(w)) {
      P.cible = Kn(w);
      continue;
    }
    if (
      P &&
      cm.find(([, T]) => T.test(w))?.[0] === P.element &&
      /^(?:la|le|les|l'|cette|ce|ces|mon|ma|mes|sa|son|ses) ?[a-z]+ (?:s'abat|abat|frapp|tomb|jailli|fonc|part|fil|fus|explos|touch|percut|deferl|s'enroul|envelopp|englout)\w*/.test(
        w,
      )
    ) {
      P.cible = Kn(w) ?? P.cible;
      continue;
    }
    if (
      P &&
      d &&
      !/\b(?:je|j'|tu|il|elle|on|hatori|hanbushi|mouk)\b/.test(d) &&
      /^(?:vient |va |le |la |l'|lui )*(?:frapp|touch|percut|heurt|atteint|atteindre|submerg|envelopp|englout|brul|repouss|renvers|balay|s'abat|abat|fonc|fil|fus|travers|transperc|explos|eclat|emport|fouett|enflamm)\w*/.test(
        w,
      )
    ) {
      P.cible = Kn(w) ?? P.cible;
      continue;
    }
    const z = kM(w, f);
    if (!z) {
      const T = p.at(-1)?.action,
        O = Kn(w);
      if (O && T && ["frappe", "saisie"].includes(T.type) && (/puis|ensuite|enfin|et/.test(R) || (Kn(d ?? "") && /,/.test(R)))) {
        const q = p.at(-1).fois > 1;
        (q && (p.at(-1).fois = 1),
          p.push({
            action: { type: T.type, membre: q ? ({ main_d: "main_g", main_g: "main_d" }[T.membre] ?? T.membre) : T.membre, cible: O },
            ecarts: [],
          }),
          (d = w));
        continue;
      }
      const N = Zf(w);
      if ((N.dit && !Kn(N.reste) && (c = N), d && p.length)) {
        const q = kM(d + " " + w, d.ctx ?? f);
        q &&
          JSON.stringify(q.action ?? q.deplacement) !== JSON.stringify(p.at(-1).action ?? p.at(-1).deplacement) &&
          (q.action?.type ?? "d") === (p.at(-1).action?.type ?? "d") &&
          (p[p.length - 1] = q);
      } else (Yf.test(w) || /\ben courant\b/.test(w)) && p.push({ courir: !0, ecarts: [] });
      continue;
    }
    (c && z.action?.type === "frappe" && !Zf(w).dit && ((z.action.membre = c.membre), c.ecart && z.ecarts.push(c.ecart)),
      z.action && (c = null),
      (z.lien = R),
      z.action?.type === "pouvoir" && z.action.forme === "mur" && (f.lieu = "mur"),
      p.push(z),
      (d = w));
    const x = z.action?.type;
    (x === "saisie" && (f.tient = !0),
      x === "ramasser" && (f.objet = !0),
      ["projeter", "lacher"].includes(x) && (f.tient = !1),
      ["lancer", "lacher"].includes(x) && (f.objet = !1));
  }
  const h = [],
    g = [];
  let b = !1,
    M = null,
    y = !1,
    m = !1,
    S = !1,
    C = t;
  const E = () => g.at(-1),
    A = (w) => g.push(w),
    D = (w) => w && (w.vers === "adversaire" || w.vers === "avant");
  if (
    (p.forEach((w, R) => {
      if ((h.push(...w.ecarts), w.attendre)) {
        m = !0;
        return;
      }
      if (w.nie) {
        S = !0;
        return;
      }
      if (w.rien) return;
      if (w.elan) {
        b = !0;
        return;
      }
      if (w.courir) {
        y = !0;
        return;
      }
      if (w.retombe !== void 0) {
        const x = E()?.action;
        if (w.retombe && x?.type !== "sauter") {
          (A({
            action: {
              type: "sauter",
              vers: w.retombe,
              ...(["par_dessus", "adversaire"].includes(w.retombe) ? {} : { distance: 1.5 }),
              ...(b ? { elan: !0 } : {}),
              ...(M ?? {}),
            },
          }),
            (b = !1),
            (M = null));
          return;
        }
        x?.type === "sauter" && w.retombe && ((x.vers = w.retombe), ["par_dessus", "adversaire"].includes(w.retombe) || (x.distance ??= 1.5));
        return;
      }
      if (
        (/\b(?:pour|afin)\b/.test(w.lien ?? "") &&
          ((w.action?.type === "projeter" && ["frappe", "pouvoir", "lancer"].includes(E()?.action?.type)) ||
            (w.action?.type === "garde" && E()?.deplacement?.vers === "cachette") ||
            (m && !g.length))) ||
        w.saute
      )
        return;
      const I = w.action,
        _ = p.slice(R + 1).find((x) => x.action || x.deplacement || x.appui);
      let P = E();
      if (w.pose) {
        if (_?.action?.type === "ramasser") return;
        if (w.pose === "accroupi" && _?.action) {
          A({ action: { type: "esquiver", direction: "bas" } });
          return;
        }
        A({ pose: w.pose });
        return;
      }
      if (w.posture && ["pouvoir", "garde"].includes(_?.action?.type)) return;
      if (
        (w.avant && A({ action: w.avant }),
        w.appui?.appui === "proche" &&
          P?.surLieu &&
          ["pilier", "arbre", "mur", "porte"].includes(P.surLieu.lieu) &&
          ((w.appui = { appui: P.surLieu.lieu.replace("porte", "mur"), ...(P.surLieu.cote ? { cote: P.surLieu.cote } : {}) }),
          (b ||= !!P.action.elan),
          g.pop(),
          (P = E())),
        w.appuiSeul && P?.action?.type === "sauter" && !P.action.appui)
      ) {
        (Object.assign(P.action, w.appui),
          P.action.vers === "haut" && (P.action.vers = "adversaire"),
          _?.deplacement?.vers === "adversaire" && ((P.action.vers = "adversaire"), delete P.action.distance, (_.saute = !0)));
        return;
      }
      if (w.appui && w.appuiSeul && (_?.action?.type === "sauter" || p.slice(R + 1).some((x) => x.enLair || x.retombe !== void 0))) {
        ((M = w.appui),
          w.action?.elan && (b = !0),
          P?.deplacement &&
            !P.action &&
            (P.deplacement.allure === "course" && (b = !0),
            w.appui.appui === "proche" &&
              ["pilier", "arbre", "mur", "porte"].includes(P.deplacement.lieu) &&
              (M = { appui: P.deplacement.lieu.replace("porte", "mur"), ...(P.deplacement.cote ? { cote: P.deplacement.cote } : {}) }),
            g.pop()));
        return;
      }
      if (
        w.vague &&
        P?.deplacement &&
        ["gauche", "droite", "recul"].includes(P.deplacement.vers) &&
        P.deplacement.distance <= 1.5 &&
        !P.deplacement.allure
      ) {
        (g.pop(), A({ action: { type: "esquiver", direction: P.deplacement.vers === "recul" ? "arriere" : P.deplacement.vers } }));
        return;
      }
      if (w.vague && (P?.action?.type === "esquiver" || (P && /\b(?:pour|afin)\b/.test(w.lien ?? "")))) return;
      const z = /\ben$/.test((w.lien ?? "").trim());
      if (
        (I && P?.action && ((I.type === "esquiver" && P.vague && !w.vague) || (z && I.type === P.action.type && I.type !== "frappe")) && g.pop(),
        z && I?.type === "sauter" && P?.action?.type === "frappe")
      ) {
        (h.push(jM), g.pop(), A({ action: { type: "sauter", vers: "adversaire", ...(P.action.course ? { elan: !0 } : {}) } }));
        return;
      }
      if (I?.type === "sauter") {
        P?.deplacement &&
          !P.action &&
          (D(P.deplacement) || P.deplacement.vers === "lieu") &&
          (P.deplacement.allure === "course" && (b = !0),
          w.appui?.appui === "proche" &&
            ["pilier", "arbre", "mur"].includes(P.deplacement.lieu) &&
            (w.appui = { appui: P.deplacement.lieu, ...(P.deplacement.cote ? { cote: P.deplacement.cote } : {}) }),
          g.pop());
        const x = w.appui ?? M,
          T = {
            type: "sauter",
            vers: I.vers ?? (x ? "adversaire" : "haut"),
            ...(I.distance ? { distance: I.distance } : {}),
            ...(I.elan || b ? { elan: !0 } : {}),
            ...(x ?? {}),
          };
        ((M = null), (b = !1), A({ action: T, ...(w.surLieu ? { surLieu: w.surLieu } : {}), ...(w.rue ? { rue: !0 } : {}) }));
        return;
      }
      if (w.enLair) {
        (h.push(jM),
          P?.action?.type === "sauter"
            ? P.action.vers === "haut" && (P.action.vers = "adversaire")
            : (D(P?.deplacement) && g.pop(),
              A({ action: { type: "sauter", vers: "adversaire", ...(b ? { elan: !0 } : {}), ...(M ?? {}) } }),
              (M = null),
              (b = !1)));
        return;
      }
      if (I) {
        const lie = gestesLies(P, I);
        if (lie) {
          (lie === "passe" || (g.pop(), A({ action: lie })), w.puis && A(w.puis));
          return;
        }
        if (
          (P?.rue && ["frappe", "saisie"].includes(I.type) && (g.pop(), (I.course = !0)),
          P?.action?.type === "sauter" && P.action.vers === "haut" && ["frappe", "saisie"].includes(I.type) && (P.action.vers = "adversaire"),
          I.type === "projeter" &&
            !C &&
            P?.action?.type === "sauter" &&
            P.action.vers === "adversaire" &&
            (g.pop(), A({ action: { type: "saisie", membre: "main_d", cible: "torse", course: !0 } }), (C = !0)),
          y && ["frappe", "saisie", "ramasser"].includes(I.type) && (I.course = !0),
          (y = !1),
          ["frappe", "saisie", "ramasser"].includes(I.type) &&
            P?.deplacement &&
            !P.action &&
            (D(P.deplacement) || (I.type === "ramasser" && P.deplacement.vers === "lieu")) &&
            (P.deplacement.allure === "course" && (I.course = !0), g.pop()),
          I.type === "projeter" && !C)
        ) {
          const T = P?.deplacement && !P.action && D(P.deplacement) ? g.pop().deplacement.allure === "course" : !1;
          (h.some((O) => /tient/.test(O)) || h.push("il ne le tient pas encore : il le saisit d'abord"),
            A({ action: { type: "saisie", membre: "main_d", cible: "torse", ...(T || y ? { course: !0 } : {}) } }),
            (y = !1));
        }
        if (
          (I.type === "saisie" && (C = !0),
          ["projeter", "lacher"].includes(I.type) && (C = !1),
          ["ramasser", "frapper_sol", "garde", "lacher"].includes(I.type) && JSON.stringify(P?.action) === JSON.stringify(I))
        )
          return;
        const x = { main_d: "main_g", main_g: "main_d" };
        for (let T = 0; T < (w.fois ?? 1); T++)
          A({
            ...(w.vague ? { vague: !0 } : {}),
            action: T % 2 && x[I.membre] ? { ...I, membre: x[I.membre], course: void 0 } : T ? { ...I, course: void 0 } : I,
          });
        if (I.type === "mouvement" && P?.deplacement && !P.action && D(P.deplacement) && Jr(I.suite[0].id)?.portee && g.length > 1) g.splice(g.length - 2, 1);
        w.puis && A(w.puis);
        return;
      }
      if (w.deplacement) {
        if (w.flou && P?.deplacement && !P.action) {
          ((w.deplacement.allure || y) && (P.deplacement.allure = "course"), (y = !1));
          return;
        }
        if (
          w.deplacement.vers === "cachette" &&
          P?.deplacement &&
          !P.action &&
          ((P.deplacement.vers === "lieu" && P.deplacement.lieu === w.deplacement.lieu) || (P.deplacement.vers === "recul" && !P.dite))
        ) {
          const x = g.pop().deplacement;
          (x.allure && (w.deplacement.allure = x.allure), x.cote && !w.deplacement.cote && (w.deplacement.cote = x.cote));
        }
        if (
          (y && ((w.deplacement.allure = "course"), (y = !1)),
          P?.deplacement && !P.action && P.deplacement.vers === w.deplacement.vers && P.deplacement.lieu === w.deplacement.lieu)
        ) {
          (w.deplacement.allure && (P.deplacement.allure = w.deplacement.allure),
            w.deplacement.vers === "recul" &&
              (w.dite || (!P.dite && w.deplacement.distance > P.deplacement.distance)) &&
              (P.deplacement.distance = w.deplacement.distance));
          return;
        }
        A({ deplacement: w.deplacement, ...(w.dite ? { dite: !0 } : {}) });
      }
    }),
    M && A({ action: { type: "sauter", vers: "adversaire", ...(b ? { elan: !0 } : {}), ...M } }),
    g.length > lm && (h.push(`plus de ${lm} gestes d'affilée : la suite attendra le prochain tour`), (g.length = lm)),
    g.some((w) => w.action?.type === "projeter"))
  )
    for (let w = h.length - 1; w >= 0; w--) h[w] === "le soulever" && h.splice(w, 1);
  (/\b(?:s'ils?|s'elles?|si (?:jamais )?(?:on|elle|hatori|hanbushi|mouk|(?:l'|mon |son )(?:adversaire|ennemi)))\b/.test(l) &&
    g.length &&
    h.push("la condition (« si… ») : il agit tout de suite"),
    g.forEach((w, R) => {
      (delete w.dite, delete w.surLieu, delete w.rue, delete w.vague);
      for (const I of Object.keys(w.action ?? {})) (w.action[I] === void 0 || w.action[I] === null) && delete w.action[I];
      R && !["projeter", "lancer"].includes(w.action?.type) && (w.si = "toujours");
    }),
    g.forEach((w, R) => {
      w.action?.zone === "parade" && R < g.length - 1 && (w.action.zone = "tete");
    }));
  const v = g[0] ?? {},
    L = !g.length;
  return (
    L && S && !h.length && (m = !0),
    L && !m && !o && !h.length
      ? h.push("je n'ai pas compris cette phrase")
      : L && !m && !o && l.trim() && !h.some((w) => /compris/.test(w)) && h.push("rien d'autre n'a été compris"),
    {
      deplacement: v.deplacement ?? null,
      action: v.action ?? null,
      pose: v.pose ?? null,
      etapes:
        g.length > 1
          ? g.map((w) => ({
              deplacement: w.deplacement ?? null,
              action: w.action ?? null,
              ...(w.pose ? { pose: w.pose } : {}),
              ...(w.si ? { si: w.si } : {}),
            }))
          : null,
      paroles: o,
      comprehension: L ? (m ? "il attend" : o && !h.length ? "il parle" : null) : UA(g, i),
      ecart: h.length ? [...new Set(h)].join(" ; ") : null,
    }
  );
}
var IA = {
    tete: "à la tête",
    torse: "au torse",
    ventre: "au ventre",
    bassin: "au bassin",
    bras: "au bras",
    avantbras: "à l'avant-bras",
    main: "à la main",
    jambe: "à la jambe",
    tibia: "au tibia",
    pied: "au pied",
  },
  DA = new Set(["main", "jambe"]),
  Jf = (e) => {
    const [t, n] = (e ?? "torse").split("_");
    return IA[t] + (n ? " " + (n === "g" ? "gauche" : DA.has(t) ? "droite" : "droit") : "");
  },
  zu = (e) => String(Math.round(e * 10) / 10).replace(".", ",") + " m",
  Bu = {
    pilier: "le pilier",
    arbre: "l'arbre",
    mur: "le mur",
    porte: "la porte",
    rocher: "le rocher",
    caisse: "la caisse",
    tonneau: "le tonneau",
    centre: "le centre de la cour",
    proche: "l'abri le plus proche",
    baton: "le bâton",
    brique: "la brique",
    plus_proche: "l'objet le plus proche",
  },
  fm = {
    gauche: "sur la gauche",
    droite: "sur la droite",
    devant: "devant lui",
    derriere: "derrière lui",
    derriere_lui: "dans le dos de l'adversaire",
  },
  NA = {
    projectile: "une boule",
    mur: "un mur",
    souffle: "un souffle",
    pics: "des pics",
    eclair: "un éclair",
    orbe: "une orbe lente",
    onde: "une onde de choc",
    bouclier: "un bouclier",
  },
  OA = { feu: "de feu", eau: "d'eau", terre: "de terre", vent: "de vent", foudre: "de foudre" };
function UA(e, t = "l'adversaire") {
  const n = (i) => {
      const s = i.deplacement,
        a = i.action,
        o = s?.allure === "course" || a?.course;
      if (i.pose) return { accroupi: "s'accroupit", repos: "se relâche", brasleves: "lève les bras" }[i.pose] ?? "change de pose";
      if (a)
        return {
          frappe: () =>
            (o ? "court et frappe " : "frappe ") +
            (a.style === "poussee"
              ? "des deux mains "
              : { main_d: "du poing droit ", main_g: "du poing gauche ", pied_d: "du pied " }[a.membre] +
                ({ crochet: "en crochet ", uppercut: "en uppercut ", circulaire: "en fouettant " }[a.style] ?? "")) +
            Jf(a.cible),
          saisie: () => (o ? "court et saisit " : "saisit ") + t + " " + Jf(a.cible),
          projeter: () =>
            "projette " +
            t +
            " " +
            (a.lieu ? "contre " + Bu[a.lieu] : ({ derriere: "par-derrière" }[a.direction] ?? fm[a.direction] ?? "devant lui")),
          garde: () => (a.zone === "parade" ? "guette le coup pour le dévier" : "se met en garde " + (a.zone === "torse" ? "basse" : "haute")),
          lacher: () => "lâche prise",
          mouvement: () => a.suite.map(gesteRaconte).join(", puis "),
          ramasser: () => (o ? "court ramasser " : "ramasse ") + Bu[a.objet],
          lancer: () => "lance l'objet " + (a.cible ? Jf(a.cible) : (fm[a.direction] ?? "devant lui")),
          frapper_sol: () => "frappe le sol",
          esquiver: () =>
            a.dash
              ? "fait un dash " + { avant: "vers " + t, gauche: "à gauche", droite: "à droite", arriere: "en arrière" }[a.direction]
              : a.direction === "bas"
                ? "se baisse"
                : "esquive " + { gauche: "à gauche", droite: "à droite", arriere: "en arrière" }[a.direction],
          sauter: () =>
            [
              a.elan && "prend son élan",
              a.appui && "prend appui sur " + (a.appui === "proche" ? "ce qui est proche" : Bu[a.appui]),
              "saute " +
                ({ haut: "sur place", par_dessus: "par-dessus " + t, adversaire: "sur " + t }[a.vers] ??
                  { gauche: "à gauche", droite: "à droite", devant: "en avant", derriere: "en arrière" }[a.vers] +
                    (a.distance ? ", à " + zu(a.distance) : "")),
            ]
              .filter(Boolean)
              .join(", ")
              .replace(/, (?=saute)/, " et "),
          pouvoir: () =>
            (!a.nom && ["mur", "bouclier"].includes(a.forme) ? "dresse " : !a.nom && a.forme === "onde" ? "libère " : "lance ") +
            (a.nom ? "« " + a.nom + " »" : NA[a.forme] + " " + OA[a.element]) +
            (a.cible ? " " + Jf(a.cible) : a.direction ? " " + fm[a.direction] : "") +
            (a.puissance !== 3 && !a.nom ? ", puissance " + a.puissance : ""),
        }[a.type]();
      const l = o ? "court " : "marche ";
      return {
        adversaire: () => l + "vers " + t,
        recul: () => (o ? "recule en courant de " : "recule de ") + zu(s.distance),
        avant: () => (o ? "court sur " : "avance de ") + zu(s.distance),
        gauche: () => l + "à gauche, " + zu(s.distance),
        droite: () => l + "à droite, " + zu(s.distance),
        derriere_lui: () => (o ? "court se placer " : "passe ") + "derrière " + t,
        lieu: () =>
          l +
          "vers " +
          Bu[s.lieu] +
          (s.cote ? " " + { gauche: "de gauche", droite: "de droite", derriere: "derrière lui", devant: "devant lui" }[s.cote] : ""),
        cachette: () => (o ? "court se cacher " : "se cache ") + (s.lieu === "proche" ? "au plus près" : "derrière " + Bu[s.lieu]),
      }[s.vers]();
    },
    r = e.map(n);
  return r.length < 2 ? (r[0] ?? null) : r.slice(0, -1).join(", ") + ", puis " + r.at(-1);
}
function FA(e, t, { compteRendu: n = null, outils: r = !1 } = {}) {
  return `Tu es l'interprète d'un jeu de duel au tour par tour en 3D. Un joueur décrit en français ce que fait son personnage.
Règles d'écriture : *texte entre étoiles* = action ; une ligne qui commence par "- " = paroles dites à voix haute ; le reste est aussi à lire comme une intention.
Traduis l'intention en UN plan que le moteur sait jouer, avec SEULEMENT ce vocabulaire :
- deplacement : null, ou {"vers": "adversaire" | "recul" | "gauche" | "droite" | "avant", "distance": mètres (ignoré pour "adversaire"), "allure": "marche" | "course"}. "course" s'il court, fonce, charge, se précipite.
  Aussi : {"vers": "derriere_lui"} (passer dans le dos de l'adversaire), {"vers": "lieu", "lieu": "pilier" | "arbre" | "mur" | "porte" | "rocher" | "caisse" | "tonneau" | "centre"} et {"vers": "cachette", "lieu": un de ces lieux ou "proche"} (se mettre derrière, hors de vue de l'adversaire). "cote" ("gauche" | "droite" | "devant" | "derriere") si le joueur dit lequel.
- action : null, ou {"type": "frappe" | "saisie" | "projeter" | "garde" | "lacher" | "ramasser" | "lancer" | "frapper_sol" | "sauter" | "esquiver" | "pouvoir", ...}
  - frappe : "membre" ("main_d" | "main_g" | "pied_d"), "cible" (partie de l'ADVERSAIRE : "tete" | "torse" | "ventre" | "bassin" | "bras_g" | "bras_d" | "main_g" | "main_d" | "jambe_g" | "jambe_d" ; plus précis : "avantbras_g/d", "tibia_g/d", "pied_g/d"). "style" si le joueur dit la forme : "crochet" | "uppercut" | "poussee" (des deux mains, pour le repousser) pour la main, "circulaire" pour le pied. Un coup s'approche tout seul s'il est trop loin : pas besoin de deplacement en plus.
  - saisie : "membre" ("main_d" ou "main_g"), "cible" comme ci-dessus. Elle s'approche aussi toute seule.
  - projeter : seulement si le personnage TIENT déjà l'adversaire ; "direction" ("devant" | "gauche" | "droite" | "derriere", vue depuis le personnage), "distance" en mètres (0,5 à 4) ; ou "lieu" (comme pour deplacement) s'il le projette contre quelque chose.
  - garde : "zone" ("tete" | "torse").
  - sauter : "vers" ("haut" = sur place | "devant" | "gauche" | "droite" | "derriere" | "adversaire" = retombe devant lui | "par_dessus" = au-delà de lui), "distance" en mètres (0,4 à 10), "elan": true s'il court avant de sauter ou si c'est à plus de 5 m, et s'il prend appui sur quelque chose : "appui" ("pilier" | "arbre" | "mur" | "proche") et "cote" ("gauche" | "droite" | "devant" | "derriere") s'il dit de quel côté. Les personnages font des bonds de légende (près de 3 m de haut, 5 m de long sans élan) ; la physique dira où il retombe.
  - esquiver : "direction" ("gauche" | "droite" | "arriere" | "bas" = se baisse). Un bond court et rapide, sans quitter l'adversaire des yeux. Avec "dash": true, une poussée rasante bien plus longue ("distance" jusqu'à 4 m), aussi vers "avant" (vers l'adversaire).
  - lacher : rien de plus (lâche l'adversaire ou l'objet tenu).
  - ramasser : "objet" ("caisse" | "tonneau" | "rocher" | "baton" | "brique" | "plus_proche"). Il va le chercher tout seul.
  - lancer : seulement s'il TIENT un objet ; "cible" (partie de l'adversaire, comme pour frappe) OU "direction" ("devant" | "gauche" | "droite" | "derriere") avec "distance" en mètres.
  - frapper_sol : frappe le sol du poing et soulève un nuage de poussière (écran, aveuglement).
  - pouvoir : le personnage sculpte un élément qu'il MAÎTRISE (voir la situation). "element" ("feu" | "eau" | "terre" | "vent" | "foudre"), "forme" ("projectile" : une boule, une lame, une lance qui part vers la cible | "mur" : une paroi qui surgit entre eux ou à un endroit | "souffle" : un cône qui balaie et repousse | "pics" : des pointes qui jaillissent du sol sous la cible | "eclair" : un trait instantané), "puissance" de 1 à 5 selon l'ampleur décrite, "cible" (partie de l'adversaire) OU "direction" ("devant" | "gauche" | "droite" | "derriere" ; "derriere_lui" = dans le dos de l'adversaire) + "distance", et "nom" si le joueur nomme sa technique ou cite une technique de son grimoire (reprends alors ses réglages).
  - mouvement : un geste de la bibliothèque, "geste" : ${gesteVocabulaire()}. "zone" ("tete" | "torse" | "ventre") ou "cote" ("g" | "d") si le joueur les dit. À utiliser pour le sabre (s'il en a un), les acrobaties, l'énergie qui tient les appuis (marcher sur l'eau, monter aux murs) et le dash qu'on ne voit pas.
- pose : null ou "repos" | "garde" | "accroupi" | "brasleves" (seulement si aucune action ne la donne déjà).
- paroles : le texte dit à voix haute, ou null.
- comprehension : une phrase courte, au présent, qui résume ce que le personnage va faire.
- ecart : null, ou une phrase courte qui dit ce que le moteur ne sait pas encore jouer dans la demande (coup donné en plein saut, armes, roulades...). Joue alors au maximum ce qui est possible.
Enchaînement : si le joueur décrit plusieurs actions qui se suivent (par exemple « je fonce sur lui, je le saisis puis je le projette derrière moi »), mets-les dans "etapes", dans l'ordre, 4 au plus : [{"deplacement", "action", "si"}, ...], avec le même vocabulaire. "si" : "reussie" (défaut) si l'étape n'a de sens que quand la précédente a réussi (un projeter après une saisie, un lancer après un ramasser), "toujours" sinon (il frappe, puis recule quoi qu'il arrive). Remplis alors aussi "deplacement" et "action" avec la PREMIÈRE étape. S'il n'y a qu'une action, "etapes" vaut null. Au-delà de 4, signale le reste dans "ecart".
Situation : ${e}
${
  n
    ? `Depuis son dernier tour : ${n}
`
    : ""
}${
    r
      ? `Tu peux consulter la scène avant de répondre avec les outils voir_scene (ce que le personnage voit : distances, directions, objets, murs), etat_personnage (son état, ou ce qui se voit de l'adversaire) et compte_rendu (détail du tour précédent). Ne les appelle que si la situation ne suffit pas à décider.
`
      : ""
  }Texte du joueur : """${t.replace(/"""/g, '"')}"""
Réponds UNIQUEMENT avec l'objet JSON {"deplacement", "action", "etapes", "pose", "paroles", "comprehension", "ecart"}.`;
}
function zA(e, t, n, r) {
  const i = [...e.matchAll(/\*([^*]+)\*/g)].map((l) => l[1].trim()),
    s =
      (e
        .replace(
          /\*[^*]+\*/g,
          `
`,
        )
        .match(/^\s*-\s*(.+)$/m) || [])[1]?.trim() || null,
    a = i.length ? i.join(", puis ") : e.replace(/^\s*-\s*.+$/gm, " "),
    o = BA(a, t, n, r);
  return s ? { ...o, paroles: s, comprehension: o.action || o.deplacement || o.pose ? o.comprehension : "Il parle." } : o;
}
function BA(e, t, n, r) {
  const i = e
    .split(/\s*(?:,\s*)?\b(?:puis|ensuite|et ensuite|après quoi)\b\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (i.length > 1) {
    const s = [];
    let a = t,
      o = n;
    for (const u of i.slice(0, 4)) {
      const f = dm(u, a, o, r);
      ((f.action || f.deplacement) && s.push({ deplacement: f.deplacement, action: f.action }),
        f.action?.type === "saisie" && (a = !0),
        f.action?.type === "ramasser" && (o = !0),
        (f.action?.type === "projeter" || f.action?.type === "lacher") && (a = !1),
        (f.action?.type === "lancer" || f.action?.type === "lacher") && (o = !1));
    }
    const l = dm(i[0], t, n, r);
    if (s.length > 1)
      return {
        ...l,
        deplacement: s[0].deplacement,
        action: s[0].action,
        etapes: s,
        ecart: i.length > 4 ? "au-delà de 4 étapes, la suite est ignorée" : null,
      };
  }
  return dm(e, t, n, r);
}
function dm(e, t, n, r) {
  const i = e.toLowerCase(),
    s = (e.match(/^\s*-\s*(.+)$/m) || [])[1] || null,
    a = /t[eê]te|visage|menton|m[aâ]choire|nez|tempe/.test(i)
      ? "tete"
      : /ventre|estomac|foie|plexus/.test(i)
        ? "ventre"
        : /torse|poitrine|c[oô]te/.test(i)
          ? "torse"
          : /bras droit/.test(i)
            ? "bras_d"
            : /bras/.test(i)
              ? "bras_g"
              : /jambe droite|genou droit/.test(i)
                ? "jambe_d"
                : /jambe|genou|cuisse|tibia/.test(i)
                  ? "jambe_g"
                  : "tete",
    o = /gauche/.test(i);
  let l = null,
    u = null,
    f = null;
  const p = /caisse/.test(i)
      ? "caisse"
      : /tonneau|baril/.test(i)
        ? "tonneau"
        : /rocher|pierre|caillou/.test(i)
          ? "rocher"
          : /b[aâ]ton|perche/.test(i)
            ? "baton"
            : /brique/.test(i)
              ? "brique"
              : "plus_proche",
    d = (...E) => new RegExp("(?<![a-zà-ÿ])(?:" + E.join("|") + ")(?![a-zà-ÿ])").test(i),
    c = /(?<![a-zà-ÿ])(?:par|[aà]) terre(?![a-zà-ÿ])/.test(i),
    h =
      d("feux?") || /flamme|br[uû]l|incendi/.test(i)
        ? "feu"
        : d("eaux?", "vagues?") || /aqua/.test(i)
          ? "eau"
          : (d("terre") && !c) || d("roche", "pics?", "pointes?") || /sol se|pierre surgit/.test(i)
            ? "terre"
            : d("vents?") || /rafale|bourrasque|souffle d.air|lame d.air/.test(i)
              ? "vent"
              : /foudre|[eé]clair|[eé]lectri/.test(i)
                ? "foudre"
                : null,
    g =
      d("murs?", "paroi") || /rempart|bouclier/.test(i)
        ? "mur"
        : d("pics?", "pointes?") || /jaillir/.test(i)
          ? "pics"
          : d("vagues?") || /souffle|rafale|bourrasque|balaie/.test(i)
            ? "souffle"
            : /[eé]clair/.test(i)
              ? "eclair"
              : "projectile",
    b = (r || []).find((E) => i.includes(E.nom.toLowerCase()));
  if (b)
    return {
      deplacement: null,
      action: { type: "pouvoir", element: b.element, forme: b.forme, puissance: b.puissance, nom: b.nom, cible: a },
      pose: null,
      paroles: s,
      comprehension: null,
      ecart: null,
    };
  if (h && !/ramass|prend/.test(i))
    return {
      deplacement: null,
      action: {
        type: "pouvoir",
        element: h,
        forme: g,
        cible: /t[eê]te|visage|ventre|torse|poitrine|jambe|bras/.test(i) ? a : null,
        puissance: /immense|[eé]norme|gigantesque|d[eé]cha[iî]n/.test(i) ? 5 : /grand|puissant|fort/.test(i) ? 4 : /petit|l[eé]ger/.test(i) ? 1 : 3,
      },
      pose: null,
      paroles: s,
      comprehension: null,
      ecart: null,
    };
  const M = /derri[eè]re|en arri[eè]re|recul/.test(i) ? "derriere" : o ? "gauche" : /droite/.test(i) ? "droite" : null,
    y = /(?<![a-zà-ÿ])(?:cours|court|courant|fonce|charge|sprinte|pr[eé]cipite|[eé]lance)(?![a-zà-ÿ])/.test(i),
    m = +(i.match(/(\d+(?:[.,]\d+)?)\s*m(?![a-zà-ÿ])/)?.[1] || "").replace(",", ".") || null,
    S = /appui|rebondi/.test(i)
      ? /pilier|colonne/.test(i)
        ? "pilier"
        : /arbre|tronc/.test(i)
          ? "arbre"
          : d("murs?", "porte")
            ? "mur"
            : "proche"
      : null;
  return (
    /(?<![a-zà-ÿ])(?:saut|bond(?:i|s?(?![a-zà-ÿ])))/.test(i) || S
      ? (l = {
          type: "sauter",
          vers: /(?:par[- ]dessus|au[- ]dessus)/.test(i)
            ? "par_dessus"
            : /sur (?:lui|l'adversaire)|vers (?:lui|l'adversaire)/.test(i)
              ? "adversaire"
              : M && !S
                ? M
                : /devant|avant/.test(i) || m || y
                  ? "devant"
                  : S
                    ? "adversaire"
                    : "haut",
          distance: m || 1.5,
          elan: !!y || (m || 0) > 5,
          ...(S ? { appui: S, cote: o ? "gauche" : /droite/.test(i) ? "droite" : void 0 } : {}),
        })
      : /esquiv|[eé]vite|(?<![a-zà-ÿ])pas de c[oô]t[eé]/.test(i) || /(?:me|se) baiss/.test(i)
        ? (l = { type: "esquiver", direction: /baiss/.test(i) ? "bas" : M === "derriere" ? "arriere" : M || "gauche" })
        : /l[aâ]che/.test(i)
          ? (l = { type: "lacher" })
          : /frapp\w* (le|au) sol|tape\w* (le|au) sol|poussi[eè]re/.test(i)
            ? (l = { type: "frapper_sol" })
            : /ramass|prend|soul[eè]v|empoigne (la|le|un|une) (caisse|tonneau|rocher|pierre|b[aâ]ton|brique)/.test(i) &&
                !/lui|le bras|la t[eê]te/.test(i.replace(/le (caisse|tonneau|rocher|b[aâ]ton)/, ""))
              ? (l = { type: "ramasser", objet: p })
              : /lance|jette|balance/.test(i) && n
                ? (l = {
                    type: "lancer",
                    cible: /dessus|sur lui|t[eê]te|visage|torse|ventre|jambe/.test(i) ? a : null,
                    direction: "devant",
                    distance: 4,
                  })
                : /projet|jette|balance|envoie/.test(i)
                  ? (l = t
                      ? {
                          type: "projeter",
                          direction: /derri/.test(i) ? "derriere" : o ? "gauche" : /droite/.test(i) ? "droite" : "devant",
                          distance: 2,
                        }
                      : null)
                  : /saisi|attrap|agripp|empoign|chop/.test(i)
                    ? (l = { type: "saisie", membre: o ? "main_g" : "main_d", cible: a === "tete" ? "torse" : a })
                    : /pied|tibia dans|balayage/.test(i) && /coup|frapp|tape|shoot|lance/.test(i)
                      ? (l = { type: "frappe", membre: "pied_d", cible: /t[eê]te|ventre|torse/.test(i) ? a : "ventre" })
                      : /frapp|poing|coup|tape|cogne|direct|crochet|uppercut|cogner/.test(i)
                        ? (l = { type: "frappe", membre: /poing gauche|main gauche|du gauche/.test(i) ? "main_g" : "main_d", cible: a })
                        : /garde|prot[eè]ge|bloque|par/.test(i) && (l = { type: "garde", zone: /ventre|torse|corps/.test(i) ? "torse" : "tete" }),
    l ||
      (/recul|[eé]loign|s.[eé]carte/.test(i)
        ? (u = { vers: "recul", distance: 1.2 })
        : m && /avance|cours|court|marche/.test(i)
          ? (u = { vers: "avant", distance: m })
          : /fonce|avance|approch|court|cours|charge/.test(i) && (u = { vers: "adversaire" }),
      y && u && (u.allure = "course"),
      /accroupi|s.accroupit/.test(i) && (f = "accroupi"),
      /l[eè]ve les bras|bras en l.air/.test(i) && (f = "brasleves")),
    l && y && ["frappe", "saisie", "ramasser"].includes(l.type) && (l.course = !0),
    {
      deplacement: u,
      action: l,
      pose: f,
      paroles: s,
      comprehension: !l && !u && !f ? "Rien de jouable n'a été reconnu." : null,
      ecart:
        l?.type === "sauter" && /coup|frapp|attaque/.test(i) ? "un coup donné en plein saut ; il saute, et pourra frapper une fois retombé" : null,
    }
  );
}
async function kA({ ancien: e = !0 } = {}) {
  let t = null,
    n = !1;
  const r = (i, s, a, o, l) =>
    e ? zA(i, s, a, o) : pm(i, { tient: s, objet: a, grimoire: o || [], adversaire: l.adversaire, maitrise: l.maitrise, sabre: l.sabre, mural: l.mural, creations: l.creations });
  try {
    t = await window.claude?.use?.("sample");
  } catch {
    t = null;
  }
  return {
    claude: () => !!t,
    async interpreter(i, s, a, o, l, u = {}) {
      const f = performance.now();
      if (t) {
        const p = !n && u.outils?.length ? u.outils : null,
          d = (c) => t.json(FA(s, i, { compteRendu: u.compteRendu, outils: c }), { modelTier: "quick", cache: !1, ...(c ? { tools: p } : {}) });
        try {
          let c;
          try {
            c = await d(!!p);
          } catch (h) {
            if (!p || h?.code === "not_granted" || h?.code === "rate_limited") throw h;
            ((n = !0), (c = await d(!1)));
          }
          if (c && typeof c == "object") return { ...c, par: "Claude", duree: (performance.now() - f) / 1e3, outils: !!p && !n };
        } catch (c) {
          return (
            c?.code === "not_granted" && (t = null),
            { ...r(i, a, o, l, u), par: "mots-clés", duree: (performance.now() - f) / 1e3, erreur: c?.code || c?.message || String(c) }
          );
        }
      }
      return { ...r(i, a, o, l, u), par: e ? "mots-clés" : "sans IA", duree: (performance.now() - f) / 1e3 };
    },
  };
}
