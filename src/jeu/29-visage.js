// ─────────────────────────────────────────────────────────────────────────────
// La tête : un crâne sculpté (arcades, nez et narines, lèvres, menton, oreilles) sur lequel
// le visage est peint. Assez fin pour qu'on puisse s'approcher à quelques centimètres.
// Repères : X le long de la joue (m, gauche +), Y la hauteur au-dessus du centre de la tête.
// ─────────────────────────────────────────────────────────────────────────────
var TETE_Y = 1.66,
  TETE_ANNEAUX = [
    [1.533, 0.004, 0.005, 0.052],
    [1.536, 0.02, 0.022, 0.049],
    [1.545, 0.037, 0.041, 0.042],
    [1.565, 0.059, 0.069, 0.026],
    [1.592, 0.079, 0.088, 0.012],
    [1.625, 0.0935, 0.103, 0.004],
    [1.66, 0.1, 0.111, 0],
    [1.7, 0.0995, 0.112, 0],
    [1.735, 0.086, 0.099, -0.002],
    [1.763, 0.056, 0.068, -0.004],
    [1.778, 0.012, 0.014, -0.004],
    [1.7785, 0.001, 0.001, -0.004],
  ],
  cloche = (v, s) => Math.exp((-0.5 * v * v) / (s * s)),
  STYLE_VISAGE = { nez: 1, aile: 1, arete: 0, arcade: 1, menton: 1, levres: 1, joue: 1, creux: 1 };
