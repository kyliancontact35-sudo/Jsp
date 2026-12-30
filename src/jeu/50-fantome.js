var k1 = 2,
  Lp = qt.length * 7,
  gO = 20261223,
  bO = 0.5,
  MO = 0.9,
  _O = 20,
  yO = 3.5,
  xO = 6,
  vx = new Set([Be.pied_g, Be.pied_d]);
function SO(e, t) {
  const n = e.persos.find((r) => r.nom === t);
  (e.orchestrateur.annuler(t), e.pouvoirs.oublier(n), e.actions.oublier(n.m), n.m.continuerToutDroit());
}
function* EO(e, { intention: t, duree: n = _O, souvenir: r = null }, i) {
  const { monde: s, persos: a } = e,
    o = a.find((T) => T.nom === t.acteur),
    l = a.find((T) => T !== o),
    u = o.m,
    f = u.groupe;
  (SO(e, l.nom), (s.hasard = Si(gO)), r && (l.m.arreter(), l.m.relever(r)));
  const p = s.temps,
    d = { mana: o.mana, endurance: o.endurance },
    c = [],
    h = [],
    g = [],
    b = { t: null },
    M = s.evenements.lecteur(["choc", "prise", "intention.fin", "effet", "pouvoir.touche"]);
  M.lire();
  const y = K0({ type: "intention", donnees: { intention: t } }, e);
  let m = y.resultat ? 0 : null,
    S = y.resultat ?? null,
    C = y.erreurs || [];
  const E = !l.m.marche && !l.m.frein,
    A = u.lire()[0].p;
  let D = 0,
    v = A,
    L = 0,
    w = 0;
  const R = () => {
      const T = e.actions.enCours(u),
        O = u.mouv;
      return O?.genre === "chute"
        ? "Chute"
        : O?.genre === "releve"
          ? "Se relève"
          : O?.genre === "esquive"
            ? "Esquive"
            : O?.genre === "baisse"
              ? "Se baisse"
              : O?.genre === "dash"
                ? O.versCourse
                  ? "Départ"
                  : O.phase === "reception"
                    ? "Réception"
                    : "Dash"
                : O?.plan
                  ? { flexion: "Appel", impulsion: "Saut", mur: "Appui", vol: O.mur?.fait === "appui" ? "Rebond" : "Saut", reception: "Réception" }[
                      O.phase
                    ]
                  : u.marche?.saut
                    ? "Élan"
                    : e.pouvoirs.enCours(o)
                      ? "Incantation"
                      : T
                        ? ({
                            approche: "Approche",
                            armer: "Élan",
                            frapper: T.type === "saisie" ? "Saisie" : "Coup",
                            prendre: "Prise",
                            relever: "Relever",
                            lancer: "Lancer",
                            tirer: "Projection",
                            lacher: "Projection",
                            retour: "Retour",
                            debut: null,
                          }[T.phase] ?? null)
                        : u.marche
                          ? u.marche.course
                            ? "Course"
                            : "Marche"
                          : u.frein?.course
                            ? "Freine"
                            : u.frein?.replacer
                              ? "Reprend pied"
                              : null;
    },
    I = (T) => {
      const O = R(),
        N = h.at(-1);
      if (N && N.fin === null) {
        if (N.nom === O) return;
        N.fin = T;
      }
      O && h.push({ nom: O, debut: T, fin: null });
    },
    _ = (T) => qt[T]?.nom;
  function P(T) {
    for (const O of M.lire()) {
      if (O.type === "intention.fin") {
        O.cause === y.id && m === null && ((m = T), (S = O.donnees.resultat));
        continue;
      }
      if (O.type === "prise") {
        (O.source?.groupe === f || O.source?.nom === o.nom || O.source?.perso === o.nom) &&
          c.push({
            t: T,
            genre: "prise",
            point: u.lire()[Be.main_d].p.slice(),
            avec: O.cible?.genre === "partie" ? l.nom : O.cible?.nom || "objet",
            partie: O.cible?.partie ?? null,
          });
        continue;
      }
      if (O.type === "pouvoir.touche") {
        O.source?.nom === o.nom && c.push({ t: T, genre: "sort", point: [...O.donnees.point], avec: O.cible.nom, partie: O.cible.partie });
        continue;
      }
      if (O.type === "effet") {
        O.donnees.genre === "impact" && c.push({ t: T, genre: "impact", point: [...O.donnees.point], avec: null, partie: null });
        continue;
      }
      const { source: N, cible: q, donnees: k } = O,
        W = N.genre === "partie" && N.groupe === f,
        V = q.genre === "partie" && q.groupe === f;
      if (W === V) continue;
      const oe = W ? N : q,
        j = W ? q : N;
      if (/sol|structure/.test(j.genre) && vx.has(oe.partie)) continue;
      const te = j.genre === "partie" ? l.nom : j.nom || j.genre;
      c.some((Z) => Z.genre === "choc" && Z.avec === te && Z.partie === (j.partie ?? null) && T - Z.t < 0.4) ||
        c.push({ t: T, genre: "choc", point: [...k.point], avec: te, partie: j.partie ?? null, membre: _(oe.partie), vitesse: k.vitesse });
    }
  }
  // quand il tient son sabre en main, à chaque changement
  const lames = [];
  function z() {
    const T = new Float32Array(Lp),
      tient = u.sabre?.etat === "main";
    tient !== (lames.at(-1)?.[1] ?? false) && lames.push([s.temps - p, tient]);
    (u.lire().forEach((O, N) => {
      (T.set(O.p, N * 7), T.set(O.r, N * 7 + 3));
    }),
      i(T));
  }
  (z(), I(0), P(0));
  for (let T = 1; ; T++) {
    s.pas(Or);
    const O = s.temps - p;
    (I(O), P(O));
    const N = u.lire()[0].p;
    ((D += Math.hypot(N[0] - v[0], N[2] - v[2])), (v = N), (L = Math.max(L, N[1] - s.hauteurSol(N[0], N[2]) - 0.97)));
    {
      const k = u.lire();
      w = Math.max(w, Math.min(...[...vx].map((W) => k[W].p[1] - s.hauteurSol(k[W].p[0], k[W].p[2]) - 0.035)));
    }
    b.t === null && !u.debout && (b.t = O);
    let q = !1;
    if (T % k1 === 0) {
      for (const k of e.pouvoirs.actifs)
        if (k.lanceur === o && k.type === "projectile") {
          let W = g.find((V) => V.id === k.lance);
          (W || g.push((W = { id: k.lance, element: k.element, debut: O, points: [] })), W.points.push(...k.pos));
        }
    }
    if (
      ((q = e.pouvoirs.actifs.some((k) => k.lanceur === o && k.type === "projectile")),
      T % k1 === 0 && z(),
      m === null && O >= n && ((S = "trop long"), (m = O)),
      m !== null && O >= MO && O >= m + bO && (!q || O > m + yO) && !e.pouvoirs.enCours(o) && (!u.mouv || O > m + xO))
    )
      break;
    yield;
  }
  const x = s.temps - p;
  for (const T of h) T.fin ??= x;
  return {
    duree: x,
    fin: m,
    resultat: S,
    erreurs: C,
    phases: h.filter((T) => T.fin - T.debut > 0.02),
    contacts: c,
    projectiles: g,
    lames,
    distance: D,
    sommet: L,
    envol: w,
    chute: b.t,
    arrivee: v.slice(),
    adversaireImmobile: E,
    mana: { avant: d.mana, apres: o.mana },
    endurance: { avant: d.endurance, apres: o.endurance },
  };
}
function wO(e, { reserve: t = 2, emettre: n = () => {} } = {}) {
  let r = null,
    i = [],
    s = 0,
    a = [],
    o = [],
    l = null,
    u = null;
  const f = (E) => e.destroy(E.duel.monde.jolt);
  function p() {
    (new Set([...o, ...(l ? [l.M] : [])]).forEach(f), (o = []), (l = null));
  }
  function d(E) {
    (p(), (r = E), (i = []), (a = []), (s = 0), (u = null));
  }
  function c(E) {
    (i.push(...E.commandes), a.push(...(E.empreintes || [])), (s = E.pas));
  }
  function h(E) {
    ((u = E), l?.genre === "essai" && (f(l.M), (l = null)));
  }
  function g() {
    ((u = null), l?.genre === "essai" && (f(l.M), (l = null)));
  }
  function* b(E) {
    const { monde: A } = E.duel;
    for (;;) {
      for (; E.k < i.length && i[E.k].pas === A.nPas;) K0(i[E.k++], E.duel);
      if (A.nPas >= s) return;
      (A.pas(Or), yield);
    }
  }
  const M = (E) => E.duel.monde.nPas === s && E.k === i.length;
  function y(E) {
    const A = new Map(E.duel.journal().empreintes);
    return a.every(([D, v]) => !A.has(D) || A.get(D) === v);
  }
  function m() {
    const { energie: E, cadence: A } = r.config.regles ?? {},
      D = jo(e, {
        ...(E || A ? { regles: { ...(E ? { energie: E } : {}), ...(A ? { cadence: A } : {}) } } : {}),
        arene: r.config.arene,
        noms: r.config.persos.map((v) => v.nom),
        graine: r.graine,
      });
    return (D.enregistreur.suspendre(), { duel: D, k: 0 });
  }
  function S() {
    if (!r) return null;
    if (u) {
      const A = o.findIndex(M);
      if (A >= 0) {
        const D = o.splice(A, 1)[0],
          v = u;
        if (((u = null), !y(D))) return (f(D), n({ type: "erreur", id: v.id, message: "le monde fantôme ne redonne pas la partie réelle" }), S());
        const L = [];
        let w = 0;
        const R = () => {
          if (L.length > w) {
            const I = L.length - w,
              _ = new Float32Array(I * Lp);
            for (let P = 0; P < I; P++) _.set(L[w + P], P * Lp);
            (n({ type: "images", id: v.id, de: w, images: _ }), (w = L.length));
          }
        };
        return {
          genre: "essai",
          M: D,
          g: EO(D.duel, v, (I) => {
            (L.push(I), L.length - w >= 30 && R());
          }),
          fini: (I) => {
            (R(), f(D), n({ type: "fini", id: v.id, bilan: I }));
          },
        };
      }
    }
    const E = o.find((A) => !M(A));
    if (E) return { genre: "rattrapage", M: E, g: b(E), fini() {} };
    if (o.length < t) {
      const A = m();
      return { genre: "reserve", M: A, g: b(A), fini: () => o.push(A) };
    }
    return null;
  }
  function C(E, A = () => performance.now()) {
    const D = A() + E;
    for (; A() < D;) {
      if (((l ??= S()), !l)) return !1;
      const { done: v, value: L } = l.g.next();
      if (v) {
        const w = l;
        ((l = null), w.fini(L));
      }
    }
    return !0;
  }
  return {
    commencer: d,
    suivre: c,
    essayer: h,
    oublier: g,
    avancer: C,
    vider: p,
    etat: () => ({ prets: o.filter(M).length, mondes: o.length + (l ? 1 : 0), travail: l?.genre ?? null, pas: s, attente: !!u }),
  };
}
var Rs = new Float64Array(1),
  Fc = new Int32Array(Rs.buffer),
  j1 = new Uint32Array(Rs.buffer),
  Ra = (e) => ((Rs[0] = e), Fc[1]),
  nl = (e, t) => ((Fc[1] = e), (j1[0] = t), Rs[0]),
  rl = (e) => ((Rs[0] = e), (j1[0] = 0), Rs[0]),
  gx = -0.16666666666666632,
  AO = 0.00833333333332249,
  TO = -0.0001984126982985795,
  PO = 27557313707070068e-22,
  RO = -25050760253406863e-24,
  CO = 158969099521155e-24,
  LO = 0.0416666666666666,
  IO = -0.001388888888887411,
  DO = 2480158728947673e-20,
  NO = -27557314351390663e-23,
  OO = 2087572321298175e-24,
  UO = -11359647557788195e-27;
