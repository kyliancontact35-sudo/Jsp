// ─────────────────────────────────────────────────────────────────────────────
// Les mouvements créés par le joueur : une suite d'étapes, réglées à la main ou décrites en mots.
// Une étape est soit une pose (angles en degrés) avec ce que fait le corps entier, soit un geste de la bibliothèque.
// ─────────────────────────────────────────────────────────────────────────────
var COMPO_REGLAGES = {
    bras: { leve: [0, 180, "Levé"], vers: [-60, 180, "Direction : 0 devant, 90 dehors, 180 derrière"], coude: [0, 150, "Coude plié"], tourne: [-90, 90, "Bras tourné"], poignet: [-70, 70, "Poignet"] },
    jambes: { leve: [-50, 135, "Cuisse levée"], ecarte: [-15, 90, "Écartée"], genou: [0, 145, "Genou plié"], tourne: [-40, 60, "Tournée dehors"], pointe: [-35, 55, "Pointe du pied"] },
    buste: { penche: [-45, 85, "Penché"], tourne: [-60, 60, "Tourné à gauche"], incline: [-40, 40, "Incliné à gauche"] },
    tete: { baisse: [-50, 50, "Baissée"], tourne: [-75, 75, "Tournée à gauche"], incline: [-35, 35, "Inclinée à gauche"] },
  },
  COMPO_CORPS = {
    avance: [-6, 8, "Avance (m)"],
    cote: [-6, 6, "Vers sa gauche (m)"],
    tourne: [-1080, 1080, "Tour sur soi, à gauche"],
    salto: [-1080, 1080, "Salto : + avant, − arrière"],
    roue: [-720, 720, "Roue : + à droite"],
    vrille: [-1080, 1080, "Vrille"],
  },
  COMPO_MAX = 16,
  COMPO_FRAPPES = {
    main_d: ["Poing droit", 0.74],
    main_g: ["Poing gauche", 0.74],
    pied_d: ["Pied droit", 0.9],
    pied_g: ["Pied gauche", 0.9],
    genou_d: ["Genou droit", 0.52],
    genou_g: ["Genou gauche", 0.52],
    coude_d: ["Coude droit", 0.42],
    coude_g: ["Coude gauche", 0.42],
  },
  COMPO_FAMILLES = ["acrobaties", "coups", "sabre"],
  COMPO_POSES = {
    debout: { bras: deux({ leve: 7, vers: 58, coude: 16 }), jambes: deux({ leve: 4, genou: 8, ecarte: 5 }), buste: { penche: 2 } },
    garde: { bras: GARDE_G.bras, jambes: { g: { leve: 24, genou: 26, ecarte: 5 }, d: { leve: -8, genou: 24, ecarte: 9, tourne: 28 } }, buste: { penche: 7, tourne: -8 } },
    flechi: { bras: FLECHI.bras, jambes: deux({ leve: 68, genou: 92, ecarte: 6 }), buste: { penche: 26 }, tete: { baisse: -18 } },
    accroupi: { bras: deux({ leve: 58, vers: 20, coude: 40 }), jambes: deux({ leve: 108, genou: 132, ecarte: 14 }), buste: { penche: 28 }, tete: { baisse: -14 } },
    elan: { bras: LANCE.bras, jambes: deux({ leve: -4, genou: 3, ecarte: 3, pointe: 38, plat: false }), buste: { penche: -8 } },
    groupe: { bras: GROUPE.bras, jambes: deux({ leve: 112, genou: 128, ecarte: 8, pointe: 20, plat: false }), buste: { penche: 38 }, tete: { baisse: 24 } },
    etire: { bras: deux({ leve: 172, vers: 20, coude: 6 }), jambes: deux({ leve: 2, genou: 3, ecarte: 2, pointe: 40, plat: false }), buste: { penche: -6 } },
    amorti: { bras: AMORTI.bras, jambes: deux({ leve: 74, genou: 98, ecarte: 9 }), buste: { penche: 28 }, tete: { baisse: -12 } },
    croix: { bras: deux({ leve: 90, vers: 88, coude: 3 }), jambes: deux({ leve: 4, genou: 6, ecarte: 5 }), buste: {} },
    fente: { bras: deux({ leve: 40, vers: 60, coude: 40 }), jambes: { g: { leve: 66, genou: 78, ecarte: 5 }, d: { leve: -34, genou: 16, ecarte: 6, tourne: 12 } }, buste: { penche: 8 } },
    grue: { bras: deux({ leve: 104, vers: 82, coude: 36 }), jambes: { g: { leve: 96, genou: 108, pointe: 24, plat: false }, d: { leve: 4, genou: 14 } }, buste: {} },
  },
  COMPO_POSES_NOMS = { debout: "Debout", garde: "En garde", flechi: "Fléchi, prêt à sauter", accroupi: "Accroupi", elan: "Élancé, bras en haut", groupe: "Groupé", etire: "Étiré", amorti: "Réception", croix: "Bras en croix", fente: "Fente", grue: "Un genou levé" },
  cvNombre = (x, [a, b], defaut) => (Number.isFinite(+x) && x !== null && x !== "" ? cvBorne(Math.round(+x * 100) / 100, a, b) : defaut);

