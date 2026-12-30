// ─────────────────────────────────────────────────────────────────────────────
// L'énergie intérieure mise au service du corps : jaillir, tenir sur l'eau, tenir à la verticale.
// ─────────────────────────────────────────────────────────────────────────────
var FLUX = { dash: 5, eau: 2.2, mur: 3.4, course: 9, seuil: 8, jambes: 0.95 };

// De quel côté le contourner : le plus dégagé (1 : par sa gauche à soi)
function monteCote(m, a, u) {
  const place = (c) => {
    const x = a[0] + u[1] * 0.95 * c,
      z = a[2] - u[0] * 0.95 * c,
      demi = (m.K.monde.demiArene ?? 12) - 0.7;
    if (Math.max(Math.abs(x), Math.abs(z)) > demi) return -9;
    let libre = 9;
    for (const s of Qp(m.K.monde)) libre = Math.min(libre, Math.hypot(s.x - x, s.z - z));
    return Math.min(libre, 1.2);
  };
  return place(1) >= place(-1) ? 1 : -1;
}
// ── Le dash : une détente des jambes si rapide que l'œil ne voit que des traits ──
// sens : avant, arriere, gauche, droite (par rapport à soi), ou « devant lui », « derrière lui »
function cvDash(m, adv, { sens = "avant", distance = 4, dir = null, face = true, leger = false } = {}) {
  const s = m.lire()[0],
    f = U.tourner(s.r, [0, 0, 1]),
    a = adv?.lire()[0].p ?? null,
    n = Math.hypot(f[0], f[2]) || 1,
    versLui = a ? [a[0] - s.p[0], a[2] - s.p[2]] : null,
    D = versLui ? Math.hypot(...versLui) : 9,
    u = versLui && D > 0.3 ? [versLui[0] / D, versLui[1] / D] : [f[0] / n, f[2] / n],
    cap0 = Math.atan2(f[0], f[2]);
  let av = face && a ? u : [f[0] / n, f[2] / n],
    d,
    tour = 0;
  const ga = [av[1], -av[0]];
  if (sens === "derriere_lui" && a) ((d = u), (distance = D + 1), (tour = 180));
  else if (sens === "vers_lui" && a) ((d = u), (distance = Math.max(0.4, D - 0.95)));
  else d = dir ?? { avant: av, arriere: [-av[0], -av[1]], gauche: ga, droite: [-ga[0], -ga[1]] }[sens] ?? av;
  if (sens === "avant" && a && d[0] * u[0] + d[1] * u[1] > 0.95) distance = Math.min(distance, Math.max(0.4, D - 0.9));
  const x = d[0] * av[0] + d[1] * av[1],
    y = d[0] * ga[0] + d[1] * ga[1],
    t = cvBorne(distance / 62, 0.05, 0.13),
    pousse = y > 0.5 ? "d" : y < -0.5 ? "g" : "d",
    lance = {
      [pousse]: { leve: -26 * x - 6, ecarte: 26 * Math.abs(y), genou: 14, pointe: 36 },
      [autre(pousse)]: { leve: 58 * Math.max(0.3, x), ecarte: 14 * Math.abs(y), genou: 82, pointe: 12 },
    };
  void cap0;
  // « derrière lui » : trop vite pour être vu, mais bien par le côté, pas au travers
  const contourne =
    sens === "derriere_lui" && a
      ? (() => {
          const c = monteCote(m, a, u),
            brasDash = { g: { leve: 60, vers: 158, coude: 16 }, d: { leve: 60, vers: 158, coude: 16 } };
          let o = [0, 0];
          return [
            { nom: "jaillir", va: [Math.max(0.15, D - 0.45), 1.05 * c], effet: "disparait", buste: { penche: 18, incline: 8 * c }, salto: 36, roue: -12 * c, tourne: 0 },
            { nom: "passer à côté de lui", va: [D + 0.4, 1.1 * c], buste: { penche: 14, incline: -12 * c }, salto: 22, roue: 18 * c, tourne: -70 * c },
            { nom: "surgir dans son dos", va: [D + 0.85, 0.3 * c], buste: { penche: 10, incline: -10 * c }, salto: 10, roue: 10 * c, tourne: -180 * c },
          ].map(({ va, ...e }) => {
            const v = [va[0] - o[0], va[1] - o[1]];
            o = va;
            return { ...e, d: cvBorne(Math.hypot(...v) / 55, 0.034, 0.12), vol: true, courbe: true, gravite: 1, fantome: true, jambes: lance, bras: brasDash, avance: v };
          });
        })()
      : null;
  return {
    id: "dash",
    face,
    regard: true,
    vmax: 120,
    allure: 1,
    pas: false,
    etapes: [
      {
        nom: "se ramasser",
        d: leger ? 0.1 : 0.15,
        jambes: { [pousse]: { leve: 34 - 14 * x, genou: 78, pointe: -20, ecarte: 12 }, [autre(pousse)]: { leve: 62, genou: 86, pointe: -22, ecarte: 8 } },
        bras: { g: { leve: 46, vers: 150, coude: 40 }, d: { leve: 46, vers: 150, coude: 40 } },
        buste: { penche: 30 + 8 * x, incline: 14 * y },
        salto: 14 * x,
        roue: -8 * y,
      },
      ...(contourne ?? [{
        nom: "jaillir",
        d: leger ? t * 1.7 : t,
        vol: true,
        gravite: 1,
        fantome: true,
        effet: leger ? "elan" : "disparait",
        jambes: lance,
        bras: { g: { leve: 60, vers: 158, coude: 16 }, d: { leve: 60, vers: 158, coude: 16 } },
        buste: { penche: 18 * x, incline: 16 * y },
        salto: 38 * x,
        roue: -26 * y,
        tourne: tour,
        avance: [distance * x * 0.93, distance * y * 0.93],
      }]),
      {
        nom: "freiner",
        d: 0.19,
        effet: leger ? null : "reapparait",
        jambes: { [pousse]: { leve: 70, genou: 96, pointe: -24, ecarte: 16 }, [autre(pousse)]: { leve: 30, genou: 58, pointe: -16, ecarte: 20 } },
        bras: { g: { leve: 62, vers: 50, coude: 44 }, d: { leve: 48, vers: 70, coude: 30 } },
        buste: { penche: 24 - 6 * x },
        salto: tour ? 8 : -10 * x,
        roue: 8 * y,
        avance: contourne ? [0, 0] : [distance * x * 0.07, distance * y * 0.07],
        ...(contourne ? { tourne: contourne.at(-1).tourne } : {}),
      },
    ],
    retour: 0.3,
  };
}