function Ip(e, t, n) {
  const r = e * e,
    i = r * e,
    s = AO + r * (TO + r * (PO + r * (RO + r * CO)));
  return n ? e - (r * (0.5 * t - i * s) - t - i * gx) : e + i * (gx + r * s);
}
function bh(e, t) {
  const n = Ra(e) & 2147483647,
    r = e * e,
    i = r * (LO + r * (IO + r * (DO + r * (NO + r * (OO + r * UO)))));
  if (n < 1044381696) return 1;
  if (n < 1070805811) return 1 - (0.5 * r - (r * i - e * t));
  const s = n > 1072234496 ? 0.28125 : nl(n - 2097152, 0),
    a = 0.5 * r - s;
  return 1 - s - (a - (r * i - e * t));
}
var FO = 0.6366197723675814,
  zO = 1.5707963267341256,
  BO = 6077100506506192e-26,
  kO = 6077100506303966e-26,
  jO = 20222662487959506e-37,
  GO = 20222662487111665e-37,
  qO = 84784276603689e-45,
  Cs = 0,
  zc = 0;
function G1(e) {
  const t = Math.abs(e);
  if (t <= 0.7853981633974483) return ((Cs = e), (zc = 0), 0);
  if (t > 823549) return ((e %= 6.283185307179586), G1(e));
  const n = Math.floor(t * FO + 0.5),
    r = (Ra(t) >> 20) & 2047;
  let i = t - n * zO,
    s = n * BO;
  if (((Cs = i - s), r - ((Ra(Cs) >> 20) & 2047) > 16)) {
    let a = i;
    ((s = n * kO),
      (i = a - s),
      (s = n * jO - (a - i - s)),
      (Cs = i - s),
      r - ((Ra(Cs) >> 20) & 2047) > 49 && ((a = i), (s = n * GO), (i = a - s), (s = n * qO - (a - i - s)), (Cs = i - s)));
  }
  return ((zc = i - Cs - s), e < 0 ? ((Cs = -Cs), (zc = -zc), -n) : n);
}
function VO(e) {
  if (((e = +e), e - e !== 0)) return NaN;
  if (Math.abs(e) <= 0.7853981633974483) return Math.abs(e) < 7450580596923828e-24 ? e : Ip(e, 0, !1);
  const t = G1(e) & 3,
    n = Cs,
    r = zc;
  return t === 0 ? Ip(n, r, !0) : t === 1 ? bh(n, r) : t === 2 ? -Ip(n, r, !0) : -bh(n, r);
}
function HO(e) {
  if (((e = +e), e - e !== 0)) return NaN;
  const t = G1(e) & 3,
    n = Cs,
    r = zc;
  return t === 0 ? bh(n, r) : t === 1 ? -Ip(n, r, !0) : t === 2 ? -bh(n, r) : Ip(n, r, !0);
}
var q1 = [0.4636476090008061, 0.7853981633974483, 0.982793723247329, 1.5707963267948966],
  V1 = [22698777452961687e-33, 3061616997868383e-32, 13903311031230998e-33, 6123233995736766e-32],
  XO = 0.3333333333333293,
  WO = -0.19999999999876483,
  $O = 0.14285714272503466,
  YO = -0.11111110405462356,
  ZO = 0.09090887133436507,
  JO = -0.0769187620504483,
  QO = 0.06661073137387531,
  KO = -0.058335701337905735,
  e8 = 0.049768779946159324,
  t8 = -0.036531572744216916,
  n8 = 0.016285820115365782;