var compoPose = (nom) => JSON.parse(JSON.stringify(COMPO_POSES[nom] ?? COMPO_POSES.debout));
var compoEtape = (o = {}) => ({ nom: "", d: 0.35, ...compoPose("debout"), ...o });

// ── N'accepter que ce qui se joue : bornes, noms connus, tailles ─────────────
function compoSure(c) {
  const partie = (o, R, extra = false) => {
      const r = {};
      for (const [k, [a, b]] of Object.entries(R)) o?.[k] !== undefined && (r[k] = cvNombre(o[k], [a, b], 0));
      extra && o?.plat === false && (r.plat = false);
      return r;
    },
    cotes = (o, R, extra) => ({ g: partie(o?.g, R, extra), d: partie(o?.d, R, extra) }),
    etapes = (Array.isArray(c?.etapes) ? c.etapes : [])
      .slice(0, COMPO_MAX)
      .map((e) => {
        if (!e || typeof e != "object") return null;
        const nom = String(e.nom ?? "").slice(0, 60);
        if (e.fiche) {
          const F = Jr(e.fiche.id);
          if (!F || !(COMPO_FAMILLES.includes(F.famille) || ["dash_ombre", "concentrer", "relacher"].includes(F.id))) return null;
          return { nom: nom || F.titre, fiche: { id: F.id, params: Object.fromEntries(Object.entries(pa(F, e.fiche.params ?? {}).p).filter(([k]) => F.params?.[k])) } };
        }
        const r = { nom, d: cvNombre(e.d, [0.06, 4], 0.35), bras: cotes(e.bras, COMPO_REGLAGES.bras), jambes: cotes(e.jambes, COMPO_REGLAGES.jambes, true), buste: partie(e.buste, COMPO_REGLAGES.buste) };
        e.tete && (r.tete = partie(e.tete, COMPO_REGLAGES.tete));
        for (const [k, [a, b]] of Object.entries(COMPO_CORPS)) e[k] && (r[k] = cvNombre(e[k], [a, b], 0));
        e.air && (r.air = true);
        e.trait && (r.trait = true);
        e.versLui && (r.versLui = true);
        e.tranche && (r.tranche = true);
        e.frappe && COMPO_FRAPPES[e.frappe.membre] && (r.frappe = { membre: e.frappe.membre, zone: ["tete", "torse", "ventre", "jambe"].includes(e.frappe.zone) ? e.frappe.zone : "torse" });
        if (e.angles && typeof e.angles == "object") {
          const A = {};
          for (const [k, v] of Object.entries(e.angles)) Be[k] > 0 && Array.isArray(v) && v.length === 3 && (A[k] = v.map((x) => cvNombre(x, [-180, 180], 0)));
          Object.keys(A).length && (r.angles = A);
        }
        return r;
      })
      .filter(Boolean);
  return { nom: String(c?.nom ?? "").trim().slice(0, 40) || "Mouvement sans nom", face: c?.face !== false, etapes };
}