// ── L'eau ────────────────────────────────────────────────────────────────────
// monde.eau(x, z) : hauteur de la surface à cet endroit, ou null
function equiperEnergie(monde, persos, dire) {
  for (const p of persos) {
    const m = p.m;
    m.concentre = false;
    m.concentrer = (oui) => {
      if (oui === m.concentre) return true;
      if (oui && (!m.energie || p.mana < FLUX.seuil || m.energie.tremble > 0)) return false;
      m.concentre = oui;
      m.energie?.demander("surface", oui ? { hauteur: (x, z) => monde.eau?.(x, z) ?? null } : null);
      monde.evenements.publier("energie.concentre", { source: { genre: "perso", nom: p.nom }, donnees: { oui } });
      dire(p.nom + (oui ? " concentre son énergie dans ses jambes." : " relâche son énergie."));
      return true;
    };
    m.payer = (x) => {
      if (p.mana < x) return false;
      p.mana -= x;
      return true;
    };
  }
  monde.avant.push((dt) => {
    for (const p of persos) {
      const m = p.m,
        b = m.lire()[0].p,
        eau = monde.eau?.(b[0], b[2]) ?? null;
      m.surEau = false;
      if (m.concentre) {
        const pieds = Math.min(...["pied_g", "pied_d"].map((n) => m.lire()[Be[n]].p[1]));
        m.surEau = eau !== null && pieds > eau - 0.12 && pieds < eau + 0.5;
        const prix = (m.mural ? FLUX.mur : m.surEau ? FLUX.eau : 0.7) * dt;
        p.mana = Math.max(0, p.mana - prix);
        if (p.mana <= 0 || p.incapable) {
          m.concentrer(false);
          m.mural && m.lacherGuide?.("epuise");
          p.mana <= 0 && dire(p.nom + " n'a plus d'énergie : ses appuis cèdent.");
        }
      }
      // dans l'eau, le corps flotte un peu et chaque geste est freiné
      if (eau !== null && b[1] < eau + 1.2)
        m.corps.forEach((c, i) => {
          const e = c.GetPosition().GetY(),
            h = cvBorne((eau - e) / 0.12 + 0.5, 0, 1);
          if (h <= 0 || m.guide || m.foulee?.etat) return;
          const v = c.GetLinearVelocity(),
            k = m.os[i].masse * h;
          m.K.monde.bi.AddForce(c.GetID(), m.K.monde.v3(-v.GetX() * k * 2.6, k * 9.81 * 0.93 - v.GetY() * k * 3.4, -v.GetZ() * k * 2.6), m.K.monde.Jolt.EActivation_Activate);
        });
      m.dansEau = eau !== null && !m.surEau ? cvBorne((eau - monde.hauteurSol(b[0], b[2])) / 0.9, 0, 1) : 0;
    }
  });
}