function bx(e) {
  if (((e = +e), e !== e)) return NaN;
  const t = Math.abs(e);
  if (t >= 7378697629483821e4) return e > 0 ? q1[3] + V1[3] : -q1[3] - V1[3];
  let n = -1,
    r = e;
  if (t >= 0.4375)
    t < 1.1875
      ? t < 0.6875
        ? ((n = 0), (r = (2 * t - 1) / (2 + t)))
        : ((n = 1), (r = (t - 1) / (t + 1)))
      : t < 2.4375
        ? ((n = 2), (r = (t - 1.5) / (1 + 1.5 * t)))
        : ((n = 3), (r = -1 / t));
  else if (t < 1862645149230957e-24) return e;
  const i = r * r,
    s = i * i,
    a = i * (XO + s * ($O + s * (ZO + s * (QO + s * (e8 + s * n8))))),
    o = s * (WO + s * (YO + s * (JO + s * (KO + s * t8))));
  if (n < 0) return r - r * (a + o);
  const l = q1[n] - (r * (a + o) - V1[n] - r);
  return e < 0 ? -l : l;
}
var go = 3.141592653589793,
  H1 = 12246467991473532e-32,
  il = 1.5707963267948966,
  Mh = 6123233995736766e-32,
  Mx = 0.7853981633974483,
  X1 = (e) => e < 0 || Object.is(e, -0);
