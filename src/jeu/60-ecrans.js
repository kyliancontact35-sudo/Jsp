function X8(e) {
  let t = null,
    n = "",
    r = 0,
    i = "",
    s = 0,
    a = !0,
    o = 0,
    l = 0,
    u = !1;
  const f = () => (u ? null : (t?.essai ?? null)),
    p = (v) => Math.max(0, (v.images.length - 1) * j8),
    d = () => {
      ((ie("essaiLire").textContent = a ? "⏸" : "▶"),
        ie("essaiLire").setAttribute("aria-label", a ? "Mettre le fantôme en pause" : "Rejouer le fantôme"));
    },
    c = 0.15;
  let h = null,
    g = null;
  function b() {
    const v = f();
    if (!v?.bilan) return null;
    if (g === v) return h;
    g = v;
    const L = p(v),
      w = [];
    let R = 0;
    for (const z of v.bilan.phases)
      (z.debut > R + 0.02 && w.push({ t0: R, t1: z.debut, vide: !0 }), w.push({ t0: Math.max(R, z.debut), t1: Math.min(L, z.fin) }), (R = z.fin));
    L > R + 0.02 && w.push({ t0: R, t1: L, vide: !0 });
    const I = w.map((z) => Math.max(z.vide ? 0.03 : Math.min(c, 0.9 / w.length), (z.t1 - z.t0) / L)),
      _ = I.reduce((z, x) => z + x, 0) || 1;
    let P = 0;
    return (
      w.forEach((z, x) => {
        ((z.x0 = P), (P += I[x] / _), (z.x1 = P));
      }),
      (h = w),
      (h.etapes = w.filter((z) => !z.vide)),
      h
    );
  }
  const M = (v) => {
      const L = b().find((w) => v <= w.t1) || b().at(-1);
      return L.x0 + ((L.x1 - L.x0) * (v - L.t0)) / (L.t1 - L.t0 || 1);
    },
    y = (v) => {
      const L = b().find((w) => v <= w.x1) || b().at(-1);
      return L.t0 + ((L.t1 - L.t0) * (v - L.x0)) / (L.x1 - L.x0 || 1);
    },
    m = () => {
      const { vigilance: v, iActif: L } = e.duel,
        w = v.actif && !v.voit(L) && v.dernier(L);
      return w ? { x: w.parties[0].p[0], z: w.parties[0].p[2], cap: la(w.parties[0].r) } : null;
    },
    S = () => {
      ((a = !a), d());
    };
  function C(v) {
    const L = f();
    L?.bilan && ((a = !1), (s = Math.min(p(L), y(Math.max(0, Math.min(1, v))))), d());
  }
  const E = ie("phases");
  let A = !1;
  const D = (v) => {
    const L = E.getBoundingClientRect();
    C((v.clientX - L.left) / L.width);
  };
  (E.addEventListener("pointerdown", (v) => {
    ((A = !0), E.setPointerCapture?.(v.pointerId), D(v));
  }),
    E.addEventListener("pointermove", (v) => {
      A && D(v);
    }));
  for (const v of ["pointerup", "pointercancel"])
    E.addEventListener(v, () => {
      A = !1;
    });
  return (
    (ie("essaiLire").onclick = S),
    {
      demarrer(v, L) {
        (this.arreter(), (t = G8(e.duel, v, { ...L, noter: e.noter })), t.suivre());
      },
      arreter() {
        (t?.fermer(), (t = null), (u = !1), (n = i = ""), (h = g = null), (s = o = 0), e.vue.cacherEssai(), (ie("curseur").hidden = !0));
      },
      basculer: S,
      aller: C,
      frise: () => b()?.etapes,
      ordinateur: {
        demander(v, L) {
          return t ? ((u = !0), t.demander(v, L)) : { bilan: null, erreur: "fermé" };
        },
        oublier() {
          (u && t?.oublier(), (u = !1));
        },
      },
      image(v, L) {
        if (!t) return;
        if ((t.avancer(), ++l % H8 === 0 && t.suivre(), !v || e.duel.actif().incapable)) {
          (n && ((n = i = ""), u || t.oublier(), e.vue.montrerEssai(null, 0, L)), (ie("curseur").hidden = !0));
          return;
        }
        const w = e.preparation.intention(),
          R = JSON.stringify(w) + e.duel.horloge();
        (R !== n ? ((n = R), (r = 0)) : (r += L),
          i !== n && (f() && t.oublier(), r >= q8 && ((i = n), t.demander(w, m()), (s = 0), (o = 0), (a = !0), d())));
        const I = f(),
          _ = I ? p(I) : 0;
        (I && a && I.images.length > 1 && ((s += L), s > _ && (I.bilan ? ((s = _), (o += L), o > V8 && ((s = 0), (o = 0))) : (s = _))),
          e.vue.montrerEssai(I, s, L),
          (ie("curseur").hidden = !I?.bilan),
          I?.bilan && (ie("curseur").style.left = 100 * M(s) + "%"));
      },
      get etat() {
        const v = f();
        return {
          deMemoire: !!v?.souvenir,
          bilan: v?.bilan ?? null,
          erreur: v?.erreur ?? null,
          calcul: !!t && !!n && !v?.bilan && !v?.erreur,
          images: v?.images.length ?? 0,
          t: s,
          lecture: a,
          mode: t?.mode ?? null,
        };
      },
    }
  );
}
var W8 = { energie: !0, cadence: !0 },
  jc =
    (e, t, n) =>
    ({ B: r }) => ({ action: { type: "frappe", membre: e, ...(n ? { style: n } : {}), cible: { perso: r.nom, os: t } } }),
  sl =
    (e, t, n = "torse", r = 3) =>
    ({ B: i }) => ({ action: { type: "pouvoir", element: e, forme: t, puissance: r, cible: { perso: i.nom, os: n } } }),
  Z1 = (e) => () => ({ action: e }),
  Ca = (e, t = 2) => ({ type: "esquiver", dash: !0, direction: e, distance: t }),
  Lx = (e) => {
    const t = e.m.lire()[0].r;
    return e.m.K ? e.m.K.capCourant(t) : la(t);
  },
  al = (e, t) => {
    const n = e.m.lire()[0].p,
      r = Lx(e);
    return [n[0] + Math.sin(r) * t, n[2] + Math.cos(r) * t];
  },
  _h =
    (e, t) =>
    ({ A: n }) => {
      const r = Lx(n) + { devant: 0, derriere: Math.PI, cote: Math.PI / 2 }[t];
      n.m.pousser(Be.torse, [Math.sin(r) * e, 0, Math.cos(r) * e]);
    },
  J1 = [
    {
      id: "direct",
      famille: "Corps-à-corps",
      titre: "Direct du droit",
      quoi: "Il avance, prend appui, tourne le bassin et tend le bras.",
      qui: "HanBushi",
      d: 1.5,
      duree: 4.5,
      fait: jc("main_d", "tete"),
    },
    {
      id: "crochet",
      famille: "Corps-à-corps",
      titre: "Crochet",
      quoi: "Le poing passe par le côté, porté par la rotation du buste.",
      qui: "HanBushi",
      d: 1.3,
      duree: 4.5,
      fait: jc("main_g", "tete", "crochet"),
    },
    {
      id: "uppercut",
      famille: "Corps-à-corps",
      titre: "Uppercut",
      quoi: "Il se tasse, puis le poing monte avec les jambes.",
      qui: "HanBushi",
      d: 1.5,
      duree: 4.5,
      fait: jc("main_d", "tete", "uppercut"),
    },
    {
      id: "pied",
      famille: "Corps-à-corps",
      titre: "Coup de pied direct",
      quoi: "Une jambe porte tout le poids, l'autre pousse.",
      qui: "HanBushi",
      d: 1.6,
      duree: 5,
      fait: jc("pied_d", "ventre"),
    },
    {
      id: "circulaire",
      famille: "Corps-à-corps",
      titre: "Pied circulaire",
      quoi: "La jambe fouette par le côté, aux jambes.",
      qui: "HanBushi",
      d: 1.2,
      duree: 5,
      fait: jc("pied_d", "cuisse_g", "circulaire"),
    },
    {
      id: "poussee",
      famille: "Corps-à-corps",
      titre: "Poussée des deux mains",
      quoi: "Mains ouvertes, tout le corps derrière : cela déplace plus que cela ne blesse.",
      qui: "HanBushi",
      d: 1.5,
      duree: 4.5,
      fait: jc("main_d", "torse", "poussee"),
    },
    {
      id: "projection",
      famille: "Corps-à-corps",
      titre: "Saisir et projeter",
      quoi: "Il attrape, tient, puis jette de côté.",
      qui: "HanBushi",
      d: 1.3,
      duree: 11,
      fait: ({ B: e }) => ({
        etapes: [
          { action: { type: "saisie", membre: "main_d", cible: { perso: e.nom, os: "torse" } } },
          { action: { type: "projeter", direction: "droite", distance: 2 } },
        ],
      }),
    },
    {
      id: "boule",
      famille: "À distance",
      titre: "Boule de feu",
      quoi: "Elle grossit deux tiers de seconde dans sa main, puis file droit.",
      qui: "HanBushi",
      d: 6,
      duree: 4,
      fait: sl("feu", "projectile"),
    },
    {
      id: "orbe",
      famille: "À distance",
      titre: "Orbe lente",
      quoi: "Grosse, lente, elle fait mal : elle oblige à bouger.",
      qui: "HanBushi",
      d: 6,
      duree: 5,
      fait: sl("feu", "orbe"),
    },
    {
      id: "lame",
      famille: "À distance",
      titre: "Boule de vent",
      quoi: "La plus rapide à partir, et la moins forte.",
      qui: "Hatori",
      d: 6,
      duree: 4,
      fait: sl("vent", "projectile"),
    },
    {
      id: "eclair",
      famille: "À distance",
      titre: "Éclair",
      quoi: "Long à charger, instantané ensuite. Un filet de lumière montre où il va tomber.",
      qui: "Hatori",
      d: 6,
      duree: 4,
      fait: sl("foudre", "eclair"),
    },
    {
      id: "souffle",
      famille: "À distance",
      titre: "Souffle de flammes",
      quoi: "Il balaie large et de près : seul un abri en protège.",
      qui: "HanBushi",
      d: 3,
      duree: 4,
      fait: sl("feu", "souffle"),
    },
    {
      id: "pics",
      famille: "À distance",
      titre: "Pics de pierre",
      quoi: "Le sol tremble une demi-seconde avant qu'ils sortent.",
      qui: "Hatori",
      d: 5,
      duree: 4.5,
      fait: sl("terre", "pics", "bassin"),
    },
    {
      id: "onde",
      famille: "À distance",
      titre: "Onde de choc",
      quoi: "Un front court au ras du sol, tout autour de lui. On peut sauter par-dessus.",
      qui: "HanBushi",
      d: 2.4,
      duree: 4,
      fait: sl("feu", "onde"),
    },
    {
      id: "mur",
      famille: "Constructions",
      titre: "Mur de terre contre boule de feu",
      quoi: "Hatori dresse un mur, HanBushi tire dessus. Le mur reste jusqu'à ce qu'il casse.",
      qui: "Hatori",
      d: 7,
      duree: 6,
      sansDefense: !0,
      fait: ({ A: e }) => ({ action: { type: "pouvoir", element: "terre", forme: "mur", puissance: 3, cible: { point: al(e, 1.6) } } }),
      suite: [
        {
          t: 1.6,
          qui: "B",
          fait: ({ A: e }) => ({
            action: { type: "pouvoir", element: "feu", forme: "projectile", puissance: 3, cible: { perso: e.nom, os: "torse" } },
          }),
        },
      ],
    },
    {
      id: "rideau",
      famille: "Constructions",
      titre: "Rideau de flammes",
      quoi: "Une barrière qui brûle qui la traverse, et qui s'éteint.",
      qui: "HanBushi",
      d: 5,
      duree: 6,
      sansDefense: !0,
      fait: ({ A: e }) => ({ action: { type: "pouvoir", element: "feu", forme: "mur", puissance: 3, cible: { point: al(e, 1.8) } } }),
    },
    {
      id: "bouclier",
      famille: "Constructions",
      titre: "Bouclier contre deux attaques",
      quoi: "Il arrête les sorts qui viennent de face, pâlit, puis cède. Il ne retient pas un poing.",
      qui: "Hatori",
      d: 5,
      duree: 5.5,
      sansDefense: !0,
      fait: ({ A: e }) => ({ action: { type: "pouvoir", element: "eau", forme: "bouclier", puissance: 3, cible: { point: al(e, 1) } } }),
      suite: [
        {
          t: 0.3,
          qui: "B",
          fait: ({ A: e }) => ({
            action: { type: "pouvoir", element: "feu", forme: "projectile", puissance: 3, cible: { perso: e.nom, os: "torse" } },
          }),
        },
        {
          t: 1.7,
          qui: "B",
          fait: ({ A: e }) => ({
            action: { type: "pouvoir", element: "feu", forme: "projectile", puissance: 3, cible: { perso: e.nom, os: "torse" } },
          }),
        },
      ],
    },
    {
      id: "dash_avant",
      famille: "Déplacements",
      titre: "Dash avant",
      quoi: "Une vraie poussée des jambes : il décolle à peine et se reçoit en fente.",
      qui: "HanBushi",
      d: 8,
      duree: 3.5,
      seul: !0,
      fait: Z1(Ca("avant", 2.4)),
    },
    {
      id: "dash_cote",
      famille: "Déplacements",
      titre: "Dash de côté",
      quoi: "Le même élan, sur le côté.",
      qui: "HanBushi",
      d: 8,
      duree: 3.5,
      seul: !0,
      fait: Z1(Ca("gauche", 2.2)),
    },
    {
      id: "dash_arriere",
      famille: "Déplacements",
      titre: "Dash arrière",
      quoi: "Il se dégage sans quitter l'autre des yeux.",
      qui: "HanBushi",
      d: 6,
      duree: 3.5,
      seul: !0,
      fait: Z1(Ca("arriere", 2)),
    },
    {
      id: "enchainement",
      famille: "Déplacements",
      titre: "Quatre dashs enchaînés",
      quoi: "Il repart de sa réception, sans repasser par une position neutre.",
      qui: "HanBushi",
      d: 8,
      duree: 7,
      seul: !0,
      fait: () => ({
        etapes: [Ca("gauche", 1.8), Ca("droite", 1.8), Ca("avant", 2), Ca("arriere", 1.8)].map((e, t) => ({
          action: e,
          ...(t ? { si: "toujours" } : {}),
        })),
      }),
    },
    {
      id: "bond",
      famille: "Déplacements",
      titre: "Grand bond",
      quoi: "Plus grand que nature, avec une vraie réception.",
      qui: "HanBushi",
      d: 8,
      duree: 5,
      seul: !0,
      fait: ({ A: e }) => ({ action: { type: "sauter", point: al(e, 3.4) } }),
    },
    {
      id: "course",
      famille: "Déplacements",
      titre: "Courir, freiner, revenir",
      quoi: "Il part en courant, freine, puis repart dans l'autre sens.",
      qui: "HanBushi",
      d: 8.5,
      duree: 9,
      seul: !0,
      fait: ({ A: e }) => ({ deplacement: { dest: al(e, 5), allure: "course" } }),
      suite: [{ t: 2.6, qui: "A", fait: ({ A: e }) => ({ deplacement: { dest: al(e, -4), allure: "course" } }) }],
    },
    {
      id: "bousculade",
      famille: "Équilibre et énergie",
      titre: "Forte bousculade",
      quoi: "Une poussée de 80 newtons-seconde dans le dos. Compare avec et sans énergie.",
      qui: "HanBushi",
      d: 8,
      duree: 7,
      seul: !0,
      fait: _h(80, "devant"),
    },
    {
      id: "recul",
      famille: "Équilibre et énergie",
      titre: "Poussé en arrière",
      quoi: "La même poussée, de face : les pas de rattrapage se font à reculons.",
      qui: "HanBushi",
      d: 8,
      duree: 7,
      seul: !0,
      fait: _h(80, "derriere"),
    },
    {
      id: "chute_avant",
      famille: "Équilibre et énergie",
      titre: "Tomber en avant et se relever",
      quoi: "Trop fort pour se rattraper : les mains amortissent, puis il se relève avec ses bras et ses jambes.",
      qui: "HanBushi",
      d: 8,
      duree: 11,
      seul: !0,
      fait: _h(190, "devant"),
    },
    {
      id: "chute_dos",
      famille: "Équilibre et énergie",
      titre: "Tomber sur le dos et se relever",
      quoi: "Il se tourne d'abord, puis prend appui.",
      qui: "HanBushi",
      d: 8,
      duree: 12,
      seul: !0,
      fait: _h(190, "derriere"),
    },
  ],
  Ix = (e, t) => ({ type: "esquiver", direction: t, ...e }),
  Dx = {
    rien: { titre: "Ne fait rien" },
    garde: { titre: "Lève sa garde", fait: () => ({ type: "garde", zone: "tete" }) },
    parade: { titre: "Dévie le coup", fait: () => ({ type: "garde", zone: "parade" }) },
    buste: { titre: "Écarte le buste", fait: () => Ix({ buste: !0 }, "arriere") },
    esquive: { titre: "Esquive de côté", fait: () => Ix({}, "gauche") },
    dash: { titre: "Dash de côté", fait: () => Ca("droite") },
    dash_arriere: { titre: "Dash en arrière", fait: () => Ca("arriere") },
    saut: { titre: "Saute", fait: () => ({ type: "sauter", vers: "haut" }) },
    bouclier: {
      titre: "Dresse un bouclier",
      fait: ({ B: e }) => ({ type: "pouvoir", element: vi[e.nom][0], forme: "bouclier", puissance: 3, cible: { point: al(e, 1) } }),
    },
  },
  Nx = { tot: { titre: "Tôt", s: 0.3 }, tard: { titre: "Au dernier moment", s: 0.5 }, trop: { titre: "Trop tard", s: 0.75 } },
  $8 = { pleine: { titre: "Énergie pleine" }, vide: { titre: "Énergie vide" }, sans: { titre: "Sans énergie" } },
  yh = (e) => J1.find((t) => t.id === e),
  Y8 = (e) => {
    const t = yh(e);
    return [t.qui, t.qui === "HanBushi" ? "Hatori" : "HanBushi"];
  },
  Z8 = (e) => (e === "sans" ? { cadence: !0 } : W8),
  Ox = 0.5,
  Q1 = 4.5;
function J8(e, t, { defense: n = "rien", moment: r = "tot", energie: i = "pleine" } = {}) {
  const s = yh(t),
    [a, o] = e.persos,
    l = { A: a, B: o },
    { monde: u } = e,
    f = {
      id: t,
      fini: !1,
      t: 0,
      touches: [],
      degats: 0,
      chutes: { A: 0, B: 0 },
      releve: { A: null, B: null },
      parcouru: 0,
      vitesse: 0,
      bloque: 0,
      texte: "",
    };
  [a, o].forEach((C, E) => {
    const A = (E ? 0.5 : -0.5) * s.d,
      D = E ? -Math.PI / 2 : Math.PI / 2,
      v = Mf(C.nom, D);
    ((C.m.depart = { x: A, z: Q1, cap: D, pose: v, place: Va(v, [A, 1, Q1]) }), C.m.relever(), i === "vide" && (C.mana = 0));
  });
  {
    let C = 0;
    for (const E of u.decor)
      Math.abs(E.depart[0][2] - Q1) < 2.2 && Math.abs(E.depart[0][0]) < 6.5 && (E.depart[0] = [-3 + 2 * C++, u.hauteurSol(0, -1.5) + 0.25, -1.5]);
    C && u.remettreDecor();
  }
  const p = (C, E) => {
      const A = E(l);
      if (!A) return;
      const { action: D, deplacement: v, etapes: L } = A;
      e.commande("intention", {
        intention: { acteur: C.nom, origine: "script", ...(L ? { etapes: L } : { action: D ?? null, deplacement: v ?? null }) },
      });
    },
    d = u.temps,
    c = [null, null],
    h = (C) => Object.values(C.zones).reduce((E, A) => E + A, 0);
  let g = !1,
    b = null,
    M = !1,
    y = 0;
  const m = { A: null, B: null },
    S = {};
  return (
    u.evenements.abonner("blessure", (C) => {
      C.cible?.nom === o.nom && C.source?.nom === a.nom && f.touches.push({ t: u.temps - d - Ox, partie: qt[C.cible.partie]?.label ?? "" });
    }),
    u.evenements.abonner("effet", (C) => {
      C.donnees.genre === "impact" && e.pouvoirs.actifs.some((E) => E.type === "bouclier") && f.bloque++;
    }),
    u.apres.push(() => {
      if (f.fini) return;
      const C = (f.t = u.temps - d - Ox);
      if (
        (i === "vide" && (a.mana = Math.min(a.mana, g ? 100 : 0)),
        !g &&
          C >= 0 &&
          ((g = !0), (S.A = h(a)), (S.B = h(o)), (c[0] = a.m.lire()[0].p.slice()), i === "vide" && !s.seul && (a.mana = 100), p(a, s.fait)),
        !g)
      )
        return;
      for (const v of s.suite ?? []) !(y & (1 << s.suite.indexOf(v))) && C >= v.t && ((y |= 1 << s.suite.indexOf(v)), p(l[v.qui], v.fait));
      const E = e.actions.enCours(a.m);
      if (
        (b === null && (e.pouvoirs.enCours(a) || (E && ["armer", "saisir", "frapper"].includes(E.phase))) && (b = C),
        !M && !s.seul && !s.sansDefense && b !== null && C >= b + Nx[r].s)
      ) {
        M = !0;
        const v = Dx[n];
        v?.fait && p(o, (L) => ({ action: v.fait(L) }));
      }
      for (const v of ["A", "B"]) {
        const L = l[v],
          w = L.m.mouv?.genre ?? null;
        (w === "chute" && m[v] !== "chute" && (f.chutes[v]++, (f.releve[v] = null), (f["t" + v] = C)),
          f.chutes[v] && f.releve[v] === null && L.m.debout && w !== "chute" && w !== "releve" && (f.releve[v] = C - f["t" + v]),
          (m[v] = w));
      }
      const A = a.m.lire()[0].p,
        D = a.m.corps[0].GetLinearVelocity();
      ((f.parcouru = Math.max(f.parcouru, Math.hypot(A[0] - c[0][0], A[2] - c[0][2]))),
        (f.vitesse = Math.max(f.vitesse, Math.hypot(D.GetX(), D.GetZ()))),
        (f.degats = h(o) - S.B),
        (f.degatsA = h(a) - S.A),
        C >= s.duree && ((f.fini = !0), (f.texte = Q8(s, f, l, { defense: n }))));
    }),
    f
  );
}
var Gc = (e) => e.toFixed(1).replace(".", ",");
function Q8(e, t, { A: n, B: r }, { defense: i }) {
  const s = [],
    a = (o, l) => {
      t.chutes[o] &&
        s.push(
          `${l.nom} tombe${t.chutes[o] > 1 ? ` ${t.chutes[o]} fois` : ""}${t.releve[o] === null ? " et n'est pas encore relevé" : `, debout ${Gc(t.releve[o])} s plus tard`}`,
        );
    };
  return e.seul
    ? (t.parcouru > 0.3 && s.push(`${Gc(t.parcouru)} m parcourus, ${Gc(t.vitesse)} m/s au plus`),
      a("A", n),
      t.chutes.A || s.push("il reste debout"),
      s.join(" ; ") + ".")
    : e.sansDefense
      ? (s.push(t.degatsA > 0.5 ? `${n.nom} prend ${Gc(t.degatsA)} de dégâts` : `${n.nom} n'est pas blessé`),
        a("A", n),
        a("B", r),
        s.join(" ; ") + ".")
      : e.id === "projection"
        ? (s.push(
            t.chutes.B
              ? `${r.nom} est jeté au sol${t.releve.B === null ? "" : ` et se relève en ${Gc(t.releve.B)} s`}`
              : `${r.nom} est déplacé mais reste debout`,
          ),
          a("A", n),
          s.join(" ; ") + ".")
        : (s.push(
            t.touches.length
              ? `${r.nom} est touché${t.touches[0].partie ? ` (${t.touches[0].partie.toLowerCase()})` : ""} : ${Gc(t.degats)} de dégâts`
              : t.bloque && i === "bouclier"
                ? "le bouclier a tout arrêté"
                : `${r.nom} n'est pas touché`,
          ),
          a("B", r),
          a("A", n),
          s.join(" ; ") + ".");
}
var K8 = { 1: "Vitesse réelle", 0.5: "Ralenti", 0.25: "Très lent" },
  xh = { haut: 1.55, marge: 2.2, angle: 45, suit: 4 };