function anneauTete(y) {
  const A = TETE_ANNEAUX;
  let k = 0;
  for (; k < A.length - 2 && y > A[k + 1][0]; ) k++;
  const [a, b, c, d] = [A[Math.max(0, k - 1)], A[k], A[k + 1], A[Math.min(A.length - 1, k + 2)]],
    t = Math.max(0, Math.min(1, (y - b[0]) / (c[0] - b[0])));
  return [1, 2, 3].map((i) => {
    const pa = b[0] - a[0] > 1e-6 ? ((c[i] - a[i]) / (c[0] - a[0])) * (c[0] - b[0]) : c[i] - b[i],
      pb = d[0] - c[0] > 1e-6 ? ((d[i] - b[i]) / (d[0] - b[0])) * (c[0] - b[0]) : c[i] - b[i],
      t2 = t * t,
      t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * b[i] + (t3 - 2 * t2 + t) * pa + (3 * t2 - 2 * t3) * c[i] + (t3 - t2) * pb;
  });
}
// de combien la peau s'avance, en mètres
function modeleVisage(X, Y, s) {
  const x = Math.abs(X),
    pont = Math.max(0, Math.min(1, (0.016 - Y) / 0.05)),
    large = Math.max(0, 1 - (X / 0.0175) ** 2) ** 0.7,
    arc = -0.0553 + 0.0011 * cloche(x - 0.0042, 0.003);
  let d = 0;
  // le nez : arête, bosse, bout, ailes, narines
  d += s.nez * (0.0022 + 0.0118 * pont ** 1.25) * cloche(X, 0.0044 + 0.0016 * pont) * lisseEntre(0.026, 0.008, Y) * lisseEntre(-0.0432, -0.0375, Y);
  d += s.arete * 0.0016 * cloche(X, 0.005) * cloche(Y + 0.008, 0.007);
  d += s.nez * 0.0036 * cloche(X, 0.0058) * cloche(Y + 0.0345, 0.0048);
  d += s.aile * 0.0058 * cloche(x - 0.0093, 0.0034) * cloche(Y + 0.0375, 0.0038);
  d -= 0.0032 * cloche(x - 0.0052, 0.0021) * cloche(Y + 0.0418, 0.0016);
  // sous le nez, les lèvres
  d += 0.0006 * cloche(x - 0.0042, 0.0016) * cloche(Y + 0.0485, 0.0042) - 0.001 * cloche(X, 0.0019) * cloche(Y + 0.0485, 0.0042);
  d += s.levres * (0.0027 * cloche(Y - arc, 0.0024) + 0.0034 * cloche(Y + 0.0645, 0.0031)) * large - 0.0018 * cloche(Y + 0.0592, 0.0011) * large;
  d -= 0.0014 * cloche(x - 0.0175, 0.0026) * cloche(Y + 0.0594, 0.0026);
  // menton, joues, tempes
  d += -0.0019 * cloche(Y + 0.0757, 0.0045) * cloche(X, 0.013) + s.menton * 0.0055 * cloche(Y + 0.097, 0.0105) * cloche(X, 0.0155);
  d += s.joue * 0.0028 * cloche(x - 0.053, 0.0165) * cloche(Y + 0.029, 0.0125) - s.creux * 0.0024 * cloche(x - 0.056, 0.016) * cloche(Y + 0.064, 0.0145);
  d -= 0.0022 * cloche(x - 0.088, 0.02) * cloche(Y - 0.018, 0.02);
  // l'orbite, l'œil dedans, l'arcade au-dessus
  d += -0.0047 * cloche(x - 0.03, 0.0145) * cloche(Y - 0.001, 0.0098) + 0.0036 * cloche(x - 0.032, 0.0108) * cloche(Y + 0.0058, 0.0076);
  d -= 0.002 * cloche(x - 0.0132, 0.0045) * cloche(Y + 0.001, 0.007);
  d += s.arcade * 0.0024 * cloche(x - 0.025, 0.0175) * cloche(Y - 0.0215, 0.0062);
  return d;
}
function pointTete(az, y, s) {
  const [rx, rz, z] = anneauTete(y),
    Sa = Math.sin(az),
    Ca = Math.cos(az),
    d = Math.abs(az) < 1.7 ? modeleVisage(az * 0.101, y - TETE_Y, s) : 0,
    n = Math.hypot(Sa * 0.75, Ca);
  return [Sa * rx + (d * Sa * 0.75) / n, y, z + Ca * rz + (d * Ca) / n];
}
// des pas serrés là où le relief est fin
function graduer(de, a, pas) {
  const L = [de];
  for (; L.at(-1) < a - 1e-9; ) L.push(Math.min(a, L.at(-1) + pas(L.at(-1))));
  L.length > 2 && L.at(-1) - L.at(-2) < 0.35 * pas(a) && L.splice(-2, 1);
  return L;
}
function sculpterTete(e, couleur, style = {}) {
  const s = { ...STYLE_VISAGE, ...style },
    demi = graduer(0, Math.PI, (a) => (a < 0.2 ? 0.0125 : a < 0.46 ? 0.022 : a < 0.95 ? 0.045 : 0.16)),
    az = [...demi.slice(1, -1).reverse().map((a) => -a), ...demi],
    ys = graduer(1.533, 1.7785, (y) => {
      const Y = y - TETE_Y;
      return Y < -0.112 ? 0.003 : Y < -0.075 ? 0.0045 : Y < -0.028 ? 0.0013 : Y < 0.03 ? 0.0032 : Y < 0.095 ? 0.009 : 0.005;
    }),
    n = az.length,
    pos = [],
    nor = [],
    ind = [],
    uv = [];
  for (const y of ys)
    for (const a of az) {
      const p = pointTete(a, y, s),
        h = 0.0011,
        da = cvMoins(pointTete(a + h * 10, y, s), pointTete(a - h * 10, y, s)),
        dy = cvMoins(pointTete(a, Math.min(1.7784, y + h), s), pointTete(a, Math.max(1.5331, y - h), s));
      (pos.push(p), nor.push(cvUnite(cvCroix(da, dy))), uv.push(a / 1.75 + 0.5, (y - TETE_Y + 0.008) / 0.22 + 0.5));
      (y < 1.5335 || y > 1.7782) && nor.splice(-1, 1, [0, y > TETE_Y ? 1 : -1, 0]);
    }
  for (let j = 0; j < ys.length - 1; j++)
    for (let i = 0; i < n; i++) {
      const a = j * n + i,
        b = j * n + ((i + 1) % n);
      ind.push(a, b, b + n, a, b + n, a + n);
    }
  e.maille(pos, nor, ind, couleur, tr("tete"));
  // le masque peint épouse exactement la même peau
  const vus = new Map(),
    p2 = [],
    n2 = [],
    u2 = [],
    i2 = [],
    prendre = (k) => {
      if (!vus.has(k)) {
        (vus.set(k, vus.size), p2.push(pos[k][0], pos[k][1] - TETE_Y, pos[k][2]), n2.push(...nor[k]), u2.push(uv[2 * k], uv[2 * k + 1]));
      }
      return vus.get(k);
    };
  for (let q = 0; q < ind.length; q += 3) {
    const T = ind.slice(q, q + 3);
    T.every((k) => Math.abs(uv[2 * k] - 0.5) < 0.56 && Math.abs(uv[2 * k + 1] - 0.5) < 0.53) && i2.push(...T.map(prendre));
  }
  const g = new Pn();
  (g.setAttribute("position", new Yt(p2, 3)), g.setAttribute("normal", new Yt(n2, 3)), g.setAttribute("uv", new Yt(u2, 2)), g.setIndex(i2));
  for (const [, c] of Ap) oreille(e, c, couleur);
  cou(e, couleur, s);
  return g;
}
// l'oreille : l'ourlet, le creux, l'anthélix, la conque, le tragus et le lobe
function oreille(e, cote, couleur) {
  const O = [cote * 0.0965, 1.6435, -0.004],
    pen = 0.42,
    inc = -0.2,
    B0 = [cote * Math.sin(pen), 0, -Math.cos(pen)],
    N0 = [cote * Math.cos(pen), 0, Math.sin(pen)],
    H = [0, Math.cos(inc), 0].map((v, k) => v + B0[k] * -Math.sin(inc)),
    B = [0, 1, 2].map((k) => B0[k] * Math.cos(inc) + [0, Math.sin(inc), 0][k]),
    F = 36,
    R = 15,
    masque = (f, a, b, m) => lisseEntre(a - m, a + m, f) * (1 - lisseEntre(b - m, b + m, f)),
    relief = (r, f) => {
      const b = r * Math.sin(f),
        a = r * Math.cos(f),
        tour = masque(f < 4.4 ? f : f - 6.283, -1.35, 2.75, 0.45);
      return (
        0.0042 * cloche(r - 0.9, 0.085) * tour -
        0.0016 * cloche(r - 0.71, 0.07) * tour +
        0.003 * cloche(r - 0.5, 0.1) * masque(f, 0.35, 2.9, 0.4) -
        0.0062 * cloche(Math.hypot(b + 0.22, a + 0.1), 0.25) +
        0.0042 * cloche(b + 0.68, 0.14) * cloche(a + 0.1, 0.17) +
        0.0022 * cloche(b + 0.05, 0.4) * cloche(a + 0.78, 0.2)
      );
    },
    point = (r, f, dos) => {
      const c = Math.cos(f),
        b = r * 0.0172 * Math.sin(f) * (1 + 0.24 * c),
        a = r * 0.0315 * c * (c < 0 ? 0.94 : 1),
        n = dos ? -0.0055 * (1 - r * r) ** 0.5 - 0.0005 : relief(r, f) * lisseEntre(1, 0.93, r) + 0.0012;
      return [0, 1, 2].map((k) => O[k] + B[k] * b + H[k] * a + N0[k] * n);
    };
  for (const dos of [false, true]) {
    const pos = [],
      nor = [],
      ind = [],
      ton = [];
    for (let j = 0; j <= R; j++)
      for (let i = 0; i < F; i++) {
        const r = Math.max(0.001, j / R),
          f = (i / F) * 2 * Math.PI,
          d1 = cvMoins(point(Math.min(1, r + 0.02), f, dos), point(Math.max(0.001, r - 0.02), f, dos)),
          d2 = cvMoins(point(r, f + 0.03, dos), point(r, f - 0.03, dos));
        let N = cvUnite(cvCroix(d1, d2));
        (N[0] * N0[0] + N[2] * N0[2] < 0 !== dos && (N = N.map((v) => -v)), pos.push(point(r, f, dos)), nor.push(N), ton.push(dos ? 1 : 1 - 34 * Math.max(0, -relief(r, f))));
      }
    for (let j = 0; j < R; j++)
      for (let i = 0; i < F; i++) {
        const a = j * F + i,
          b = j * F + ((i + 1) % F),
          t = [a, a + F, b + F, a, b + F, b];
        ind.push(...(cote > 0 !== dos ? t.reverse() : t));
      }
    const base = new rn(couleur),
      c = new rn();
    e.maille(pos, nor, ind, (k) => "#" + c.copy(base).multiplyScalar(Math.max(0.55, ton[k])).getHexString(), tr("tete"));
  }
}
// le cou : les deux muscles en V, la pomme d'Adam
function cou(e, couleur, s) {
  const muscles = (a, u) => {
    const V = 0.95 - 0.72 * u; // de derrière l'oreille vers le creux du cou
    return 1 + 0.085 * (cloche(a - V, 0.17) + cloche(a - 2 * Math.PI + V, 0.17)) + (s.pomme ?? 0.06) * cloche(Math.min(a, 2 * Math.PI - a), 0.17) * cloche(u - 0.5, 0.17);
  };
  const N = 9;
  e.anneaux(
    Array.from({ length: N }, (_, k) => {
      const y = 1.575 - (0.135 * k) / (N - 1),
        r = (1.575 - y) * 0.08;
      return { y, rx: 0.043 + r + 0.012 * lisseEntre(1.47, 1.44, y), rz: 0.046 + r, z: -0.012, os: y > 1.55 ? tr("tete", 0.65, "torse") : y > 1.5 ? tr("tete", 0.65 - ((1.55 - y) / 0.05) * 0.5, "torse") : tr("torse") };
    }),
    { cotes: 32, couleur, pli: (a, k) => muscles(a, k / (N - 1)) },
  );
}
// ── La peinture du visage ────────────────────────────────────────────────────
// Toutes les mesures sont dans un carré de 512 ; k est la finesse (2 : 1024, 4 : 2048)
function peindreVisage(e, traits, mine, k) {
  const { iris: t, sourcils: n, ferme: r = 0, epais: i = 12, marque: s = null, levre = "#a34d44", cils = "#1d161c", ombre = "120,62,48" } = traits,
    [o, l] = mine.split(" "),
    u = $y[o] ?? $y.neutre,
    f = u.paupiere ?? 0,
    p = u.iris ?? 1,
    [d, c] = u.sourcil ?? [0, 0],
    h = (u.lueur && zD[l]) || t,
    H = Si(3),
    trace = (pts, w, coul) => {
      ((e.lineWidth = w), (e.strokeStyle = coul), e.beginPath(), e.moveTo(pts[0], pts[1]));
      (pts.length === 6 ? e.quadraticCurveTo(...pts.slice(2)) : e.lineTo(pts[2], pts[3]), e.stroke());
    },
    // un trait effilé : plein au milieu, pointu aux deux bouts
    plume = (x0, y0, x1, y1, x2, y2, w, coul, debut = 0.15) => {
      const P = [],
        Q = [],
        M = 16;
      for (let q = 0; q <= M; q++) {
        const v = q / M,
          a = (1 - v) * (1 - v),
          b = 2 * v * (1 - v),
          g = v * v,
          X = a * x0 + b * x1 + g * x2,
          Y = a * y0 + b * y1 + g * y2,
          tx = (1 - v) * (x1 - x0) + v * (x2 - x1),
          ty = (1 - v) * (y1 - y0) + v * (y2 - y1),
          L = Math.hypot(tx, ty) || 1,
          W = (w / 2) * Math.min(1, debut + v * 3) * Math.min(1, (1 - v) * 2.2 + 0.04);
        (P.push([X - (ty / L) * W, Y + (tx / L) * W]), Q.unshift([X + (ty / L) * W, Y - (tx / L) * W]));
      }
      ((e.fillStyle = coul), e.beginPath());
      for (const [q, z] of [...P, ...Q].entries()) q ? e.lineTo(...z) : e.moveTo(...z);
      (e.closePath(), e.fill());
    };
  (e.setTransform(k, 0, 0, k, 0, 0), e.clearRect(0, 0, 512, 512), (e.lineCap = "round"), (e.lineJoin = "round"));
  // le grain de la peau, visible seulement de tout près
  if (k >= 4)
    for (let q = 0; q < 2600; q++) {
      const a = H() * 6.283,
        R = Math.sqrt(H()),
        X = 256 + Math.cos(a) * R * 175,
        Y = 330 + Math.sin(a) * R * 130,
        v = 0.35 + 0.5 * H();
      ((e.fillStyle = H() < 0.62 ? `rgba(${ombre},${0.03 + (traits.taches ?? 0.04) * H()})` : "rgba(255,240,226,.10)"), e.beginPath(), e.arc(X, Y, v, 0, 7), e.fill());
    }
  // le nez : ombre sous le bout, narines, pli des ailes, un éclat sur le bout
  ((e.fillStyle = `rgba(${ombre},.20)`), e.beginPath(), e.ellipse(256, 334, 25, 7, 0, 0, 7), e.fill());
  for (const g of [-1, 1]) {
    (e.save(), e.translate(256, 0), e.scale(g, 1));
    (plume(8.5, 334.5, 15, 328.5, 21.5, 334, 5.2, "rgba(66,26,24,.92)", 0.35), plume(28, 316, 39, 323, 31, 336, 2.6, `rgba(${ombre},.72)`, 0.1), plume(5, 337, 7, 343, 6, 352, 1.6, `rgba(${ombre},.22)`));
    e.restore();
  }
  plume(249, 321, 252, 312, 260, 309, 4.4, "rgba(255,250,242,.55)", 0.3);
  plume(253.5, 296, 254.5, 280, 254, 262, 2.4, "rgba(255,250,242,.22)", 0.2);
  // les yeux
  for (const g of [-1, 1]) {
    (e.save(), e.translate(256 + g * 92, 250), e.scale(g, 1));
    const haut = (x) => r * 16 + f * 1.6 + x,
      bord = r * 10 + f;
    if (u.oeil) {
      u.oeil === "serre"
        ? (plume(54, -22, 8, -6, -36, 9, 12, cils), plume(-36, 7, 8, 20, 50, 29, 10, cils), trace([-46, -8, -54, 6, -46, 22], 2.4, `rgba(${ombre},.5)`))
        : (plume(-50, 8, 2, 40, 58, 2, 12, cils), trace([-34, -8, 6, 4, 46, -10], 2.4, `rgba(${ombre},.45)`));
      for (let q = 0; q < 6; q++) plume(22 + q * 6, 21 - q * 2.9, 27 + q * 6.4, 27 - q * 3, 31 + q * 7, 30 - q * 4, 3.2, cils, 1);
    } else {
      const contour = () => {
        (e.beginPath(), e.moveTo(-48, 9), e.quadraticCurveTo(-20, -34 + haut(0), 51, -22 + bord), e.quadraticCurveTo(48, 30, 8, 36), e.quadraticCurveTo(-30, 34, -48, 9), e.closePath());
      };
      (contour(), (e.fillStyle = "#fbf7f0"), e.fill(), e.save(), e.clip());
      ((e.fillStyle = "#dcd3da"), e.beginPath(), e.ellipse(2, 44, 62, 16, 0, 0, 7), e.fill());
      if (k >= 2) {
        // coin de l'œil et petites veines
        ((e.fillStyle = "#e6a196"), e.beginPath(), e.ellipse(-45, 10, 9, 6.5, 0.2, 0, 7), e.fill(), (e.fillStyle = "#f6cfc6"), e.beginPath(), e.ellipse(-43.5, 9, 3, 2, 0.2, 0, 7), e.fill());
        for (let q = 0; q < 7; q++) {
          const y = -6 + q * 5;
          trace(q % 2 ? [50, y, 42, y + 3 * H(), 34, y + 5 * H() - 2] : [-40, 8 + q * 2.4, -34, 6 + q * 3, -28, 8 + q * 2.6 + 3 * H()], 0.5, "rgba(196,92,84,.30)");
        }
      }
      const b = 4 + (u.perdu ? g * 9 : 0),
        A = 24.5 * p,
        E = 34 * p,
        D = e.createRadialGradient(b, 14 * p, 3, b, 4, 36 * p);
      (D.addColorStop(0, h[0]), D.addColorStop(0.55, h[0]), D.addColorStop(1, h[1]));
      ((e.fillStyle = D), e.beginPath(), e.ellipse(b, 4, A, E, 0, 0, 7), e.fill(), e.save(), e.beginPath(), e.ellipse(b, 4, A, E, 0, 0, 7), e.clip());
      // l'iris : ses fibres, le haut dans l'ombre, l'anneau sombre
      const F = k >= 4 ? 110 : k >= 2 ? 52 : 0;
      for (let q = 0; q < F; q++) {
        const a = (q / F) * 6.283 + 0.08 * H(),
          v0 = 0.36 + 0.14 * H(),
          v1 = 0.72 + 0.26 * H();
        trace([b + Math.cos(a) * A * v0, 4 + Math.sin(a) * E * v0, b + Math.cos(a + 0.03) * A * v1, 4 + Math.sin(a + 0.03) * E * v1], (k >= 4 ? 0.7 : 1.1) * (0.6 + 0.8 * H()), q % 3 ? "rgba(255,236,190,.30)" : "rgba(40,14,10,.30)");
      }
      ((e.globalAlpha = 0.62), (e.fillStyle = h[1]), e.beginPath(), e.ellipse(b, 4 - 15 * p, A * 1.05, 23 * p, 0, 0, 7), e.fill(), (e.globalAlpha = 1));
      ((e.lineWidth = 4.2), (e.strokeStyle = "rgba(28,14,18,.80)"), e.beginPath(), e.ellipse(b, 4, A - 1, E - 1, 0, 0, 7), e.stroke());
      ((e.lineWidth = 3), (e.strokeStyle = "rgba(255,244,214,.42)"), e.beginPath(), e.ellipse(b, 5, A * 0.72, E * 0.74, 0, 0.5, 2.6), e.stroke(), e.restore());
      u.lueur
        ? ((e.fillStyle = h[0]), e.beginPath(), e.ellipse(b, 6, 15, 21, 0, 0, 7), e.fill(), (e.fillStyle = "#fff"), e.beginPath(), e.ellipse(b, 6, 6, 10, 0, 0, 7), e.fill())
        : ((e.fillStyle = "#17121a"),
          e.beginPath(),
          e.ellipse(b, 3, 10 * p, 16 * p, 0, 0, 7),
          e.fill(),
          (e.fillStyle = "#fff"),
          e.beginPath(),
          e.ellipse(b - g * 9 * p, 4 - 13 * p, 7 * p, 8.5 * p, 0.25 * g, 0, 7),
          e.fill(),
          (e.fillStyle = "rgba(255,255,255,.75)"),
          e.beginPath(),
          e.ellipse(b + g * 9.5 * p, 4 + 15 * p, 3 * p, 4 * p, 0, 0, 7),
          e.fill());
      // l'ombre de la paupière, le bord humide
      const O = e.createLinearGradient(0, -30 + haut(0) * 0.5, 0, 6 + haut(0) * 0.5);
      (O.addColorStop(0, "rgba(40,24,40,.50)"), O.addColorStop(0.55, "rgba(40,24,40,.24)"), O.addColorStop(1, "rgba(40,24,40,0)"), (e.fillStyle = O), e.fillRect(-60, -50, 130, 60 + haut(0) * 0.5), e.restore());
      k >= 2 && trace([-34, 29, 8, 39.5, 45, 16], 2, "rgba(232,168,156,.85)");
      // paupière du haut : épaisse et effilée, ses cils, son pli
      plume(-52, 13, -20, -38 + haut(0), 63, -25 + bord, 13.5, cils, 0.25);
      plume(-34, -20 + haut(0) * 0.7, 2, -50 + haut(0), 58, -41 + bord, 2.6, `rgba(${ombre},.60)`, 0.1);
      for (let q = 0; q < 7; q++) {
        const v = q / 6,
          x = 18 + v * 40,
          y = -19 + haut(0) * 0.55 - v * 5 + v * (bord - haut(0) * 0.55);
        plume(x, y, x + 5 + 6 * v, y - 3 - 2 * v, x + 9 + 10 * v, y - 9 - 2 * v, 3.6, cils, 1);
      }
      // paupière du bas
      plume(-34, 30, 8, 42, 50, 15, 3.8, cils, 0.1);
      trace([-22, 46, 10, 54, 40, 40], 2, `rgba(${ombre},.22)`);
    }
    // le sourcil : une masse, puis ses poils
    const S = [-46, -42 + r * 10 + d, 10, -71 + (d + c) / 2, 66, -57 + c],
      q0 = (v, z) => (1 - v) * (1 - v) * S[z] + 2 * v * (1 - v) * S[z + 2] + v * v * S[z + 4];
    ((e.globalAlpha = k >= 2 ? 0.86 : 1), plume(...S, i * 1.18, n, 0.55), (e.globalAlpha = 1));
    if (k >= 2) {
      const N = k >= 4 ? 74 : 34,
        base = new rn(n),
        P = new rn();
      for (let q = 0; q < N; q++) {
        const v = q / N,
          X = q0(v, 0),
          Y = q0(v, 1) + (H() - 0.35) * i * 0.75 * (1 - 0.55 * v),
          a = -0.95 + 1.15 * v + 0.25 * (H() - 0.5),
          L = i * (0.75 + 0.5 * H());
        plume(X, Y + i * 0.2, X + Math.cos(a) * L * 0.6, Y + Math.sin(a) * L * 0.6, X + Math.cos(a + 0.25) * L * 1.25, Y + Math.sin(a + 0.25) * L, k >= 4 ? 1.3 : 1.9, "#" + P.copy(base).multiplyScalar(0.62 + 0.75 * H()).getHexString(), 0.8);
      }
    }
    if (u.goutte && g === 1)
      ((e.fillStyle = "#d9f1ff"), (e.strokeStyle = "#6fa7c9"), (e.lineWidth = 4), e.beginPath(), e.moveTo(74, -96), e.quadraticCurveTo(96, -58, 76, -52), e.quadraticCurveTo(56, -56, 74, -96), e.closePath(), e.fill(), e.stroke());
    e.restore();
  }
  if (o === "sonne" || o === "ko")
    for (const g of [-1, 1]) for (const b of [0, 16]) trace([256 + g * (96 + b), 306, 256 + g * (86 + b), 322], 5, `rgba(${ombre},.35)`);
  // la bouche : fermée, elle a de vraies lèvres
  if (u.bouche === "neutre" || u.bouche === "serree") {
    const m = u.bouche === "serree" ? 3 : 0,
      z = (v) => (m ? 379 - 8.5 * (1 - (v / 38) ** 2) : 372 + 3.4 * (1 - (v / 38) ** 2));
    ((e.globalAlpha = 0.34), (e.fillStyle = levre), e.beginPath(), e.moveTo(218, z(-38) + m), e.quadraticCurveTo(238, 361 + m, 249, 360 + m), e.quadraticCurveTo(256, 364 + m, 263, 360 + m), e.quadraticCurveTo(276, 361 + m, 294, z(38) + m), e.quadraticCurveTo(256, 2 * z(0) - z(38) + m, 218, z(-38) + m), e.fill());
    ((e.globalAlpha = 0.22), e.beginPath(), e.moveTo(222, z(-34)), e.quadraticCurveTo(256, 2 * z(0) - z(34), 290, z(34)), e.quadraticCurveTo(276, 391 + m, 256, 392 + m), e.quadraticCurveTo(236, 391 + m, 222, z(-34)), e.fill(), (e.globalAlpha = 1));
    if (k >= 4) for (let q = -13; q <= 13; q++) trace([256 + q * 2.1, z(q * 2.1) + 3, 256 + q * 2.25, 388 + m - q * q * 0.05], 0.5, "rgba(120,50,44,.20)");
    (plume(242, 385 + m, 255, 388 + m, 268, 384 + m, 3, "rgba(255,240,232,.42)", 0.2), plume(214, z(-38) + 1, 256, 2 * z(0) - z(38) + 1, 298, z(38) - 1, m ? 6.4 : 5, "#6e2f2a", 0.2));
    for (const g of [-1, 1]) trace([256 + g * 42, z(38) - 2, 256 + g * 45.5, z(38) + 3], 2.2, `rgba(${ombre},.55)`);
    trace([240, 404 + m, 256, 409 + m, 272, 404 + m], 2.4, `rgba(${ombre},.28)`);
  } else FD[u.bouche](e);
  s?.(e, k);
}
// Le visage peint : ses mines sont dessinées une fois, plus finement quand la caméra s'approche
function masquePeint(geometrie, traits) {
  const pages = new Map();
  let taille = 1024,
    mine = "neutre";
  const page = (a) => {
      const cle = taille + a;
      let o = pages.get(cle);
      if (o) return (pages.delete(cle), pages.set(cle, o), o);
      const l = document.createElement("canvas");
      ((l.width = l.height = taille), peindreVisage(l.getContext("2d"), traits, a, taille / 512), (o = new Yo(l)), (o.colorSpace = ei), (o.anisotropy = 8), pages.set(cle, o));
      const fins = [...pages.keys()].filter((x) => x.startsWith("2048"));
      fins.length > 4 && (pages.get(fins[0]).dispose(), pages.delete(fins[0]));
      return o;
    },
    matiere = new $s({ map: page(mine), transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1.5, polygonOffsetUnits: -2, gradientMap: Oc }),
    montrer = () => {
      const o = page(mine);
      matiere.map !== o && (matiere.map = o);
    };
  return {
    geometrie,
    matiere,
    exprimer(a) {
      ((mine = a), montrer());
    },
    detailler(pres) {
      const T = pres ? 2048 : 1024;
      T !== taille && ((taille = T), montrer());
    },
    vider() {
      for (const a of pages.values()) a.dispose();
      pages.clear();
    },
  };
}