function r8(e, t) {
  if (((e = +e), (t = +t), t !== t || e !== e)) return NaN;
  const n = X1(t),
    r = X1(e);
  if (e === 0) return n ? (r ? -go : go) : e;
  if (t === 0) return r ? -il : il;
  const i = t - t !== 0,
    s = e - e !== 0;
  if (i) return s ? (n ? 3 * Mx : Mx) * (r ? -1 : 1) : n ? (r ? -go : go) : r ? -0 : 0;
  if (s) return r ? -il : il;
  const a = ((Ra(e) & 2147483647) - (Ra(t) & 2147483647)) >> 20,
    o = a > 60 ? il + 0.5 * H1 : n && a < -60 ? 0 : bx(Math.abs(e / t));
  return n ? (r ? o - H1 - go : go - (o - H1)) : r ? -o : o;
}
var i8 = 0.16666666666666666,
  s8 = -0.3255658186224009,
  a8 = 0.20121253213486293,
  o8 = -0.04005553450067941,
  l8 = 0.0007915349942898145,
  c8 = 3479331075960212e-20,
  u8 = -2.403394911734414,
  p8 = 2.0209457602335057,
  f8 = -0.6882839716054533,
  d8 = 0.07703815055590194,
  W1 = (e) => (e * (i8 + e * (s8 + e * (a8 + e * (o8 + e * (l8 + e * c8)))))) / (1 + e * (u8 + e * (p8 + e * (f8 + e * d8))));
