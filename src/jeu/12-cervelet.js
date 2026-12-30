// ─────────────────────────────────────────────────────────────────────────────
// Le cervelet : il prépare un geste entier avant de le faire, comme on le fait soi-même.
//
// Une « partition » est une suite d'étapes : la pose à atteindre, en combien de temps,
// et si le corps est en l'air. À partir de là, il calcule une trajectoire complète :
//   · les articulations passent d'une pose à l'autre sans à-coup (Hermite sur les rotations) ;
//   · le mouvement part du bassin et arrive aux extrémités avec un léger retard, comme un fouet ;
//   · au sol, l'appui ne glisse pas : pied, main ou dos roulent sur leur point de contact ;
//   · en l'air, le centre de gravité suit une vraie parabole et le corps tourne autour de lui ;
//   · le regard reste sur l'adversaire et le corps se penche pour garder son aplomb ;
//   · un coup vise vraiment sa cible (le bras ou la jambe est résolu pour l'atteindre).
// Ensuite le corps physique est mené le long de cette trajectoire par ses vitesses : il garde sa
// masse, il cogne, il est arrêté par un obstacle, et un choc assez fort lui fait perdre le geste.
// ─────────────────────────────────────────────────────────────────────────────
var CV = {
  pas: 1 / 120,
  g: 9.81,
  retards: { torse: 0.012, tete: 0.02, bras: 0.018, avantbras: 0.036, main: 0.055, tibia: 0.016, pied: 0.032 },
  contact: 0.02,
  penche: 0.2,
  ecartMax: 0.42,
  degatsMax: 9,
  lisse: 4,
};
var cvBorne = (x, a, b) => Math.max(a, Math.min(b, x)),
  cvPlus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  cvMoins = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  cvFois = (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  cvScal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cvCroix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  cvNorme = (a) => Math.sqrt(cvScal(a, a)),
  cvUnite = (a) => cvFois(a, 1 / (cvNorme(a) || 1)),
  cvLog = (q) => U.versVecteur(q[3] < 0 ? [-q[0], -q[1], -q[2], -q[3]] : q),
  cvExp = (w) => {
    const n = cvNorme(w);
    return n < 1e-8 ? [0, 0, 0, 1] : U.axeAngle(cvFois(w, 1 / n), n);
  },
  cvRad = Math.PI / 180,
  cvAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a)),
  // rotation la plus courte qui mène la direction a sur la direction b
  cvVers = (a, b) => {
    const c = cvCroix(a, b),
      n = cvNorme(c),
      d = cvScal(a, b);
    if (n < 1e-7) return d > 0 ? [0, 0, 0, 1] : U.axeAngle(Math.abs(a[0]) < 0.8 ? cvUnite(cvCroix(a, [1, 0, 0])) : cvUnite(cvCroix(a, [0, 0, 1])), Math.PI);
    return U.axeAngle(cvFois(c, 1 / n), Math.atan2(n, d));
  };

// Position de chaque segment quand on connaît celle du bassin et les angles
function cvCorps(os, loc, racine) {
  const s = [];
  for (let i = 0; i < os.length; i++) {
    if (i === 0) {
      s.push({ p: racine.slice(), r: loc[0] });
      continue;
    }
    const o = os[i],
      par = s[o.iParent],
      j = cvPlus(par.p, U.tourner(par.r, cvMoins(o.art.point, os[o.iParent].centre))),
      r = U.mul(par.r, loc[i]);
    s.push({ p: cvPlus(j, U.tourner(r, cvMoins(o.centre, o.art.point))), r });
  }
  return s;
}
function cvCentre(os, s) {
  const c = [0, 0, 0];
  let m = 0;
  for (let i = 0; i < os.length; i++) {
    m += os[i].masse;
    for (let k = 0; k < 3; k++) c[k] += s[i].p[k] * os[i].masse;
  }
  return cvFois(c, 1 / m);
}
// Point le plus bas d'un segment
function cvBas(forme, e) {
  if (forme.type === "sphere") return [e.p[0], e.p[1] - forme.r, e.p[2]];
  if (forme.type === "capsule") {
    const a = U.tourner(e.r, [0, forme.h, 0]),
      k = Math.abs(a[1]) < 0.012 ? 0 : -Math.sign(a[1]);
    return [e.p[0] + a[0] * k, e.p[1] + a[1] * k - forme.r, e.p[2] + a[2] * k];
  }
  const coins = [];
  let bas = 1e9;
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      for (const z of [-1, 1]) {
        const c = cvPlus(e.p, U.tourner(e.r, [x * forme.t[0], y * forme.t[1], z * forme.t[2]]));
        ((bas = Math.min(bas, c[1])), coins.push(c));
      }
  const l = coins.filter((c) => c[1] < bas + 0.012);
  return [l.reduce((t, c) => t + c[0], 0) / l.length, bas, l.reduce((t, c) => t + c[2], 0) / l.length];
}

// Un bras ou une jambe qui va chercher un point : le coude ou le genou règle la distance, l'épaule ou la hanche la direction
var cvChaine = (membre) => {
  const [quoi, c] = membre.split("_");
  return quoi === "main" ? ["bras_" + c, "avantbras_" + c, "main_" + c] : quoi === "genou" ? ["cuisse_" + c, "tibia_" + c, null] : ["cuisse_" + c, "tibia_" + c, "pied_" + c];
};
function cvAtteindre(os, loc, racine, membre, but, { doux = 1, garde = 0.985 } = {}) {
  const [a, b, c] = cvChaine(membre).map((n) => (n ? Be[n] : -1)),
    jambe = !membre.startsWith("main"),
    signe = jambe ? 1 : -1,
    s = cvCorps(os, loc, racine),
    par = os[a].iParent,
    S = cvPlus(s[par].p, U.tourner(s[par].r, cvMoins(os[a].art.point, os[par].centre))),
    la = cvNorme(cvMoins(os[b].art.point, os[a].art.point)),
    lb = c >= 0 ? cvNorme(cvMoins(os[c].art.point, os[b].art.point)) + (jambe ? 0.02 : 0.05) : 0.03,
    d = cvBorne(cvNorme(cvMoins(but, S)), Math.abs(la - lb) + 0.03, (la + lb) * garde),
    pli = Math.PI - Math.acos(cvBorne((la * la + lb * lb - d * d) / (2 * la * lb), -1, 1)),
    n = loc.map((q) => q.slice());
  n[b] = Ii(os[b], U.axeAngle([1, 0, 0], signe * pli));
  for (let k = 0; k < 2; k++) {
    const t = cvCorps(os, n, racine),
      bout =
        c >= 0
          ? cvPlus(t[b].p, U.tourner(t[b].r, cvPlus(cvMoins(os[c].art.point, os[b].centre), [0, jambe ? -0.02 : -0.05, 0])))
          : cvPlus(t[b].p, U.tourner(t[b].r, cvMoins(os[b].art.point, os[b].centre))),
      q = cvVers(cvUnite(cvMoins(bout, S)), cvUnite(cvMoins(but, S)));
    n[a] = Ii(os[a], U.mul(U.inv(t[par].r), U.mul(q, t[a].r)));
  }
  if (doux < 1) for (const i of [a, b]) n[i] = U.mul(loc[i], cvExp(cvFois(cvLog(U.mul(U.inv(loc[i]), n[i])), doux)));
  return n;
}

// La semelle cherche le sol : la cheville se règle toute seule en approchant de l'appui
function cvSemelles(os, l, s, sol, plat) {
  let change = false;
  for (const c of ["g", "d"]) {
    const i = Be["pied_" + c],
      e = s[i],
      haut = U.tourner(e.r, [0, 1, 0]),
      h = e.p[1] - sol(e.p[0], e.p[2]) - 0.035,
      w = plat[c] * cvBorne((haut[1] + 0.25) / 0.4, 0, 1) * cvBorne(1.25 - h / 0.16, 0, 1);
    if (w < 0.01 || haut[1] > 0.9995) continue;
    const q = U.mul(cvExp(cvFois(cvLog(cvVers(haut, [0, 1, 0])), w * w * (3 - 2 * w))), e.r);
    ((l[i] = Ii(os[i], U.mul(U.inv(s[os[i].iParent].r), q))), (change = true));
  }
  return change;
}