function eU(e, { ouvrir: t, quitter: n }) {
  let r = !1,
    i = "direct",
    s = { defense: "rien", moment: "tot", energie: "pleine" },
    a = 0.5,
    o = null,
    l = !0,
    u = !1,
    f = null;
  const p = e.vitesse;
  e.vitesse = () => (r ? a : p());
  const d = new Map(),
    c = ie("atelierListe");
  for (const M of new Set(J1.map((y) => y.famille))) {
    const y = document.createElement("h3");
    y.textContent = M;
    const m = document.createElement("div");
    ((m.className = "grappe"), c.append(y, m));
    for (const S of J1.filter((C) => C.famille === M)) {
      const C = Fi("essai", S.titre, () => g(S.id));
      ((C.type = "button"), (C.dataset.id = S.id), d.set(S.id, C), m.append(C));
    }
  }
  const h = (M, y, m, S) => {
    (ie(M).replaceChildren(...Object.entries(y).map(([C, E]) => new Option(E.titre ?? E, C))),
      (ie(M).value = m),
      (ie(M).onchange = () => S(ie(M).value)));
  };
  (h("atelierDefense", Dx, "rien", (M) => {
    ((s.defense = M), g(i));
  }),
    h("atelierMoment", Nx, "tot", (M) => {
      ((s.moment = M), g(i));
    }),
    h("atelierEnergie", $8, "pleine", (M) => {
      ((s.energie = M), g(i));
    }),
    h("atelierVitesse", K8, "0.5", (M) => {
      a = +M;
    }));
  function g(M) {
    i = M;
    const y = yh(i),
      m = y.seul || y.sansDefense;
    for (const [S, C] of d) (C.classList.toggle("on", S === i), C.setAttribute("aria-pressed", String(S === i)));
    ((ie("atelierTitre").textContent = y.titre),
      (ie("atelierQuoi").textContent = y.quoi),
      (ie("atelierResultat").textContent = ""),
      (ie("atelierDefenses").hidden = !!m),
      (ie("atelierMoment").disabled = s.defense === "rien"),
      (f = null),
      (o = null),
      t(Y8(i), s, (S) => {
        o = J8(S, i, s);
      }));
  }
  ((ie("atelierRejouer").onclick = () => g(i)),
    (ie("atelierQuitter").onclick = () => {
      (b(), n());
    }),
    (ie("atelierCamera").onclick = () => {
      ((l = !l), (ie("atelierCamera").textContent = l ? "Caméra : de profil" : "Caméra : à la souris"), l || e.vue.cameraDuel());
    }));
  function b() {
    r &&
      ((r = !1),
      (o = null),
      (ie("atelier").hidden = !0),
      document.body.classList.remove("atelier"),
      e.vue.cameras.decaler?.(null),
      (u = !1),
      e.vue.cameraDuel());
  }
  return {
    ouvrir() {
      ((r = !0), (ie("atelier").hidden = !1), document.body.classList.add("atelier"), (ie("hud").hidden = !0), g(i));
    },
    fermer: b,
    jouer: g,
    get ouvert() {
      return r;
    },
    get bilan() {
      return o;
    },
    choisir(M) {
      Object.assign(s, M);
      for (const [y, m] of [
        ["defense", "atelierDefense"],
        ["moment", "atelierMoment"],
        ["energie", "atelierEnergie"],
      ])
        ie(m).value = s[y];
    },
    image(M) {
      if (!r || !o) return;
      if (
        ((ie("hud").hidden = !0),
        o.fini && ie("atelierResultat").textContent !== o.texte && (ie("atelierResultat").textContent = o.texte),
        innerWidth / innerHeight < 1)
      ) {
        u || ((u = !0), e.vue.cameraDuel(), e.vue.cameras.decaler?.(() => ({ haut: 0, bas: ie("atelier").getBoundingClientRect().top })));
        return;
      }
      if ((u && ((u = !1), e.vue.cameras.decaler?.(null)), !l)) return;
      const y = yh(i),
        [m, S] = e.duel.persos.map((P) => P.m.lire()[0].p),
        C = innerWidth,
        E = innerHeight,
        A = y.seul ? [m[0], m[2], 1.6] : [(m[0] + S[0]) / 2, (m[2] + S[2]) / 2, Math.abs(m[0] - S[0])];
      f ??= [A[0], A[1], A[2]];
      const D = 1 - Math.exp(-M * xh.suit);
      for (let P = 0; P < 3; P++) f[P] += (A[P] - f[P]) * D;
      const v = innerWidth > 760,
        L = v ? 1 - ie("atelier").offsetWidth / C : 1,
        w = Math.tan((xh.angle * Math.PI) / 360),
        R = Math.max(3.6, (f[2] + xh.marge) / (2 * w * (C / E) * L)),
        I = v ? -(1 - L) * w * (C / E) * R : 0,
        _ = v ? 0 : (0.5 - 0.3) * 2 * w * R;
      e.vue.placerCamera([f[0] + I, xh.haut + (v ? 0 : 0.5), f[1] + R], [f[0] + I, 0.95 - _, f[1]]);
    },
  };
}
var Ux = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, douze: 12, quinze: 15, vingt: 20 },
  qc = "(\\d+(?:\\.\\d+)?|" + Object.keys(Ux).join("|") + ")",
  Ls = (e) => Ux[e] ?? parseFloat(e),
  Fx = [
    ["banc", /\bbancs?\b/],
    ["tabouret", /\b(tabourets?|chaise|petit siege)\b/],
    ["bloc", /\b(blocs?|cubes?)\b/],
    ["table", /\btables?\b/],
    ["mur", /\b(murs?|paroi|cloison)\b/],
    ["pilier", /\b(piliers?|poteaux?|colonnes?)\b/],
    ["marche", /\b(sur|vers|en haut d)[a-z' ]* (marches?|estrade|escaliers?)\b|\bestrade\b/],
    ["haie", /\b(haies?|obstacle|barriere)\b/],
    ["caisse", /\b(caisses?|boites?)\b/],
    ["coffre", /\b(coffres?|malles?)\b/],
    ["tonneau", /\b(tonneaux?|barils?)\b/],
    ["rocher", /\b(rochers?|pierres?|cailloux?|balles?)\b/],
    ["baton", /\bbatons?\b/],
    ["partenaire", /\b(partenaire|adversaire|hatori|hanbushi|vers lui|autre personnage|l'autre|devant lui|le salue|la salue)\b/],
    ["centre", /\b(centre|milieu)\b/],
  ],
  tU = [
    [/\basseyant\b/g, "assois"],
    [/\b(assis|assise)(?= (sur|toi|par))/g, "assois"],
    [/\ballant\b/g, "va"],
    [/\btendant\b/g, "tend"],
    [/\bfaisant\b/g, "fait"],
    [/\bdisant\b/g, "dit"],
    [/\btenant\b/g, "tient"],
    [/\b([a-z]{3,})ant\b(?<!\bdevant|\bavant|\bpendant|\bmaintenant|\binstant|\bautant|\bpourtant|\bdebutant)/g, "$1e"],
    [/\bvas\b/g, "va"],
    [/\bmets\b/g, "met"],
    [/\bfais\b/g, "fait"],
    [/\blever\b/g, "leve"],
    [/\btendre\b/g, "tend"],
    [/\b([a-z]{3,})er\b(?<!\bhier|\bcher|\bpilier|\brocher|\bpremier|\bdernier|\bescalier|\bleger|\bentier|\bfoyer)/g, "$1e"],
    [/\bjusqu'a ce que\b/g, "jusqu a ce que"],
  ],
  nU = (e) =>
    tU
      .reduce((t, [n, r]) => t.replace(n, r), $f(String(e).replace(/\*/g, " ")))
      .replace(/\s+/g, " ")
      .trim(),
  rU = /\s*(?:[.;!?]|,? (?:et )?(?:puis|ensuite|apres (?:ca|cela|quoi)|enfin|avant de|pour finir)\b(?: je| il| elle)?|,)\s*/,
  iU = /\s+(?:tout en|en meme temps(?: que)?|pendant (?:que|ce temps)|sans (?:m'arrete|s'arrete) de)\s+/,
  sU = /\b(?:trans|ap|em)?porte (l[ae]s?|une?) (caisse|tonneau|rocher|pierre|baton)s? (jusqu'?a|jusqu'au|jusqu'aux|vers|pres d[eu]|sur|a|au) (.+)/,
  aU = (e) => {
    const t = sU.exec(e);
    return t
      ? e.slice(0, t.index) +
          "ramasse " +
          t[1] +
          " " +
          t[2] +
          " puis " +
          (t[3] === "sur" ? "pose " + t[1] + " " + t[2] + " sur " : "marche jusqu'a ") +
          t[4]
      : e;
  };
function oU(e) {
  const t = String(e)
      .replace(/\*/g, " ")
      .toLowerCase()
      .replace(/’/g, "'")
      .trim()
      .replace(/^(?:tout )?en ([a-zàâéèêîïôûç']+ant)\b([^,]*), *(.*)$/, "$3 tout en $1$2")
      .replace(
        /\b(?:vais|vas|va|allait|veux|veut|essaie de|commence à|commence a|finis par) (?=(?:me |se |m'|s')?[a-zéèêîïç]+(?:er|ir|oir|dre|tre|vre)\b)/g,
        "",
      ),
    n = t.replace(/(?:tout )?\ben (?!avant\b)([a-zàâéèêîïôûç']+ant)\b/g, " tout en $1"),
    r = [];
  for (const i of aU(nU(n)).split(rU)) {
    if (!i?.trim()) continue;
    const s = i.split(iU).filter((o) => o?.trim()),
      a = [];
    for (const o of s) for (const [l, u] of zx(o).entries()) (((l === 0 && a.length === 0) || l > 0) && l > 0 && r.push(a.splice(0)), a.push(u));
    a.length && r.push(a);
  }
  return r;
}
function zx(e) {
  const t = e.search(/ et (?!demi)/);
  if (t < 0) return [e];
  const n = e.slice(0, t),
    r = e.slice(t + 4);
  return K1(n) && K1(r) ? [n, ...zx(r)] : [e];
}
var lU = B0().flatMap((e) => e.mots.map((t) => ({ F: e, r: new RegExp(t) }))),
  cU =
    /\b(tres |assez |bien )?(lentement|doucement|tranquillement|calmement|delicatement|prudemment|vite|rapidement|brusquement|vivement|soudain|energiquement|violemment|legerement|largement|completement|profondement|discretement|encore|aussi|ensuite|alors|d'abord|un peu)\b/g,
  ol = null,
  Dp = "debout";
function K1(e, t = 0) {
  let n = null;
  const r = e.replace(cU, " ").replace(/\s+/g, " ").trim(),
    i = Bx(r) ?? (/\b(dessus|contre|autour|le|la|y)\b/.test(r) ? ol : null);
  for (const { F: s, r: a } of lU) {
    const o = a.exec(r);
    if (!o) continue;
    let l = o[0].trim().length + 2 * o[0].trim().split(/\s+/).length;
    s.lieu ? (l += i && s.params.lieu.valeurs.includes(i) ? 6 : -6) : i && s.famille === "deplacements" && (l -= 4);
    const u = l;
    (s.de && !s.natif && (l += s.de.includes(Dp) ? 3 : -9), u > t && (!n || l > n.n) && (n = { F: s, n: l, m: o[0] }));
  }
  return n;
}
var Bx = (e) => Fx.find(([, t]) => t.test(e))?.[0] ?? null,
  uU = [
    ["gauche", /\bgauche\b/],
    ["droite", /\bdroite?\b(?! (devant|au but))/],
    ["derriere", /\b(derriere|arriere|recul(e|ant)?)\b/],
    ["devant", /\b(devant|avant|en face|tout droit)\b/],
    ["haut", /\b(haut|ciel|plafond|en l'air)\b/],
    ["bas", /\b(bas|sol|terre|pieds|baisse)\b/],
  ],
  pU = { derriere: ["derriere", "arriere"], devant: ["devant", "avant"] };
function fU(e, t) {
  const n = w0(e),
    r = {},
    i = [],
    s = uU.filter(([, l]) => l.test(t)).map(([l]) => l),
    a = (l, u, f) => {
      ((r[l] = u), i.push(f));
    };
  n.cote &&
    (/\b(les deux|des deux|mes deux|ses deux|(les|mes|ses|des) (bras|mains))\b/.test(t) && n.cote.valeurs.includes("deux")
      ? a("cote", "deux", "les deux")
      : s.includes("gauche")
        ? a("cote", "g", "à gauche")
        : s.includes("droite") && a("cote", "d", "à droite"));
  for (const l of ["sens", "ou"])
    if (n[l])
      for (const u of s) {
        const f = (pU[u] ?? [u]).find((p) => n[l].valeurs.includes(p));
        if (f) {
          a(l, f, "vers : " + f);
          break;
        }
      }
  if (n.lieu) {
    const l = Bx(t);
    l && n.lieu.valeurs.includes(l) && a("lieu", l, "endroit : " + l);
  }
  if (n.objet) {
    const l = Fx.find(([u, f]) => n.objet.valeurs.includes(u) && f.test(t))?.[0];
    l && a("objet", l, "objet : " + l);
  }
  if (n.zone) {
    for (const [l, u] of [
      ["tete", /\b(tete|visage|nez|menton|machoire)\b/],
      ["ventre", /\b(ventre|estomac|foie)\b/],
      ["torse", /\b(torse|poitrine|buste)\b/],
      ["jambe", /\b(jambes?|cuisses?|genoux?)\b/],
    ])
      if (u.test(t) && n.zone.valeurs.includes(l)) {
        a("zone", l, "zone : " + l);
        break;
      }
  }
  (n.zone?.valeurs.includes("parade") && /\bpar(e|ade)\b/.test(t) && a("zone", "parade", "parade"),
    n.allure && /\b(cour[st]|fonce|sprinte|courant|courue?)\b/.test(t) && a("allure", "course", "en courant"));
  let o;
  if (n.distance) {
    if ((o = new RegExp("\\b" + qc + " metres?").exec(t))) a("distance", Ls(o[1]), Ls(o[1]) + " m");
    else if ((o = new RegExp("\\b" + qc + " (grands? |petits? )?pas\\b").exec(t))) {
      const l = Ls(o[1]) * (/petit/.test(o[2] ?? "") ? 0.4 : /grand/.test(o[2] ?? "") ? 0.85 : 0.65);
      a("distance", l, o[1] + " pas, environ " + l.toFixed(1).replace(".", ",") + " m");
    }
  }
  return (
    n.fois &&
      ((o = new RegExp("\\b" + qc + " (?:fois|flexions?|moulinets?|tours?)").exec(t))
        ? a("fois", Ls(o[1]), Ls(o[1]) + " fois")
        : /\bplusieurs fois\b/.test(t) && a("fois", 3, "3 fois")),
    n.tenir && (o = new RegExp("\\b" + qc + " secondes?").exec(t)) && a("tenir", Ls(o[1]), "pendant " + Ls(o[1]) + " s"),
    n.tenir && r.tenir === void 0 && /\b(longtemps|un moment)\b/.test(t) && a("tenir", 5, "un moment"),
    n.angle &&
      ((o = new RegExp("\\b" + qc + " degres").exec(t))
        ? a("angle", Ls(o[1]), Ls(o[1]) + "°")
        : /quart de tour/.test(t)
          ? a("angle", 90, "un quart de tour")
          : /\b(legerement|un peu)\b/.test(t) && a("angle", n.angle.defaut * 0.5, "un peu")),
    n.hauteur?.unite === "degres" &&
      ((o = new RegExp("\\b" + qc + " degres").exec(t))
        ? a("hauteur", Ls(o[1]), Ls(o[1]) + "°")
        : /\b(horizontale?|mi[ -]hauteur|hauteur d[' ]?e?s? ?epaules?)\b/.test(t)
          ? a("hauteur", 90, "à l'horizontale")
          : /\b(tres haut|bien haut|le plus haut|au[ -]dessus de)\b/.test(t) && a("hauteur", n.hauteur.max, "le plus haut possible")),
    n.vitesse &&
      (/\b(lentement|doucement|tranquillement|calmement|delicatement|prudemment|fatigue)\b/.test(t)
        ? a("vitesse", "lent", "lentement")
        : /\b(vite|rapidement|brusquement|vivement|d'un coup|soudain|energiquement|violemment)\b/.test(t) && a("vitesse", "vif", "vivement")),
    n.ampleur &&
      r.angle === void 0 &&
      (/\b(un peu|legerement|a peine|discretement|timidement)\b/.test(t)
        ? a("ampleur", 0.65, "un peu")
        : /\b(largement|exagerement|grand geste|beaucoup|completement)\b/.test(t) && a("ampleur", 1.2, "largement")),
    { p: r, dire: i }
  );
}
function dU(e, t, n) {
  const r = [];
  if (!n) return r;
  if (e.params?.lieu && t.lieu === void 0) {
    const i = e.params.lieu.valeurs,
      s = i
        .map((a) => [a, Pr(n, a)])
        .filter((a) => a[1])
        .map(([a, o]) => [a, Math.hypot(o.x - n.bassin[0], o.z - n.bassin[2])])
        .sort((a, o) => a[1] - o[1]);
    e.id === "s_asseoir" && s.length && ((t.lieu = s[0][0]), r.push("siège le plus proche : " + t.lieu));
  }
  if (e.params?.lieu) {
    const i = t.lieu ?? e.params.lieu.defaut,
      s = Pr(n, i);
    if (i === "sol") return r;
    s
      ? i !== "centre" &&
        r.push(
          i +
            " à " +
            Math.hypot(s.x - n.bassin[0], s.z - n.bassin[2])
              .toFixed(1)
              .replace(".", ",") +
            " m" +
            (s.structure && s.h < 1.3 ? ", haut de " + Math.round(100 * s.h) + " cm" : ""),
        )
      : r.push("aucun " + i + " ici");
  }
  return r;
}
function kx(e, { monde: t = null, m: n = null, adv: r = null, adversaire: i = "Hatori" } = {}) {
  const s = t && n ? S0(t, n, r, {}) : null,
    a = [],
    o = [],
    l = [],
    u = [],
    f = [];
  let p = s?.posture ?? "debout",
    d = null;
  s && p !== "debout" && o.push("il est " + Ef[p]);
  {
    let h = !!n?.tenu?.objet;
    const g = [];
    for (const b of e) {
      const M = Jr(b[0]?.id);
      if (M?.porte && !h && s) {
        const y = b[0].params?.objet ?? "plus_proche";
        (g.push([{ id: "ramasser", params: { objet: y }, dire: [] }]),
          o.push(
            "il n'a rien dans les mains : il ramasse d'abord " +
              ({ caisse: "la caisse", tonneau: "le tonneau", rocher: "le rocher", baton: "le bâton" }[y] ?? "l'objet le plus proche"),
          ),
          (h = !0));
      }
      (M?.id === "ramasser" && (h = !0), (M?.porte || M?.id === "poser") && (h = !1), g.push(b));
    }
    e = g;
  }
  for (const h of e) {
    const g = [];
    for (const C of h) {
      const E = Jr(C.id);
      if (!E) {
        f.push(C.id);
        continue;
      }
      const A = { ...C.params };
      o.push(...dU(E, A, s));
      const { p: D } = pa(E, A);
      g.push({ F: E, p: D, donnes: A, dire: C.dire ?? [] });
    }
    if (!g.length) continue;
    g.sort(
      (C, E) =>
        (E.F.natif ? 1 : 0) - (C.F.natif ? 1 : 0) ||
        Ni(E.F, E.p).filter((A) => A.startsWith("jambe")).length - Ni(C.F, C.p).filter((A) => A.startsWith("jambe")).length,
    );
    const [b, ...M] = g,
      y = new Set(b.F.natif ? ["tout"] : Ni(b.F, b.p)),
      m = [],
      S = [];
    for (const C of M)
      !C.F.natif && !b.F.natif && !Ni(C.F, C.p).some((E) => y.has(E)) ? (Ni(C.F, C.p).forEach((E) => y.add(E)), m.push(C)) : S.push(C);
    for (const [C, E] of [b, ...S].entries()) {
      if (E.F.vers === p && !E.F.params?.lieu) {
        f.push("il est déjà " + Ef[p]);
        continue;
      }
      const A = E.F.de ?? ["debout"];
      if (!E.F.natif && !A.includes(p)) {
        const D = Of(p, A);
        D?.length && o.push("avant de " + E.F.titre.toLowerCase() + " : " + D.map((v) => Jr(v).titre.toLowerCase()).join(", "));
      }
      ((p = E.F.vers ?? (A.includes(p) && !E.F.natif ? p : "debout")),
        a.push({
          id: E.F.id,
          titre: E.F.titre,
          famille: E.F.famille,
          params: E.donnes,
          dire: E.dire,
          avec: C ? [] : m.map((D) => ({ id: D.F.id, titre: D.F.titre, params: D.donnes, dire: D.dire })),
        }));
      for (const D of C ? [E] : [E, ...m]) l.push(...(D.F.attendu ?? []).map((v) => v[0]));
      E.F.natif
        ? ((d = null), u.push(E.F.natif(E.p, { adversaire: i })))
        : (d || ((d = []), u.push({ action: { type: "mouvement", suite: d } })),
          d.push({ id: E.F.id, params: E.donnes, ...(!C && m.length ? { avec: m.map((D) => ({ id: D.F.id, params: D.donnes })) } : {}) }));
    }
  }
  const c = u.flatMap((h) => (h.action?.type === "mouvement" ? k0(h.action.suite).erreurs : []));
  return {
    intention: a
      .map((h) => h.titre + (h.avec.length ? " (" + h.avec.map((g) => g.titre.toLowerCase()).join(", ") + ")" : ""))
      .join(", puis ")
      .replace(/, puis ([A-ZÀÉÈÊ])/g, (h, g) => ", puis " + g.toLowerCase()),
    mouvements: a,
    contexte: [...new Set(o)],
    attendu: [...new Set(l)],
    etapes: u.slice(0, 5),
    refus: [...f, ...c, ...(u.length > 5 ? ["la suite est trop longue : les cinq premières étapes seulement"] : [])],
  };
}
function hU(e, t = {}) {
  ((ol = null), (Dp = t.m && t.monde ? S0(t.monde, t.m, t.adv, {}).posture : "debout"));
  const n = [],
    r = [];
  for (const i of oU(e)) {
    const s = [];
    for (const a of i) {
      const o = K1(a);
      if (!o) {
        /[a-z]{3}/.test(a) && r.push(a);
        continue;
      }
      const { p: l, dire: u } = fU(o.F, a);
      (o.F.params?.lieu &&
        (l.lieu
          ? (ol = l.lieu)
          : ol && o.F.params.lieu.valeurs.includes(ol) && ((l.lieu = ol), u.push("endroit : " + ol + " (dont on vient de parler)"))),
        s.push({ id: o.F.id, params: l, dire: u }),
        o.F.vers ? (Dp = o.F.vers) : (o.F.de ?? ["debout"]).includes(Dp) || (Dp = "debout"));
    }
    s.length && n.push(s);
  }
  return { ...kx(n, t), non: r, par: "mots des fiches" };
}
function mU(e, t = "") {
  return `Tu traduis ce qu'un joueur décrit en mouvements du corps, pris dans une bibliothèque. N'invente ni identifiant ni paramètre.
${B0().filter((r) => r.id !== "composition").map((r) => {
  const i = Object.entries(r.params ?? {}).map(
    ([s, a]) => s + ":" + (a.genre === "nombre" ? a.min + "-" + a.max + (a.unite ? " " + a.unite : "") : a.valeurs.join("|")),
  );
  return "- " + r.id + " (" + r.titre + (i.length ? " ; " + i.join(", ") : "") + ")";
}).join(`
`)}
Tous acceptent aussi vitesse: lent|normal|vif, ampleur: 0.4-1.3, tenir: secondes (sauf combat, esquives, ramasser, lancer, poser).
Une phrase peut demander plusieurs mouvements successifs, et des gestes en même temps qu'un déplacement. Les passages entre postures (se redresser, se lever) sont ajoutés tout seuls : ne les écris pas.
${
  t
    ? "Situation : " +
      t +
      `
`
    : ""
}Réponds seulement avec {"suite": [[{"id", "params"}, …ceux qui se font en même temps], …à la suite], "reste": "ce que la bibliothèque ne sait pas faire, ou null"}.
Texte du joueur : """${String(e).replace(/"""/g, '"')}"""`;
}
var vU = (e) =>
    (Array.isArray(e?.suite) ? e.suite : [])
      .map((t) =>
        []
          .concat(t)
          .filter((n) => Jr(n?.id))
          .map((n) => ({ id: n.id, params: n.params ?? {}, dire: [] })),
      )
      .filter((t) => t.length),
  gU = 9.81 * qt.reduce((e, t) => e + t.masse, 0),
  bU = (e) => qt[Be[e]].label.toLowerCase();
function MU(e) {
  const t = e.monde,
    [n, r] = e.persos,
    i = n.m,
    s = () => ({ monde: t, m: i, adv: r.m, adversaire: r.nom }),
    a = () => Ef[Mu(i, t)];
  function o() {
    const l = i.posture || i.pose_tenue === "quatre_pattes" ? (i.soutien?.etat?.F ?? {}) : null,
      u = (f) => (l ? (l[f] ?? 0) / gU : f === "pied_g" || f === "pied_d" ? i.K.appuis.charge(f.at(-1)) : null);
    return mb(i, t)
      .filter((f) => !l || (l[f.os] ?? 0) > 8 || f.os.startsWith("pied"))
      .map((f) => ({ nom: bU(f.os) + (f.sur === "sol" ? "" : ", " + f.sur), part: u(f.os) }));
  }
  return {
    nom: n.nom,
    get temps() {
      return t.temps;
    },
    evenements: () => t.evenements.lecteur(["mouvement.fin", "intention.fin"]),
    posture: a,
    appuis: o,
    assis: () => !!(i.posture || i.pose_tenue),
    ici: () => i.lire()[0].p,
    marche: () => (i.marche ? (i.marche.course ? "course" : "marche") : null),
    mouvement: () => e.actions.meneur.lire(i),
    angles: () => U5(i.lire()),
    comprendre: (l) => hU(l, s()),
    assembler: (l) => kx(l, s()),
    consignes: (l) => mU(l, "le personnage est " + a()),
    choix: vU,
  };
}
var jx = {
    cote: "Côté",
    lieu: "Endroit",
    sens: "Sens",
    ou: "Où",
    hauteur: "Hauteur",
    angle: "Angle",
    distance: "Distance",
    fois: "Fois",
    bas: "Descendre à",
    allure: "Allure",
    zone: "Zone",
    objet: "Objet",
    vitesse: "Vitesse",
    ampleur: "Ampleur",
    tenir: "Tenir",
  },
  Gx = {
    g: "gauche",
    d: "droite",
    deux: "les deux",
    lent: "lent",
    normal: "normal",
    vif: "vif",
    marche: "en marchant",
    course: "en courant",
    arriere: "en arrière",
    avant: "en avant",
    derriere: "derrière",
    plus_proche: "le plus proche",
    tete: "tête",
    baton: "bâton",
    rocher: "rocher",
    marche_: "marches",
  },
  _U = {
    accomplie: "Réussi",
    echouee: "Pas réussi",
    interrompue: "Interrompu",
    impossible: "Impossible ici",
    refusee: "Refusé",
    invalide: "Demande mal formée",
    remplacee: "Remplacé",
  },
  Sh = (e, t = 1) => e.toFixed(t).replace(".", ","),
  qn = (e, t, n) => {
    const r = document.createElement(e);
    return (t !== void 0 && (r.textContent = t), n && (r.className = n), r);
  };
function yU(e, { ouvrir: t, quitter: n, revoir: r }) {
  let i = !1,
    s = 1,
    a = !1,
    o = 0,
    l = null,
    u = {},
    f = [],
    p = !1,
    d = null,
    c = null,
    h = null,
    g = 0,
    b = null,
    M = [],
    y;
  const m = e.vitesse;
  e.vitesse = () => (i ? s : m());
  const S = () => e.duel,
    C = () => e.duel.persos[0];
  let E = null,
    A = null;
  const D = () => (E !== e.duel && ((E = e.duel), (A = MU(E))), A),
    v = new Map();
  for (const [Q, se] of PE().entries()) {
    if (se.fiches.some((x) => x.id === "composition")) continue;
    const he = document.createElement("details"),
      Ee = document.createElement("summary"),
      Ae = qn("div", void 0, "fiches");
    (Ee.append(se.titre, qn("span", String(se.fiches.length))), (he.open = Q === 2));
    for (const le of se.fiches) {
      const Pe = Fi("essai", le.titre, () => L(le.id));
      ((Pe.type = "button"), (Pe.ondblclick = () => R()), v.set(le.id, Pe), Ae.append(Pe));
    }
    (he.append(Ee, Ae), ie("laboListe").append(he));
  }
  function L(Q, se = {}) {
    ((l = Jr(Q)), (u = { ...se }));
    for (const [Ae, le] of v) (le.classList.toggle("on", Ae === Q), le.setAttribute("aria-pressed", String(Ae === Q)));
    ((ie("laboFiche").hidden = !1), (ie("labo").dataset.fiche = Q), (ie("laboTitre").textContent = l.titre));
    const he = w0(l),
      Ee = [];
    for (const [Ae, le] of Object.entries(he)) {
      if (le.genre === "compo") continue;
      const Pe = qn("label", jx[Ae] ?? Ae),
        ke = "laboP-" + Ae;
      Pe.htmlFor = ke;
      let de,
        Oe = null;
      if (le.genre === "nombre") {
        ((de = qn("input")), (de.type = "range"), (de.min = le.min), (de.max = le.max), (de.step = le.pas));
        const ye = se[Ae] ?? le.defaut ?? 0;
        ((de.value = ye), (Oe = qn("output")));
        const Le = { degres: "°", fois: "", s: " s", m: " m" }[le.unite] ?? "",
          ee = (Ce) => {
            Oe.textContent = le.defaut === null && u[Ae] === void 0 ? "libre" : Sh(+Ce, le.pas < 1 ? 1 : 0) + Le;
          };
        (ee(ye),
          (de.oninput = () => {
            ((u[Ae] = +de.value), ee(de.value));
          }));
      } else
        ((de = qn("select")),
          de.replaceChildren(...le.valeurs.map((ye) => new Option(Gx[ye] ?? ye, ye))),
          (de.value = se[Ae] ?? le.defaut),
          (de.onchange = () => {
            u[Ae] = de.value;
          }));
      ((de.id = ke), Ee.push(Pe, de, ...(Oe ? [Oe] : [])));
    }
    (ie("laboParams").replaceChildren(...Ee), (ie("laboAvec").disabled = !!l.natif));
  }
  const w = (Q, se = {}) => {
    const he = D().assembler(Q);
    return (x({ ...he, ...se }, !se.par), O(he.etapes));
  };
  function R() {
    l && w([[{ id: l.id, params: { ...u } }]]);
  }
  function I(Q) {
    if (!l) return;
    const se = { id: l.id, params: { ...u } };
    if (Q && f.length && !Jr(f.at(-1)[0].id).natif && !l.natif) {
      const he = f.at(-1),
        Ee = he.flatMap((Ae) => Ni(Jr(Ae.id), pa(Jr(Ae.id), Ae.params).p));
      if (Ni(l, pa(l, u).p).some((Ae) => Ee.includes(Ae))) {
        T("« " + l.titre + " » se sert des mêmes membres que « " + Jr(he[0].id).titre + " » : mets-le plutôt à la suite.");
        return;
      }
      he.push(se);
    } else f.push([se]);
    _();
  }
  function _() {
    ((ie("laboSuite").hidden = !f.length),
      ie("laboSuiteL").replaceChildren(
        ...f.flatMap((Q, se) =>
          Q.map((he, Ee) => {
            const Ae = qn("li", void 0, Ee ? "avec" : ""),
              le = Fi("", (Ee ? "+ " : se + 1 + ". ") + Jr(he.id).titre, () => {
                (Q.splice(Ee, 1), Q.length || f.splice(se, 1), _());
              });
            return ((le.type = "button"), (le.title = "Retirer"), Ae.append(le), Ae);
          }),
        ),
      ));
  }
  async function P(Q) {
    if (!Q.trim()) return;
    const faite = e.creations?.().find((x) => $f(Q).replace(/[^a-z0-9 ]/g, " ").includes($f(x.nom).replace(/[^a-z0-9 ]/g, " ").trim()));
    if (faite) return void w([[{ id: "composition", params: { compo: faite }, dire: ["« " + faite.nom + " »"] }]]);
    const se = ++g;
    if ((ie("laboLecture").replaceChildren(qn("p", "Je lis…")), y === void 0))
      try {
        y = (await window.claude?.use?.("sample")) ?? null;
      } catch {
        y = null;
      }
    let he = null;
    if (y)
      try {
        const Ee = await y.json(D().consignes(Q), { modelTier: "quick", cache: !1 }),
          Ae = D().choix(Ee);
        Ae.length && (he = { ...D().assembler(Ae), non: Ee.reste ? [Ee.reste] : [], par: "Claude" });
      } catch (Ee) {
        Ee?.code === "not_granted" && (y = null);
      }
    se !== g || !i || ((he ??= D().comprendre(Q)), x(he), he.etapes.length && O(he.etapes));
  }
  const z = (Q) => [
    ...(Q.dire?.length
      ? Q.dire
      : Object.entries(Q.params ?? {}).filter(([, se]) => typeof se != "object").map(
          ([se, he]) => (jx[se] ?? se).toLowerCase() + " : " + (typeof he == "number" ? Sh(he, Number.isInteger(he) ? 0 : 1) : (Gx[he] ?? he)),
        )),
  ];
  function x(Q, se = !1) {
    const he = ie("laboLecture"),
      Ee = qn("dl"),
      Ae = (le, Pe) => {
        if (!Pe || !Pe.length) return;
        Ee.append(qn("dt", le));
        const ke = qn("dd");
        (ke.append(...[].concat(Pe).flatMap((de, Oe) => (Oe ? [document.createElement("br"), de] : [de]))), Ee.append(ke));
      };
    if (!Q.mouvements.length) {
      he.replaceChildren(
        qn(
          "p",
          Q.refus?.length
            ? Q.refus.map((le) => le[0].toUpperCase() + le.slice(1)).join(". ") + "."
            : "Aucun mouvement de la bibliothèque ne correspond. Essaie avec un verbe simple, ou choisis dans la liste.",
          "manque",
        ),
      );
      return;
    }
    (Ae("Intention", Q.intention),
      se ||
        Ae(
          "Paramètres",
          Q.mouvements
            .flatMap((le) => [le, ...le.avec])
            .map((le) => {
              const Pe = z(le);
              return Pe.length ? le.titre + " : " + Pe.join(", ") : null;
            })
            .filter(Boolean),
        ),
      Ae("Ici", Q.contexte),
      se || Ae("Attendu", Q.attendu.slice(0, 6)),
      he.replaceChildren(
        Ee,
        ...(Q.non?.length ? [qn("p", "Pas compris : " + Q.non.join(" ; "), "manque")] : []),
        ...(Q.refus?.length ? [qn("p", Q.refus.join(" ; "), "manque")] : []),
      ));
  }
  const T = (Q) => ie("laboLecture").replaceChildren(qn("p", Q, "manque"));
  function O(Q) {
    if (!Q.length) return !1;
    const se = S();
    (q(), (M = []), ie("laboBilan").replaceChildren(), (h = D().temps), (d = JSON.parse(JSON.stringify(Q))));
    const he = se.commande("intention", { intention: { acteur: C().nom, origine: "boutons", etapes: Q } });
    return he.ok
      ? ((c = he.id), (ie("laboRefaire").disabled = ie("laboRevoir").disabled = !1), he.resultat && N(he.resultat), !0)
      : (T(he.erreurs.map((Ee) => Ee.message).join(" ; ")), !1);
  }
  function N(Q) {
    c = null;
    const se = M.flatMap((he) => [
      qn("p", he.titre + (he.pourquoi ? " : " + he.pourquoi : ""), he.resultat === "reussi" ? "oui" : "non"),
      ...(he.resultat === "reussi" ? [] : (he.attendu ?? []).filter((Ee) => !Ee.ok).map((Ee) => qn("p", Ee.texte, "non"))),
    ]);
    ie("laboBilan").replaceChildren(qn("h3", _U[Q] ?? Q), ...se);
  }
  function q() {
    a && ((a = !1), (e.suspendu = !1), (ie("laboPause").textContent = "Pause"), (ie("laboPas").disabled = !0));
  }
  let k = null,
    W = null;
  function V(Q, se, he) {
    if (!i || a || e.createur?.ouvert) return;
    const [Ee, , Ae] = e.vue.directionCamera(),
      le = Math.hypot(Q, se) || 1,
      Pe = [(Ee * Q + Ae * se) / le, (Ae * Q - Ee * se) / le],
      ke = Math.atan2(Pe[0], Pe[1]),
      de = D().ici();
    (k && Math.abs(Math.atan2(Math.sin(ke - k.a), Math.cos(ke - k.a))) < 0.22 && k.vite === he && Math.hypot(W[0] - de[0], W[1] - de[2]) > 1.5) ||
      ((W = S().arene.borner(de[0] + Pe[0] * 6, de[2] + Pe[1] * 6)),
      !(Math.hypot(W[0] - de[0], W[1] - de[2]) < 0.5) &&
        ((k = { a: ke, vite: he }),
        S().commande("intention", {
          intention: { acteur: C().nom, origine: "boutons", deplacement: { dest: W, ...(he ? { allure: "course" } : {}) } },
        })));
  }
  function oe() {
    k && ((k = null), i && S().commande("intention", { intention: { acteur: C().nom, origine: "boutons", deplacement: null } }));
  }
  let j = null;
  (e.vue.ecran.addEventListener("pointerdown", (Q) => {
    j = i && !e.createur?.ouvert && Q.isPrimary && Q.button <= 0 ? [Q.clientX, Q.clientY, performance.now()] : null;
  }),
    e.vue.ecran.addEventListener("pointerup", (Q) => {
      if (!j || !i || a || Math.hypot(Q.clientX - j[0], Q.clientY - j[1]) > 9 || performance.now() - j[2] > 450) return;
      j = null;
      const se = e.vue.cibleSous(Q, ["sol"], 1);
      if (!se) return;
      const he = S().arene.borner(...se.point),
        Ee = D().ici();
      S().commande("intention", {
        intention: {
          acteur: C().nom,
          origine: "boutons",
          deplacement: { dest: he, ...(Math.hypot(he[0] - Ee[0], he[1] - Ee[2]) > 6 ? { allure: "course" } : {}) },
        },
      });
    }));
  const te = [
      ["épaule", "epaule"],
      ["coude", "coude"],
      ["hanche", "hanche"],
      ["genou", "genou"],
      ["cheville", "cheville"],
    ],
    Z = [
      ["buste penché", "buste"],
      ["buste tourné", "torsion"],
      ["tête tournée", "tete"],
      ["tête baissée", "nuque"],
    ],
    me = new Map();
  for (const [Q, se] of [...te, ...Z]) {
    const he = qn("tr"),
      Ee = qn("th", Q);
    if (((Ee.scope = "row"), he.append(Ee), te.some((Ae) => Ae[1] === se)))
      for (const Ae of ["g", "d"]) {
        const le = qn("td");
        (me.set(se + "_" + Ae, le), he.append(le));
      }
    else {
      const Ae = qn("td");
      ((Ae.colSpan = 2), me.set(se, Ae), he.append(Ae));
    }
    ie("laboAnglesL").append(he);
  }
  function B() {
    const Q = D(),
      se = Q.mouvement(),
      he = se?.pistes[0],
      Ee = Q.marche();
    ie("laboMouv").textContent = he
      ? he.titre +
        (se.pistes[1]
          ? " + " +
            se.pistes
              .slice(1)
              .map((de) => de.titre.toLowerCase())
              .join(" + ")
          : "")
      : Ee
        ? Ee === "course"
          ? "En course"
          : "En marche"
        : ((de) => de[0].toUpperCase() + de.slice(1))(Q.posture());
    const Ae = ie("laboEtapes");
    he
      ? ((Ae.childElementCount !== he.etapes.length || Ae.dataset.id !== he.id) &&
          ((Ae.dataset.id = he.id), Ae.replaceChildren(...he.etapes.map((de) => qn("li", de)))),
        [...Ae.children].forEach((de, Oe) => {
          de.className = Oe < he.k || se.retour ? "fait" : Oe === he.k ? "ici" : "";
        }))
      : Ae.replaceChildren();
    const le = Q.appuis().map(({ nom: de, part: Oe }) => {
        const ye = qn("div", void 0, "laboLigne"),
          Le = qn("i"),
          ee = qn("b");
        return (
          (ee.style.width = Math.round(100 * Math.min(1, Oe ?? 0)) + "%"),
          Le.append(ee),
          ye.append(qn("span", de), Le, qn("u", Oe === null ? "" : Math.round(100 * Oe) + " %")),
          ye
        );
      }),
      Pe = e.vue.marges()[0];
    ie("laboAppuis").replaceChildren(
      ...(le.length ? le : [qn("p", "Rien : il est en l'air.")]),
      ...(Pe !== void 0 && !Q.assis()
        ? [
            qn(
              "p",
              Pe >= 0
                ? "Son poids est à " + Sh(Pe * 100, 0) + " cm du bord de ses appuis."
                : "Son poids dépasse ses appuis de " + Sh(-Pe * 100, 0) + " cm.",
            ),
          ]
        : []),
    );
    const ke = Q.angles();
    for (const [de, Oe] of me) Oe.textContent = String(Math.round(ke[de]) + 0);
  }
  ((ie("laboPhraseF").onsubmit = (Q) => {
    (Q.preventDefault(), P(ie("laboPhrase").value));
  }),
    (ie("laboPhrase").onkeydown = (Q) => {
      Q.key === "Enter" && !Q.shiftKey && (Q.preventDefault(), P(ie("laboPhrase").value));
    }),
    (ie("laboRetour").onclick = () => {
      (delete ie("labo").dataset.fiche, (ie("laboFiche").hidden = !f.length && innerWidth <= 900));
    }),
    (ie("laboFaire").onclick = R),
    (ie("laboPuis").onclick = () => I(!1)),
    (ie("laboAvec").onclick = () => I(!0)),
    (ie("laboVider").onclick = () => {
      ((f = []), _());
    }),
    (ie("laboJouer").onclick = () => {
      f.length && w(f.map((Q) => Q.map((se) => ({ ...se }))));
    }),
    (ie("laboPause").onclick = () => {
      if (a) return q();
      ((a = !0), (e.suspendu = !0), (ie("laboPause").textContent = "Reprendre"), (ie("laboPas").disabled = !1));
    }),
    (ie("laboPas").onclick = () => {
      o = 2;
    }),
    (ie("laboVitesse").onchange = () => {
      s = +ie("laboVitesse").value;
    }),
    (ie("laboRefaire").onclick = () => {
      d && O(d);
    }),
    (ie("laboRevoir").onclick = () => {
      h !== null && r(Math.max(0, h - 0.4));
    }),
    (ie("laboPlace").onclick = () => {
      (q(), Y());
    }),
    (ie("laboQuitter").onclick = () => {
      (K(), n());
    }),
    (ie("laboBousculer").onclick = () => {
      if (a) return;
      const [Q, , se] = e.vue.directionCamera(),
        he = Math.hypot(Q, se) || 1,
        Ee = 95;
      S().commande("pousser", { perso: C().nom, partie: Be.torse, impulsion: [(Q / he) * Ee, 0, (se / he) * Ee] });
    }),
    (ie("laboEquilibre").onchange = () => e.vue.montrerGravite(ie("laboEquilibre").checked)),
    (ie("laboFormes").onchange = () => e.vue.montrerFormes(ie("laboFormes").checked)),
    (ie("laboVoirB").onclick = () => {
      const Q = ie("labo").dataset.vue === "voir";
      ((ie("labo").dataset.vue = Q ? "dire" : "voir"), (ie("laboVoirB").textContent = Q ? "Observer" : "Choisir"));
    }));
  function Y() {
    ((k = null),
      (c = null),
      (d = null),
      (h = null),
      (ie("laboRefaire").disabled = ie("laboRevoir").disabled = !0),
      ie("laboBilan").replaceChildren(),
      t(e.noms),
      (b = D().evenements()),
      e.vue.cameras.basculer("orbite"),
      e.vue.montrerGravite(ie("laboEquilibre").checked),
      e.vue.montrerFormes(ie("laboFormes").checked));
  }
  const H = () => {
    const Q = innerWidth,
      se = innerHeight;
    return Q <= 900
      ? { haut: 0, bas: ie("laboTemps").getBoundingClientRect().top || se * 0.5 }
      : { haut: 0, bas: se, gauche: ie("laboDire").offsetWidth, droite: ie("laboVoir").offsetWidth };
  };
  function K() {
    e.createur?.fermer();
    i &&
      ((i = !1),
      q(),
      (e.suspendu = !1),
      (ie("labo").hidden = !0),
      document.body.classList.remove("labo"),
      e.vue.cameras.basculer("duel"),
      e.vue.cameras.decaler?.(null),
      e.vue.montrerGravite(!1),
      e.vue.montrerFormes(!1));
  }
  let ne = 0;
  return {
    get ouvert() {
      return i;
    },
    ouvrir() {
      ((i = !0), (ie("labo").hidden = !1), document.body.classList.add("labo"), (ie("hud").hidden = !0), Y(), e.vue.cameras.decaler?.(H), _());
    },
    fermer: K,
    dire: P,
    jouer: w,
    choisir: L,
    faire: R,
    demander: O,
    diriger: V,
    relacher: oe,
    get suivie() {
      return c;
    },
    get bilans() {
      return M;
    },
    pas() {
      return o ? ((o = 0), 2 / 60 + 1e-6 - (S().avance ?? 0)) : 0;
    },
    cacher(Q) {
      ((ie("labo").hidden = Q || !i),
        Q ? e.vue.montrerGravite(!1) : i && (e.vue.cameras.decaler?.(H), e.vue.montrerGravite(ie("laboEquilibre").checked)));
    },
    image() {
      if (i) {
        ie("hud").hidden = !0;
        for (const Q of b?.lire() ?? [])
          Q.type === "mouvement.fin" && Q.source.nom === C().nom
            ? M.push({ ...Q.donnees, titre: Q.donnees.titre ?? Jr(Q.donnees.id).titre })
            : Q.type === "intention.fin" && Q.cause === c && N(Q.donnees.resultat);
        (++ne % 6 === 0 && B(), e.createur?.image());
      }
    },
  };
}
var xU = 45,
  ll = (e, t = 1) => e.toFixed(t).replace(".", ",");
function SU(e) {
  const t = { image: 16.7, js: 0, physique: 0, pas: 0 },
    n = (l, u) => {
      t[l] += (u - t[l]) / xU;
    },
    r = Math.min(self.devicePixelRatio || 1, 2);
  let i = 1,
    s = 0,
    a = 0;
  const o = (l) => {
    ((i = l), e.vue.finesse(r * l), (ie("finesse").value = Math.round(l * 100)), (ie("finesseV").textContent = Math.round(l * 100) + " %"));
  };
  return (
    (ie("finesse").oninput = () => {
      ((ie("finesseAuto").checked = !1), o(ie("finesse").value / 100));
    }),
    {
      physique(l, u) {
        (u && n("physique", l / u), (t.pas = u));
      },
      image(l, u) {
        if (
          (n("image", l * 1e3),
          n("js", u),
          (s = l > 0.026 && l < 0.2 ? s + l : Math.max(0, s - l)),
          s > 2 &&
            i > 0.5 &&
            ie("finesseAuto").checked &&
            ((s = 0), o(Math.max(0.5, i - 0.25)), e.noter("Image trop lente : finesse baissée à " + Math.round(i * 100) + " %.")),
          ++a % 20 || ie("tiroir").hidden)
        )
          return;
        const f = e.vue.mesures(),
          p = [
            ["Images par seconde", ll(1e3 / t.image, 0)],
            ["Une image", ll(t.image) + " ms, dont " + ll(t.js) + " de calcul"],
            ["Un pas de physique", t.physique ? ll(t.physique, 2) + " ms" : "en attente"],
            ["Dessin", f.appels + " lots, " + ll(f.triangles / 1e3, 0) + " k triangles"],
            ["Définition", f.taille.join(" × ")],
            ...e.vue
              .marges()
              .map((d, c) => [
                "Équilibre de " + e.duel.persos[c].nom,
                d === null
                  ? "sans appui"
                  : d >= 0
                    ? "dans l'appui, marge " + ll(d * 100, 0) + " cm"
                    : "hors de l'appui de " + ll(-d * 100, 0) + " cm",
              ]),
            ...(e.essai.etat.mode ? [["Monde fantôme", e.essai.etat.mode]] : []),
          ];
        ie("mesures").replaceChildren(
          ...p.flatMap(([d, c]) => {
            const h = document.createElement("dt"),
              g = document.createElement("dd");
            return ((h.textContent = d), (g.textContent = c), [h, g]);
          }),
        );
      },
    }
  );
}
var EU = {
    tete: '<circle cx="30" cy="12" r="9"/>',
    torse: '<rect x="19" y="23" width="22" height="16" rx="3"/>',
    ventre: '<rect x="20" y="40" width="20" height="13" rx="3"/>',
    bras_d: '<rect x="8" y="24" width="9" height="30" rx="4"/>',
    bras_g: '<rect x="43" y="24" width="9" height="30" rx="4"/>',
    jambe_d: '<rect x="20" y="55" width="9" height="34" rx="4"/>',
    jambe_g: '<rect x="31" y="55" width="9" height="34" rx="4"/>',
  },
  wU = (e) => (e >= 100 ? "#7a1f24" : e < 50 ? `hsl(${125 - e * 1.5} 55% 55%)` : `hsl(${50 - (e - 50)} 75% 55%)`);
function AU(e) {
  ie("etatCombattants").innerHTML = e
    .map(
      (t, n) => `<div class="carte" id="carte-${n}"><svg viewBox="0 0 60 92" aria-hidden="true">${Object.entries(EU)
        .map(([r, i]) => i.replace("/>", ` data-z="${r}"/>`))
        .join("")}</svg>
    <div><b class="${Sp[t.nom].css}">${t.nom}</b><div class="jauge"><i></i></div><div class="jauge mana"><i></i></div><p class="etats"></p></div></div>`,
    )
    .join("");
}
function TU(e) {
  e.forEach((t, n) => {
    const r = ie("carte-" + n);
    if (!r) return;
    for (const s of r.querySelectorAll("[data-z]")) {
      const a = t.zones[s.dataset.z];
      (s.setAttribute("fill", wU(a)), s.setAttribute("aria-label", ls[s.dataset.z].label + " " + Math.round(a) + " %"));
    }
    ((r.querySelector(".jauge i").style.width = t.endurance + "%"), (r.querySelector(".jauge.mana i").style.width = t.mana + "%"));
    const i = [];
    (t.ko > 0 && i.push("K.O. " + In(t.ko) + " s"),
      t.brulure > 0 && i.push("Brûlé " + In(t.brulure) + " s"),
      t.etourdi > 0 && i.push("Étourdi " + In(t.etourdi) + " s"),
      t.souffle > 0 && i.push("Souffle coupé " + In(t.souffle) + " s"),
      t.m.tenu?.autre && i.push("Tient " + os(t.m.tenu.iPartie) + " de " + e[1 - n].nom),
      t.m.tenu?.objet && i.push("Tient " + tm(t.m.tenu.objet.type) + t.m.tenu.objet.label));
    for (const s of Object.keys(ls)) t.zones[s] >= 100 && i.push(ls[s].label + " hors d'usage");
    r.querySelector(".etats").textContent =
      "Endurance " + Math.round(t.endurance) + " % · Mana " + Math.round(t.mana) + " %" + (i.length ? " · " + i.join(" · ") : "");
  });
}
function PU(e, t, n) {
  let r = [];
  const i = (s) => {
    for (const a of r) a.d.remove();
    r = s.map((a) => {
      const o = document.createElement("div");
      return ((o.className = "parole " + Sp[a].css), e.append(o), { d: o, fin: 0 });
    });
  };
  return (
    i(t),
    {
      equiper: i,
      parler(s, a) {
        r[s].d.textContent = a;
        const o = 2500 + a.length * 60;
        ((r[s].fin = performance.now() + o), n.parler(s, Math.min(o, 900 + a.length * 55)));
      },
      placer() {
        r.forEach((s, a) => {
          const o = performance.now() < s.fin;
          if (((s.d.style.display = o ? "block" : "none"), !o)) return;
          const [l, u, f] = n.positionPartie(a, Be.tete),
            [p, d] = n.projeter([l, u + 0.22, f]);
          ((s.d.style.left = p + "px"), (s.d.style.top = d + "px"));
        });
      },
    }
  );
}
var qx = 0.9,
  RU = 4.5,
  cl = {
    debutant: {
      titre: "Débutant",
      dit: "il hésite, choisit souvent au hasard et réagit une fois sur deux",
      tranche: 0.35,
      reagit: 0.5,
      retient: !1,
      hesite: 0.45,
      essais: 0,
    },
    normal: { titre: "Normal", dit: "il choisit bien et retient ce qui a porté", tranche: 1, reagit: 1, retient: !0, hesite: 0, essais: 0 },
    expert: {
      titre: "Expert",
      dit: "il essaie ses idées dans le monde fantôme avant de choisir",
      tranche: 1.2,
      reagit: 1,
      retient: !0,
      hesite: 0,
      essais: 3,
    },
  },
  eg = new Set(["poing", "pied", "enchaine", "sort", "saisir", "projeter", "lancer", "objet", "contre", "sabre", "fluide", "dash"]),
  CU = { [Be.tete]: 1.7, [Be.torse]: 1.2, [Be.ventre]: 1.2 };
function LU(e, t, { graine: n = 1, niveau: r = "normal", essais: i = null } = {}) {
  const s = cl[r] ?? cl.normal,
    a = rm(e),
    o = Si((n ^ 795548253) >>> 0),
    l = e.persos[t],
    u = e.persos[1 - t];
  let f = 0,
    p = [],
    d = null,
    c = null,
    h = null,
    g = null;
  const b = new Map(),
    M = e.monde.evenements.lecteur(["blessure"]);
  let y = null;
  function m() {
    const _ = M.lire();
    (y && _.some((P) => P.source?.nom === l.nom && P.cible?.nom === u.nom) && y.porte++, (y = null));
  }
  const S = (_) => {
    const P = s.retient && eg.has(_.g) ? b.get(_.t) : null;
    return Math.exp(s.tranche * Math.log(_.p * (p.includes(_.t) ? 0.35 : 1) * (P ? 0.5 + (0.5 * (P.porte + 0.8)) / (P.n + 0.8) : 1)));
  };
  function C(_) {
    const P = _.map(S),
      z = P.reduce((T, O) => T + O, 0);
    let x = o() * z;
    return _[
      Math.max(
        0,
        P.findIndex((T) => (x -= T) <= 0),
      )
    ];
  }
  function E(_) {
    const P = pm(_.t, { tient: !!l.m.tenu?.autre, objet: !!l.m.tenu?.objet, grimoire: l.grimoire, adversaire: u.nom, maitrise: vi[l.nom], sabre: !!l.m.sabre, mural: !!l.m.mural });
    return (a.nouveau(), a.appliquerIntention(P), a.impossible() || (P.ecart && !/tient pas encore|^pousser/.test(P.ecart)) ? null : a.intention());
  }
  function A(_, P) {
    return ((c = _.t), (p = [_.t, ...p].slice(0, 3)), (y = b.get(_.t) ?? { n: 0, porte: 0 }), y.n++, b.set(_.t, y), e.jouer(P, null));
  }
  function D() {
    const _ = z1(U1(e, t)),
      P = [];
    for (let z = 0; z < 10 && _.length && P.length < s.essais; z++) {
      const x = C(_),
        T = S(x);
      _.splice(_.indexOf(x), 1);
      const O = E(x);
      O && P.push({ x, poids: T, intention: O, E: null });
    }
    return P;
  }
  const v = () => {
    const _ = e.vigilance,
      P = _.actif && !_.voit(t) && _.dernier(t);
    return P ? { x: P.parties[0].p[0], z: P.parties[0].p[2], cap: la(P.parties[0].r) } : null;
  };
  function L({ x: _, poids: P, E: z }) {
    const x = z?.bilan;
    if (!x) return P * 0.6;
    const O = x.contacts
      .filter((N) => N.avec === u.nom && (N.genre === "sort" || (N.genre === "choc" && N.vitesse > 2.5) || N.genre === "prise"))
      .reduce((N, q) => N + (q.genre === "choc" ? Math.min(10, q.vitesse) : 7) * (CU[q.partie] ?? 0.8) * Math.exp(-q.t / 2.5), 0);
    return P * (eg.has(_.g) ? 0.15 + Math.min(15, O) / 5 : 1) * (x.chute !== null && _.g !== "esquive" ? 0.5 : 1);
  }
  function w() {
    if (l.incapable) return e.passer();
    if ((m(), h?.length)) {
      const P = h.reduce((z, x) => (L(x) > L(z) ? x : z));
      return A(P.x, P.intention);
    }
    let _ = z1(U1(e, t));
    s.hesite && o() < s.hesite && (_ = _.filter((P) => !eg.has(P.g)));
    for (let P = 0; P < 8 && _.length; P++) {
      const z = C(_),
        x = (_.splice(_.indexOf(z), 1), E(z));
      if (x) return A(z, x);
    }
    return ((c = "J'attends"), e.jouer({ acteur: l.nom }, null));
  }
  function R() {
    if (!s.essais || !i || l.incapable) return !1;
    h ??= D();
    for (const _ of h) {
      if (f > RU) return !1;
      if (((_.E ??= i.demander(_.intention, v())), !_.E.bilan && !_.E.erreur)) return !0;
    }
    return !1;
  }
  const I = () => {
    (h && i?.oublier(), (h = null), (f = 0), (g = null));
  };
  return {
    i: t,
    niveau: s === cl.normal ? "normal" : r,
    get dit() {
      return c;
    },
    get examen() {
      return h?.map((_) => ({ dit: _.x.t, note: _.E?.bilan ? L(_) : null })) ?? null;
    },
    image(_) {
      if (e.issue.fini) return (I(), null);
      if (e.fige)
        return e.iActif !== t
          ? (I(), null)
          : ((f += _),
            e.peutLaisser && !l.incapable && (g ??= o() >= s.reagit)
              ? f < qx
                ? null
                : (I(), e.laisser(), "laisse")
              : R() || f < qx
                ? null
                : (w(), I(), "joue"));
      I();
      const P = e.peutReagir();
      return !P.ok || P.qui !== t
        ? ((d = null), null)
        : ((!e.pauses.actif() && (P.niveau >= 2 || (["tour", "enchaine"].includes(P.motif) && l.m.debout && !l.m.mouv))) ||
              (P.motif === "vue" && P.niveau === 1 && d !== P.texte && ((d = P.texte), o() < 0.33 && /courir|bondir/.test(P.texte)))) &&
            e.reagir()
          ? "reagit"
          : null;
    },
  };
}
function Vx(e, t) {
  const n = () => e.iActif === t;
  return Object.create(e, {
    place: { value: t },
    regard: { get: () => t },
    cadre: { get: () => t },
    monTour: { get: () => e.fige && n() },
    jouer: { value: (r, i = null) => n() && e.jouer(r, i) },
    passer: { value: () => n() && e.passer() },
    laisser: { value: () => n() && e.laisser() },
    choisirActif: { value: () => !1 },
    reagir: {
      value: () => {
        const r = e.peutReagir();
        return r.ok && r.qui === t && e.reagir();
      },
    },
    fermer: { value: () => e.fermer() },
    avancer: { value: (r, i) => e.avancer(r, i) },
  });
}
var bo = Object.keys(Hl),
  IU = {
    HanBushi: "Vif et précis, il cherche le corps à corps.",
    Hatori: "Fragile, mais maître de quatre éléments.",
    Mouk: "Lent, très fort, difficile à ébranler.",
  },
  DU = [
    ["force", "Force"],
    ["vitesse", "Vitesse"],
    ["reflexes", "Réflexes"],
    ["dexterite", "Dextérité"],
    ["precision", "Précision"],
    ["observation", "Observation"],
    ["resistance", "Résistance"],
    ["mana", "Mana"],
    ["endurance", "Endurance"],
  ],
  NU = (e) => {
    const t = (vi[e] || []).map((n) => Xi[n].label.toLowerCase()).join(", ");
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
function Hx(e, t, n = null) {
  e.replaceChildren(
    ...t.map(([r, i, s, a = i, o = s]) => {
      const l = n ?? Math.max(i, s, 1e-9),
        u = document.createElement("tr"),
        f = (b, M) => {
          const y = document.createElement(b);
          return (M && (y.className = M), y);
        },
        p = f("td", "v"),
        d = f("td", "b g"),
        c = f("th"),
        h = f("td", "b d"),
        g = f("td", "v");
      ((c.scope = "row"), (c.textContent = r), (p.textContent = a), (g.textContent = o));
      for (const [b, M] of [
        [d, i],
        [h, s],
      ]) {
        const y = document.createElement("i");
        ((y.style.width = (100 * Math.max(0, M)) / l + "%"), b.append(y));
      }
      return (i > s && p.classList.add("plus"), s > i && g.classList.add("plus"), u.append(p, d, c, h, g), u);
    }),
  );
}
function OU(e, { commencer: t }) {
  let n = "normal";
  try {
    const S = localStorage.getItem("duel.niveau");
    cl[S] && (n = S);
  } catch {}
  let r = ["HanBushi", "Hatori"],
    i = {},
    s = !1,
    a = !1,
    o = null,
    l = "ici";
  try {
    localStorage.getItem("duel.mode") === "seul" && (l = "seul");
  } catch {}
  const u = [0, 1].map((S) =>
    bo.map((C) => {
      const E = document.createElement("button"),
        A = document.createElement("img"),
        D = document.createElement("span");
      return (
        (E.type = "button"),
        (E.className = "visage"),
        E.setAttribute("role", "radio"),
        (A.alt = ""),
        (D.textContent = C),
        E.append(A, D),
        (E.onclick = () => f(S, C)),
        ie("visages-" + S).append(E),
        E
      );
    }),
  );
  function f(S, C) {
    if (r[S] !== C) {
      if (o) {
        S === o.place && r[1 - S] !== C && e.salon.choisir(C);
        return;
      }
      (r[1 - S] === C && (r[1 - S] = r[S]), (r[S] = C), p(!0));
    }
  }
  function p(S) {
    for (const C of [0, 1]) {
      const E = r[C];
      ((ie("choixNom-" + C).textContent = E),
        (ie("choixProfil-" + C).textContent = IU[E]),
        (ie("choixElements-" + C).textContent = NU(E)),
        bo.forEach((A, D) => {
          const v = u[C][D],
            L = A === E;
          (v.classList.toggle("on", L), v.setAttribute("aria-checked", String(L)), (v.tabIndex = L ? 0 : -1));
          const w = i[A]?.[C];
          w && v.firstChild.src !== w && (v.firstChild.src = w);
        }));
    }
    (Hx(
      ie("ecarts"),
      DU.map(([C, E]) => [E, Hl[r[0]][C], Hl[r[1]][C]]),
      10,
    ),
      S && e.vue.presenter(r, h));
  }
  const lieux = LIEUX.liste.map(([nom, titre]) => {
    const S = document.createElement("button");
    return (
      (S.type = "button"),
      (S.className = "btn"),
      S.setAttribute("role", "radio"),
      (S.textContent = titre),
      (S.onclick = () => {
        nom !== e.arene && (e.changerLieu(nom), p(!0), y());
      }),
      ie("lieux").append(S),
      [nom, S]
    );
  });
  const d = (S) => {
    l = S;
    try {
      localStorage.setItem("duel.mode", S);
    } catch {}
    y();
  };
  for (const S of ["ici", "seul"]) ie("mode-" + S).onclick = () => d(S);
  const c = (S) => {
    n = S;
    try {
      localStorage.setItem("duel.niveau", S);
    } catch {}
    y();
  };
  ie("niveauxListe").replaceChildren(
    ...Object.entries(cl).map(([S, C]) => {
      const E = document.createElement("button");
      return (
        (E.type = "button"),
        (E.id = "niveau-" + S),
        (E.className = "btn"),
        E.setAttribute("role", "radio"),
        (E.textContent = C.titre),
        (E.onclick = () => c(S)),
        E
      );
    }),
  );
  for (const S of [0, 1])
    ie("visages-" + S).addEventListener("keydown", (C) => {
      const E = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[C.key];
      if (!E) return;
      (C.preventDefault(), C.stopPropagation());
      const A = (bo.indexOf(r[S]) + E + bo.length) % bo.length;
      (f(S, bo[A]), u[S][A].focus());
    });
  const h = () => {
    const S = ie("vue").getBoundingClientRect(),
      C = ie("accueilTitre").getBoundingClientRect(),
      E = ie("choix").getBoundingClientRect();
    return { haut: Math.max(0, C.bottom - S.top - 10), bas: Math.max(80, E.top - S.top + 14) };
  };
  async function g() {
    if (!(!s || a || !e.moteurPret)) {
      if (o) {
        e.salon.pret(!o.places[o.place].pret);
        return;
      }
      ((a = !0), (ie("commencer").disabled = !0));
      try {
        (await t(r.slice(), l), M());
      } finally {
        a = !1;
      }
    }
  }
  ((ie("commencer").onclick = g),
    (ie("apprendre").onclick = async () => {
      if (!(!s || a || !e.moteurPret || o)) {
        a = !0;
        try {
          (await t(r.slice(), "lecon"), M());
        } finally {
          a = !1;
        }
      }
    }),
    (ie("reprendre").onclick = async () => {
      if (!(!s || a || !e.moteurPret || o)) {
        a = !0;
        try {
          await e.combats.reprendre();
        } finally {
          ((a = !1), s && y());
        }
      }
    }),
    (ie("commentJouer").onclick = () => {
      const S = ie("regles"),
        C = S.hidden;
      ((S.hidden = !C), ie("commentJouer").setAttribute("aria-expanded", String(C)));
    }),
    (ie("fermerRegles").onclick = () => ie("commentJouer").click()),
    addEventListener("keydown", (S) => {
      !s ||
        S.repeat ||
        (S.key === "Enter" && !S.target.closest?.("button:not(.visage)")
          ? (S.preventDefault(), g())
          : S.key === "Escape" && !ie("regles").hidden && ie("commentJouer").click());
    }));
  function b(S = r) {
    ((r = S.slice()), (s = !0), (ie("accueil").hidden = !1), (ie("hud").hidden = !0), (e.pret = !1), p(!0), y());
  }
  function M() {
    ((s = !1),
      (ie("accueil").hidden = !0),
      (ie("regles").hidden = !0),
      ie("commentJouer").setAttribute("aria-expanded", "false"),
      (ie("hud").hidden = !1));
  }
  function y() {
    const S = !!e.moteurPret,
      C = o?.places[o.place],
      E = o?.places[1 - o.place];
    ((ie("commencer").disabled = !S),
      (ie("commencer").firstChild.textContent = S
        ? o
          ? C.pret
            ? "Attends, je ne suis plus prêt "
            : "Je suis prêt "
          : "Commencer le duel "
        : "Chargement du moteur physique… "),
      (ie("adistance").textContent = o ? "Quitter la partie à distance" : "Un ami, à distance"));
    for (const v of ["ici", "seul"]) {
      const L = ie("mode-" + v);
      ((L.hidden = !!o), L.classList.toggle("on", l === v), L.setAttribute("aria-checked", String(l === v)));
    }
    for (const [nom, v] of lieux) (v.classList.toggle("on", nom === e.arene), v.setAttribute("aria-checked", String(nom === e.arene)));
    ((ie("lieux").hidden = !!o),
      (ie("contre").hidden = !!o),
      (ie("adistance").disabled = !S),
      (ie("ouvrirAtelier").hidden = !!o),
      (ie("ouvrirAtelier").disabled = !S),
      (ie("ouvrirLabo").disabled = !S),
      (ie("niveaux").hidden = !!o || l !== "seul"));
    for (const v of Object.keys(cl)) {
      const L = ie("niveau-" + v);
      (L.classList.toggle("on", v === n), L.setAttribute("aria-checked", String(v === n)));
    }
    ie("niveauDit").textContent = cl[n].dit;
    const A = S && !o ? e.combats?.garde() : null;
    ((ie("reprendre").hidden = !A), A && (ie("reprendre").textContent = `Reprendre ${A.noms.join(" contre ")}, à ${Math.round(A.duree)} s`));
    let D = !1;
    try {
      D = localStorage.getItem("duel.lecon") === "faite";
    } catch {}
    ((ie("apprendre").disabled = !S),
      (ie("apprendre").hidden = !!o),
      ie("apprendre").classList.toggle("faite", D),
      (ie("apprendre").textContent = D ? "Refaire le premier duel" : "Premier duel ? Apprends en jouant"),
      (ie("salonEtat").hidden = !o),
      (ie("salonEtat").textContent = o
        ? E.present
          ? E.pret
            ? "Ton adversaire est prêt."
            : C.pret
              ? "Ton adversaire se prépare…"
              : "Ton adversaire est là."
          : "Ton adversaire n'est pas là."
        : ""));
    for (const v of [0, 1]) {
      ie("joueur-" + v).textContent = o
        ? v === o.place
          ? "Toi"
          : "Ton adversaire"
        : l === "seul"
          ? ["Toi", "L'ordinateur"][v]
          : "Joueur " + (v + 1);
      for (const [L, w] of u[v].entries()) w.disabled = !!o && (v !== o.place || bo[L] === r[1 - v]);
    }
  }
  function m(S, C) {
    ((o = S === null ? null : { place: S, places: C }), o && (r = C.map((E, A) => E.nom ?? r[A])), s && p(!0), y());
  }
  return {
    ouvrir: b,
    fermer: M,
    pret: y,
    salon: m,
    montrerVisages(S) {
      ((i = S), p(!1));
    },
    get ouvert() {
      return s;
    },
    get choix() {
      return r.slice();
    },
    get mode() {
      return l;
    },
    get niveau() {
      return n;
    },
  };
}
var UU = { mort: 2.6, double_mort: 2.6, abandon: 0.5 },
  FU = { tete: "à la tête", torse: "à la poitrine", ventre: "au ventre" };
function zU(e) {
  return e.raison === "double_mort"
    ? "Les deux combattants sont morts. Personne ne gagne."
    : e.raison === "abandon"
      ? e.vaincu + " a abandonné."
      : e.vaincu + " est mort, blessé " + (FU[e.zone] ?? "trop gravement") + ".";
}
function BU(e) {
  const [t, n] = e.chronique.fiches(),
    [r, i] = e.persos,
    s = [["État du corps", N1(r.zones), N1(i.zones)]],
    a = (l, u, f = (d) => String(Math.round(d)), p = 0.5) => {
      (t[u] > p || n[u] > p) && s.push([l, t[u], n[u], f(t[u]), f(n[u])]);
    };
  (a("Tours joués", "tours"),
    a("Coups portés", "coupsPortes"),
    a("Sorts lancés", "sorts"),
    a("Sorts qui touchent", "sortsPortes"),
    a("Blessures infligées", "degats"));
  const o = (l) => l.plusFort?.degats ?? 0;
  return (
    (o(t) || o(n)) &&
      s.push([
        "Coup le plus fort",
        o(t),
        o(n),
        ...[t, n].map((l) => (l.plusFort ? Math.round(l.plusFort.degats) + ", " + ls[l.plusFort.zone].label.toLowerCase() : "aucun")),
      ]),
    a("Projections", "projections"),
    a("Chutes", "chutes"),
    a("Temps à terre", "aTerre", (l) => In(l) + " s"),
    a("Distance parcourue", "distance", (l) => Math.round(l) + " m"),
    s
  );
}
function kU(e, { revanche: t, changer: n }) {
  let r = null,
    i = !1,
    s = "";
  function a() {
    const { duel: d } = e,
      c = d.issue,
      h = d.persos.findIndex((y) => c.compte(y.nom) > 0 && !c.fini),
      g = ie("compte");
    if (h < 0 || !d.regles.fin) {
      ((g.hidden = !0), (s = ""));
      return;
    }
    const b = d.persos.every((y) => c.compte(y.nom) > 0),
      M = b ? "Les deux sont inconscients" : d.persos[h].nom + " est inconscient";
    (M !== s && ((s = M), (g.querySelector("b").hidden = !0), (g.querySelector("span").textContent = M + ". Le duel continue.")), (g.hidden = !1));
  }
  const o = ie("dlgAbandon");
  ie("abandonner").onclick = () => {
    if (!e.pret || e.duel.issue.fini) return;
    e.suspendu = !e.duel.distant;
    const { place: d } = e.duel;
    (e.noms.forEach((c, h) => {
      ((ie("abandon-" + h).textContent = d !== null ? "J'abandonne" : c + " abandonne"), (ie("abandon-" + h).hidden = d !== null && h !== d));
    }),
      o.showModal());
  };
  for (const d of [0, 1])
    ie("abandon-" + d).onclick = () => {
      (o.close(), e.duel.commande("abandonner", { perso: e.noms[d] }), e.majEtat());
    };
  ((ie("abandonNon").onclick = () => o.close()),
    o.addEventListener("close", () => {
      e.suspendu = !1;
    }));
  function l() {
    const { duel: d } = e,
      c = d.issue.resultat;
    ((i = !0),
      e.combats?.oublier(),
      e.combats?.ranger(),
      (ie("fin").hidden = !1),
      (ie("hud").hidden = !0),
      e.ecran.cacherEtiquettes(),
      e.ecran.tiroir(!1),
      (ie("finNom").textContent = c.vainqueur ? c.vainqueur + " gagne" : "Aucun vainqueur"),
      (ie("finRaison").textContent = zU(c) + " Le duel a duré " + jU(c.t) + "."),
      (ie("fin").dataset.cote = c.vainqueur ? d.persos.findIndex((g) => g.nom === c.vainqueur) : ""));
    const h = c.vainqueur && e.visages?.[c.vainqueur];
    ((ie("finVisage").hidden = !h),
      h && (ie("finVisage").src = h[0]),
      e.noms.forEach((g, b) => {
        ie("finCol-" + b).textContent = g;
      }),
      Hx(ie("finChiffres"), BU(d)),
      e.vue.cameras.decaler?.(u),
      p([!1, !1], d.place),
      ie("revanche").focus({ preventScroll: !0 }));
  }
  const u = () => {
    const d = ie("vue").getBoundingClientRect(),
      c = ie("finPanneau").getBoundingClientRect();
    return { haut: 0, bas: Math.max(80, c.top - d.top) };
  };
  function f() {
    ((i = !1), (r = null), (ie("fin").hidden = !0), (ie("compte").hidden = !0), e.vue.cameras.decaler?.(null));
  }
  function p(d, c) {
    const h = e.duel?.distant,
      g = h && d[c],
      b = h && d[1 - c];
    ((ie("revanche").disabled = !!g),
      (ie("revanche").textContent = g ? "Revanche demandée…" : b ? "Accepter la revanche" : "Revanche"),
      (ie("finLien").hidden = !b),
      (ie("finLien").textContent = b ? e.noms[1 - c] + " veut sa revanche." : ""));
  }
  return (
    (ie("revanche").onclick = () => {
      if (i) {
        if (e.duel.distant) {
          e.salon.revanche();
          return;
        }
        (f(), t());
      }
    }),
    (ie("changer").onclick = () => {
      if (i) {
        if (e.duel.distant) {
          e.salon.changer();
          return;
        }
        (f(), n());
      }
    }),
    (ie("finRevoir").onclick = () => {
      i && (f(), (ie("hud").hidden = !1), ie("revoir").click());
    }),
    {
      get ouvert() {
        return i;
      },
      fermer: f,
      ouvrir: l,
      attendre: p,
      image(d) {
        if (!i) {
          if ((a(), !e.duel.issue.fini)) {
            r = null;
            return;
          }
          ((r = (r ?? 0) + d), r >= UU[e.duel.issue.raison] && l());
        }
      },
    }
  );
}
function jU(e) {
  const t = Math.floor(e / 60),
    n = Math.round(e - 60 * t);
  return t ? t + " min " + n + " s" : In(e) + " s";
}
var GU = 1.15,
  Xx = 6,
  qU = 2,
  VU = 104,
  Wx = 46;
function HU(e) {
  const t = e.donnees,
    n = t.effet
      ? t.effet
          .replace(/^[A-ZÉ][a-zé]+ (?:gauche|droite?) /, "")
          .replace(/\s*\.$/, "")
          .replace(/ s !?$/, " s")
      : "";
  return [ls[e.cible.zone].label, Math.round(t.degats), /K\.O\.|tourdi|Souffle|Paralys|hors d'usage|Brûl/.test(t.effet ?? "") ? n.trim() : ""];
}
function XU(e) {
  const t = [];
  return {
    montrer(n) {
      if (n.donnees.degats < qU) return;
      const [r, i, s] = HU(n),
        a = document.createElement("div"),
        o = document.createElement("b"),
        l = document.createElement("span");
      for (
        a.className = "touche" + (n.donnees.degats >= 12 ? " forte" : ""),
          o.textContent = "−" + i,
          l.textContent = r + (s ? ", " + s.charAt(0).toLowerCase() + s.slice(1) : ""),
          a.append(o, l),
          ie("vue").append(a),
          t.push({ d: a, p: n.donnees.point.slice(), age: 0 });
        t.length > Xx;
      )
        t.shift().d.remove();
    },
    animer(n) {
      const r = [];
      for (const i of [...t]) {
        i.age += n;
        const s = i.age / GU;
        if (s >= 1) {
          (i.d.remove(), t.splice(t.indexOf(i), 1));
          continue;
        }
        const [a, o, l] = e.projeter([i.p[0], i.p[1] + 0.18 + 0.32 * (1 - Pt(1 - s, 3)), i.p[2]]);
        if (((i.d.hidden = !l), !l)) continue;
        let u = o;
        for (let f = 0; f < Xx; f++) {
          const p = r.find((d) => Math.abs(d[0] - a) < VU && Math.abs(d[1] - u) < Wx);
          if (!p) break;
          u = p[1] - Wx;
        }
        (r.push([a, u]),
          (i.d.style.transform = `translate(${Math.round(a)}px,${Math.round(u)}px) translate(-50%,-100%)`),
          (i.d.style.opacity = s > 0.7 ? (1 - s) / 0.3 : 1));
      }
    },
    vider() {
      for (const n of t.splice(0)) n.d.remove();
    },
  };
}
var WU = 200,
  $U =
    /^(?:Plan (?:prêt|de)|Fantôme calculé|Prêt\.|Revoir le combat|Rien à revoir|Temps figé|Endurance de|Poussée|Boule |Les deux mannequins)|^« .* » →|agit\. Le temps reprend|Pas encore jouable/;
function YU(e) {
  const t = ie("recitListe");
  let n = [],
    r = !1,
    i = null,
    s = "histoire";
  try {
    localStorage.getItem("duel.recit") === "detail" && (s = "detail");
  } catch {}
  const a = (d) => ["prose", "tour", "mots", "fin"].includes(d.genre);
  function o(d) {
    s = d;
    try {
      localStorage.setItem("duel.recit", d);
    } catch {}
    ie("recit").dataset.vue = d;
    for (const c of ["histoire", "detail"])
      (ie("recit-" + c).classList.toggle("on", c === d), ie("recit-" + c).setAttribute("aria-checked", String(c === d)));
    t.scrollTop = t.scrollHeight;
  }
  for (const d of ["histoire", "detail"]) ie("recit-" + d).onclick = () => o(d);
  const l = () => (e.duel ? In(e.duel.temps) + " s" : "");
  function u(d, c, h = l()) {
    for (n.push({ genre: d, texte: c, t: h }); n.length > WU;) (n.shift(), t.firstChild?.remove());
    const g = document.createElement("li"),
      b = document.createElement("time"),
      M = document.createElement("span");
    ((g.className = d),
      (b.textContent = h),
      (M.textContent = c),
      g.append(b, M),
      t.append(g),
      r && (t.scrollTop = t.scrollHeight),
      (ie("recitVide").hidden = !0));
  }
  const f = (d = !r) => {
      ((r = d),
        (ie("recit").hidden = !d),
        document.body.classList.toggle("lecture", d),
        ie("ouvrirRecit").setAttribute("aria-expanded", String(d)),
        ie("ouvrirRecit").classList.toggle("on", d),
        d && ((t.scrollTop = t.scrollHeight), p()));
    },
    p = () => {
      ie("conte").hidden = !0;
    };
  return (
    o(s),
    (ie("ouvrirRecit").onclick = () => f()),
    (ie("fermerRecit").onclick = () => f(!1)),
    {
      basculer: f,
      taire: p,
      get ouvert() {
        return r;
      },
      get lignes() {
        return n.slice();
      },
      conter(d, c = !0) {
        if (!d.length) return;
        const h = d.join(" ");
        (u("prose", h), c && !r && ((ie("conte").textContent = h), (ie("conte").hidden = !1), (ie("conte").scrollTop = 0)));
      },
      noter(d) {
        $U.test(d) ||
          u(
            /dégâts/.test(d) ? "coup" : /gagne|personne ne gagne/.test(d) ? "fin" : /»$/.test(d) ? "mots" : "fait",
            d.replace(/ \((\d+) dégâts\)/, " (−$1)"),
          );
      },
      tour(d, c) {
        const h = d + " : " + c;
        (h === i?.t && i.a === e.duel?.temps) || ((i = { t: h, a: e.duel?.temps }), u("tour", h));
      },
      texte: (d = s) =>
        d === "detail"
          ? n.filter((c) => c.genre !== "prose").map((c) => `${c.t}  ${c.texte}`).join(`
`)
          : n
              .filter(a)
              .map(
                (c) =>
                  (c.genre === "tour"
                    ? `
> `
                    : "") + c.texte,
              )
              .join(
                `
`,
              )
              .trim(),
      reprendre(d) {
        this.vider();
        for (const c of d) u(c.genre, c.texte, c.t);
      },
      vider() {
        ((n = []), (i = null), t.replaceChildren(), (ie("recitVide").hidden = !1), p());
      },
    }
  );
}
var ZU = { fin: !0, reactions: !0, initiative: !0, pauses: !0, moments: !0, energie: !0, cadence: !0 },
  JU = 50;
function QU(e, { arene: t = "ginkgos", regles: n = ZU, vitesse: r = 0.5, envoyer: i, graine: s = () => (Math.random() * 4294967296) >>> 0 }) {
  const a = [0, 1].map(() => ({ present: !1, nom: null, pret: !1 }));
  let o = null,
    l = [],
    u = null,
    f = 0,
    p = "",
    d = [!1, !1];
  const c = (S) => {
      for (const C of [0, 1]) a[C].present && i(C, S);
    },
    h = () => c({ type: "salon", places: a.map((S) => ({ present: S.present, nom: S.nom, pret: S.pret })) });
  function g(S = !1) {
    const C = { type: "horloge", pas: o.monde.nPas, ops: l.length, fige: o.fige, actif: o.iActif, fini: o.issue.fini ? o.issue.resultat : null },
      E = JSON.stringify([C.pas, C.ops, C.fige, C.actif]);
    (!S && E === p) || ((p = E), (o.fige || o.issue.fini) && (C.empreinte = Fu(o.monde)), c(C));
  }
  function b(S) {
    (l.push({ pas: o.monde.nPas, ...S }), c({ type: "op", n: l.length - 1, op: l.at(-1) }));
  }
  function M() {
    (o?.fermer(),
      (l = []),
      (f = 0),
      (p = ""),
      (d = [!1, !1]),
      (u = { arene: t, noms: a.map((S) => S.nom), graine: s(), regles: n, vitesse: r }),
      (o = jo(e, u)),
      c({ type: "duel", config: u }),
      g(!0));
  }
  const y = (S, C) => (i(S, { type: "refus", raison: C }), !1);
  function m(S, C) {
    if (!a[S]?.present || !C || typeof C != "object") return !1;
    const E = a[S];
    if (C.type === "choisir")
      return o && !o.issue.fini
        ? y(S, "le duel est commencé")
        : Hl[C.nom]
          ? a[1 - S].nom === C.nom
            ? y(S, "l'autre joueur a déjà choisi " + C.nom)
            : ((E.nom = C.nom), (E.pret = !1), h(), !0)
          : y(S, "personnage inconnu");
    if (C.type === "pret")
      return o && !o.issue.fini
        ? y(S, "le duel est commencé")
        : E.nom
          ? ((E.pret = C.oui !== !1),
            h(),
            a.every((D) => D.present && D.pret) &&
              (a.forEach((D) => {
                D.pret = !1;
              }),
              M()),
            !0)
          : y(S, "choisis d'abord un personnage");
    if (!o) return y(S, "aucun duel en cours");
    if (C.type === "revanche")
      return o.issue.fini ? ((d[S] = !0), c({ type: "revanche", veulent: d.slice() }), d.every(Boolean) && M(), !0) : y(S, "le duel n'est pas fini");
    if (C.type === "retour")
      return o.issue.fini
        ? (o.fermer(),
          (o = null),
          (l = []),
          a.forEach((D) => {
            D.pret = !1;
          }),
          c({ type: "retour" }),
          h(),
          !0)
        : y(S, "le duel n'est pas fini");
    if (o.issue.fini) return y(S, "le duel est fini");
    const A = o.persos[S].nom;
    if (C.type === "abandonner") return (b({ op: "abandonner", perso: A }), o.commande("abandonner", { perso: A }), g(!0), !0);
    if (C.type === "reagir") {
      const D = o.peutReagir();
      return o.fige || !D.ok || D.qui !== S ? y(S, D.texte || "ce n'est pas le moment") : (b({ op: "reagir" }), o.reagir(), g(!0), !0);
    }
    if (!o.fige || o.iActif !== S) return y(S, "ce n'est pas ton tour");
    if (C.type === "laisser") return o.peutLaisser ? (b({ op: "laisser" }), o.laisser(), (f = 0), g(!0), !0) : y(S, "il n'y a rien à laisser faire");
    if (C.type === "jouer") {
      if (o.actif().incapable) return (b({ op: "passer" }), o.passer(), (f = 0), g(!0), !0);
      const D = C.intention;
      if (!D || typeof D != "object" || D.acteur !== A) return y(S, "cette intention n'est pas la tienne");
      let v;
      try {
        v = JSON.parse(JSON.stringify(D));
      } catch {
        return y(S, "intention illisible");
      }
      const L = typeof C.paroles == "string" ? C.paroles.slice(0, 400) : null;
      return (b({ op: "jouer", intention: v, paroles: L }), o.jouer(v, L), (f = 0), g(!0), !0);
    }
    return y(S, "demande inconnue");
  }
  return {
    recevoir: m,
    arriver(S) {
      ((a[S].present = !0), h(), o && (i(S, { type: "duel", config: u }), l.forEach((C, E) => i(S, { type: "op", n: E, op: C })), g(!0)));
    },
    partir(S) {
      ((a[S].present = !1), (a[S].pret = !1), h());
    },
    avancer(S) {
      if (!o || o.fige || o.issue.fini || !a.every((E) => E.present)) return;
      const C = o.monde.nPas;
      for (f = Math.min(f + S * r, 0.25); f >= Or && !o.fige;) ((f -= Or), o.avancer(Or + 1e-9));
      o.monde.nPas !== C && g();
    },
    get duel() {
      return o;
    },
    get ops() {
      return l.slice();
    },
    places: () => a.map((S) => ({ ...S })),
    fermer() {
      (o?.fermer(), (o = null));
    },
    TICK: JU,
  };
}
var $x = 6,
  KU = 14,
  Yx = 240,
  eF = 26;
function tF(e, { place: t, config: n, envoyer: r, noter: i = () => {}, parler: s = () => {}, deriver: a = () => {} }) {
  const o = jo(e, { ...n, noter: i, parler: s }),
    l = [];
  let u = 0,
    f = 0,
    p = 0,
    d = null,
    c = null,
    h = !1,
    g = null;
  function b() {
    for (; u < l.length && l[u].pas === o.monde.nPas;) {
      const S = l[u++];
      (d &&
        ((S.op === "jouer" && S.intention.acteur === o.persos[t].nom) || ["passer", "laisser", "reagir", "abandonner"].includes(S.op)) &&
        (d = null),
        S.op === "jouer"
          ? o.jouer(S.intention, S.paroles)
          : S.op === "passer"
            ? o.passer()
            : S.op === "reagir"
              ? o.reagir()
              : S.op === "laisser"
                ? o.laisser()
                : S.op === "abandonner" && o.commande("abandonner", { perso: S.perso }),
        (p = 0));
    }
    c && c.pas === o.monde.nPas && u === l.length && (c.empreinte !== Fu(o.monde) && !h && ((h = !0), a(c.pas)), (c = null));
  }
  function M(S, C = null) {
    if ((b(), o.fige)) return 0;
    const E = f - o.monde.nPas;
    if (E <= 0) return ((p = Math.min(p, Or * 0.999)), 0);
    if (E > Yx) {
      g ??= o.monde.nPas;
      const v = performance.now();
      let L = 0;
      for (; o.monde.nPas < f && !o.fige && performance.now() - v < eF;) (o.avancer(Or + 1e-9), b(), L++);
      return ((p = 0), L);
    }
    ((g = null), (p += S));
    let A = Math.floor(p / Or);
    (E > $x && (A = Math.max(A, Math.ceil((E - $x) / 4))), (A = Math.min(A, E, KU)));
    let D = 0;
    for (; D < A && !o.fige; D++) (C?.(), o.avancer(Or + 1e-9), (p = Math.max(0, p - Or)), b());
    return D;
  }
  const y = (S, C) => (d ? !1 : ((d = C), r(S), !0));
  return {
    duel: Object.create(o, {
      distant: { value: !0 },
      place: { value: t },
      regard: { get: () => t },
      cadre: { get: () => t },
      vitesse: { value: n.vitesse ?? 0.5 },
      rattrapage: { get: () => (g === null || f - o.monde.nPas <= Yx ? null : (o.monde.nPas - g) / Math.max(1, f - g)) },
      fraction: { get: () => (o.fige ? 1 : Math.min(1, p / Or)) },
      monTour: { get: () => o.fige && o.iActif === t && !o.issue.fini && !d },
      attente: { get: () => d },
      derive: { get: () => h },
      retard: { get: () => f - o.monde.nPas },
      avancer: { value: M },
      jouer: { value: (S, C = null) => o.fige && o.iActif === t && y({ type: "jouer", intention: S, paroles: C }, "jouer") },
      passer: { value: () => o.fige && o.iActif === t && y({ type: "jouer", intention: { acteur: o.persos[t].nom } }, "jouer") },
      reagir: {
        value: () => {
          const S = o.peutReagir();
          return (!o.fige && S.ok && S.qui === t && y({ type: "reagir" }, "reagir"), !1);
        },
      },
      laisser: { value: () => o.peutLaisser && o.iActif === t && y({ type: "laisser" }, "laisser") },
      choisirActif: { value: () => !1 },
      commande: { value: (S, C) => (S === "abandonner" && C.perso === o.persos[t].nom ? y({ type: "abandonner" }, "abandonner") : !1) },
      fermer: { value: () => o.fermer() },
    }),
    recevoir(S) {
      S.type === "op"
        ? (S.n === l.length && l.push(S.op), (f = Math.max(f, S.op.pas)))
        : S.type === "horloge"
          ? ((f = Math.max(f, S.pas)), S.empreinte && (c = { pas: S.pas, empreinte: S.empreinte }))
          : S.type === "refus" && (d = null);
    },
    rattraper() {
      let S = 0;
      for (b(); o.monde.nPas < f && !o.fige && S < 60 * 1200;) (o.avancer(Or + 1e-9), b(), S++);
      return ((p = 0), S);
    },
    get ops() {
      return l.length;
    },
  };
}
var Zx = [{ urls: "stun:stun.l.google.com:19302" }],
  nF = 3500,
  rF = "DUEL1",
  iF = (e) =>
    btoa(String.fromCharCode(...e))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, ""),
  sF = (e) => Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (t) => t.charCodeAt(0));
async function aF(e) {
  const t = new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(t).arrayBuffer());
}
async function oF(e) {
  const t = new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return await new Response(t).text();
}
function lF(e) {
  const t = (r) => e.match(r)?.[1] ?? "",
    n = [...e.matchAll(/^a=candidate:(\S+) 1 (udp) (\d+) (\S+) (\d+) typ (host|srflx)(?: raddr (\S+) rport (\d+))?/gim)]
      .slice(0, 6)
      .map((r) => [r[1], +r[3], r[4], +r[5], r[6] === "host" ? 0 : 1]);
  return [t(/a=ice-ufrag:(\S+)/), t(/a=ice-pwd:(\S+)/), t(/a=fingerprint:sha-256 (\S+)/).replace(/:/g, ""), n];
}
function Jx(e, [t, n, r, i]) {
  return {
    type: e,
    sdp: [
      "v=0",
      "o=- 1 2 IN IP4 127.0.0.1",
      "s=-",
      "t=0 0",
      "a=group:BUNDLE 0",
      "a=msid-semantic: WMS",
      "m=application 9 UDP/DTLS/SCTP webrtc-datachannel",
      "c=IN IP4 0.0.0.0",
      `a=ice-ufrag:${t}`,
      `a=ice-pwd:${n}`,
      "a=ice-options:trickle",
      `a=fingerprint:sha-256 ${r.match(/../g).join(":")}`,
      `a=setup:${e === "offer" ? "actpass" : "active"}`,
      "a=mid:0",
      "a=sctp-port:5000",
      "a=max-message-size:262144",
      ...i.map(([s, a, o, l, u]) => `a=candidate:${s} 1 udp ${a} ${o} ${l} typ ${u ? "srflx raddr 0.0.0.0 rport 0" : "host"} generation 0`),
      "",
    ].join(`\r
`),
  };
}
var Qx = async (e, t) => rF + e + iF(await aF(JSON.stringify(lF(t))));
async function Kx(e, t) {
  const n = String(t).replace(/\s+/g, ""),
    r = n.match(/DUEL1([IR])([\w-]+)/);
  if (!r) throw new Error("Ce n'est pas un code de duel.");
  if (r[1] !== e)
    throw new Error(
      e === "I" ? "C'est un code de réponse. Il faut le code d'invitation." : "C'est un code d'invitation. Il faut le code de réponse de ton ami.",
    );
  let i;
  try {
    i = JSON.parse(await oF(sF(r[2])));
  } catch {
    throw new Error("Le code est incomplet. Copie-le en entier.");
  }
  if (!Array.isArray(i) || i.length !== 4 || !/^[0-9A-F]{64}$/i.test(i[2])) throw new Error("Le code est abîmé.");
  return i;
}
var eS = (e) =>
  new Promise((t) => {
    const n = () => {
        (clearTimeout(i), e.removeEventListener("icegatheringstatechange", r), t());
      },
      r = () => {
        e.iceGatheringState === "complete" && n();
      },
      i = setTimeout(n, nF);
    (e.addEventListener("icegatheringstatechange", r), r());
  });
function tS(e, t) {
  const n = {
    surMessage: () => {},
    surFin: () => {},
    ouvert: !1,
    envoyer(s) {
      t.readyState === "open" && t.send(JSON.stringify(s));
    },
    fermer() {
      (t.close(), e.close());
    },
  };
  let r = !1;
  const i = () => {
    r || ((r = !0), (n.ouvert = !1), n.surFin());
  };
  return (
    (t.onmessage = (s) => {
      let a;
      try {
        a = JSON.parse(s.data);
      } catch {
        return;
      }
      n.surMessage(a);
    }),
    (t.onclose = i),
    e.addEventListener("connectionstatechange", () => {
      ["failed", "closed"].includes(e.connectionState) && i();
    }),
    (n.pret = new Promise((s, a) => {
      (t.readyState === "open" && ((n.ouvert = !0), s(n)),
        (t.onopen = () => {
          ((n.ouvert = !0), s(n));
        }),
        e.addEventListener("connectionstatechange", () => {
          e.connectionState === "failed" && a(new Error("Les deux ordinateurs n'arrivent pas à se joindre directement."));
        }));
    })),
    n
  );
}
var cF = () => typeof RTCPeerConnection == "function" && typeof CompressionStream == "function";
async function uF({ stun: e = Zx } = {}) {
  const t = new RTCPeerConnection({ iceServers: e }),
    n = t.createDataChannel("duel", { ordered: !0 }),
    r = tS(t, n);
  return (
    await t.setLocalDescription(await t.createOffer()),
    await eS(t),
    {
      code: await Qx("I", t.localDescription.sdp),
      async accepter(i) {
        return (await t.setRemoteDescription(Jx("answer", await Kx("R", i))), r.pret);
      },
      annuler() {
        r.fermer();
      },
    }
  );
}
async function pF(e, { stun: t = Zx } = {}) {
  const n = await Kx("I", e),
    r = new RTCPeerConnection({ iceServers: t }),
    i = new Promise((s) => {
      r.ondatachannel = (a) => s(tS(r, a.channel));
    });
  return (
    await r.setRemoteDescription(Jx("offer", n)),
    await r.setLocalDescription(await r.createAnswer()),
    await eS(r),
    {
      code: await Qx("R", r.localDescription.sdp),
      pret: i.then((s) => s.pret),
      annuler() {
        r.close();
      },
    }
  );
}
var La = "2026-12-25",
  fF = () => new URL(".", location.href),
  dF = () => !!document.querySelector('meta[name="duel-serveur"]');
function hF({ code: e = null, jeton: t = null } = {}) {
  return new Promise((n, r) => {
    const i = new URL("partie", fF());
    i.protocol = i.protocol.replace("http", "ws");
    const s = new WebSocket(i);
    let a = !1,
      o = !1;
    const l = {
        serveur: !0,
        ouvert: !1,
        surMessage: () => {},
        surFin: () => {},
        envoyer(p) {
          s.readyState === WebSocket.OPEN && s.send(JSON.stringify(p));
        },
        fermer() {
          ((o = !0), (l.ouvert = !1), s.close());
        },
      },
      u = [];
    let f = null;
    (Object.defineProperty(l, "surMessage", {
      get: () => f,
      set(p) {
        for (f = p; p && u.length;) p(u.shift());
      },
    }),
      (s.onopen = () => s.send(JSON.stringify({ type: "entrer", version: La, code: e, jeton: t }))),
      (s.onmessage = (p) => {
        let d;
        try {
          d = JSON.parse(p.data);
        } catch {
          return;
        }
        if (!a) {
          d.type === "bienvenue"
            ? ((a = l.ouvert = !0), n({ lien: l, code: d.code, place: d.place, jeton: d.jeton }))
            : d.type === "impossible" && ((o = !0), s.close(), r(new Error(d.raison)));
          return;
        }
        f ? f(d) : u.push(d);
      }),
      (s.onclose = () => {
        ((l.ouvert = !1), a ? o || ((o = !0), l.surFin()) : r(new Error("Le serveur ne répond pas. Réessaie dans un instant.")));
      }),
      (s.onerror = () => {}));
  });
}
function mF(
  e,
  { moteur: t, installer: n, revenir: r, lier: i = { inviter: uF, rejoindre: pF, possible: cF }, relais: s = { entrer: hF, serveurIci: dF } },
) {
  let a = null,
    o = null,
    l = null,
    u = null,
    f = null,
    p = null,
    d = 0,
    c = null,
    h = null;
  const g = (T) => {
      for (const O of document.querySelectorAll("[data-salon]")) O.hidden = O.dataset.salon !== T;
    },
    b = (T, O = !1) => {
      ((ie("salonDit").textContent = T), (ie("salonDit").hidden = !T), ie("salonDit").classList.toggle("alerte", O));
    },
    M = (T) => {
      ((ie("regles").hidden = !0), (ie("salon").hidden = !1), g(T.startsWith("serveur") || i.possible() ? T : "impossible"), b(""));
    },
    y = () => {
      ie("salon").hidden = !0;
    },
    m = (T, O = null) => {
      ((ie("coupure").hidden = !T),
        (ie("coupureDit").textContent = T ?? ""),
        (ie("coupureReprendre").hidden = !O),
        (ie("coupureReprendre").textContent = O?.[0] ?? ""),
        (ie("coupureReprendre").onclick = () => O?.[1]()));
    },
    S = (T) => (l ? l.recevoir(0, T) : o?.envoyer(T));
  function C(T) {
    if (T.type === "version") {
      m(`Vous n'avez pas la même version du jeu (la tienne : ${La}, la sienne : ${T.version}). Prenez le même fichier.`);
      return;
    }
    if (T.type === "salon") {
      ((f = T.places), h && f[1 - a].present && !ie("salon").hidden && y(), e.accueil.salon(a, f));
      return;
    }
    if (T.type === "duel") {
      (m(null),
        y(),
        (u = tF(t(), {
          place: a,
          config: T.config,
          envoyer: S,
          noter: (O) => e.noter(O),
          parler: (O, N) => e.parler(O, N),
          deriver: () => m("Vos deux ordinateurs ne calculent plus le même combat. Relancez un duel."),
        })),
        n(u.duel, T.config.noms, T.config.regles),
        e.accueil.fermer());
      return;
    }
    if (T.type === "refus") {
      (u?.recevoir(T), e.noter("Refusé : " + T.raison + "."), e.majEtat?.());
      return;
    }
    if (T.type === "revanche") {
      e.fin.attendre(T.veulent, a);
      return;
    }
    if (T.type === "retour") {
      ((u = null), r(f));
      return;
    }
    u?.recevoir(T);
  }
  function E(T, O) {
    if (((e.auto = null), Y1(), (o = T), (a = O), (p = null), m(null), y(), (T.surFin = () => A(T)), O === 1)) {
      ((T.surMessage = C), T.envoyer({ type: "version", version: La }));
      return;
    }
    (l ||
      ((l = QU(t(), { arene: e.arene, envoyer: (N, q) => (N === 0 ? C(JSON.parse(JSON.stringify(q))) : o?.envoyer(q)) })),
      l.arriver(0),
      l.recevoir(0, { type: "choisir", nom: e.accueil.choix[0] }),
      (d = performance.now()),
      clearInterval(c),
      (c = setInterval(I, l.TICK))),
      (T.surMessage = (N) => {
        if (N?.type === "version") {
          if (N.version !== La) {
            (T.envoyer({ type: "version", version: La }),
              m(`Vous n'avez pas la même version du jeu (la tienne : ${La}, la sienne : ${N.version}). Prenez le même fichier.`));
            return;
          }
          ((T.surMessage = (q) => l?.recevoir(1, q)),
            l.arriver(1),
            l.places()[1].nom || l.recevoir(1, { type: "choisir", nom: e.accueil.choix[0] === "Hatori" ? "HanBushi" : "Hatori" }));
        }
      }));
  }
  function A(T) {
    T !== o ||
      a === null ||
      ((o = null),
      l?.partir(1),
      a === 0
        ? m("La liaison avec ton adversaire est coupée. Le combat attend.", [
            "L'inviter à nouveau",
            () => {
              (M("attente"), z());
            },
          ])
        : m("La liaison est coupée. Demande à ton adversaire de t'inviter à nouveau.", ["Rejoindre à nouveau", () => M("rejoindre")]));
  }
  function D({ lien: T, code: O, place: N, jeton: q }) {
    ((e.auto = null),
      Y1(),
      (o = T),
      (a = N),
      (h = { code: O, jeton: q }),
      m(null),
      (T.surFin = () => L(T)),
      (T.surMessage = (k) => {
        (k.type === "salon" && !k.places[N].nom && !u && v(k.places[1 - N].nom), C(k));
      }),
      (ie("codePartie").textContent = O),
      (ie("lienPartie").value = new URL("?partie=" + O, location.href).href),
      N === 0 && !u ? (g("serveur-attente"), b("")) : y());
  }
  const v = (T) => {
    const O = e.accueil.choix[a];
    S({ type: "choisir", nom: O !== T ? O : T === "Hatori" ? "HanBushi" : "Hatori" });
  };
  async function L(T) {
    if (!(T !== o || a === null)) {
      ((o = null), m("La liaison avec le serveur est coupée. Le combat attend ; nouvel essai…"));
      for (let O = 0; O < 60 && h && !o; O++)
        try {
          const N = await s.entrer(h);
          if (!h) {
            N.lien.fermer();
            return;
          }
          D(N);
          return;
        } catch {
          await new Promise((N) => setTimeout(N, 2e3));
        }
      h &&
        !o &&
        m("Le serveur ne répond plus.", [
          "Réessayer",
          () => {
            ((o = T), L(T));
          },
        ]);
    }
  }
  const w = (T) =>
    P(async () => {
      (b("Un instant…"), D(await s.entrer({ code: T })));
    });
  ((ie("partieCreer").onclick = () => w(null)),
    (ie("partieRejoindre").onclick = () => {
      const T = ie("codeAmi").value.trim();
      if (T.length < 5) {
        b("Le code a cinq lettres.", !0);
        return;
      }
      w(T);
    }),
    ie("codeAmi").addEventListener("keydown", (T) => {
      (T.stopPropagation(), T.key === "Enter" && (T.preventDefault(), ie("partieRejoindre").click()));
    }),
    (ie("copierLien").onclick = () => _("lienPartie", "Lien copié.")));
  async function R() {
    const T = new URLSearchParams(location.search).get("partie");
    !T || a !== null || !s.serveurIci() || (M("serveur"), (ie("codeAmi").value = T.toUpperCase()), await w(T));
  }
  function I() {
    const T = performance.now(),
      O = Math.min(1.2, (T - d) / 1e3);
    ((d = T), O > 0 && l?.avancer(O));
  }
  const _ = async (T, O = "Code copié.") => {
      const N = ie(T);
      N.select();
      try {
        await navigator.clipboard.writeText(N.value);
      } catch {
        document.execCommand?.("copy");
      }
      b(O);
    },
    P = async (T) => {
      try {
        await T();
      } catch (O) {
        b(O.message || "La liaison a échoué.", !0);
      }
    },
    z = () =>
      P(async () => {
        (g("attente"),
          b("Préparation du code…"),
          p?.annuler(),
          (p = await i.inviter()),
          (ie("codeInvitation").value = p.code),
          (ie("reponseRecue").value = ""),
          g("inviter"),
          b(""));
      });
  ((ie("salonInviter").onclick = z),
    (ie("salonRejoindre").onclick = () => {
      (g("rejoindre"), b(""), (ie("codeRecu").value = ""), ie("codeRecu").focus());
    }),
    (ie("copierInvitation").onclick = () => _("codeInvitation")),
    (ie("copierReponse").onclick = () => _("codeReponse")),
    (ie("salonRelier").onclick = () =>
      P(async () => {
        (b("Liaison en cours…"), E(await p.accepter(ie("reponseRecue").value), 0));
      })),
    (ie("salonContinuer").onclick = () =>
      P(async () => {
        (b("Lecture du code…"), p?.annuler());
        const T = (p = await i.rejoindre(ie("codeRecu").value));
        ((ie("codeReponse").value = T.code), g("repondre"), b("En attente de ton ami…"), E(await T.pret, 1));
      })),
    (ie("salonFermer").onclick = () => {
      (p?.annuler(), (p = null), h && a !== null && !u && !f?.[1 - a]?.present ? x() : y());
    }),
    (ie("adistance").onclick = () => {
      a !== null ? x() : M(s.serveurIci() ? "serveur" : "debut");
    }),
    (ie("coupureQuitter").onclick = () => x()));
  function x() {
    if (a === null) return;
    const T = o;
    (clearInterval(c), (h = null), (a = null), (o = l = u = f = null), T?.fermer(), Y1(!1), m(null), y(), e.accueil.salon(null, null), r(null));
  }
  return {
    accueillirLien: R,
    couperLien: () => {
      const T = o;
      (T?.fermer(), T?.surFin?.());
    },
    get actif() {
      return a !== null;
    },
    get place() {
      return a;
    },
    get suiveur() {
      return u;
    },
    get arbitre() {
      return l;
    },
    get places() {
      return f;
    },
    relier: E,
    quitter: x,
    image: I,
    choisir: (T) => S({ type: "choisir", nom: T }),
    pret: (T) => S({ type: "pret", oui: T }),
    revanche: () => S({ type: "revanche" }),
    changer: () => S({ type: "retour" }),
  };
}
var nS = "duel-3d/combat",
  vF = 3600 * 30;
function Eh(e, { recit: t = [], date: n = new Date().toISOString() } = {}) {
  return {
    format: nS,
    version: La,
    date: n,
    noms: e.persos.map((r) => r.nom),
    duree: Math.round(e.temps * 100) / 100,
    actif: e.iActif,
    fige: e.fige,
    fin: e.issue.resultat,
    arret: rS(e.arret),
    recit: t,
    journal: e.journal(),
  };
}
var rS = (e) => {
  if (!e || typeof e != "object") return null;
  const t = (o) => (o === 0 || o === 1 ? o : null),
    n = (o) => (Number.isFinite(o) ? o : null),
    r = (o) => String(o ?? "").slice(0, 200),
    i = e.moment,
    s = [0, 1].map((o) =>
      (Array.isArray(e.memoire?.[o]) ? e.memoire[o] : [])
        .slice(0, 12)
        .filter(Array.isArray)
        .map(([l, u, f]) => [r(l), n(u) ?? 0, ["repondu", "laisse"].includes(f) ? f : null]),
    );
  return {
    moment:
      i && t(i.qui) !== null
        ? {
            qui: i.qui,
            cle: r(i.cle),
            genre: r(i.genre),
            niveau: n(i.niveau) ?? 1,
            reste: n(i.reste),
            texte: r(i.texte),
            detail: r(i.detail),
            ...(i.arme ? { arme: r(i.arme) } : {}),
            senti: !!i.senti,
            pied: !!i.pied,
            bas: !!i.bas,
            ...(Array.isArray(i.point) && i.point.length === 3 && i.point.every(Number.isFinite) ? { point: i.point } : {}),
          }
        : null,
    pris: t(e.pris),
    memoire: s,
  };
};
function iS(e) {
  let t;
  try {
    t = typeof e == "string" ? JSON.parse(e) : e;
  } catch {
    throw new Error("Ce fichier n'est pas un combat enregistré.");
  }
  const n = t?.journal;
  if (t?.format !== nS || !n || !Array.isArray(n.commandes) || !Array.isArray(n.empreintes) || !Number.isInteger(n.finPas))
    throw new Error("Ce fichier n'est pas un combat enregistré.");
  const r = n.config?.persos?.map((i) => i?.nom) ?? [];
  if (r.length !== 2 || r.some((i) => !Hl[i])) throw new Error("Ce combat oppose des personnages que cette version du jeu ne connaît pas.");
  if (n.finPas < 0 || n.finPas > vF || n.commandes.some((i) => !Number.isInteger(i?.pas) || typeof i.type != "string"))
    throw new Error("Ce fichier est abîmé.");
  return {
    version: String(t.version ?? "?"),
    date: t.date ?? null,
    noms: r,
    actif: t.actif === 1 ? 1 : 0,
    fige: t.fige !== !1,
    fin: t.fin ?? null,
    arret: rS(t.arret),
    recit: Array.isArray(t.recit)
      ? t.recit
          .filter((i) => i && typeof i.texte == "string")
          .map((i) => ({ genre: String(i.genre ?? "fait"), texte: i.texte.slice(0, 500), t: String(i.t ?? "") }))
      : [],
    journal: n,
  };
}
function gF(e, t, n = null) {
  const r = e.journal,
    i = r.commandes.findLastIndex((f) => f.type === "intention" && f.pas * Or <= t + 1e-6 && (!n || f.donnees?.intention?.acteur === n));
  if (i < 0) return null;
  const { pas: s, donnees: a } = r.commandes[i],
    o = s * Or,
    l = (f) => parseFloat(String(f.t).replace(",", ".")),
    u = (e.recit ?? []).filter((f) => l(f) < o - 0.051 || (Math.abs(l(f) - o) <= 0.051 && !["tour", "mots", "fin"].includes(f.genre)));
  return {
    ...e,
    duree: Math.round(o * 100) / 100,
    actif: Math.max(0, e.noms.indexOf(a.intention.acteur)),
    fige: !0,
    fin: null,
    arret: null,
    recit: u,
    journal: { ...r, commandes: r.commandes.slice(0, i), empreintes: r.empreintes.filter(([f]) => f <= s), finPas: s },
  };
}
function* bF(e, t, n = {}) {
  const r = jo(e, { arene: t.config.arene, noms: t.config.persos.map((u) => u.nom), graine: t.graine, regles: t.config.regles ?? null, ...n }),
    { monde: i } = r,
    s = new Map(t.empreintes);
  let a = 0,
    o = null,
    l = null;
  for (
    i.evenements.abonner("intention.fin", (u) => {
      u.cause === l && (l = null);
    });
    i.nPas <= t.finPas;
  ) {
    for (; a < t.commandes.length && t.commandes[a].pas === i.nPas;) {
      const u = t.commandes[a++],
        f = r.commande(u.type, u.donnees);
      u.type === "intention" && (l = f.resultat ? null : f.id);
    }
    if (i.nPas === t.finPas) break;
    (i.pas(Or), o === null && s.has(i.nPas) && s.get(i.nPas) !== Fu(i) && (o = i.temps), i.nPas % 10 === 0 && (yield i.nPas / t.finPas));
  }
  return { duel: r, divergence: o, enCours: l };
}
var MF = 24;
function _F(e, { moteur: t, installer: n }) {
  const { noter: r } = e;
  let i = null;
  const s = () => {
    const v = new Date(),
      L = (w) => String(w).padStart(2, "0");
    return `combat-${e.noms.join("-")}-${v.getFullYear()}-${L(v.getMonth() + 1)}-${L(v.getDate())}-${L(v.getHours())}h${L(v.getMinutes())}.json`;
  };
  async function a() {
    if (!e.duel) return;
    const v = Eh(e.duel, { recit: e.recit.lignes }),
      nom = s();
    // dans une page hébergée, c'est elle qui remet le fichier
    if (self.claude?.use)
      try {
        const fichiers = await self.claude.use("downloads");
        if (!fichiers) return void r("Ici, le combat ne peut pas être enregistré : ouvre le jeu depuis son fichier.");
        await fichiers.save({ filename: nom, data: new Blob([JSON.stringify(v)], { type: "application/json" }) });
        return void r("Combat enregistré : " + nom + ".");
      } catch {
        return void r("Le combat n'a pas été enregistré.");
      }
    const L = document.createElement("a"),
      w = URL.createObjectURL(new Blob([JSON.stringify(v)], { type: "application/json" }));
    ((L.href = w),
      (L.download = nom),
      document.body.append(L),
      L.click(),
      L.remove(),
      setTimeout(() => URL.revokeObjectURL(w), 3e4),
      r("Combat enregistré : " + L.download + "."));
  }
  const o = "duel.encours",
    l = 24 * 3600 * 1e3;
  function u() {
    const { duel: v } = e;
    if (!(!v || v.distant || !v.regles.fin || e.lecon?.ouverte || v.temps < 1))
      try {
        v.issue.fini
          ? localStorage.removeItem(o)
          : localStorage.setItem(o, JSON.stringify({ ...Eh(v, { recit: e.recit.lignes }), mode: e.auto ? "seul" : "ici" }));
      } catch {}
  }
  (document.addEventListener("visibilitychange", () => {
    document.hidden && e.pret && u();
  }),
    addEventListener("pagehide", () => {
      e.pret && u();
    }));
  const f = () => {
    try {
      localStorage.removeItem(o);
    } catch {}
  };
  function p() {
    try {
      const v = localStorage.getItem(o);
      if (!v) return null;
      const L = JSON.parse(v),
        { noms: w } = iS(v);
      return L.version !== La || !(Date.now() - new Date(L.date) < l)
        ? null
        : { texte: v, noms: w, duree: L.duree, mode: L.mode === "seul" ? "seul" : "ici" };
    } catch {
      return null;
    }
  }
  const d = async () => {
    const v = p();
    v && (await c(v.texte, v.mode));
  };
  async function c(v, L = null, w = "Le duel reprend où il en était") {
    if (i || !e.moteurPret || e.duel?.distant) return;
    const R = (O) => {
      ((ie("progres").hidden = !O), (ie("progresDit").textContent = O ?? ""));
    };
    let I;
    try {
      I = iS(v);
    } catch (O) {
      (R(O.message), setTimeout(() => R(null), 5e3));
      return;
    }
    ((i = I), (e.suspendu = !0));
    const _ = bF(t(), I.journal, { noter: e.noter, parler: (O, N) => e.parler(O, N) });
    let P = { done: !1 };
    try {
      for (; !P.done;) {
        const O = performance.now();
        do P = _.next();
        while (!P.done && performance.now() - O < MF);
        P.done || (R("Reprise du combat, " + Math.round(100 * P.value) + " %"), await new Promise((N) => setTimeout(N, 0)));
      }
    } catch (O) {
      ((i = null), (e.suspendu = !1), R("Ce combat n'a pas pu être refait : " + O.message), setTimeout(() => R(null), 6e3));
      return;
    }
    ((i = null), R(null));
    const { duel: z, divergence: x, enCours: T } = P.value;
    if (
      ((I.fige ? z.retrouver : z.choisirActif)(I.actif, I.arret),
      n(z, I.noms, I.journal.config.regles ?? null, L),
      e.recit.reprendre(I.recit),
      e.nouveauPlan(),
      e.majEtat(),
      L && x === null)
    ) {
      (I.fige || (z.continuer(T), e.majEtat()), r(w + ", à " + In(z.temps) + " s."));
      return;
    }
    (r(
      `Combat du ${I.date ? new Date(I.date).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" }) : "passé"}, ${In(z.temps)} s.` +
        (x === null
          ? ""
          : ` Il vient d'une autre version du jeu (${I.version}, ici ${La}) : à partir de ${In(x)} s, il ne se déroule plus comme à l'époque.`),
    ),
      ie("revoir").click());
  }
  const h = "duel.combats",
    g = 8,
    b = ie("dlgCombats"),
    M = () => {
      try {
        const v = JSON.parse(localStorage.getItem(h) ?? "[]");
        return Array.isArray(v) ? v.filter((L) => typeof L?.texte == "string" && Array.isArray(L.noms)) : [];
      } catch {
        return [];
      }
    };
  function y() {
    const { duel: v } = e;
    if (!v?.issue.fini || !v.regles.fin || v.temps < 1) return;
    const L = v.journal(),
      w = L.graine + ":" + L.finPas,
      R = M();
    if (!R.some((I) => I.id === w))
      for (
        R.unshift({
          id: w,
          date: new Date().toISOString(),
          noms: e.noms.slice(),
          duree: v.temps,
          vainqueur: v.issue.resultat.vainqueur ?? null,
          texte: JSON.stringify(Eh(v, { recit: e.recit.lignes })),
        }),
          R.length = Math.min(R.length, g);
        R.length;
      )
        try {
          localStorage.setItem(h, JSON.stringify(R));
          return;
        } catch {
          R.pop();
        }
  }
  const m = (v) => new Date(v).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }),
    S = (v) => (v < 60 ? Math.round(v) + " s" : Math.floor(v / 60) + " min " + String(Math.floor(v % 60)).padStart(2, "0"));
  function C() {
    const v = M();
    if (!v.length) {
      ie("fichierCombat").click();
      return;
    }
    (ie("combatsListe").replaceChildren(
      ...v.map((L) => {
        const w = document.createElement("button"),
          R = document.createElement("span"),
          I = document.createElement("small");
        return (
          (w.type = "button"),
          (w.className = "btn"),
          (R.textContent = L.noms.join(" contre ")),
          (I.textContent = [m(L.date), S(L.duree), L.vainqueur ? L.vainqueur + " gagne" : "sans vainqueur"].join(", ")),
          w.append(R, I),
          (w.onclick = () => {
            (b.close(), c(L.texte));
          }),
          w
        );
      }),
    ),
      b.showModal());
  }
  ((ie("accueilCombat").onclick = C),
    (ie("combatsFermer").onclick = () => b.close()),
    (ie("combatsEffacer").onclick = () => {
      try {
        localStorage.removeItem(h);
      } catch {}
      b.close();
    }));
  const E = (v) => (e.duel && !e.duel.distant ? gF(Eh(e.duel, { recit: e.recit.lignes }), v, e.auto ? e.duel.persos[0].nom : null) : null);
  async function A(v) {
    (await c(JSON.stringify(v), e.auto ? "seul" : "ici", `${v.noms[v.actif]} change d'avis : le duel repart`), u());
  }
  for (const v of ["enregistrerCombat", "finEnregistrer"]) ie(v).onclick = a;
  for (const v of ["ouvrirCombat", "combatsFichier"])
    ie(v).onclick = () => {
      (b.close(), ie("fichierCombat").click());
    };
  ie("fichierCombat").onchange = async (v) => {
    const L = v.target.files?.[0];
    ((v.target.value = ""), L && c(await L.text()));
  };
  const D = (v, L, w) => {
    ie(v).onclick = async () => {
      const R = w(),
        I = ie(v);
      let _ = !1;
      try {
        (await navigator.clipboard.writeText(R), (_ = !0));
      } catch {
        const P = document.createElement("textarea");
        ((P.value = R), document.body.append(P), P.select(), (_ = !!document.execCommand?.("copy")), P.remove());
      }
      ((I.textContent = _ ? "Copié" : "Copie refusée"),
        setTimeout(() => {
          I.textContent = L;
        }, 1800));
    };
  };
  return (
    D("copierRecit", "Copier", () => e.recit.texte()),
    D(
      "finHistoire",
      "Copier l'histoire",
      () => `${e.noms.join(" contre ")}, à la Porte des Ginkgos

${e.recit.texte("histoire")}`,
    ),
    {
      enregistrer: a,
      ouvrir: c,
      ranger: y,
      couperIci: E,
      rejouer: A,
      garder: u,
      oublier: f,
      garde: p,
      reprendre: d,
      get occupe() {
        return !!i;
      },
    }
  );
}
var tg = [
    {
      cle: "ecrire",
      titre: "Écris ce qu'il tente",
      texte: (e) => `Pas de touches de combat : tu racontes ce que fait ${e.moi}, comme dans un récit.`,
      exemple: () => "Je cours vers lui et je le frappe au ventre",
      vise: "saisie",
    },
    {
      cle: "valider",
      titre: "Regarde le double bleu",
      texte: () => "Le temps est figé. Ce double, que l'autre ne voit pas, montre ce que ton geste donnerait. Si ça te va, valide.",
      vise: "jouer",
    },
    {
      cle: "regarder",
      titre: "Le temps s'écoule",
      texte: (e) => `Rien n'est joué d'avance : l'élan, les appuis et le choc décident. Regarde ce que ${e.moi} réussit vraiment.`,
    },
    {
      cle: "attendre",
      titre: "À lui de jouer",
      texte: (e) => `${e.lui} va t'attaquer. Tu n'as rien à guetter : le temps se fige tout seul quand ${e.moi} a un choix à faire.`,
    },
    {
      cle: "reagir",
      titre: "Un choix se présente",
      texte: (e) =>
        `L'écran dit ce que ${e.moi} remarque, et ce qu'il a le temps de faire. Écris ce qu'il fait, puis valide, ou laisse-le poursuivre.`,
      exemple: () => "J'esquive en arrière",
      vise: "saisie",
    },
    {
      cle: "sort",
      titre: "Lance un sort",
      texte: (e) => `${e.moi} maîtrise ${e.element}. Un sort coûte du mana, la barre bleue ; un coup coûte du souffle, la barre jaune.`,
      exemple: (e) => `Je recule de deux pas et je lance ${e.sort}`,
      vise: "saisie",
    },
    {
      cle: "libre",
      titre: "Tu sais l'essentiel",
      texte: () =>
        "Glisse sur l'image pour tourner autour. « Idées » te souffle des actions, « Récit » garde tout. Un duel se termine par la mort ou l'abandon : protège ta tête, ta poitrine et ton ventre.",
    },
  ],
  yF = { feu: "le feu", eau: "l'eau", terre: "la terre", vent: "le vent", foudre: "la foudre" },
  xF = { feu: "une boule de feu", eau: "une boule d'eau", terre: "une boule de terre", vent: "une rafale de vent", foudre: "un éclair" },
  SF = 1.1;
function EF(e, t = 0) {
  const n = e.persos[t],
    r = e.persos[1 - t],
    i = rm(e),
    s = vi[n.nom][0],
    a = { moi: n.nom, lui: r.nom, element: yF[s], sort: xF[s] },
    o = e.monde.evenements.lecteur(["pouvoir.lance"]);
  let l = 0,
    u = 0,
    f = 0,
    p = !1,
    d = !1,
    c = !1;
  const h = () => tg[l],
    g = () => {
      l = Math.min(tg.length - 1, l + 1);
    };
  function b() {
    return r.incapable
      ? e.passer()
      : e.peutLaisser
        ? e.laisser()
        : h().cle === "attendre" &&
            !n.incapable &&
            n.m.debout !== !1 &&
            (f++,
            i.nouveau(),
            i.appliquerIntention(
              pm(f % 2 ? "Je cours vers lui et je le frappe au visage" : "Je lui donne un coup de pied dans le ventre", {
                adversaire: n.nom,
                maitrise: vi[r.nom],
              }),
            ),
            !i.impossible())
          ? e.jouer(i.intention(), null)
          : e.jouer({ acteur: r.nom }, null);
  }
  return {
    get etape() {
      return h();
    },
    get rang() {
      return l;
    },
    get finie() {
      return c;
    },
    noms: a,
    texte: () => ({ titre: h().titre, texte: h().texte(a), exemple: h().exemple?.(a) ?? null, vise: h().vise ?? null }),
    joue() {
      p = !0;
    },
    passer() {
      g();
    },
    arreter() {
      c = !0;
    },
    image(M, y) {
      if (c || e.issue.fini) return !1;
      const m = l,
        S = e.fige && e.iActif === t;
      for (const A of o.lire()) A.source?.nom === n.nom && (d = !0);
      const C = h().cle;
      C === "ecrire" && (y || p)
        ? g()
        : C === "valider"
          ? p
            ? ((p = !1), g())
            : S && !y && l--
          : C === "regarder" && e.fige && (S || !e.peutLaisser)
            ? g()
            : C === "attendre" && S && f
              ? ((p = !1), g())
              : C === "attendre" && S && p
                ? (p = !1)
                : C === "reagir" && p && e.fige
                  ? ((p = !1), (d = !1), g())
                  : C === "sort" && d && e.fige && g();
      const E = e.fige && S && h().cle === "attendre" && !f && !y && !e.moment;
      return ((e.fige && e.iActif !== t) || E ? ((u += M), u >= SF && ((u = 0), E ? e.jouer({ acteur: n.nom }, null) : b())) : (u = 0), l !== m);
    },
  };
}
function wF(e, { continuer: t, quitter: n }) {
  let r = null,
    i = null,
    s = null;
  const a = (u) => {
    u !== i && (i && ie(i).classList.remove("vise"), (i = u), u && ie(u).classList.add("vise"));
  };
  function o() {
    const u = r.texte(),
      f = r.etape.cle === "libre";
    if (
      ((ie("leconRang").textContent = `${r.rang + 1} sur ${tg.length}`),
      (ie("leconTitre").textContent = u.titre),
      (ie("leconTexte").textContent = u.texte),
      (s = u.vise),
      ie("leconSuite").replaceChildren(
        ...(u.exemple
          ? [Fi("idee", "Essaie : « " + u.exemple + " »", () => e.ecrire(u.exemple))]
          : f
            ? [
                Fi("btn prim", "Continuer ce duel", () => {
                  (l(), t());
                }),
                Fi("btn", "Choisir les combattants", () => {
                  (l(), n());
                }),
              ]
            : []),
      ),
      (ie("leconPasser").hidden = f),
      f)
    )
      try {
        localStorage.setItem("duel.lecon", "faite");
      } catch {}
  }
  function l() {
    (r?.arreter(), (r = null), a(null), (ie("lecon").hidden = !0));
  }
  return (
    (ie("leconPasser").onclick = () => {
      (l(), t());
    }),
    {
      ouvrir(u) {
        ((r = EF(u)), (ie("lecon").hidden = !1), o());
        const f = r;
        return {
          image(p) {
            r === f &&
              (r.image(p, !!e.preparation.apercu()) && o(), a(e.duel.monTour ? (s === "saisie" && e.preparation.apercu() ? "jouer" : s) : null));
          },
          joue() {
            r === f && r.joue();
          },
        };
      },
      fermer: l,
      get ouverte() {
        return !!r;
      },
      get etape() {
        return r?.etape.cle ?? null;
      },
    }
  );
}
var Vn = 32e3,
  ul = Math.PI * 2,
  AF = (e) => {
    let t = (e * 2654435761) >>> 0;
    return () => {
      t = (t + 1831565813) >>> 0;
      let n = t;
      return ((n = Math.imul(n ^ (n >>> 15), n | 1)), (n ^= n + Math.imul(n ^ (n >>> 7), n | 61)), ((n ^ (n >>> 14)) >>> 0) / 4294967296);
    };
  },
  Np = (e) => new Float32Array(Math.ceil(e * Vn)),
  zn = (e, t) => Np(e).map(() => t() * 2 - 1);
function Dn(e, t, n, r = 0.8) {
  const i = new Float32Array(e.length),
    s = typeof n == "function";
  let a,
    o,
    l,
    u,
    f,
    p = 0,
    d = 0,
    c = 0,
    h = 0;
  const g = (b) => {
    const M = (ul * Math.min(b, Vn * 0.45)) / Vn,
      y = Math.cos(M),
      m = Math.sin(M) / (2 * r),
      S = 1 + m;
    (t === "bas" ? ((o = (1 - y) / S), (a = l = o / 2)) : t === "haut" ? ((o = -(1 + y) / S), (a = l = -o / 2)) : ((a = m / S), (o = 0), (l = -a)),
      (u = (-2 * y) / S),
      (f = (1 - m) / S));
  };
  g(s ? n(0) : n);
  for (let b = 0; b < e.length; b++) {
    s && b % 32 === 0 && g(n(b / Vn));
    const M = a * e[b] + o * p + l * d - u * c - f * h;
    ((d = p), (p = e[b]), (h = c), (c = M), (i[b] = M));
  }
  return i;
}
var yr = (e, t, n, r = 0) =>
  e.map((i, s) => {
    const a = s / Vn - r;
    return a < 0 ? 0 : i * (1 - Math.exp(-a / t)) * Math.exp(-a / n);
  });
function Ia(e, t, n, r, i) {
  const s = Np(e);
  let a = 0;
  for (let o = 0; o < s.length; o++) {
    const l = o / Vn;
    ((a += (ul * (n + (t - n) * Math.exp(-l / r))) / Vn), (s[o] = Math.sin(a) * Math.exp(-l / i) * Math.min(1, l / 0.002)));
  }
  return s;
}
function ng(e, t) {
  const n = Np(e);
  for (const [r, i, s] of t)
    for (let a = 0; a < n.length; a++) {
      const o = a / Vn;
      n[a] += s * Math.sin(ul * r * o) * Math.exp(-o / i) * Math.min(1, o / 8e-4);
    }
  return n;
}
function yi(...e) {
  const t = new Float32Array(Math.max(...e.map(([n, , r = 0]) => n.length + Math.round(r * Vn))));
  for (const [n, r, i = 0] of e) {
    const s = Math.round(i * Vn);
    for (let a = 0; a < n.length; a++) t[a + s] += r * n[a];
  }
  return t;
}
var Op = (e, t) => e.map((n) => Math.tanh(t * n));
function pi(e, t = 0.9) {
  let n = 0;
  for (const a of e) n = Math.max(n, Math.abs(a));
  const r = n ? t / n : 0,
    i = e.length,
    s = Math.min(i >> 2, Math.round(0.008 * Vn));
  for (let a = 0; a < i; a++) e[a] *= r * Math.min(1, a / 12) * Math.min(1, (i - 1 - a) / s);
  return e;
}
var sS = {
    pas: (e) => {
      const t = 0.85 + 0.3 * e();
      return pi(
        yi(
          [yr(Dn(zn(0.14, e), "bande", 1700 * t, 1.1), 8e-4, 0.012), 1],
          [yr(Dn(zn(0.14, e), "bas", 260 * t, 0.9), 0.001, 0.028), 2.2],
          [yr(Dn(zn(0.14, e), "haut", 4200, 0.7), 0.004, 0.03, 0.012), 0.25],
        ),
      );
    },
    coup: (e) => {
      const t = 0.9 + 0.2 * e();
      return pi(
        yi(
          [Op(Ia(0.32, 190 * t, 62, 0.03, 0.065), 2.6), 0.8],
          [yr(Dn(zn(0.32, e), "bande", 620 * t, 0.8), 5e-4, 0.024), 4.2],
          [yr(Dn(zn(0.32, e), "bande", 1900 * t, 1), 4e-4, 0.01), 2.2],
          [yr(Dn(zn(0.32, e), "haut", 3e3, 0.7), 0.002, 0.03, 0.006), 0.35],
        ),
      );
    },
    coupFort: (e) => {
      const t = 0.9 + 0.2 * e();
      return pi(
        yi(
          [Op(Ia(0.55, 230 * t, 48, 0.035, 0.12), 3.4), 0.9],
          [yr(Dn(zn(0.55, e), "bande", 560 * t, 0.7), 4e-4, 0.045), 4.6],
          [yr(Dn(zn(0.55, e), "bande", 2300 * t, 1.2), 3e-4, 0.014), 3.6],
          [yr(Dn(zn(0.55, e), "bas", 170, 0.8), 0.01, 0.12, 0.02), 1.6],
        ),
      );
    },
    chute: (e) => {
      const t = 0.9 + 0.2 * e();
      return pi(
        yi(
          [Op(Ia(0.5, 125 * t, 46, 0.05, 0.1), 2.8), 0.7],
          [yr(Dn(zn(0.5, e), "bas", 420 * t, 0.8), 0.0015, 0.055), 3.4],
          [yr(Dn(zn(0.4, e), "bas", 560 * t, 0.8), 0.0015, 0.04), 2, 0.075 + 0.03 * e()],
          [yr(Dn(zn(0.5, e), "bande", 1500, 0.6), 0.015, 0.08, 0.02), 0.9],
        ),
      );
    },
    bois: (e) => {
      const t = 250 + 130 * e();
      return pi(
        yi(
          [
            ng(0.3, [
              [t, 0.06, 1],
              [t * 2.57, 0.032, 0.6],
              [t * 4.1, 0.02, 0.4],
              [t * 6.2, 0.012, 0.25],
            ]),
            1,
          ],
          [yr(Dn(zn(0.3, e), "bande", 1500, 0.9), 4e-4, 0.009), 0.9],
        ),
      );
    },
    pierre: (e) => {
      const t = 1250 + 500 * e();
      return pi(
        yi(
          [
            ng(0.2, [
              [t, 0.016, 0.7],
              [t * 1.71, 0.011, 0.5],
              [t * 2.93, 0.007, 0.4],
            ]),
            1,
          ],
          [Ia(0.2, 190, 90, 0.02, 0.035), 0.9],
          [yr(Dn(zn(0.2, e), "haut", 2500, 0.7), 3e-4, 0.012), 0.6],
        ),
      );
    },
    prise: (e) =>
      pi(
        yi(
          [yr(Dn(zn(0.2, e), "bande", 1300, 0.8), 0.006, 0.03), 1],
          [yr(Dn(zn(0.2, e), "bande", 2400, 0.9), 0.004, 0.022, 0.05), 0.7],
          [Ia(0.2, 130, 80, 0.02, 0.03), 0.5],
        ),
      ),
    fendre: (e) => {
      const t = 0.85 + 0.3 * e(),
        n = zn(0.3, e),
        r = Dn(n, "bande", (i) => (420 + 1300 * Pt(Math.sin(Math.PI * Math.min(1, i / 0.24)), 2)) * t, 2.2);
      return pi(
        r.map((i, s) => i * Pt(Math.sin(Math.PI * Math.min(1, s / Vn / 0.27)), 2)),
        0.7,
      );
    },
    feu: (e) => {
      const t = Dn(zn(1, e), "bas", (r) => 280 + 1700 * Math.exp(-Pt((r - 0.16) / 0.13, 2)) + 420 * Math.exp(-r / 0.5), 0.9),
        n = Np(1);
      for (let r = 0; r < 46; r++) {
        const i = Math.floor((0.05 + 0.85 * e()) * Vn),
          s = 0.2 + 0.6 * e();
        for (let a = 0; a < 60 && i + a < n.length; a++) n[i + a] += s * (e() * 2 - 1) * Math.exp(-a / 12);
      }
      return pi(
        yi(
          [
            t.map((r, i) => {
              const s = i / Vn;
              return r * Math.min(1, s / 0.05) * Math.exp(-Math.max(0, s - 0.18) / 0.24);
            }),
            1.6,
          ],
          [Dn(n, "haut", 1500, 0.7).map((r, i) => r * Math.exp(-i / Vn / 0.5)), 0.7],
        ),
      );
    },
    eau: (e) => {
      const t = Np(0.9);
      for (let n = 0; n < 34; n++) {
        const r = Math.floor(0.62 * Pt(e(), 1.4) * Vn),
          i = 380 + 1100 * e(),
          s = 0.02 + 0.05 * e(),
          a = 0.25 + 0.5 * e();
        let o = 0;
        for (let l = 0; l < s * 4 * Vn && r + l < t.length; l++) {
          const u = l / Vn;
          ((o += (ul * i * (1 + 3.2 * u)) / Vn), (t[r + l] += a * Math.sin(o) * Math.exp(-u / s) * Math.min(1, u / 0.003)));
        }
      }
      return pi(
        yi(
          [t, 0.8],
          [
            Dn(zn(0.9, e), "bande", (n) => 700 + 900 * Math.exp(-n / 0.12), 0.7).map((n, r) => {
              const i = r / Vn;
              return n * Math.min(1, i / 0.03) * Math.exp(-i / 0.2);
            }),
            1.7,
          ],
        ),
      );
    },
    vent: (e) =>
      pi(
        Dn(zn(1, e), "bande", (t) => 380 + 1250 * Pt(Math.sin(Math.PI * Math.min(1, t / 0.75)), 2), 2.6).map(
          (t, n) => t * Pt(Math.sin(Math.PI * Math.min(1, n / Vn / 0.98)), 1.4),
        ),
      ),
    terre: (e) => {
      const t = [
        [Op(yr(Dn(zn(1.1, e), "bas", 150, 1.1), 0.05, 0.34), 9), 0.8],
        [yr(Dn(zn(1.1, e), "bande", 420, 0.6), 0.06, 0.3), 1.6],
        [Ia(1.1, 74, 38, 0.2, 0.3), 0.5],
      ];
      for (let n = 0; n < 9; n++) t.push([sS.pierre(e), 0.25 + 0.35 * e(), 0.04 + 0.6 * e()]);
      return pi(yi(...t));
    },
    foudre: (e) => {
      const t = [
        [yr(zn(1.2, e), 2e-4, 0.018), 1.2],
        [Dn(zn(1.2, e), "bas", (n) => 260 + 6500 * Math.exp(-n / 0.07), 0.8).map((n, r) => n * Math.exp(-r / Vn / 0.27)), 1.7],
      ];
      for (let n = 0; n < 6; n++) t.push([yr(Dn(zn(0.12, e), "haut", 1800, 0.7), 2e-4, 0.008 + 0.01 * e()), 0.35 + 0.4 * e(), 0.03 + 0.24 * e()]);
      return pi(yi(...t));
    },
    figer: (e) =>
      pi(
        yi(
          [Ia(0.5, 620, 180, 0.09, 0.13), 0.7],
          [Dn(zn(0.5, e), "bande", (t) => 2600 * Math.exp(-t / 0.12) + 200, 1.6).map((t, n) => t * Math.exp(-n / Vn / 0.1)), 0.8],
        ),
        0.6,
      ),
    repartir: (e) =>
      pi(
        yi([
          Dn(zn(0.34, e), "bande", (t) => 260 + 2100 * Pt(t / 0.3, 2), 1.6).map((t, n) => {
            const r = n / Vn;
            return t * Pt(Math.min(1, r / 0.26), 2) * Math.exp(-Math.max(0, r - 0.26) / 0.02);
          }),
          1,
        ]),
        0.5,
      ),
    tambour: (e) =>
      pi(yi([Op(Ia(1, 150, 72, 0.045, 0.24), 2.4), 0.9], [Ia(1, 260, 139, 0.04, 0.13), 0.55], [yr(Dn(zn(1, e), "bas", 900, 0.8), 6e-4, 0.022), 2.6])),
    gong: (e) =>
      pi(
        yi(
          [
            ng(4.2, [
              [104, 1.5, 1],
              [104 * 1.482, 1.2, 0.7],
              [104 * 1.487, 1.15, 0.6],
              [104 * 2.046, 0.95, 0.55],
              [104 * 2.742, 0.75, 0.4],
              [104 * 2.751, 0.72, 0.35],
              [104 * 3.43, 0.5, 0.3],
              [104 * 4.87, 0.32, 0.2],
              [104 * 6.31, 0.2, 0.14],
            ]).map((n, r) => n * Math.min(1, r / Vn / 0.012)),
            1,
          ],
          [yr(Dn(zn(4.2, e), "bas", 900, 0.8), 0.001, 0.03), 1.1],
        ),
      ),
    cour: (e) => {
      const r = Math.round(9.2 * Vn),
        i = yi(
          [Dn(Dn(zn(8 + 1.2, e), "bas", 520, 0.6), "haut", 90, 0.7), 0.9],
          [
            Dn(zn(8 + 1.2, e), "bande", 3100, 0.5).map((l, u) => {
              const f = u / Vn;
              return l * (0.35 + 0.3 * Math.sin((ul * f) / 4) * Math.sin((ul * f) / 8 + 1) + 0.2 * Math.sin((ul * f) / 2.6667));
            }),
            0.3,
          ],
        ),
        s = new Float32Array(8 * Vn),
        a = Math.round(1.2 * Vn);
      for (let l = 0; l < s.length; l++) {
        const u = l < a ? l / a : 1;
        s[l] = i[l] * Math.sqrt(u) + (l < a ? i[l + s.length] * Math.sqrt(1 - u) : 0);
      }
      let o = 0;
      for (const l of s) o = Math.max(o, Math.abs(l));
      return s.map((l) => (l / o) * 0.6);
    },
    // la lame qui fend l'air : un souffle plus fin que celui du poing, avec un filet de métal
    lame: (e) => {
      const t = 0.9 + 0.25 * e(),
        n = Dn(zn(0.34, e), "bande", (r) => (900 + 3300 * Pt(Math.sin(Math.PI * Math.min(1, r / 0.24)), 2)) * t, 3.2);
      return pi(yi([n.map((r, i) => r * Pt(Math.sin(Math.PI * Math.min(1, i / Vn / 0.26)), 2)), 1], [ng(0.34, [[3120 * t, 0.09, 0.05], [4870 * t, 0.06, 0.03]]), 0.5, 0.08]), 0.7);
    },
    // tirer la lame : le frottement monte, puis l'acier chante
    acier: (e) => {
      const t = 0.95 + 0.1 * e(),
        n = Dn(zn(0.26, e), "bande", (r) => 1500 + 5200 * Math.min(1, r / 0.22), 2.4).map((r, i) => r * Pt(Math.min(1, i / Vn / 0.2), 1.4) * Math.exp(-Math.max(0, i / Vn - 0.2) / 0.02));
      return pi(yi([n, 0.8], [ng(1.1, [[2210 * t, 0.42, 0.5], [3485 * t, 0.34, 0.4], [5170 * t, 0.22, 0.28], [7340 * t, 0.12, 0.16]]), 0.55, 0.16]), 0.8);
    },
    fourreau: (e) =>
      pi(yi([Dn(zn(0.3, e), "bande", (t) => 4200 - 2900 * Math.min(1, t / 0.24), 2).map((t, n) => t * Pt(Math.sin(Math.PI * Math.min(1, n / Vn / 0.27)), 1.2)), 0.5], [yr(Dn(zn(0.14, e), "bande", 1500, 1.4), 5e-4, 0.018), 2.4, 0.27], [Ia(0.12, 240, 130, 0.02, 0.03), 0.7, 0.27])),
    tranche: (e) => {
      const t = 0.9 + 0.2 * e();
      return pi(yi([yr(Dn(zn(0.3, e), "bande", (n) => (4600 - 3000 * Math.min(1, n / 0.12)) * t, 1.3), 6e-4, 0.05), 2.4], [Ia(0.26, 210 * t, 74, 0.03, 0.06), 0.8], [ng(0.3, [[2650 * t, 0.07, 0.2], [4120 * t, 0.05, 0.14]]), 0.5]));
    },
    // le dash : un claquement sec, puis l'air aspiré derrière lui
    disparait: (e) => {
      const n = Dn(zn(0.42, e), "bande", (r) => 5200 * Math.exp(-r / 0.09) + 320, 1.5);
      return pi(yi([yr(Dn(zn(0.1, e), "haut", 2600, 0.8), 3e-4, 0.01), 1.6], [yr(n, 0.004, 0.09), 2], [Ia(0.3, 130, 48, 0.03, 0.08), 0.9]), 0.9);
    },
    reapparait: (e) => {
      const n = Dn(zn(0.3, e), "bande", (r) => 400 + 4300 * Pt(Math.min(1, r / 0.15), 2), 1.7).map((r, i) => r * Pt(Math.min(1, i / Vn / 0.14), 2) * Math.exp(-Math.max(0, i / Vn - 0.14) / 0.025));
      return pi(yi([n, 1.2], [yr(Dn(zn(0.12, e), "bas", 420, 0.9), 0.001, 0.03), 2.6, 0.14]), 0.8);
    },
    // l'énergie qui descend dans les pieds : une note grave qui enfle
    flux: (e) => {
      const n = Np(1.5);
      let a = 0;
      for (let i = 0; i < n.length; i++) {
        const r = i / Vn;
        ((a += (ul * (92 + 46 * Math.min(1, r / 0.5) + 2.5 * Math.sin(ul * 6 * r))) / Vn), (n[i] = (Math.sin(a) + 0.45 * Math.sin(2.01 * a) + 0.2 * Math.sin(3.02 * a)) * Math.min(1, r / 0.35) * Math.exp(-Math.max(0, r - 0.5) / 0.3)));
      }
      return pi(yi([n, 0.7], [Dn(zn(1.5, e), "bande", 900, 0.8).map((r, i) => r * Math.min(1, i / Vn / 0.4) * Math.exp(-Math.max(0, i / Vn - 0.5) / 0.25)), 0.25]), 0.7);
    },
  },
  rg = {
    pas: 5,
    coup: 4,
    coupFort: 3,
    chute: 3,
    bois: 4,
    pierre: 4,
    prise: 2,
    fendre: 3,
    feu: 2,
    eau: 2,
    vent: 2,
    terre: 2,
    foudre: 2,
    figer: 1,
    repartir: 1,
    tambour: 1,
    gong: 1,
    cour: 1,
    lame: 3,
    acier: 2,
    fourreau: 1,
    tranche: 3,
    disparait: 2,
    reapparait: 2,
    flux: 1,
  },
  ig = Object.keys(rg),
  TF = (e, t = 0) => sS[e](AF(ig.indexOf(e) * 101 + t * 7 + 3)),
  aS = [Be.pied_g, Be.pied_d],
  PF = [Be.main_g, Be.main_d, Be.pied_g, Be.pied_d],
  RF = 0.052,
  CF = 0.075,
  LF = 24,
  oS = /^(?:caisse|tonneau|baton|bâton)$/,
  IF = /^(?:rocher|brique)$/,
  lS = {
    pas: 0.45,
    coup: 0.91,
    coupFort: 1.24,
    chute: 1.08,
    bois: 0.52,
    pierre: 0.72,
    prise: 0.46,
    fendre: 0.27,
    feu: 0.38,
    eau: 0.34,
    vent: 0.31,
    terre: 1.07,
    foudre: 0.56,
    figer: 0.52,
    repartir: 0.71,
    tambour: 1.4,
    gong: 1.36,
    cour: 0.09,
    lame: 0.5,
    acier: 0.5,
    fourreau: 0.5,
    tranche: 1,
    disparait: 0.8,
    reapparait: 0.7,
    flux: 0.45,
  },
  Vc = (e, t, n) => Math.max(t, Math.min(n, e)),
  wh = (e) => Vc(Math.log(1 + e / 1.5) / Math.log(21), 0, 1);
function DF(e) {
  const { source: t, cible: n, donnees: r } = e,
    i = [t, n].filter((o) => o?.genre === "partie"),
    s = [t, n].find((o) => ["sol", "structure", "mur"].includes(o?.genre)),
    a = [t, n].find((o) => ["decor", "boule", "projectile"].includes(o?.genre));
  if (i.length === 2) {
    const o = wh(r.impulsion);
    return o < 0.12 ? null : { nom: r.impulsion > 9 ? "coupFort" : "coup", force: o };
  }
  if (a) {
    const o = a.nom ?? "",
      l = Vc((r.vitesse - 1) / 9, 0, 1);
    return a.genre === "projectile" || l < 0.04
      ? null
      : i.length
        ? { nom: r.impulsion > 9 ? "coupFort" : "coup", force: Math.max(l, wh(r.impulsion)), aussi: oS.test(o) ? "bois" : "pierre" }
        : { nom: oS.test(o) ? "bois" : IF.test(o) || a.genre === "boule" ? "pierre" : "bois", force: l };
  }
  if (i.length === 1 && s) {
    if (aS.includes(i[0].partie)) return null;
    const o = Vc((r.vitesse - 1.5) / 6, 0, 1);
    return o < 0.05 ? null : { nom: "chute", force: o };
  }
  return null;
}
function sg(e = () => 0) {
  const t = new Map(),
    n = new Map(),
    r = new Map();
  let i = null;
  return (s, a) => {
    const o = [],
      l = i === null ? 0 : a - i;
    return (
      (i = a),
      s.forEach((u, f) => {
        const p = u.m.lire(),
          d = r.get(f);
        if ((r.set(f, p), !d || l <= 0)) return;
        const c = (g) => p[g].p.map((b, M) => (b - d[g].p[M]) / l),
          h = c(0);
        for (const g of aS) {
          const b = p[g].p,
            M = b[1] - e(b[0], b[2]),
            y = f * 100 + g,
            m = t.get(y);
          M > CF
            ? t.set(y, Math.min(m ?? 0, c(g)[1]))
            : M < RF && m !== void 0 && (t.delete(y), u.m.debout && o.push({ nom: "pas", p: b.slice(), force: Vc(0.25 - m * 0.16, 0.2, 1) }));
        }
        for (const g of PF) {
          const b = c(g),
            M = Math.hypot(b[0] - h[0], b[1] - h[1], b[2] - h[2]),
            y = f * 100 + g;
          M > 8.5 && !n.get(y)
            ? (n.set(y, !0), o.push({ nom: g === Be.main_d && u.m.sabre?.etat === "main" ? "lame" : "fendre", p: p[g].p.slice(), force: Vc((M - 6) / 10, 0.15, 0.8) }))
            : M < 5 && n.set(y, !1);
        }
      }),
      o
    );
  };
}
var Ah = {
  lire() {
    try {
      return JSON.parse(localStorage.getItem("duel.son") || "null");
    } catch {
      return null;
    }
  },
  ecrire(e) {
    try {
      localStorage.setItem("duel.son", JSON.stringify(e));
    } catch {}
  },
};
var SONS_GESTES = { "sabre.degaine": "acier", "sabre.rengaine": "fourreau", "lame.touche": "tranche", disparait: "disparait", reapparait: "reapparait", traits: "disparait", aura: "flux" };
function NF({ camera: e = () => ({ p: [0, 2, 5], av: [0, 0, -1] }) } = {}) {
  let t = null,
    n = null,
    r = null,
    i = Ah.lire()?.volume ?? 0.7,
    s = !!Ah.lire()?.coupe,
    a = 1,
    o = null,
    l = sg(),
    u = 0,
    f = 0;
  const p = new Map(),
    d = {},
    c = new Map();
  function h() {
    if (t || !(self.AudioContext || self.webkitAudioContext)) {
      t?.state === "suspended" && t.resume();
      return;
    }
    try {
      t = new (self.AudioContext || self.webkitAudioContext)();
    } catch {
      t = null;
      return;
    }
    const E = t.createDynamicsCompressor();
    ((E.threshold.value = -14),
      (E.ratio.value = 5),
      (E.release.value = 0.18),
      (n = t.createGain()),
      (n.gain.value = s ? 0 : i),
      n.connect(E).connect(t.destination),
      b());
  }
  function g(E, A) {
    const D = E + A;
    if (!p.has(D)) {
      const v = TF(E, A),
        L = t.createBuffer(1, v.length, Vn);
      (L.copyToChannel(v, 0), p.set(D, L));
    }
    return p.get(D);
  }
  function b() {
    const E = ig.flatMap((D) => Array.from({ length: rg[D] }, (v, L) => [D, L])),
      A = () => {
        const D = E.shift();
        !D || !t || (g(...D), D[0] === "cour" && M(), setTimeout(A, 12));
      };
    A();
  }
  function M() {
    ((r = t.createBufferSource()), (r.buffer = g("cour", 0)), (r.loop = !0));
    const E = t.createGain();
    ((E.gain.value = 0), E.gain.linearRampToValueAtTime(lS.cour, t.currentTime + 2.5), r.connect(E).connect(n), r.start());
  }
  function y(E, { p: A = null, force: D = 1, ton: v = 1, retard: L = 0 } = {}) {
    if (!t || t.state !== "running" || u >= LF || s) return;
    const w = (d[E] = ((d[E] ?? -1) + 1) % rg[E]),
      R = t.createBufferSource(),
      I = t.createGain();
    ((R.buffer = g(E, w)), (R.playbackRate.value = v * (0.72 + 0.28 * a) * (0.96 + 0.08 * Math.random())), (I.gain.value = lS[E] * Pt(D, 1.5)));
    let _ = I;
    if (A) {
      const P = t.createPanner();
      ((P.panningModel = "equalpower"),
        (P.distanceModel = "inverse"),
        (P.refDistance = 4),
        (P.rolloffFactor = 0.8),
        (P.positionX.value = A[0]),
        (P.positionY.value = A[1]),
        (P.positionZ.value = A[2]),
        I.connect(P),
        (_ = P));
    }
    (_.connect(n),
      u++,
      (R.onended = () => {
        (u--, _.disconnect());
      }),
      R.connect(I),
      R.start(t.currentTime + L));
  }
  const m = () => {
    const { p: E, av: A } = e(),
      D = t.listener;
    D.positionX
      ? ((D.positionX.value = E[0]),
        (D.positionY.value = E[1]),
        (D.positionZ.value = E[2]),
        (D.forwardX.value = A[0]),
        (D.forwardY.value = A[1]),
        (D.forwardZ.value = A[2]))
      : (D.setPosition(...E), D.setOrientation(...A, 0, 1, 0));
  };
  let S = null;
  const C = (E, A, D) => (A - (c.get(E) ?? -9) < D ? !0 : (c.set(E, A), !1));
  return {
    demarrer: h,
    jouer: y,
    SONS: ig,
    ecouter(E) {
      ((o = E.monde.evenements.lecteur(["choc", "prise", "pouvoir.lance", "pouvoir.touche", "effet", "duel.fin", "sabre.degaine", "sabre.rengaine", "lame.touche"])),
        o.lire(),
        (l = sg(E.monde.hauteurSol)),
        c.clear(),
        (f = 0));
    },
    image(E, A, D = !0) {
      if (!o) return;
      a = A;
      const v = o.lire(),
        L = E.monde.temps,
        w = E.fige ? [] : l(E.persos, L);
      if (!(!t || !D)) {
        ((S = null), m());
        for (const R of w) C(R.nom + R.p.map((I) => I.toFixed(0)), L, 0.09) || y(R.nom, { p: R.p, force: R.force });
        for (const R of v) {
          const I = R.donnees;
          if (R.type === "choc") {
            const _ = DF(R);
            if (
              !_ ||
              C(
                [R.source, R.cible]
                  .map((P) => P?.u ?? (P?.groupe ?? P?.genre) + "-" + (P?.partie ?? ""))
                  .sort()
                  .join(),
                L,
                0.14,
              )
            )
              continue;
            (y(_.nom, { p: I.point, force: 0.35 + 0.65 * _.force }), _.aussi && y(_.aussi, { p: I.point, force: 0.3 + 0.5 * _.force }));
          } else
            R.type === "prise"
              ? y("prise", { p: I.point ?? null, force: 0.7 })
              : R.type === "pouvoir.lance"
                ? y(I.element, {
                    p: E.persos.find((_) => _.nom === R.source?.nom)?.m.lire()[Be.main_d].p ?? null,
                    force: 0.55 + 0.09 * (I.puissance ?? 3),
                  })
                : R.type === "pouvoir.touche"
                  ? (y("coupFort", { p: I.point, force: 0.4 + 0.6 * wh(I.impulsion) }), y(I.element, { p: I.point, force: 0.5, ton: 1.15 }))
                  : SONS_GESTES[R.type] || (R.type === "effet" && SONS_GESTES[I.genre])
                    ? y(SONS_GESTES[R.type] ?? SONS_GESTES[I.genre], { p: I?.point ?? E.persos.find((_) => _.nom === R.source?.nom)?.m.lire()[Be.main_d].p ?? null, force: 0.8 })
                    : R.type === "effet" && I.genre === "impact"
                    ? y(I.element ?? "pierre", { p: I.point, force: 0.4, ton: 1.1 })
                    : R.type === "duel.fin" && y("gong", { force: 0.8 });
        }
        if (E.regles.fin && !E.issue.fini) {
          const R = E.persos.filter((I) => E.issue.compte(I.nom) > 0).length;
          (R > f && y("tambour", { force: 0.6, ton: 1 }), (f = R));
        }
      }
    },
    relire(E, A, D, v, L) {
      ((!S || A < S.t || A - S.t > 0.4) && ((S = { t: A, oreille: sg(L) }), c.clear()), (S.t = A), (a = v));
      const w = S.oreille(
        E.map((R) => ({ m: { lire: () => R, debout: !0 } })),
        A,
      );
      if (t) {
        m();
        for (const R of w) C(R.nom + R.p.map((I) => I.toFixed(0)), A, 0.09) || y(R.nom, { p: R.p, force: R.force });
        for (const R of D)
          if (R.genre === "eclat") {
            const I = wh(R.force);
            I >= 0.12 && !C("eclat", A, 0.05) && y(R.force > 9 ? "coupFort" : "coup", { p: R.point, force: 0.35 + 0.65 * I });
          } else if (SONS_GESTES[R.genre]) C(R.genre + R.qui, A, 0.12) || y(SONS_GESTES[R.genre], { p: R.point, force: 0.8 });
          else R.genre === "impact" && y(R.element ?? "pierre", { p: R.point, force: 0.4, ton: 1.1 });
      }
    },
    get volume() {
      return i;
    },
    get coupe() {
      return s;
    },
    get actif() {
      return !!t && t.state === "running";
    },
    get voix() {
      return u;
    },
    regler(E) {
      ((i = Vc(E, 0, 1)), (s = !1), n && n.gain.setTargetAtTime(i, t.currentTime, 0.02), Ah.ecrire({ volume: i, coupe: s }));
    },
    couper(E = !s) {
      return ((s = E), n && n.gain.setTargetAtTime(s ? 0 : i, t.currentTime, 0.02), Ah.ecrire({ volume: i, coupe: s }), s);
    },
  };
}
var cS = { HanBushi: "l'homme en rouge", Hatori: "le mage en vert", Mouk: "le colosse" },
  OF = {
    tete: ["à la tête", "en pleine tête", "au crâne"],
    torse: ["au torse", "au buste", "dans les côtes"],
    ventre: ["au ventre", "en plein ventre"],
    bras_g: ["au bras gauche"],
    bras_d: ["au bras droit"],
    jambe_g: ["à la jambe gauche"],
    jambe_d: ["à la jambe droite"],
  },
  UF = {
    "Main droite": ["le poing droit"],
    "Main gauche": ["le poing gauche"],
    "Avant-bras droit": ["l'avant-bras droit"],
    "Avant-bras gauche": ["l'avant-bras gauche"],
    "Bras droit": ["le bras droit"],
    "Bras gauche": ["le bras gauche"],
    "Pied droit": ["le pied droit"],
    "Pied gauche": ["le pied gauche"],
    "Tibia droit": ["le tibia droit"],
    "Tibia gauche": ["le tibia gauche"],
    "Cuisse droite": ["la cuisse droite"],
    "Cuisse gauche": ["la cuisse gauche"],
    Tête: ["le front"],
    Torse: ["l'épaule"],
    Ventre: ["le flanc"],
    Bassin: ["la hanche"],
  },
  ag = { main_d: "du poing droit", main_g: "du poing gauche", pied_d: "du pied droit" },
  FF = {
    orbe: {
      feu: ["une orbe de feu", "elle"],
      eau: ["une orbe d'eau", "elle"],
      terre: ["une orbe de terre", "elle"],
      vent: ["une orbe de vent", "elle"],
      foudre: ["une orbe de foudre", "elle"],
    },
    onde: {
      feu: ["une onde de feu", "elle"],
      eau: ["une onde d'eau", "elle"],
      terre: ["une onde de terre", "elle"],
      vent: ["une onde de choc", "elle"],
      foudre: ["une onde de foudre", "elle"],
    },
    projectile: {
      feu: ["une boule de feu", "elle"],
      eau: ["une boule d'eau", "elle"],
      terre: ["un bloc de terre", "il"],
      vent: ["une boule de vent", "elle"],
      foudre: ["une boule de foudre", "elle"],
    },
    souffle: {
      feu: ["un torrent de flammes", "il"],
      eau: ["un jet d'eau", "il"],
      terre: ["une volée de terre", "elle"],
      vent: ["une rafale", "elle"],
      foudre: ["une gerbe d'étincelles", "elle"],
    },
    eclair: {
      feu: ["un trait de feu", "il"],
      eau: ["un trait d'eau", "il"],
      terre: ["un trait de pierre", "il"],
      vent: ["un trait de vent", "il"],
      foudre: ["un éclair", "il"],
    },
  },
  uS = {
    feu: "des gerbes de feu",
    eau: "des pointes de glace",
    terre: "des pics de pierre",
    vent: "des lames de vent",
    foudre: "des arcs de foudre",
  },
  zF = { feu: "un mur de feu", eau: "un mur d'eau", terre: "un mur de terre", vent: "un mur de vent", foudre: "un mur de foudre" },
  BF = (e) => e.replace(/^\p{L}/u, (t) => t.toUpperCase()),
  Is = (e) => (/^[aeiouyéèêâîôûh]/i.test(e) && !/^(?:Han|Hat)/.test(e) ? "d'" + e : e.startsWith("le ") ? "du " + e.slice(3) : "de " + e),
  pS = (e) => e.replace(/^(?:le |l')/, "son ").replace(/^la /, "sa "),
  kF = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"].map((e, t) => (t < 2 ? "deux" : e)),
  fS = 0.35;
function jF(e, { percoit: t = () => !0 } = {}) {
  const { monde: n, persos: r } = e,
    i = n.evenements,
    s = (E) => r.findIndex((A) => A.nom === E),
    a = new Map(),
    o = i.lecteur([
      "action.debut",
      "action.fin",
      "blessure",
      "pouvoir.incantation",
      "pouvoir.lance",
      "pouvoir.touche",
      "pouvoir.interrompu",
      "effet",
      "objet.lance",
      "prise",
      "locomotion.debut",
      "marche.debut",
      "etat.retabli",
      "etat.incapable",
      "duel.fin",
    ]);
  o.lire();
  const l = (E, A) => {
    const D = a.get(E) ?? 0;
    return (a.set(E, D + 1), A[D % A.length]);
  };
  let u = [],
    f = [],
    p = [],
    d = null,
    c = [];
  const h = [null, null],
    g = (E) => r[E].m.lire()[0].p,
    b = () => {
      const E = g(0),
        A = g(1);
      return Math.hypot(E[0] - A[0], E[2] - A[2]);
    },
    M = (E, A, D, v = {}) => {
      const L = { genre: E, j: A, t: D, ...v };
      return (u.push(L), L);
    };
  function y() {
    d ??= { ou: [0, 1].map((E) => g(E).slice()), ecart: b(), course: [!1, !1], marche: [!1, !1] };
    for (const E of o.lire()) {
      const A = E.donnees ?? {},
        D = E.source?.perso ?? E.source?.nom,
        v = s(D),
        L = t(E);
      if (E.type === "duel.fin") {
        M("fin", -1, E.t, { d: A });
        continue;
      }
      if (E.type === "marche.debut") {
        v >= 0 && ((d.marche[v] = !0), A.course && (d.course[v] = !0));
        continue;
      }
      if (E.type === "action.debut") {
        v >= 0 &&
          f.push({
            id: E.id,
            j: v,
            t: E.t,
            type: A.type,
            membre: A.membre,
            vu: L,
            fin: null,
            raison: null,
            touches: [],
            dit: !1,
            tenait: r[v].m.tenu?.objet?.type ?? null,
          });
        continue;
      }
      if (E.type === "action.fin") {
        const w = f.find((R) => R.id === E.cause);
        w && ((w.fin = E.t), (w.raison = A.raison), w.vu === !1 && (w.vu = L));
        continue;
      }
      if (E.type === "pouvoir.incantation") {
        p.push({ incantation: E.id, lance: null, j: v, t: E.t, tech: A, vu: L, touches: [], perdu: !1, coupe: !1, dit: 0 });
        continue;
      }
      if (E.type === "pouvoir.interrompu") {
        const w = p.find((R) => R.incantation === E.cause);
        w && ((w.coupe = !0), (w.t = E.t));
        continue;
      }
      if (E.type === "pouvoir.lance") {
        const w = p.find((R) => R.incantation === E.cause);
        w && ((w.lance = E.id), (w.t = E.t), (w.vu ||= L));
        continue;
      }
      if (E.type === "pouvoir.touche") {
        const w = p.find((R) => R.lance === E.cause);
        w && (w.derniere = E.id);
        continue;
      }
      if (E.type === "effet") {
        if (A.genre === "impact") {
          const w = p.find((R) => R.lance === E.cause);
          w && (w.perdu = !0);
        }
        continue;
      }
      if (E.type === "objet.lance") {
        c.push({ t: E.t, objet: E.cible?.nom, g: f.findLast((w) => w.type === "lancerObjet") ?? null });
        continue;
      }
      if (E.type === "prise") {
        const w = f.findLast((R) => R.j === v && (R.type === "saisie" || R.type === "ramasser"));
        w && (w.prise = { genre: A.genre, partie: E.cible?.partie, objet: E.cible?.nom, t: E.t });
        continue;
      }
      if (E.type === "locomotion.debut") {
        L && ["chute", "releve", "esquive", "baisse"].includes(A.genre) && M(A.genre, v, E.t);
        continue;
      }
      if (E.type === "etat.incapable" || E.type === "etat.retabli") {
        const w = s(E.cible?.nom);
        if (w < 0) continue;
        E.type === "etat.incapable"
          ? (h[w] = A.ko > 0 ? "ko" : A.etourdi >= A.souffle ? "etourdi" : "souffle")
          : L && M("retabli", w, E.t, { mal: h[w] });
        continue;
      }
      E.type === "blessure" && m(E, L);
    }
  }
  function m(E, A) {
    const D = s(E.cible.nom),
      v = E.source.genre === "perso" ? s(E.source.nom) : -1,
      L = {
        t: E.t,
        c: D,
        a: v,
        zone: E.cible.zone,
        degats: E.donnees.degats,
        effet: E.donnees.effet ?? "",
        label: (E.source.label ?? "").replace(/ de \p{L}+$/u, ""),
        vu: A,
      };
    if (!(D < 0)) {
      if (E.donnees.element) {
        const w = p.find((R) => R.derniere === E.cause) ?? p.findLast((R) => R.j === v && R.lance);
        if (w) {
          (w.touches.push(L), (w.vu ||= A));
          return;
        }
      }
      if (v >= 0 && v !== D) {
        const w = /[Mm]ain|bras/.test(L.label),
          R = f.findLast(
            (I) =>
              I.j === v &&
              I.type === "frappe" &&
              (I.fin === null || E.t - I.fin < fS) &&
              (I.membre.startsWith("pied") ? /Pied|Tibia|Cuisse/.test(L.label) : w),
          );
        if (R) {
          (R.touches.push(L), (R.vu ||= A));
          return;
        }
      }
      if (v < 0 && /^(?:Caisse|Tonneau|Rocher|B[âa]ton|Brique|Boule)/.test(L.label)) {
        const w = c.findLast((R) => E.t - R.t < 4 && R.g && (R.objet ?? "").toLowerCase() === L.label.toLowerCase());
        if (w) {
          (w.g.touches.push(L), (w.g.vu ||= A));
          return;
        }
      }
      (A || D === v) && M(v < 0 ? "heurt" : "melee", v, E.t, { B: L });
    }
  }
  function S() {
    const E = [],
      A = { sujet: -1, objet: -1 },
      D = [!1, !1],
      v = (j) => {
        const te = cS[r[j].nom],
          Z = D[j];
        return (
          (D[j] = !0),
          Z && te && (a.get("nom" + j) ?? 0) % 3 === 2 ? (a.set("nom" + j, 0), te) : (a.set("nom" + j, (a.get("nom" + j) ?? 0) + 1), r[j].nom)
        );
      },
      L = (j) => (A.sujet === j ? "il" : v(j)),
      w = (j, te = -1, Z = -1) => {
        j = j.trim();
        const me = E.length - 1;
        if (me >= 0 && /^il /.test(j) && A.sujet === te && A.direct && E[me].length < 62 && !/[,;:]| et /.test(E[me]) && !/[,;:]| et /.test(j)) {
          const B = /^il (?:perd l'équilibre|tombe avant|n'|voulait|cherche)/.test(j);
          ((E[me] = E[me].replace(/[.!…]$/, "") + (B ? ", mais " : " et ") + j.slice(3) + "."), (A.objet = Z));
          return;
        }
        (E.push(BF(j) + (/[.!…]$/.test(j) ? "" : ".")),
          (A.sujet = te),
          (A.objet = Z),
          (A.direct = te >= 0 && ["il ", r[te].nom + " ", cS[r[te].nom] + " "].some((B) => j.toLowerCase().startsWith(B.toLowerCase()))));
      },
      R = (j) => {
        const te = E.length - 1;
        E[te] = E[te].replace(/[.!…]$/, "") + j + ".";
      },
      I = (j) => l("ou" + j.zone, OF[j.zone] ?? ["au corps"]),
      _ = (j) =>
        j < 4
          ? l("v0", ["effleure", "touche à peine"])
          : j < 12
            ? l("v1", ["touche", "atteint"])
            : j < 24
              ? l("v2", ["frappe durement", "cogne"])
              : l("v3", ["percute de plein fouet", "frappe de toute sa force"]),
      P = (j) => (j < 4 ? "effleure" : j < 12 ? l("w1", ["touche", "atteint"]) : j < 24 ? l("w2", ["frappe", "heurte"]) : "frappe de plein fouet"),
      z = (j) => j.find((te) => /K\.O\./.test(te.effet)) ?? j.reduce((te, Z) => (Z.degats > te.degats ? Z : te));
    function x(j) {
      const te = v(j.c),
        Z = j.effet;
      let me = null;
      (/K\.O\./.test(Z)
        ? (me = l("ko", [`${te} s'effondre, inconscient`, `Les yeux ${Is(te)} se ferment : il a perdu connaissance`]))
        : /Paralysé/.test(Z)
          ? (me = l("par", [`Les muscles ${Is(te)} se figent`, `${te} se raidit, incapable de bouger`]))
          : /Souffle coupé/.test(Z)
            ? (me = l("souf", [`${te} se plie, le souffle coupé`, `L'air quitte les poumons ${Is(te)}`]))
            : /Étourdi/.test(Z)
              ? (me = l("etour", [`${te} vacille, étourdi`, `La tête ${Is(te)} tourne`]))
              : /hors d'usage/.test(Z)
                ? (me = `${j.zone.startsWith("bras") ? "Le bras" : "La jambe"} ${Is(te)} ne répond plus`)
                : /Brûlé/.test(Z)
                  ? (me = l("feu", [`Des flammes s'accrochent à ${te}`, `${te} brûle encore`]))
                  : /affaibli/.test(Z) && j.degats > 9 && (me = `${j.zone.startsWith("bras") ? "Le bras" : "La jambe"} ${Is(te)} répond mal`),
        me && w(me, j.c));
    }
    function T(j, te, Z) {
      const me = te[0].c,
        B = [];
      for (const Q of te) {
        const se = B.find((he) => he.zone === Q.zone);
        se ? Q.degats > se.degats && Object.assign(se, Q) : B.push({ ...Q });
      }
      B.sort((Q, se) => se.degats - Q.degats);
      const Y = B[0],
        H = A.objet === me && A.sujet !== me,
        K = _(Y.degats),
        ne = H ? (/^[aeiouhé]/.test(K) ? "l'" + K : "le " + K) : K + " " + v(me);
      (w(`${j} ${ne} ${I(Y)}${B[1] ? ", puis " + I(B[1]) : ""}`, Z, me), x(te.find((Q) => /K\.O\./.test(Q.effet)) ?? Y));
    }
    const O = (j, te) => {
        const Z = UF[j.label]?.[0] ?? "le corps";
        return A.sujet === te ? pS(Z) : Z + " " + Is(v(te));
      },
      N = {
        deplacement(j) {
          const te = 1 - j.j,
            Z = L(j.j);
          j.sens < 0
            ? w(
                j.course
                  ? l("rue", [`${Z} se rue sur ${v(te)}`, `${Z} court vers ${v(te)}`, `${Z} fonce sur ${v(te)}`])
                  : l("app", [`${Z} avance vers ${v(te)}`, `${Z} s'approche ${Is(v(te))}`]),
                j.j,
                te,
              )
            : j.sens > 0
              ? w(l("recul", [`${Z} prend ses distances`, `${Z} s'éloigne`]), j.j)
              : w(j.course ? `${Z} traverse la cour en courant` : `${Z} se déplace`, j.j);
        },
        frappe(j) {
          const te = 1 - j.j;
          if (j.touches.length) {
            T(O(j.touches[0], j.j), j.touches, j.j);
            return;
          }
          if (j.fin === null && ["approche", "debut"].includes(e.actions?.enCours(e.persos[j.j].m)?.phase)) return;
          if (j.fin === null) {
            w(l("arme", [`${L(j.j)} arme un coup ${ag[j.membre] ?? ""}`, `${L(j.j)} prend son élan pour frapper ${ag[j.membre] ?? ""}`]), j.j, te);
            return;
          }
          const Z = ag[j.membre] ?? "";
          j.raison === "incapable"
            ? w(`${L(j.j)} voulait frapper ; son corps ne suit plus`, j.j)
            : j.raison === "desequilibre"
              ? w(`${L(j.j)} ${j.tombe ? "tombe" : "perd l'équilibre"} avant d'avoir frappé`, j.j)
              : j.raison !== "remplacee" &&
                j.raison !== "oubliee" &&
                w(
                  l("manque", [
                    `${L(j.j)} frappe ${Z}, sans toucher`,
                    `${L(j.j)} lance un coup ${Z} qui ne porte pas`,
                    `Le coup ${Is(v(j.j))} se perd dans le vide`,
                  ]),
                  j.j,
                  te,
                );
        },
        saisie(j) {
          const te = 1 - j.j;
          if (j.prise) {
            const Z =
              {
                [Be.main_g]: "par le poignet",
                [Be.main_d]: "par le poignet",
                [Be.avantbras_g]: "par le bras",
                [Be.avantbras_d]: "par le bras",
                [Be.bras_g]: "par le bras",
                [Be.bras_d]: "par le bras",
                [Be.torse]: "au torse",
                [Be.ventre]: "à la taille",
                [Be.bassin]: "à la taille",
              }[j.prise.partie] ?? "";
            w(`${L(j.j)} saisit ${v(te)} ${Z}`, j.j, te);
          } else
            j.fin === null
              ? w(`${L(j.j)} tend la main vers ${v(te)}`, j.j, te)
              : w(
                  l("rate", [`${L(j.j)} cherche une prise et ne referme la main sur rien`, `${L(j.j)} tend la main, mais ${v(te)} lui échappe`]),
                  j.j,
                );
        },
        projeter(j) {
          const te = 1 - j.j;
          j.fin === null || j.raison === "terminee" || j.raison === "reussie"
            ? w(
                l(
                  "proj",
                  [`${L(j.j)} le tire et le projette`, `${L(j.j)} pivote et l'envoie au loin`].map((Z) =>
                    A.objet === te
                      ? Z
                      : Z.replace("le tire et le projette", "tire " + v(te) + " et le projette").replace("l'envoie", "envoie " + v(te)),
                  ),
                ),
                j.j,
                te,
              )
            : w(`${L(j.j)} perd sa prise`, j.j);
        },
        ramasser(j) {
          j.prise
            ? w(`${L(j.j)} ramasse ${q(j.prise.objet)}`, j.j)
            : j.raison === "manquee" && w(`${L(j.j)} n'arrive pas à saisir ce qu'il voulait ramasser`, j.j);
        },
        lancerObjet(j) {
          const te = q(j.tenait, !0);
          if (j.touches.length) {
            const Z = z(j.touches);
            (w(`${L(j.j)} lance ${te}, qui ${_(Z.degats)} ${v(Z.c)} ${I(Z)}`, j.j, Z.c), x(Z));
          } else
            j.fin !== null && !/impossible/.test(j.raison)
              ? w(l("jet", [`${L(j.j)} lance ${te}, sans atteindre personne`, `${L(j.j)} jette ${te}, à côté`]), j.j)
              : j.fin === null && w(`${L(j.j)} s'apprête à lancer ${te}`, j.j);
        },
        garde(j) {
          w(l("garde", [`${L(j.j)} ferme sa garde`, `${L(j.j)} se met en garde`]), j.j);
        },
        sauter(j) {
          j.raison === "manquee" ? w(`${L(j.j)} n'arrive pas à bondir`, j.j) : w(l("saut", [`${L(j.j)} bondit`, `${L(j.j)} saute`]), j.j);
        },
        frapperSol(j) {
          w(`${L(j.j)} frappe le sol ; la poussière se lève`, j.j);
        },
        lacher(j) {
          w(`${L(j.j)} lâche prise`, j.j);
        },
        sort(j) {
          const { element: te, forme: Z, nom: me } = j.tech,
            B = 1 - j.j,
            Y = me ? ` « ${me} » :` : "";
          if (j.coupe) {
            w(`Le sort ${Is(v(j.j))} lui échappe avant d'être prêt`, j.j);
            return;
          }
          if (!j.lance) {
            w(l("conc", [`${L(j.j)} se concentre`, `${L(j.j)} rassemble son énergie`]), j.j);
            return;
          }
          const H = FF[Z]?.[te];
          if (Z === "mur") {
            w(`${L(j.j)} dresse ${zF[te]}`, j.j);
            return;
          }
          if (Z === "bouclier") {
            w(`${L(j.j)} dresse un bouclier devant lui`, j.j);
            return;
          }
          if (Z === "pics") {
            const he = j.touches.length ? z(j.touches) : null,
              Ee = he && `${he.degats < 4 ? "effleurent" : "frappent"} ${v(he.c)} ${I(he)}`;
            (j.dit
              ? he && w(uS[te].replace(/^des /, "les ") + " " + Ee, -1, he.c)
              : w(
                  `${uS[te]} jaillissent du sol${he ? " et " + Ee : j.perdu || n.temps - j.t > 1 ? l("pics", [", sans toucher personne", ", dans le vide"]) : ""}`,
                  -1,
                  he?.c ?? -1,
                ),
              he && x(he));
            return;
          }
          const [K, ne] = H ?? ["un sort", "il"],
            Q = j.touches.length ? z(j.touches) : null,
            se = K.replace(/^une /, "la ")
              .replace(/^un /, "le ")
              .replace(/^l[ea] (?=[aeiouhé])/, "l'");
          if (Q) {
            const he = `${P(Q.degats)} ${v(Q.c)} ${I(Q)}`;
            (j.dit
              ? w(`${se} ${he}`, -1, Q.c)
              : w(
                  `${L(j.j)} ${Y ? "lance" + Y : l("lance" + Z, Z === "souffle" ? ["souffle", "déchaîne"] : ["lance", "envoie"])} ${K}, qui ${he}`,
                  j.j,
                  Q.c,
                ),
              x(Q));
            return;
          }
          (j.dit || w(`${L(j.j)} ${Y ? "lance" + Y : l("lance" + Z, Z === "souffle" ? ["souffle", "déchaîne"] : ["lance", "envoie"])} ${K}`, j.j, B),
            (j.perdu || n.temps - j.t > 1.5) &&
              (j.dit
                ? w(l("loin", ["Le sort s'écrase plus loin", "Le sort n'a touché personne"]))
                : R(l("perdu", [Z === "projectile" ? ` ; ${ne} s'écrase plus loin` : ", sans atteindre personne", ", à côté"]))));
        },
        chute(j) {
          w(l("chute", [`${L(j.j)} tombe`, `${L(j.j)} s'effondre au sol`, `${L(j.j)} roule à terre`]), j.j);
        },
        releve(j) {
          w(l("releve", [`${L(j.j)} se redresse`, `${L(j.j)} se relève`]), j.j);
        },
        esquive(j) {
          w(l("esq", [`${L(j.j)} se jette de côté`, `${L(j.j)} esquive`]), j.j);
        },
        baisse(j) {
          w(`${L(j.j)} se baisse`, j.j);
        },
        retabli(j) {
          w(
            j.mal === "ko"
              ? `${L(j.j)} rouvre les yeux`
              : j.mal === "souffle"
                ? l("air", [`${L(j.j)} reprend son souffle`, `${L(j.j)} respire à nouveau`])
                : l("esprits", [`${L(j.j)} reprend ses esprits`, `${L(j.j)} se ressaisit`]),
            j.j,
          );
        },
        melee(j) {
          T(O(j.B, j.j), [j.B], j.j);
        },
        heurt(j) {
          T(q(j.B.label, !0), [j.B], -1);
        },
        choc(j) {
          const te = [];
          for (const se of j.L) {
            const he = te.find((Ee) => Ee.zone === se.zone);
            he ? se.degats > he.degats && Object.assign(he, se) : te.push({ ...se });
          }
          te.sort((se, he) => he.degats - se.degats);
          const Z = te.filter((se, he) => !he || se.degats >= 4).slice(0, 2),
            me = j.j,
            B = {
              tete: "la tête",
              torse: "le dos",
              ventre: "le flanc",
              bras_g: "le bras gauche",
              bras_d: "le bras droit",
              jambe_g: "la jambe gauche",
              jambe_d: "la jambe droite",
            },
            Y = Z.some((se) => /obstacle/.test(se.label)) ? "la pierre" : "le sol",
            H = Z[0].degats > 12 ? l("dur", [" de plein fouet", " durement"]) : "",
            K = A.sujet === me,
            ne = Z.map((se) => (K ? pS(B[se.zone]) : B[se.zone] + (se === Z.at(-1) ? " " + Is(v(me)) : "")));
          w(`${ne.join(" et ")} ${Z.length > 1 ? "heurtent" : "heurte"} ${Y}${H}`, me);
          const Q = z(j.L);
          /K\.O\.|Étourdi|Souffle/.test(Q.effet) && x(Q);
        },
        repousse(j) {
          w(l("repousse", [`${v(j.j)} recule de ${j.d} mètres sous le choc`, `Le choc repousse ${v(j.j)} de ${j.d} mètres`]), j.j);
        },
        fin(j) {
          const { raison: te, vainqueur: Z, vaincu: me } = j.d;
          w(
            Z
              ? te === "abandon"
                ? `${me} abandonne le combat. ${Z} a gagné`
                : `${me} ne se relèvera pas : le dernier coup ${{ tete: "à la tête", torse: "à la poitrine", ventre: "au ventre" }[j.d.zone] ?? ""} l'a tué. ${Z} a gagné`.replace(
                    / +/g,
                    " ",
                  )
              : "Aucun des deux ne se relève. Le duel s'achève sans vainqueur",
          );
        },
      };
    function q(j, te = !1) {
      const Z = { caisse: "caisse", brique: "brique", tonneau: "tonneau", rocher: "rocher", baton: "bâton", bâton: "bâton", boule: "boule" }[
        (j ?? "").toLowerCase()
      ];
      if (!Z) return te ? "ce qu'il tenait" : "un objet";
      const me = /caisse|brique|boule/.test(Z);
      return (te ? (me ? "la " : "le ") : me ? "une " : "un ") + Z;
    }
    const k = n.temps,
      W = [0, 1].map((j) => u.filter((te) => te.genre === "heurt" && te.B.c === j && /^Chute|obstacle/.test(te.B.label)).map((te) => te.B));
    ((u = u.filter((j) => !(j.genre === "heurt" && /^Chute|obstacle/.test(j.B.label)))),
      W.forEach((j, te) => {
        j.length && M("choc", te, j[0].t, { L: j });
      }));
    const V = [...u.map((j) => ({ t: j.t, f: () => N[j.genre](j), genre: j.genre, j: j.j }))];
    ((u = []),
      (f = f.filter((j) => {
        const te = j,
          Z = { ...j, touches: j.touches.slice() },
          me = te.fin !== null,
          B =
            te.touches.length ||
            (me && (te.type !== "frappe" || k - te.fin >= fS || ["incapable", "desequilibre", "remplacee", "oubliee"].includes(te.raison)));
        return te.type === "esquiver"
          ? !me
          : (te.type === "lancerObjet" && me && !te.touches.length && k - te.fin < 0.6 && c.some((Y) => Y.g === te && k - Y.t < 1.4)) ||
              (!B && !r[te.j].m.debout) ||
              (!B && (te.dit || !["frappe", "saisie", "lancerObjet"].includes(te.type) || k - te.t < 0.05))
            ? !0
            : (te.vu !== !1 &&
                N[te.type] &&
                !(te.type === "sauter" && !me && te.dit) &&
                V.push({
                  t: te.touches[0]?.t ?? te.prise?.t ?? (te.dit ? (te.fin ?? te.t) : te.t),
                  f: () => N[Z.type](Z),
                  genre: te.type,
                  j: te.j,
                  g: Z,
                }),
              te.touches.length && !me ? ((te.touches = []), (te.dit = !0), (te.porte = !0), !0) : (te.porte && me && V.pop(), (te.dit = !0), !B));
      })));
    const oe = [...p, ...f].flatMap((j) => j.touches);
    if (
      ((p = p.filter((j) => {
        const te = j.coupe || (j.lance && (j.touches.length || j.perdu || k - j.t > 1.5));
        if (!te && j.dit === (j.lance ? 2 : 1)) return !0;
        const Z = j.dit,
          me = { ...j, touches: j.touches.slice(), dit: Z === 2 };
        return (
          j.vu !== !1 && V.push({ t: j.t, f: () => N.sort(me), genre: "sort", j: j.j }),
          (j.dit = j.lance ? 2 : 1),
          j.touches.length && j.lance && j.tech.forme === "souffle" && k - j.t < 1.2 ? ((j.touches = []), !0) : !te
        );
      })),
      (c = c.filter((j) => k - j.t < 4)),
      d)
    ) {
      const j = b();
      [0, 1].forEach((te) => {
        const Z = g(te),
          me = d.ou[te],
          B = Math.hypot(Z[0] - me[0], Z[2] - me[2]);
        if (B < 1.2 || !C(te)) return;
        if (!d.marche[te]) {
          const ne = oe.findLast((Q) => Q.c === te);
          ne && B >= 1.5 && V.push({ t: ne.t + 0.02, f: () => N.repousse({ j: te, d: kF[Math.min(9, Math.round(B))] }), genre: "repousse", j: te });
          return;
        }
        if (V.some((ne) => ne.j === te && ["sauter", "esquive"].includes(ne.genre))) return;
        const Y = d.ou[1 - te],
          H = Math.hypot(Z[0] - Y[0], Z[2] - Y[2]) - Math.hypot(me[0] - Y[0], me[2] - Y[2]),
          K = V.filter((ne) => ne.j === te).sort((ne, Q) => ne.t - Q.t)[0];
        V.push({
          t: Math.min(d.t ?? 0, K?.t ?? 1 / 0) - 0.001,
          f: () => N.deplacement({ j: te, course: d.course[te], sens: H < -0.5 * B ? -1 : H > 0.4 * B ? 1 : 0 }),
          genre: "deplacement",
          j: te,
        });
      });
    }
    for (const j of [0, 1]) {
      let te = !1;
      for (const Z of V.filter((me) => me.j === j && ["chute", "releve"].includes(me.genre)).sort((me, B) => me.t - B.t))
        Z.genre === "releve" ? (te = !1) : te ? V.splice(V.indexOf(Z), 1) : (te = !0);
    }
    for (const j of V.filter((te) => te.g?.raison === "desequilibre" && !te.g.touches.length)) {
      const te = V.findIndex((Z) => Z.genre === "chute" && Z.j === j.j && Math.abs(Z.t - j.t) < 0.8);
      te >= 0 && ((j.g.tombe = !0), V.splice(te, 1));
    }
    V.sort((j, te) => j.t - te.t);
    for (const j of V) j.f();
    return (
      (d = {
        ou: [0, 1].map((j) => g(j).slice()),
        ecart: b(),
        course: [0, 1].map((j) => !!r[j].m.marche?.course),
        marche: [0, 1].map((j) => !!r[j].m.marche),
        t: k,
      }),
      E
    );
  }
  const C = (E) => t({ source: { genre: "perso", nom: r[E].nom }, donnees: {}, type: "marche.debut" });
  return {
    ecouter: y,
    raconter() {
      return (y(), S());
    },
    oublier() {
      (o.lire(), (u = []), (f = []), (p = []), (c = []), (d = null));
    },
  };
}

// Les lieux où l'on se bat, choisis à l'accueil
var LIEUX = {
  liste: [
    ["kamikochi", "Kamikochi"],
    ["ginkgos", "Porte des Ginkgos"],
  ],
  retenu() {
    try {
      const v = localStorage.getItem("duel.lieu");
      if (LIEUX.liste.some(([n]) => n === v)) return v;
    } catch {}
    return "kamikochi";
  },
  retenir(v) {
    try {
      localStorage.setItem("duel.lieu", v);
    } catch {}
    return v;
  },
};