function h8(e) {
  e = +e;
  const t = Math.abs(e);
  if (!(t <= 1)) return NaN;
  if (t === 1) return e > 0 ? 0 : go + 2 * Mh;
  if (t < 0.5) return t < 6938893903907228e-33 ? il + Mh : il - (e - (Mh - e * W1(e * e)));
  if (e < 0) {
    const a = (1 + e) * 0.5,
      o = Math.sqrt(a),
      l = W1(a) * o - Mh;
    return go - 2 * (o + l);
  }
  const n = (1 - e) * 0.5,
    r = Math.sqrt(n),
    i = rl(r),
    s = (n - i * i) / (r + i);
  return 2 * (i + (W1(n) * r + s));
}
var Bc = 0.6931471803691238,
  kc = 19082149292705877e-26,
  m8 = 1.4426950408889634,
  _x = 0.16666666666666602,
  yx = -0.0027777777777015593,
  xx = 6613756321437934e-20,
  Sx = -16533902205465252e-22,
  Ex = 41381367970572385e-24;
function wx(e) {
  if (((e = +e), e !== e)) return NaN;
  if (e > 709.782712893384) return 1 / 0;
  if (e < -745.1332191019411) return 0;
  const t = Math.abs(e);
  let n = 0,
    r = 0,
    i = 0,
    s = e;
  if (t > 0.34657359027997264)
    (t < 1.0397207708399179
      ? ((n = e < 0 ? -1 : 1), (r = e - n * Bc), (i = n * kc))
      : ((n = Math.trunc(m8 * e + (e < 0 ? -0.5 : 0.5))), (r = e - n * Bc), (i = n * kc)),
      (s = r - i));
  else if (t < 3725290298461914e-24) return 1 + e;
  const a = s * s,
    o = s - a * (_x + a * (yx + a * (xx + a * (Sx + a * Ex))));
  if (!n) return 1 - ((s * o) / (o - 2) - s);
  const l = 1 - (i - (s * o) / (2 - o) - r);
  return n >= -1021
    ? n === 1024
      ? l * 2 * 898846567431158e293
      : l * nl((n + 1023) << 20, 0)
    : l * nl((n + 1e3 + 1023) << 20, 0) * 9332636185032189e-317;
}
var v8 = 0.6666666666666735,
  g8 = 0.3999999999940942,
  b8 = 0.2857142874366239,
  M8 = 0.22222198432149784,
  _8 = 0.1818357216161805,
  y8 = 0.15313837699209373,
  x8 = 0.14798198605116586;