// Interpolation d'un angle ou d'une distance, sans dépasser les valeurs demandées
function cvScalaire(T, V, arrets) {
  const n = T.length,
    m = new Array(n).fill(0),
    pente = [];
  for (let i = 0; i < n - 1; i++) pente.push((V[i + 1] - V[i]) / (T[i + 1] - T[i]));
  for (let i = 1; i < n - 1; i++) if (!arrets[i] && pente[i - 1] * pente[i] > 0) m[i] = (2 * pente[i - 1] * pente[i]) / (pente[i - 1] + pente[i]);
  return (t) => {
    let i = 0;
    for (; i < n - 2 && t > T[i + 1]; ) i++;
    const h = T[i + 1] - T[i],
      s = cvBorne((t - T[i]) / h, 0, 1),
      s2 = s * s,
      s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * V[i] + (s3 - 2 * s2 + s) * h * m[i] + (3 * s2 - 2 * s3) * V[i + 1] + (s3 - s2) * h * m[i + 1];
  };
}
// Interpolation d'une articulation : on passe par les poses sans s'y arrêter, sauf si l'étape le demande
function cvRotation(T, Q, arrets, w0) {
  const n = T.length,
    d = [],
    m = Q.map(() => [0, 0, 0]);
  for (let i = 0; i < n - 1; i++) d.push(cvLog(U.mul(U.inv(Q[i]), Q[i + 1])));
  for (let i = 1; i < n - 1; i++) {
    if (arrets[i]) continue;
    const a = T[i] - T[i - 1],
      b = T[i + 1] - T[i];
    for (let k = 0; k < 3; k++) {
      const p = d[i - 1][k] / a,
        q = d[i][k] / b;
      m[i][k] = p * q > 0 ? cvBorne((p * b + q * a) / (a + b), -2.5 * Math.min(Math.abs(p), Math.abs(q)), 2.5 * Math.min(Math.abs(p), Math.abs(q))) : 0;
    }
  }
  w0 && (m[0] = w0.map((x) => cvBorne(x, -8, 8)));
  return (t) => {
    let i = 0;
    for (; i < n - 2 && t > T[i + 1]; ) i++;
    const h = T[i + 1] - T[i],
      s = cvBorne((t - T[i]) / h, 0, 1),
      s2 = s * s,
      s3 = s2 * s,
      w = [0, 1, 2].map((k) => (s3 - 2 * s2 + s) * h * m[i][k] + (3 * s2 - 2 * s3) * d[i][k] + (s3 - s2) * h * m[i + 1][k]);
    return U.mul(Q[i], cvExp(w));
  };
}

// Jusqu'où peut-on aller tout droit sans rentrer dans un mur ?
function cvLibre(monde, p, dir, dist, haut = 0.6) {
  let l = dist;
  if (dist < 0.05) return dist;
  for (const y of [0.45, 1.25]) {
    const h = p[1] - 0.95 + y + haut * 0,
      f = monde.rayon?.([p[0], h, p[2]], [p[0] + dir[0] * (dist + 0.55), h, p[2] + dir[1] * (dist + 0.55)]);
    f != null && (l = Math.min(l, Math.max(0, f * (dist + 0.55) - 0.55)));
  }
  const demi = (monde.demiArene ?? 12) - 0.9;
  for (; l > 0.1 && Math.max(Math.abs(p[0] + dir[0] * l), Math.abs(p[2] + dir[1] * l)) > demi; ) l -= 0.1;
  return Math.max(0, l);
}

