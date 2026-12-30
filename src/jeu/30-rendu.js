function JI(e, t = !1) {
  const n = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    i = new Set(Object.keys(e[0].morphAttributes)),
    s = {},
    a = {},
    o = e[0].morphTargetsRelative,
    l = new Pn();
  l.morphTargetsRelative = o;
  let u = 0;
  for (let f = 0; f < e.length; ++f) {
    const p = e[f];
    let d = 0,
      c = 0;
    if (n !== (p.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const h in p.attributes) {
      if (!r.has(h))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              '. All geometries must have compatible attributes; make sure "' +
              h +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (s[h] === void 0 && (s[h] = []), s[h].push(p.attributes[h]), d++);
    }
    if (d !== r.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (o !== p.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const h in p.morphAttributes) {
      if (!i.has(h))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      if (p.morphAttributes[h].length !== e[0].morphAttributes[h].length)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              '. All geometries must have the same number of morph targets for the "' +
              h +
              '" morph attribute.',
          ),
          null
        );
      (a[h] === void 0 && (a[h] = []), a[h].push(p.morphAttributes[h]), c++);
    }
    if (c !== i.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            f +
            ". Make sure all geometries have the same number of morph attributes.",
        ),
        null
      );
    if (t) {
      let h;
      if (n) h = p.index.count;
      else if (p.attributes.position !== void 0) h = p.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              f +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (l.addGroup(u, h, f), (u += h));
    }
  }
  if (n) {
    let f = 0;
    const p = [];
    for (let d = 0; d < e.length; ++d) {
      const c = e[d].index;
      for (let h = 0; h < c.count; ++h) p.push(c.getX(h) + f);
      f += e[d].attributes.position.count;
    }
    l.setIndex(p);
  }
  for (const f in s) {
    const p = Ny(s[f]);
    if (!p) return (console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + f + " attribute."), null);
    l.setAttribute(f, p);
  }
  for (const f in a) {
    const p = a[f][0].length;
    if (p !== 0) {
      ((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[f] = []));
      for (let d = 0; d < p; ++d) {
        const c = [];
        for (let g = 0; g < a[f].length; ++g) c.push(a[f][g][d]);
        const h = Ny(c);
        if (!h)
          return (console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + f + " morphAttribute."), null);
        l.morphAttributes[f].push(h);
      }
    }
  }
  return l;
}
function Ny(e) {
  let t,
    n,
    r,
    i = -1,
    s = 0;
  for (let u = 0; u < e.length; ++u) {
    const f = e[u];
    if ((t === void 0 && (t = f.array.constructor), t !== f.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((n === void 0 && (n = f.itemSize), n !== f.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((r === void 0 && (r = f.normalized), r !== f.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((i === -1 && (i = f.gpuType), i !== f.gpuType))
      return (
        console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),
        null
      );
    s += f.count * n;
  }
  const a = new t(s),
    o = new ti(a, n, r);
  let l = 0;
  for (let u = 0; u < e.length; ++u) {
    const f = e[u];
    if (f.isInterleavedBufferAttribute) {
      const p = l / n;
      for (let d = 0, c = f.count; d < c; d++)
        for (let h = 0; h < n; h++) {
          const g = f.getComponent(d, h);
          o.setComponent(d + p, h, g);
        }
    } else a.set(f.array, l);
    l += f.count * n;
  }
  return (i !== void 0 && (o.gpuType = i), o);
}
var Lr = (e, t, n) => new Ne(e, t, n),
  QI = () => new dn();
function _r(e, t = 1) {
  if (e.index) {
    const r = e.toNonIndexed();
    (e.dispose(), (e = r));
  }
  for (const r of Object.keys(e.attributes)) ["position", "normal"].includes(r) || e.deleteAttribute(r);
  e.attributes.normal || e.computeVertexNormals();
  const n = e.attributes.position.count;
  return (e.setAttribute("teinte", new ti(new Float32Array(n).fill(t), 1)), e);
}
var Ir = (e) => JI(e.map((t) => (t.attributes.teinte ? t : _r(t)))),
  Ti = (e, t, n, r) => e.translate(t, n, r);
function hr(e, t, n, r = 0.03, i = 1) {
  r = Math.min(r, e * 0.4, t * 0.4, n * 0.4);
  const s = [];
  for (const a of [-1, 1])
    for (const o of [-1, 1])
      for (const l of [-1, 1]) {
        const u = (a * e) / 2,
          f = (o * t) / 2,
          p = (l * n) / 2;
        s.push(Lr(u - a * r, f, p - l * r), Lr(u, f - o * r, p - l * r), Lr(u - a * r, f - o * r, p));
      }
  return _r(new yp(s), i);
}
function v1(e, t, n, r, { assise: i = 0.5, longueur: s = 1.3 } = {}) {
  const a = [],
    o = Math.max(1, Math.round(t / i)),
    l = t / o;
  for (let u = 0; u < o; u++) {
    let f = -e / 2,
      p = u % 2 === 1;
    for (; f < e / 2 - 0.001;) {
      let d = s * (0.75 + 0.5 * r()) * (p ? 0.55 : 1);
      ((p = !1),
        e / 2 - f - d < s * 0.45 && (d = e / 2 - f),
        a.push(Ti(hr(d - 0.012, l - 0.008, n - r() * 0.03, 0.028, 0.9 + 0.2 * r()), f + d / 2, -t / 2 + l * (u + 0.5), 0)),
        (f += d));
    }
  }
  return a;
}
function vo(e, t = 20, n = null, r = 1) {
  const i = [],
    s = (p, d) => {
      const c = ((d % t) / t) * Math.PI * 2,
        [h, g] = e[p];
      return [Math.sin(c) * h, g + (n ? n(c, p) : 0), Math.cos(c) * h];
    },
    a = new Pn(),
    o = [];
  for (let p = 0; p < e.length; p++) for (let d = 0; d <= t; d++) i.push(...s(p, d));
  for (let p = 0; p < e.length - 1; p++)
    for (let d = 0; d < t; d++) {
      const c = p * (t + 1) + d,
        h = c + 1,
        g = c + t + 1,
        b = g + 1;
      o.push(c, h, b, c, b, g);
    }
  (a.setAttribute("position", new Yt(i, 3)), a.setIndex(o));
  const l = _r(a, r),
    u = l.attributes.position,
    f = l.attributes.normal;
  l.computeVertexNormals();
  for (let p = 0; p < u.count; p += 3) {
    let d = 0;
    d = Lr(f.getX(p), f.getY(p), f.getZ(p)).y;
    const h = Math.abs(d) > 0.92,
      g = Math.sqrt(Math.max(0, 1 - d * d));
    if (!h)
      for (let b = 0; b < 3; b++) {
        const M = u.getX(p + b),
          y = u.getZ(p + b),
          m = Math.hypot(M, y) || 1;
        f.setXYZ(p + b, (M / m) * g, d, (y / m) * g);
      }
  }
  return l;
}
function KI(e, t, n = 8, r = 1) {
  const i = new Vd(e.map((f) => Lr(...f))),
    s = Math.max(6, e.length * 4),
    a = [],
    o = [],
    l = i.computeFrenetFrames(s);
  for (let f = 0; f <= s; f++) {
    const p = i.getPointAt(f / s),
      d = t(f / s);
    for (let c = 0; c <= n; c++) {
      const h = (c / n) * Math.PI * 2,
        g = l.normals[f]
          .clone()
          .multiplyScalar(Math.cos(h) * d)
          .addScaledVector(l.binormals[f], Math.sin(h) * d);
      a.push(p.x + g.x, p.y + g.y, p.z + g.z);
    }
  }
  for (let f = 0; f < s; f++)
    for (let p = 0; p < n; p++) {
      const d = f * (n + 1) + p,
        c = d + 1,
        h = d + n + 1,
        g = h + 1;
      o.push(d, g, c, d, h, g);
    }
  const u = new Pn();
  return (u.setAttribute("position", new Yt(a, 3)), u.setIndex(o), u.computeVertexNormals(), _r(u, r));
}
function Oy(e, t, n, r = !0) {
  const i = Si(n),
    s = [
      [0.001, -t / 2],
      [e, -t / 2],
    ],
    a = Math.max(1, Math.round(t / 1.15)),
    o = t / a;
  for (let p = 1; p < a; p++) {
    const d = -t / 2 + p * o;
    s.push([e, d - 0.025], [e - 0.03, d - 0.008], [e - 0.03, d + 0.008], [e, d + 0.025]);
  }
  s.push([e, t / 2 - (r ? 0.02 : 0.04)], [e * (r ? 0.86 : 0.95), t / 2], [0.001, t / 2 - (r ? 0.1 : 0)]);
  const l = s.length,
    u = i() * 6.28,
    f = (p) => -0.5 * Pt(Math.max(0, Math.sin(p + u)), 2) - 0.12 * Math.abs(Math.sin(p * 3 + u * 2)) - 0.05 * Math.abs(Math.sin(p * 7));
  return vo(
    s,
    24,
    r ? (p, d) => (d >= l - 3 ? f((Math.round((p * 24) / 6.2832) / 24) * 6.2832) * (d === l - 1 ? 0.6 : 1) * Math.min(1, t / 3 + 0.3) : 0) : null,
  );
}
var eD = (e, t, n) => e.h * (0.52 * n + 0.48 * Pt(n, 2.3)) + 0.5 * Pt(Math.abs(t), 5) * Pt(1 - n, 2);
function xp(e, t, n, r) {
  const i = e.a + (e.a2 - e.a) * r,
    s = e.b + (e.b2 - e.b) * r,
    a = eD(e, n, r);
  return t === 0 ? Lr(n * i, a, s) : t === 1 ? Lr(i, a, -n * s) : t === 2 ? Lr(-n * i, a, -s) : Lr(-i, a, n * s);
}
function Uy(e) {
  const t = [],
    n = [],
    r = [];
  for (let a = 0; a < 4; a++) {
    const o = [],
      l = [];
    for (let b = 0; b <= 8; b++) for (let M = 0; M <= 18; M++) o.push(...xp(e, a, (M / 18) * 2 - 1, b / 8).toArray());
    for (let b = 0; b < 8; b++)
      for (let M = 0; M < 18; M++) {
        const y = b * 19 + M,
          m = y + 1,
          S = y + 18 + 1,
          C = S + 1;
        l.push(y, m, C, y, C, S);
      }
    const u = new Pn();
    (u.setAttribute("position", new Yt(o, 3)), u.setIndex(l), u.computeVertexNormals(), t.push(_r(u, 0.82)));
    const f = u.attributes ? new Pn() : null;
    (f.setAttribute(
      "position",
      new Yt(
        o.map((b, M) => (M % 3 === 1 ? b - 0.16 : b)),
        3,
      ),
    ),
      f.setIndex(l.slice().reverse()),
      f.computeVertexNormals(),
      n.push(_r(f, 0.55)));
    const p = a % 2 ? e.b : e.a,
      d = Math.round((p * 2) / 0.38);
    for (let b = 0; b <= d; b++) {
      const M = -p + 0.08 + (b * (p * 2 - 0.16)) / d,
        y = [];
      for (let m = 0; m <= 6; m++) {
        const S = m / 6,
          C = a % 2 ? e.b + (e.b2 - e.b) * S : e.a + (e.a2 - e.a) * S;
        if (Math.abs(M) > C + 0.02) break;
        y.push(
          xp(e, a, Math.max(-1, Math.min(1, M / C)), S)
            .add(Lr(0, 0.02, 0))
            .toArray(),
        );
      }
      if (y.length > 1) {
        t.push(ah(y, 0.075, 1));
        const m = y[0];
        r.push(Ti(new _i(0.085, 6, 4), m[0], m[1] + 0.01, m[2]));
      }
    }
    const c = [];
    for (let b = 0; b <= 18; b++)
      c.push(
        xp(e, a, (b / 18) * 2 - 1, 0)
          .add(Lr(0, -0.09, 0))
          .toArray(),
      );
    n.push(ah(c, 0.09, 0.9));
    const h = [];
    for (let b = 0; b <= 6; b++)
      h.push(
        xp(e, a, 1, b / 6)
          .add(Lr(0, 0.07, 0))
          .toArray(),
      );
    t.push(ah(h, 0.15, 1.08));
    const g = xp(e, a, 1, 0);
    r.push(Ti(new _i(0.17, 8, 6), g.x, g.y + 0.14, g.z));
  }
  if (e.b2 < 0.5) {
    const a = [];
    for (let o = -6; o <= 6; o++) a.push([(o / 6) * (e.a2 + 0.3), e.h + 0.14 + 0.5 * Pt(Math.abs(o / 6), 4), 0]);
    t.push(ah(a, 0.22, 1.1));
    for (const o of [-1, 1]) r.push(Ti(new Vv(0.2, 0.75, 6), o * (e.a2 + 0.3), e.h + 0.95, 0));
  }
  return [
    { matiere: "tuile", geo: Ir(t) },
    { matiere: "laque", geo: Ir(n) },
    { matiere: "or", geo: Ir(r) },
  ];
}
function ah(e, t, n) {
  const r = [],
    i = [],
    s = e.length;
  for (let p = 0; p < s; p++) {
    const d = Lr(...e[p]),
      c = Lr(...e[Math.min(s - 1, p + 1)])
        .sub(Lr(...e[Math.max(0, p - 1)]))
        .normalize(),
      h = Lr(-c.z, 0, c.x).normalize(),
      g = h.clone().cross(c).negate();
    g.y < 0 && g.negate();
    for (const [b, M] of [
      [-1, 0],
      [-0.6, 0.75],
      [0.6, 0.75],
      [1, 0],
    ]) {
      const y = d
        .clone()
        .addScaledVector(h, b * t)
        .addScaledVector(g, M * t);
      r.push(y.x, y.y, y.z);
    }
  }
  for (let p = 0; p < s - 1; p++)
    for (let d = 0; d < 3; d++) {
      const c = p * 4 + d,
        h = c + 1,
        g = c + 4,
        b = g + 1;
      i.push(c, h, b, c, b, g);
    }
  i.push(0, 2, 1, 0, 3, 2);
  const a = (s - 1) * 4;
  i.push(a, a + 1, a + 2, a, a + 2, a + 3);
  const o = new Pn();
  (o.setAttribute("position", new Yt(r, 3)), o.setIndex(i));
  const l = _r(o, n);
  l.computeVertexNormals();
  const u = l.attributes.normal;
  let f = 0;
  for (let p = 0; p < Math.min(u.count, (s - 1) * 18); p++) f += u.getY(p);
  if (f < 0) {
    const p = l.attributes.position.array;
    for (let d = 0; d < p.length; d += 9)
      for (let c = 0; c < 3; c++) {
        const h = p[d + 3 + c];
        ((p[d + 3 + c] = p[d + 6 + c]), (p[d + 6 + c] = h));
      }
    l.computeVertexNormals();
  }
  return l;
}
var Fy = (e, t, n, r, i) =>
    Array.from({ length: r }, (s, a) => Ti(hr(e / r - 0.015, t, n, 0.012, 0.85 + 0.3 * i()), -e / 2 + ((a + 0.5) * e) / r, 0, 0)),
  zy = {
    marche: (e, t) => {
      const [n, r, i] = e.forme.t.map((s) => s * 2);
      return [
        {
          matiere: "dalle",
          geo: Ir([
            hr(n - 0.02, r, i - 0.02, 0.02),
            ...v1(n, r - 0.004, 0.42, t, { assise: 1, longueur: 1.7 }).map((s) => Ti(s, 0, 0.003, i / 2 - 0.21)),
          ]),
        },
      ];
    },
    pente: (e) => [{ matiere: "dalle", geo: _r(new yp(e.forme.points.map((t) => Lr(...t)))) }],
    socleColonne: (e) => [
      {
        matiere: "pierre",
        geo: vo(
          [
            [0.001, -e.forme.h],
            [e.forme.r, -e.forme.h],
            [e.forme.r, 0.02],
            [e.forme.r * 0.86, e.forme.h],
            [0.001, e.forme.h],
          ],
          20,
        ),
      },
    ],
    colonne: (e) => {
      const { r: t, h: n } = e.forme,
        r = (i, s) =>
          vo(
            [
              [t + 0.004, i - s],
              [t + 0.03, i - s + 0.02],
              [t + 0.03, i + s - 0.02],
              [t + 0.004, i + s],
            ],
            20,
          );
      return [
        {
          matiere: "laque",
          geo: vo(
            [
              [t, -n],
              [t, n - 0.02],
              [0.001, n],
            ],
            20,
          ),
        },
        { matiere: "or", geo: Ir([r(-n + 0.3, 0.17), r(-n + 0.62, 0.05), r(n - 0.75, 0.1)]) },
      ];
    },
    porte: (e, t) => {
      const [n, r, i] = e.forme.t.map((o) => o * 2),
        s = [-1.55, 0.1, 1.75].map((o) => Ti(hr(n + 0.01, 0.13, i + 0.05, 0.015), 0, o, 0)),
        a = [];
      for (const o of [-1.55, 0.1, 1.75])
        for (let l = 0; l < 5; l++) for (const u of [-1, 1]) a.push(Ti(new _i(0.035, 6, 4), -n / 2 + ((l + 0.5) * n) / 5, o, u * (i / 2 + 0.03)));
      return [
        { matiere: "boisSombre", geo: Ir(Fy(n, r, i, 5, t)) },
        { matiere: "or", geo: Ir([...s, ...a]) },
      ];
    },
    panneau: (e, t) => {
      const [n, r, i] = e.forme.t.map((s) => s * 2);
      return [
        { matiere: "boisSombre", geo: Ir(Fy(n, r, i, 6, t)) },
        { matiere: "laque", geo: Ir([-r / 2 + 0.15, 0.2, r / 2 - 0.15].map((s) => Ti(hr(n, 0.24, i + 0.04, 0.02), 0, s, 0))) },
      ];
    },
    linteau: (e) => {
      const [t, n, r] = e.forme.t.map((i) => i * 2);
      return [
        { matiere: "laque", geo: hr(t - 0.3, n, r, 0.04) },
        { matiere: "or", geo: Ir([-1, 1].map((i) => Ti(hr(0.16, n + 0.02, r + 0.02, 0.03), i * (t / 2 - 0.08), 0, 0))) },
      ];
    },
    linteauBas: (e) => {
      const [t, n, r] = e.forme.t.map((i) => i * 2);
      return [{ matiere: "boisRouge", geo: hr(t, n, r, 0.03) }];
    },
    plafond: (e) => {
      const [t, n, r] = e.forme.t.map((a) => a * 2),
        i = [];
      for (let a = -6; a <= 6; a++)
        for (const o of [-1, 1])
          for (let l = 0; l < 3; l++)
            i.push(
              Ti(hr(0.2 + l * 0.13, 0.15, 0.5 + l * 0.2, 0.02, 0.85 + 0.12 * l), a * 1.02, -n / 2 - 0.42 + l * 0.17, o * (r / 2 - 0.9 + l * 0.08)),
            );
      const s = Array.from({ length: 34 }, (a, o) => Ti(hr(0.12, 0.13, r + 2.6, 0.015, 0.95), -8 + (o * 16) / 33, n / 2 - 0.02, 0));
      return [
        { matiere: "laque", geo: Ir([hr(t, n, r, 0.04), ...i]) },
        { matiere: "boisRouge", geo: Ir(s) },
      ];
    },
    toitBas: (e) => Uy(e.toit),
    toitHaut: (e) => Uy(e.toit),
    etage: (e) => {
      const [t, n, r] = e.forme.t.map((s) => s * 2),
        i = [];
      for (let s = 0; s <= 8; s++)
        for (const a of [-1, 1]) i.push(Ti(hr(0.17, n, 0.12, 0.015), -t / 2 + 0.08 + (s * (t - 0.16)) / 8, 0, a * (r / 2)));
      for (const s of [-n / 2 + 0.1, n / 2 - 0.1]) i.push(Ti(hr(t + 0.1, 0.18, r + 0.14, 0.02), 0, s, 0));
      return [
        { matiere: "platre", geo: hr(t - 0.02, n - 0.02, r - 0.02, 0.01) },
        { matiere: "laque", geo: Ir(i) },
      ];
    },
    soclePilier: (e) => {
      const [t, n, r] = e.forme.t.map((i) => i * 2);
      return [{ matiere: "pierre", geo: hr(t, n, r, 0.05) }];
    },
    basePilier: (e) => {
      const { r: t, h: n } = e.forme,
        r = t / 1.2;
      return [
        {
          matiere: "pierre",
          geo: vo(
            [
              [t, -n],
              [t * 1.005, -n * 0.55],
              [t * 0.99, -n * 0.1],
              [r * 1.08, n * 0.55],
              [r * 1.06, n],
            ],
            24,
          ),
        },
      ];
    },
    pilier: (e) => {
      const { r: t, h: n } = e.forme,
        r = [{ matiere: "pierre", geo: Oy(t, n * 2, e.graine) }];
      if (e.anneau) {
        const i = n > 1.5 ? -n * 0.1 : n * 0.45,
          s = new Qo(t + 0.02, 0.06, 6, 28);
        (s.rotateX(Math.PI / 2), r.push({ matiere: "or", geo: Ti(_r(s), 0, i, 0) }));
      }
      return r;
    },
    tambour: (e) => [{ matiere: "pierre", geo: Oy(e.forme.r, e.forme.h * 2, e.graine, !1) }],
    ruine: (e, t) => {
      const [n, r, i] = e.forme.t.map((s) => s * 2);
      return [{ matiere: "pierre", geo: Ir(v1(n, r, i, t, { assise: 0.42, longueur: 0.95 })) }];
    },
    rocher: (e) => [{ matiere: "roche", geo: _r(new yp(e.forme.points.map((t) => Lr(...t)))) }],
    butte: (e) => [{ matiere: "herbe", geo: _r(new yp(e.forme.points.map((t) => Lr(...t)))) }],
    bordure: (e, t) => {
      const [n, r, i] = e.forme.t.map((o) => o * 2),
        s = Math.max(n, i),
        a = Ir(v1(s, r, Math.min(n, i), t, { assise: 1, longueur: 1.8 }));
      return (i > n && a.rotateY(Math.PI / 2), [{ matiere: "pierre", geo: a }]);
    },
    tronc: (e) => {
      const { r: t, h: n } = e.forme,
        r = n * 2,
        i = vo(
          [
            [t * 1.5, -n - 0.02],
            [t * 1.18, -n + 0.16],
            [t, -n + 0.55],
            [t * 0.94, 0],
            [t * 0.86, n],
          ],
          11,
          null,
        ),
        s = i.attributes.position;
      for (let a = 0; a < s.count; a++) {
        const o = s.getY(a),
          l = Math.atan2(s.getX(a), s.getZ(a)),
          u = 1 + 0.1 * Math.sin(l * 5) * Math.max(0, 1 - (o + n) / 0.9);
        (s.setX(a, s.getX(a) * u), s.setZ(a, s.getZ(a) * u));
      }
      return [{ matiere: "ecorce", geo: i, hauteur: r }];
    },
  };
function tD(e) {
  const t = Si(77),
    n = [],
    r = QI(),
    i = new Cr(),
    s = Lr(1, 1, 1);
  for (const a of e.solides)
    if (!a.invisible) {
      if (!zy[a.piece]) throw new Error("pièce sans forme visible : " + a.piece);
      r.compose(Lr(...a.pos), i.set(...a.rot), s);
      for (const o of zy[a.piece](a, t)) (o.geo.applyMatrix4(r), n.push({ solide: a, matiere: o.matiere, geo: o.geo }));
    }
  return n;
}
function nD(e = 256) {
  const t = Si(4242),
    n = new Uint8Array(e * e * 4);
  for (let i = 0; i < 4; i++) {
    const s = new Float32Array(e * e);
    for (const [o, l] of [
      [6, 1],
      [13, 0.55],
      [29, 0.3],
      [61, 0.14],
    ]) {
      const u = Float32Array.from({ length: o * o }, t);
      for (let f = 0; f < e; f++)
        for (let p = 0; p < e; p++) {
          const d = (p / e) * o,
            c = (f / e) * o,
            h = Math.floor(d),
            g = Math.floor(c),
            b = d - h,
            M = c - g,
            y = b * b * (3 - 2 * b),
            m = M * M * (3 - 2 * M),
            S = (h + 1) % o,
            C = (g + 1) % o;
          s[f * e + p] += l * ((u[g * o + h] * (1 - y) + u[g * o + S] * y) * (1 - m) + (u[C * o + h] * (1 - y) + u[C * o + S] * y) * m);
        }
    }
    Uint32Array.from(s.keys())
      .sort((o, l) => s[o] - s[l])
      .forEach((o, l) => {
        n[o * 4 + i] = Math.round((l / (e * e - 1)) * 255);
      });
  }
  const r = new uo(n, e, e);
  return ((r.wrapS = r.wrapT = Go), (r.magFilter = ui), (r.minFilter = Ma), (r.generateMipmaps = !0), (r.needsUpdate = !0), r);
}
var rD = nD(),
  oh = new uo(new Uint8Array([70, 70, 70, 255, 165, 165, 165, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1);
((oh.magFilter = oh.minFilter = Ur), (oh.needsUpdate = !0));
var iD = `
varying float vTeinte; varying vec3 vMP; varying vec3 vMN;
uniform sampler2D uBruit; uniform vec3 uClair; uniform vec3 uSombre; uniform vec3 uMousse; uniform vec3 uMousse2; uniform vec4 uParts; uniform float uEchelle;
float net(float seuil, float v) { float w = max(fwidth(v), 0.002) * 0.8; return smoothstep(seuil - w, seuil + w, v); }
`;
function Xr({
  base: e,
  clair: t = e,
  sombre: n = e,
  mousse: r = "#86a03f",
  mousse2: i = "#5f7f35",
  parts: s = [0.3, 0.25, 0, 0],
  echelle: a = 1,
  dalles: o = null,
  ...l
}) {
  const u = new $s({ color: e, gradientMap: oh, ...l }),
    f = {
      uBruit: { value: rD },
      uClair: { value: new rn(t) },
      uSombre: { value: new rn(n) },
      uMousse: { value: new rn(r) },
      uMousse2: { value: new rn(i) },
      uParts: { value: new er(...s) },
      uEchelle: { value: a },
      uDalles: { value: o },
    };
  return (
    (u.onBeforeCompile = (p) => {
      (Object.assign(p.uniforms, f),
        (p.vertexShader = p.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
attribute float teinte; varying float vTeinte; varying vec3 vMP; varying vec3 vMN;`,
          )
          .replace(
            "#include <project_vertex>",
            `#include <project_vertex>
        vec4 mpt = vec4(transformed, 1.0); vec3 mnt = objectNormal;
        #ifdef USE_INSTANCING
          mpt = instanceMatrix * mpt; mnt = mat3(instanceMatrix) * mnt;
        #endif
        vMP = (modelMatrix * mpt).xyz; vMN = mat3(modelMatrix) * mnt; vTeinte = teinte;`,
          )),
        (p.fragmentShader = p.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
` +
              iD +
              (o ? "uniform sampler2D uDalles;" : ""),
          )
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
        { vec3 an = abs(normalize(vMN)); vec2 uvp = (an.y > 0.6 ? vMP.xz : an.x > an.z ? vMP.zy : vMP.xy) * uEchelle;
          vec4 g1 = texture2D(uBruit, uvp * 0.085), g2 = texture2D(uBruit, uvp * 0.43 + 0.31);
          ${o ? "if (an.y > 0.6) diffuseColor.rgb = texture2D(uDalles, vMP.xz / 12.0).rgb;" : ""}
          float tc = g1.r * 0.5 + g2.g * 0.5, ts = g1.g * 0.45 + g2.r * 0.55;
          vec3 lc = ${o ? "diffuseColor.rgb * 1.13" : "uClair"}, so = ${o ? "diffuseColor.rgb * 0.84" : "uSombre"};
          diffuseColor.rgb = mix(diffuseColor.rgb, lc, net(1.0 - uParts.x, tc)); diffuseColor.rgb = mix(diffuseColor.rgb, so, net(1.0 - uParts.y, ts));
          diffuseColor.rgb *= vTeinte;
          float part = vMN.y > 0.55 ? uParts.z : uParts.w;
          if (part > 0.0) { float mo = g1.b * 0.62 + g2.a * 0.38; float k = net(1.0 - part, mo); vec3 vert = mix(uMousse, uMousse2, net(0.56, g2.b * 0.6 + g1.a * 0.4)); diffuseColor.rgb = mix(diffuseColor.rgb, vert, k); }
        }`,
          )));
    }),
    (u.customProgramCacheKey = () => "peinte" + (o ? "D" : "")),
    u
  );
}
function Lc(e = "#2a2329", t = 1) {
  const n = new Gn({ color: e, side: Kr });
  return (
    (n.onBeforeCompile = (r) => {
      r.vertexShader = r.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
attribute vec3 normalLisse;`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
        { vec4 c0 = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            c0 = instanceMatrix * c0;
          #endif
          #ifdef USE_SKINNING
            c0 = skinMatrix * c0;
          #endif
          float dc = length((modelViewMatrix * c0).xyz); transformed += normalLisse * clamp(dc * 0.0015, 0.0005, 0.045) * ${t.toFixed(2)}; }`,
        );
    }),
    (n.customProgramCacheKey = () => "encre" + t),
    n
  );
}
function Ic(e) {
  const t = e.attributes.position,
    n = e.attributes.normal,
    r = new Map(),
    i = (a) => Math.round(t.getX(a) * 500) + "," + Math.round(t.getY(a) * 500) + "," + Math.round(t.getZ(a) * 500);
  for (let a = 0; a < t.count; a++) {
    const o = i(a),
      l = r.get(o) || [0, 0, 0];
    ((l[0] += n.getX(a)), (l[1] += n.getY(a)), (l[2] += n.getZ(a)), r.set(o, l));
  }
  const s = new Float32Array(t.count * 3);
  for (let a = 0; a < t.count; a++) {
    const o = r.get(i(a)),
      l = Math.hypot(...o) || 1;
    s.set([o[0] / l, o[1] / l, o[2] / l], a * 3);
  }
  return (e.setAttribute("normalLisse", new ti(s, 3)), e);
}
function sD(e = 8) {
  const r = 170.66666666666666,
    i = document.createElement("canvas");
  i.width = i.height = 2048;
  const s = i.getContext("2d"),
    a = Si(99),
    o = ["#c6b999", "#b9ad90", "#d0c4a4", "#afa388", "#c0b292", "#a59a83", "#cabe9f"];
  ((s.fillStyle = "#5b5040"), s.fillRect(0, 0, 2048, 2048));
  const l = [];
  let u = 0;
  for (; u < 12 - 0.01;) {
    let p = 0.72 + 0.5 * a();
    (12 - u - p < 0.6 && (p = 12 - u), l.push([u, p]), (u += p));
  }
  for (const [p, d] of l) {
    const c = a() * 2;
    let h = c;
    const g = c + 12;
    for (; h < g - 0.01;) {
      let b = 0.95 + 1.25 * a();
      g - h - b < 0.8 && (b = g - h);
      const M = 0.018,
        y = o[Math.floor(a() * o.length)],
        m = () => (a() - 0.5) * 0.03,
        S = [
          [h + M + m(), p + M + m()],
          [h + b - M + m(), p + M + m()],
          [h + b - M + m(), p + d - M + m()],
          [h + M + m(), p + d - M + m()],
        ],
        C = a() < 0.16 ? [a(), a(), a()] : null;
      for (const E of [0, -12]) {
        if (h + b + E < 0 || h + E > 12) continue;
        const A = S.map(([D, v]) => [(D + E) * r, v * r]);
        if (
          (s.beginPath(),
          A.forEach(([D, v], L) => (L ? s.lineTo(D, v) : s.moveTo(D, v))),
          s.closePath(),
          (s.fillStyle = y),
          s.fill(),
          (s.lineWidth = 5),
          (s.lineJoin = "round"),
          (s.strokeStyle = "rgba(255,246,218,.5)"),
          s.beginPath(),
          s.moveTo(A[3][0] + 4, A[3][1] - 4),
          s.lineTo(A[0][0] + 4, A[0][1] + 4),
          s.lineTo(A[1][0] - 4, A[1][1] + 4),
          s.stroke(),
          (s.strokeStyle = "rgba(70,56,44,.34)"),
          (s.lineWidth = 6),
          s.beginPath(),
          s.moveTo(A[1][0] - 4, A[1][1] + 4),
          s.lineTo(A[2][0] - 4, A[2][1] - 4),
          s.lineTo(A[3][0] + 4, A[3][1] - 4),
          s.stroke(),
          C)
        ) {
          ((s.strokeStyle = "rgba(80,66,52,.75)"), (s.lineWidth = 3), s.beginPath());
          let D = A[0][0] + (A[1][0] - A[0][0]) * (0.2 + 0.6 * C[0]),
            v = A[0][1];
          s.moveTo(D, v);
          for (let L = 1; L <= 4; L++) ((D += Math.sin(L * 9 + C[1] * 9) * 0.12 * r), (v += ((d * r) / 4) * (0.6 + 0.4 * C[2])), s.lineTo(D, v));
          s.stroke();
        }
      }
      h += b;
    }
  }
  const f = new Yo(i);
  return ((f.colorSpace = ei), (f.wrapS = f.wrapT = Go), (f.anisotropy = e), f);
}
var Ko = new Ne(-0.55, 0.62, 0.56).normalize(),
  aD = {
    jaune: ["#ffe04a", "#fbc51d", "#e39a12", "#a8650f", "#5f3a12"],
    orange: ["#f7b52c", "#e08a17", "#b96511", "#7d420f", "#472812"],
    vert: ["#7fae4a", "#55893c", "#376a34", "#24492a", "#17301f"],
    sapin: ["#5c8f4d", "#3e7040", "#2a5434", "#1c3b28", "#12281d"],
  },
  oD = (e, t) => {
    const n = new Pn();
    return (
      n.setAttribute(
        "position",
        new Yt(
          t.flatMap((r) => e[r]),
          3,
        ),
      ),
      n.computeVertexNormals(),
      n
    );
  },
  g1 = () =>
    oD(
      [
        [-0.13, -0.05, 0],
        [0.02, -0.1, 0.01],
        [0.15, -0.01, 0],
        [0.05, 0.1, -0.01],
        [-0.09, 0.07, 0.01],
      ],
      [0, 1, 2, 0, 2, 3, 0, 3, 4],
    );
function By(e, { densite: t = 1 } = {}) {
  const n = new br(),
    r = [],
    i = [],
    s = [],
    a = new Fr(),
    o = new rn();
  for (const f of e) {
    const p = Si(f.graine),
      d = f.taille,
      c = aD[f.essence],
      h = [],
      g = f.y || 0,
      b = 6 + Math.floor(p() * 2);
    for (let y = 0; y < b; y++) {
      const m = (y / b) * 6.283 + p() * 0.7,
        S = (1.25 + 0.55 * p()) * d;
      h.push([Math.cos(m) * S, f.hauteur + (0.5 + 0.7 * p()) * d, Math.sin(m) * S, (1 + 0.3 * p()) * d]);
    }
    h.push(
      [0, f.hauteur + 1.1 * d, 0, 1.45 * d],
      [0.3 * d, f.hauteur + 2 * d, -0.2 * d, 1.25 * d],
      [-0.6 * d, f.hauteur + 1.75 * d, 0.4 * d, 1.05 * d],
    );
    for (let y = 0; y < 4; y++) {
      const m = h[Math.floor((y * b) / 4)];
      s.push(
        KI(
          [
            [f.x, g + f.hauteur - 0.35 * d, f.z],
            [f.x + m[0] * 0.3, g + f.hauteur + 0.15 * d, f.z + m[2] * 0.3],
            [f.x + m[0] * 0.8, g + m[1] - 0.1, f.z + m[2] * 0.8],
          ],
          (S) => f.rayon * (0.62 - 0.42 * S),
          7,
        ),
      );
    }
    const M = [0, f.hauteur + 1 * d, 0];
    for (const [y, m, S, C] of h) {
      const E = new Ws(C * 0.86, 1);
      (E.scale(1, 0.72, 1), E.translate(f.x + y, g + m, f.z + S), i.push({ g: _r(E), couleur: c[4] }));
      const A = Math.round(((330 * C * C) / (d * d)) * t);
      for (let D = 0; D < A; D++) {
        const v = 1 - (2 * (D + 0.5)) / A,
          L = Math.sqrt(1 - v * v),
          w = D * 2.39996 + p() * 0.6,
          R = [Math.cos(w) * L, v, Math.sin(w) * L],
          I = C * (0.86 + 0.24 * p()),
          _ = [y + R[0] * I, m + R[1] * I * 0.74, S + R[2] * I],
          P = [_[0] - M[0], (_[1] - M[1]) * 1.2, _[2] - M[2]],
          z = Math.hypot(...P) || 1,
          x = 0.55 * (R[0] * Ko.x + R[1] * Ko.y + R[2] * Ko.z) + (0.55 * (P[0] * Ko.x + P[1] * Ko.y + P[2] * Ko.z)) / z + (p() - 0.5) * 0.42,
          T = x > 0.62 ? 0 : x > 0.26 ? 1 : x > -0.12 ? 2 : x > -0.5 ? 3 : 4;
        r.push([f.x + _[0], g + _[1], f.z + _[2], R, (0.95 + 0.75 * p()) * (0.9 + 0.2 * d), p() * 6.283, c[T], p()]);
      }
    }
  }
  const l = new po(g1(), new Gn({ side: rr }), r.length),
    u = new Ne();
  (r.forEach(([f, p, d, c, h, g, b, M], y) => {
    (a.position.set(f, p, d),
      u.set(f + c[0] + (M - 0.5) * 0.9, p + c[1] * 0.8 + 0.25, d + c[2] + (0.5 - M) * 0.9),
      a.lookAt(u),
      a.rotateZ(g),
      a.scale.setScalar(h),
      a.updateMatrix(),
      l.setMatrixAt(y, a.matrix),
      l.setColorAt(y, o.set(b)));
  }),
    (l.castShadow = !0),
    (l.frustumCulled = !1),
    n.add(l));
  for (const f of new Set(i.map((p) => p.couleur))) {
    const p = new Zt(Ir(i.filter((d) => d.couleur === f).map((d) => d.g)), new Gn({ color: f }));
    ((p.castShadow = !0), n.add(p));
  }
  if (s.length) {
    const f = Ic(Ir(s)),
      p = new Zt(f, ky());
    ((p.castShadow = !0), n.add(p, new Zt(f, Lc())));
  }
  return n;
}
var ky = () =>
  Xr({ base: "#5d4034", clair: "#74523f", sombre: "#46302b", parts: [0.3, 0.34, 0, 0.1], mousse: "#5d7038", mousse2: "#48592f", echelle: 1.6 });
function lD(e, { densite: t = 1 } = {}) {
  const n = new br(),
    r = Si(5),
    i = new Fr(),
    s = new rn(),
    a = e.demi - 0.4,
    o = e.solides
      .filter((m) => !m.invisible && m.pos[1] < 3 && m.piece !== "butte")
      .map((m) => ({ x: m.pos[0], z: m.pos[2], r: m.forme.type === "boite" ? null : m.rayon || m.forme.r || 1, t: m.forme.t })),
    l = (m, S, C) =>
      !o.some((E) => (E.r !== null ? Math.hypot(m - E.x, S - E.z) < E.r + C : Math.abs(m - E.x) < E.t[0] + C && Math.abs(S - E.z) < E.t[2] + C)),
    u = (m, S, C, E, A = !1) => {
      m = Math.round(m * t);
      const D = new po(S, C, m);
      let v = 0;
      for (let L = 0; v < m && L < m * 6; L++)
        E(i, s) &&
          ((i.position.y += e.hauteurSol(i.position.x, i.position.z)), i.updateMatrix(), D.setMatrixAt(v, i.matrix), D.setColorAt(v, s), v++);
      return ((D.count = v), (D.receiveShadow = !0), (D.castShadow = A), (D.frustumCulled = !1), n.add(D), D);
    },
    f = [];
  for (let m = 0; m < 6; m++) {
    const S = (m / 6) * 6.283 + 0.4,
      C = 0.16 + (0.1 * ((m * 7) % 5)) / 5,
      E = Math.cos(S),
      A = Math.sin(S),
      D = 0.012;
    f.push([E * 0.02 - A * D, 0, A * 0.02 + E * D], [E * 0.02 + A * D, 0, A * 0.02 - E * D], [E * C * 0.5, C, A * C * 0.5]);
  }
  const p = new Pn();
  (p.setAttribute("position", new Yt(f.flat(), 3)),
    p.setAttribute(
      "normal",
      new Yt(
        f.flatMap(() => [0, 1, 0]),
        3,
      ),
    ));
  const d = ["#a9c04a", "#8bab3f", "#6d9038", "#c0cf5c"];
  u(900, p, new $s({ side: rr }), (m, S) => {
    const C = (r() * 2 - 1) * a,
      E = (r() * 2 - 1) * a,
      A = Math.max(Math.abs(C), Math.abs(E)) / a;
    return r() > 0.35 + 0.65 * A || !l(C, E, 0.05)
      ? !1
      : (m.position.set(C, 0, E), m.rotation.set(0, r() * 6.28, 0), m.scale.setScalar(0.8 + 1.1 * r()), S.set(d[Math.floor(r() * 4)]), !0);
  });
  const c = e.arbres.filter((m) => m.essence !== "vert"),
    h = g1();
  (h.rotateX(-Math.PI / 2),
    h.scale(0.55, 1, 0.55),
    u(1100, h, new $s({ side: rr }), (m, S) => {
      let C, E;
      if (r() < 0.62) {
        const A = c[Math.floor(r() * c.length)],
          D = 5.5 * Math.sqrt(r()),
          v = r() * 6.283;
        ((C = A.x + Math.cos(v) * D), (E = A.z + Math.sin(v) * D));
      } else ((C = (r() * 2 - 1) * a), (E = (r() * 2 - 1) * a));
      return Math.abs(C) > a || Math.abs(E) > a || !l(C, E, 0)
        ? !1
        : (m.position.set(C, 0.012, E),
          m.rotation.set((r() - 0.5) * 0.3, r() * 6.28, (r() - 0.5) * 0.3),
          m.scale.setScalar(0.6 + 0.7 * r()),
          S.set(["#f8cf35", "#eeb21f", "#d98f1a", "#f3dd6a"][Math.floor(r() * 4)]),
          !0);
    }));
  const g = new Ws(0.07, 0);
  g.scale(1.2, 0.6, 1);
  const b = Ic(_r(g)),
    M = u(
      260,
      b,
      Xr({ base: "#ffffff", clair: "#ffffff", sombre: "#d8d2c8", parts: [0, 0.3, 0, 0] }),
      (m, S) => {
        const C = (r() * 2 - 1) * a,
          E = (r() * 2 - 1) * a;
        return l(C, E, 0.05)
          ? (m.position.set(C, 0.012, E),
            m.rotation.set(0, r() * 6.28, 0),
            m.scale.setScalar(0.5 + 1.1 * Pt(r(), 2)),
            S.set(["#8d887c", "#7a766e", "#a19a88"][Math.floor(r() * 3)]),
            !0)
          : !1;
      },
      !0,
    ),
    y = new po(b, Lc(), M.count);
  return ((y.instanceMatrix = M.instanceMatrix), (y.frustumCulled = !1), n.add(y), n);
}
function cD(e, t = 36) {
  const n = Si(8),
    r = e.arbres.filter((l) => l.essence !== "vert"),
    i = new po(g1(), new Gn({ side: rr }), t),
    s = new Fr(),
    a = new rn(),
    o = Array.from({ length: t }, () => {
      const l = r[Math.floor(n() * r.length)];
      return { x: l.x + (n() - 0.5) * 6, z: l.z + (n() - 0.5) * 6, y0: 5 + n() * 2, phase: n() * 100, v: 0.45 + 0.3 * n(), s: 0.6 + 0.4 * n() };
    });
  return (
    o.forEach((l, u) => i.setColorAt(u, a.set(["#ffd83a", "#f2b11f", "#e08e1a"][u % 3]))),
    (i.frustumCulled = !1),
    {
      objet: i,
      animer(l) {
        (o.forEach((u, f) => {
          const p = (l * u.v + u.phase) % (u.y0 + 1),
            d = Math.max(0.03, u.y0 - p);
          (s.position.set(u.x + Math.sin(l * 0.8 + u.phase) * 0.7 + p * 0.35, d, u.z + Math.cos(l * 0.6 + u.phase) * 0.6),
            s.rotation.set(l * 1.3 + u.phase, l + u.phase, 0),
            s.scale.setScalar(u.s),
            s.updateMatrix(),
            i.setMatrixAt(f, s.matrix));
        }),
          (i.instanceMatrix.needsUpdate = !0));
      },
    }
  );
}
var uD = "#c3cdd2";
function pD() {
  const e = Si(31),
    t = 150,
    n = [],
    r = [],
    i = [];
  let s = -1;
  for (; s < 30;) (i.push(s), (s += 0.55 + 1.5 * Pt(e(), 2)));
  const a = (d) => 47 + 4 * Math.sin(d * 3 + 1) + 2.5 * Math.sin(d * 7 + 2) + 1.2 * Math.sin(d * 17),
    o = (d) => 20 + 6 * Math.sin(d * 2 + 0.6) + 3 * Math.sin(d * 5 + 1) + 1.5 * Math.sin(d * 13),
    l = i.map((d, c) =>
      Array.from({ length: t + 1 }, (h, g) => a((g / t) * 6.2832) + c * 0.16 + 0.85 * Math.sin(g * 0.9 + c * 2.1) * e() + (e() - 0.5) * 0.9),
    );
  l.forEach((d) => {
    d[t] = d[0];
  });
  const u = (d, c, h) => {
      const g = (d / t) * 6.2832;
      return [Math.sin(g) * c, h, Math.cos(g) * c];
    },
    f = (d, c, h, g, b) => {
      n.push(...d, ...h, ...c, ...d, ...g, ...h);
      for (let M = 0; M < 6; M++) r.push(b);
    };
  for (let d = 0; d < i.length - 1; d++)
    for (let c = 0; c < t; c++) {
      if (i[d] > o((c / t) * 6.2832)) continue;
      const h = i[d],
        g = i[d + 1],
        b = l[d][c],
        M = l[d][c + 1],
        y = 0.88 + 0.2 * e();
      (f(u(c, b, h), u(c + 1, M, h), u(c + 1, M, g), u(c, b, g), y),
        f(u(c, b, g), u(c + 1, M, g), u(c + 1, l[d + 1][c + 1] + 1.5, g), u(c, l[d + 1][c] + 1.5, g), 1.06),
        f(u(c, Math.min(b, l[d + 1][c]), g), u(c + 1, Math.min(M, l[d + 1][c + 1]), g), u(c + 1, M + 1.5, g), u(c, b + 1.5, g), 0.62));
    }
  const p = new Pn();
  return (
    p.setAttribute("position", new Yt(n, 3)),
    p.computeVertexNormals(),
    _r(p),
    p.setAttribute("teinte", new Yt(r, 1)),
    new Zt(
      p,
      Xr({
        base: "#a5a8a6",
        clair: "#b8bab5",
        sombre: "#8d9293",
        parts: [0.3, 0.3, 0.55, 0.1],
        mousse: "#92a45e",
        mousse2: "#74884f",
        echelle: 0.35,
        side: rr,
      }),
    )
  );
}
function fD() {
  const e = document.createElement("canvas");
  ((e.width = 128), (e.height = 512));
  const t = e.getContext("2d"),
    n = Si(12);
  ((t.fillStyle = "rgba(214,236,244,.82)"), t.fillRect(0, 0, 128, 512));
  for (let i = 0; i < 90; i++) {
    const s = n() * 128,
      a = 2 + 7 * n(),
      o = n() * 512,
      l = 60 + 260 * n();
    t.fillStyle = n() < 0.6 ? "rgba(255,255,255,.85)" : "rgba(150,196,216,.6)";
    for (const u of [0, -512]) t.fillRect(s, o + u, a, l);
  }
  const r = new Yo(e);
  return ((r.wrapT = Go), (r.colorSpace = ei), r);
}
function dD() {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const t = e.getContext("2d"),
    n = t.createRadialGradient(64, 64, 4, 64, 64, 62);
  return (
    n.addColorStop(0, "rgba(255,255,255,.85)"),
    n.addColorStop(0.55, "rgba(255,255,255,.35)"),
    n.addColorStop(1, "rgba(255,255,255,0)"),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    new Yo(e)
  );
}
function hD(e, { densite: t = 1 } = {}) {
  const n = new br(),
    r = Si(64),
    i = new Zt(
      new _i(140, 24, 12),
      new Ta({
        side: Kr,
        depthWrite: !1,
        uniforms: { haut: { value: new rn("#8fb0cc") }, bas: { value: new rn("#d9e0df") } },
        vertexShader:
          "varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: `varying float h; uniform vec3 haut; uniform vec3 bas; void main() { gl_FragColor = vec4(mix(bas, haut, smoothstep(0.02, 0.6, h)), 1.0);
#include <colorspace_fragment>
}`,
      }),
    );
  ((i.renderOrder = -10), n.add(i));
  const s = e.demi + 0.55,
    a = new ho(1, 62, 72, 14),
    o = a.attributes.position;
  a.rotateX(-Math.PI / 2);
  for (let b = 0; b < o.count; b++) {
    let M = o.getX(b),
      y = o.getZ(b),
      m = Math.hypot(M, y),
      S = Math.max(Math.abs(M), Math.abs(y));
    if (S < s) {
      const C = s / S;
      ((M *= C), (y *= C), (m = Math.hypot(M, y)));
    }
    o.setXYZ(b, M, m < s * 1.45 ? 0.02 : 0.02 + Math.min(1.4, (m - s * 1.45) * 0.06) + 0.12 * Math.sin(M * 0.5) * Math.sin(y * 0.4), y);
  }
  a.computeVertexNormals();
  const l = new Zt(_r(a), jy());
  ((l.receiveShadow = !0), n.add(l), n.add(pD()));
  const u = fD(),
    f = new Gn({ map: u, transparent: !0, side: rr }),
    p = dD();
  for (const [b, M, y] of [
    [2.72, 4.2, 15],
    [3.62, 5.4, 17],
    [2.36, 3, 12],
    [4.4, 4, 14],
  ]) {
    const S = Math.sin(b) * 43.5,
      C = Math.cos(b) * 43.5,
      E = new Zt(new Aa(M, y, 1, 1), f);
    (E.position.set(S, y / 2, C), E.lookAt(0, y / 2, 0), n.add(E));
    for (let A = 0; A < 7; A++) {
      const D = new q2(new Uv({ map: p, transparent: !0, depthWrite: !1, opacity: 0.55 })),
        v = (r() - 0.5) * 14;
      (D.position.set(Math.sin(b + v / 43.5) * (43.5 - 2 - 5 * r()), 1 + 2.4 * r(), Math.cos(b + v / 43.5) * (43.5 - 2 - 5 * r())),
        D.scale.set(11 + 6 * r(), 4.5 + 2.5 * r(), 1),
        n.add(D));
    }
  }
  const d = [];
  for (let b = 0; b < 26; b++) {
    const M = (b / 26) * 6.283 + r() * 0.18,
      y = 27 + 11 * r();
    d.push({
      x: Math.sin(M) * y,
      z: Math.cos(M) * y,
      y: 0.3,
      essence: ["sapin", "vert", "sapin", "orange", "jaune"][Math.floor(r() * 5)],
      taille: 1.25 + 0.55 * r(),
      hauteur: 3.2,
      rayon: 0.33,
      graine: Math.floor(r() * 1e6),
      loin: !0,
    });
  }
  const c = new po(new Zo(0.26, 0.42, 1, 7), new $s({ color: "#4d372f" }), d.length),
    h = new dn();
  (d.forEach((b, M) => c.setMatrixAt(M, h.makeScale(1, b.hauteur, 1).setPosition(b.x, b.y + b.hauteur / 2, b.z))), n.add(c));
  const g = By(d, { densite: 0.3 * t });
  return (
    g.traverse((b) => {
      if (((b.castShadow = !1), b.isInstancedMesh)) {
        const M = new Ne(),
          y = new Ne(),
          m = new Cr();
        for (let S = 0; S < b.count; S++) (b.getMatrixAt(S, h), h.decompose(y, m, M), b.setMatrixAt(S, h.compose(y, m, M.multiplyScalar(2.1))));
      }
    }),
    n.add(g),
    {
      objet: n,
      animer(b) {
        u.offset.y = b * 0.55;
      },
    }
  );
}
var jy = () => Xr({ base: "#8da552", clair: "#a3b862", sombre: "#6f8a44", parts: [0.34, 0.36, 0, 0], echelle: 0.8 }),
  lh = new uo(new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]), 3, 1);
((lh.magFilter = lh.minFilter = Ur), (lh.needsUpdate = !0));
var el = (e) => new $s({ color: e, gradientMap: lh }),
  Gy = new Gn({ color: "#15171c", side: Kr });
function mD(e) {
  return e.type === "boite" ? new xc(e.t[0] * 2, e.t[1] * 2, e.t[2] * 2) : e.type === "sphere" ? new _i(e.r, 20, 14) : new fo(e.r, e.h * 2, 6, 14);
}
function qy(e, t, n) {
  const r = new Zt(e, t),
    i = new Zt(e, Gy);
  return (i.scale.setScalar(n), r.add(i), r);
}
var Vy = {
  essai: {
    fond: "#9cc6e6",
    brume: [18, 45],
    ciel: "#dbeeff",
    terre: "#5c6b3a",
    ambiante: 0.9,
    soleil: "#fff4e0",
    force: 1.8,
    de: [4, 8, 3],
    ombre: 7,
    carte: 2048,
  },
  ginkgos: {
    fond: uD,
    brume: [34, 120],
    ciel: "#cfd6f0",
    terre: "#a294a0",
    ambiante: 1.72,
    soleil: "#fff3dc",
    force: 2.55,
    de: Ko.clone().multiplyScalar(34).toArray(),
    ombre: 23,
    carte: 4096,
  },
  entrainement: {
    fond: "#cfc8dd",
    brume: [30, 85],
    ciel: "#efeaf8",
    terre: "#8d82a0",
    ambiante: 1.5,
    soleil: "#fff6e6",
    force: 2,
    de: [-10, 17, 11],
    ombre: 16,
    carte: 2048,
  },
};
function vD(e, t) {
  const n = Vy[t],
    r = new PI({ antialias: !0 });
  (r.setPixelRatio(Math.min(devicePixelRatio, 2)), (r.shadowMap.enabled = !0), (r.shadowMap.type = ku), e.prepend(r.domElement));
  const i = new O2();
  ((i.background = new rn(n.fond)), (i.fog = new e4(n.fond, ...n.brume)));
  const s = new ds(45, 1, 0.05, t === "essai" ? 100 : 1100);
  s.position.set(5.6, 3, 0.9);
  const a = new N_(n.ciel, n.terre, n.ambiante);
  i.add(a);
  const o = new j_(n.soleil, n.force);
  (o.position.set(...n.de),
    (o.castShadow = !0),
    o.shadow.mapSize.set(n.carte, n.carte),
    Object.assign(o.shadow.camera, { left: -n.ombre, right: n.ombre, top: n.ombre, bottom: -n.ombre, near: 1, far: t === "essai" ? 22 : 75 }),
    t !== "essai" && ((o.shadow.bias = -4e-4), (o.shadow.normalBias = 0.03)),
    i.add(o, o.target));
  function l() {
    const f = e.clientWidth,
      p = e.clientHeight;
    (r.setSize(f, p, !1), (s.aspect = f / p), s.updateProjectionMatrix());
  }
  (new ResizeObserver(l).observe(e), l());
  function u(f) {
    const p = Vy[f];
    (i.background.set(p.fond),
      i.fog.color.set(p.fond),
      ([i.fog.near, i.fog.far] = p.brume),
      a.color.set(p.ciel),
      a.groundColor.set(p.terre),
      (a.intensity = p.ambiante),
      o.color.set(p.soleil),
      (o.intensity = p.force),
      o.position.set(...p.de),
      Object.assign(o.shadow.camera, { left: -p.ombre, right: p.ombre, top: p.ombre, bottom: -p.ombre }),
      o.shadow.camera.updateProjectionMatrix());
  }
  // dans un grand lieu, la lumière suit les combattants : l'ombre reste nette partout
  function suivreSoleil(f, p) {
    const d = Vy[f],
      c = d.suit === !1 ? [0, 0] : p,
      h = (2 * d.ombre) / d.carte,
      g = c.map((b) => Math.round(b / (h * 32)) * h * 32);
    (o.position.set(d.de[0] + g[0], d.de[1], d.de[2] + g[1]), o.target.position.set(g[0], 0, g[1]));
  }
  return { rendu: r, scene: i, camera: s, ambiance: u, suivreSoleil };
}
function gD(e) {
  const t = new Zt(new kd(30, 64), el("#86b86a"));
  ((t.rotation.x = -Math.PI / 2), (t.receiveShadow = !0), e.add(t));
  for (let n = 1; n <= 7; n++) {
    const r = new Zt(new ho(n - 0.012, n + 0.012, 96), new Gn({ color: "#5f8f4c", transparent: !0, opacity: 0.6 }));
    ((r.rotation.x = -Math.PI / 2), (r.position.y = 0.002), e.add(r));
  }
  return { animer() {} };
}
var bD = new Set(["tuile", "or", "herbe"]);
function MD(e, t, { densite: n = 1, anisotropie: r = 8 } = {}) {
  const i = sD(r),
    a = {
      pierre: Xr({ ...{ base: "#cdbd9a", clair: "#dccfae", sombre: "#b4a486" }, parts: [0.34, 0.3, 0.3, 0.05] }),
      dalle: Xr({ base: "#cbbd9c", dalles: i, parts: [0.26, 0.24, 0.24, 0.12] }),
      roche: Xr({ base: "#8f8d86", clair: "#a5a297", sombre: "#74736f", parts: [0.3, 0.3, 0.34, 0], echelle: 1.8 }),
      laque: Xr({ base: "#2f8478", clair: "#3b9a8c", sombre: "#246a61", parts: [0.26, 0.3, 0, 0], echelle: 1.4 }),
      or: Xr({ base: "#e0a83a", clair: "#f3c65c", sombre: "#b97f24", parts: [0.28, 0.25, 0, 0], echelle: 3 }),
      boisSombre: Xr({ base: "#6a4b3f", clair: "#7d5a4a", sombre: "#543a32", parts: [0.3, 0.32, 0, 0], echelle: 1.8 }),
      boisRouge: Xr({ base: "#824d43", clair: "#955c4f", sombre: "#693c36", parts: [0.3, 0.3, 0, 0], echelle: 1.6 }),
      tuile: Xr({ base: "#66758a", clair: "#7888a0", sombre: "#536073", parts: [0.28, 0.32, 0.06, 0], echelle: 0.9, side: rr }),
      platre: Xr({ base: "#efe4c4", clair: "#f8f0d8", sombre: "#d9cba6", parts: [0.3, 0.28, 0, 0] }),
      ecorce: ky(),
      herbe: jy(),
    },
    o = new br(),
    l = new Map();
  for (const h of tD(t)) (l.has(h.matiere) || l.set(h.matiere, []), l.get(h.matiere).push(h.geo));
  const u = Lc();
  for (const [h, g] of l) {
    const b = Ir(g),
      M = new Zt(b, a[h]);
    ((M.castShadow = h !== "herbe"), (M.receiveShadow = !0), o.add(M), bD.has(h) || o.add(new Zt(Ic(b), u)));
  }
  const f = t.demi * 2 + 1,
    p = new Zt(_r(new Aa(f, f).rotateX(-Math.PI / 2)), Xr({ base: "#cbbd9c", dalles: i, parts: [0.26, 0.24, 0.38, 0] }));
  ((p.receiveShadow = !0), o.add(p), o.add(By(t.arbres, { densite: n }), lD(t, { densite: n }), _D()));
  const d = cD(t),
    c = hD(t, { densite: n });
  return (
    o.add(d.objet, c.objet),
    e.add(o),
    {
      objet: o,
      animer(h) {
        (d.animer(h), c.animer(h));
      },
    }
  );
}
function _D() {
  const e = new br(),
    t = Xr({ base: "#e0a83a", clair: "#f3c65c", sombre: "#b97f24", parts: [0.28, 0.25, 0, 0], echelle: 3 }),
    n = Xr({ base: "#6d4038" }),
    r = (f, p, d, c, h) => {
      const g = new Zt(_r(f), p);
      return (g.position.set(d, c, h), (g.castShadow = !0), e.add(g), g);
    },
    i = 5.05,
    s = -14.02;
  (r(new Zo(0.56, 0.56, 0.08, 28).rotateX(Math.PI / 2), n, 0, i, s), r(new Qo(0.56, 0.07, 8, 32), t, 0, i, s + 0.04));
  for (const [f, p] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    r(new _i(0.1, 10, 8), t, f * 0.17, i + p * 0.17, s + 0.05);
  const a = [],
    o = 16,
    l = -13.78;
  for (let f = 0; f <= o; f++) {
    const p = (f / o) * 2 - 1;
    a.push(new Ne(p * 2.5, 4.12 - 0.62 * (1 - p * p), l));
  }
  r(new A_(new Vd(a), 40, 0.085, 8), Xr({ base: "#dcc07a", clair: "#ecd79a", sombre: "#b9974f", parts: [0.3, 0.3, 0, 0], echelle: 6 }), 0, 0, 0);
  const u = new $s({ color: "#fbf6e6", side: rr });
  for (const f of [-0.62, -0.22, 0.22, 0.62])
    for (let p = 0; p < 3; p++) {
      const d = new Zt(new Aa(0.17, 0.24), u);
      (d.position.set(f * 2.5 + (p % 2 ? 0.07 : -0.03), 4 - 0.62 * (1 - f * f) - 0.2 * p - 0.1, l + 0.03 + 0.02 * p),
        (d.rotation.z = p % 2 ? 0.12 : -0.12),
        e.add(d));
    }
  return e;
}
var yD = { siege: "#d9a441", mur: "#6d5a86", marche: "#8fa3bd", pente: "#8fa3bd" },
  xD = "#d8d3e2",
  SD = "#a79fba",
  ED = "#7d7396";
function wD(e) {
  const n = document.createElement("canvas");
  n.width = n.height = 512;
  const r = n.getContext("2d");
  ((r.fillStyle = xD), r.fillRect(0, 0, 512, 512));
  const i = 512 / 5;
  ((r.lineWidth = 2), (r.strokeStyle = SD));
  for (let a = 1; a < 5; a++) (r.beginPath(), r.moveTo(a * i, 0), r.lineTo(a * i, 512), r.moveTo(0, a * i), r.lineTo(512, a * i), r.stroke());
  ((r.lineWidth = 7), (r.strokeStyle = ED), r.strokeRect(0, 0, 512, 512));
  const s = new Yo(n);
  return (
    (s.wrapS = s.wrapT = Go),
    s.repeat.set((2 * e) / 5, (2 * e) / 5),
    s.offset.set(-(e % 5) / 5, -(e % 5) / 5),
    (s.colorSpace = ei),
    (s.anisotropy = 8),
    s
  );
}
function AD(e) {
  const t = document.createElement("canvas");
  ((t.width = 256), (t.height = 80));
  const n = t.getContext("2d");
  ((n.font = "600 44px Saira, system-ui, sans-serif"),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    (n.lineWidth = 9),
    (n.strokeStyle = "rgba(40,28,56,.85)"),
    n.strokeText(e, 128, 42),
    (n.fillStyle = "#fff"),
    n.fillText(e, 128, 42));
  const r = new Yo(t);
  r.colorSpace = ei;
  const i = new q2(new Uv({ map: r, transparent: !0, depthWrite: !1 }));
  return (i.scale.set(0.72, 0.225, 1), i);
}
function TD(e, t) {
  const n = new br(),
    r = t.demi,
    i = new Zt(
      geoRelief(t.relief, r + 1, { uv: [2, (l, u) => [(l + r) / (2 * r), (r - u) / (2 * r)]] }),
      el("#ffffff"),
    ),
    eau = bassinSalle();
  n.add(eau.objet);

  ((i.material.map = wD(r)), (i.receiveShadow = !0), n.add(i));
  const s = new Zt(new kd(90, 48).rotateX(-Math.PI / 2), el("#b9b1c9"));
  ((s.position.y = -1.3), n.add(s));
  const a = new n_({ color: "#33264a", transparent: !0, opacity: 0.55 });
  for (const o of t.solides) {
    if (o.invisible) continue;
    const l = o.forme,
      u =
        l.type === "boite"
          ? hr(l.t[0] * 2, l.t[1] * 2, l.t[2] * 2, 0.012)
          : l.type === "cylindre"
            ? new Zo(l.r, l.r, l.h * 2, 28)
            : new yp(l.points.map((p) => new Ne(...p))),
      f = new Zt(u, el(yD[o.teinte ?? o.piece] ?? "#a89fb8"));
    if (
      (f.position.set(...o.pos),
      f.quaternion.set(...o.rot),
      (f.castShadow = o.nom !== "bordure"),
      (f.receiveShadow = !0),
      f.add(new g4(new M4(u, 30), a)),
      n.add(f),
      o.support)
    ) {
      const p = AD(Math.round(o.support * 100) + " cm");
      (p.position.set(o.pos[0], o.pos[1] + l.t[1] + 0.2, o.pos[2]), n.add(p));
    }
  }
  return (e.add(n), { objet: n, animer: (o) => eau.animer(o) });
}
var Sp = {
    HanBushi: { haut: "#e0703a", bas: "#3b2f2c", fant: "#ffb27a", css: "or" },
    Hatori: { haut: "#4fa3c7", bas: "#283650", fant: "#7fe0ff", css: "bl" },
    Mouk: { haut: "#c98b32", bas: "#4b3627", fant: "#f2c46b", css: "oc" },
  },
  PD = "#f6c08a",
  RD = "#22262f";
function CD(e, t) {
  return /^(tete|main)/.test(t) ? PD : /^pied/.test(t) ? RD : /^(bassin|cuisse|tibia)/.test(t) ? Sp[e].bas : Sp[e].haut;
}
var b1 = class {
    constructor() {
      ((this.pos = []), (this.nor = []), (this.col = []), (this.os = []), (this.poids = []), (this.c = new rn()));
    }
    #e(e, t, n, r) {
      (this.pos.push(...e),
        this.nor.push(...t),
        this.c.set(n),
        this.col.push(this.c.r, this.c.g, this.c.b),
        this.os.push(r[0], r[2] ?? r[0], 0, 0),
        this.poids.push(r[1], 1 - r[1], 0, 0));
    }
    anneaux(e, { cotes: t = 16, couleur: n = "#ffffff", arc: r = null, pli: i = null, bouchons: s = !1 } = {}) {
      const a = !r,
        [o, l] = r || [0, Math.PI * 2],
        u = t,
        f = [];
      for (const [h, g] of e.entries())
        f.push(
          Array.from({ length: u + 1 }, (b, M) => {
            const y = o + (l - o) * (a && M === u ? 0 : M / u),
              m = i ? i(y, h, M) : 1;
            return [(g.x || 0) + Math.sin(y) * g.rx * m, g.y + (g.dy ? g.dy(y) : 0), (g.z || 0) + Math.cos(y) * g.rz * m];
          }),
        );
      const p = f.map((h, g) =>
          h.map((b, M) => {
            const y = a ? h[(M - 1 + u) % u] : h[Math.max(0, M - 1)],
              m = a ? h[(M + 1) % u] : h[Math.min(u, M + 1)],
              S = f[Math.max(0, g - 1)][M],
              C = f[Math.min(f.length - 1, g + 1)][M],
              E = [m[0] - y[0], m[1] - y[1], m[2] - y[2]],
              A = [S[0] - C[0], S[1] - C[1], S[2] - C[2]],
              D = [E[1] * A[2] - E[2] * A[1], E[2] * A[0] - E[0] * A[2], E[0] * A[1] - E[1] * A[0]],
              v = D[0] * (b[0] - (e[g].x || 0)) + D[2] * (b[2] - (e[g].z || 0)) < 0 ? -1 : 1,
              L = (Math.hypot(...D) || 1) * v;
            return D.map((w) => w / L);
          }),
        ),
        d = (h, g) => this.#e(f[h][g], p[h][g], e[h].c || n, e[h].os),
        c = f[0][0][1] > f.at(-1)[0][1];
      for (let h = 0; h < f.length - 1; h++)
        for (let g = 0; g < u; g++)
          for (const b of [
            [
              [h, g],
              [h, g + 1],
              [h + 1, g + 1],
            ],
            [
              [h, g],
              [h + 1, g + 1],
              [h + 1, g],
            ],
          ]) {
            const [M, y, m] = b.map(([D, v]) => f[D][v]),
              S = M.map((D, v) => y[v] - D),
              C = M.map((D, v) => m[v] - D),
              E = [S[1] * C[2] - S[2] * C[1], S[2] * C[0] - S[0] * C[2], S[0] * C[1] - S[1] * C[0]],
              A = [0, 1, 2].map((D) => p[h][g][D] + p[h + 1][g + 1][D]);
            E[0] * A[0] + E[1] * A[1] + E[2] * A[2] < 0 && b.reverse();
            for (const [D, v] of b) d(D, v);
          }
      if (s)
        for (const [h, g] of [
          [0, c ? 1 : -1],
          [f.length - 1, c ? -1 : 1],
        ]) {
          const b = e[h],
            M = [b.x || 0, b.y, b.z || 0];
          for (let y = 0; y < u; y++) {
            const m = [f[h][y], f[h][y + 1]];
            (g > 0 && m.reverse(),
              this.#e(M, [0, g, 0], b.c || n, b.os),
              this.#e(m[1], [0, g, 0], b.c || n, b.os),
              this.#e(m[0], [0, g, 0], b.c || n, b.os));
          }
        }
      return this;
    }
    // une surface toute faite : points, normales, triangles, couleur (ou couleur par point), os
    maille(e, t, n, r, i) {
      for (const s of n) this.#e(e[s], t[s], typeof r == "function" ? r(s) : r, i);
      return this;
    }
    rigide(e, t, n, r = !0) {
      (e.index && (e = e.toNonIndexed()), (!r || !e.attributes.normal) && e.computeVertexNormals());
      const i = e.attributes.position,
        s = e.attributes.normal,
        a = [Be[t], 1],
        ton = e.attributes.ton,
        l = new rn(n),
        u = new rn();
      for (let o = 0; o < i.count; o++)
        this.#e([i.getX(o), i.getY(o), i.getZ(o)], [s.getX(o), s.getY(o), s.getZ(o)], ton ? u.copy(l).multiplyScalar(Math.min(1.12, ton.getX(o))) : n, a);
      return this;
    }
    finir() {
      const e = new Pn();
      return (
        e.setAttribute("position", new Yt(this.pos, 3)),
        e.setAttribute("normal", new Yt(this.nor, 3)),
        e.setAttribute("color", new Yt(this.col, 3)),
        e.setAttribute("skinIndex", new Iv(this.os, 4)),
        e.setAttribute("skinWeight", new Yt(this.poids, 4)),
        Ic(e)
      );
    }
  },
  tr = (e, t = 1, n = null) => (n ? [Be[e], t, Be[n]] : [Be[e], 1]);
function Ep(e, t, n, r, i = r * 0.45, s = [1, 0, 0]) {
  const a = new Jv(new Ne(...e), new Ne(...t), new Ne(...n)),
    o = 5,
    l = [],
    u = [],
    f = new Ne(...s);
  for (let M = 0; M <= o; M++) {
    const y = M / o,
      m = a.getPoint(y),
      S = a.getTangent(y),
      C = f.clone().addScaledVector(S, -f.dot(S)).normalize(),
      E = C.clone().cross(S),
      A = M === o ? 0.02 : (1 - y * y) * (0.75 + 0.5 * Math.min(1, y * 3));
    for (const [D, v] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ])
      l.push(m.x + C.x * D * r * A + E.x * v * i * A, m.y + C.y * D * r * A + E.y * v * i * A, m.z + C.z * D * r * A + E.z * v * i * A);
  }
  for (let M = 0; M < o; M++)
    for (let y = 0; y < 4; y++) {
      const m = M * 4 + y,
        S = M * 4 + ((y + 1) % 4),
        C = m + 4,
        E = S + 4;
      u.push(m, E, S, m, C, E);
    }
  const p = new Pn();
  (p.setAttribute("position", new Yt(l, 3)), p.setIndex(u));
  const d = p.toNonIndexed();
  d.computeVertexNormals();
  const c = d.attributes.normal,
    h = d.attributes.position,
    g = a.getPoint(0.4);
  let b = 0;
  for (let M = 0; M < h.count; M++) b += (h.getX(M) - g.x) * c.getX(M) + (h.getY(M) - g.y) * c.getY(M) + (h.getZ(M) - g.z) * c.getZ(M);
  if (b < 0) {
    const M = h.array;
    for (let y = 0; y < M.length; y += 9)
      for (let m = 0; m < 3; m++) {
        const S = M[y + 3 + m];
        ((M[y + 3 + m] = M[y + 6 + m]), (M[y + 6 + m] = S));
      }
    d.computeVertexNormals();
  }
  return d;
}
var LD = qt.map((e) => e.centre),
  M1 = class qS {
    constructor({
      colonnes: t,
      rangs: n,
      attache: r,
      point: i,
      couleur: s,
      envers: a = s,
      ourlet: o = null,
      raideur: l = 0.9,
      air: u = 0.985,
      epaisseur: f = 0.012,
      boucle: p = !1,
    }) {
      Object.assign(this, { C: t, R: n, attache: r, raideur: l, air: u });
      const d = t * n;
      ((this.p = new Float32Array(d * 3)),
        (this.v = new Float32Array(d * 3)),
        (this.a = new Float32Array(d * 3)),
        (this.reste = 0),
        (this.repos = Array.from({ length: d }, (E, A) => i(A % t, Math.floor(A / t)))),
        (this.liens = []));
      const c = (E, A, D = 1) => this.liens.push([E, A, Math.hypot(...this.repos[E].map((v, L) => v - this.repos[A][L])), D]);
      for (let E = 0; E < n; E++)
        for (let A = 0; A < t; A++) {
          const D = E * t + A;
          (E + 1 < n && (c(D, D + t), A + 1 < t && (c(D, D + t + 1, 0.5), c(D + 1, D + t, 0.5))),
            A + 1 < t && c(D, D + 1, 0.8),
            E + 2 < n && c(D, D + 2 * t, 0.35));
        }
      const h = new Pn(),
        g = [];
      ((this.pos = new Float32Array(d * 6)), (this.epaisseur = f));
      for (let E = 0; E < n - 1; E++)
        for (let A = 0; A < t - 1; A++) {
          const D = E * t + A,
            v = D + 1,
            L = D + t,
            w = L + 1;
          g.push(D, L, w, D, w, v, d + D, d + w, d + L, d + D, d + v, d + w);
        }
      (h.setAttribute("position", new ti(this.pos, 3)), h.setIndex(g));
      const b = new Float32Array(d * 4),
        M = document.createElement("canvas"),
        y = 128,
        m = 128;
      ((M.width = y * 2), (M.height = m));
      const S = M.getContext("2d");
      for (let E = 0; E < 2; E++)
        for (let A = 0; A < d; A++) b.set([(E + (0.01 + (0.98 * (A % t)) / (t - 1))) / 2, 1 - Math.floor(A / t) / (n - 1)], (E * d + A) * 2);
      for (const [E, A] of [
        [0, s],
        [1, a],
      ])
        ((S.fillStyle = A),
          S.fillRect(E * y, 0, y, m),
          o && ((S.fillStyle = o), S.fillRect(E * y, m - 9, y, 9), S.fillRect(E * y, 0, 6, m), S.fillRect(E * y + y - 6, 0, 6, m)),
          (S.strokeStyle = "rgba(28,20,26,.85)"),
          (S.lineWidth = 3),
          S.strokeRect(E * y + 1, -4, y - 2, m + 3));
      const C = new Yo(M);
      ((C.colorSpace = ei),
        (C.generateMipmaps = !1),
        (C.minFilter = ui),
        (this.texture = C),
        h.setAttribute("uv", new ti(b, 2)),
        h.computeVertexNormals(),
        (this.geometrie = h),
        (this.pret = !1));
    }
    #e(t, n, r) {
      const i = this.attache(t % this.C),
        s = LD[Be[i]],
        a = this.repos[t];
      return r.set(a[0] - s[0], a[1] - s[1], a[2] - s[2]).applyMatrix4(n[Be[i]].matrixWorld);
    }
    avancer(t, n, r, i, s) {
      const { p: a, v: o, a: l, pos: u, C: f } = this,
        p = this.repos.length,
        d = qS.t;
      let c = !this.pret;
      if (!c && (this.#e(0, n, d), (c = Math.hypot(d.x - u[0], d.y - u[1], d.z - u[2]) > (t > 0 ? 1.2 : 0.25)), !c && !(t > 0))) return;
      if (c) {
        for (let b = 0; b < p; b++) (this.#e(b, n, d), a.set([d.x, d.y, d.z], b * 3));
        (o.set(a), (this.pret = !0), (this.reste = 0));
      }
      this.reste += c ? 0 : t * 60;
      const h = c ? 100 : Math.min(3, Math.floor(this.reste + 1e-6));
      this.reste = Math.max(0, Math.min(1, this.reste - (c ? 0 : h)));
      for (let b = 0; b < h; b++) {
        l.set(a);
        for (let M = 0; M < p; M++) {
          const y = M * 3;
          if (M < f) {
            (this.#e(M, n, d), (o[y] = a[y]), (o[y + 1] = a[y + 1]), (o[y + 2] = a[y + 2]), (a[y] = d.x), (a[y + 1] = d.y), (a[y + 2] = d.z));
            continue;
          }
          const m = 4e-4 * Math.sin(s * 2.1 + M * 1.7);
          for (let S = 0; S < 3; S++) {
            const C = a[y + S];
            ((a[y + S] += (C - o[y + S]) * this.air + (S === 1 ? (-9.81 / 3600) * 0.8 : S === 0 ? m : m * 0.6)), (o[y + S] = C));
          }
        }
        for (let M = 0; M < 4; M++) {
          for (const [y, m, S, C] of this.liens) {
            const E = y * 3,
              A = m * 3,
              D = a[A] - a[E],
              v = a[A + 1] - a[E + 1],
              L = a[A + 2] - a[E + 2],
              w = Math.sqrt(D * D + v * v + L * L) || 1e-6,
              R = ((w - S) / w) * this.raideur * C,
              I = y < f ? 0 : m < f ? 1 : 0.5,
              _ = m < f ? 0 : y < f ? 1 : 0.5;
            ((a[E] += D * R * I),
              (a[E + 1] += v * R * I),
              (a[E + 2] += L * R * I),
              (a[A] -= D * R * _),
              (a[A + 1] -= v * R * _),
              (a[A + 2] -= L * R * _));
          }
          for (let y = f; y < p; y++) {
            const m = y * 3;
            for (const [C, E, A] of r) {
              const D = E[0] - C[0],
                v = E[1] - C[1],
                L = E[2] - C[2],
                w = Math.max(0, Math.min(1, ((a[m] - C[0]) * D + (a[m + 1] - C[1]) * v + (a[m + 2] - C[2]) * L) / (D * D + v * v + L * L || 1))),
                R = a[m] - C[0] - D * w,
                I = a[m + 1] - C[1] - v * w,
                _ = a[m + 2] - C[2] - L * w,
                P = Math.sqrt(R * R + I * I + _ * _);
              if (P < A && P > 1e-5) {
                const z = (A - P) / P;
                ((a[m] += R * z), (a[m + 1] += I * z), (a[m + 2] += _ * z));
              }
            }
            const S = i(a[m], a[m + 2]) + 0.02;
            a[m + 1] < S && ((a[m + 1] = S), (o[m] = a[m]), (o[m + 2] = a[m + 2]));
          }
        }
      }
      c && l.set(a);
      const g = c ? 1 : this.reste;
      for (let b = 0; b < f; b++) {
        this.#e(b, n, d);
        const M = b * 3,
          y = d.x - l[M] - (a[M] - l[M]) * g,
          m = d.y - l[M + 1] - (a[M + 1] - l[M + 1]) * g,
          S = d.z - l[M + 2] - (a[M + 2] - l[M + 2]) * g;
        for (let C = b; C < p; C += f) {
          const E = C * 3;
          ((u[E] = l[E] + (a[E] - l[E]) * g + y),
            (u[E + 1] = l[E + 1] + (a[E + 1] - l[E + 1]) * g + m),
            (u[E + 2] = l[E + 2] + (a[E + 2] - l[E + 2]) * g + S));
        }
      }
      (u.copyWithin(p * 3, 0, p * 3), (this.geometrie.attributes.position.needsUpdate = !0), this.geometrie.computeVertexNormals());
    }
    static t = new Ne();
  },
  ID = 1 / 240,
  DD = 9.81,
  wp = (e, t, n) => Math.max(t, Math.min(n, e)),
  ND = class {
    constructor({ repos: e, C: t, R: n, souple: r = 0.5, prise: i = 3, air: s = 1, mollesse: a = 30, epaisseur: o = 0.012 }) {
      Object.assign(this, { repos: e, C: t, R: n, prise: i, air: s, mollesse: a, epaisseur: o });
      const l = (this.n = t * n);
      ((this.p = new Float64Array(l * 3)),
        (this.o = new Float64Array(l * 3)),
        (this.v = new Float64Array(l * 3)),
        (this.vc = new Float64Array(l * 3)),
        (this.couture = new Float64Array(t * 3)),
        (this.coutureAvant = new Float64Array(t * 3)),
        (this.solEn = new Float64Array(l)),
        (this.touche = new Uint8Array(l)),
        (this.coince = new Uint8Array(l)),
        (this.cede = new Float64Array(l)),
        (this.w = new Float64Array(l * 3)),
        (this.libre = null),
        (this.pret = !1));
      const u = (c, h) => Math.hypot(...e[c].map((g, b) => g - e[h][b])),
        f = [],
        p = (c, h, g, b = !1) => f.push([c, h, u(c, h), g, b]),
        d = 1e-6 * Pt(10, 4 * r);
      for (let c = 0; c < n; c++)
        for (let h = 0; h < t; h++) {
          const g = c * t + h;
          (c + 1 < n && (p(g, g + t, 0), h + 1 < t && (p(g, g + t + 1, 4e-6), p(g + 1, g + t, 4e-6))),
            h + 1 < t && p(g, g + 1, 2e-7),
            c + 2 < n && p(g, g + 2 * t, d, !0),
            h + 2 < t && p(g, g + 2, d * 2, !0));
        }
      ((this.A = Int32Array.from(f, (c) => c[0])),
        (this.B = Int32Array.from(f, (c) => c[1])),
        (this.L = Float64Array.from(f, (c) => c[2])),
        (this.mou = Float64Array.from(f, (c) => c[3])),
        (this.plier = Uint8Array.from(f, (c) => +c[4])),
        (this.dehors = new Float64Array(l * 3)));
      for (let c = 0; c < l; c++) {
        const h = Math.hypot(e[c][0], e[c][2]) || 1;
        this.dehors.set([e[c][0] / h, 0, e[c][2] / h], c * 3);
      }
      ((this.vers = new Float64Array(l * 3)), (this.laisse = new Float64Array(l)));
      for (let c = t; c < l; c++) this.laisse[c] = this.laisse[c - t] + u(c, c - t);
    }
    degager(e) {
      const { n: t, repos: n } = this,
        r = e.length;
      this.libre = new Float64Array(t * r);
      for (let i = 0; i < t; i++)
        for (let s = 0; s < r; s++) {
          const [a, o, l, u = l] = e[s],
            [f, p] = this.#e(n[i], a, o);
          this.libre[i * r + s] = wp(f / (l + (u - l) * p + this.epaisseur) - 0.01, 0.05, 1);
        }
    }
    #e(e, t, n) {
      const r = [n[0] - t[0], n[1] - t[1], n[2] - t[2]],
        i = Pt(r[0], 2) + Pt(r[1], 2) + Pt(r[2], 2),
        s = i > 1e-12 ? wp(((e[0] - t[0]) * r[0] + (e[1] - t[1]) * r[1] + (e[2] - t[2]) * r[2]) / i, 0, 1) : 0;
      return [Math.hypot(e[0] - t[0] - r[0] * s, e[1] - t[1] - r[1] * s, e[2] - t[2] - r[2] * s), s];
    }
    remettre(e) {
      const t = [0, 0, 0];
      for (let n = 0; n < this.n; n++) (e(n, t), this.p.set(t, n * 3), n < this.C && this.couture.set(t, n * 3));
      (this.coutureAvant.set(this.couture), this.v.fill(0), (this.pret = !0), (this.avant = null));
    }
    avancer(e, { couture: t, entrainer: n, tourner: r = null, formes: i, propres: s = i.length, sol: a, solides: o = [], vent: l = [0, 0, 0] }) {
      if (!(e > 0)) return;
      e = Math.min(e, 0.1);
      const {
          n: u,
          C: f,
          p,
          o: d,
          v: c,
          vc: h,
          A: g,
          B: b,
          L: M,
          mou: y,
          plier: m,
          laisse: S,
          solEn: C,
          touche: E,
          libre: A,
          epaisseur: D,
          coince: v,
          cede: L,
          w,
        } = this,
        R = Math.max(1, Math.ceil(e / ID - 1e-6)),
        I = e / R,
        _ = 1 / (I * I),
        P = [0, 0, 0],
        z = s;
      (this.coutureAvant.set(this.couture), this.couture.set(t));
      const x = this.coutureAvant,
        T = this.couture,
        O = i.length,
        N = new Float64Array(O * 8);
      i.forEach(([se, he, Ee, Ae = Ee], le) => N.set([se[0], se[1], se[2], he[0], he[1], he[2], Ee, Ae], le * 8));
      const q = this.avant?.length === N.length ? this.avant : N,
        k = new Float64Array(O * 8);
      this.avant = N;
      for (let se = f; se < u; se++) {
        const he = se * 3;
        (n(se, p[he], p[he + 1], p[he + 2], P),
          (h[he] = (P[0] - p[he]) / e),
          (h[he + 1] = (P[1] - p[he + 1]) / e),
          (h[he + 2] = (P[2] - p[he + 2]) / e));
        const Ee = Math.hypot(h[he], h[he + 1], h[he + 2]);
        (Ee > 12 && ((h[he] *= 12 / Ee), (h[he + 1] *= 12 / Ee), (h[he + 2] *= 12 / Ee)), (C[se] = a(p[he], p[he + 2])));
      }
      const W = this.vers;
      for (let se = f; se < u; se++) {
        const he = se * 3;
        r && (r(this.dehors[he], this.dehors[he + 1], this.dehors[he + 2], P), W.set(P, he));
      }
      const V = 1 - Math.exp(-this.prise * I),
        oe = 1 - Math.exp(-0.25 * I),
        j = (1 - Math.exp(-this.mollesse * I)) / 4;
      let te = 1e9,
        Z = 1e9,
        me = 1e9,
        B = -1e9,
        Y = -1e9,
        H = -1e9;
      for (let se = 0; se < u; se++) {
        const he = se * 3;
        ((te = Math.min(te, p[he])),
          (B = Math.max(B, p[he])),
          (Z = Math.min(Z, p[he + 1])),
          (Y = Math.max(Y, p[he + 1])),
          (me = Math.min(me, p[he + 2])),
          (H = Math.max(H, p[he + 2])));
      }
      const K = [];
      for (let se = 0; se < O; se++) {
        const he = se * 8,
          Ee = Math.max(N[he + 6], N[he + 7]) + 0.25,
          Ae = [q[he], q[he + 3], N[he], N[he + 3]],
          le = [q[he + 1], q[he + 4], N[he + 1], N[he + 4]],
          Pe = [q[he + 2], q[he + 5], N[he + 2], N[he + 5]];
        Math.min(...Ae) - Ee < B &&
          Math.max(...Ae) + Ee > te &&
          Math.min(...le) - Ee < Y &&
          Math.max(...le) + Ee > Z &&
          Math.min(...Pe) - Ee < H &&
          Math.max(...Pe) + Ee > me &&
          K.push(se);
      }
      const ne = new Float64Array(K.length * 4),
        Q = o.filter(
          (se) =>
            Math.abs(se.pos[0] - (te + B) / 2) < se.portee + (B - te) / 2 + 0.3 &&
            Math.abs(se.pos[2] - (me + H) / 2) < se.portee + (H - me) / 2 + 0.3,
        );
      for (let se = 1; se <= R; se++) {
        const he = se / R,
          Ee = 1 - he;
        for (let Ae = 0; Ae < K.length; Ae++) {
          const le = K[Ae] * 8;
          for (let ke = 0; ke < 8; ke++) k[le + ke] = q[le + ke] * Ee + N[le + ke] * he;
          const Pe = Ae * 4;
          ((ne[Pe] = (k[le] + k[le + 3]) / 2),
            (ne[Pe + 1] = (k[le + 1] + k[le + 4]) / 2),
            (ne[Pe + 2] = (k[le + 2] + k[le + 5]) / 2),
            (ne[Pe + 3] = Pt(
              Math.sqrt(Pt(k[le + 3] - k[le], 2) + Pt(k[le + 4] - k[le + 1], 2) + Pt(k[le + 5] - k[le + 2], 2)) / 2 +
                Math.max(k[le + 6], k[le + 7]) +
                D,
              2,
            )));
        }
        d.set(p);
        for (let Ae = 0; Ae < f * 3; Ae++) p[Ae] = x[Ae] * Ee + T[Ae] * he;
        w.set(c);
        for (let Ae = 0; Ae < f * 3; Ae++) w[Ae] = (T[Ae] - x[Ae]) / e;
        for (let Ae = f; Ae < u; Ae++) {
          const le = Ae * 3,
            Pe = Ae % f ? le - 3 : le,
            ke = Ae % f < f - 1 ? le + 3 : le,
            de = le - 3 * f,
            Oe = Ae + f < u ? le + 3 * f : le,
            ye = d[ke] - d[Pe],
            Le = d[ke + 1] - d[Pe + 1],
            ee = d[ke + 2] - d[Pe + 2],
            Ce = d[Oe] - d[de],
            De = d[Oe + 1] - d[de + 1],
            qe = d[Oe + 2] - d[de + 2];
          let $e = Le * qe - ee * De,
            ae = ee * Ce - ye * qe,
            $ = ye * De - Le * Ce;
          const be = Math.sqrt($e * $e + ae * ae + $ * $) || 1;
          (($e /= be), (ae /= be), ($ /= be));
          const Ie = (c[le] - l[0]) * $e + (c[le + 1] - l[1]) * ae + (c[le + 2] - l[2]) * $,
            Ge = wp(1.1 * this.air * Math.abs(Ie) * I, 0, 0.5) * Ie;
          for (let We = 0; We < 3; We++) {
            const Je = w[le + We];
            c[le + We] = Je + (h[le + We] - Je) * V - Je * oe + (w[Pe + We] + w[ke + We] + w[de + We] + w[Oe + We] - 4 * Je) * j;
          }
          ((c[le] -= Ge * $e),
            (c[le + 1] -= Ge * ae + DD * I),
            (c[le + 2] -= Ge * $),
            (p[le] += c[le] * I),
            (p[le + 1] += c[le + 1] * I),
            (p[le + 2] += c[le + 2] * I));
        }
        v.fill(0);
        for (let Ae = 0; Ae < 2; Ae++) {
          for (let le = 0; le < g.length; le++) {
            const Pe = g[le],
              ke = b[le],
              de = Pe * 3,
              Oe = ke * 3,
              ye = p[Oe] - p[de],
              Le = p[Oe + 1] - p[de + 1],
              ee = p[Oe + 2] - p[de + 2],
              Ce = Math.sqrt(ye * ye + Le * Le + ee * ee) || 1e-9,
              De = Ce - M[le];
            if (m[le] && De > 0) continue;
            De > 0.2 * M[le] && Ae && (v[Pe] = v[ke] = 1);
            const qe = Pe < f ? 0 : 1,
              $e = ke < f ? 0 : 1;
            if (!(qe + $e)) continue;
            const ae = De / Ce / (qe + $e + y[le] * _);
            ((p[de] += ye * ae * qe),
              (p[de + 1] += Le * ae * qe),
              (p[de + 2] += ee * ae * qe),
              (p[Oe] -= ye * ae * $e),
              (p[Oe + 1] -= Le * ae * $e),
              (p[Oe + 2] -= ee * ae * $e));
          }
          for (let le = f; le < u; le++) {
            const Pe = le * 3,
              ke = (le % f) * 3,
              de = p[Pe] - p[ke],
              Oe = p[Pe + 1] - p[ke + 1],
              ye = p[Pe + 2] - p[ke + 2],
              Le = Math.sqrt(de * de + Oe * Oe + ye * ye);
            if (Le > S[le]) {
              const ee = S[le] / Le;
              ((p[Pe] = p[ke] + de * ee), (p[Pe + 1] = p[ke + 1] + Oe * ee), (p[Pe + 2] = p[ke + 2] + ye * ee));
            }
          }
        }
        for (let Ae = f; Ae < u; Ae++) {
          const le = Ae * 3;
          ((E[Ae] = 0), (L[Ae] = wp(L[Ae] + (v[Ae] ? 6 : -1.5) * I, 0, 0.9)));
          for (let ke = 0; ke < K.length; ke++) {
            const de = ke * 4,
              Oe = p[le] - ne[de],
              ye = p[le + 1] - ne[de + 1],
              Le = p[le + 2] - ne[de + 2];
            if (Oe * Oe + ye * ye + Le * Le > ne[de + 3]) continue;
            const ee = K[ke],
              Ce = ee * 8,
              De = k[Ce + 3] - k[Ce],
              qe = k[Ce + 4] - k[Ce + 1],
              $e = k[Ce + 5] - k[Ce + 2],
              ae = De * De + qe * qe + $e * $e,
              $ = ae > 1e-12 ? wp(((p[le] - k[Ce]) * De + (p[le + 1] - k[Ce + 1]) * qe + (p[le + 2] - k[Ce + 2]) * $e) / ae, 0, 1) : 0,
              be = p[le] - k[Ce] - De * $,
              Ie = p[le + 1] - k[Ce + 1] - qe * $,
              Ge = p[le + 2] - k[Ce + 2] - $e * $,
              We = (k[Ce + 6] + (k[Ce + 7] - k[Ce + 6]) * $ + D) * (A && ee < z ? A[Ae * z + ee] : 1) * (1 - L[Ae]),
              Je = be * be + Ie * Ie + Ge * Ge;
            if (Je >= We * We || Je < 1e-12) continue;
            const ze = Math.sqrt(Je),
              je = ee < z ? 0.8 * ze : 0;
            let nt = be + W[le] * je,
              xe = Ie + W[le + 1] * je,
              Ye = Ge + W[le + 2] * je;
            const ce = Math.sqrt(nt * nt + xe * xe + Ye * Ye);
            ce > 0.2 * ze ? ((nt *= ze / ce), (xe *= ze / ce), (Ye *= ze / ce)) : ((nt = be), (xe = Ie), (Ye = Ge));
            const _e = (We - ze) / ze;
            ((p[le] += nt * _e), (p[le + 1] += xe * _e), (p[le + 2] += Ye * _e), (E[Ae] = ee + 1));
            const ue = ((N[Ce] - q[Ce]) * (1 - $)) / R + ((N[Ce + 3] - q[Ce + 3]) * $) / R,
              we = ((N[Ce + 1] - q[Ce + 1]) * (1 - $)) / R + ((N[Ce + 4] - q[Ce + 4]) * $) / R,
              Qe = ((N[Ce + 2] - q[Ce + 2]) * (1 - $)) / R + ((N[Ce + 5] - q[Ce + 5]) * $) / R;
            let Ze = p[le] - d[le] - ue,
              He = p[le + 1] - d[le + 1] - we,
              fe = p[le + 2] - d[le + 2] - Qe;
            const Xe = (Ze * nt + He * xe + fe * Ye) / Je;
            (Xe > 0 && ((d[le] += nt * Xe), (d[le + 1] += xe * Xe), (d[le + 2] += Ye * Xe)), (Ze -= nt * Xe), (He -= xe * Xe), (fe -= Ye * Xe));
            const Ue = Math.sqrt(Ze * Ze + He * He + fe * fe),
              Fe = Ue > 1e-9 ? Math.min(1, (0.35 * (We - ze)) / Ue) : 0;
            ((p[le] -= Ze * Fe), (p[le + 1] -= He * Fe), (p[le + 2] -= fe * Fe));
          }
          for (const ke of Q) {
            const de = p[le] - ke.pos[0],
              Oe = p[le + 1] - ke.pos[1],
              ye = p[le + 2] - ke.pos[2],
              [Le, ee, Ce] = ke.axes,
              De = de * Le[0] + Oe * Le[1] + ye * Le[2],
              qe = de * ee[0] + Oe * ee[1] + ye * ee[2],
              $e = de * Ce[0] + Oe * Ce[1] + ye * Ce[2];
            if (ke.type === "cylindre") {
              const ae = ke.r + D,
                $ = Math.sqrt(De * De + $e * $e);
              if (Math.abs(qe) < ke.h && $ < ae && $ > 1e-6) {
                const be = (ae - $) / $;
                for (let Ie = 0; Ie < 3; Ie++) p[le + Ie] += (Le[Ie] * De + Ce[Ie] * $e) * be;
                E[Ae] = 1;
              }
            } else {
              const ae = ke.t[0] + D - Math.abs(De),
                $ = ke.t[1] + D - Math.abs(qe),
                be = ke.t[2] + D - Math.abs($e);
              if (ae > 0 && $ > 0 && be > 0) {
                const [Ie, Ge] = ae < $ && ae < be ? [Le, Math.sign(De) * ae] : $ < be ? [ee, Math.sign(qe) * $] : [Ce, Math.sign($e) * be];
                for (let We = 0; We < 3; We++) p[le + We] += Ie[We] * Ge;
                E[Ae] = 1;
              }
            }
          }
          {
            const ke = (Ae % f) * 3,
              de = p[le] - p[ke],
              Oe = p[le + 1] - p[ke + 1],
              ye = p[le + 2] - p[ke + 2],
              Le = Math.sqrt(de * de + Oe * Oe + ye * ye),
              ee = S[Ae] * 1.06;
            if (Le > ee) {
              const Ce = ee / Le;
              ((p[le] = p[ke] + de * Ce), (p[le + 1] = p[ke + 1] + Oe * Ce), (p[le + 2] = p[ke + 2] + ye * Ce));
            }
          }
          const Pe = C[Ae] + 0.012;
          p[le + 1] < Pe &&
            (Pe - p[le + 1] > 0.12 && d[le + 1] < Pe - 0.1
              ? ((p[le] = d[le]), (p[le + 2] = d[le + 2]))
              : ((p[le + 1] = Pe), (p[le] -= (p[le] - d[le]) * 0.5), (p[le + 2] -= (p[le + 2] - d[le + 2]) * 0.5), (E[Ae] = 1)));
        }
        for (let Ae = 0; Ae < 2; Ae++)
          for (let le = 0; le < g.length; le++) {
            if (m[le]) continue;
            const Pe = g[le],
              ke = b[le],
              de = Pe * 3,
              Oe = ke * 3,
              ye = p[Oe] - p[de],
              Le = p[Oe + 1] - p[de + 1],
              ee = p[Oe + 2] - p[de + 2],
              Ce = ye * ye + Le * Le + ee * ee,
              De = M[le] * 1.2;
            if (Ce <= De * De) continue;
            const qe = Pe < f ? 0 : 1,
              $e = ke < f ? 0 : 1;
            if (!(qe + $e)) continue;
            const ae = Math.sqrt(Ce),
              $ = (ae - De) / ae / (qe + $e);
            ((p[de] += ye * $ * qe),
              (p[de + 1] += Le * $ * qe),
              (p[de + 2] += ee * $ * qe),
              (p[Oe] -= ye * $ * $e),
              (p[Oe + 1] -= Le * $ * $e),
              (p[Oe + 2] -= ee * $ * $e));
          }
        for (let Ae = f * 3; Ae < u * 3; Ae++) c[Ae] = (p[Ae] - d[Ae]) / I;
      }
      for (let se = 0; se < u * 3; se++)
        if (!Number.isFinite(p[se])) {
          this.pret = !1;
          return;
        }
    }
  },
  OD = qt.map((e) => e.centre),
  ch = new Ne(),
  Hy = new dn(),
  Xy = class extends M1 {
    constructor({ souple: e = 0.45, attaches: t = null, ...n }) {
      (super(n),
        (this.attaches = t ?? [[this.attache(0), 1]]),
        (this.os = Be[this.attache(0)]),
        (this.tissu = new ND({ repos: this.repos, C: this.C, R: this.R, souple: e })),
        (this.M0 = new dn()),
        (this.bord = new Float64Array(this.C * 3)));
    }
    degager(e) {
      this.tissu.degager(e);
    }
    #e(e, t, n) {
      let r = 0,
        i = 0,
        s = 0;
      const a = this.repos[e];
      for (const [o, l] of this.attaches) {
        const u = Be[o],
          f = OD[u];
        (ch.set(a[0] - f[0], a[1] - f[1], a[2] - f[2]).applyMatrix4(t[u].matrixWorld), (r += l * ch.x), (i += l * ch.y), (s += l * ch.z));
      }
      return ((n[0] = r), (n[1] = i), (n[2] = s), n);
    }
    avancer(e, t, n, r, i, { propres: s = n.length, solides: a = [] } = {}) {
      const o = this.tissu,
        { C: l } = this,
        u = [0, 0, 0],
        f = this.pos,
        p = t[this.os].matrixWorld;
      let d = !this.pret || !o.pret;
      for (let m = 0; m < l; m++) (this.#e(m, t, u), this.bord.set(u, m * 3));
      if (!d) {
        const m = this.bord;
        if (((d = Math.hypot(m[0] - f[0], m[1] - f[1], m[2] - f[2]) > (e > 0 ? 1.2 : 0.25)), !d && !(e > 0))) return;
      }
      const c = i * 0.7 + this.os,
        h = [0.35 * Math.sin(c) + 0.25 * Math.sin(c * 2.7), 0, 0.3 * Math.cos(c * 0.8) + 0.2 * Math.sin(c * 3.1)],
        g = p.elements,
        b = (m, S, C, E) => {
          ((E[0] = g[0] * m + g[4] * S + g[8] * C), (E[1] = g[1] * m + g[5] * S + g[9] * C), (E[2] = g[2] * m + g[6] * S + g[10] * C));
        },
        M = (m, S, C, E, A) => {
          ((A[0] = S), (A[1] = C), (A[2] = E));
        };
      if (d) {
        o.remettre((m, S) => this.#e(m, t, S));
        for (let m = 0; m < 75; m++) o.avancer(1 / 60, { couture: this.bord, entrainer: M, tourner: b, formes: n, propres: s, sol: r, solides: a });
        this.pret = !0;
      } else {
        Hy.copy(this.M0).invert().premultiply(p);
        const m = Hy.elements;
        o.avancer(e, {
          couture: this.bord,
          formes: n,
          propres: s,
          sol: r,
          solides: a,
          vent: h,
          tourner: b,
          entrainer: (S, C, E, A, D) => {
            ((D[0] = m[0] * C + m[4] * E + m[8] * A + m[12]),
              (D[1] = m[1] * C + m[5] * E + m[9] * A + m[13]),
              (D[2] = m[2] * C + m[6] * E + m[10] * A + m[14]));
          },
        });
      }
      this.M0.copy(p);
      const y = this.repos.length * 3;
      for (let m = 0; m < y; m++) f[m] = o.p[m];
      (f.copyWithin(y, 0, y), (this.geometrie.attributes.position.needsUpdate = !0), this.geometrie.computeVertexNormals());
    }
  },
  UD = (e) =>
    e
      .filter((t) => !t.praticable && (t.forme.type === "boite" || t.forme.type === "cylindre"))
      .map(({ forme: t, pos: n, rot: r }) => {
        const i = new Cr(...r),
          s = (a, o, l) => new Ne(a, o, l).applyQuaternion(i).toArray();
        return {
          type: t.type,
          pos: n,
          axes: [s(1, 0, 0), s(0, 1, 0), s(0, 0, 1)],
          t: t.t,
          r: t.r,
          h: t.h,
          portee: t.type === "cylindre" ? Math.hypot(t.r, t.h) : Math.hypot(...t.t),
        };
      }),
  FD = {
    neutre(e) {
      ((e.lineWidth = 6), (e.strokeStyle = "#7a3f38"), e.beginPath(), e.moveTo(228, 372), e.quadraticCurveTo(256, 378, 286, 370), e.stroke());
    },
    serree(e) {
      ((e.lineWidth = 8), (e.strokeStyle = "#6b322d"), e.beginPath(), e.moveTo(222, 379), e.quadraticCurveTo(256, 364, 292, 380), e.stroke());
    },
    cri(e) {
      Wy(
        e,
        [
          [208, 352],
          [256, 344],
          [304, 352],
          [296, 404],
          [256, 424],
          [216, 404],
        ],
        420,
      );
    },
    dents(e) {
      (e.beginPath(),
        e.moveTo(210, 358),
        e.quadraticCurveTo(256, 346, 302, 358),
        e.quadraticCurveTo(306, 380, 294, 396),
        e.quadraticCurveTo(256, 404, 218, 396),
        e.quadraticCurveTo(206, 380, 210, 358),
        e.closePath(),
        (e.fillStyle = "#fbf7f0"),
        e.fill(),
        (e.strokeStyle = "#8d7a78"),
        (e.lineWidth = 4),
        e.beginPath(),
        e.moveTo(212, 377),
        e.quadraticCurveTo(256, 371, 300, 377));
      for (const t of [232, 256, 280]) (e.moveTo(t, 353), e.lineTo(t, 400));
      (e.stroke(),
        (e.strokeStyle = "#3a171b"),
        (e.lineWidth = 8),
        e.beginPath(),
        e.moveTo(210, 358),
        e.quadraticCurveTo(256, 346, 302, 358),
        e.quadraticCurveTo(306, 380, 294, 396),
        e.quadraticCurveTo(256, 404, 218, 396),
        e.quadraticCurveTo(206, 380, 210, 358),
        e.closePath(),
        e.stroke());
    },
    rond(e) {
      ((e.fillStyle = "#4a1a20"),
        (e.strokeStyle = "#3a171b"),
        (e.lineWidth = 7),
        e.beginPath(),
        e.ellipse(256, 382, 17, 22, 0, 0, 7),
        e.fill(),
        e.stroke());
    },
    ouverte(e) {
      Wy(
        e,
        [
          [226, 362],
          [256, 358],
          [286, 362],
          [282, 390],
          [256, 400],
          [230, 390],
        ],
        396,
      );
    },
    molle(e) {
      ((e.fillStyle = "#4a1a20"),
        (e.strokeStyle = "#3a171b"),
        (e.lineWidth = 6),
        e.beginPath(),
        e.ellipse(262, 380, 17, 10, 0.12, 0, 7),
        e.fill(),
        e.stroke());
    },
  };
function Wy(e, t, n) {
  const r = () => {
    (e.beginPath(),
      e.moveTo(...t[0]),
      e.quadraticCurveTo(...t[1], ...t[2]),
      e.quadraticCurveTo(t[2][0] + 6, t[3][1] - 16, ...t[3]),
      e.quadraticCurveTo(...t[4], ...t[5]),
      e.quadraticCurveTo(t[0][0] - 6, t[5][1] - 16, ...t[0]),
      e.closePath());
  };
  (r(),
    (e.fillStyle = "#4a1a20"),
    e.fill(),
    e.save(),
    r(),
    e.clip(),
    (e.fillStyle = "#fbf7f0"),
    e.fillRect(190, t[1][1] - 6, 132, (n - t[1][1]) * 0.24 + 4),
    (e.fillStyle = "#d2766d"),
    e.beginPath(),
    e.ellipse(256, n + 2, 34, (n - t[1][1]) * 0.36, 0, 0, 7),
    e.fill(),
    e.restore(),
    r(),
    (e.strokeStyle = "#3a171b"),
    (e.lineWidth = 8),
    e.stroke());
}
var $y = {
    neutre: { bouche: "neutre" },
    clin: { oeil: "ferme", bouche: "neutre" },
    parle: { bouche: "ouverte" },
    determine: { paupiere: 8, sourcil: [20, -6], bouche: "serree", iris: 0.94 },
    cri: { paupiere: 4, sourcil: [24, -10], bouche: "cri", iris: 0.8 },
    concentre: { paupiere: 7, sourcil: [18, -8], bouche: "serree", lueur: !0 },
    effort: { paupiere: 9, sourcil: [18, 0], bouche: "dents", iris: 0.92 },
    douleur: { oeil: "serre", sourcil: [22, 2], bouche: "dents" },
    surpris: { paupiere: -9, sourcil: [-14, -12], bouche: "rond", iris: 0.62 },
    sonne: { paupiere: 15, sourcil: [-12, 10], bouche: "molle", iris: 0.55, perdu: !0 },
    epuise: { paupiere: 13, sourcil: [-10, 8], bouche: "ouverte", goutte: !0 },
    ko: { oeil: "ferme", sourcil: [-4, 6], bouche: "molle" },
  },
  zD = {
    feu: ["#ffb02e", "#e5431b"],
    eau: ["#9ad8ff", "#2b82d6"],
    terre: ["#f0cf94", "#9a6a35"],
    vent: ["#f2fdff", "#8cc6d6"],
    foudre: ["#fff6bd", "#f3ba0d"],
  };
function BD(e, { iris: t, sourcils: n, ferme: r = 0, epais: i = 12, marque: s = null }, a = "neutre") {
  const [o, l] = a.split(" "),
    u = $y[o] ?? $y.neutre,
    f = u.paupiere ?? 0,
    p = u.iris ?? 1,
    [d, c] = u.sourcil ?? [0, 0],
    h = (u.lueur && zD[l]) || t;
  (e.clearRect(0, 0, 512, 512), (e.lineCap = "round"), (e.lineJoin = "round"));
  for (const g of [-1, 1]) {
    if ((e.save(), e.translate(256 + g * 92, 250), e.scale(g, 1), u.oeil))
      ((e.strokeStyle = "#1d161c"),
        (e.lineWidth = 11),
        e.beginPath(),
        u.oeil === "serre"
          ? (e.moveTo(50, -20), e.lineTo(-34, 8), e.lineTo(46, 28))
          : (e.moveTo(-46, 10), e.quadraticCurveTo(4, 36, 54, 4), e.moveTo(38, 16), e.lineTo(50, 26)),
        e.stroke());
    else {
      (e.beginPath(),
        e.moveTo(-46, 8),
        e.quadraticCurveTo(-20, -34 + r * 16 + f * 1.6, 50, -22 + r * 10 + f),
        e.quadraticCurveTo(48, 30, 8, 36),
        e.quadraticCurveTo(-30, 34, -46, 8),
        e.closePath(),
        (e.fillStyle = "#fbf7f0"),
        e.fill(),
        e.save(),
        e.clip());
      const b = 4 + (u.perdu ? g * 9 : 0);
      ((e.fillStyle = h[0]),
        e.beginPath(),
        e.ellipse(b, 4, 24 * p, 34 * p, 0, 0, 7),
        e.fill(),
        (e.fillStyle = h[1]),
        e.beginPath(),
        e.ellipse(b, 4 - 12 * p, 24 * p, 24 * p, 0, 0, 7),
        e.fill(),
        u.lueur
          ? ((e.fillStyle = h[0]),
            e.beginPath(),
            e.ellipse(b, 6, 15, 21, 0, 0, 7),
            e.fill(),
            (e.fillStyle = "#fff"),
            e.beginPath(),
            e.ellipse(b, 6, 6, 10, 0, 0, 7),
            e.fill())
          : ((e.fillStyle = "#17121a"),
            e.beginPath(),
            e.ellipse(b, 2, 10 * p, 17 * p, 0, 0, 7),
            e.fill(),
            (e.fillStyle = "#fff"),
            e.beginPath(),
            e.ellipse(b - 9 * p, 4 - 14 * p, 7 * p, 9 * p, 0, 0, 7),
            e.fill()),
        (e.fillStyle = "rgba(40,24,40,.25)"),
        e.fillRect(-60, -44, 130, 26 + r * 8 + f),
        e.restore(),
        (e.strokeStyle = "#1d161c"),
        (e.lineWidth = 11),
        e.beginPath(),
        e.moveTo(-48, 10),
        e.quadraticCurveTo(-20, -36 + r * 16 + f * 1.6, 56, -24 + r * 10 + f),
        e.stroke(),
        (e.lineWidth = 4),
        e.beginPath(),
        e.moveTo(-26, 32),
        e.quadraticCurveTo(8, 42, 42, 20),
        e.stroke());
    }
    ((e.strokeStyle = n),
      (e.lineWidth = i),
      e.beginPath(),
      e.moveTo(-44, -42 + r * 10 + d),
      e.quadraticCurveTo(10, -70 + (d + c) / 2, 62, -58 + c),
      e.stroke(),
      u.goutte &&
        g === 1 &&
        ((e.fillStyle = "#d9f1ff"),
        (e.strokeStyle = "#6fa7c9"),
        (e.lineWidth = 4),
        e.beginPath(),
        e.moveTo(74, -96),
        e.quadraticCurveTo(96, -58, 76, -52),
        e.quadraticCurveTo(56, -56, 74, -96),
        e.closePath(),
        e.fill(),
        e.stroke()),
      e.restore());
  }
  if (
    ((e.strokeStyle = "rgba(120,70,58,.8)"),
    (e.lineWidth = 5),
    e.beginPath(),
    e.moveTo(250, 318),
    e.lineTo(262, 324),
    e.stroke(),
    o === "sonne" || o === "ko")
  ) {
    ((e.strokeStyle = "rgba(120,70,58,.35)"), (e.lineWidth = 5));
    for (const g of [-1, 1])
      for (const b of [0, 16]) (e.beginPath(), e.moveTo(256 + g * (96 + b), 306), e.lineTo(256 + g * (86 + b), 322), e.stroke());
  }
  (FD[u.bouche](e), s?.(e));
}
function _1(e) {
  const t = new Map();
  function n(a) {
    let o = t.get(a);
    if (!o) {
      const l = document.createElement("canvas");
      ((l.width = l.height = 512), BD(l.getContext("2d"), e, a), (o = new Yo(l)), (o.colorSpace = ei), (o.anisotropy = 4), t.set(a, o));
    }
    return o;
  }
  const r = new Aa(1, 1, 14, 14),
    i = r.attributes.position;
  for (let a = 0; a < i.count; a++) {
    const o = i.getX(a),
      l = i.getY(a),
      u = o * 1.75,
      f = l * 0.22 - 0.008,
      p = Math.min(1, Math.max(0.35, f < -0.03 ? 1 - Pt((-0.03 - f) / 0.1, 2) * 0.62 : 1 - Pt(Math.max(0, (f - 0.05) / 0.09), 2) * 0.3));
    i.setXYZ(a, Math.sin(u) * 0.1035 * p, f, Math.cos(u) * 0.1145 * p + (f < -0.03 ? (-0.03 - f) * 0.42 : 0));
  }
  r.computeVertexNormals();
  const s = new $s({ map: n("neutre"), transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -2 });
  return {
    geometrie: r,
    matiere: s,
    exprimer(a) {
      const o = n(a);
      s.map !== o && (s.map = o);
    },
    vider() {
      for (const a of t.values()) a.dispose();
      t.clear();
    },
  };
}
var Ap = [
    ["g", 1],
    ["d", -1],
  ],
  uh = (e, t, n, r, i, s, a = 0, o = 0, l = 0) => {
    const u = new xc(e, t, n);
    return (u.rotateX(a), u.rotateY(o), u.rotateZ(l), u.translate(r, i, s));
  };
function y1(e, t) {
  const n = tr("tete"),
    r = [
      [1.535, 0.018, 0.02, 0.05],
      [1.545, 0.036, 0.04, 0.042],
      [1.565, 0.058, 0.068, 0.026],
      [1.592, 0.079, 0.088, 0.012],
      [1.625, 0.094, 0.103, 0.004],
      [1.66, 0.101, 0.111, 0],
      [1.7, 0.1, 0.112, 0],
      [1.735, 0.086, 0.099, -0.002],
      [1.763, 0.056, 0.068, -0.004],
      [1.778, 0.012, 0.014, -0.004],
    ];
  (e.anneaux(
    r.map(([i, s, a, o]) => ({ y: i, rx: s, rz: a, z: o, os: n })),
    { cotes: 18, couleur: t, bouchons: !0 },
  ),
    e.anneaux(
      [
        [1.57, "tete", 0.6],
        [1.53, "tete", 0.4],
        [1.48, "torse", 1],
        [1.44, "torse", 1],
      ].map(([i, s, a]) => ({
        y: i,
        rx: 0.043 + (1.57 - i) * 0.08,
        rz: 0.046 + (1.57 - i) * 0.08,
        z: -0.012,
        os: a === 1 ? tr(s) : tr("tete", a, "torse"),
      })),
      { cotes: 12, couleur: t },
    ));
  for (const [, i] of Ap) e.rigide(new _i(0.02, 6, 5).scale(0.5, 1.3, 0.8).translate(i * 0.1, 1.645, -0.005), "tete", t);
}
function x1(e, t, n, r) {
  const i = tr("main_" + t),
    s = 0.235 * n;
  e.anneaux(
    [
      [0.905, 0.024, 0.028],
      [0.885, 0.022, 0.034],
      [0.86, 0.02, 0.04],
      [0.83, 0.0175, 0.042],
      [0.805, 0.0145, 0.041],
      [0.793, 0.011, 0.037],
      [0.788, 0.005, 0.026],
    ].map(([a, o, l]) => ({ y: a, x: s, rx: o, rz: l, os: i })),
    { cotes: 12, couleur: r, bouchons: !0 },
  );
}
function Dc(e, t, n, r, i) {
  const s = 0.235 * n,
    a = (o) =>
      o > 1.47
        ? tr("bras_" + t, 0.55, "torse")
        : o > 1.21
          ? tr("bras_" + t)
          : o > 1.17
            ? tr("bras_" + t, 0.8, "avantbras_" + t)
            : o > 1.13
              ? tr("bras_" + t, 0.5, "avantbras_" + t)
              : o > 1.09
                ? tr("bras_" + t, 0.2, "avantbras_" + t)
                : tr("avantbras_" + t);
  e.anneaux(
    r.map(([o, l, u = l, f = 0, p]) => ({ y: o, x: s + f * n, rx: l, rz: u, os: a(o), c: p })),
    { cotes: 14, ...i },
  );
}
function Nc(e, t, n, r, i) {
  const s = 0.1 * n,
    a = (o) =>
      o > 0.98
        ? tr("bassin")
        : o > 0.93
          ? tr("bassin", 0.6, "cuisse_" + t)
          : o > 0.86
            ? tr("bassin", 0.2, "cuisse_" + t)
            : o > 0.6
              ? tr("cuisse_" + t)
              : o > 0.55
                ? tr("cuisse_" + t, 0.75, "tibia_" + t)
                : o > 0.49
                  ? tr("cuisse_" + t, 0.5, "tibia_" + t)
                  : o > 0.44
                    ? tr("cuisse_" + t, 0.2, "tibia_" + t)
                    : o > 0.1
                      ? tr("tibia_" + t)
                      : tr("tibia_" + t, 0.5, "pied_" + t);
  e.anneaux(
    r.map(([o, l, u = l, f = 0, p]) => ({ y: o, x: s, z: f, rx: l, rz: u, os: a(o), c: p })),
    { cotes: 18, ...i },
  );
}
function S1(e, t, n, r, i) {
  const s = tr("pied_" + t),
    a = 0.1 * n;
  for (const [o, l, u, f] of [
    [-0.002, 0.022, 1.06, r],
    [0.022, 0.075, 1, i],
  ])
    e.anneaux(
      [
        [l, 0.86],
        [(o + l) / 2, 1],
        [o, 1],
      ].map(([p, d]) => ({ y: p, x: a, z: 0.05 - (l > 0.05 ? (p - 0.022) * 0.35 : 0), rx: 0.05 * u * d, rz: 0.125 * u * d, os: s })),
      { cotes: 16, couleur: f, bouchons: !0, pli: (p) => 1 - 0.1 * Math.max(0, -Math.cos(p)) },
    );
}
var kD = (e) =>
    e > 1.27 ? tr("torse") : e > 1.21 ? tr("torse", 0.5, "ventre") : e > 1.11 ? tr("ventre") : e > 1.06 ? tr("ventre", 0.5, "bassin") : tr("bassin"),
  hs = (e, t, n) =>
    e.anneaux(
      t.map(([r, i, s, a = 0, o]) => ({ y: r, rx: i, rz: s, z: a, os: kD(r), c: o })),
      { cotes: 24, ...n },
    );
function E1({ y0: e, y1: t, evase: n, bord: r, ancien: i, ouverture: s = 0.55, colonnes: a = 21, rangs: o = 9, ...l }) {
  if (!ms.nouveau)
    return new M1({
      colonnes: i.colonnes ?? 17,
      rangs: i.rangs ?? 7,
      attache: () => "bassin",
      ...l,
      point: (f, p) => {
        const d = s + ((Math.PI * 2 - 2 * s) * f) / ((i.colonnes ?? 17) - 1),
          c = p / ((i.rangs ?? 7) - 1),
          h = i.rayon + i.evase * c;
        return [Math.sin(d) * h * 1.08, e + (t - e) * c, Math.cos(d) * h * 0.9];
      },
    });
  const u = Math.max(0, Math.min(1, (e - 1.02) / 0.1));
  return new Xy({
    colonnes: a,
    rangs: o,
    attache: () => "bassin",
    attaches: [
      ["bassin", 1 - u],
      ["ventre", u],
    ],
    ...l,
    point: (f, p) => {
      const d = p / (o - 1),
        c = s + 0.35 * Math.min(1, 2 * d),
        h = c + ((Math.PI * 2 - 2 * c) * f) / (a - 1),
        g = n * Pt(d, 0.6);
      return [Math.sin(h) * (r[0] + g), e + (t - e) * d, Math.cos(h) * (r[1] + g)];
    },
  });
}
var ph = ({ depart: e, dir: t, longueur: n, largeur: r, attache: i, rangs: s = 9, cote: a = [1, 0, 0], ...o }) =>
  new (ms.nouveau ? Xy : M1)({
    colonnes: 3,
    rangs: s,
    attache: () => i,
    raideur: 0.95,
    souple: 0.75,
    ...o,
    point: (l, u) => {
      const f = (u / (s - 1)) * n,
        p = (l - 1) * r * (1 - (0.35 * u) / s);
      return [e[0] + t[0] * f + a[0] * p, e[1] + t[1] * f + a[1] * p, e[2] + t[2] * f + a[2] * p];
    },
  });
function jD() {
  const e = new b1(),
    t = "#e9b48c",
    n = "#2c2833",
    r = "#b3242a",
    i = "#8c1b23",
    s = "#d9a441",
    a = "#efece6",
    o = "#c9c6c4",
    l = "#393644";
  const peau = sculpterTete(e, t, { nez: 1.05, arete: 0.5, menton: 1.05, creux: 1.2 });
  (void 0,
    hs(
      e,
      [
        [1.5, 0.1, 0.08, -0.01],
        [1.475, 0.155, 0.1, -0.005],
        [1.42, 0.178, 0.118],
        [1.33, 0.178, 0.122],
        [1.24, 0.16, 0.112],
        [1.15, 0.15, 0.108],
        [1.06, 0.158, 0.114],
        [0.98, 0.165, 0.12],
      ],
      { couleur: n, bouchons: !0 },
    ));
  for (const d of [-1, 1])
    hs(
      e,
      [
        [1.505, 0.108, 0.088, -0.01],
        [1.475, 0.157, 0.103, -0.005],
        [1.42, 0.18, 0.121],
        [1.36, 0.18, 0.125],
        [1.3, 0.174, 0.122],
      ],
      { couleur: "#ece6da", cotes: 2, arc: d > 0 ? [0.3, 0.52] : [Math.PI * 2 - 0.52, Math.PI * 2 - 0.3], pli: () => 1.004 },
    );
  (hs(
    e,
    [
      [1.515, 0.105, 0.09, -0.018],
      [1.488, 0.185, 0.118, -0.01],
      [1.42, 0.2, 0.136],
      [1.32, 0.196, 0.14],
      [1.22, 0.182, 0.134],
      [1.12, 0.182, 0.134],
      [1.02, 0.2, 0.146],
    ],
    { couleur: r, arc: [0.62, Math.PI * 2 - 0.62] },
  ),
    hs(
      e,
      [
        [1.115, 0.168, 0.124],
        [1.105, 0.176, 0.131],
        [1.035, 0.18, 0.133],
        [1.025, 0.17, 0.126],
      ],
      { couleur: "#7d2a2c", cotes: 24 },
    ),
    hs(
      e,
      [
        [1.082, 0.182, 0.136],
        [1.07, 0.187, 0.14],
        [1.058, 0.182, 0.136],
      ],
      { couleur: s },
    ));
  const u = (d, c) => 1 + 0.07 * Math.sin(d * 7) * Math.min(1, c / 2);
  for (const [d, c] of Ap) {
    (Nc(
      e,
      d,
      c,
      [
        ...(ms.nouveau
          ? [
              [1.03, 0.078, 0.118],
              [0.95, 0.1, 0.126],
              [0.84, 0.122, 0.137],
            ]
          : [
              [1.03, 0.085, 0.125],
              [0.95, 0.112, 0.135],
              [0.84, 0.128, 0.14],
            ]),
        [0.7, 0.138, 0.146],
        [0.57, 0.142, 0.15],
        [0.5, 0.144, 0.152],
        [0.42, 0.146, 0.152],
        [0.3, 0.14, 0.146],
        [0.2, 0.12, 0.126],
        [0.14, 0.082, 0.088],
        [0.115, 0.06, 0.066],
      ],
      { couleur: l, pli: u },
    ),
      Nc(
        e,
        d,
        c,
        [
          [0.16, 0.05, 0.056],
          [0.09, 0.044, 0.052],
          [0.05, 0.046, 0.058],
        ],
        { couleur: a, cotes: 12 },
      ),
      S1(e, d, c, "#7a5236", a),
      Dc(
        e,
        d,
        c,
        [
          [1.505, 0.05, 0.06, -0.055],
          [1.48, 0.075, 0.08, -0.025],
          [1.42, 0.082, 0.088, -0.004],
          [1.3, 0.082, 0.09],
          [1.2, 0.09, 0.1],
          [1.15, 0.094, 0.106],
          [1.1, 0.099, 0.112],
          [1, 0.108, 0.13],
          [0.955, 0.11, 0.138],
          [0.955, 0.094, 0.12, 0, "#4a1318"],
          [1.02, 0.06, 0.07, 0, "#4a1318"],
        ],
        { couleur: r, cotes: 16 },
      ),
      Dc(
        e,
        d,
        c,
        [
          [1.06, 0.044],
          [0.98, 0.04],
          [0.9, 0.032],
        ],
        { couleur: "#3a3542", cotes: 10 },
      ),
      x1(e, d, c, t));
    for (let h = 0; h < 4; h++) {
      const g = 1.462 - h * 0.046,
        b = c * (0.302 + h * 0.012);
      (e.rigide(uh(0.024, 0.042, 0.165 + h * 0.006, b, g, 0, 0, 0, c * 0.18), "bras_" + d, "#2a262f", !1),
        e.rigide(uh(0.027, 0.012, 0.17 + h * 0.006, b + c * 0.004, g - 0.016, 0, 0, 0, c * 0.18), "bras_" + d, s, !1));
    }
  }
  e.rigide(calotte(0.119, 1.75, { ex: 0.95, incline: -0.62, z: -0.008 }), "tete", a);
  for (let d = 0; d < 15; d++) {
    const c = -1.45 + (d * 2.9) / 14,
      h = Math.sin(c) * 0.103,
      g = Math.cos(c) * 0.08 + 0.012;
    e.rigide(
      meche([h, 1.722 - Math.abs(c) * 0.03, g], [h * 1.12, 1.795, g * 0.35], [h * 0.35, 1.755, -0.125], 0.026, 0.013),
      "tete",
      d % 3 === 1 ? o : a,
    );
  }
  for (const [d, c, h] of [
    [-0.05, 0.1, -0.02],
    [-0.022, 0.075, 0.012],
    [0.03, 0.085, 0.01],
    [0.066, 0.12, 0.024],
    [-0.088, 0.15, -0.012],
    [0.092, 0.16, 0.012],
  ])
    e.rigide(
      meche(
        [d * 0.7, 1.755, 0.086 - Math.abs(d) * 0.3],
        [d * 1.15, 1.74, 0.128 - Math.abs(d) * 0.35],
        [d + h, 1.755 - c, 0.12 - Math.abs(d) * 0.35],
        0.013,
        0.006,
      ),
      "tete",
      a,
    );
  (e.rigide(new _i(0.036, 10, 8).scale(1, 1.1, 1).translate(0, 1.765, -0.118), "tete", a),
    e.rigide(new Qo(0.03, 0.011, 6, 14).rotateX(1.1).translate(0, 1.776, -0.142), "tete", r));
  fourreauDe(e, "#1f1c24", s);
  const p = [
    E1({
      y0: 1.045,
      y1: 0.5,
      bord: [0.192, 0.14],
      evase: 0.105,
      ancien: { rayon: 0.172, evase: 0.1 },
      couleur: r,
      envers: "#3b1a20",
      ourlet: i,
      ouverture: 0.72,
    }),
  ];
  for (const [d, c, h, g] of [
    [-0.014, 0.46, 0.017, -0.16],
    [0.012, 0.52, 0.019, 0.04],
    [0.02, 0.4, 0.014, 0.24],
    [-0.004, 0.36, 0.014, -0.36],
  ])
    p.push(
      ph({ depart: [d, 1.785, -0.15], dir: [g * 0.5, -0.55, -0.82], longueur: c, largeur: h, attache: "tete", couleur: a, envers: o, rangs: 9 }),
    );
  return {
    peau: t,
    arme: true,
    corps: e.finir(),
    visage: masquePeint(peau, { iris: ["#c9772a", "#7a3d17"], sourcils: "#b9b4b2", ferme: 0.8 }),
    etoffes: p,
    gabarit: { tronc: 0.135, cuisse: [0.13, 0.16], tibia: [0.165, 0.078], bras: 0.09, manche: [0.085, 0.11] },
  };
}
function GD() {
  const e = new b1(),
    t = "#f0c09a",
    n = "#1f7a67",
    r = "#145446",
    i = "#eee3c6",
    s = "#3a3c50",
    a = "#f0c23c",
    o = "#cf9a24",
    l = "#5e2434",
    u = "#451827",
    f = "#6b4630";
  const peau = sculpterTete(e, t, { nez: 0.86, aile: 0.8, arcade: 0.7, menton: 0.85, levres: 1.05, joue: 0.8, creux: 0.6, pomme: 0.04 });
  (void 0,
    hs(
      e,
      [
        [1.5, 0.095, 0.078, -0.01],
        [1.475, 0.15, 0.098, -0.005],
        [1.42, 0.168, 0.112],
        [1.33, 0.166, 0.115],
        [1.24, 0.148, 0.106],
        [1.15, 0.14, 0.102],
        [1.06, 0.15, 0.108],
        [0.98, 0.156, 0.114],
      ],
      { couleur: s, bouchons: !0 },
    ),
    hs(
      e,
      [
        [1.09, 0.158, 0.116],
        [1.08, 0.163, 0.121],
        [1.04, 0.165, 0.122],
        [1.03, 0.158, 0.116],
      ],
      { couleur: f },
    ),
    e.rigide(uh(0.05, 0.04, 0.012, 0, 1.06, 0.124), "bassin", "#d9b45a", !1));
  const p = [
    [1.51, 0.1, 0.088, -0.018],
    [1.485, 0.178, 0.114, -0.01],
    [1.42, 0.192, 0.13],
    [1.32, 0.187, 0.133],
    [1.22, 0.172, 0.126],
    [1.12, 0.172, 0.126],
    [1.02, 0.188, 0.138],
  ];
  hs(e, p, { couleur: n, arc: [0.5, Math.PI * 2 - 0.5] });
  for (const c of [-1, 1])
    hs(
      e,
      p.map(([h, g, b, M]) => [h, g * 1.02, b * 1.03, M]),
      { couleur: i, cotes: 2, arc: c > 0 ? [0.46, 0.6] : [Math.PI * 2 - 0.6, Math.PI * 2 - 0.46] },
    );
  for (const [c, h] of Ap)
    (Nc(
      e,
      c,
      h,
      [
        [1.03, 0.08, 0.112],
        [0.95, 0.094, 0.108],
        [0.84, 0.09, 0.1],
        [0.7, 0.08, 0.09],
        [0.57, 0.071, 0.081],
        [0.5, 0.068, 0.078],
        [0.42, 0.066, 0.074],
      ],
      { couleur: s },
    ),
      Nc(
        e,
        c,
        h,
        [
          [0.46, 0.074, 0.083],
          [0.44, 0.079, 0.088],
          [0.405, 0.079, 0.088],
          [0.4, 0.07, 0.08],
          [0.25, 0.066, 0.075],
          [0.12, 0.055, 0.064],
          [0.06, 0.055, 0.07],
        ],
        { couleur: f },
      ),
      S1(e, c, h, "#3f2a1f", f),
      Dc(
        e,
        c,
        h,
        [
          [1.5, 0.048, 0.056, -0.055],
          [1.477, 0.07, 0.074, -0.022],
          [1.42, 0.073, 0.078, -0.004],
          [1.3, 0.068, 0.074],
          [1.2, 0.068, 0.074],
          [1.15, 0.07, 0.076],
          [1.1, 0.072, 0.079],
          [1.01, 0.078, 0.087],
          [1.005, 0.084, 0.093, 0, i],
          [0.955, 0.088, 0.098, 0, i],
          [0.955, 0.074, 0.084, 0, r],
          [1.02, 0.05, 0.056, 0, r],
        ],
        { couleur: n },
      ),
      Dc(
        e,
        c,
        h,
        [
          [1.05, 0.038],
          [0.98, 0.035],
          [0.9, 0.029],
        ],
        { couleur: s, cotes: 10 },
      ),
      x1(e, c, h, t));
  (e.anneaux(
    [
      [1.545, 0.07, 0.074, -0.004],
      [1.555, 0.092, 0.098, 0.002],
      [1.53, 0.112, 0.118, 0.006],
      [1.49, 0.118, 0.122, 0.006],
      [1.462, 0.1, 0.106, 0],
      [1.455, 0.07, 0.076, 0],
    ].map(([c, h, g, b], M) => ({
      y: c,
      rx: h,
      rz: g,
      z: b,
      os: tr("torse", 0.7, "tete"),
      c: M === 1 || M === 4 ? o : a,
      dy: (y) => 0.012 * Math.sin(y * 2 + 0.8),
    })),
    { cotes: 18 },
  ),
    e.rigide(calotte(0.12, 1.85), "tete", l));
  for (let c = 0; c < 19; c++) {
    const h = 1 + (c * 4.2832) / 18,
      g = Math.sin(h),
      b = Math.cos(h),
      M = 0.13 + (0.04 * ((c * 5) % 4)) / 3;
    e.rigide(
      meche([g * 0.09, 1.74, b * 0.095], [g * 0.137, 1.7, b * 0.145], [g * 0.118 + 0.012 * Math.sin(c * 2.3), 1.7 - M, b * 0.128], 0.026, 0.012, [
        b,
        0,
        -g,
      ]),
      "tete",
      c % 3 ? l : u,
    );
  }
  for (const [c, h, g] of [
    [-0.075, 0.12, -0.018],
    [-0.045, 0.092, 0.012],
    [-0.012, 0.075, 0.016],
    [0.024, 0.084, -0.014],
    [0.054, 0.1, 0.012],
    [0.084, 0.125, 0.014],
  ])
    e.rigide(
      meche(
        [c * 0.75, 1.765, 0.074 - Math.abs(c) * 0.25],
        [c * 1.15, 1.745, 0.135 - Math.abs(c) * 0.42],
        [c + g, 1.752 - h, 0.122 - Math.abs(c) * 0.4],
        0.02,
        0.008,
      ),
      "tete",
      Math.abs(c) > 0.05 ? u : l,
    );
  for (const [c, h, g] of [
    [-0.05, 0.07, -0.02],
    [0.05, 0.075, -0.03],
    [0, 0.085, -0.01],
    [0.02, 0.07, -0.07],
  ])
    e.rigide(meche([c * 0.6, 1.765, g], [c, 1.765 + h * 0.8, g - 0.02], [c * 1.9, 1.765 + h * 0.75, g - 0.06], 0.02, 0.012), "tete", l);
  (e.rigide(new Ws(0.042, 1).translate(0, 1.8, -0.075), "tete", u),
    e.rigide(new Qo(0.03, 0.008, 6, 12).rotateX(1.2).translate(0, 1.776, -0.066), "tete", a));
  const d = [
    E1({
      y0: 1.045,
      y1: 0.4,
      bord: [0.181, 0.132],
      evase: 0.13,
      ancien: { rayon: 0.166, evase: 0.13, rangs: 8 },
      couleur: n,
      envers: "#1d4a43",
      ourlet: i,
      ouverture: 0.6,
      rangs: 10,
    }),
  ];
  for (const [c, h, g] of [
    [0.045, 0.72, 0.25],
    [0.085, 0.6, 0.42],
  ])
    d.push(ph({ depart: [c, 1.5, -0.105], dir: [g, -0.62, -0.72], longueur: h, largeur: 0.042, attache: "torse", couleur: a, envers: o, rangs: 11 }));
  return {
    peau: t,
    corps: e.finir(),
    visage: masquePeint(peau, { iris: ["#3aa28f", "#1d5c58"], sourcils: "#4a1c2a", ferme: 0.35 }),
    etoffes: d,
    gabarit: { tronc: 0.126, cuisse: [0.108, 0.082], tibia: [0.088, 0.066], bras: 0.075, manche: [0.072, 0.09] },
  };
}
function qD() {
  const e = new b1(),
    t = "#b8794c",
    n = "#a0663d",
    r = "#c98b32",
    i = "#9c6620",
    s = "#4b3627",
    a = "#6d4f35",
    o = "#9a968c",
    l = "#77736b",
    u = "#e3cf9f",
    f = "#c0a56d",
    p = "#231c1c",
    d = "#d8c9a8";
  const peau = sculpterTete(e, t, { nez: 1.12, aile: 1.5, arete: 1, arcade: 1.7, menton: 1.2, levres: 1.15, joue: 1.2, creux: 0.9, pomme: 0.08 });
  (void 0,
    hs(
      e,
      [
        [1.505, 0.12, 0.092, -0.012],
        [1.475, 0.178, 0.114, -0.004],
        [1.42, 0.196, 0.132],
        [1.33, 0.194, 0.136],
        [1.24, 0.18, 0.13],
        [1.15, 0.172, 0.126],
        [1.06, 0.178, 0.13],
        [0.98, 0.18, 0.13],
      ],
      { couleur: t, bouchons: !0 },
    ),
    hs(
      e,
      [
        [1.515, 0.118, 0.098, -0.018],
        [1.486, 0.2, 0.128, -0.008],
        [1.42, 0.21, 0.143],
        [1.32, 0.207, 0.147],
        [1.22, 0.194, 0.141],
        [1.12, 0.188, 0.137],
        [1, 0.198, 0.146],
      ],
      { couleur: r, arc: [0.5, Math.PI * 2 - 0.5] },
    ));
  for (const b of [-1, 1])
    hs(
      e,
      [
        [1.518, 0.121, 0.101, -0.018],
        [1.486, 0.203, 0.131, -0.008],
        [1.42, 0.213, 0.146],
        [1.32, 0.21, 0.15],
        [1.22, 0.197, 0.144],
        [1.12, 0.191, 0.14],
        [1, 0.201, 0.149],
      ],
      { couleur: s, cotes: 2, arc: b > 0 ? [0.44, 0.62] : [Math.PI * 2 - 0.62, Math.PI * 2 - 0.44] },
    );
  for (const [b, M] of [
    [1.085, 0],
    [1.045, 1],
  ])
    for (let y = 0; y < 22; y++) {
      const m = (y / 22) * Math.PI * 2 + M * 0.14,
        S = Math.sin(m) * 0.2,
        C = Math.cos(m) * 0.15;
      e.rigide(
        new fo(0.0215, 0.036, 2, 6)
          .rotateZ(Math.PI / 2 - 0.5)
          .rotateY(m)
          .translate(S, b, C),
        "bassin",
        y % 2 ? u : f,
      );
    }
  e.rigide(new Qo(0.046, 0.017, 7, 16).translate(0.045, 1.062, 0.172), "bassin", o, !1);
  for (const [b, M] of Ap) {
    (Nc(
      e,
      b,
      M,
      [
        [1.03, 0.09, 0.128],
        [0.95, 0.114, 0.134],
        [0.84, 0.122, 0.134],
        [0.7, 0.122, 0.13],
        [0.57, 0.12, 0.126],
        [0.5, 0.122, 0.128],
        [0.44, 0.116, 0.122],
        [0.38, 0.09, 0.096],
        [0.355, 0.07, 0.078],
      ],
      { couleur: a, pli: (y, m) => 1 + 0.05 * Math.sin(y * 6) * Math.min(1, m / 2) },
    ),
      Nc(
        e,
        b,
        M,
        [
          [0.39, 0.07, 0.078],
          [0.35, 0.074, 0.083],
          [0.31, 0.072, 0.081],
          [0.27, 0.071, 0.08],
          [0.23, 0.067, 0.076],
          [0.19, 0.064, 0.073],
          [0.15, 0.059, 0.068],
          [0.1, 0.055, 0.065],
          [0.05, 0.054, 0.067],
        ].map(([y, m, S], C) => [y, m, S, 0, C % 2 ? d : "#c4b28c"]),
        { cotes: 14 },
      ),
      S1(e, b, M, "#4a3524", d),
      Dc(
        e,
        b,
        M,
        [
          [1.505, 0.052, 0.062, -0.055],
          [1.48, 0.078, 0.084, -0.026],
          [1.42, 0.084, 0.09, -0.004],
          [1.34, 0.078, 0.084],
          [1.26, 0.07, 0.076],
          [1.2, 0.062, 0.068],
          [1.15, 0.058, 0.064],
          [1.1, 0.062, 0.067],
          [1.05, 0.06, 0.064],
        ],
        { couleur: t },
      ),
      Dc(
        e,
        b,
        M,
        [
          [1.085, 0.066, 0.071],
          [1.05, 0.068, 0.073],
          [1.02, 0.064, 0.069],
          [0.985, 0.063, 0.067],
          [0.95, 0.057, 0.061],
          [0.915, 0.05, 0.054],
          [0.888, 0.044, 0.05],
        ].map(([y, m, S], C) => [y, m, S, 0, C % 2 ? d : "#c4b28c"]),
        { cotes: 12 },
      ),
      x1(e, b, M, t));
    for (let y = 0; y < 12; y++) {
      const m = (y / 12) * Math.PI * 2;
      e.rigide(
        new fo(0.012, 0.022, 2, 5)
          .rotateZ(Math.PI / 2 - 0.5)
          .rotateY(m)
          .translate(0.235 * M + Math.sin(m) * 0.074, 1.255, Math.cos(m) * 0.079),
        "bras_" + b,
        y % 2 ? u : f,
      );
    }
  }
  for (const [b, M, y, m, S] of [
    [0.292, 1.478, 0, 0.088, 0],
    [0.312, 1.43, 0.052, 0.058, 1],
    [0.315, 1.425, -0.05, 0.06, 2],
    [0.332, 1.382, 0.002, 0.054, 3],
  ])
    e.rigide(
      new Ws(m, 0)
        .rotateY(S * 1.3)
        .rotateX(S * 0.7)
        .scale(0.72, 0.8, 1.08)
        .translate(b, M, y),
      "bras_g",
      S % 2 ? l : o,
      !1,
    );
  for (let b = 0; b <= 12; b++) {
    const M = b / 12,
      y = -0.95 + M * 1.9;
    for (const m of [1, -1])
      e.rigide(
        uh(0.052, 0.034, 0.014, Math.sin(y) * 0.214, 1.245 + M * 0.215, m * Math.cos(y) * 0.153, 0, m > 0 ? y : Math.PI - y, m * 0.62),
        M > 0.86 ? "torse" : M < 0.12 ? "ventre" : "torse",
        s,
        !1,
      );
  }
  e.rigide(calotte(0.1165, 1.3, { ex: 0.94, ey: 0.985, incline: -0.42, y: 1.671, creux: 0.002, sillons: 60 }), "tete", "#7d5234");
  for (let b = 0; b < 9; b++) {
    const M = -0.5 + b * 0.29,
      y = 1.665 + Math.cos(M) * 0.122,
      m = -Math.sin(M) * 0.128;
    e.rigide(new _i(0.036 - Math.abs(b - 3) * 0.0012, 9, 7).scale(1.05, 0.8, 1).translate((b % 2 ? 1 : -1) * 0.005, y, m), "tete", p);
  }
  e.rigide(new Qo(0.024, 0.0095, 6, 12).rotateX(0.4).translate(0, 1.672, -0.142), "tete", u);
  const c = (b) => 0.056 * Pt(Math.max(0, Math.min(1, (Math.abs(b) - 0.62) / 0.5)), 1.5);
  e.anneaux(
    [
      [1.58, 0.0885, 0.101, 0.0165],
      [1.566, 0.08, 0.092, 0.024],
      [1.545, 0.063, 0.074, 0.035],
      [1.522, 0.043, 0.05, 0.047],
      [1.5, 0.02, 0.026, 0.06],
      [1.484, 0.006, 0.008, 0.07],
    ].map(([b, M, y, m], S) => ({ y: b, rx: M + (S ? 0 : 0.002), rz: y, z: m, os: tr("tete"), dy: (C) => c(C) * (1 - S / 5) })),
    { cotes: 18, couleur: p, arc: [-1.4, 1.4] },
  );
  for (const [, b] of Ap) e.rigide(new Ws(0.014, 0).translate(b * 0.108, 1.612, -0.004), "tete", o, !1);
  const h = [
    E1({
      y0: 1.03,
      y1: 0.62,
      bord: [0.192, 0.141],
      evase: 0.07,
      ancien: { rayon: 0.186, evase: 0.06, colonnes: 15, rangs: 6 },
      couleur: r,
      envers: i,
      ourlet: s,
      ouverture: 0.95,
      colonnes: 19,
      rangs: 8,
    }),
  ];
  h.push(
    ph({
      depart: [0, 1.668, -0.148],
      dir: [0, -0.86, -0.4],
      longueur: 0.52,
      largeur: 0.026,
      attache: "tete",
      couleur: p,
      envers: "#3a2f2e",
      rangs: 10,
    }),
  );
  for (const [b, M, y] of [
    [0.03, 0.4, 0.1],
    [0.065, 0.33, 0.22],
  ])
    h.push(ph({ depart: [b, 1.045, 0.182], dir: [y, -0.97, 0.12], longueur: M, largeur: 0.017, attache: "bassin", couleur: u, envers: f, rangs: 8 }));
  const g = (b) => {
    b.fillStyle = "rgba(224,176,96,.85)";
    for (const M of [-1, 1])
      for (const [y, m] of [
        [70, 58],
        [104, 44],
      ])
        (b.beginPath(),
          b.moveTo(256 + M * y, 296),
          b.lineTo(256 + M * (y + 20), 294),
          b.lineTo(256 + M * (y + 13), 296 + m),
          b.closePath(),
          b.fill());
  };
  return {
    peau: t,
    corps: e.finir(),
    visage: masquePeint(peau, { iris: ["#8f7a35", "#54401b"], sourcils: "#1d1716", ferme: 0.95, epais: 19, marque: g }),
    etoffes: h,
    gabarit: { tronc: 0.14, cuisse: [0.126, 0.13], tibia: [0.128, 0.068], bras: 0.085, manche: [0.066, 0.056] },
  };
}
var VD = { HanBushi: jD, Hatori: GD, Mouk: qD },
  Yy = ["g", "d"],
  Zy = new fo(1, 2, 3, 7),
  HD = new Ne(0, 1, 0),
  XD = new Gn({ color: "#231c22", side: Kr }),
  WD = 0.0022,
  fh = new Ne(),
  w1 = new Ne(),
  A1 = new Ne(),
  Jy = new Cr(),
  $D = new Ne(),
  YD = new dn();
function ZD(e, t, n) {
  const r = rf.length * 3 * 2,
    i = new po(Zy, new $s({ color: t, gradientMap: n }), r),
    s = new po(Zy, XD, r);
  i.castShadow = !0;
  for (const o of [i, s]) ((o.frustumCulled = !1), e.add(o));
  const a = { g: af("g"), d: af("d") };
  return {
    poser(o, l) {
      let u = 0;
      for (const f of Yy) {
        const p = l?.[f] ?? a[f],
          d = o(f);
        for (const c of rf) {
          const h = s0(p, c),
            g = J3(c);
          for (let b = 0; b < 3; b++, u++) {
            (fh.set(...h[b]).applyMatrix4(d), w1.set(...h[b + 1]).applyMatrix4(d), A1.subVectors(w1, fh));
            const M = A1.length() || 1e-6;
            (Jy.setFromUnitVectors(HD, A1.multiplyScalar(1 / M)), fh.add(w1).multiplyScalar(0.5));
            for (const [y, m] of [
              [i, 0],
              [s, WD],
            ]) {
              const S = g[b] + m;
              y.setMatrixAt(u, YD.compose(fh, Jy, $D.set(S, (M / 2 + S) / 2, S)));
            }
          }
        }
      }
      i.instanceMatrix.needsUpdate = s.instanceMatrix.needsUpdate = !0;
    },
    rejouer(o, l) {
      return (
        Yy.forEach((u, f) => {
          const p = a[u];
          ((p.config = o?.[f] ?? "repos"), qg(p, Math.min(0.1, l), null));
        }),
        a
      );
    },
  };
}
var Oc = new uo(new Uint8Array([88, 88, 88, 255, 178, 178, 178, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1);
((Oc.magFilter = Oc.minFilter = Ur), (Oc.needsUpdate = !0));
var JD = new $s({ vertexColors: !0, gradientMap: Oc, side: rr }),
  QD = Lc("#231c22", 0.8),
  KD = new Ne(1, 1, 1),
  dh = new Ne(),
  eN = new Cr();
function Qy() {
  const e = qt.map(() => {
      const n = new J2();
      return ((n.matrixAutoUpdate = n.matrixWorldAutoUpdate = !1), n);
    }),
    t = new f4(
      e,
      qt.map((n) => new dn().makeTranslation(-n.centre[0], -n.centre[1], -n.centre[2])),
    );
  return { os3d: e, squelette: t, poser: (n) => n.forEach((r, i) => e[i].matrixWorld.compose(dh.set(...r.p), eN.set(...r.r), KD)) };
}
function Tp(e, t, n) {
  const r = new u4(e, t);
  return (r.bind(n, new dn()), (r.frustumCulled = !1), r);
}
var Ky = 20261,
  ex = () => (Ky = (Ky * 16807) % 2147483647) / 2147483647,
  tN = ({ tronc: e, cuisse: t, tibia: n, bras: r, manche: i }) =>
    [-1, 1]
      .flatMap((s) => {
        const a = s > 0 ? "_g" : "_d",
          o = 0.1 * s,
          l = 0.235 * s;
        return [
          [
            ["bassin", 0.062 * s, 0.965, 0, e],
            ["ventre", 0.056 * s, 1.165, 0, e * 0.93],
          ],
          [
            ["ventre", 0.056 * s, 1.165, 0, e * 0.93],
            ["torse", 0.075 * s, 1.41, 0, e],
          ],
          [
            ["cuisse" + a, o, 0.93, 0, t[0]],
            ["cuisse" + a, o, 0.53, 0, t[1]],
          ],
          [
            ["tibia" + a, o, 0.5, 0, n[0]],
            ["tibia" + a, o, 0.13, 0, n[1]],
          ],
          [
            ["pied" + a, o, 0.045, -0.03, 0.05],
            ["pied" + a, o, 0.04, 0.13, 0.05],
          ],
          [
            ["bras" + a, l, 1.4, 0, r],
            ["bras" + a, l, 1.17, 0, r],
          ],
          [
            ["avantbras" + a, l, 1.14, 0, i[0]],
            ["avantbras" + a, l, 0.95, 0, i[1]],
          ],
          [
            ["main" + a, l, 0.86, 0, 0.045],
            ["main" + a, l, 0.76, 0, 0.04],
          ],
        ];
      })
      .concat([
        [
          ["bassin", 0, 0.965, 0, e],
          ["ventre", 0, 1.165, 0, e * 0.95],
        ],
        [
          ["ventre", 0, 1.165, 0, e * 0.95],
          ["torse", 0, 1.42, 0, e],
        ],
        [
          ["tete", 0, 1.672, -0.006, 0.124],
          ["tete", 0, 1.672, -0.006, 0.124],
        ],
      ]),
  tx = ([, e, t, n]) => [e, t, n];
function nx(e, t) {
  const n = VD[t](),
    r = Qy(),
    i = new br();
  e.add(i);
  const s = Tp(n.corps, JD, r.squelette);
  s.castShadow = s.receiveShadow = !0;
  const a = new Zt(n.visage.geometrie, n.visage.matiere);
  ((a.matrixAutoUpdate = !1), (a.renderOrder = 1), (a.frustumCulled = !1), i.add(s, Tp(n.corps, QD, r.squelette), a));
  for (const b of n.etoffes)
    ((b.objet = new Zt(b.geometrie, new $s({ map: b.texture, gradientMap: Oc, side: va, shadowSide: rr }))),
      (b.objet.castShadow = !0),
      (b.objet.frustumCulled = !1),
      i.add(b.objet));
  const arme = n.arme ? creerSabre(i) : null;
  let tire = !1;
  const o = ZD(i, n.peau, Oc),
    l = (b) => r.os3d[Be["main_" + b]].matrixWorld,
    u = (b) => dh.setFromMatrixPosition(r.os3d[b].matrixWorld).toArray(),
    f = (b, M) =>
      dh
        .set(0, M - qt[b].centre[1], 0)
        .applyMatrix4(r.os3d[b].matrixWorld)
        .toArray(),
    p = ms.nouveau ? tN(n.gabarit) : null,
    d = ([b, M, y, m]) => {
      const S = Be[b],
        C = qt[S].centre;
      return dh
        .set(M - C[0], y - C[1], m - C[2])
        .applyMatrix4(r.os3d[S].matrixWorld)
        .toArray();
    };
  let c = [];
  if (p) for (const b of n.etoffes) b.degager(p.map(([M, y]) => [tx(M), tx(y), M[4], y[4]]));
  let h = 0,
    g = 1.5 + ex() * 3;
  return {
    geometrie: n.corps,
    groupe: i,
    vider: () => n.visage.vider(),
    detailler: (b) => n.visage.detailler(b),
    visage: () => ({ centre: r.os3d[Be.tete].matrixWorld }),
    mimer: (b) => n.visage.exprimer(b),
    exprimer(b = "neutre") {
      (h > g + 0.13 && (g = h + 1.8 + ex() * 3.6), n.visage.exprimer(b === "neutre" && h > g ? "clin" : b));
    },
    get formes() {
      return c;
    },
    degainer: (b) => {
      tire = b;
    },
    placer(b) {
      (r.poser(b), arme?.placer(r.os3d, tire), p && (c = p.map(([M, y]) => [d(M), d(y), M[4], y[4]])));
    },
    poser(b, M, y, m = null, S = null) {
      if (
        (this.placer(b),
        o.poser(l, Array.isArray(m) ? o.rejouer(m, M) : m),
        a.matrix.copy(r.os3d[Be.tete].matrixWorld),
        (a.matrixWorldNeedsUpdate = !0),
        (h += M),
        p)
      ) {
        const E = [...c, ...(S?.autres ?? []).flat()];
        for (const A of n.etoffes) A.avancer(M, r.os3d, E, y, h, { propres: c.length, solides: S?.solides ?? [] });
        return;
      }
      const C = [];
      for (const E of ["g", "d"]) {
        const A = Be["cuisse_" + E],
          D = Be["tibia_" + E],
          v = f(A, 0.52);
        C.push([f(A, 0.95), v, 0.155], [v, f(D, 0.12), 0.15]);
      }
      C.push([f(0, 1), f(Be.torse, 1.42), 0.15], [u(Be.tete), u(Be.tete), 0.128]);
      for (const E of n.etoffes) E.avancer(M, r.os3d, C, y, h);
    },
    montrer: (b) => {
      i.visible = b;
    },
  };
}
function Pp(e, t, n = 1, { teinte: r = "#3f86ff", bord: i = [0.78, 0.93, 1], ombre: s = "#4f94ff" } = {}) {
  const a = Qy(),
    o = new Gn({ colorWrite: !1 }),
    l = new Gn({ color: r, transparent: !0, opacity: 0.5, depthWrite: !1 });
  ((l.customProgramCacheKey = () => "lueur" + n + i),
    (l.onBeforeCompile = (p) => {
      ((p.vertexShader = p.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vN; varying vec3 vV;`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
 vN = normalize(normalMatrix * objectNormal); vV = -normalize(mvPosition.xyz);`,
        )
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>")
        .replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )", "#if 1")),
        (p.fragmentShader = p.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vN; varying vec3 vV;`,
          )
          .replace(
            "#include <opaque_fragment>",
            `float bord = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6); outgoingLight = mix(outgoingLight, vec3(${i.map((d) => d.toFixed(3)).join(", ")}), smoothstep(0.35, 0.8, bord)); diffuseColor.a = mix(0.42, 0.95, smoothstep(0.3, 0.85, bord)) * ${n.toFixed(2)};
#include <opaque_fragment>`,
          )));
    }));
  const u = new Gn({ color: s, transparent: !0, opacity: 0.16 * n, depthWrite: !1, depthFunc: Qf }),
    f = t.map((p) => {
      const d = Tp(p, o, a.squelette),
        c = Tp(p, l, a.squelette),
        h = Tp(p, u, a.squelette),
        g = new br();
      return ((h.renderOrder = 3), (d.renderOrder = 4), (c.renderOrder = 5), g.add(d, c, h), (g.visible = !1), e.add(g), g);
    });
  return {
    poser: a.poser,
    montrer: (p) =>
      f.forEach((d, c) => {
        d.visible = c === p;
      }),
  };
}
var T1 = new _i(1, 20, 14),
  rx = el("#c9503c"),
  nN = new Gn({ colorWrite: !1, depthWrite: !1 }),
  rN = (e, t) => {
    (e.position.set(...t.p), e.quaternion.set(...t.r));
  },
  P1 = { base: "#a5774a", clair: "#b98a5a", sombre: "#8a6039", parts: [0.3, 0.3, 0, 0], echelle: 5 },
  ix = { base: "#cdbd9a", clair: "#dccfae", sombre: "#b4a486", parts: [0.3, 0.3, 0, 0], echelle: 3 };
function iN(e) {
  const t = e.forme,
    n = [];
  if (e.type === "caisse" || e.type === "coffre") {
    const [i, s, a] = t.t.map((u) => u * 2),
      o = 0.045,
      l = [];
    n.push([P1, [hr(i - 0.02, s - 0.02, a - 0.02, 0.01, 0.86)]]);
    for (const u of [-1, 1])
      for (const f of [-1, 1])
        l.push(
          hr(o, s, o, 0.008).translate((u * (i - o)) / 2, 0, (f * (a - o)) / 2),
          hr(i, o, o, 0.008).translate(0, (u * (s - o)) / 2, (f * (a - o)) / 2),
          hr(o, o, a, 0.008).translate((u * (i - o)) / 2, (f * (s - o)) / 2, 0),
        );
    n[0][1].push(...l);
  } else if (e.type === "tonneau") {
    const { r: i, h: s } = t;
    (n.push([
      P1,
      [
        vo(
          [
            [0.001, -s],
            [i * 0.86, -s],
            [i * 0.96, -s * 0.5],
            [i, 0],
            [i * 0.96, s * 0.5],
            [i * 0.86, s],
            [i * 0.8, s - 0.02],
            [0.001, s - 0.02],
          ],
          16,
        ),
      ],
    ]),
      n.push([
        { base: "#4b4650", clair: "#5d5763", sombre: "#38343d", parts: [0.3, 0.3, 0, 0], echelle: 5 },
        [-0.62, 0.62].map((a) =>
          vo(
            [
              [i * 0.93, s * a - 0.03],
              [i * 0.97 + 0.012, s * a - 0.028],
              [i * 0.97 + 0.012, s * a + 0.028],
              [i * 0.93, s * a + 0.03],
            ],
            16,
          ),
        ),
      ]));
  } else
    e.type === "rocher"
      ? n.push([{ ...ix, base: "#8f8d86", clair: "#a5a297", sombre: "#74736f" }, [_r(new Ws(t.r, 1))]])
      : e.type === "baton"
        ? n.push([{ ...P1, base: "#7d5636", clair: "#92683f", sombre: "#64432a" }, [_r(new fo(t.r, t.h * 2, 4, 8))]])
        : n.push([ix, [hr(...t.t.map((i) => i * 2), 0.02)]]);
  const r = new br();
  r.isGroupePeint = !0;
  for (const [i, s] of n) {
    const a = Ic(Ir(s)),
      o = new Zt(a, aN(i));
    ((o.castShadow = o.receiveShadow = !0), r.add(o, new Zt(a, sN)));
  }
  return r;
}
var sN = Lc(),
  R1 = new Map(),
  aN = (e) => {
    const t = JSON.stringify(e);
    return (R1.has(t) || R1.set(t, Xr(e)), R1.get(t));
  };
function oN(e, t, n = !1) {
  const r = new br();
  ((r.visible = !1), e.add(r));
  const i = t.map((E) =>
      qt.map((A) => {
        const D = qy(mD(A.forme), el(CD(E, A.nom)), 1.07);
        return ((D.castShadow = !0), r.add(D), D);
      }),
    ),
    s = t.map((E) => nx(e, E)),
    a = (E) => {
      r.visible = E;
      for (const A of s) A.montrer(!E);
    },
    o = () => r.visible,
    l = (E, A, D = null, v = null) => {
      const L = i.map((R) => R.map((I) => ({ p: I.position.toArray(), r: I.quaternion.toArray() })));
      (v && v !== u && ((u = v), (f = UD(v))), s.forEach((R, I) => R.placer(L[I])));
      const w = (R, I) => {
        const _ = L[R][0].p,
          P = L[I][0].p;
        return Math.hypot(_[0] - P[0], _[2] - P[2]) < 2;
      };
      s.forEach((R, I) => R.poser(L[I], E, A, D?.[I], { solides: f, autres: s.filter((_, P) => P !== I && w(P, I)).map((_) => _.formes) }));
    };
  let u = null,
    f = [];
  const p = new Map(),
    d = new Map();
  function c(E) {
    for (const A of E) {
      const D = A.forme,
        v =
          D.type === "boite"
            ? new xc(D.t[0] * 2, D.t[1] * 2, D.t[2] * 2)
            : D.type === "cylindre"
              ? new Zo(D.r, D.r, D.h * 2, 20)
              : D.type === "capsule"
                ? new fo(D.r, D.h * 2, 4, 8)
                : new Ws(D.r, 1),
        L = qy(v, el(Vb[A.type].couleur), D.type === "capsule" ? 1.25 : 1.04);
      if (((L.castShadow = L.receiveShadow = !0), (L.userData.objet = A), e.add(L), p.set(A, L), n)) {
        const w = iN(A);
        (L.add(w), (L.material = L.children[0].material = nN), (L.castShadow = !1));
      }
    }
  }
  const h = new Map(),
    g = new Cr(),
    b = new Cr(),
    M = new Ne(),
    y = 1;
  function m({ monde: E, persos: A }) {
    (h.clear(), A.forEach((D, v) => D.m.lire().forEach((L, w) => h.set(i[v][w], L))));
    for (const D of [...d.keys(), ...p.keys()]) (d.has(D) ? E.objets.includes(D) : D.corps.IsActive()) && h.set(d.get(D) ?? p.get(D), E.lireObjet(D));
  }
  function S(E, A, D) {
    rN(E, A);
    const v = D < 1 && h.get(E);
    v &&
      (M.set(...v.p),
      !(M.distanceToSquared(E.position) > y) &&
        (E.position.lerpVectors(M, E.position, D), b.copy(E.quaternion), E.quaternion.slerpQuaternions(g.set(...v.r), b, D)));
  }
  function C(E) {
    const { monde: A, persos: D, fraction: v = 1 } = E;
    E.fige && h.clear();
    const L = D.map((w, R) => (w.m.lire().forEach((I, _) => S(i[R][_], I, v)), i[R][0].position.toArray()));
    for (const w of A.objets)
      if (!d.has(w)) {
        const R = new Zt(T1, rx);
        (R.scale.setScalar(w.rayon ?? 0.12), (R.castShadow = !0));
        const I = new Zt(T1, Gy);
        (I.scale.setScalar(1.08), R.add(I), e.add(R), d.set(w, R));
      }
    for (const [w, R] of d) A.objets.includes(w) || (e.remove(R), d.delete(w));
    for (const [w, R] of d) S(R, A.lireObjet(w), v);
    for (const [w, R] of p) S(R, A.lireObjet(w), v);
    return L;
  }
  return {
    personnages: i,
    habits: s,
    decor: p,
    boules: d,
    construireDecor: c,
    lire: C,
    memoriser: m,
    habiller: l,
    montrerFormes: a,
    formesVisibles: o,
  };
}
function sx(e, t, { couleur: n = "#3fa9ff", pas: r = 0.34, max: i = 260 } = {}) {
  const s = new Aa(0.13, 0.23).rotateX(-Math.PI / 2),
    a = new po(s, new Gn({ color: n, transparent: !0, opacity: 0.95, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -4, side: rr }), i);
  ((a.frustumCulled = !1), (a.renderOrder = 3), (a.count = 0), e.add(a));
  const o = new Fr();
  let l = null,
    u = 0;
  function f() {
    let p = 0,
      d = r * (0.5 + (u % 1));
    if (l)
      for (let c = 1; c < l.length; c++) {
        const [h, g] = [l[c - 1], l[c]],
          b = Math.hypot(g[0] - h[0], g[1] - h[1]),
          M = Math.atan2(g[0] - h[0], g[1] - h[1]);
        let y = d;
        for (; y < b && p < i; y += r) {
          const m = h[0] + ((g[0] - h[0]) * y) / b,
            S = h[1] + ((g[1] - h[1]) * y) / b;
          (o.position.set(m, t(m, S) + 0.03, S), o.rotation.set(0, M, 0), o.updateMatrix(), a.setMatrixAt(p++, o.matrix));
        }
        d = y - b;
      }
    ((a.count = p), (a.visible = p > 0), (a.instanceMatrix.needsUpdate = !0));
  }
  return {
    tracer(p) {
      ((l = p), f());
    },
    animer(p) {
      l && ((u += p * 1.6), f());
    },
  };
}
var Rp = 99;
// Les points qu'on tire pour régler une pose dans le créateur
function creerPoignees(scene) {
  const groupe = new br(),
    zones = [],
    parNom = new Map(),
    clair = new Gn({ color: "#ffffff", depthTest: !1, transparent: !0, opacity: 0.92 }),
    vif = new Gn({ color: "#ffd24a", depthTest: !1 }),
    invisible = new Gn({ visible: !1 });
  ((groupe.visible = !1), scene.add(groupe));
  return {
    zones,
    montrer(points, active = null) {
      groupe.visible = !!points;
      for (const [nom, p] of Object.entries(points ?? {})) {
        let b = parNom.get(nom);
        if (!b) {
          b = new Zt(new _i(/^(main|pied|tete|torse)/.test(nom) ? 0.032 : 0.024, 14, 10), clair);
          b.renderOrder = 10;
          const z = new Zt(new _i(0.085, 8, 6), invisible);
          ((z.userData.nom = nom), b.add(z), zones.push(z), parNom.set(nom, b), groupe.add(b));
        }
        (b.position.set(...p), (b.material = nom === active ? vif : clair));
      }
      groupe.updateMatrixWorld(!0);
    },
  };
}
function lN(e, t, n, r = () => 0) {
  const i = Pp(e, n),
    s = Pp(e, n),
    a = new br();
  e.add(a);
  const o = new Gn({ color: "#ffffff", depthTest: !1 }),
    l = new Gn({ color: "#ffd24a", depthTest: !1 }),
    u = qt.map((k, W) => {
      const V = new Zt(new _i(W === 0 ? 0.045 : 0.035, 14, 10), o);
      V.renderOrder = 10;
      const oe = new Zt(new _i(0.075, 8, 6), new Gn({ visible: !1 }));
      return ((oe.userData.i = W), V.add(oe), a.add(V), V);
    }),
    f = new Gn({ color: "#ffffff", transparent: !0, opacity: 0.9, depthTest: !1 }),
    p = new Zt(new ho(0.16, 0.22, 40), f);
  ((p.rotation.x = -Math.PI / 2), (p.renderOrder = 9));
  const d = new Zt(new kd(0.3, 16), new Gn({ visible: !1 }));
  ((d.userData.i = Rp), p.add(d));
  const c = sx(e, r),
    h = ["#ffb27a", "#74e3cf"].map((k) => {
      const W = new br();
      for (const [V, oe, j] of [
        [0.5, 0.545, 0.95],
        [0.6, 0.618, 0.6],
      ]) {
        const te = new Zt(
          new ho(V, oe, 56).rotateX(-Math.PI / 2),
          new Gn({ color: k, transparent: !0, opacity: j, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -4 }),
        );
        ((te.renderOrder = 2), W.add(te));
      }
      return ((W.visible = !1), e.add(W), W);
    });
  let g = -1;
  const b = (k) => {
      g = k;
    },
    M = () => {
      for (const k of h) k.visible = !1;
    };
  function y(k, W) {
    (k.persos.forEach((V, oe) => {
      const j = V.m.lire()[0].p;
      ((h[oe].visible = k.fige && oe !== g), h[oe].position.set(j[0], r(j[0], j[2]) + 0.025, j[2]));
    }),
      c.animer(W));
  }
  const m = new br();
  (m.add(p), e.add(m));
  const S = u.map((k) => k.children[0]);
  let C = !0,
    E = !0;
  const A = () => [...(a.visible && C ? S : []), ...(a.visible && E ? [d] : [])],
    D = (k, W) => {
      ((C = k), (E = W));
      for (const V of u) V.visible = k;
    },
    v = new Gn({ color: "#ffe14d", depthTest: !1, transparent: !0, opacity: 0.95, side: rr }),
    L = new Zt(new ho(0.07, 0.1, 28), v);
  ((L.renderOrder = 11), e.add(L), (L.visible = !1));
  function w(k, W) {
    const V = k.monTour && W?.action,
      oe = V?.tech?.cible,
      j = V && V.type === "pouvoir" ? (oe.perso ? { iCible: oe.i } : { point: oe.point }) : V;
    if (((L.visible = !!(j && (j.iCible !== void 0 || j.point || j.objet))), !!L.visible)) {
      if (j.point) {
        (L.position.set(j.point[0], r(...j.point) + 0.02, j.point[1]), L.rotation.set(-Math.PI / 2, 0, 0), L.scale.setScalar(2.2));
        return;
      }
      (L.position.set(...(j.objet ? k.monde.lireObjet(j.objet).p : k.corpsConnu(k.iActif)[j.iCible].p)),
        L.quaternion.copy(t.quaternion),
        L.scale.setScalar(j.objet ? 2.4 : 1));
    }
  }
  let R = !1,
    I = null,
    _ = !0;
  function P(k, W) {
    const V = W.fantome(),
      { dest: oe } = W.plan;
    (i.poser(V), V.forEach((ne, Q) => u[Q].position.set(...vf(V, Q))));
    const j = k.actif().m.lire(),
      te = j[0].p,
      Z = k.iActif,
      me = oe ? null : W.approche();
    if (
      ((R = W.poseChangee()),
      (I = oe || me?.points.at(-1) || null),
      a.visible && (i.montrer(R && !me && (_ || C) ? Z : -1), s.montrer(I && _ ? Z : -1)),
      me)
    ) {
      const ne = W.fantome(me.pose);
      s.poser(ne.map((Q) => ({ p: [Q.p[0] - te[0] + I[0], Q.p[1] + r(...I) - r(te[0], te[2]), Q.p[2] - te[2] + I[1]], r: Q.r })));
    }
    const B = k.actif().m.lire()[0],
      Y = B.p,
      H = la(B.r),
      K = oe || [Y[0] + Math.sin(H) * 0.6, Y[2] + Math.cos(H) * 0.6];
    if ((p.position.set(K[0], r(...K) + 0.01, K[1]), oe)) {
      const ne = Math.atan2(K[0] - Y[0], K[1] - Y[2]),
        Q = new dn().makeRotationY(ne - la(V[0].r)),
        se = new Cr().setFromRotationMatrix(Q),
        he = new Ne(...V[0].p);
      s.poser(
        V.map((Ee) => {
          const Ae = new Ne(...Ee.p).sub(he).applyQuaternion(se),
            le = se.clone().multiply(new Cr(...Ee.r));
          return { p: [Ae.x + K[0], Ae.y + he.y + r(...K) - r(Y[0], Y[2]), Ae.z + K[1]], r: le.toArray() };
        }),
      );
    }
    ((f.opacity = oe ? 0.95 : 0.5), (p.visible = E || !!oe), c.tracer(!_ || !a.visible ? null : oe ? W.trajet().points : me?.points || null));
  }
  return {
    zones: A,
    montrerCroquis: (k) => {
      _ = k;
    },
    placer: P,
    placerRepere: w,
    montrer: (k) => {
      ((a.visible = m.visible = k), k || (i.montrer(-1), s.montrer(-1), c.tracer(null)));
    },
    montrerPoignees: D,
    animer: y,
    visibles: () => ({ pose: a.visible && R, arrivee: a.visible && !!I }),
    positionArrivee: () => I && [I[0], r(...I), I[1]],
    cacherRepere: () => {
      L.visible = !1;
    },
    cacherPieds: b,
    cacherAnneaux: M,
    surligner: (k, W) => {
      u[k] && (u[k].material = W ? l : o);
    },
    poignee: (k) => (k === Rp ? p : u[k]),
  };
}
var ax = 4,
  cN = 0.75,
  uN = (e, t) => ({ p: [e[t * 7], e[t * 7 + 1], e[t * 7 + 2]], r: [e[t * 7 + 3], e[t * 7 + 4], e[t * 7 + 5], e[t * 7 + 6]] }),
  C1 = (e) => Array.from({ length: e.length / 7 }, (t, n) => uN(e, n));
function pN(e, t) {
  const n = [];
  e.phases.forEach((i, s) => {
    if (i.nom === "Retour") return;
    const a = i.fin - i.debut,
      o = e.contacts.find((l) => l.t >= i.debut - 0.05 && l.t <= i.fin + 0.12 && l.avec);
    /Appel|Freine|Reprend|relève/.test(i.nom) ||
      (/Marche|Course|Approche/.test(i.nom)
        ? (n.push({ numero: s + 1, nom: i.nom, t: i.debut + a * 0.5 }),
          /Marche|Course/.test(i.nom) && n.push({ numero: s + 1, nom: "Arrivée", t: i.fin }))
        : n.push({
            numero: s + 1,
            nom: i.nom,
            t: /Coup|Saisie/.test(i.nom) && o ? o.t : /Saut|Appui|Rebond|Esquive|baisse/.test(i.nom) ? i.debut + a * 0.6 : i.fin,
          }));
  });
  const r = (i) => (/Marche|Course|Approche|Élan|Relever|Réception/.test(i.nom) ? 1 : 0);
  return n.map((i) => ({ ...i, t: Math.min(i.t, t) })).sort((i, s) => r(i) - r(s) || i.t - s.t);
}
function fN(e, t, n) {
  const r = Pp(e, t),
    i = Array.from({ length: ax }, () => Pp(e, t, 0.5)),
    s = sx(e, n),
    a = new br(),
    lameBleue = lameFantome(e);
  ((a.visible = !1), e.add(a));
  const o = new Gn({ color: "#9adcff", transparent: !0, opacity: 0.9, depthWrite: !1 }),
    l = new Gn({ color: "#e4f6ff", transparent: !0, opacity: 0.95, depthWrite: !1 }),
    u = new Gn({ color: "#ffe14d", depthTest: !1, transparent: !0, side: rr }),
    f = new ho(0.075, 0.108, 28),
    p = Array.from({ length: 5 }, () => {
      const S = new Zt(f, u);
      return ((S.renderOrder = 11), (S.visible = !1), e.add(S), S);
    });
  let d = [],
    c = [],
    h = -1,
    g = null;
  const b = () => {
      for (const S of d) (a.remove(S), S.geometry.dispose());
      d = [];
    },
    M = (S) => new Ne(...S);
  function y(S, C, E, A) {
    const D = S.filter((w, R) => R === 0 || Math.hypot(...w.map((I, _) => I - S[R - 1][_])) > 0.012);
    if (D.length < 2) return;
    const v = new Vd(D.map(M)),
      L = new Zt(new A_(v, Math.min(120, D.length * 3), C, 6), E);
    if (((L.renderOrder = 6), (L.frustumCulled = !1), a.add(L), d.push(L), A)) {
      const w = v.getTangent(1),
        R = new Zt(new Vv(C * 4.5, C * 13, 12), E);
      (R.position.copy(v.getPoint(1)), R.quaternion.setFromUnitVectors(new Ne(0, 1, 0), w), (R.renderOrder = 6), a.add(R), d.push(R));
    }
  }
  function m(S, C) {
    (b(), (g = S));
    const { bilan: E, images: A } = S,
      D = (A.length - 1) / 30,
      v = S.intention.action,
      L = (T) => A[Math.max(0, Math.min(A.length - 1, Math.round(T * 30)))],
      w = [[A[0][0], A[0][2]]];
    for (const T of A) {
      const O = w.at(-1);
      Math.hypot(T[0] - O[0], T[2] - O[1]) > 0.3 && w.push([T[0], T[2]]);
    }
    s.tracer(w.length > 2 ? w : null);
    const R = Be[v?.type === "frappe" ? v.membre : "main_d"],
      I = E.phases.filter((T) => /Coup|Saisie|Lancer|Prise/.test(T.nom));
    for (const T of I) {
      const O = [];
      for (let N = Math.max(0, Math.round(T.debut * 30) - 5); N <= Math.min(A.length - 1, Math.round(T.fin * 30)); N++)
        O.push([...A[N].slice(R * 7, R * 7 + 3)]);
      y(O, 0.013, l, !0);
    }
    for (const T of E.projectiles) {
      const O = [];
      for (let N = 0; N < T.points.length; N += 3) O.push([...T.points.slice(N, N + 3)]);
      y(O, 0.022, o, !0);
    }
    const _ = [[A[0][0], A[0][2], A[0][1]]];
    c = [];
    let P = 0;
    for (const T of pN(E, D)) {
      const O = L(T.t);
      P >= ax ||
        _.some((N) => Math.hypot(N[0] - O[0], N[1] - O[2], (N[2] - O[1]) * 2) < cN) ||
        (_.push([O[0], O[2], O[1]]), i[P].poser(C1(O)), c.push({ ...T, tete: [...O.slice(Be.tete * 7, Be.tete * 7 + 3)] }), P++);
    }
    const z = E.phases.find((T) => /Coup|Saisie/.test(T.nom)),
      x = [];
    for (const T of E.contacts)
      (T.genre !== "choc" || !z || T.t >= z.debut - 0.02) &&
        x.length < p.length &&
        !x.some((O) => Math.hypot(...O.point.map((N, q) => N - T.point[q])) < 0.2) &&
        x.push(T);
    p.forEach((T, O) => {
      ((T.userData.oui = !!x[O]), x[O] && T.position.set(...x[O].point));
    });
  }
  return {
    montrer(S, C, E, A, D) {
      if (!S || !S.images.length) {
        this.cacher();
        return;
      }
      ((h = C), S.bilan && g !== S && m(S, C));
      const v = g === S,
        L = S.images.length - 1,
        w = Math.max(0, Math.min(L, E * 30)),
        R = Math.floor(w),
        I = w - R,
        _ = C1(S.images[R]),
        P = C1(S.images[Math.min(L, R + 1)]),
        z = new Cr(),
        x = new Cr();
      const corps = _.map((T, O) => ({
        p: T.p.map((N, q) => N + (P[O].p[q] - N) * I),
        r: z
          .set(...T.r)
          .slerp(x.set(...P[O].r), I)
          .toArray(),
      }));
      (r.poser(corps),
        lameBleue.poser(v && C >= 0 && S.bilan.lames?.findLast(([T]) => T <= E)?.[1] ? corps[Be.main_d] : null),
        r.montrer(C),
        (a.visible = v),
        i.forEach((T, O) => T.montrer(v && O < c.length ? C : -1)));
      for (const T of p)
        ((T.visible = v && T.userData.oui), T.quaternion.copy(A.quaternion), T.scale.setScalar(Math.max(0.6, A.position.distanceTo(T.position) / 7)));
      v ? s.animer(D) : s.tracer(null);
    },
    cacher() {
      if (h !== -2) {
        ((h = -2), (g = null), (c = []), lameBleue.poser(null), r.montrer(-1), i.forEach((S) => S.montrer(-1)), (a.visible = !1));
        for (const S of p) S.visible = !1;
        (s.tracer(null), b());
      }
    },
    get cles() {
      return c;
    },
  };
}
var dN = qt.reduce((e, t) => e + t.masse, 0),
  hN = 0.03;
function mN(e) {
  const t = [...e].sort((i, s) => i[0] - s[0] || i[1] - s[1]),
    n = (i, s, a) => (s[0] - i[0]) * (a[1] - i[1]) - (s[1] - i[1]) * (a[0] - i[0]);
  if (t.length < 3) return t;
  const r = (i) => {
    const s = [];
    for (const a of i) {
      for (; s.length > 1 && n(s.at(-2), s.at(-1), a) <= 0;) s.pop();
      s.push(a);
    }
    return (s.pop(), s);
  };
  return [...r(t), ...r(t.reverse())];
}
function vN(e, t = () => 0) {
  const n = [0, 0, 0];
  e.forEach((a, o) => {
    for (let l = 0; l < 3; l++) n[l] += (a.p[l] * qt[o].masse) / dN;
  });
  const r = [];
  for (const a of ["pied_g", "pied_d"]) {
    const o = e[Be[a]],
      [l, u, f] = qt[Be[a]].forme.t;
    for (const p of [-l, l])
      for (const d of [-f, f]) {
        const c = U.tourner(o.r, [p, -u, d]).map((h, g) => h + o.p[g]);
        c[1] - t(c[0], c[2]) < hN && r.push([c[0], c[2]]);
      }
  }
  const i = mN(r);
  if (i.length < 3) return { p: n, appui: i, marge: null };
  let s = 1 / 0;
  for (let a = 0; a < i.length; a++) {
    const o = i[a],
      l = i[(a + 1) % i.length],
      u = Math.hypot(l[0] - o[0], l[1] - o[1]) || 1e-9;
    s = Math.min(s, ((l[0] - o[0]) * (n[2] - o[1]) - (l[1] - o[1]) * (n[0] - o[0])) / u);
  }
  return { p: n, appui: i, marge: s };
}
function gN(e, t) {
  const n = () => {
      const s = new br(),
        a = new Zt(new _i(0.05, 16, 12), new Gn({ color: "#ffffff", depthTest: !1 })),
        o = new Zt(new Zo(0.007, 0.007, 1, 6), new Gn({ color: "#ffffff", depthTest: !1 })),
        l = new Zt(new kd(0.035, 20).rotateX(-Math.PI / 2), new Gn({ color: "#ffffff", depthTest: !1 })),
        u = new Zt(new Pn(), new Gn({ transparent: !0, opacity: 0.5, side: rr, depthTest: !1 }));
      (u.geometry.setAttribute("position", new ti(new Float32Array(72), 3)), (u.frustumCulled = !1));
      for (const [f, p] of [
        [u, 12],
        [o, 13],
        [l, 14],
        [a, 15],
      ])
        ((f.renderOrder = p), s.add(f));
      return (
        (s.visible = !1),
        e.add(s),
        (f) => {
          const { p, appui: d, marge: c } = vN(f, t),
            h = t(p[0], p[2]);
          if (
            ((s.visible = !0),
            a.position.set(...p),
            o.position.set(p[0], (p[1] + h) / 2, p[2]),
            (o.scale.y = Math.max(0.01, p[1] - h)),
            l.position.set(p[0], h + 0.012, p[2]),
            (u.visible = d.length > 2),
            u.visible)
          ) {
            const g = u.geometry.attributes.position;
            let b = 0;
            for (let M = 1; M < d.length - 1; M++) for (const y of [d[0], d[M], d[M + 1]]) g.setXYZ(b++, y[0], t(...y) + 0.01, y[1]);
            (u.geometry.setDrawRange(0, b), (g.needsUpdate = !0), u.material.color.set(c >= 0 ? "#3fdc8a" : "#ff5a4a"));
          }
          return {
            marge: c,
            cacher: () => {
              s.visible = !1;
            },
          };
        }
      );
    },
    r = [n(), n()];
  let i = [];
  return {
    montrer(s) {
      return ((i = s.map((a, o) => r[o](a))), i.map((a) => a.marge));
    },
    cacher() {
      for (const s of i) s.cacher();
      i = [];
    },
  };
}
var bN = ["feu", "eau", "terre", "vent", "foudre", "fumee", "poussiere"],
  hh = Object.fromEntries(bN.map((e, t) => [e, t])),
  MN = [
    ["#5c160a", "#e5431b", "#ff9b21", "#fff0a6"],
    ["#133d70", "#2b82d6", "#6cc0f7", "#eefcff"],
    ["#3b2514", "#8a6239", "#bb8d58", "#e6c795"],
    ["#5f9db3", "#b9e2ea", "#e6f8fb", "#ffffff"],
    ["#4b2f80", "#f3ba0d", "#ffe94d", "#ffffff"],
    ["#2f262c", "#5d5158", "#877a80", "#b4a8aa"],
    ["#8d7a55", "#c3b087", "#dccba3", "#f0e5c8"],
  ]
    .flat()
    .map((e) => new rn(e)),
  Uc = { value: 0 },
  _N = { value: MN },
  yN = `
uniform float uTemps; uniform vec3 uTeintes[28];
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bruit(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
vec3 teinte(int type, int k) { return uTeintes[type * 4 + k]; }
vec3 aplat(int type, float f, vec3 s) { return teinte(type, f < s.x ? 0 : f < s.y ? 1 : f < s.z ? 2 : 3); }
float bord(float f) { return smoothstep(0., max(fwidth(f), .002) * 1.4, f); }
`,
  xN = `
#include <colorspace_fragment>
}`,
  mh = (e, t, n = {}) =>
    new Ta({ uniforms: { uTemps: Uc, uTeintes: _N }, vertexShader: e, fragmentShader: yN + t + xN, transparent: !0, depthWrite: !1, side: rr, ...n }),
  SN = mh(
    `
attribute vec4 iPos, iEtat; attribute vec2 iForme; varying vec2 vP; varying vec4 vE;
void main() { vec4 c = modelViewMatrix * vec4(iPos.xyz, 1.); float a = iEtat.w; vec2 q = position.xy * vec2(1., iForme.x) * iPos.w; c.xy += vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); vP = uv * 2. - 1.; vE = iEtat; gl_Position = projectionMatrix * c; }`,
    `
varying vec2 vP; varying vec4 vE;
void main() {
  vec2 p = vP; float v = vE.x, g = vE.y, f, a = 1.; int type = int(vE.z + .5); vec3 c;
  if (type == 0) { vec2 q = vec2(p.x * (1.1 + .5 * p.y), p.y * .86 + .12); f = .66 - length(q) + (bruit(p * 2.1 + vec2(g * 31., -uTemps * 2.6)) - .5) * .8 - v * .74; c = aplat(type, f, vec3(.07, .24, .46)); }
  else if (type == 1) { vec2 q = vec2(p.x * (1.05 + .5 * max(p.y, 0.)), p.y); f = .78 - length(q) * .95 - v * v * .5; c = aplat(type, f, vec3(.13, .4, 9.)); if (length(p - vec2(-.2, .22)) < .17 * (1. - v)) c = teinte(1, 3); }
  else if (type == 2) { float t = g * 6.; vec2 q = vec2(p.x * cos(t) - p.y * sin(t), p.x * sin(t) + p.y * cos(t)); f = .8 - max(max(abs(q.x) * 1.02, abs(q.y) * 1.12), abs(q.x * .62 + q.y * .74) * 1.14 + .03); c = f < .13 ? teinte(2, 0) : q.y * .8 + q.x * .4 > .06 ? teinte(2, 2) : teinte(2, 1); }
  else if (type == 3) { float r = length(p), n = abs(atan(p.y, p.x)); if (n > 2.3) discard; f = .15 * (1. - n / 2.3) - abs(r - .76 + .05 * n); c = aplat(3, f, vec3(.022, .05, .075)); a = .9 * (1. - v) * smoothstep(0., .12, v); }
  else if (type == 4) { float z = (abs(fract(p.y * 1.5 + g * 7.) * 2. - 1.) - .5) * .8 * (1. - p.y * p.y); f = .24 * (1. - abs(p.y)) - abs(p.x - z) - v * .1; c = aplat(4, f, vec3(.05, .1, .15)); }
  else { float n = bruit(p * 1.7 + g * 23.) * .6 + bruit(p * 3.9 + g * 11.) * .4; f = .8 - length(p) + (n - .5) * .8 - v * .85; c = f < .06 ? teinte(type, 1) : n * .8 + p.y * .45 > .5 ? teinte(type, 3) : teinte(type, 2); a = .92 * (1. - smoothstep(.55, 1., v)); }
  if (f <= 0.) discard; gl_FragColor = vec4(c, a * bord(f));`,
  ),
  EN = mh(
    `
attribute vec4 iBase, iDir, iEtat; varying vec2 vP; varying vec4 vE; varying float vR;
void main() { vec3 d = normalize(iDir.xyz), m = iBase.xyz + d * iBase.w * .5, k = cross(d, cameraPosition - m); float l = length(k); k = l > 1e-4 ? k / l : vec3(1., 0., 0.); vP = vec2(uv.x * 2. - 1., uv.y); vE = iEtat; vR = iBase.w / iDir.w; gl_Position = projectionMatrix * viewMatrix * vec4(iBase.xyz + d * (uv.y * iBase.w) + k * ((uv.x - .5) * iDir.w), 1.); }`,
    `
varying vec2 vP; varying vec4 vE; varying float vR;
void main() {
  // vitesse négative : un jet, étroit à la main et large au loin ; sinon une langue, large à la base et effilée
  float x = vP.x, y = vP.y, F = vE.x, g = vE.y, vite = abs(vE.w), jet = step(vE.w, 0.), f, a = 1., pied = max(0., .05 - y) * mix(9., 14., jet); int type = int(vE.z + .5); vec3 c;
  if (type == 0) { float n = bruit(vec2(x * 1.5 + g * 37., y * 2.2 * vR - uTemps * 3.2 * vite)) * .65 + bruit(vec2(x * 3.4 - g * 11., y * 4.6 * vR - uTemps * 5. * vite)) * .35, l = mix(mix(.86, .12, pow(y, .8)), mix(.1, .95, pow(y, .6)), jet); f = (1. - abs(x + (n - .5) * .7 * y) / l) * .6 + (n - .5) * (.3 + .9 * y) - max(0., y - .62) * mix(1.1, 1.5, jet) - jet * pow(y, 7.) * 1.1 - (1. - F) * .9 - pied; c = aplat(0, f, vec3(.06, .24, .5)); }
  else if (type == 1) { float n = bruit(vec2(x * 3.6 + g * 19., y * 1.2 * vR - uTemps * 4.6 * vite)) * .7 + bruit(vec2(x * 7. - g * 7., y * 2.6 * vR - uTemps * 6.5 * vite)) * .3; f = (1. - abs(x) / mix(mix(.72, .96, y), mix(.12, .95, pow(y, .6)), jet)) * .55 + (n - .5) * .8 - max(0., y - .74) * 1.7 - pow(y, 8.) * .9 - (1. - F) * .9 - pied; c = aplat(1, f, vec3(.07, .3, .56)); }
  else { f = -1.; for (int i = 0; i < 3; i++) { float k = float(i), X = (k - 1.) * .52 * mix(1., y, jet) + sin(y * 5. + k * 2.1 - uTemps * 7. * vite + g * 20.) * .2, trou = bruit(vec2(y * 3.4 * vR - uTemps * 5. * vite, k * 7. + g * 13.)); f = max(f, .11 * sqrt(max(0., 1. - abs(2. * y - 1.))) * smoothstep(.27, .47, trou) - abs(x - X)); } c = aplat(type, f, vec3(.022, .05, .08)); a = .9 * F; }
  if (f <= 0.) discard; gl_FragColor = vec4(c, a * bord(f));`,
  ),
  wN = mh(
    `
attribute vec2 aBord; varying vec2 vB; void main() { vB = aBord; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
    `
varying vec2 vB; void main() { float f = 1. - abs(vB.x); gl_FragColor = vec4(aplat(int(vB.y + .5), f, vec3(.3, .52, .74)), bord(f));`,
  ),
  AN = mh(
    `
uniform float uTemps; attribute vec4 iBoule, iSorte; varying vec3 vN, vV; varying vec2 vS;
void main() { float t = uTemps * 5. + iSorte.y * 9.; vec3 n = normalize(position); float o = sin(n.x * 5. + t) * sin(n.y * 6. - t * 1.3) * sin(n.z * 5.5 + t * .8); float k = iSorte.x < .5 ? .3 : iSorte.x < 1.5 ? .12 : .1; vec4 c = viewMatrix * vec4(iBoule.xyz + n * iBoule.w * (1. + k * o), 1.); vN = normalize(mat3(viewMatrix) * n); vV = normalize(-c.xyz); vS = iSorte.xy; gl_Position = projectionMatrix * c; }`,
    `
varying vec3 vN, vV; varying vec2 vS;
void main() {
  float d = max(0., dot(normalize(vN), normalize(vV))), g = vS.y, a = 1.; int type = int(vS.x + .5); vec3 n = normalize(vN), c;
  float b = bruit(n.xy * 2.4 + vec2(g * 13., -uTemps * 2.4));
  if (type == 0) c = aplat(0, d * .95 + (b - .5) * .55, vec3(.2, .42, .68));
  else if (type == 1) { c = aplat(1, d * .8 + (b - .5) * .4, vec3(.24, .56, .8)); if (dot(n, normalize(vec3(-.45, .6, .66))) > .95) c = teinte(1, 3); }
  else if (type == 3) { float r = abs(fract(n.y * 1.8 + atan(n.x, n.z) * .32 + uTemps * 1.6) - .5); if (r > .13 && d > .3) discard; c = teinte(3, d < .3 ? 1 : 3); a = .85; }
  else c = aplat(type, d * .9 + (b - .5) * .5, vec3(.18, .34, .52));
  gl_FragColor = vec4(c, a);`,
    { depthWrite: !0, side: va },
  ),
  TN = Lc(),
  PN = Xr({ base: "#98744c", clair: "#b58d5f", sombre: "#755536", parts: [0.3, 0.32, 0, 0], echelle: 2.6 }),
  wt = () => Math.random(),
  RN = (e) => {
    const t = new br(),
      n = new Zt(Ic(e), PN);
    return ((n.castShadow = n.receiveShadow = !0), t.add(n, new Zt(e, TN)), t);
  };
function CN([e, t, n]) {
  const r = [],
    i = Math.max(3, Math.round((2 * e) / 0.44)),
    s = (2 * e) / i;
  for (let a = 0; a < i; a++) {
    const o = 2 * t * (0.88 + 0.17 * wt()),
      l = o * (0.38 + 0.26 * wt()),
      u = -e + s * (a + 0.5);
    r.push(
      hr(s * 1.03, l, 2 * n * (1.02 + 0.3 * wt()), 0.045, 0.82 + 0.2 * wt()).translate(u, l / 2 - t, 0),
      hr(s * 0.99, o - l + 0.03, 2 * n * (0.86 + 0.24 * wt()), 0.07, 0.92 + 0.2 * wt())
        .rotateZ((wt() - 0.5) * 0.09)
        .translate(u + (wt() - 0.5) * 0.04, l - t + (o - l) / 2, (wt() - 0.5) * 0.05),
    );
  }
  for (let a = 0; a < i * 2; a++) {
    const o = 0.05 + 0.09 * wt();
    r.push(_r(new Ws(o, 0), 0.85 + 0.25 * wt()).translate((wt() * 2 - 1) * e, o * 0.5 - t, (wt() < 0.5 ? -1 : 1) * (n + 0.05 + 0.12 * wt())));
  }
  return Ir(r);
}
function LN(e) {
  const t = (r, i, s) => _r(new Vv(r, i, 5, 1), s).translate(0, i / 2, 0),
    n = [t(0.15, 1.15, 1.05)];
  for (let r = 0; r < 8; r++) {
    const i = ((r + wt() * 0.6) / 8) * Math.PI * 2,
      s = e * (0.4 + 0.55 * wt()),
      a = 0.45 + 0.45 * wt();
    n.push(
      t(0.08 + 0.06 * wt(), a, 0.8 + 0.3 * wt())
        .rotateZ(-0.16 - 0.24 * wt())
        .translate(s, -0.05, 0)
        .rotateY(-i),
    );
  }
  return Ir(n);
}
var IN = (() => {
    const e = new Ws(1, 1),
      t = e.attributes.position;
    for (let n = 0; n < t.count; n++) {
      const r = t.getX(n),
        i = t.getY(n),
        s = t.getZ(n),
        a = 0.86 + 0.24 * Math.abs(Math.sin(r * 7.1 + i * 3.3) * Math.cos(s * 5.7 - r));
      t.setXYZ(n, r * a, i * a, s * a);
    }
    return (e.computeVertexNormals(), _r(e));
  })(),
  DN = (e, t, n, r) => {
    const i = new Gv(n, r);
    return (i.setUsage(cd), e.setAttribute(t, i), i);
  };
function L1(e, t, n, r, i) {
  const s = new MP();
  ((s.index = e.index), s.setAttribute("position", e.attributes.position), e.attributes.uv && s.setAttribute("uv", e.attributes.uv));
  const a = {},
    o = {};
  for (const [u, f] of Object.entries(t)) ((a[u] = new Float32Array(n * f)), (o[u] = DN(s, u, a[u], f)));
  s.instanceCount = 0;
  const l = new Zt(s, r);
  return (
    (l.frustumCulled = !1),
    (l.renderOrder = i),
    (l.visible = !1),
    {
      m: l,
      T: a,
      fin(u) {
        if (((s.instanceCount = u), (l.visible = u > 0), u)) for (const f of Object.values(o)) f.needsUpdate = !0;
      },
    }
  );
}
var Cn = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n],
  I1 = (e) => Math.hypot(...e) || 1e-9,
  Ts = (e) => {
    const t = I1(e);
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  NN = (e, t, n) => [0, 1, 2].map((r) => e[r] + (t[r] - e[r]) * n),
  Ps = (e) => [(wt() * 2 - 1) * e, (wt() * 2 - 1) * e, (wt() * 2 - 1) * e],
  tl = (e) => ((e = Math.max(0, Math.min(1, e))), e * e * (3 - 2 * e));
function ON(e, t, n = () => 0) {
  const a = new Aa(1, 1),
    o = L1(a, { iPos: 4, iEtat: 4, iForme: 2 }, 720, SN, 6),
    l = L1(a, { iBase: 4, iDir: 4, iEtat: 4 }, 220, EN, 5),
    u = L1(new Ws(1, 3), { iBoule: 4, iSorte: 4 }, 12, AN, 4),
    f = 900,
    p = new Pn(),
    d = new Float32Array(f * 6),
    c = new Float32Array(f * 4),
    h = new Uint16Array(f * 6),
    g = new ti(d, 3),
    b = new ti(c, 2);
  (g.setUsage(cd), b.setUsage(cd), p.setAttribute("position", g), p.setAttribute("aBord", b), p.setIndex(new ti(h, 1).setUsage(cd)));
  const M = new Zt(p, wN);
  ((M.frustumCulled = !1), (M.renderOrder = 7), (M.visible = !1), e.add(o.m, l.m, u.m, M));
  const y = [];
  function m(
    B,
    Y,
    H,
    {
      taille: K = 0.2,
      vie: ne = 0.6,
      n: Q = 1,
      ecart: se = 0,
      allonge: he = 1,
      grav: Ee = 0,
      frein: Ae = 0.96,
      spin: le = 0,
      angle: Pe = null,
      versLa: ke = null,
      gonfle: de = 0,
    } = {},
  ) {
    for (let Oe = 0; Oe < Q && y.length < 720; Oe++)
      y.push({
        type: hh[B],
        p: Cn(Y, Ps(se)),
        v: typeof H == "function" ? H() : H.slice(),
        taille: K * (0.7 + 0.6 * wt()),
        vie: ne * (0.7 + 0.6 * wt()),
        t: 0,
        allonge: he,
        grav: Ee,
        frein: Ae,
        spin: le * (wt() * 2 - 1),
        angle: Pe ?? (B === "feu" ? (wt() - 0.5) * 0.7 : wt() * 6.28),
        g: wt(),
        versLa: ke,
        gonfle: de,
      });
  }
  function S(B) {
    let Y = 0;
    const H = o.T;
    for (let K = y.length - 1; K >= 0; K--) {
      const ne = y[K];
      if (((ne.t += B), ne.t >= ne.vie)) {
        ((y[K] = y.at(-1)), y.pop());
        continue;
      }
      const Q = Pt(ne.frein, B * 60);
      if (((ne.v[0] *= Q), (ne.v[2] *= Q), (ne.v[1] = ne.v[1] * Q - ne.grav * B), ne.versLa)) {
        const se = ne.versLa(),
          he = ne.t / ne.vie;
        ne.p = NN(ne.p, se, Math.min(1, B * (3 + 14 * he)));
      } else for (let se = 0; se < 3; se++) ne.p[se] += ne.v[se] * B;
      if (((ne.angle += ne.spin * B), ne.grav > 0)) {
        const se = n(ne.p[0], ne.p[2]) + 0.02;
        ne.p[1] < se &&
          ((ne.p[1] = se),
          ne.type === 1
            ? ((ne.t = Math.max(ne.t, ne.vie * 0.8)), (ne.v = [0, 0, 0]))
            : ((ne.v[1] *= -0.3), (ne.v[0] *= 0.6), (ne.v[2] *= 0.6), (ne.spin *= 0.4)));
      }
    }
    for (const K of y) {
      const ne = K.t / K.vie,
        Q = K.taille * (1 + K.gonfle * ne) * (K.type === 2 ? 1 - Math.max(0, ne - 0.7) / 0.3 : 1);
      (H.iPos.set([K.p[0], K.p[1], K.p[2], Q], Y * 4), H.iEtat.set([ne, K.g, K.type, K.angle], Y * 4), H.iForme.set([K.allonge, 0], Y * 2), Y++);
    }
    o.fin(Y);
  }
  let C = 0,
    E = 0,
    A = 0,
    D = 0;
  function v(B, Y, H, K, ne, Q, se, he = 1) {
    if (C >= 220 || Q <= 0) return;
    const Ee = l.T;
    (Ee.iBase.set([...Y, K], C * 4), Ee.iDir.set([...H, ne], C * 4), Ee.iEtat.set([Q, se, hh[B], he], C * 4), C++);
  }
  function L(B, Y, H, K) {
    E >= 12 || (u.T.iBoule.set([...Y, H], E * 4), u.T.iSorte.set([hh[B], K, 0, 0], E * 4), E++);
  }
  const w = (B, Y) => {
    const H = Math.sin(B * 127.1 + Y * 311.7) * 43758.5453;
    return H - Math.floor(H);
  };
  function R(B, Y, { largeur: H = 0.05, ecart: K = 0.18, graine: ne = 0, type: Q = "foudre", branches: se = 0, pas: he = 0.32 } = {}) {
    const Ee = [Y[0] - B[0], Y[1] - B[1], Y[2] - B[2]],
      Ae = I1(Ee),
      le = Math.max(2, Math.min(16, Math.round(Ae / he))),
      Pe = Math.floor(Uc.value * 18),
      ke = Ts(Ee),
      de = Math.abs(ke[1]) > 0.9 ? Ts([1 - ke[0] * ke[0], -ke[0] * ke[1], -ke[0] * ke[2]]) : Ts([-ke[2], 0, ke[0]]),
      Oe = [ke[1] * de[2] - ke[2] * de[1], ke[2] * de[0] - ke[0] * de[2], ke[0] * de[1] - ke[1] * de[0]],
      ye = [],
      Le = K * Math.min(1, Ae);
    for (let ee = 0; ee <= le; ee++) {
      const Ce = ee === 0 || ee === le ? 0 : Le * (ee === 1 || ee === le - 1 ? 0.6 : 1),
        De = (w(ne + ee * 3.7, Pe) - 0.5) * 2 * Ce,
        qe = (w(ne + ee * 5.1 + 40, Pe) - 0.5) * 2 * Ce;
      ye.push(Cn(Cn(Cn(B, Ee, ee / le), de, De), Oe, qe));
    }
    I(ye, H, Q);
    for (let ee = 0; ee < se; ee++) {
      const Ce = 1 + Math.floor(w(ne + ee * 9.3, Pe) * (le - 1)),
        De = Ts(Cn(Cn(ke, de, (w(ne + ee, Pe + 7) - 0.5) * 2.4), Oe, (w(ne + ee, Pe + 13) - 0.5) * 2.4));
      R(ye[Ce], Cn(ye[Ce], De, Ae * (0.16 + 0.2 * w(ee, Pe))), { largeur: H * 0.55, ecart: K * 0.5, graine: ne + 50 + ee, type: Q, pas: he * 0.6 });
    }
  }
  function I(B, Y, H) {
    const K = t.position;
    A + B.length > f ||
      B.forEach((ne, Q) => {
        const se = B[Math.min(B.length - 1, Q + 1)],
          he = B[Math.max(0, Q - 1)],
          Ee = [se[0] - he[0], se[1] - he[1], se[2] - he[2]],
          Ae = [K.x - ne[0], K.y - ne[1], K.z - ne[2]],
          le = Ts([Ee[1] * Ae[2] - Ee[2] * Ae[1], Ee[2] * Ae[0] - Ee[0] * Ae[2], Ee[0] * Ae[1] - Ee[1] * Ae[0]]),
          Pe = Y * (Q === 0 || Q === B.length - 1 ? 0.35 : 1);
        for (const [ke, de] of [
          [0, 1],
          [1, -1],
        ]) {
          const Oe = A + ke;
          ((d[Oe * 3] = ne[0] + le[0] * Pe * de),
            (d[Oe * 3 + 1] = ne[1] + le[1] * Pe * de),
            (d[Oe * 3 + 2] = ne[2] + le[2] * Pe * de),
            (c[Oe * 2] = de),
            (c[Oe * 2 + 1] = hh[H]));
        }
        (Q < B.length - 1 && (h.set([A, A + 1, A + 2, A + 1, A + 3, A + 2], D), (D += 6)), (A += 2));
      });
  }
  const _ = new Map(),
    P = new Map(),
    z = new Map(),
    x = (B) => (P.has(B.id) || P.set(B.id, wt() * 100), P.get(B.id)),
    T = (B, Y, H, K) => {
      let ne = (z.get(B.id) ?? Y) + H;
      for (; ne >= Y;) ((ne -= Y), K());
      z.set(B.id, ne);
    };
  function O(B, Y) {
    let H = _.get(B.id);
    return (H || ((H = RN(Y())), (H.userData.S = B), e.add(H), _.set(B.id, H)), H);
  }
  function N({ position: B, quaternion: Y, userData: { S: H } }) {
    const K = H.type === "mur" ? 26 : H.type === "pics" ? 10 : 0;
    for (let ne = 0; ne < K; ne++) {
      const Q =
        H.type === "mur"
          ? new Ne((wt() * 2 - 1) * H.demi[0], (wt() * 2 - 1) * H.demi[1], 0).applyQuaternion(Y).add(B).toArray()
          : [B.x + (wt() - 0.5) * 2 * H.rayon, B.y + wt() * 0.6 + 1.3, B.z + (wt() - 0.5) * 2 * H.rayon];
      (W("terre", Q, { taille: 0.17, v: () => [(wt() - 0.5) * 1.6, wt(), (wt() - 0.5) * 1.6] }),
        ne % 2 && m("poussiere", Q, [0, 0.2, 0], { taille: 0.5, vie: 0.9, gonfle: 1 }));
    }
  }
  const q = [0, 1, 0],
    k = {
      feu: { v: () => [(wt() - 0.5) * 0.5, 0.9 + wt() * 1.2, (wt() - 0.5) * 0.5] },
      eau: { v: () => [(wt() - 0.5) * 2, 0.8 + wt() * 1.6, (wt() - 0.5) * 2] },
      vent: { v: () => [(wt() - 0.5) * 1.6, 0.4 + wt(), (wt() - 0.5) * 1.6] },
      foudre: { v: () => Ps(1.6) },
      terre: { v: () => [(wt() - 0.5) * 1.6, 0.8 + wt() * 1.4, (wt() - 0.5) * 1.6] },
    },
    W = (B, Y, H = {}) => {
      const K = {
        feu: { taille: 0.2, vie: 0.5, allonge: 1.35, frein: 0.95 },
        eau: { taille: 0.09, vie: 0.6, grav: 9, frein: 0.99 },
        vent: { taille: 0.42, vie: 0.45, spin: 6, gonfle: 0.5 },
        foudre: { taille: 0.22, vie: 0.18, allonge: 1.8 },
        terre: { taille: 0.1, vie: 0.8, grav: 9.8, frein: 0.99, spin: 9 },
      }[B];
      m(B, Y, H.v ?? k[B].v, { ...K, ...H });
    },
    V = {
      projectile(B, Y) {
        const { pos: H, vel: K, rayon: ne, element: Q } = B,
          se = x(B),
          he = Ts(K),
          Ee = [-he[0], -he[1], -he[2]],
          Ae = Uc.value;
        if (Q === "terre") {
          const le = O(B, () => IN.clone());
          (le.position.set(...H),
            le.scale.setScalar(ne * 1.08),
            le.rotation.set(Ae * 7 + se, Ae * 5, se),
            T(B, 0.03, Y, () => {
              (W("terre", H, { taille: 0.05, ecart: ne * 0.6, v: Cn(Ps(0.6), K, 0.12) }),
                m("poussiere", H, [0, 0, 0], { taille: ne * 1.5, vie: 0.4, gonfle: 0.7 }));
            }));
          return;
        }
        if ((L(Q, H, ne * (Q === "foudre" ? 0.9 : 1.12), se), Q === "feu")) {
          for (let le = 0; le < 3; le++)
            v(
              "feu",
              Cn(H, Ee, -ne * 0.6),
              Ts(Cn(Ee, [Math.sin(se + le * 2.1 + Ae * 9), Math.cos(se * 2 + le * 2.6 + Ae * 8), Math.sin(se * 3 + le * 1.7)], 0.13)),
              ne * (5.2 - le * 0.9),
              ne * (2.7 - le * 0.45),
              1,
              se + le * 0.37,
              1.6,
            );
          T(B, 0.022, Y, () => W("feu", H, { taille: ne * 1.5, ecart: ne * 0.5, vie: 0.42, v: Cn(Ps(0.5), K, 0.1) }));
        } else if (Q === "eau")
          (v("eau", Cn(H, Ee, -ne * 0.5), Ee, ne * 4.6, ne * 1.9, 1, se, 1.4),
            T(B, 0.02, Y, () => W("eau", H, { taille: ne * 0.55, ecart: ne * 0.7, v: Cn(Ps(0.9), K, 0.2) })));
        else if (Q === "vent")
          (v("vent", H, Ee, ne * 8, ne * 4, 1, se, 2),
            T(B, 0.035, Y, () => W("vent", H, { taille: ne * 3.4, ecart: ne * 0.4, v: Cn([0, 0, 0], K, 0.25) })));
        else {
          for (let le = 0; le < 4; le++) R(H, Cn(H, Ts(Ps(1)), ne * (2 + wt())), { largeur: 0.018, ecart: 0.08, graine: se + le * 11, pas: 0.12 });
          (R(H, Cn(H, Ee, ne * 6), { largeur: 0.035, ecart: 0.14, graine: se, pas: 0.16 }),
            T(B, 0.03, Y, () => W("foudre", H, { taille: ne * 1.6, ecart: ne })));
        }
      },
      eclair(B) {
        const Y = 1 - B.t / B.vie,
          H = x(B);
        if (B.element === "foudre" || B.element === "feu")
          Y > 0.12 &&
            (R(B.de, B.vers, { largeur: 0.085 * Y + 0.02, ecart: 0.24, graine: H, branches: 5, type: B.element }),
            R(B.de, B.vers, { largeur: 0.03, ecart: 0.42, graine: H + 77, branches: 2, type: B.element }));
        else {
          const K = [0, 1, 2].map((ne) => B.vers[ne] - B.de[ne]);
          v(B.element === "terre" ? "vent" : B.element, B.de, K, I1(K), 0.34, Y, H, 3);
        }
        z.has(B.id) || (z.set(B.id, 1), W(B.element, B.vers, { n: 14, ecart: 0.12, v: () => Ps(3), vie: 0.32, taille: 0.26 }));
      },
      zone(B, Y) {
        const {
            centre: H,
            demi: [K, ne],
            cap: Q,
            element: se,
          } = B,
          he = x(B),
          Ee = [Math.cos(Q), 0, -Math.sin(Q)],
          Ae = [Math.sin(Q), 0, Math.cos(Q)],
          le = H[1] - ne,
          Pe = tl(B.t / 0.3) * tl((B.vie - B.t) / 0.6),
          ke = (Oe, ye = 0, Le = 0) => Cn(Cn([H[0], le + Le, H[2]], Ee, Oe), Ae, ye),
          de = Math.max(4, Math.round((2 * K) / (se === "feu" ? 0.24 : 0.3)));
        if (se === "foudre")
          for (let Oe = 0; Oe <= de / 2; Oe++) {
            const ye = -K + (2 * K * Oe) / (de / 2);
            R(ke(ye), ke(ye + (w(he, Oe) - 0.5) * 0.4, 0, 2 * ne * Pe), { largeur: 0.035, ecart: 0.2, graine: he + Oe * 7, branches: 1 });
          }
        else
          for (let Oe = 0; Oe < de; Oe++) {
            const ye = -K + (2 * K * (Oe + 0.5)) / de + (w(he, Oe) - 0.5) * 0.14,
              Le = 2 * ne * (0.82 + 0.5 * w(he + 3, Oe)) * (0.93 + 0.07 * Math.sin(Uc.value * 7 + Oe * 1.9));
            v(
              se,
              ke(ye, Oe % 2 ? 0.07 : -0.07),
              Cn(q, Ee, (w(he + 5, Oe) - 0.5) * 0.2),
              Le * (0.35 + 0.65 * Pe),
              se === "feu" ? 0.62 : se === "eau" ? 0.5 : 0.8,
              Pe,
              w(he + 9, Oe),
              se === "vent" ? 1.4 : 1,
            );
          }
        (Pe > 0.3 &&
          T(B, 0.03, Y, () => W(se, ke((wt() * 2 - 1) * K, (wt() - 0.5) * 0.2, se === "feu" ? 2 * ne * (0.4 + 0.5 * wt()) : 0.05 + wt() * ne), {})),
          se === "feu" &&
            T(
              { id: B.id + "f" },
              0.1,
              Y,
              () => Pe > 0.5 && m("fumee", ke((wt() * 2 - 1) * K, 0, 2 * ne), [0, 1.1, 0], { taille: 0.34, vie: 1.1, gonfle: 1.2 }),
            ));
      },
      mur(B, Y) {
        const H = O(B, () => CN(B.demi)),
          K = 2 * B.demi[1];
        (H.position.set(...B.centre),
          H.quaternion.set(...B.rot),
          B.t < 0.45 &&
            T(B, 0.012, Y, () => {
              const ne = (wt() * 2 - 1) * B.demi[0],
                Q = new Ne(ne, -B.demi[1], (wt() < 0.5 ? -1 : 1) * B.demi[2])
                  .applyQuaternion(H.quaternion)
                  .add(new Ne(...B.centre))
                  .toArray();
              (m("poussiere", Q, [(wt() - 0.5) * 1.4, 0.5 + wt(), (wt() - 0.5) * 1.4], { taille: 0.42, vie: 0.9, gonfle: 1 }),
                wt() < 0.5 && W("terre", Q, {}));
            }));
      },
      souffle(B, Y) {
        const { origine: H, dir: K, portee: ne, element: Q } = B,
          se = x(B),
          he = Math.min(1, (B.vie - B.t) / 0.25),
          Ee = ne * tl(B.t / 0.16),
          Ae = [-K[2], 0, K[0]],
          le = (Pe, ke) => Ts(Cn(Cn(K, Ae, (Pe / (ke - 1) - 0.5) * 0.95), q, (w(se, Pe) - 0.5) * 0.26));
        if (Q === "foudre")
          for (let Pe = 0; Pe < 5; Pe++) R(H, Cn(H, le(Pe, 5), Ee), { largeur: 0.045 * he, ecart: 0.26, graine: se + Pe * 13, branches: 2 });
        else if (Q !== "terre")
          for (let Pe = 0; Pe < 7; Pe++)
            v(Q, H, le(Pe, 7), Ee * (0.8 + 0.3 * w(se + 2, Pe)), Ee * (Q === "vent" ? 0.5 : 0.42), he, w(se + 4, Pe), -2.2);
        B.t < B.vie * 0.75 &&
          T(B, 0.014, Y, () => {
            const Pe = le(wt() * 6, 7),
              ke = [Pe[0], Pe[1], Pe[2]].map((de) => de * ne * (1.3 + wt()));
            (W(Q, Cn(H, Pe, Ee * (0.35 + 0.6 * wt())), {
              v: ke,
              vie: 0.55,
              taille: { feu: 0.34, eau: 0.12, vent: 0.5, foudre: 0.24, terre: 0.2 }[Q],
              n: Q === "terre" ? 3 : 1,
              ecart: Q === "terre" ? 0.12 : 0,
              frein: 0.95,
            }),
              (Q === "terre" || (Q === "vent" && wt() < 0.35)) &&
                m(
                  "poussiere",
                  Cn(H, Pe, 0.4),
                  ke.map((de) => de * 0.8),
                  { taille: Q === "terre" ? 0.5 : 0.36, vie: 0.7, gonfle: 1.2 },
                ));
          });
      },
      pics(B, Y) {
        const { centre: H, rayon: K, element: ne } = B,
          Q = B.t - B.delai,
          se = tl(Q / 0.11),
          he = tl((B.t - (B.vie - 0.5)) / 0.5),
          Ee = Math.max(0, se - he),
          Ae = x(B);
        if (Q < 0) {
          T(B, 0.035, Y, () => {
            const le = wt() * 6.28,
              Pe = [H[0] + Math.cos(le) * K * wt(), H[1] + 0.03, H[2] + Math.sin(le) * K * wt()];
            ne === "terre"
              ? (m("poussiere", Pe, [0, 0.5, 0], { taille: 0.26, vie: 0.5, gonfle: 0.8 }), W("terre", Pe, { taille: 0.06, v: [0, 1.4, 0] }))
              : W(ne, Pe, { v: [0, 0.8, 0] });
          });
          return;
        }
        if (ne === "terre") {
          (O(B, () => LN(K)).position.set(H[0], H[1] - 1.3 * (1 - Ee), H[2]),
            z.has(B.id + "s") ||
              (z.set(B.id + "s", 1),
              m(
                "poussiere",
                H,
                () => {
                  const Pe = wt() * 6.28,
                    ke = 1.4 + wt() * 1.6;
                  return [Math.cos(Pe) * ke, 0.8 + wt(), Math.sin(Pe) * ke];
                },
                { n: 12, taille: 0.46, vie: 0.8, gonfle: 1.1 },
              ),
              W("terre", H, {
                n: 16,
                taille: 0.12,
                v: () => {
                  const Pe = wt() * 6.28,
                    ke = 1 + wt() * 2;
                  return [Math.cos(Pe) * ke, 2.4 + wt() * 2.4, Math.sin(Pe) * ke];
                },
              })));
          return;
        }
        if (ne === "foudre")
          for (let le = 0; le < 5; le++) {
            const Pe = le * 1.26 + Ae;
            R(
              [H[0] + Math.cos(Pe) * K, H[1], H[2] + Math.sin(Pe) * K],
              [H[0] + Math.cos(Pe) * K * 0.4, H[1] + 1.9 * Ee, H[2] + Math.sin(Pe) * K * 0.4],
              { largeur: 0.045, ecart: 0.24, graine: Ae + le * 9, branches: 1 },
            );
          }
        else
          for (let le = 0; le < 9; le++) {
            const Pe = le * 0.7 + Ae,
              ke = le ? K * (0.35 + 0.6 * w(Ae, le)) : 0,
              de = (le ? 0.8 + 0.7 * w(Ae + 1, le) : 1.9) * Ee;
            v(
              ne,
              [H[0] + Math.cos(Pe) * ke, H[1], H[2] + Math.sin(Pe) * ke],
              [Math.cos(Pe) * 0.16 * (le ? 1 : 0), 1, Math.sin(Pe) * 0.16 * (le ? 1 : 0)],
              de,
              0.5,
              Ee,
              w(Ae + 2, le),
              1.5,
            );
          }
        Ee > 0.4 && T(B, 0.03, Y, () => W(ne, [H[0] + (wt() - 0.5) * 2 * K, H[1] + wt() * 1.2, H[2] + (wt() - 0.5) * 2 * K], {}));
      },
      onde(B, Y) {
        const { centre: H, rayon: K, portee: ne, element: Q } = B,
          se = Math.max(0, 1 - K / ne) * 0.75 + 0.25 * Math.min(1, (B.vie - B.t) / 0.2),
          he = Math.max(10, Math.min(30, Math.round(K * 11))),
          Ee = x(B),
          Ae = (le, Pe = 0.06) => {
            const ke = (le / he) * 6.2832;
            return [H[0] + Math.cos(ke) * K, n(H[0] + Math.cos(ke) * K, H[2] + Math.sin(ke) * K) + Pe, H[2] + Math.sin(ke) * K];
          };
        if (!(se < 0.03)) {
          for (let le = 0; le < he; le++) {
            const Pe = (le / he) * 6.2832,
              ke = [Math.cos(Pe) * 0.75, 0.75, Math.sin(Pe) * 0.75];
            Q === "foudre"
              ? le % 2 === 0 && R(Ae(le), Ae(le + 2, 0.2 + 0.4 * w(Ee, le)), { largeur: 0.04 * se + 0.01, ecart: 0.16, graine: Ee + le, pas: 0.16 })
              : Q !== "terre" && v(Q, Ae(le), ke, 0.5 + 0.35 * w(Ee, le), 0.55, se, w(Ee + 1, le), 1.5);
          }
          T(B, 0.012, Y, () => {
            const le = wt() * 6.2832,
              Pe = [Math.cos(le), 0, Math.sin(le)],
              ke = [H[0] + Pe[0] * K, n(H[0] + Pe[0] * K, H[2] + Pe[2] * K) + 0.08, H[2] + Pe[2] * K];
            (m("poussiere", ke, [Pe[0] * 2.2, 0.7 + wt() * 0.8, Pe[2] * 2.2], { taille: 0.42, vie: 0.6, gonfle: 1.2 }),
              W(Q, ke, { v: [Pe[0] * 2.6, 1 + wt() * 1.6, Pe[2] * 2.6], vie: 0.4 }));
          });
        }
      },
      bouclier(B, Y) {
        const { centre: H, av: K, rayon: ne, element: Q } = B,
          se = tl(B.t / 0.14) * tl((B.vie - B.t) / 0.35),
          he = B.touche < 0.28 ? 1 - B.touche / 0.28 : 0,
          Ee = x(B),
          Ae = [K[2], 0, -K[0]],
          le = 16,
          Pe = (de) => {
            const Oe = (de / le) * 6.2832,
              ye = ne * (0.35 + 0.65 * se);
            return Cn(Cn(Cn(H, Ae, Math.cos(Oe) * ye), q, Math.sin(Oe) * ye), K, -0.12);
          },
          ke = [];
        for (let de = 0; de <= le; de++) ke.push(Pe(de));
        if (!(se < 0.03)) {
          I(ke, (0.035 + 0.05 * he) * (0.5 + 0.5 * B.tient), Q === "terre" ? "feu" : Q);
          for (let de = 0; de < le; de++)
            Q !== "foudre"
              ? v(
                  Q === "terre" ? "vent" : Q,
                  Pe(de),
                  Ts([H[0] - ke[de][0], H[1] - ke[de][1], H[2] - ke[de][2]]),
                  ne * (0.8 + 0.5 * he),
                  0.3 + 0.12 * he,
                  se * (0.35 + 0.4 * B.tient + 0.4 * he),
                  w(Ee, de),
                  0.7,
                )
              : de % 2 === 0 && R(ke[de], ke[(de + 5) % le], { largeur: 0.014 + 0.03 * he, ecart: 0.12, graine: Ee + de, pas: 0.16 });
          T(B, 0.05, Y, () => {
            const de = wt() * 6.2832;
            W(Q, Cn(Cn(H, Ae, Math.cos(de) * ne), q, Math.sin(de) * ne), { v: [K[0] * 0.4, 0.5, K[2] * 0.4], vie: 0.35 });
          });
        }
      },
    };
  function oe(B, Y, H = 8) {
    const K = Math.min(1.5, 0.6 + H / 18),
      ne = (Q, se) => () => {
        const he = wt() * 6.28,
          Ee = Q * (0.5 + wt());
        return [Math.cos(he) * Ee, se * (0.4 + wt()), Math.sin(he) * Ee];
      };
    Y === "feu"
      ? (W("feu", B, { n: 26, taille: 0.42 * K, vie: 0.5, v: () => Ps(3.4 * K) }),
        m("fumee", B, () => [(wt() - 0.5) * 1.6, 0.9 + wt(), (wt() - 0.5) * 1.6], { n: 7, taille: 0.42 * K, vie: 1, gonfle: 1 }))
      : Y === "eau"
        ? W("eau", B, { n: 34, taille: 0.13, vie: 0.8, v: ne(2.4 * K, 3.4) })
        : Y === "terre"
          ? (W("terre", B, { n: 18, taille: 0.13, v: ne(2.2 * K, 2.6) }),
            m("poussiere", B, ne(1.4, 0.9), { n: 8, taille: 0.42 * K, vie: 0.9, gonfle: 1 }))
          : Y === "vent"
            ? (W("vent", B, { n: 9, taille: 0.75 * K, vie: 0.45, v: () => Ps(1.6), gonfle: 1 }),
              m("poussiere", B, ne(2, 0.5), { n: 5, taille: 0.34, vie: 0.7, gonfle: 1 }))
            : W("foudre", B, { n: 18, taille: 0.34 * K, vie: 0.28, v: () => Ps(4) });
  }
  function j(B, Y = 1, H = 11) {
    m(
      "poussiere",
      [B[0], n(B[0], B[2]) + 0.08, B[2]],
      () => {
        const K = wt() * 6.28,
          ne = (0.6 + wt() * 1.3) * Y;
        return [Math.cos(K) * ne, 0.35 + wt() * 0.6 * Y, Math.sin(K) * ne];
      },
      { n: H, taille: 0.3 * (0.7 + 0.3 * Y), vie: 0.95, gonfle: 1.1, frein: 0.95 },
    );
  }
  const te = {
    tete: [Be.tete],
    torse: [Be.torse],
    ventre: [0],
    bras_g: [Be.bras_g, Be.avantbras_g],
    bras_d: [Be.bras_d, Be.avantbras_d],
    jambe_g: [Be.cuisse_g, Be.tibia_g],
    jambe_d: [Be.cuisse_d, Be.tibia_d],
  };
  function Z(B, Y, H) {
    ((Uc.value += H), (C = E = A = D = 0));
    const K = new Set();
    for (const ne of B?.sorts ?? []) (K.add(ne.id), V[ne.type]?.(ne, H));
    for (const ne of B?.charges ?? []) {
      const Q = Y(ne.i, Be.main_d),
        se = { id: "c" + ne.i };
      if (!Q) continue;
      const he = () => Y(ne.i, Be.main_d) ?? Q;
      if (
        (K.add(se.id),
        T(se, 0.018, H, () => {
          const Ee = wt() * 6.28,
            Ae = wt() * 3.14,
            le = 0.45 + 0.35 * wt();
          m(ne.element, Cn(Q, [Math.cos(Ee) * Math.sin(Ae) * le, Math.cos(Ae) * le, Math.sin(Ee) * Math.sin(Ae) * le]), [0, 0, 0], {
            taille: { feu: 0.17, eau: 0.09, terre: 0.09, vent: 0.26, foudre: 0.2 }[ne.element],
            vie: 0.3,
            versLa: he,
            spin: 6,
            allonge: ne.element === "feu" ? 1.3 : ne.element === "foudre" ? 1.7 : 1,
          });
        }),
        ne.vise)
      ) {
        const Ee = ne.vise;
        for (let Ae = 0; Ae < 2; Ae++)
          R(Q, Ee, { largeur: 0.017, ecart: 0.1, graine: Ae * 31 + ne.i, type: ne.element === "feu" ? "feu" : "foudre" });
        W("foudre", Ee, { taille: 0.2, vie: 0.14 });
      }
      if (
        (ne.forme === "orbe" && L(ne.element === "terre" ? "feu" : ne.element, Q, 0.05 + 0.2 * ne.k, ne.i * 5 + 1),
        ne.element === "terre"
          ? m("poussiere", Q, [0, 0, 0], { taille: 0.05 + 0.1 * ne.k, vie: 0.12 })
          : L(ne.element, Q, 0.03 + 0.07 * ne.k, ne.i * 5),
        ne.element === "feu" && v("feu", Q, q, 0.16 + 0.3 * ne.k, 0.16 + 0.16 * ne.k, 0.6 + 0.4 * ne.k, ne.i, 1.6),
        ne.element === "foudre")
      )
        for (let Ee = 0; Ee < 3; Ee++) R(Q, Cn(Q, Ts(Ps(1)), 0.14 + 0.16 * ne.k), { largeur: 0.012, ecart: 0.05, graine: Ee * 7 + ne.i, pas: 0.08 });
    }
    for (const ne of B?.brule ?? []) {
      const Q = Math.min(1, ne.reste / 0.6);
      (te[ne.zone]?.forEach((se, he) => {
        const Ee = Y(ne.i, se);
        if (Ee) {
          for (let Ae = 0; Ae < 3; Ae++)
            v(
              "feu",
              Cn(Ee, [(w(Ae, se) - 0.5) * 0.2, -0.06, (w(Ae + 5, se) - 0.5) * 0.2]),
              q,
              0.34 + 0.16 * w(Ae + 9, se),
              0.24,
              Q,
              w(Ae, se + 3),
              1.3,
            );
          he === 0 &&
            T({ id: "b" + ne.i }, 0.09, H, () => {
              (W("feu", Ee, { taille: 0.14, ecart: 0.1 }), m("fumee", Cn(Ee, q, 0.25), [0, 0.8, 0], { taille: 0.18, vie: 0.8, gonfle: 1 }));
            });
        }
      }),
        K.add("b" + ne.i));
    }
    for (const ne of B?.foudres ?? [])
      for (let Q = 0; Q < 4; Q++) {
        const se = Math.floor(Uc.value * 9),
          he = Math.floor(w(Q + ne * 9, se) * 16),
          Ee = Math.floor(w(Q + 31 + ne * 9, se) * 16);
        if (he !== Ee) {
          const Ae = Y(ne, he),
            le = Y(ne, Ee);
          Ae && le && R(Ae, le, { largeur: 0.016, ecart: 0.12, graine: Q * 5 + se, pas: 0.12 });
        }
      }
    for (const [ne, Q] of _) K.has(ne) || (e.remove(Q), N(Q), Q.children[0].geometry.dispose(), _.delete(ne));
    for (const ne of [...P.keys()]) K.has(ne) || P.delete(ne);
    for (const ne of [...z.keys()]) {
      const Q = typeof ne == "string" && /^\d+[a-z]$/.test(ne) ? +ne.slice(0, -1) : ne;
      K.has(Q) || z.delete(ne);
    }
    (S(H), l.fin(C), u.fin(E), (M.visible = D > 0), D && (p.setDrawRange(0, D), (g.needsUpdate = b.needsUpdate = p.index.needsUpdate = !0)));
  }
  function me() {
    y.length = 0;
    for (const B of _.values()) (e.remove(B), B.children[0].geometry.dispose());
    (_.clear(), P.clear(), z.clear(), Z(null, () => null, 0));
  }
  return {
    animer: Z,
    impact: oe,
    poussiere: j,
    vider: me,
    get nombre() {
      return { nuee: y.length, langues: C, boules: E, eclairs: D / 6, pierres: _.size };
    },
  };
}
function UN(e, t, n) {
  const r = [];
  function i(l, u) {
    const f = new Zt(new ho(0.05, 0.075, 24), new Gn({ color: "#fff3b0", transparent: !0, depthTest: !1, side: rr }));
    (f.position.set(...l), (f.renderOrder = 12), (f.userData = { age: 0, taille: 1 + Math.min(4, u / 4) }), e.add(f), r.push(f));
  }
  function s(l) {
    for (const u of [...r]) {
      u.userData.age += l;
      const f = u.userData.age / 0.45;
      (u.scale.setScalar(1 + f * 3 * u.userData.taille),
        (u.material.opacity = 1 - f),
        u.quaternion.copy(t.quaternion),
        f >= 1 && (e.remove(u), r.splice(r.indexOf(u), 1)));
    }
  }
  const a = ON(e, t, n);
  function o(l) {
    l.genre === "eclat"
      ? i(l.point, l.force)
      : l.genre === "poussiere"
        ? a.poussiere(l.point, 0.8 + 0.4 * l.force)
        : l.genre === "impact" && a.impact(l.point, l.element, l.force);
  }
  return { montrer: o, animerEclats: s, animer: a.animer, vider: a.vider, sorts: a };
}
var FN = 0.3,
  ox = 11,
  lx = {
    feu: ["#ff6a1a", "#ffd23f"],
    eau: ["#2f8fe0", "#bfeaff"],
    terre: ["#9a6236", "#f0cf97"],
    vent: ["#8fc3d6", "#ffffff"],
    foudre: ["#f2c20c", "#ffffff"],
    corps: ["#ff9a1f", "#fff6cf"],
  };
function zN(e, t, n) {
  const r = new b_(),
    i = (s) => {
      const a = Math.sin(s * 127.1 + n * 311.7) * 43758.5453;
      return a - Math.floor(a);
    };
  for (let s = 0; s < e * 2; s++) {
    const a = s % 2 ? t * (0.8 + 0.4 * i(s)) : 0.72 + 0.42 * i(s + 50),
      o = (s / (e * 2)) * Math.PI * 2 + (i(s + 9) - 0.5) * 0.12;
    s ? r.lineTo(Math.cos(o) * a, Math.sin(o) * a) : r.moveTo(Math.cos(o) * a, Math.sin(o) * a);
  }
  return new Y4(r);
}
var BN = (() => {
    const e = new Pn();
    return (e.setAttribute("position", new Yt([0, -0.02, 0, 1, 0, 0, 0, 0.02, 0], 3)), e);
  })(),
  kN = new ho(0.94, 1, 48),
  jN = [0, 1, 2, 3].map((e) => zN(9 + (e % 2) * 2, 0.36, e + 1));
function GN(e, t) {
  const n = [],
    r = (s) => new Gn({ color: s, transparent: !0, depthTest: !1, depthWrite: !1, side: rr });
  let i = 0;
  return {
    montrer(s, a, o = null) {
      if (n.length > 14) return;
      const [l, u] = lx[o] ?? lx.corps,
        f = 0.08 + 0.34 * Math.min(1, Math.log(1 + a / 2) / Math.log(16)),
        p = new br(),
        d = jN[i++ % 4],
        c = Math.random() * 6.28;
      p.position.set(...s);
      const h = [
          ["#1b1420", 1.16, 12],
          [l, 1, 13],
          [u, 0.62, 14],
        ].map(([M, y, m]) => {
          const S = new Zt(d, r(M));
          return (S.scale.setScalar(y), (S.renderOrder = m), p.add(S), S);
        }),
        g = Array.from({ length: ox }, (M, y) => {
          const m = new Zt(BN, r(y % 3 ? "#fff6e0" : l)),
            S = (y / ox) * 6.283 + Math.random() * 0.4;
          return ((m.rotation.z = S), (m.renderOrder = 15), (m.userData = { a: S, l: 0.7 + Math.random() * 0.9 }), p.add(m), m);
        });
      let b = null;
      (a > 9 && ((b = new Zt(kN, r(u))), (b.renderOrder = 11), p.add(b)),
        (p.userData = { age: 0, taille: f, sens: c, couches: h, traits: g, onde: b }),
        e.add(p),
        n.push(p));
    },
    animer(s) {
      for (const a of [...n]) {
        const o = a.userData;
        o.age += s;
        const l = o.age / FN;
        if (l >= 1) {
          (e.remove(a), n.splice(n.indexOf(a), 1), a.traverse((d) => d.material?.dispose()));
          continue;
        }
        a.quaternion.copy(t.quaternion);
        const u = 1 - Pt(1 - Math.min(1, l * 2.6), 3),
          f = Math.max(0, (l - 0.45) / 0.55),
          p = o.taille * (0.35 + 0.65 * u) * (1 - f * 0.85);
        o.couches.forEach((d, c) => {
          (d.scale.setScalar([1.16, 1, 0.62][c] * p), (d.rotation.z = o.sens), (d.material.opacity = 1 - Pt(f, 2)));
        });
        for (const d of o.traits) {
          const c = o.taille * (0.9 + 3.1 * u * d.userData.l);
          (d.position.set(Math.cos(d.userData.a) * c, Math.sin(d.userData.a) * c, 0),
            d.scale.set(o.taille * 1.5 * d.userData.l * (1 - l), 1.1 * (1 - l), 1),
            (d.material.opacity = 1 - l));
        }
        o.onde && (o.onde.scale.setScalar(o.taille * (0.6 + 2.3 * u)), (o.onde.material.opacity = 0.7 * (1 - l)));
      }
    },
    get nombre() {
      return n.length;
    },
  };
}
function qN(e, t, n) {
  const r = new Map(),
    i = (u) => {
      for (const f of t.boules.values()) f.visible = u;
      n.vider();
    };
  function s(u) {
    const f = new Zt(T1, rx);
    return (f.scale.setScalar(u.rayon || 0.12), e.add(f), r.set(u.id, f), f);
  }
  const a = new Cr(),
    o = new Ne();
  function l(u, f, p = f.t) {
    const d = [...t.personnages.flat(), ...t.decor.values()];
    u.lireImage(f, (b, M, y) => {
      const m = d[b];
      m && (m.position.set(...M), m.quaternion.set(...y));
    });
    const c = u.imageApres(f),
      h = c ? Math.min(1, Math.max(0, (p - f.t) / (c.t - f.t))) : 0;
    h > 0 &&
      u.lireImage(c, (b, M, y) => {
        const m = d[b];
        m && o.set(...M).distanceToSquared(m.position) < 1 && (m.position.lerp(o, h), m.quaternion.slerp(a.set(...y), h));
      });
    const g = new Set();
    for (const b of f.autres) {
      if (b.genre !== "boule") continue;
      g.add(b.id);
      const M = r.get(b.id) || s(b);
      (M.position.set(...b.p), M.quaternion.set(...b.r));
    }
    for (const [b, M] of r) g.has(b) || (e.remove(M), r.delete(b));
  }
  return {
    placer: l,
    ouvrir: () => i(!1),
    fermer: () => {
      for (const u of r.values()) e.remove(u);
      (r.clear(), i(!0));
    },
  };
}
var Wr = 64,
  VN = 0.35,
  HN = `
if (uBrumeK > 0.) { vec2 qb = vBrume.xz / (2. * uBrumeD) + .5; vec2 eb = abs(qb - .5);
  if (max(eb.x, eb.y) < .5) { vec4 tb = texture2D(uBrume, qb); float maintenant = smoothstep(.3, .62, tb.r), deja = smoothstep(.3, .62, tb.g), gb = dot(gl_FragColor.rgb, vec3(.3, .59, .11));
    vec3 passe = mix(vec3(gb), gl_FragColor.rgb, .34) * .78 + vec3(.045, .05, .085), papier = mix(vec3(.60, .59, .63), vec3(.52, .51, .56), step(.5, fract((gl_FragCoord.x + gl_FragCoord.y) / 11.))) * mix(.86, 1.08, gb);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(mix(papier, passe, deja), gl_FragColor.rgb, maintenant), uBrumeK); } }
`;
function cx(e, t) {
  const n = new Uint8Array(Wr * Wr * 4).fill(255),
    r = new uo(n, Wr, Wr);
  ((r.magFilter = r.minFilter = ui), (r.needsUpdate = !0));
  const i = { uBrume: { value: r }, uBrumeK: { value: 0 }, uBrumeD: { value: t.demi } },
    s = new Set();
  e.traverse((h) => {
    for (const g of h.isMesh || h.isPoints ? [].concat(h.material) : []) {
      if (s.has(g) || g.isShaderMaterial || g.fog === !1) continue;
      s.add(g);
      const b = g.onBeforeCompile,
        M = g.customProgramCacheKey();
      ((g.onBeforeCompile = (y, m) => {
        (b.call(g, y, m),
          Object.assign(y.uniforms, i),
          (y.vertexShader = y.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vBrume;`,
            )
            .replace(
              "#include <fog_vertex>",
              `#include <fog_vertex>
vBrume = transpose(mat3(viewMatrix)) * mvPosition.xyz + cameraPosition;`,
            )),
          (y.fragmentShader = y.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vBrume; uniform sampler2D uBrume; uniform float uBrumeK, uBrumeD;`,
            )
            .replace("#include <fog_fragment>", HN + "#include <fog_fragment>")));
      }),
        (g.customProgramCacheKey = () => M + "|brume"),
        (g.needsUpdate = !0));
    }
  });
  const a = (2 * t.demi) / Wr,
    o = (h) => -t.demi + (h + 0.5) * a;
  let l = null,
    u = [],
    f = -1;
  const p = () => ({ vu: new Uint8Array(Wr * Wr), deja: new Uint8Array(Wr * Wr), k: 0, tours: 0, pas: -1, premier: !0 });
  function d(h, g) {
    const b = u[h],
      M = l.persos[h],
      y = M.m.lire()[Be.tete],
      m = U.tourner(y.r, [0, 0, 1]),
      S = Math.atan2(m[0], m[2]);
    if ((b.pas !== l.monde.nPas && ((b.pas = l.monde.nPas), (b.tours = 0)), b.tours > 1)) return !1;
    for (let C = 0; C < g; C++) {
      const E = b.k,
        A = o(E % Wr),
        D = o(Math.floor(E / Wr)),
        v = Math.atan2(A - y.p[0], D - y.p[2]) - S,
        L = Math.abs(Math.atan2(Math.sin(v), Math.cos(v))) <= mM,
        w = [A, t.hauteurSol(A, D) + VN, D],
        R = M.ko > 0 ? !1 : (L || b.premier) && !l.masque(y.p, w);
      ((b.vu[E] = R && L ? 255 : 0), R && (b.deja[E] = 255), ++b.k >= Wr * Wr && ((b.k = 0), b.tours++, (b.premier = !1)));
    }
    return !0;
  }
  function c(h) {
    const { vu: g, deja: b } = u[h];
    for (let M = 0; M < Wr; M++)
      for (let y = 0; y < Wr; y++) {
        let m = 0,
          S = 0;
        for (let E = Math.max(0, M - 1); E <= Math.min(Wr - 1, M + 1); E++)
          for (let A = Math.max(0, y - 1); A <= Math.min(Wr - 1, y + 1); A++) {
            const D = E * Wr + A;
            ((m = Math.max(m, g[D])), (S = Math.max(S, b[D])));
          }
        const C = (M * Wr + y) * 4;
        ((n[C] = m), (n[C + 1] = S));
      }
    r.needsUpdate = !0;
  }
  return {
    attacher(h) {
      ((l = h.connaissance?.actif ? h : null), (u = l ? l.persos.map(p) : []), (f = -1), (i.uBrumeK.value = 0));
    },
    animer(h, g) {
      if (!l) return;
      const b = g && !l.issue.fini,
        M = l.regard;
      ((i.uBrumeK.value += ((b ? 1 : 0) - i.uBrumeK.value) * (1 - Math.exp(-h * 7))), !b && i.uBrumeK.value < 0.01 && (i.uBrumeK.value = 0));
      const y = d(M, b || u[M].premier ? 460 : 70);
      (l.place === null && u[1 - M].premier && d(1 - M, 260), (b || i.uBrumeK.value > 0) && (y || f !== M) && (c(M), (f = M)));
    },
    get force() {
      return i.uBrumeK.value;
    },
    etat: (h) => u[h],
  };
}
function XN(e, t) {
  const n = Pp(e, t, 0.85, { teinte: "#8d8794", bord: [0.93, 0.9, 0.95], ombre: "#a59fac" });
  return {
    montrer(r, i) {
      (r >= 0 && i && n.poser(i), n.montrer(r));
    },
  };
}
var Cp = 224,
  WN = { HanBushi: ["#8d3527", "#3a1c22"], Hatori: ["#2f7d68", "#17332f"], Mouk: ["#a87a3a", "#3d2a1c"] };
function ux(e, t) {
  const n = new O2(),
    r = new ds(26, 1, 0.05, 20),
    i = new It();
  (e.getSize(i), n.add(new N_("#dfe4ff", "#a294a0", 1.9)));
  const s = new j_("#fff3dc", 2.4);
  n.add(s);
  const a = { ratio: e.getPixelRatio(), ombres: e.shadowMap.enabled },
    o = document.createElement("canvas");
  o.width = o.height = Cp;
  const l = o.getContext("2d");
  ((e.shadowMap.enabled = !1), e.setPixelRatio(1), e.setSize(Cp, Cp, !1));
  function u(f, p) {
    const d = nx(n, f),
      c = Va(Mf(f, 0), [0, 1, 0]);
    for (let m = 0; m < 3; m++) d.poser(c, 1 / 60, () => -5);
    const [h, g, b] = c[Be.tete].p,
      [M, y] = WN[f] ?? ["#6b6478", "#2a2533"];
    (p((m, S = "neutre", C = 0.92, E = 0.025) => {
      const A = -m * 0.62;
      return (
        r.position.set(h + Math.sin(A) * C, g + 0.045 - E, b + Math.cos(A) * C),
        r.lookAt(h, g - E, b),
        s.position.set(h - m * 1.6, g + 2.2, b + 2.4),
        s.target.position.set(h, g, b),
        s.target.updateMatrixWorld(),
        d.mimer(S),
        (n.background = null),
        e.setClearColor(0, 0),
        (n.background = new rn(M).lerp(new rn(y), 0.45)),
        e.render(n, r),
        l.drawImage(e.domElement, 0, 0, Cp, Cp),
        o.toDataURL("image/jpeg", 0.86)
      );
    }),
      n.remove(d.groupe),
      d.vider(),
      d.groupe.traverse((m) => {
        if (m.isMesh) {
          m.geometry.dispose();
          for (const S of [].concat(m.material)) S.map?.dispose();
        }
      }));
  }
  (t(u), (e.shadowMap.enabled = a.ombres), e.setPixelRatio(a.ratio), e.setSize(i.x, i.y, !1));
}
function $N(e, t) {
  const n = {};
  return (
    ux(e, (r) => {
      for (const i of t)
        r(i, (s) => {
          n[i] = [s(1), s(-1)];
        });
    }),
    n
  );
}
function YN(e, t, n, r) {
  const i = {};
  return (
    ux(e, (s) =>
      s(t, (a) => {
        for (const o of r) i[o] = a(n ? -1 : 1, o, 0.7, 0.012);
      }),
    ),
    i
  );
}
var D1 = new Oi(new Ne(0, 1, 0), 0),
  ZN = 0.03,
  JN = 0.05;
function QN(e, t, n, { densite: r = 1 } = {}) {
  const { rendu: i, scene: s, camera: a, ambiance: o, suivreSoleil } = vD(e, n.nom),
    l = i.domElement,
    u = () =>
      n.nom === "essai"
        ? gD(s)
        : n.nom === "entrainement"
          ? TD(s, n)
          : n.nom === "kamikochi"
            ? KamiD(s, n, { densite: r })
            : MD(s, n, { densite: r, anisotropie: i.capabilities.getMaxAnisotropy() });
  let f = u();
  const p = new Map([[n.nom, f]]);
  let d = null,
    c,
    h,
    g,
    b,
    M,
    y,
    m,
    signes;
  function S($) {
    if (d) {
      for (const Ie of c.habits) Ie.vider();
      (s.remove(d),
        d.traverse((Ie) => {
          if (Ie.isMesh || Ie.isPoints) {
            Ie.geometry.dispose();
            for (const Ge of [].concat(Ie.material)) Ge.map && !Ge.isPeinte && Ge.map.dispose();
          }
        }));
    }
    ((d = new br()), s.add(d), (c = oN(d, $, n.nom !== "essai")));
    const be = c.habits.map((Ie) => Ie.geometrie);
    ((h = lN(d, a, be, n.hauteurSol)),
      (g = fN(d, be, n.hauteurSol)),
      (b = UN(d, a, n.hauteurSol)),
      (M = GN(d, a)),
      (y = qN(d, c, b)),
      (signes = creerSignes(d, a, $, c.personnages)),
      (m = XN(d, be)));
  }
  S(t);
  let C = n.nom === "essai" || n.nom === "entrainement" ? null : cx(f.objet, n);
  const E = new Map([[n.nom, C]]),
    A = XI(a, l, n, () =>
      c.personnages.map(($) => {
        const be = $[Be.tete];
        return { p: be.position.toArray(), r: be.quaternion.toArray() };
      }),
    );
  function D($) {
    if ($.nom !== n.nom) {
      f.objet.visible = !1;
      for (const be of Object.keys(n)) delete n[be];
      (Object.assign(n, $),
        o(n.nom),
        p.has(n.nom) || ((f = u()), p.set(n.nom, f), E.set(n.nom, n.nom === "entrainement" ? null : cx(f.objet, n))),
        (f = p.get(n.nom)),
        (f.objet.visible = !0),
        (C = E.get(n.nom)),
        A.changerLieu?.(),
        (q = !1));
    }
  }
  const v = gN(s, ($, be) => n.hauteurSol($, be));
  let L = !1,
    w = [];
  const R = 0.12;
  let I = null,
    _ = null,
    P = ["neutre", "neutre"],
    z = null,
    x = [],
    T = null,
    O = null,
    N = null,
    q = !0,
    k = !1,
    W = !1;
  const V = () => k || !T?.vigilance?.actif || T.issue?.fini || T.vigilance.voit(T.regard),
    oe = [0, 0],
    j = ($, be) => (performance.now() < oe[be] && ["neutre", "determine"].includes($) && Math.floor(performance.now() / 130) % 3 ? "parle" : $);
  function te($, be) {
    ((T || !q) && (S($.persos.map((Ie) => Ie.nom)), (w = []), (W = !1)),
      (T = $),
      (O = be),
      (q = !1),
      A.quitterScene(),
      A.recentrer(),
      (N = T.monde.evenements.lecteur(["effet", "blessure"])),
      (I = T.creerAspect()),
      (_ = T.creerMines()),
      c.construireDecor(T.objetsDecor),
      A.attacher(T.monde),
      C?.attacher(T));
  }
  // une pose présentée par le créateur : le corps y va en douceur, sans la physique
  let presentee = null;
  const poigneesPose = creerPoignees(s);
  function presenterPose(etats, dt) {
    if (!etats) return ((presentee = null), poigneesPose.montrer(null));
    const k = presentee ? 1 - Math.exp(-dt * 16) : 1;
    presentee ??= etats.map((x) => ({ p: new Ne(...x.p), r: new Cr(...x.r) }));
    etats.forEach((x, i) => (presentee[i].p.lerp(tmpPose.set(...x.p), k), presentee[i].r.slerp(tmpTour.set(...x.r), k)));
  }
  const tmpPose = new Ne(),
    tmpTour = new Cr();
  function Z($, be = 0) {
    const [Ie, Ge] = c.lire(T);
    presentee?.forEach((x, i) => (c.personnages[0][i].position.copy(x.p), c.personnages[0][i].quaternion.copy(x.r)));
    const
      We = T.connaissance?.actif && !k && !T.issue.fini ? T.connaissance : null,
      Je = T.regard,
      ze = N.lire(),
      je = (ue) => ze.filter((we) => we.type === "effet" && we.donnees.genre === ue && (!We || We.voitPoint(Je, we.donnees.point)));
    for (const [ue, we] of c.decor) {
      const Qe = We?.objet(Je, ue);
      ((we.visible = !Qe?.perdu || Qe.actuel), Qe && !Qe.actuel && (we.position.set(...Qe.p), we.quaternion.set(...Qe.r)));
    }
    for (const ue of ["poussiere", "impact"]) for (const we of je(ue)) b.montrer(we.donnees);
    for (const ue of ["disparait", "reapparait", "elan", "traits", "aura"]) for (const we of je(ue)) signes.signe(we.donnees);
    const etats = T.persos.map(signesDe);
    c.habits.forEach((ue, we) => ue.degainer(etats[we].lame === 1));
    const nt = I(),
      xe = We && nt ? { ...nt, sorts: nt.sorts.filter((ue) => We.montre(Je, ue)) } : nt;
    ((z = null),
      b.animer(xe, (ue, we) => (W && ue === 1 - T.regard ? null : c.personnages[ue][we].position.toArray()), be || $ * R),
      (x = ze.filter((ue) => ue.type === "blessure")));
    for (const ue of x)
      (M.montrer(ue.donnees.point, ue.donnees.impulsion, ue.donnees.element), ue.donnees.impulsion > 5 && A.secouer((ue.donnees.impulsion - 3) / 16));
    (b.animerEclats($),
      M.animer($),
      h.placerRepere(T, O.plan),
      h.animer(T, $),
      T.fige && h.placer(T, O),
      c.habiller(
        be,
        n.hauteurSol,
        T.persos.map((ue) => ue.m.mains),
        n.solides,
      ),
      (P = _().map(j)),
      c.habits.forEach((ue, we) => ue.exprimer(P[we])),
      L && (w = v.montrer(T.persos.map((ue) => ue.m.lire()))));
    const Ye = 1 - T.regard,
      ce = T.vigilance?.dernier(T.regard);
    ((W = !V()),
      c.habits.forEach((ue, we) => ue.montrer(!c.formesVisibles() && !(W && we === Ye) && !etats[we].voile)),
      signes.animer(be || $ * R, etats.map((ue, we) => (W && we === Ye ? null : ue)), { eau: T.monde.eau }),
      h.cacherPieds(W ? Ye : -1),
      m.montrer(W && ce ? Ye : -1, ce?.parties));
    const _e = [Ie, Ge];
    (W && ce && (_e[Ye] = ce.parties[0].p), A.suivre(..._e, ZN, T.cadre));
  }
  function me($, be, Ie, Ge, We) {
    (W && ((W = !1), m.montrer(-1), c.habits.forEach((nt) => nt.montrer(!c.formesVisibles()))), (Q = !0), h.cacherAnneaux());
    for (const nt of c.decor.values()) nt.visible = !0;
    y.placer($, be, We);
    const etats = be.signes ?? [];
    c.habits.forEach((nt, xe) => (nt.degainer(etats[xe]?.lame === 1), nt.montrer(!c.formesVisibles() && !etats[xe]?.voile)));
    for (const nt of Ie) nt.qui && signes.signe(nt);
    for (const nt of Ie) nt.genre === "eclat" ? (M.montrer(nt.point, nt.force), nt.force > 5 && A.secouer((nt.force - 3) / 16)) : b.montrer(nt);
    z !== null && Math.abs(We - z) > 0.3 && (b.vider(), signes.vider());
    const Je = z === null ? 0 : Math.max(0, We - z);
    z = We;
    const ze = be.aspect && {
      ...be.aspect,
      sorts: be.aspect.sorts.map((nt) => (nt.type === "projectile" ? { ...nt, pos: nt.pos.map((xe, Ye) => xe + nt.vel[Ye] * (We - be.t)) } : nt)),
    };
    (b.animer(ze, (nt, xe) => c.personnages[nt][xe].position.toArray(), Je || Ge * R), b.animerEclats(Ge), M.animer(Ge));
    signes.animer(Je || Ge * R, etats, { eau: T.monde.eau });
    const je = (nt) => c.personnages[nt][0].position.toArray();
    (c.habiller(Ge, n.hauteurSol, be.mains, n.solides),
      be.mines && ((P = be.mines), c.habits.forEach((nt, xe) => nt.exprimer(P[xe]))),
      A.suivre(je(0), je(1), JN, T.cadre));
  }
  const B = [0.4, 1.9],
    Y = 1.2;
  function H($, be) {
    ((q = !1),
      S($),
      (T = O = null),
      (W = !1),
      h.montrer(!1),
      [
        [-1, 1],
        [1, -1],
      ].forEach(([Ie, Ge], We) => {
        const Je = B[0] + Ie * Y,
          ze = B[1],
          je = Va(Mf($[We], Ge * (Math.PI / 2 - 0.55)), [Je, 1, ze]),
          nt = Math.min(je[Be.pied_g].p[1], je[Be.pied_d].p[1]) - 0.035 - n.hauteurSol(Je, ze);
        je.forEach((xe, Ye) => {
          const ce = c.personnages[We][Ye];
          (ce.position.set(xe.p[0], xe.p[1] - nt, xe.p[2]), ce.quaternion.set(...xe.r));
        });
      }));
    for (let Ie = 0; Ie < 90; Ie++) c.habiller(1 / 60, n.hauteurSol, null, n.solides);
    A.presenter({ centre: B, cap: 0, largeur: 2 * Y + 1.15, hauteur: 2.35, zone: be });
  }
  const K = ($) => {
    c.habiller($, n.hauteurSol, null, n.solides);
    for (const be of c.habits) be.exprimer("neutre");
  };
  let ne = 0,
    Q = !1;
  // de tout près, le visage est repeint plus finement et la caméra voit plus près
  const approcher = () => {
    let be = 9;
    c?.habits.forEach((Ge, We) => {
      const Je = c.personnages[We][Be.tete].position.distanceTo(a.position) - 0.1;
      (Ge.detailler(Je < 0.55), (be = Math.min(be, Je)));
    });
    const Ie = be > 0.6 ? 0.05 : Math.max(0.006, Math.min(0.05, be * 0.3));
    Math.abs(Ie - a.near) > 0.002 && ((a.near = Ie), a.updateProjectionMatrix());
  };
  const se = () => ({ p: a.position.toArray(), av: a.getWorldDirection(new Ne()).toArray() }),
    he = ($ = 0) => {
      ((ne += $),
        f.animer(ne),
        c &&
          ["kamikochi", "entrainement"].includes(n.nom) &&
          suivreSoleil(
            n.nom,
            [0, 2].map((be) => (c.personnages[0][0].position.toArray()[be] + c.personnages[1][0].position.toArray()[be]) / 2),
          ), A.maj($), approcher(), C?.animer($, !!T && !k && !Q && A.mode === "libre"), (Q = !1), i.render(s, a));
    },
    Ee = new CP(),
    Ae = new It();
  function le($) {
    const be = l.getBoundingClientRect();
    (Ae.set((($.clientX - be.left) / be.width) * 2 - 1, (-($.clientY - be.top) / be.height) * 2 + 1), Ee.setFromCamera(Ae, a));
  }
  function Pe() {
    let $ = ke(D1);
    for (let be = 0; be < 6 && $; be++) {
      const Ie = n.hauteurSol($.x, $.z);
      if (Math.abs(Ie - $.y) < 0.004) break;
      $ = ke(new Oi(new Ne(0, 1, 0), -Ie));
    }
    return $;
  }
  const ke = ($) => Ee.ray.intersectPlane($, new Ne());
  function de($, be, Ie) {
    le($);
    for (const Ge of be) {
      if (Ge === "partie") {
        const We = Ee.intersectObjects(c.personnages[Ie], !1)[0];
        if (We) return { partie: c.personnages[Ie].indexOf(We.object) };
      }
      if (Ge === "objet") {
        const We = Ee.intersectObjects([...c.decor.values()], !1)[0];
        if (We) return { objet: We.object.userData.objet };
      }
      if (Ge === "sol") {
        const We = Pe();
        if (We) return { point: [We.x, We.z] };
      }
    }
    return null;
  }
  const Oe = ($) => (le($), Ee.intersectObjects(h.zones(), !1)[0]?.object.userData.i ?? -1),
    ye = () => D1,
    Le = ($) => new Oi(new Ne(0, 1, 0), -$),
    ee = ($) => new Oi().setFromNormalAndCoplanarPoint(a.getWorldDirection(new Ne()), new Ne(...$)),
    Ce = ($, be) => (le($), (be === D1 ? Pe() : ke(be))?.toArray() ?? null);
  function De() {
    const $ = a.getWorldDirection(new Ne());
    return (($.y = 0), $.normalize().toArray());
  }
  function qe($) {
    const be = new Ne(...$).project(a);
    return [((be.x + 1) / 2) * e.clientWidth, ((1 - be.y) / 2) * e.clientHeight, be.z < 1];
  }
  return {
    ecran: l,
    mesures: () => ({ appels: i.info.render.calls, triangles: i.info.render.triangles, finesse: i.getPixelRatio(), taille: [l.width, l.height] }),
    finesse: ($) => {
      (i.setPixelRatio($), i.setSize(e.clientWidth, e.clientHeight, !1));
    },
    attacher: te,
    presenter: H,
    portraits: ($) => $N(i, $),
    portraitsMines: ($, be, Ie) => YN(i, $, be, Ie),
    parler($, be) {
      oe[$] = performance.now() + be;
    },
    animerPresentation: K,
    lire: Z,
    memoriser: () => c.memoriser(T),
    lireEnregistrement: me,
    dessiner: he,
    get relecture() {
      return y;
    },
    projeter: qe,
    cibleSous: de,
    presenterPose,
    poignees: {
      montrer: (points, active) => poigneesPose.montrer(points, active),
      sous: ($) => (le($), Ee.intersectObjects(poigneesPose.zones, !1).sort((x, y) => x.distance - y.distance)[0]?.object.userData.nom ?? null),
    },
    poigneeSous: Oe,
    pointSur: Ce,
    planSol: ye,
    planHorizontal: Le,
    planFace: ee,
    surligner: (...$) => h.surligner(...$),
    montrerFantome: ($) => h.montrer($),
    montrerFormes: ($) => c.montrerFormes($),
    montrerGravite: ($) => {
      ((L = $), $ || (v.cacher(), (w = [])));
    },
    marges: () => w,
    montrerPoignees: (...$) => h.montrerPoignees(...$),
    ecartFantome: () => h.visibles(),
    positionArrivee: () => h.positionArrivee(),
    cacherRepere: () => h.cacherRepere(),
    montrerEssai($, be, Ie) {
      const Ge = !!$?.images.length && !$.erreur;
      (h.montrerCroquis(!Ge), Ge ? g.montrer($, T.iActif, be, a, Ie) : g.cacher());
    },
    essaiCles: () => g.cles,
    cacherEssai: () => g.cacher(),
    get adversaireCache() {
      return W;
    },
    toutMontrer($) {
      k = $;
    },
    positionPartie: ($, be) =>
      W && T && $ === 1 - T.regard && T.vigilance.dernier(T.regard)
        ? T.vigilance.dernier(T.regard).parties[be].p.slice()
        : c.personnages[$][be].position.toArray(),
    positionPoignee: ($) => h.poignee($).getWorldPosition(new Ne()).toArray(),
    directionCamera: De,
    positionCamera: () => a.position.toArray(),
    oreille: se,
    get coups() {
      return x;
    },
    get brume() {
      const $ = T && C?.etat(T.regard),
        be = (Ie) => Ie.reduce((Ge, We) => Ge + (We ? 1 : 0), 0) / Ie.length;
      return { force: C?.force ?? 0, vu: $ ? be($.vu) : 1, deja: $ ? be($.deja) : 1 };
    },
    get visages() {
      return P;
    },
    cameras: A,
    placerCamera: A.placer,
    cameraDuel: () => A.basculer("duel"),
    sol: ($, be) => n.hauteurSol($, be),
    get demi() {
      return n.demi;
    },
    changerArene: D,
    arene: n,
    corpsMontres: () => c.personnages.map(($) => $.map((be) => ({ p: be.position.toArray() }))),
  };
}
var ie = (e) => document.getElementById(e);
function Fi(e, t, n) {
  const r = document.createElement("button");
  return ((r.className = e), (r.textContent = t), (r.onclick = n), r);
}