function Ax(e) {
  if (((e = +e), e === 0)) return -1 / 0;
  if (!(e > 0)) return NaN;
  if (e === 1 / 0) return e;
  let t = 0;
  (e < 22250738585072014e-324 && ((t = -54), (e *= 0x40000000000000)), (Rs[0] = e));
  let n = Fc[1];
  const r = j1[0];
  ((t += (n >> 20) - 1023), (n &= 1048575));
  const i = (n + 614244) & 1048576;
  ((e = nl(n | (i ^ 1072693248), r)), (t += i >> 20));
  const s = e - 1;
  if ((1048575 & (2 + n)) < 3) {
    if (s === 0) return t ? t * Bc + t * kc : 0;
    const p = s * s * (0.5 - 0.3333333333333333 * s);
    return t ? t * Bc - (p - t * kc - s) : s - p;
  }
  const a = s / (2 + s),
    o = a * a,
    l = o * o,
    u = l * (g8 + l * (M8 + l * y8)) + o * (v8 + l * (b8 + l * (_8 + l * x8))),
    f = 0.5 * s * s;
  return ((n - 398458) | (440401 - n)) > 0
    ? t
      ? t * Bc - (f - (a * (f + u) + t * kc) - s)
      : s - (f - a * (f + u))
    : t
      ? t * Bc - (a * (s - u) - t * kc - s)
      : s - a * (s - u);
}
var S8 = 0.5999999999999946,
  E8 = 0.4285714285785502,
  w8 = 0.33333332981837743,
  A8 = 0.272728123808534,
  T8 = 0.23066074577556175,
  P8 = 0.20697501780033842,
  R8 = 0.6931471805599453,
  C8 = 0.6931471824645996,
  L8 = -1904654299957768e-24,
  I8 = 0.9617966939259756,
  D8 = 0.9617967009544373,
  N8 = -7028461650952758e-24,
  Tx = [0, 0.5849624872207642],
  O8 = [0, 1350039202129749e-23],
  $1 = [1, 1.5];