// ── De la composition à la partition du cervelet ─────────────────────────────
var compoPied = (j) => (j.plat === false || j.pointe !== undefined ? { ...j, pointe: j.pointe ?? 0 } : { ...j, pointe: cvBorne((j.leve ?? 0) - (j.genou ?? 0), -34, 50) });
function compoPartition(c, C, m) {
  const E = [],
    cum = { salto: 0, roue: 0, vrille: 0, tourne: 0 },
    tout = { face: !!c.face, vmax: 34, retour: 0.38 },
    os = { tete: "tete", torse: "torse", ventre: "ventre", jambe: "tibia_g" };
  let arme = m.sabre?.etat === "main",
    traits = 0,
    apresTrait = false;
  for (const [rang, e] of c.etapes.entries()) {
    if (e.fiche) {
      const F = Jr(e.fiche.id),
        p = pa(F, e.fiche.params).p;
      if (F.pour && !F.pour.includes(m.nom)) return m.nom + " n'a pas de sabre";
      // le sabre tiré par une étape précédente est déjà en main
      const corps = arme && m.sabre && m.sabre.etat !== "main" ? Object.create(m, { sabre: { value: { ...m.sabre, etat: "main" } } }) : m,
        g = F.etapes(p).at(-1).guide(p, C, corps);
      if (typeof g == "string") return g;
      if (g.repere) return "« " + F.titre + " » ne se combine pas";
      const suite = g.etapes,
        base = { ...cum };
      for (const x of suite) {
        const y = { ...x, rang };
        for (const k in cum) x[k] !== undefined && ((y[k] = base[k] + x[k]), (cum[k] = y[k]));
        E.push(y);
      }
      F.famille === "sabre" && (arme = F.id !== "rengainer");
      g.vmax && (tout.vmax = Math.max(tout.vmax, g.vmax));
      for (const k of ["tenue", "versSabre", "sansArme"]) g[k] !== undefined && (tout[k] = g[k]);
      F.famille === "sabre" && F.id !== "rengainer" && ((tout.sansArme = false), (tout.versSabre = true), (tout.tenue = "sabre"));
      g.aplomb === false && (tout.aplomb = false);
      apresTrait = false;
      continue;
    }
    const L = Math.hypot(e.avance ?? 0, e.cote ?? 0),
      // le corps ne va pas plus vite que ses muscles : l'étape s'allonge s'il le faut
      d = Math.max(e.d, Math.abs(e.salto ?? 0) / 720, Math.abs(e.roue ?? 0) / 640, Math.abs(e.vrille ?? 0) / 1100, Math.abs(e.tourne ?? 0) / 1300, L / (e.trait ? 60 : e.air ? 9 : 5.5)),
      x = { rang, nom: e.nom || "étape " + (rang + 1), d, bras: e.bras, jambes: { g: compoPied(e.jambes.g), d: compoPied(e.jambes.d) }, buste: e.buste };
    e.tete && Object.keys(e.tete).length && (x.tete = e.tete);
    e.angles && (x.angles = e.angles);
    for (const k in cum) e[k] && (cum[k] += e[k]);
    Object.assign(x, cum);
    L && (x.avance = [e.avance ?? 0, e.cote ?? 0]);
    if (e.versLui && C.adv && !e.frappe) {
      const a = C.adv.lire()[0].p,
        b = C.bassin,
        loin = Math.max(0, Math.hypot(a[0] - b[0], a[2] - b[2]) - 1.05);
      Object.assign(x, { jusqua: 1.05, max: e.air ? 5 : 9 });
      x.d = Math.max(x.d, loin / (e.trait ? 60 : e.air ? 9 : 5.5));
    }
    e.air && (x.vol = true);
    if (e.frappe) {
      const [, place] = COMPO_FRAPPES[e.frappe.membre];
      if (C.adv) {
        x.jusqua = e.frappe.zone === "tete" && /^pied/.test(e.frappe.membre) ? 0.76 : place;
        x.max = 1.6;
        /^coude/.test(e.frappe.membre) || (x.vise = { membre: e.frappe.membre, os: os[e.frappe.zone], dedans: 0.05 });
      }
    }
    if (e.trait) {
      traits++;
      x.fantome = true;
      x.effet = "disparait";
      tout.vmax = 120;
      apresTrait = true;
    } else if (apresTrait) ((x.effet = "reapparait"), (apresTrait = false));
    e.tranche && arme && (x.tranche = 1);
    E.push(x);
  }
  if (!E.length) return "cette création n'a aucune étape";
  if (traits && m.perso && !m.payer?.(FLUX.dash * traits)) return "plus assez d'énergie";
  // on finit toujours sur ses pieds : la rotation entamée s'achève
  const z = E.at(-1),
    entier = (a) => Math.round(a / 360) * 360,
    manque = Math.max(Math.abs(cum.salto - entier(cum.salto)), Math.abs(cum.roue - entier(cum.roue)), Math.abs(cum.vrille - entier(cum.vrille)));
  if (z.vol || manque > 1)
    E.push({ nom: "retomber sur ses pieds", d: Math.max(0.2, manque / 420), ...AMORTI, tourne: cum.tourne, salto: entier(cum.salto), roue: entier(cum.roue), vrille: entier(cum.vrille), arret: true });
  return { id: "composition", ...tout, etapes: E };
}
// Faut-il aller au contact d'abord ?
function compoPortee(c) {
  for (const e of c.etapes ?? []) {
    if (e.frappe) return 1.15;
    if (e.fiche) {
      const F = Jr(e.fiche.id);
      if (F?.portee) return F.portee;
      if (F?.id === "dash_ombre") return null;
    }
    if (e.avance || e.trait || e.versLui) return null;
  }
  return null;
}
var COMPO_FICHE = (() => {
  const de = (portee) =>
      cvFiche({
        id: "composition",
        famille: "creations",
        titre: "Ma création",
        mots: ["\\bma creation\\b"],
        params: { compo: { genre: "compo", defaut: { nom: "Ma création", face: true, etapes: [{ nom: "se tenir", d: 0.3, ...COMPO_POSES.debout }] } } },
        attendu: [["le mouvement est allé au bout", (e, t, n, p, C) => C.m.dernierGeste === "fini" || C.m.dernierGeste === "enchaine"]],
        max: 45,
        portee,
        geste: (p, C, m) => compoPartition(p.compo, C, m),
      }),
    base = de(null);
  return { ...base, etapes: (p) => { const l = compoPortee(p.compo); return l ? de(l).etapes(p) : base.etapes(p); } };
})();
// Pourquoi il ne peut pas la jouer, ou null
function compoImpossible(c, perso) {
  let mana = perso.mana ?? 100;
  for (const e of c.etapes ?? []) {
    const F = e.fiche && Jr(e.fiche.id);
    if (F?.pour && !F.pour.includes(perso.nom)) return perso.nom + " n'a pas de sabre";
    mana -= e.trait || F?.id === "dash_ombre" ? FLUX.dash : F?.id === "concentrer" ? FLUX.seuil : 0;
  }
  return !c.etapes?.length ? "cette création n'a aucune étape" : mana < 0 ? perso.nom + " n'a plus assez d'énergie" : null;
}