// ── Préparer : de la partition à la trajectoire ──────────────────────────────
function cvPreparer(m, partition, { adv = null, vite = 1, enchaine = false, ampleur = 1, repere = null } = {}) {
  const os = m.os ?? qt,
    monde = m.K.monde,
    depart = m.lire(),
    Rinv = repere ? U.inv(repere.q) : null,
    versRepere = (e) => (repere ? { p: U.tourner(Rinv, cvMoins(e.p, repere.o)), r: U.mul(Rinv, e.r) } : e),
    etat = depart.map(versRepere),
    loc0 = etat.map((e, i) => (i === 0 ? e.r.slice() : U.mul(U.inv(etat[os[i].iParent].r), e.r))),
    cap0 = (() => {
      const f = U.tourner(etat[0].r, [0, 0, 1]),
        h = U.tourner(etat[0].r, [0, 1, 0]);
      return Math.abs(f[1]) < 0.8 ? Math.atan2(f[0], f[2]) : Math.atan2(-h[0] * Math.sign(f[1]), -h[2] * Math.sign(f[1]));
    })(),
    salto0 = partition.salto0 ?? 0,
    redresse = U.mul(U.inv(U.mul(U.axeAngle([0, 1, 0], cap0), U.axeAngle([1, 0, 0], salto0 * cvRad))), etat[0].r),
    tenue = m.tenueRepos ?? { loc: m.pose.map((q, i) => (i ? q.slice() : [0, 0, 0, 1])), penche: [0, 0, 0, 1] },
    etapes = partition.etapes.map((e) => ({ ...e }));
  if (!enchaine && partition.retour !== false)
    etapes.push({ nom: "se remettre", d: typeof partition.retour == "number" ? partition.retour : 0.38, repos: true, arret: true });
  const armeEnMain = !!m.sabre && !partition.sansArme && (m.sabre.etat === "main" || !!partition.versSabre);

  // où est l'adversaire, et faut-il lui faire face ?
  const cible = adv ? adv.lire().map(versRepere) : null,
    versLui = cible ? Math.atan2(cible[0].p[0] - etat[0].p[0], cible[0].p[2] - etat[0].p[2]) : cap0,
    ecartCap = partition.face && cible ? cvAngle(versLui - cap0) : 0,
    capJeu = cap0 + ecartCap,
    av = [Math.sin(capJeu), Math.cos(capJeu)],
    ga = [Math.cos(capJeu), -Math.sin(capJeu)];

  // les poses clés
  const T = [0],
    loc = [loc0],
    tr = { tourne: [0], salto: [salto0], roue: [0], vrille: [0] },
    arrets = [true],
    avance = [[0, 0]],
    base = loc0.slice();
  let t = 0,
    pose = base.map((q) => q.slice()),
    cumul = { tourne: 0, salto: salto0, roue: 0, vrille: 0 };
  const distanceCible = cible ? Math.hypot(cible[0].p[0] - etat[0].p[0], cible[0].p[2] - etat[0].p[2]) : null;
  etapes.forEach((e, i) => {
    const d = Math.max(0.03, (e.d ?? 0.25) / (e.vol ? Math.sqrt(vite) : vite));
    e.duree = d;
    t += d;
    e.fin = t;
    T.push(t);
    if (e.repos) {
      pose = pose.map((q, k) => (k ? tenue.loc[k].slice() : q));
      if (partition.sansArme || armeEnMain) {
        const b = armeEnMain && !partition.sansArme ? brasSabre(os, pose) : hb({ bras: { g: { leve: 3, vers: 40, coude: 12 }, d: { leve: 3, vers: 40, coude: 12 } } });
        for (const [k, q] of Object.entries(b)) pose[+k] = q;
      }
      for (const k of ["salto", "roue"]) cumul[k] = Math.round(cumul[k] / 360) * 360;
      partition.versCap !== undefined && (cumul.tourne += cvAngle(partition.versCap - cap0 - cumul.tourne * cvRad) / cvRad);
    } else {
      const neuve = hb({ bras: e.bras, jambes: e.jambes, buste: e.buste, tete: e.tete });
      for (const [k, q] of Object.entries(neuve)) {
        let r = q;
        if (ampleur !== 1 && !e.vise) r = Ii(os[+k], U.mul(tenue.loc[k], cvExp(cvFois(cvLog(U.mul(U.inv(tenue.loc[k]), q)), ampleur))));
        pose[+k] = r;
      }
      if (e.mains || e.lame) {
        let z = pose.map((q, k) => (k ? q.slice() : [0, 0, 0, 1]));
        const R0 = os[0].centre;
        for (const c of ["g", "d"])
          if (e.mains?.[c]) {
            const b = hb({ bras: { [c]: { leve: 62, vers: 26, coude: 80, ...(e.coudes?.[c] ?? {}) } } });
            for (const [k, q] of Object.entries(b)) z[+k] = q;
            z = cvAtteindre(os, z, R0, "main_" + c, cvPlus(R0, e.mains[c]));
          }
        if (e.lame) z[Be.main_d] = cvOrienterLame(os, z, R0, e.lame);
        for (const c of ["g", "d"]) if (e.mains?.[c] || (e.lame && c === "d")) for (const n of ["bras_", "avantbras_", "main_"]) pose[Be[n + c]] = z[Be[n + c]];
      }
      if (e.angles) for (const [n, w] of Object.entries(e.angles)) Be[n] && (pose[Be[n]] = Ii(os[Be[n]], cvExp(w.map((x) => x * cvRad))));
      for (const k of ["salto", "roue", "vrille", "tourne"]) e[k] !== undefined && (cumul[k] = e[k]);
    }
    loc.push(pose.map((q) => q.slice()));
    for (const k in tr) tr[k].push(cumul[k]);
    arrets.push(!!e.arret || i === etapes.length - 1);
    // une avance peut être fixe, ou « jusqu'à portée de l'adversaire »
    let a = e.avance ?? [0, 0];
    if (typeof a == "number") a = [a, 0];
    if (e.jusqua !== undefined && distanceCible !== null) {
      const fait = avance.reduce((s, x) => s + x[0], 0);
      a = [cvBorne(distanceCible - e.jusqua - fait, e.recule ?? -0.3, e.max ?? (e.vol ? 6 : 0.9)), a[1]];
    }
    e.vaVers && (a = [e.vaVers[0] * av[0] + e.vaVers[1] * av[1], e.vaVers[0] * ga[0] + e.vaVers[1] * ga[1]]);
    if (i === 0 && !repere && !e.vol && e.jusqua === undefined && !e.repos && Math.abs(a[0]) + Math.abs(a[1]) < 0.05) {
      // il arrive avec de l'élan : le premier appui le prolonge
      const v = m.K.vitesseCentre(),
        n = Math.hypot(v[0], v[2]);
      if (n > 0.9) {
        const k = Math.min(0.6, n * 0.4 * d) / n;
        a = [(v[0] * av[0] + v[2] * av[1]) * k, (v[0] * ga[0] + v[2] * ga[1]) * k];
      }
    }
    avance.push(a);
  });
  const duree = t,
    N = Math.max(2, Math.ceil(duree / CV.pas) + 1);

  // on ne traverse ni un mur ni la limite du lieu
  if (!repere) {
    const p = depart[0].p;
    let ici = [p[0], p[1], p[2]];
    for (let i = 1; i < avance.length; i++) {
      const [f, g] = avance[i],
        L = Math.hypot(f, g);
      if (L < 0.05 || etapes[i - 1].passe) {
        ici = [ici[0] + av[0] * f + ga[0] * g, ici[1], ici[2] + av[1] * f + ga[1] * g];
        continue;
      }
      const w = [(av[0] * f + ga[0] * g) / L, (av[1] * f + ga[1] * g) / L],
        ok = cvLibre(monde, ici, w, L);
      ok < L && (avance[i] = [(f * ok) / L, (g * ok) / L]);
      const q = Math.min(L, ok);
      ici = [ici[0] + w[0] * q, ici[1], ici[2] + w[1] * q];
    }
  }

  const vitesses = os.map((o, i) => {
      const w = m.corps[i].GetAngularVelocity();
      return repere ? U.tourner(Rinv, [w.GetX(), w.GetY(), w.GetZ()]) : [w.GetX(), w.GetY(), w.GetZ()];
    }),
    w0 = os.map((o, i) => (i ? U.tourner(U.inv(etat[i].r), cvMoins(vitesses[i], vitesses[o.iParent])) : [0, 0, 0])),
    solRep = repere ? () => 0 : (x, z) => m.K.sol(x, z),
    tVise = etapes.filter((e) => e.vise || e.tranche).map((e) => e.fin),
    fTourne = cvScalaire(T, tr.tourne, arrets),
    fSalto = cvScalaire(T, tr.salto, arrets),
    fRoue = cvScalaire(T, tr.roue, arrets),
    fVrille = cvScalaire(T, tr.vrille, arrets),
    fFace = (() => {
      const f = Math.min(etapes[0].fin + (etapes[1]?.duree ?? 0) * 0.5, duree);
      return (x) => {
        const s = cvBorne(x / f, 0, 1);
        return ecartCap * s * s * (3 - 2 * s);
      };
    })(),
    qui = os.map((o) => o.nom.split("_")[0]),
    plats = { g: [1], d: [1] };
  let fAv, fGa;
  const tracerAvance = () => {
    const cumulAvance = avance.reduce((l, a) => (l.push([(l.at(-1)?.[0] ?? 0) + a[0], (l.at(-1)?.[1] ?? 0) + a[1]]), l), []);
    ((fAv = cvScalaire(T, cumulAvance.map((a) => a[0]), arrets)), (fGa = cvScalaire(T, cumulAvance.map((a) => a[1]), arrets)));
  };
  tracerAvance();

  for (const c of ["g", "d"]) for (const e of etapes) plats[c].push(e.repos ? 1 : e.jambes?.[c] ? ((e.jambes[c].pointe ?? 0) > 16 ? 0 : 1) : plats[c].at(-1));
  const deux0 = m.sabre?.etat === "main" && m.sabre.deux ? 1 : 0,
    fDeux = cvScalaire(T, etapes.reduce((l, e) => (l.push(e.deux ?? (e.repos && armeEnMain ? 1 : partition.sansArme ? 0 : l.at(-1))), l), [deux0]), arrets);
  const fPlat = { g: cvScalaire(T, plats.g, arrets), d: cvScalaire(T, plats.d, arrets) };
  const passer = () => {
    const f = os.map((o, i) =>
        i
          ? cvRotation(
              T,
              loc.map((l) => l[i]),
              arrets,
              w0[i],
            )
          : null,
      ),
      images = [];
    let racine = etat[0].p.slice(),
      penche = [0, 0],
      avant = null,
      vol = null,
      pas = null,
      sansPas = -1,
      iE = 0;
    // le corps au repos n'est jamais parfaitement droit : on efface ce reste en douceur
    const reste = cvLog(redresse),
      finReste = Math.min(0.25, duree * 0.5),
      resteFin = cvLog(tenue.penche),
      debutFin = duree - (etapes.at(-1).repos ? etapes.at(-1).duree : 0);
    const angles = (x) => {
      const cap = capJeu - ecartCap + fFace(x) + fTourne(x) * cvRad,
        k = 1 - cvBorne(x / finReste, 0, 1),
        kf = etapes.at(-1).repos ? cvBorne((x - debutFin) / (duree - debutFin || 1), 0, 1) : 0;
      let R = U.mul(U.axeAngle([0, 1, 0], cap), U.axeAngle([1, 0, 0], fSalto(x) * cvRad));
      R = U.mul(R, U.mul(U.axeAngle([0, 0, 1], fRoue(x) * cvRad), U.axeAngle([0, 1, 0], fVrille(x) * cvRad)));
      R = U.mul(R, cvExp(cvPlus(cvFois(reste, k * k * (3 - 2 * k)), cvFois(resteFin, kf * kf * (3 - 2 * kf)))));
      const pres = tVise.reduce((d, v) => Math.min(d, Math.abs(x - v)), 9),
        lag = cvBorne((pres - 0.02) / 0.12, 0, 1) * cvBorne((duree - x) / 0.15, 0, 1) * cvBorne(x / 0.1, 0, 1),
        l = os.map((o, i) => (i ? f[i](Math.max(0, x - (CV.retards[qui[i]] ?? 0) * lag)) : R));
      return l;
    };
    for (let k = 0; k < N; k++) {
      const x = Math.min(duree, k * CV.pas);
      for (; iE < etapes.length - 1 && x > etapes[iE].fin + 1e-6; ) iE++;
      const e = etapes[iE],
        l = angles(x);
      // garder son aplomb : tout le corps se penche vers son appui
      if (Math.abs(penche[0]) + Math.abs(penche[1]) > 1e-4) l[0] = U.mul(U.axeAngle([1, 0, 0], penche[0]), U.mul(U.axeAngle([0, 0, 1], penche[1]), l[0]));
      // le regard
      if (cible && partition.regard !== false && !e.tete) {
        const s0 = cvCorps(os, l, racine),
          T3 = s0[Be.torse],
          droit = U.tourner(T3.r, [0, 1, 0])[1],
          w = cvBorne((droit - 0.35) / 0.4, 0, 1) * cvBorne(x / 0.12, 0, 1) * cvBorne((duree - x) / 0.2 + 0.25, 0, 1);
        if (w > 0.01) {
          const v = U.tourner(U.inv(T3.r), cvMoins(cible[Be.tete].p, s0[Be.tete].p)),
            q = db({ tourne: cvBorne(Math.atan2(v[0], v[2]) / cvRad, -68, 68), baisse: cvBorne(-Math.atan2(v[1], Math.hypot(v[0], v[2])) / cvRad, -40, 40) })[Be.tete];
          l[Be.tete] = U.mul(l[Be.tete], cvExp(cvFois(cvLog(U.mul(U.inv(l[Be.tete]), q)), 0.85 * w)));
        }
      }
      const da = k ? [fAv(x) - fAv(x - CV.pas), fGa(x) - fGa(x - CV.pas)] : [0, 0],
        dm = [av[0] * da[0] + ga[0] * da[1], 0, av[1] * da[0] + ga[1] * da[1]];
      let s;
      if (e.vol && !vol) {
        // décollage : on cherche où l'on va retomber, la parabole s'en déduit
        let j = iE;
        for (; j < etapes.length - 1 && etapes[j + 1].vol; ) j++;
        const tb = etapes[j].fin,
          s0 = cvCorps(os, avant ? avant.l : l, racine),
          A = cvCentre(os, s0),
          lb = angles(tb),
          a = fAv(tb) - fAv(x),
          g = fGa(tb) - fGa(x),
          B0 = [A[0] + av[0] * a + ga[0] * g, 0, A[2] + av[1] * a + ga[1] * g],
          sb = cvCorps(os, lb, [0, 0, 0]),
          cb = cvCentre(os, sb),
          r0 = [B0[0] - cb[0], 0, B0[2] - cb[2]];
        let haut = -1e9;
        for (let i = 0; i < os.length; i++) {
          const b = cvBas(os[i].forme, { p: cvPlus(sb[i].p, r0), r: sb[i].r });
          haut = Math.max(haut, solRep(b[0], b[2]) - b[1]);
        }
        haut += etapes[j].reste ?? 0;
        vol = { a: x - (k ? CV.pas : 0), b: tb, A, B: [B0[0], cb[1] + haut, B0[2]], g: e.gravite ?? CV.g, j, courbe: !!e.courbe };
      }
      if (vol && x > vol.b + 1e-6) vol = null;
      if (vol) {
        const D = vol.b - vol.a,
          u = cvBorne((x - vol.a) / D, 0, 1),
          c = [vol.A[0] + (vol.B[0] - vol.A[0]) * u, vol.A[1] + (vol.B[1] - vol.A[1]) * u + 0.5 * vol.g * D * D * u * (1 - u), vol.A[2] + (vol.B[2] - vol.A[2]) * u];
        if (vol.courbe) {
          // une trajectoire dessinée (le dash) : elle passe par chaque étape au lieu de filer droit
          const f = fAv(x) - fAv(vol.a),
            g = fGa(x) - fGa(vol.a);
          c[0] = vol.A[0] + av[0] * f + ga[0] * g;
          c[2] = vol.A[2] + av[1] * f + ga[1] * g;
        }
        s = cvCorps(os, l, [0, 0, 0]);
        racine = cvMoins(c, cvCentre(os, s));
        s = s.map((y) => ({ p: cvPlus(y.p, racine), r: y.r }));
        cvSemelles(os, l, s, solRep, { g: fPlat.g(x), d: fPlat.d(x) });
      } else {
        // appui : le point qui touche ne glisse pas
        const D = [avance[iE + 1][0], avance[iE + 1][1]];
        if ((Math.hypot(...D) > 0.07 && partition.pas !== false) || (e.repos && avant && sansPas !== iE && partition.pas !== false)) {
          // un déplacement au sol : le pied de devant part, l'autre le rejoint
          if (pas?.e !== iE) {
            const chev = (z, c) => cvPlus(z[Be["tibia_" + c]].p, U.tourner(z[Be["tibia_" + c]].r, cvMoins(os[Be["pied_" + c]].art.point, cvPlus(os[Be["tibia_" + c]].centre, [0, 0.02, 0])))),
              s0 = avant ? cvCorps(os, avant.l, racine) : cvCorps(os, l, racine),
              a = fAv(e.fin) - fAv(x),
              g = fGa(e.fin) - fGa(x),
              r1 = [racine[0] + av[0] * a + ga[0] * g, racine[1], racine[2] + av[1] * a + ga[1] * g],
              l1 = angles(e.fin);
            let s1 = cvCorps(os, l1, r1);
            if (e.repos) {
              // se rassembler autour des pieds qui portent
              const bas = ["g", "d"].filter((c) => chev(s0, c)[1] - solRep(chev(s0, c)[0], chev(s0, c)[2]) < 0.17),
                sur = bas.length ? bas : ["g", "d"],
                ec = sur.map((c) => cvMoins(chev(s0, c), chev(s1, c))),
                mo = cvFois(ec.reduce(cvPlus, [0, 0, 0]), 1 / sur.length);
              ((r1[0] += mo[0]), (r1[2] += mo[2]), (s1 = cvCorps(os, l1, r1)));
            }
            const poser = (z) => {
                let h = -1e9;
                for (const c of ["g", "d"]) {
                  const i = Be["pied_" + c],
                    b = cvBas(os[i].forme, z[i]);
                  h = Math.max(h, solRep(b[0], b[2]) - b[1]);
                }
                return h;
              },
              h1 = poser(s1);
            s1 = cvCorps(os, l1, (r1[1] += h1, r1));
            const dir = cvUnite([av[0] * a + ga[0] * g, 0, av[1] * a + ga[1] * g]),
              dev = cvScal(cvMoins(chev(s0, "g"), chev(s0, "d")), dir) > 0 ? "g" : "d";
            pas = { e: iE, t0: x, r0: racine.slice(), r1, h1: r1[1], de: { g: chev(s0, "g"), d: chev(s0, "d") }, a: { g: chev(s1, "g"), d: chev(s1, "d") }, dev };
            if (e.repos) {
              const loin = (c) => Math.hypot(pas.de[c][0] - pas.a[c][0], pas.de[c][2] - pas.a[c][2]);
              pas.dev = loin("g") > loin("d") ? "g" : "d";
              for (const c of ["g", "d"]) loin(c) < 0.05 && ((pas.a[c][0] = pas.de[c][0]), (pas.a[c][2] = pas.de[c][2]));
              pas.leve = { g: Math.min(1, loin("g") / 0.3), d: Math.min(1, loin("d") / 0.3) };
            }
          }
          const u = cvBorne((x - pas.t0) / (e.fin - pas.t0 || 1), 0, 1),
            y = pas.r0[1] + (pas.h1 - pas.r0[1]) * u * u * (3 - 2 * u) - 0.02 * Math.sin(Math.PI * u);
          if (e.repos) {
            const w = u * u * (3 - 2 * u);
            racine = [pas.r0[0] + (pas.r1[0] - pas.r0[0]) * w, y, pas.r0[2] + (pas.r1[2] - pas.r0[2]) * w];
          } else racine = [racine[0] + dm[0], y, racine[2] + dm[2]];
          let l2 = l;
          for (const c of ["g", "d"]) {
            const [ua0, ub0] = c === pas.dev ? [0, 0.6] : [0.4, 1],
              v = cvBorne((u - ua0) / (ub0 - ua0), 0, 1),
              w = v * v * (3 - 2 * v),
              but = pas.de[c].map((q, j) => q + (pas.a[c][j] - q) * w);
            but[1] += 0.07 * Math.sin(Math.PI * v) * (pas.leve ? pas.leve[c] : Math.min(1, Math.hypot(...D) / 0.4));
            l2 = cvAtteindre(os, l2, racine, "pied_" + c, but, { garde: 0.995 });
          }
          for (let j = 0; j < os.length; j++) l[j] = l2[j];
          s = cvCorps(os, l, racine);
          if (cvSemelles(os, l, s, solRep, { g: 1, d: 1 })) s = cvCorps(os, l, racine);
          avant = {
            l,
            touche: ["g", "d"].flatMap((c) => {
              const i = Be["pied_" + c],
                b = cvBas(os[i].forme, s[i]);
              return b[1] - solRep(b[0], b[2]) < 0.03 ? [{ i, w: 1, p: b, l: U.tourner(U.inv(s[i].r), cvMoins(b, s[i].p)) }] : [];
            }),
          };
          images.push({ t: x, l, p: racine.slice(), e: iE, vol: false });
          continue;
        }
        s = cvCorps(os, l, racine);
        if (cvSemelles(os, l, s, solRep, { g: fPlat.g(x), d: fPlat.d(x) })) s = cvCorps(os, l, racine);
        let dx = [0, 0, 0];
        if (avant?.touche.length) {
          let n = 0;
          for (const c of avant.touche) {
            const la = cvPlus(s[c.i].p, U.tourner(s[c.i].r, c.l));
            ((dx[0] += (c.p[0] - la[0]) * c.w), (dx[2] += (c.p[2] - la[2]) * c.w), (n += c.w));
          }
          dx = cvFois(dx, 1 / n);
        }
        dx = cvPlus(dx, dm);
        let haut = -1e9;
        const bas = s.map((y, i) => {
          const b = cvBas(os[i].forme, { p: cvPlus(y.p, dx), r: y.r }),
            h = solRep(b[0], b[2]) - b[1];
          return ((haut = Math.max(haut, h)), { b, h });
        });
        // au départ on garde la hauteur réelle, puis on se pose
        const suit = avant ? 1 : 0;
        dx[1] = e.flotte ? 0 : suit * (haut + (e.decolle ?? 0));
        const leve = !avant ? 0 : cvBorne(dx[1], -0.05, 0.05);
        dx[1] = Math.abs(dx[1]) > 0.05 ? leve : dx[1];
        racine = cvPlus(racine, dx);
        s = s.map((y) => ({ p: cvPlus(y.p, dx), r: y.r }));
        const touche = [];
        bas.forEach(({ b, h }, i) => {
          const m0 = haut - h;
          m0 < CV.contact && touche.push({ i, w: 1 - (m0 / CV.contact) * 0.9, p: [b[0], b[1] + dx[1], b[2]], l: U.tourner(U.inv(s[i].r), cvMoins([b[0], b[1] + dx[1], b[2]], s[i].p)) });
        });
        // aplomb
        const c = cvCentre(os, s),
          W = touche.reduce((n, y) => n + y.w, 0),
          ap = touche.reduce((n, y) => cvPlus(n, cvFois(y.p, y.w / W)), [0, 0, 0]),
          surPieds = touche.length && touche.every((y) => /pied|main/.test(os[y.i].nom)),
          prochainVol = etapes[iE + 1]?.vol && e.fin - x < 0.12,
          droitDebout = partition.aplomb !== false || (touche.every((y) => /pied/.test(os[y.i].nom)) && U.tourner(s[Be.torse].r, [0, 1, 0])[1] > 0.55 && (e.repos || iE >= etapes.length - 2)),
          but = surPieds && !prochainVol && droitDebout ? [cvBorne((ap[2] - c[2]) * 0.75, -CV.penche, CV.penche), cvBorne(-(ap[0] - c[0]) * 0.75, -CV.penche, CV.penche)] : [0, 0],
          fin = cvBorne((duree - x) / 0.25, 0, 1);
        for (const j of [0, 1]) penche[j] += cvBorne(but[j] * fin - penche[j], -1.6 * CV.pas, 1.6 * CV.pas);
        avant = { l, touche };
      }
      if (vol) {
        const d = cvFois([penche[0], penche[1], 0], Math.min(1, 6 * CV.pas));
        ((penche[0] -= d[0]), (penche[1] -= d[1]), (avant = { l, touche: [] }));
      }
      images.push({ t: x, l, p: racine.slice(), e: iE, vol: !!vol });
    }
    return images;
  };
  let images = passer();
  // changer de pose déplace le bassin : le pas qui porte le coup se règle sur la distance réelle
  if (cible && !repere)
    for (let tour = 0; tour < 2; tour++) {
      let court = false;
      etapes.forEach((e, i) => {
        if (e.jusqua === undefined || court) return;
        // un saut file d'une traite : c'est sa retombée qui compte
        let der = i;
        for (; e.vol && etapes[der + 1]?.vol; ) der++;
        const im = images[Math.min(images.length - 1, Math.round(etapes[der].fin / CV.pas))],
          manque = Math.hypot(cible[0].p[0] - im.p[0], cible[0].p[2] - im.p[2]) - e.jusqua,
          reste = (e.max ?? (e.vol ? 6 : 0.9)) + 0.3 - avance[i + 1][0];
        if (manque > 0.12 && reste > 0.05) ((avance[i + 1] = [avance[i + 1][0] + Math.min(manque, reste, 0.7), avance[i + 1][1]]), (court = true));
      });
      if (!court) break;
      (tracerAvance(), (images = passer()));
    }
  // viser : on sait maintenant où sera le corps à l'instant du coup, on règle le membre
  const vises = etapes.map((e, i) => [e, i]).filter(([e]) => e.vise);
  if (vises.length && (cible || vises.some(([e]) => e.vise.point))) {
    for (let tour = 0; tour < 2; tour++) {
      for (const [e, i] of vises) {
        const im = images[Math.min(images.length - 1, Math.round(e.fin / CV.pas))],
          v = e.vise;
        let but = v.point ?? cvPlus(cible[Be[v.os] ?? Be.torse].p, v.plus ?? [0, 0, 0]);
        if (!v.point) {
          // le poing doit arriver un peu dans la cible, pas s'arrêter devant
          const d = cvUnite(cvMoins(but, im.p));
          but = cvPlus(but, cvFois([d[0], 0, d[2]], v.dedans ?? 0.03));
        }
        if (cvNorme(cvMoins(but, im.p)) < 2.1) {
          const n = cvAtteindre(os, im.l, im.p, v.membre, but, { doux: v.doux ?? 1 });
          for (const o of cvChaine(v.membre)) o && !o.startsWith("main") && !o.startsWith("pied") && (loc[i + 1][Be[o]] = n[Be[o]]);
        }
      }
      images = passer();
    }
  }
  if (etapes.some((e) => e.deux !== undefined) || armeEnMain)
    for (const im of images) {
      const s = cvCorps(os, im.l, im.p),
        k = fDeux(im.t);
      if (k > 0.01) im.l = cvAtteindre(os, im.l, im.p, "main_g", cvPlus(s[Be.main_d].p, U.tourner(s[Be.main_d].r, SABRE.gauche)), { doux: k });
    }
  // un corps n'a pas d'à-coups : on lisse le chemin du bassin
  const n = images.length,
    p = images.map((im) => im.p);
  images.forEach((im, i) => {
    const c = [0, 0, 0],
      r = Math.min(CV.lisse, i, n - 1 - i);
    let W = 0;
    for (let j = -r; j <= r; j++) {
      const w = r + 1 - Math.abs(j);
      ((W += w), (c[0] += p[i + j][0] * w), (c[1] += p[i + j][1] * w), (c[2] += p[i + j][2] * w));
    }
    im.q = cvFois(c, 1 / W);
  });
  images.forEach((im) => ((im.p = im.q), delete im.q));
  const total = cumul.tourne + (Math.abs((cumul.salto / 180) % 2) < 0.5 ? cumul.vrille : -cumul.vrille);
  return { sansRetour: !etapes.at(-1).repos, os, images, etapes, duree, cap: capJeu + total * cvRad, repere, capJeu, partition };
}