function Px(e, t) {
  if (((e = +e), (t = +t), t === 0)) return 1;
  if (e !== e || t !== t) return NaN;
  if (t === 1) return e;
  if (t === 2) return e * e;
  if (t === 0.5 && e >= 0) return Math.sqrt(e);
  if (t === -1) return 1 / e;
  const n = Number.isInteger(t),
    r = n && Math.abs(t % 2) === 1,
    i = X1(e) && r ? -1 : 1;
  let s = Math.abs(e);
  if (t - t !== 0) return s === 1 ? NaN : s > 1 == t > 0 ? 1 / 0 : 0;
  if (s === 0 || s === 1 / 0 || s === 1) return e < 0 && !n && s === 1 ? NaN : i * (t < 0 ? 1 / s : s);
  if (e < 0 && !n) return NaN;
  if (Math.abs(t) > 2147483648) return i * wx(t * Ax(s));
  let a = 0,
    o = Ra(s);
  (o < 1048576 && ((s *= 9007199254740992), (a -= 53), (o = Ra(s))), (a += (o >> 20) - 1023));
  let l = o & 1048575,
    u;
  ((o = l | 1072693248), l <= 235662 ? (u = 0) : l < 767610 ? (u = 1) : ((u = 0), (a += 1), (o -= 1048576)), (Rs[0] = s), (Fc[1] = o), (s = Rs[0]));
  let f = s - $1[u],
    p = 1 / (s + $1[u]);
  const d = f * p,
    c = rl(d);
  let h = nl(((o >> 1) | 536870912) + 524288 + (u << 18), 0),
    g = s - (h - $1[u]);
  const b = p * (f - c * h - c * g);
  let M = d * d,
    y = M * M * (S8 + M * (E8 + M * (w8 + M * (A8 + M * (T8 + M * P8)))));
  ((y += b * (c + d)), (M = c * c), (h = rl(3 + M + y)), (g = y - (h - 3 - M)), (f = c * h), (p = b * h + g * d));
  let m = rl(f + p),
    S = p - (m - f);
  const C = D8 * m,
    E = N8 * m + S * I8 + O8[u],
    A = rl(C + E + Tx[u] + a),
    D = E - (A - a - Tx[u] - C),
    v = rl(t);
  ((S = (t - v) * A + t * D), (m = v * A));
  let L = S + m;
  if (L >= 1024) return L > 1024 || S + 8008566259537294e-32 > L - m ? i * (1 / 0) : i * Px(s, t);
  if (L <= -1075) return i * 0;
  l = Ra(L);
  const w = l & 2147483647;
  if (((u = (w >> 20) - 1023), (a = 0), w > 1071644672)) {
    ((a = l + (1048576 >> (u + 1))), (u = ((a & 2147483647) >> 20) - 1023));
    const z = nl(a & ~(1048575 >> u), 0);
    ((a = ((a & 1048575) | 1048576) >> (20 - u)), l < 0 && (a = -a), (m -= z));
  }
  let R = rl(S + m);
  ((f = R * C8), (p = (S - (R - m)) * R8 + R * L8), (L = f + p));
  const I = p - (L - f);
  R = L * L;
  const _ = L - R * (_x + R * (yx + R * (xx + R * (Sx + R * Ex))));
  ((L = 1 - ((L * _) / (_ - 2) - (I + L * I) - L)), (Rs[0] = L));
  const P = Fc[1] + (a << 20);
  return P >> 20 > 0 ? ((Fc[1] = P), i * Rs[0]) : i * L * nl((a + 1e3 + 1023) << 20, 0) * 9332636185032189e-317;
}
function U8(...e) {
  let t = 0,
    n = !1;
  for (let s = 0; s < e.length; s++) {
    const a = Math.abs(+e[s]);
    if (a === 1 / 0) return 1 / 0;
    a !== a ? (n = !0) : a > t && (t = a);
  }
  if (n) return NaN;
  if (t === 0) return 0;
  let r = 0,
    i = 0;
  for (let s = 0; s < e.length; s++) {
    const a = +e[s] / t,
      o = a * a - i,
      l = r + o;
    ((i = l - r - o), (r = l));
  }
  return Math.sqrt(r) * t;
}
var Rx = { sin: VO, cos: HO, acos: h8, atan: bx, atan2: r8, exp: wx, log: Ax, pow: Px, hypot: U8 },
  F8 = Object.fromEntries(Object.keys(Rx).map((e) => [e, Math[e]])),
  Cx = !1;