// ── Montrer et régler une pose hors du combat ────────────────────────────────
// Les rotations de chaque segment par rapport à son parent, pour une étape
function compoLocal(e) {
  const l = qt.map(() => [0, 0, 0, 1]);
  for (const [k, q] of Object.entries(hb({ bras: e.bras, jambes: { g: compoPied(e.jambes.g), d: compoPied(e.jambes.d) }, buste: e.buste, tete: e.tete }))) l[+k] = q;
  if (e.angles) for (const [n, w] of Object.entries(e.angles)) l[Be[n]] = Ii(qt[Be[n]], cvExp(w.map((x) => x * cvRad)));
  return l;
}
// Le corps entier, pieds au sol (ou en l'air), tourné vers cap
function compoCorps(e, [x, z], cap, sol, local = compoLocal(e)) {
  const l = [U.axeAngle([0, 1, 0], cap), ...local.slice(1)],
    s = Va(l, [x, 1, z]);
  let bas = 9;
  s.forEach((o, i) => {
    const f = qt[i].forme,
      r = f.type === "boite" ? 0 : (f.r ?? 0);
    const haut = f.type === "boite" ? [0, 1, 2].reduce((t, k) => t + Math.abs(U.tourner(o.r, [+(k === 0), +(k === 1), +(k === 2)])[1]) * f.t[k], 0) : r + Math.abs(U.tourner(o.r, [0, 1, 0])[1]) * (f.h ?? 0);
    bas = Math.min(bas, o.p[1] - haut);
  });
  const d = sol(x, z) - bas + (e.air ? 0.4 : 0);
  for (const o of s) ((o.p = [o.p[0], o.p[1] + d, o.p[2]]), (o.joint = [o.joint[0], o.joint[1] + d, o.joint[2]]));
  return { corps: s, local: l, bassin: s[0].p };
}
// Retrouver les réglages (en degrés) qui donnent une pose tirée à la main
function compoAjuster(e, membre, local) {
  const [seg, c] = membre.split("_"),
    genre = /^(main|bras|avantbras)$/.test(seg) ? "bras" : /^(pied|cuisse|tibia)$/.test(seg) ? "jambes" : seg === "tete" ? "tete" : "buste",
    R = COMPO_REGLAGES[genre],
    segs = { bras: ["bras_" + c, "avantbras_" + c, "main_" + c], jambes: ["cuisse_" + c, "tibia_" + c], tete: ["tete"], buste: ["ventre", "torse"] }[genre],
    poids = { main: 0.15, avantbras: 0.8 },
    faire = (o) => hb(c ? { [genre]: { [c]: genre === "jambes" ? compoPied(o) : o } } : { [genre]: o }),
    cout = (o) => {
      const n = faire(o);
      return segs.reduce((t, s) => t + (n[Be[s]] ? cvNorme(cvLog(U.mul(U.inv(n[Be[s]]), local[Be[s]]))) ** 2 * (poids[s.split("_")[0]] ?? 1) : 0), 0);
    },
    clefs = Object.keys(R).filter((k) => k !== "pointe" && (k !== "poignet" || seg === "main")),
    ici = { ...(c ? e[genre][c] : (e[genre] ?? {})) },
    departs = [ici, ...(genre === "bras" ? [{ leve: 90, vers: 0, coude: 30, tourne: 0 }, { leve: 90, vers: 90, coude: 30, tourne: 0 }, { leve: 45, vers: 170, coude: 30, tourne: 0 }, { leve: 160, vers: 30, coude: 20, tourne: 0 }] : genre === "jambes" ? [{ leve: 80, genou: 60, ecarte: 5, tourne: 0 }, { leve: -30, genou: 20, ecarte: 5, tourne: 0 }] : [])];
  let mieux = null,
    val = Infinity;
  for (const d of departs) {
    const o = Object.fromEntries(clefs.map((k) => [k, d[k] ?? 0]));
    let v = cout(o);
    for (const pas of [32, 16, 8, 4, 2, 1])
      for (let tour = 0; tour < 6; tour++) {
        let bouge = false;
        for (const k of clefs)
          for (const s of [pas, -pas]) {
            const x = cvBorne(o[k] + s, R[k][0], R[k][1]);
            if (x === o[k]) continue;
            const w = cout({ ...o, [k]: x });
            w < v - 1e-7 && ((o[k] = x), (v = w), (bouge = true));
          }
        if (!bouge) break;
      }
    v < val && ((val = v), (mieux = o));
  }
  return { genre, cote: c ?? null, reglages: { ...ici, ...mieux }, ecart: Math.sqrt(val) / cvRad };
}
// Échanger la gauche et la droite de toute une étape
function compoMiroir(e) {
  const r = JSON.parse(JSON.stringify(e)),
    inv = (o, ks) => { for (const k of ks) o?.[k] && (o[k] = -o[k]); };
  if (r.fiche) return (r.fiche.params?.cote && (r.fiche.params.cote = r.fiche.params.cote === "g" ? "d" : r.fiche.params.cote === "d" ? "g" : r.fiche.params.cote), r);
  r.bras = { g: r.bras.d, d: r.bras.g };
  r.jambes = { g: r.jambes.d, d: r.jambes.g };
  (inv(r.buste, ["tourne", "incline"]), inv(r.tete, ["tourne", "incline"]), inv(r, ["cote", "tourne", "roue", "vrille"]));
  r.frappe && (r.frappe.membre = r.frappe.membre.slice(0, -1) + autre(r.frappe.membre.at(-1)));
  delete r.angles;
  return r;
}