// ── Mener le corps le long de la trajectoire ─────────────────────────────────
function cvImage(P, t) {
  const n = P.images.length,
    x = cvBorne(t / CV.pas, 0, n - 1),
    i = Math.min(n - 2, Math.floor(x)),
    k = x - i,
    a = P.images[i],
    b = P.images[i + 1],
    l = a.l.map((q, j) => U.mul(q, cvExp(cvFois(cvLog(U.mul(U.inv(q), b.l[j])), k)))),
    p = a.p.map((v, j) => v + (b.p[j] - v) * k);
  let s = cvCorps(P.os, l, p);
  if (P.repere) s = s.map((e) => ({ p: cvPlus(P.repere.o, U.tourner(P.repere.q, e.p)), r: U.mul(P.repere.q, e.r) }));
  return { s, l, e: a.e, vol: a.vol };
}
// un même coup de lame peut s'étendre sur plusieurs étapes : il ne tranche qu'une fois
function cleCoup(P, i) {
  for (; i > 0 && P.etapes[i - 1].tranche && !P.etapes[i].encore; ) i--;
  return i + ":";
}
function cvEquiper(m) {
  const { monde } = m.K,
    { bi, Jolt, v3 } = monde,
    ev = monde.evenements;
  let G = null;
  const lourd = (f) => {
      for (const c of m.corps) bi.SetGravityFactor(c.GetID(), f);
    },
    couche = (k) => {
      for (const c of m.corps) bi.SetObjectLayer(c.GetID(), k);
    },
    dire = (type, donnees = {}) => ev.publier(type, { source: { genre: "perso", nom: m.nom }, donnees });
  // chaque segment reçoit la vitesse qui le mène à sa place : il garde sa masse et ses chocs
  function conduire(s, l, ici, dt, vmax) {
    for (let i = 0; i < ici.length; i++) {
      const id = m.corps[i].GetID(),
        dp = cvFois(cvMoins(s[i].p, ici[i].p), 1 / dt),
        w = cvFois(cvLog(U.mul(s[i].r, U.inv(ici[i].r))), 1 / dt),
        n = cvNorme(dp),
        nw = cvNorme(w),
        k = n > vmax ? vmax / n : 1,
        kw = nw > 44 ? 44 / nw : 1;
      (bi.SetLinearVelocity(id, v3(dp[0] * k, dp[1] * k, dp[2] * k)), bi.SetAngularVelocity(id, v3(w[0] * kw, w[1] * kw, w[2] * kw)));
      i && (m.cible[i] = l[i].slice());
    }
    m.K.appliquer();
  }
  const foulee = cvFoulee(m, { conduire, lourd, dire, adversaire: () => monde.mannequins.find((a) => a !== m) ?? null });
  m.foulee = foulee;
  function finir(raison) {
    if (!G) return;
    const g = G;
    G = null;
    m.guide = null;
    m.voile = false;
    g.fantome && couche(oa);
    m.dernierGeste = raison;
    (raison !== "fini" || !g.partition.repere || !g.partition.reste) && (m.mural = null);
    if (raison === "fini" && (g.partition.tenue || g.partition.sansArme || (m.sabre?.etat === "main" && g.partition.retour !== false && !g.P.sansRetour))) {
      // il garde cette tenue (sabre en main, garde...)
      const l = g.P.images.at(-1).l;
      for (const n of ["bras_g", "avantbras_g", "main_g", "bras_d", "avantbras_d", "main_d"]) m.pose[Be[n]] = l[Be[n]].slice();
      m.tenueRepos = null;
    }
    lourd(1);
    const im = m.lire(),
      f = U.tourner(im[0].r, [0, 0, 1]),
      cap = raison === "fini" ? g.P.cap : Math.atan2(f[0], f[2]);
    m.pose[0] = U.axeAngle([0, 1, 0], cap);
    m.cible[0] = m.pose[0].slice();
    m.K.appuis?.finir?.();
    m.frein = null;
    if (raison !== "fini") m.surpris = Math.max(m.surpris || 0, m.reflexes ?? 0.18);
    g.raison = raison;
    g.fini = true;
    dire("geste.fin", { id: g.id, raison });
  }
  m.guider = (partition, options = {}) => {
    const suite = !!G;
    partition.repere || (m.mural = null);
    if (G) {
      const g = G;
      g.fantome && couche(oa);
      ((g.raison = "enchaine"), (g.fini = true), (G = null), (m.dernierGeste = "enchaine"));
      suite && dire("geste.fin", { id: g.id, raison: "enchaine" });
    }
    if (!options.garderMarche) {
      m.marche && m.arreter();
      ((m.marche = null), (m.frein = null), (m.suite = null));
    }
    m.gestes?.etat && m.gestes.finir(true);
    foulee.quitter();
    const P = cvPreparer(m, partition, options);
    G = { P, t: 0, id: partition.id ?? null, fini: false, raison: null, faits: new Set(), partition, vus: -1, coupes: new Set(), lame: null };
    m.guide = G;
    lourd(0);
    const a = P.images[0].p,
      b = P.images.at(-1).p,
      monde3 = (p) => (P.repere ? cvPlus(P.repere.o, U.tourner(P.repere.q, p)) : p.slice());
    dire("geste.debut", { id: G.id, duree: P.duree, de: monde3(a), a: monde3(b), etapes: P.etapes.map((e) => ({ nom: e.nom, fin: e.fin, vol: !!e.vol })) });
    return G;
  };
  m.lacherGuide = (raison = "arrete") => finir(raison);
  m.guide = null;
  // renvoie vrai tant que le geste tient le corps
  m.menerGuide = (dt) => {
    if (m.mural && m.marche && (!G || G.partition.reste)) descendreDuMur(m, { garderMarche: true });
    if (!G && foulee.mener(dt)) return true;
    if (!G) {
      // on retient sa posture naturelle quand elle est calme, pour y revenir
      if (m.debout && !m.marche && !m.frein && !m.gestes?.etat && !m.menee && !m.mouv && monde.nPas % 12 === 0 && m.tranquille?.()) {
        const s = m.lire(),
          f = U.tourner(s[0].r, [0, 0, 1]);
        m.tenueRepos = {
          loc: s.map((e, i) => (i ? U.mul(U.inv(s[m.os[i].iParent].r), e.r) : [0, 0, 0, 1])),
          penche: U.mul(U.inv(U.axeAngle([0, 1, 0], Math.atan2(f[0], f[2]))), s[0].r),
        };
      }
      return false;
    }
    if (m.incapable) return (finir("sonne"), false);
    const g = G,
      P = g.P;
    if (g.prix && m.energie && !m.payer?.(g.prix * dt)) return (finir("epuise"), false);
    g.t += dt;
    if (g.t >= P.duree + 1e-9) {
      if (g.partition.reste) {
        // il tient la pose jusqu'à nouvel ordre
        g.t = P.duree;
        g.fini || ((g.fini = true), (g.raison = "fini"), (m.dernierGeste = "fini"), dire("geste.tenu", { id: g.id }));
      } else if (g.partition.apres) {
        g.partition.apres(m, g);
        G && G !== g && (g.suivant = G);
        return G ? m.menerGuide(0) : false;
      } else return (finir("fini"), false);
    }
    const im = cvImage(P, g.t),
      ici = m.lire();
    // ce qui l'a retenu (un mur, un corps) : au-delà d'une certaine gêne, le geste est perdu
    let ecart = 0,
      M = 0;
    if (g.vus >= 0) {
      const av = g.avant;
      for (let i = 0; i < ici.length; i++) ((ecart += cvNorme(cvMoins(av[i].p, ici[i].p)) * P.os[i].masse), (M += P.os[i].masse));
      ecart /= M;
      g.gene = Math.max(0, (g.gene ?? 0) * 0.86 + ecart - 0.012);
      if (g.gene > CV.ecartMax) return (finir("heurte"), false);
    }
    g.avant = im.s;
    m.mural && (m.hautMax = Math.max(m.hautMax ?? 0, im.s[0].p[1] - m.mural.p[1]));
    dt > 0 && conduire(im.s, im.l, ici, dt, g.partition.vmax ?? 26);
    if (m.sabre?.etat === "main") {
      const lame = cvLame(im.s[Be.main_d]),
        e = P.etapes[im.e];
      e.tranche && g.lame && monde.trancher?.(m, g.lame, lame, { force: +e.tranche || 1, cle: cleCoup(P, im.e), faits: g.coupes });
      g.lame = lame;
    }
    if (im.e !== g.vus) {
      for (let j = g.vus + 1; j <= im.e; j++) {
        const e = P.etapes[j];
        e.fantome && !g.fantome ? ((g.fantome = true), couche(FANTOME)) : !e.fantome && g.fantome && ((g.fantome = false), couche(oa));
        e.acte && CV_ACTES[e.acte]?.(m, monde, g);
        dire("geste.etape", { id: g.id, k: j, nom: e.nom });
        if (e.effet) {
          const de = cvImage(P, Math.max(0, e.fin - e.d)).s[0].p,
            a = cvImage(P, e.fin).s[0].p;
          m.voile = e.effet === "disparait";
          ev.publier("effet", { source: { genre: "perso", nom: m.nom }, donnees: { genre: e.effet, qui: m.nom, point: de.slice(), vers: a.slice(), force: 1 } });
          e.effet !== "aura" && ev.publier("effet", { donnees: { genre: "poussiere", point: [de[0], m.K.sol(de[0], de[2]) + 0.05, de[2]], force: 1.6 } });
        }
        e.fait && !g.faits.has(j) && (g.faits.add(j), e.fait(m, monde));
      }
      g.vus = im.e;
    }
    m.debout = true;
    return true;
  };
  ev.abonner("blessure", (b) => {
    if (b.cible?.nom !== m.nom || !(b.donnees.degats > CV.degatsMax)) return;
    (G && !G.partition.tenace && finir("touche"), foulee.rompre("touche"));
  });
  const secouer = m.desequilibrer;
  m.desequilibrer = (...a) => {
    (a[0] > 0.25 && (G && !G.partition.tenace && finir("bouscule"), foulee.rompre("bouscule")), secouer?.(...a));
  };
  ev.abonner("mannequin.replace", (r) => {
    r.source?.perso === m.nom && (G && finir("replace"), foulee.quitter());
  });
}
// ── Marcher et courir ────────────────────────────────────────────────────────
// Chaque pied se pose, tient, déroule et repart ; le bassin passe au-dessus, les bras équilibrent.
var FOULEE = {
  marche: 1.45,
  course: 5.6,
  descente: 1.9,
  montee: 2.8,
  elan: { marche: 5, course: 11 },
  frein: { marche: 3.2, course: 8.5 },
  tourne: 9,
};
function cvFoulee(m, { conduire, lourd, dire, adversaire }) {
  const os = m.os ?? qt,
    monde = m.K.monde,
    jambe = { cuisse: cvNorme(cvMoins(os[Be.tibia_g].art.point, os[Be.cuisse_g].art.point)), tibia: cvNorme(cvMoins(os[Be.pied_g].art.point, os[Be.tibia_g].art.point)) },
    cheville = cvMoins(os[Be.pied_g].art.point, os[Be.pied_g].centre);
  let L = null;
  // le pied entier sur la marche : ni la pointe contre la suivante, ni le talon à cheval sur le bord
  const poserSur = (q, A, P) => {
    const sol = m.K.sol,
      essai = (s) => {
        const x = q[0] + A[0] * s,
          z = q[1] + A[1] * s,
          h = sol(x, z);
        return Math.max(sol(x + A[0] * 0.18, z + A[1] * 0.18), sol(x - A[0] * 0.14, z - A[1] * 0.14)) - h < 0.07 ? [x, h, z] : null;
      };
    let bon = essai(0);
    // une marche choisie en route reste choisie tant qu'elle est à portée
    if (!bon || (P.marche !== null && Math.abs(bon[1] - P.marche) > 0.1)) {
      let autre = null;
      for (let s = 0.04; s <= 0.3 && !(autre && (P.marche === null || Math.abs(autre[1] - P.marche) < 0.1)); s += 0.04)
        for (const c of [essai(s), essai(-s)]) if (c && (!autre || (P.marche !== null && Math.abs(c[1] - P.marche) < 0.1 && Math.abs(autre[1] - P.marche) > 0.1))) autre = c;
      if (!bon || (autre && Math.abs(autre[1] - P.marche) < 0.1)) bon = autre ?? bon;
      bon && (P.marche = bon[1]);
    }
    return bon ?? [q[0], sol(q[0], q[1]), q[1]];
  };
  // on regarde où l'on va mettre les pieds : on ralentit avant un escalier, surtout pour le descendre
  const voirMarche = (dir, loin) => {
      let h = monde.hauteurSol(L.p[0], L.p[1]);
      for (let s = 0; s <= loin; s += 0.25) {
        const suite = monde.hauteurSol(L.p[0] + dir[0] * (s + 0.5), L.p[1] + dir[1] * (s + 0.5));
        if (Math.abs(h - suite) > 0.14) return Math.sqrt((h > suite ? FOULEE.descente : FOULEE.montee) ** 2 + 1.5 * FOULEE.frein.course * Math.max(0, s - 0.3));
        h = monde.hauteurSol(L.p[0] + dir[0] * (s + 0.25), L.p[1] + dir[1] * (s + 0.25));
      }
      return 99;
    },
    capDe = (q) => {
      const f = U.tourner(q, [0, 0, 1]);
      return Math.atan2(f[0], f[2]);
    },
    sain = (enRoute = false) =>
      m.debout !== false &&
      !m.incapable &&
      !m.posture &&
      !m.pose_tenue &&
      (enRoute || !m.mouv) &&
      !m.tenu &&
      !m.gestes?.etat &&
      (m.tonus ?? 1) > 0.2 &&
      !monde.mannequins.some((a) => a.tenu?.autre === m),
    voulu = () => (m.marche && !m.marche.saut ? m.marche : m.frein?.pivote ? m.frein : null);
  function partir() {
    const s = m.lire(),
      cap = capDe(s[0].r),
      v = m.K.vitesseCentre(),
      pied = (c) => {
        const e = s[Be["pied_" + c]];
        return { p: [e.p[0], m.K.sol(e.p[0], e.p[2]), e.p[2]], cap: capDe(e.r), vol: false, tangage: 0 };
      };
    L = {
      p: [s[0].p[0], s[0].p[2]],
      y: s[0].p[1],
      v: [v[0], v[2]],
      cap,
      w: 0,
      a: [0, 0],
      phase: 0,
      pieds: { g: pied("g"), d: pied("d") },
      depuis: s.map((e, i) => (i ? U.mul(U.inv(s[os[i].iParent].r), e.r) : e.r.slice())),
      t: 0,
      gene: 0,
      avant: null,
      haut: 0.985,
      penche: [0, 0],
    };
    // le pied le plus en arrière part le premier
    const av = [Math.sin(cap), Math.cos(cap)],
      r = (c) => L.pieds[c].p[0] * av[0] + L.pieds[c].p[2] * av[1],
      but = voulu()?.dest,
      cote = but ? (but[0] - L.p[0]) * av[1] - (but[1] - L.p[1]) * av[0] : 0;
    L.phase = (Math.abs(r("g") - r("d")) > 0.08 ? r("g") < r("d") : cote > 0) ? 0.6 : 0.1;
    lourd(0);
  }
  function quitter() {
    L && ((L = null), lourd(1));
  }
  function rompre(raison) {
    if (!L) return;
    quitter();
    (m.marche && m.arreter(), (m.frein = null));
    m.surpris = Math.max(m.surpris || 0, m.reflexes ?? 0.18);
    dire("foulee.rompue", { raison });
  }
  function poser() {
    // arrêt : on rassemble les pieds et on retrouve sa tenue
    const cap = L.capVoulu ?? L.cap;
    quitter();
    m.pose[0] = U.axeAngle([0, 1, 0], cap);
    m.guider({ id: "se poser", etapes: [], retour: 0.3, discret: true, versCap: cap });
  }
  function mener(dt) {
    const but = voulu();
    if (!L) {
      if (!but || !sain() || (but.frein && !but.pivote)) return false;
      partir();
    }
    // pris en pleine course par un autre geste, il freine d'abord
    if (!sain(Math.hypot(...L.v) > 0.6)) return (quitter(), false);
    L.t += dt;
    const ici = m.lire();
    if (L.avant) {
      let e = 0,
        M = 0;
      for (let i = 0; i < ici.length; i++) ((e += cvNorme(cvMoins(L.avant[i].p, ici[i].p)) * os[i].masse), (M += os[i].masse));
      L.gene = Math.max(0, L.gene * 0.9 + e / M - 0.012);
      // retenu par quelque chose : on suit le corps réel plutôt que de le tirer
      const dx = ici[0].p[0] - L.avant[0].p[0],
        dz = ici[0].p[2] - L.avant[0].p[2];
      Math.hypot(dx, dz) > 0.03 && ((L.p[0] += dx), (L.p[1] += dz));
      if (L.gene > 0.6) {
        const c = !!m.marche?.course && Math.hypot(...L.v) > 3;
        if (c) return (rompre("heurte"), false);
        L.gene = 0.3;
      }
    }
    // ── où aller, à quelle allure
    let vise = [0, 0],
      reste = 0,
      course = false,
      capVoulu = L.cap;
    const vit = (1 - 0.55 * (m.dansEau ?? 0)) * (m.vitesse || 1) * (1 - 0.6 * (1 - Math.min(m.jambes?.g ?? 1, m.jambes?.d ?? 1, 1))),
      sp0 = Math.hypot(...L.v);
    if (but) {
      const ch = but.chemin?.length ? but.chemin : [but.dest];
      but.k = Math.min(but.k ?? 0, ch.length - 1);
      for (; but.k < ch.length - 1 && Math.hypot(ch[but.k][0] - L.p[0], ch[but.k][1] - L.p[1]) < (sp0 > 2.5 ? 0.6 : 0.3); ) but.k++;
      const c = ch[but.k],
        d = Math.hypot(c[0] - L.p[0], c[1] - L.p[1]);
      reste = d;
      for (let k = but.k; k < ch.length - 1; k++) reste += Math.hypot(ch[k + 1][0] - ch[k][0], ch[k + 1][1] - ch[k][1]);
      but.reste = reste;
      // le but peut être hors d'atteinte (dans une balustrade, un rocher) : on s'arrête au bout du chemin
      but.bout = ch[ch.length - 1];
      course = !!but.course || !!but.suspendue;
      const vmax = (course ? FOULEE.course * (m.haleine ?? 1) : FOULEE.marche) * vit * Math.min(1, 0.55 + (m.tonus ?? 1) * 0.6),
        vf = Math.min(vmax, Math.sqrt(2 * (course ? FOULEE.frein.course : FOULEE.frein.marche) * Math.max(0, reste - 0.01)), d > 0.02 ? 9 : 0);
      if (d > 1e-3) {
        const dir = [(c[0] - L.p[0]) / d, (c[1] - L.p[1]) / d],
          al = sp0 > 0.8 ? (L.v[0] * dir[0] + L.v[1] * dir[1]) / sp0 : 1,
          va = Math.min(vf, course && !m.mural ? voirMarche(dir, Math.min(d, 1 + (sp0 * sp0) / FOULEE.frein.course)) : 99);
        vise = [dir[0] * va * Math.max(0.3, al), dir[1] * va * Math.max(0.3, al)];
        capVoulu = Math.atan2(dir[0], dir[1]);
      }
      if (but.pivote) capVoulu = capDe(m.pose[0]);
      else if (but.face !== undefined && (!course || reste < 1)) capVoulu = but.face;
      else if (reste < 0.25) capVoulu = L.cap;
    }
    const am = (course || sp0 > 2.2 ? (Math.hypot(...vise) > sp0 ? FOULEE.elan.course : FOULEE.frein.course) : FOULEE.elan.marche) * dt,
      dv = [vise[0] - L.v[0], vise[1] - L.v[1]],
      nv = Math.hypot(...dv),
      kv = nv > am ? am / nv : 1;
    L.a = [L.a[0] + ((dv[0] * kv) / dt - L.a[0]) * 0.12, L.a[1] + ((dv[1] * kv) / dt - L.a[1]) * 0.12];
    L.v = [L.v[0] + dv[0] * kv, L.v[1] + dv[1] * kv];
    L.p = [L.p[0] + L.v[0] * dt, L.p[1] + L.v[1] * dt];
    const sp = Math.hypot(...L.v),
      dc = cvAngle(capVoulu - L.cap),
      wv = cvBorne(dc * 7, -FOULEE.tourne, FOULEE.tourne);
    L.w += cvBorne(wv - L.w, -60 * dt, 60 * dt);
    L.cap = cvAngle(L.cap + L.w * dt);
    // m.pose[0] donne le cap voulu quand il pivote sur place ; en marche, c'est la marche qui décide
    but?.pivote || (m.pose[0] = U.axeAngle([0, 1, 0], L.cap));
    L.capVoulu = capVoulu;
    // ── le cycle des pas
    const r = cvBorne((sp - 1.9) / 1.6, 0, 1),
      R = r * r * (3 - 2 * r),
      f = Math.max(1.9, 1.35 + 0.55 * sp - 0.035 * sp * sp),
      T = 2 / f,
      beta = 0.61 - 0.34 * R - 0.012 * Math.max(0, sp - 3.5),
      devant = 0.42 - 0.06 * R,
      large = 0.095 - 0.05 * R;
    L.phase = (L.phase + (dt / T) * (1 + 3 * cvBorne((0.93 - (L.portee ?? 1)) / 0.1, 0, 1))) % 1;
    const av = [Math.sin(L.cap), Math.cos(L.cap)],
      ga = [av[1], -av[0]],
      place = {};
    let poses = 0;
    for (const c of ["g", "d"]) {
      const P = L.pieds[c],
        s = c === "g" ? 1 : -1,
        x = (L.phase + (c === "g" ? 0 : 0.5)) % 1,
        reculons = L.v[0] * av[0] + L.v[1] * av[1] < -0.2;
      if (x < beta) {
        if (P.vol) ((P.vol = false), (P.p = P.vers), (P.cap = P.capVers), (P.t0 = L.t), m.appuiPose?.(c, sp));
        const u = x / beta,
          sig = reculons ? -0.5 : 1;
        P.tangage = u < 0.18 ? -(1 - R) * 17 * (1 - u / 0.18) * Math.min(1, sp) * sig + R * 4 : u > 0.55 ? Math.pow((u - 0.55) / 0.45, 1.5) * (34 + 16 * R) * Math.min(1, sp / 1.1) * Math.max(0, sig) : 0;
        P.ou = P.p;
        P.capOu = P.cap;
        poses++;
      } else {
        const u = (x - beta) / (1 - beta),
          tr = (1 - x) * T;
        if (!P.vol) ((P.vol = true), (P.marche = null), (P.vise = false), (P.de = P.p.slice()), (P.capDe = P.cap), (P.tg0 = P.tangage));
        // où poser ce pied : sous le passage du bassin, un peu devant
        let q = [L.p[0] + L.v[0] * (tr + beta * T * devant), L.p[1] + L.v[1] * (tr + beta * T * devant)];
        const capV = L.cap + L.w * Math.min(tr, 0.2);
        if (but && reste < sp * (tr + beta * T * devant) + 0.02) q = (but.bout ?? but.dest).slice();
        const A = [Math.sin(capV), Math.cos(capV)];
        q = [q[0] + A[1] * large * s, q[1] - A[0] * large * s];
        // en fin de pas, la marche visée ne change plus
        const vers = poserSur(q, A, P);
        if (!P.vise || tr > 0.13 || Math.abs(vers[1] - P.vers[1]) < 0.05) P.vers = vers;
        P.vise = true;
        P.reste = tr;
        P.capVers = capV + s * 0.1 * (1 - R);
        const w = u * u * (3 - 2 * u);
        let H = 0.05 + 0.05 * Math.min(1, sp / 1.4) + 0.2 * R + Math.max(0, P.vers[1] - P.de[1]) * 0.6 + Math.max(0, P.de[1] - P.vers[1]) * 0.3;
        // assez haut pour que la pointe passe au-dessus des marches et des pierres qui sont sur le trajet
        for (const v of [0.2, 0.4, 0.6, 0.8]) {
          const wv = v * v * (3 - 2 * v),
            x = P.de[0] + (P.vers[0] - P.de[0]) * wv,
            z = P.de[2] + (P.vers[2] - P.de[2]) * wv,
            sous = Math.max(m.K.sol(x, z), m.K.sol(x + A[0] * 0.18, z + A[1] * 0.18));
          H = Math.max(H, Math.min(0.5, (sous + 0.07 - P.de[1] - (P.vers[1] - P.de[1]) * wv) / Math.sin(Math.PI * Math.pow(v, 0.82))));
        }
        P.ou = [P.de[0] + (P.vers[0] - P.de[0]) * w, P.de[1] + (P.vers[1] - P.de[1]) * w + H * Math.sin(Math.PI * Math.pow(u, 0.82)), P.de[2] + (P.vers[2] - P.de[2]) * w];
        P.capOu = P.capDe + cvAngle(P.capVers - P.capDe) * w;
        const fin = -(1 - R) * 17 * Math.min(1, sp) + 4 * R;
        P.tangage = u < 0.35 ? P.tg0 + (18 + 52 * R) * Math.sin((u / 0.35) * 1.57) * Math.min(1, sp) : (P.tg0 + (18 + 52 * R) * Math.min(1, sp)) * Math.pow(1 - (u - 0.35) / 0.65, 1.6) + fin * ((u - 0.35) / 0.65);
      }
      // la semelle roule sur le talon puis sur la pointe
      const t = P.tangage * cvRad,
        rp = U.mul(U.axeAngle([0, 1, 0], P.capOu), U.axeAngle([1, 0, 0], t)),
        plat = U.axeAngle([0, 1, 0], P.capOu),
        bras = [0, -0.035, t > 0 ? 0.105 : -0.1],
        pivot = cvPlus([P.ou[0], P.ou[1] + 0.035, P.ou[2]], U.tourner(plat, bras));
      place[c] = { r: rp, p: cvMoins(pivot, U.tourner(rp, bras)) };
      place[c].ch = cvPlus(place[c].p, U.tourner(rp, cheville));
    }
    // ── le bassin
    const an = 2 * Math.PI * L.phase,
      cs = Math.cos(an),
      k = Math.min(1, sp / 1.3),
      cote = -Math.cos(an - Math.PI * beta) * (0.022 * k * (1 - R) + 0.006 * R),
      al = L.a[0] * av[0] + L.a[1] * av[1],
      lat = L.a[0] * ga[0] + L.a[1] * ga[1],
      pv = [cvBorne(al * 0.045 + 0.028 * sp * R + 0.02 * k, -0.24, 0.42), cvBorne(-lat * 0.045 - sp * L.w * 0.035, -0.3, 0.3)];
    for (const j of [0, 1]) L.penche[j] += (pv[j] - L.penche[j]) * Math.min(1, 9 * dt);
    const Rb = U.mul(
        U.axeAngle([0, 1, 0], L.cap - cs * (0.07 * k + 0.09 * R)),
        U.mul(U.axeAngle([1, 0, 0], L.penche[0] * 0.55), U.axeAngle([0, 0, 1], L.penche[1] * 0.7 + Math.sin(an) * 0.035 * k)),
      ),
      sx = L.p[0] - ga[0] * cote,
      sz = L.p[1] - ga[1] * cote,
      osc = -R * Math.min(0.055, 0.03 + 0.005 * sp) * Math.cos(2 * (an - Math.PI * beta)) - R * 0.035;
    let haut = 1e9;
    const lmax = (jambe.cuisse + jambe.tibia) * 0.993;
    for (const c of ["g", "d"]) {
      const h = U.tourner(Rb, cvMoins(os[Be["cuisse_" + c]].art.point, os[0].centre)),
        d2 = (sx + h[0] - place[c].ch[0]) ** 2 + (sz + h[2] - place[c].ch[2]) ** 2;
      if (!L.pieds[c].vol || poses === 0) haut = Math.min(haut, place[c].ch[1] + Math.sqrt(Math.max(0.16, lmax * lmax - d2)) - h[1]);
    }
    const solPose = poses ? Math.min(...["g", "d"].filter((c) => !L.pieds[c].vol).map((c) => L.pieds[c].p[1])) : (L.solDernier ?? 0);
    L.solDernier = solPose;
    L.portee = haut < 1e8 ? haut - solPose : 1;
    // le pied va se poser plus bas : le bassin descend avec lui, sans attendre l'appui
    for (const c of ["g", "d"]) {
      const P = L.pieds[c];
      if (!P.vol || !(P.vers[1] < solPose - 0.06)) continue;
      const h = U.tourner(Rb, cvMoins(os[Be["cuisse_" + c]].art.point, os[0].centre)),
        d2 = (L.p[0] + L.v[0] * P.reste + h[0] - P.vers[0]) ** 2 + (L.p[1] + L.v[1] * P.reste + h[2] - P.vers[2]) ** 2;
      // sans s'accroupir sur la jambe d'appui : la fin de la descente se prend à la réception
      haut = Math.min(haut, Math.max(solPose + 0.8, P.vers[1] + cheville[1] + 0.035 + Math.sqrt(Math.max(0.16, lmax * lmax - d2)) - h[1] + 1.1 * P.reste));
    }
    const yv = Math.min(haut, solPose + 0.99 + osc);
    L.vy = (L.vy ?? 0) + ((yv - L.y) * 420 - (L.vy ?? 0) * 38) * dt;
    L.y += L.vy * dt;
    L.y > haut + 0.004 && poses && ((L.y = Math.max(haut + 0.004, L.y - 2.6 * dt)), (L.vy = Math.min(L.vy, 0)));
    // ── le haut du corps
    const S = 24 * k + 26 * R,
      elev = (z) => 4 * R + S * z,
      coude = (z) => 14 + 8 * k + z * 9 * k + R * (72 + 14 * z),
      cible = hb({
        bras: {
          g: { leve: elev(-cs), vers: 8 - 14 * R, coude: coude(-cs), tourne: 10 * R, poignet: 4 },
          d: { leve: elev(cs), vers: 8 - 14 * R, coude: coude(cs), tourne: 10 * R, poignet: 4 },
        },
        jambes: { g: { leve: 22, genou: 34 }, d: { leve: 22, genou: 34 } },
        buste: { penche: 2 + (L.penche[0] / cvRad) * 0.45, tourne: cs * (8 * k + 12 * R), incline: Math.sin(an) * 2.4 * k },
        tete: { tourne: -cs * (3 * k + 3 * R), baisse: -(L.penche[0] / cvRad) * 0.7 },
      });
    let l = os.map((o, i) => (i ? (cible[i] ?? [0, 0, 0, 1]) : Rb));
    if (m.sabre?.etat === "main") Object.assign(l, sabreEnMarche(m, l, R, cs));
    // le regard suit l'adversaire s'il est devant
    const adv = adversaire(),
      racine = [sx, L.y, sz];
    if (adv) {
      const s0 = cvCorps(os, l, racine),
        T3 = s0[Be.torse],
        v = U.tourner(U.inv(T3.r), cvMoins(adv.lire()[Be.tete].p, s0[Be.tete].p)),
        an2 = Math.atan2(v[0], v[2]) / cvRad;
      if (Math.abs(an2) < 95) {
        const q = db({ tourne: cvBorne(an2, -62, 62), baisse: cvBorne(-Math.atan2(v[1], Math.hypot(v[0], v[2])) / cvRad, -35, 35) })[Be.tete];
        l[Be.tete] = U.mul(l[Be.tete], cvExp(cvFois(cvLog(U.mul(U.inv(l[Be.tete]), q)), 0.8 * cvBorne((95 - Math.abs(an2)) / 25, 0, 1))));
      }
    }
    // on part de la pose réelle, sans saut
    const e0 = cvBorne(L.t / 0.22, 0, 1);
    if (e0 < 1) {
      const w = e0 * e0 * (3 - 2 * e0);
      l = l.map((q, i) => (/cuisse|tibia|pied/.test(os[i].nom) ? q : U.mul(L.depuis[i], cvExp(cvFois(cvLog(U.mul(U.inv(L.depuis[i]), q)), w)))));
    }
    for (const c of ["g", "d"]) {
      l = cvAtteindre(os, l, racine, "pied_" + c, cvPlus(place[c].ch, U.tourner(place[c].r, [0, 0, 0])), { garde: 0.998 });
      const s1 = cvCorps(os, l, racine);
      l[Be["pied_" + c]] = Ii(os[Be["pied_" + c]], U.mul(U.inv(s1[Be["tibia_" + c]].r), place[c].r));
    }
    const s = cvCorps(os, l, racine);
    L.avant = s;
    conduire(s, l, ici, dt, 22);
    m.debout = true;
    L.sp = sp;
    // ── arrivé ?
    const pieds = ["g", "d"].every((c) => !L.pieds[c].vol);
    if (but) {
      if (reste < 0.06 && sp < 0.35 && (but.pivote ? Math.abs(cvAngle(capDe(m.pose[0]) - L.cap)) < 0.06 : true) && (pieds || L.t > 0.25)) {
        if (but === m.marche) {
          but.face !== undefined && (L.capVoulu = but.face);
          m.finirMarche("arrivee");
        } else m.frein = null;
        poser();
      }
    } else if (sp < 0.3) poser();
    return true;
  }
  return {
    mener,
    quitter,
    rompre,
    get etat() {
      return L;
    },
  };
}