function Y1(e = !0) {
  ((Cx = e), Object.assign(Math, e ? Rx : F8));
}
var z8 = () => Cx,
  B8 = 15e3,
  k8 = 4,
  j8 = k1 * Or;
function G8(e, t, { adresseJolt: n, reserve: r = 2, fil: i = !0, noter: s = () => {} } = {}) {
  let a = 0,
    o = 0,
    l = 0,
    u = null,
    f = null,
    p = null,
    d = null,
    c = "démarrage";
  const h = [],
    g = e.journal(),
    b = { graine: g.graine, config: g.config };
  function M(E) {
    if (E.type === "pret") {
      ((c = "fil séparé"), clearTimeout(d));
      return;
    }
    if (E.type === "panne") {
      S(E.message);
      return;
    }
    if (!(!u || E.id !== u.id))
      if (E.type === "images") for (let A = 0; A < E.images.length; A += Lp) u.images.push(E.images.subarray(A, A + Lp));
      else E.type === "fini" ? (u.bilan = E.bilan) : E.type === "erreur" && (u.erreur = E.message);
  }
  const y = (E) => {
      p ? m(E) : f?.postMessage(E);
    },
    m = (E) => {
      E.type === "partie"
        ? p.commencer(E.partie)
        : E.type === "suite"
          ? p.suivre(E.suite)
          : E.type === "essai"
            ? p.essayer(E)
            : E.type === "oublier" && p.oublier();
    };
  function S(E) {
    p ||
      c === "fermé" ||
      (clearTimeout(d),
      f?.terminate(),
      (f = null),
      (c = "page"),
      (p = wO(t, { reserve: 1, emettre: M })),
      (a = o = 0),
      y({ type: "partie", partie: b }),
      C(),
      u && !u.bilan && ((u.images.length = 0), y({ type: "essai", id: u.id, intention: u.intention, souvenir: u.souvenir })),
      E && s("Fantôme calculé dans la page (" + E + ")."));
  }
  function C() {
    const E = e.suite(a, o);
    ((a += E.commandes.length), (o += E.empreintes.length), y({ type: "suite", suite: E }));
  }
  if (i && self.Worker)
    try {
      ((f = fA()),
        (f.onmessage = (E) => M(E.data)),
        (f.onerror = (E) => {
          (E.preventDefault?.(), S(E.message || "fil séparé refusé"));
        }),
        (d = setTimeout(() => {
          c === "démarrage" && S("fil séparé trop lent à démarrer");
        }, B8)),
        f.postMessage({ type: "depart", jolt: n, reserve: r, commun: z8() }),
        y({ type: "partie", partie: b }));
    } catch (E) {
      S(E.message);
    }
  else S("");
  return {
    suivre: C,
    demander(E, A = null) {
      return (
        C(),
        (u = { id: ++l, intention: E, souvenir: A, images: [], bilan: null, erreur: null }),
        y({ type: "essai", id: l, intention: E, souvenir: A }),
        u
      );
    },
    oublier() {
      u && ((u = null), y({ type: "oublier" }));
    },
    avancer() {
      p?.avancer(k8);
    },
    fermer() {
      (clearTimeout(d), f && ((f.onmessage = f.onerror = null), f.terminate(), (f = null)), p?.vider(), (p = null), (u = null), (c = "fermé"));
    },
    get essai() {
      return u;
    },
    get mode() {
      return c;
    },
  };
}
var q8 = 0.22,
  V8 = 0.8,
  H8 = 20;