// ── Les parois ───────────────────────────────────────────────────────────────
// La paroi la plus proche où l'on peut poser les pieds, vue comme un sol : origine, et rotation qui met le « haut » le long de la normale
function cvParoi(monde, m, vers = null) {
  const b = m.lire()[0].p,
    f = U.tourner(m.lire()[0].r, [0, 0, 1]);
  let mieux = null;
  const essayer = (p, n, haut, bas, s, large, bord) => {
    const sol = monde.hauteurSol(p[0] + n[0] * 0.6, p[2] + n[2] * 0.6),
      h = haut - sol;
    if (h < 2.1 || bas > sol + 0.6) return;
    const dx = p[0] + n[0] * 0.9 - b[0],
      dz = p[2] + n[2] * 0.9 - b[2],
      d = Math.hypot(dx, dz),
      devant = d > 0.01 ? (dx * f[0] + dz * f[2]) / d : 1,
      demi = (monde.demiArene ?? 12) - 0.7;
    if (Math.max(Math.abs(p[0] + n[0] * 0.9), Math.abs(p[2] + n[2] * 0.9)) > demi) return;
    const libre = monde.rayon?.([p[0] + n[0] * 0.08, sol + 1.1, p[2] + n[2] * 0.08], [p[0] + n[0] * 1.2, sol + 1.1, p[2] + n[2] * 1.2]);
    if (libre != null) return;
    const note = d - devant * 1.2 - Math.min(2, large) * 0.3 - (h > 4 ? 0.8 : 0) + (vers ? Math.hypot(p[0] - vers[0], p[2] - vers[1]) * 3 : 0);
    (!mieux || note < mieux.note) && (mieux = { note, p: [p[0], sol, p[2]], n, h, d, s, cote: bord?.cote ?? 0, ou: bord?.ou ?? 0, signe: bord?.signe ?? 1 });
  };
  for (const s of monde.structures) {
    if (s.nom === "limite" || s.praticable) continue;
    const F = s.forme,
      droit = U.tourner(s.rot, [0, 1, 0])[1];
    if (Math.abs(droit) < 0.95) continue;
    if (F.type === "boite") {
      for (const [k, sg] of [
        [0, 1],
        [0, -1],
        [2, 1],
        [2, -1],
      ]) {
        const autreAxe = k === 0 ? 2 : 0,
          large = F.t[autreAxe];
        if (large < 0.35) continue;
        const n = U.tourner(s.rot, [k === 0 ? sg : 0, 0, k === 2 ? sg : 0]),
          t = U.tourner(s.rot, [autreAxe === 0 ? 1 : 0, 0, autreAxe === 2 ? 1 : 0]),
          c = [s.pos[0] + n[0] * F.t[k], s.pos[1], s.pos[2] + n[2] * F.t[k]],
          u = cvBorne((b[0] - c[0]) * t[0] + (b[2] - c[2]) * t[2], -(large - 0.3), large - 0.3);
        essayer([c[0] + t[0] * u, c[1], c[2] + t[2] * u], n, s.pos[1] + F.t[1], s.pos[1] - F.t[1], s, large, { cote: large - 0.3, ou: u, signe: cvScal(cvCroix(n, [0, 1, 0]), t) > 0 ? 1 : -1 });
      }
    } else if (F.type === "cylindre" && F.r > 0.22) {
      const n = cvUnite([b[0] - s.pos[0], 0, b[2] - s.pos[2]]);
      essayer([s.pos[0] + n[0] * F.r, s.pos[1], s.pos[2] + n[2] * F.r], n, s.pos[1] + F.h, s.pos[1] - F.h, s, F.r);
    } else if (F.type === "coque" && s.paroi) {
      const { n, p, haut } = s.paroi;
      essayer(p, n, haut, monde.hauteurSol(p[0] + n[0] * 0.5, p[2] + n[2] * 0.5), s, 2);
    }
  }
  if (!mieux) return null;
  // repère : y = normale, z = vers le haut du mur
  const n = mieux.n,
    x = cvCroix(n, [0, 1, 0]), // la gauche de celui qui monte
    q = (() => {
      const m3 = [x, n, [0, 1, 0]],
        t = m3[0][0] + m3[1][1] + m3[2][2],
        g = (i, j) => m3[j][i];
      let w, a, b2, c;
      if (t > 0) {
        const S = Math.sqrt(t + 1) * 2;
        ((w = 0.25 * S), (a = (g(2, 1) - g(1, 2)) / S), (b2 = (g(0, 2) - g(2, 0)) / S), (c = (g(1, 0) - g(0, 1)) / S));
      } else if (g(0, 0) > g(1, 1) && g(0, 0) > g(2, 2)) {
        const S = Math.sqrt(1 + g(0, 0) - g(1, 1) - g(2, 2)) * 2;
        ((w = (g(2, 1) - g(1, 2)) / S), (a = 0.25 * S), (b2 = (g(0, 1) + g(1, 0)) / S), (c = (g(0, 2) + g(2, 0)) / S));
      } else if (g(1, 1) > g(2, 2)) {
        const S = Math.sqrt(1 + g(1, 1) - g(0, 0) - g(2, 2)) * 2;
        ((w = (g(0, 2) - g(2, 0)) / S), (a = (g(0, 1) + g(1, 0)) / S), (b2 = 0.25 * S), (c = (g(1, 2) + g(2, 1)) / S));
      } else {
        const S = Math.sqrt(1 + g(2, 2) - g(0, 0) - g(1, 1)) * 2;
        ((w = (g(1, 0) - g(0, 1)) / S), (a = (g(0, 2) + g(2, 0)) / S), (b2 = (g(1, 2) + g(2, 1)) / S), (c = 0.25 * S));
      }
      return [a, b2, c, w];
    })();
  return { ...mieux, repere: { o: mieux.p, q }, devant: [mieux.p[0] + n[0] * 0.95, mieux.p[2] + n[2] * 0.95] };
}
// Des foulées sur la paroi : chaque appui pousse, l'autre jambe monte
function cvPasMur(nombre, long, d) {
  return Array.from({ length: nombre }, (_, k) => {
    const c = k % 2 ? "g" : "d",
      s = c === "d" ? 1 : -1;
    return {
      nom: "foulée " + (k + 1),
      d,
      avance: long,
      jambes: paire(c, { leve: 40, genou: 44, pointe: -8, ecarte: 4 }, { leve: -20, genou: 20, pointe: 14, ecarte: 4 }),
      bras: paire(c, { leve: -30, vers: 0, coude: 86 }, { leve: 40, vers: 0, coude: 92 }),
      buste: { penche: 16, tourne: 12 * s },
      tete: { baisse: -16 },
    };
  });
}
var descendreDuMur = (m, options = {}) => m.mural && m.guider(cvDescente(m), options);
function cvDescente(m) {
  const M = m.mural;
  const h = Math.max(0.3, m.lire()[0].p[1] - m.K.sol(M.p[0] + M.n[0] * 1.1, M.p[2] + M.n[2] * 1.1) - 0.9),
    t = Math.sqrt((2 * h) / 9.81) + 0.12;
  return {
      id: "descendre",
      regard: false,
      salto0: -90,
      etapes: [
        { nom: "se repousser", d: 0.14, flotte: true, salto: -96, jambes: deux({ leve: 60, genou: 86, pointe: -10 }), bras: deux({ leve: 50, vers: 60, coude: 40 }), buste: { penche: 20 } },
        { nom: "se retourner", d: t * 0.55, vol: true, ...GROUPE, salto: -215, avance: -0.45 },
        { nom: "s'ouvrir", d: t * 0.45 + 0.1, vol: true, ...OUVRE, salto: -350, avance: -0.45 },
        { nom: "amortir", d: 0.2, ...AMORTI, salto: -360, arret: true },
      ],
      retour: 0.42,
  };
}
var ENERGIE_FICHES = (() => {
  const fait = [["le geste est allé au bout", (e, t, n, p, C) => C.m.dernierGeste === "fini" || C.m.dernierGeste === "enchaine"]],
    paroi = (C) => {
      C.m.cvParoi = cvParoi(C.monde, C.m);
      return C.m.cvParoi;
    },
    auPied = (suite) => (p) => [
      { nom: "rejoindre le mur", aller: (C) => { const w = paroi(C); return w && w.d > 4 ? { x: w.devant[0] + w.n[0] * 1.5, z: w.devant[1] + w.n[2] * 1.5, course: true, face: Math.atan2(-w.n[0], -w.n[2]) } : w && { x: C.m.lire()[0].p[0], z: C.m.lire()[0].p[2] }; }, duree: 0.01 },
      { nom: "se placer à son pied", aller: (C) => { const w = paroi(C); return w ? { x: w.devant[0], z: w.devant[1], face: Math.atan2(-w.n[0], -w.n[2]) } : null; }, duree: 0.01 },
      ...suite(p),
    ],
    surMur = (o) => {
      const base = cvFiche({ famille: "energie", regard: false, ...o });
      return { ...base, etapes: auPied(() => base.etapes(null)) };
    },
    monter = (p, C, m, reste) => {
      const w = m.cvParoi ?? cvParoi(C.monde, m);
      if (!w) return "aucun mur assez haut ici";
      if (!m.concentre && !m.concentrer?.(true)) return "plus assez d'énergie";
      if (!m.payer?.(FLUX.course)) return "plus assez d'énergie";
      const h = cvBorne(p.hauteur, 1.2, w.h - 0.4),
        n = Math.max(2, Math.round((h - 0.7) / 0.62));
      m.hautMax = 0;
      return {
        id: o_id(reste),
        salto0: 90,
        repere: w.repere,
        regard: false,
        aplomb: false,
        vmax: 40,
        etapes: [
          { nom: "prendre appel", d: 0.24, vol: true, salto: 0, fait: (m) => ((m.mural = w), 0), gravite: 2.4, avance: 0.45, jambes: { d: { leve: 66, genou: 74, pointe: -6 }, g: { leve: 8, genou: 34, pointe: 20 } }, bras: deux({ leve: 60, vers: 20, coude: 70 }), buste: { penche: 14 }, tete: { baisse: -20 } },
          ...cvPasMur(n, (h - 0.7) / n, 0.15),
          ...reste,
        ],
        retour: false,
      };
    },
    o_id = (r) => (r.length ? "tenir_mur" : "courir_mur");
  return [
    cvFiche({
      id: "dash_ombre",
      famille: "energie",
      titre: "Dash éclair",
      mots: ["\\b(dash|dashe|jaillis|jaillit|fonce|fonces|disparais|disparait|teleporte)\\b"],
      params: { sens: Tt.choix(["avant", "gauche", "droite", "arriere", "vers_lui", "derriere_lui"], "avant"), distance: Tt.nombre(1.5, 10, 5, "m") },
      attendu: [
        ["il a changé de place d'un trait", (e, t, n, p) => _u(e.p.bassin, t.p.bassin) > 0.6],
        ["il est debout", (e, t) => t.debout],
      ],
      geste: (p, C, m) => (m.perso && !m.payer?.(FLUX.dash) ? "plus assez d'énergie" : cvDash(m, C.adv, p)),
    }),
    cvFiche({
      id: "concentrer",
      famille: "energie",
      titre: "Concentrer son énergie",
      mots: ["\\bconcentre\\b", "\\bcharge (ton|son|mon|l')? ?(energie|chakra)\\b", "\\b(energie|chakra) dans (tes|ses|mes|les) (pieds|jambes)\\b", "\\bmarche\\w* sur l'eau\\b"],
      attendu: [["son énergie tient ses appuis", (e, t, n, p, C) => C.m.concentre]],
      geste: (p, C, m) =>
        m.energie
          ? {
              etapes: [
                { nom: "joindre les mains", d: 0.34, bras: deux({ leve: 62, vers: -26, coude: 96, tourne: 22 }), jambes: deux({ leve: 26, genou: 40, pointe: -14, ecarte: 12 }), buste: { penche: 8 }, tete: { baisse: 12 } },
                { nom: "faire monter l'énergie", d: 0.5, acte: "concentre", effet: "aura", jambes: deux({ leve: 32, genou: 50, pointe: -16, ecarte: 14 }), arret: true },
                { nom: "la poser dans ses pieds", d: 0.3, bras: deux({ leve: 26, vers: 60, coude: 24 }), jambes: deux({ leve: 18, genou: 28, pointe: -10, ecarte: 12 }), buste: { penche: 4 }, tete: {} },
              ],
              retour: 0.4,
            }
          : "il n'a pas appris à s'en servir",
    }),
    cvFiche({
      id: "relacher",
      famille: "energie",
      titre: "Relâcher son énergie",
      mots: ["\\brelache\\b.*\\b(energie|chakra)\\b", "\\b(arrete|cesse) de (te |se )?concentrer\\b"],
      attendu: [["son énergie est relâchée", (e, t, n, p, C) => !C.m.concentre]],
      geste: () => ({ etapes: [{ nom: "souffler", d: 0.4, acte: "relache", bras: deux({ leve: 12, vers: 60, coude: 10 }), buste: { penche: 10 }, tete: { baisse: 14 } }], retour: 0.4 }),
    }),
    surMur({
      id: "courir_mur",
      titre: "Courir au mur, puis salto",
      mots: ["\\bcour\\w*\\b.*\\b(sur|contre|au|le long du) (le |un )?(mur|arbre|tronc|paroi)\\b", "\\bwall ?run\\b", "\\bgrimpe\\w*\\b.*\\b(mur|arbre|tronc|paroi)\\b"],
      params: { hauteur: Tt.nombre(1.5, 8, 3, "m") },
      max: 20,
      attendu: [
        ["il est monté", (e, t, n, p, C) => (C.m.hautMax ?? 0) > 1.6],
        ["il est retombé sur ses pieds", (e, t) => t.debout],
      ],
      geste: (p, C, m) => {
        const g = monter(p, C, m, []);
        return typeof g == "string" ? g : { ...g, apres: (m) => descendreDuMur(m) };
      },
    }),
    surMur({
      id: "tenir_mur",
      titre: "Tenir à la verticale",
      mots: ["\\b(tiens|tient|reste|accroche|marche|marches)\\b.*\\b(mur|vertical\\w*|paroi|tronc|arbre)\\b", "\\ba la verticale\\b"],
      params: { hauteur: Tt.nombre(1.5, 8, 2.8, "m") },
      max: 20,
      attendu: [["il tient sur la paroi", (e, t, n, p, C) => !!C.m.mural]],
      geste: (p, C, m) => {
        const g = monter(p, C, m, [{ nom: "se poser", d: 0.3, avance: 0.1, jambes: { d: { leve: 16, genou: 30, pointe: -12, ecarte: 8 }, g: { leve: 6, genou: 26, pointe: -14, ecarte: 10 } }, bras: deux({ leve: 20, vers: 40, coude: 30 }), buste: { penche: 4 }, tete: { baisse: -10 }, arret: true }]);
        return typeof g == "string" ? g : { ...g, reste: true };
      },
    }),
    cvFiche({
      id: "marcher_mur",
      famille: "energie",
      titre: "Marcher sur le mur",
      mural: true,
      mots: ["\\bmarche\\w*\\b.*\\b(sur le mur|a la verticale|sur la paroi)\\b"],
      params: { sens: Tt.choix(["haut", "bas", "gauche", "droite"], "haut"), distance: Tt.nombre(0.5, 6, 1.5, "m") },
      attendu: [["il marche toujours sur la paroi", (e, t, n, p, C) => !!C.m.mural]],
      geste: (p, C, m) => {
        const w = m.mural;
        if (!w) return "il n'est pas sur un mur";
        const q = U.inv(w.repere.q),
          ici = U.tourner(q, cvMoins(m.lire()[0].p, w.repere.o)),
          f = U.tourner(q, U.tourner(m.lire()[0].r, [0, 0, 1])),
          but = { haut: 0, bas: Math.PI, gauche: Math.PI / 2, droite: -Math.PI / 2 }[p.sens],
          lateral = p.sens === "gauche" || p.sens === "droite",
          vers = p.sens === "gauche" ? 1 : -1,
          libre = lateral ? w.cote - vers * (w.ou * w.signe + ici[0]) : p.sens === "haut" ? w.h - 0.35 - ici[2] : ici[2] - 0.7,
          D = Math.min(p.distance, libre);
        if (!w.cote && lateral) return "la paroi est trop étroite pour en faire le tour";
        if (D < 0.25) return "il est au bout de la paroi";
        const n = Math.max(1, Math.round(D / 0.55)),
          de = cvAngle(but - Math.atan2(f[0], f[2])),
          pas = cvPasMur(n, D / n, 0.4).map((e) => ({
            ...e,
            avance: [Math.cos(de) * (D / n), Math.sin(de) * (D / n)],
            tourne: de / cvRad,
            jambes: Object.fromEntries(Object.entries(e.jambes).map(([c, j]) => [c, { ...j, leve: j.leve * 0.7, genou: j.genou * 0.7 }])),
            bras: Object.fromEntries(Object.entries(e.bras).map(([c, j]) => [c, { leve: j.leve * 0.7, vers: 8, coude: 18 }])),
            buste: { penche: 4, tourne: e.buste.tourne * 0.5 },
            tete: {},
          }));
        return {
          repere: w.repere,
          regard: false,
          aplomb: false,
          reste: true,
          retour: false,
          etapes: [...pas, { nom: "s'arrêter", d: 0.3, jambes: { d: { leve: 12, genou: 24, pointe: -12, ecarte: 8 }, g: { leve: 4, genou: 22, pointe: -14, ecarte: 9 } }, bras: deux({ leve: 14, vers: 40, coude: 22 }), buste: {}, tete: {}, arret: true }],
        };
      },
    }),
    cvFiche({
      id: "descendre_mur",
      mural: true,
      famille: "energie",
      titre: "Redescendre du mur",
      mots: ["\\b(redescend\\w*|descend\\w*|lache)\\b.*\\b(mur|paroi|arbre|tronc)\\b"],
      attendu: [["il est revenu au sol", (e, t, n, p, C) => !C.m.mural && t.debout]],
      geste: (p, C, m) => (m.mural ? cvDescente(m) : "il n'est pas sur un mur"),
    }),
  ];
})();