// ── Les cheveux ──────────────────────────────────────────────────────────────
// une mèche : une lame souple, bombée, striée, plus claire à mi-longueur
function meche(e, t, n, r, i = r * 0.45, s = [1, 0, 0]) {
  const a = new Jv(new Ne(...e), new Ne(...t), new Ne(...n)),
    o = 14,
    C = 18,
    pos = [],
    nor = [],
    ton = [],
    ind = [],
    f = new Ne(...s),
    centre = new Ne(0, 1.66, 0),
    P = [];
  for (let M = 0; M <= o; M++) {
    const y = M / o,
      m = a.getPoint(y),
      S = a.getTangent(y),
      c = f.clone().addScaledVector(S, -f.dot(S)).normalize(),
      E = c.clone().cross(S);
    E.dot(m.clone().sub(centre)) < 0 && E.negate();
    const A = M === o ? 0.012 : (1 - y ** 2.4) * (0.78 + 0.5 * Math.min(1, y * 3));
    P.push(
      Array.from({ length: C }, (_, k) => {
        const g = (k / C) * 6.2832,
          x = Math.cos(g),
          z = Math.sin(g),
          strie = 1 + (z > 0 ? 0.13 * Math.cos(x * 11 + 0.6) : 0),
          bosse = z > 0 ? (1 - 0.35 * x * x) * strie : 0.75;
        return m.clone().addScaledVector(c, x * r * A).addScaledVector(E, z * i * A * bosse);
      }),
    );
    for (let k = 0; k < C; k++) {
      const x = Math.cos((k / C) * 6.2832);
      ton.push((0.86 + 0.2 * cloche(y - 0.34, 0.16) - 0.12 * y) * (1 + 0.05 * Math.cos(x * 11 + 0.6)));
    }
  }
  const d1 = new Ne(),
    d2 = new Ne();
  for (let M = 0; M <= o; M++)
    for (let k = 0; k < C; k++) {
      (d1.subVectors(P[M][(k + 1) % C], P[M][(k + C - 1) % C]), d2.subVectors(P[Math.min(o, M + 1)][k], P[Math.max(0, M - 1)][k]), d1.cross(d2).normalize());
      const m = a.getPoint(M / o);
      (d1.dot(P[M][k].clone().sub(m)) < 0 && d1.negate(), pos.push(...P[M][k].toArray()), nor.push(...d1.toArray()));
    }
  const v = (M, k) => M * C + (k % C),
    p = new Ne(),
    q = new Ne();
  for (let M = 0; M < o; M++)
    for (let k = 0; k < C; k++) ind.push([v(M, k), v(M, k + 1), v(M + 1, k + 1)], [v(M, k), v(M + 1, k + 1), v(M + 1, k)]);
  // toutes les faces vers l'extérieur
  const lire = (k, w) => w.set(pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]);
  for (const T of ind) {
    const A = lire(T[0], new Ne());
    (p.copy(lire(T[1], q)).sub(A), lire(T[2], q).sub(A), p.cross(q));
    p.x * nor[3 * T[0]] + p.y * nor[3 * T[0] + 1] + p.z * nor[3 * T[0] + 2] < 0 && T.reverse();
  }
  const g = new Pn();
  (g.setAttribute("position", new Yt(pos, 3)), g.setAttribute("normal", new Yt(nor, 3)), g.setAttribute("ton", new Yt(ton, 1)), g.setIndex(ind.flat()));
  return g;
}
// la calotte : la même masse, creusée de sillons qui descendent de l'épi
function calotte(rayon, ouverture, { ex = 0.96, ey = 0.98, incline = -0.5, y = 1.672, z = -0.006, sillons = 34, creux = 0.018 } = {}) {
  const F = 128,
    R = 26,
    pos = [],
    ind = [],
    ton = [];
  for (let j = 0; j <= R; j++)
    for (let i = 0; i < F; i++) {
      const u = (j / R) * ouverture,
        a = (i / F) * 6.2832,
        s = Math.sin(a * sillons + 2 * Math.sin(a * 5)) * lisseEntre(0.15, 0.6, u),
        r = rayon * (1 + creux * s - (j === R ? 0.02 : 0));
      (pos.push(Math.sin(u) * Math.sin(a) * r, Math.cos(u) * r, Math.sin(u) * Math.cos(a) * r), ton.push(0.9 + 0.05 * s + 0.14 * cloche(u - 0.75, 0.2)));
    }
  for (let j = 0; j < R; j++)
    for (let i = 0; i < F; i++) {
      const a = j * F + i,
        b = j * F + ((i + 1) % F);
      ind.push(a, a + F, b + F, a, b + F, b);
    }
  const g = new Pn();
  (g.setAttribute("position", new Yt(pos, 3)), g.setAttribute("ton", new Yt(ton, 1)), g.setIndex(ind), g.computeVertexNormals());
  return g.scale(ex, ey, 1).rotateX(incline).translate(0, y, z);
}
