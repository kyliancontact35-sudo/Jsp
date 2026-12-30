// ─────────────────────────────────────────────────────────────────────────────
// Ce qui se dessine autour des corps : le sabre et sa traînée, les traits noirs du dash,
// l'énergie concentrée, les ronds dans l'eau. Tout est fait de traits effilés, comme à l'encre.
// ─────────────────────────────────────────────────────────────────────────────
var ENCRE = [0.07, 0.05, 0.09],
  PAPIER = [1, 1, 1],
  FLUX_TEINTES = { feu: [1, 0.55, 0.16], eau: [0.3, 0.68, 1], terre: [0.87, 0.66, 0.36], vent: [0.72, 0.93, 0.98], foudre: [1, 0.86, 0.25], corps: [0.36, 0.74, 1] };

// Un plan de traits : chacun est un losange très effilé, tourné vers la caméra.
function planTraits(scene, camera, max = 1400, { profondeur = true, rang = 9 } = {}) {
  const g = new Pn(),
    pos = new Float32Array(max * 12),
    col = new Float32Array(max * 16),
    ind = new Uint32Array(max * 6);
  for (let k = 0; k < max; k++) ind.set([0, 1, 2, 0, 2, 3].map((j) => k * 4 + j), k * 6);
  const aP = new ti(pos, 3),
    aC = new ti(col, 4);
  (aP.setUsage(35048), aC.setUsage(35048));
  (g.setAttribute("position", aP), g.setAttribute("color", aC), g.setIndex(new ti(ind, 1)), g.setDrawRange(0, 0));
  const mat = new Gn({ vertexColors: true, transparent: true, depthWrite: false, depthTest: profondeur, side: rr }),
    mesh = new Zt(g, mat);
  ((mesh.frustumCulled = false), (mesh.renderOrder = rang), scene.add(mesh));
  let n = 0;
  const cam = [0, 0, 0];
  return {
    ouvrir() {
      ((n = 0), camera.position.toArray(cam));
    },
    trait(a, b, large, c = ENCRE, alpha = 1, ventre = 0.4) {
      if (n >= max || !(large > 0) || !(alpha > 0)) return;
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        dz = b[2] - a[2],
        mx = a[0] + dx * ventre,
        my = a[1] + dy * ventre,
        mz = a[2] + dz * ventre,
        vx = cam[0] - mx,
        vy = cam[1] - my,
        vz = cam[2] - mz;
      let px = dy * vz - dz * vy,
        py = dz * vx - dx * vz,
        pz = dx * vy - dy * vx;
      const L = Math.hypot(px, py, pz);
      if (L < 1e-9) return;
      const k = large / 2 / L;
      ((px *= k), (py *= k), (pz *= k));
      const o = n * 12;
      ((pos[o] = a[0]), (pos[o + 1] = a[1]), (pos[o + 2] = a[2]));
      ((pos[o + 3] = mx + px), (pos[o + 4] = my + py), (pos[o + 5] = mz + pz));
      ((pos[o + 6] = b[0]), (pos[o + 7] = b[1]), (pos[o + 8] = b[2]));
      ((pos[o + 9] = mx - px), (pos[o + 10] = my - py), (pos[o + 11] = mz - pz));
      for (let j = 0, q = n * 16; j < 4; j++, q += 4) ((col[q] = c[0]), (col[q + 1] = c[1]), (col[q + 2] = c[2]), (col[q + 3] = alpha));
      n++;
    },
    // un quadrilatère quelconque, une opacité par bord
    voile(a, b, c, d, teinte, alphaAB, alphaCD) {
      if (n >= max) return;
      pos.set([...a, ...b, ...c, ...d], n * 12);
      [alphaAB, alphaAB, alphaCD, alphaCD].forEach((x, j) => col.set([...teinte, x], n * 16 + j * 4));
      n++;
    },
    fermer() {
      (g.setDrawRange(0, n * 6), (mesh.visible = n > 0));
      if (!n) return;
      ((aP.needsUpdate = aC.needsUpdate = true), aP.clearUpdateRanges?.(), aC.clearUpdateRanges?.());
      (aP.addUpdateRange?.(0, n * 12), aC.addUpdateRange?.(0, n * 16));
    },
    get nombre() {
      return n;
    },
  };
}

// ── Le sabre ─────────────────────────────────────────────────────────────────
// Repère du sabre : y vers la pointe, z du côté du tranchant, origine dans la main droite.
var sabreGeo = null;
function geoSabre() {
  if (sabreGeo) return sabreGeo;
  const lame = new Pn(),
    p = [],
    c = [],
    N = 26,
    L = SABRE.lame,
    y0 = SABRE.poignee,
    teinte = (h) => {
      const k = new rn(h);
      return [k.r, k.g, k.b];
    },
    dos = teinte("#8d99a8"),
    plat = teinte("#c4ced9"),
    fil = teinte("#ffffff"),
    // la lame est cintrée : le dos est creux, la pointe remonte
    coupe = (k) => {
      const u = k / N,
        cintre = -0.03 * u * u,
        large = 0.0155 * (1 - 0.28 * u),
        bout = u > 0.93 ? 1 - (u - 0.93) / 0.07 : 1,
        y = y0 + L * u;
      return {
        y,
        dos: cintre - large * 0.92,
        crete: cintre - large * 0.3,
        trempe: cintre + large * (0.28 + 0.09 * Math.sin(u * 46)) * bout - large * (1 - bout) * 0.7,
        fil: cintre + large * (bout < 1 ? -0.92 + 1.92 * Math.sqrt(Math.max(0, bout)) : 1),
        e: 0.0036 * (1 - 0.35 * u) * Math.max(0.25, bout),
      };
    },
    tri = (a, b, d, t) => {
      for (const v of [a, b, d]) (p.push(...v), c.push(...t));
    },
    quad = (a, b, d, e, t) => (tri(a, b, d, t), tri(a, d, e, t));
  for (let k = 0; k < N; k++) {
    const a = coupe(k),
      b = coupe(k + 1);
    for (const s of [1, -1]) {
      const v = (q, z, x) => [x * s * q.e, q.y, q[z]],
        f = (z1, x1, z2, x2, t) => (s > 0 ? quad(v(a, z1, x1), v(b, z1, x1), v(b, z2, x2), v(a, z2, x2), t) : quad(v(a, z2, x2), v(b, z2, x2), v(b, z1, x1), v(a, z1, x1), t));
      (f("dos", 0.75, "crete", 1, dos), f("crete", 1, "trempe", 0.62, plat), f("trempe", 0.62, "fil", 0, fil));
    }
  }
  (lame.setAttribute("position", new Yt(p, 3)), lame.setAttribute("color", new Yt(c, 3)), lame.computeVertexNormals(), Ic(lame));
  // garde, poignée tressée, pommeau
  const bouts = [],
    ajoute = (geo, h) => {
      const g = geo.index ? geo.toNonIndexed() : geo,
        k = new rn(h),
        n = g.attributes.position.count,
        t = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) t.set([k.r, k.g, k.b], i * 3);
      (g.setAttribute("color", new ti(t, 3)), bouts.push(g));
    },
    pom = -SABRE.pommeau;
  ajoute(new Zo(0.04, 0.04, 0.006, 24).scale(0.86, 1, 1.05).translate(0, y0 - 0.006, 0), "#c8973a");
  ajoute(new Qo(0.0385, 0.0042, 6, 28).rotateX(Math.PI / 2).scale(0.86, 1, 1.05).translate(0, y0 - 0.006, 0), "#8b6420");
  ajoute(new Zo(0.0125, 0.013, 0.022, 14).scale(0.8, 1, 1.35).translate(0, y0 + 0.008, 0), "#e2b45a");
  ajoute(new Zo(0.0125, 0.0118, y0 - 0.012 - pom, 14).scale(0.86, 1, 1.3).translate(0, (y0 - 0.012 + pom) / 2, 0), "#efe7d6");
  for (let k = 0; k < 11; k++) {
    const y = pom + 0.016 + (k * (y0 - 0.034 - pom)) / 10.4;
    for (const s of [1, -1]) ajoute(new Qo(0.0128, 0.0026, 5, 16).rotateX(Math.PI / 2 + s * 0.5).scale(0.92, 1, 1.32).translate(0, y, 0), k % 2 ? "#2d2230" : "#3b2c38");
  }
  ajoute(new Zo(0.0138, 0.0125, 0.014, 14).scale(0.88, 1, 1.3).translate(0, pom, 0), "#c8973a");
  const n = bouts.reduce((s, g) => s + g.attributes.position.count, 0),
    monte = new Pn();
  for (const nom of ["position", "normal", "color"]) {
    const t = new Float32Array(n * 3);
    let o = 0;
    for (const g of bouts) (t.set(g.attributes[nom].array, o), (o += g.attributes[nom].array.length));
    monte.setAttribute(nom, new ti(t, 3));
  }
  Ic(monte);
  return (sabreGeo = { lame, monte });
}
var repereSabre = (o, y, z) => {
  const Y = cvUnite(y),
    Z = cvUnite(cvMoins(z, cvFois(Y, cvScal(z, Y)))),
    X = [Y[1] * Z[2] - Y[2] * Z[1], Y[2] * Z[0] - Y[0] * Z[2], Y[0] * Z[1] - Y[1] * Z[0]];
  return new dn().makeBasis(new Ne(...X), new Ne(...Y), new Ne(...Z)).setPosition(...o);
};
function creerSabre(groupe) {
  const { lame, monte } = geoSabre(),
    acier = new $s({ vertexColors: true, gradientMap: Oc, emissive: "#4a525e", side: rr }),
    bois = new $s({ vertexColors: true, gradientMap: Oc }),
    encre = Lc("#231c22", 0.45),
    enMain = repereSabre([0, -0.02, 0], SABRE.axe, SABRE.fil),
    F = SABRE.fourreau,
    auCote = repereSabre(cvMoins(F.p, cvFois(F.axe, SABRE.poignee)), F.axe, [0.25, 1, 0]),
    tout = [new Zt(lame, acier), new Zt(lame, encre), new Zt(monte, bois), new Zt(monte, encre)];
  for (const [k, o] of tout.entries()) ((o.matrixAutoUpdate = false), (o.frustumCulled = false), (o.castShadow = k % 2 === 0), groupe.add(o));
  const M = new dn();
  return {
    placer(os3d, tire) {
      M.multiplyMatrices(os3d[Be[tire ? "main_d" : "bassin"]].matrixWorld, tire ? enMain : auCote);
      tout.forEach((o, k) => {
        (o.matrix.copy(M), (o.matrixWorldNeedsUpdate = true), (o.visible = k > 1 || !!tire));
      });
    },
  };
}
// la lame du double bleu
function lameFantome(scene) {
  const { lame, monte } = geoSabre(),
    clair = new Gn({ color: "#cfeaff", transparent: true, opacity: 0.85, depthWrite: false, side: rr }),
    bleu = new Gn({ color: "#3f86ff", transparent: true, opacity: 0.6, depthWrite: false }),
    enMain = repereSabre([0, -0.02, 0], SABRE.axe, SABRE.fil),
    tout = [new Zt(lame, clair), new Zt(monte, bleu)],
    M = new dn();
  for (const o of tout) ((o.matrixAutoUpdate = false), (o.frustumCulled = false), (o.visible = false), (o.renderOrder = 6), scene.add(o));
  return {
    poser(main) {
      if (main) M.compose(new Ne(...main.p), new Cr(...main.r), new Ne(1, 1, 1)).multiply(enMain);
      for (const o of tout) ((o.visible = !!main), main && (o.matrix.copy(M), (o.matrixWorldNeedsUpdate = true)));
    },
  };
}
// le fourreau, cousu à la ceinture
function fourreauDe(e, laque = "#1f1c24", or = "#d9a441") {
  const F = SABRE.fourreau,
    o = cvPlus(qt[0].centre, F.p),
    q = new Cr().setFromUnitVectors(new Ne(0, -1, 0), new Ne(...F.axe)),
    pose = (g) => g.applyQuaternion(q).translate(...o);
  (e.rigide(pose(new fo(0.0165, SABRE.lame - 0.03, 4, 12).scale(0.7, 1, 1.25).translate(0, -SABRE.lame / 2 - 0.004, 0)), "bassin", laque),
    e.rigide(pose(new Zo(0.0185, 0.0185, 0.03, 14).scale(0.72, 1, 1.25).translate(0, -0.016, 0)), "bassin", or),
    e.rigide(pose(new Zo(0.018, 0.0165, 0.045, 14).scale(0.72, 1, 1.25).translate(0, -SABRE.lame - 0.002, 0)), "bassin", or),
    e.rigide(pose(new Qo(0.019, 0.0055, 6, 14).rotateX(Math.PI / 2).scale(0.8, 1, 1.25).translate(0, -0.15, 0)), "bassin", "#7d2a2c"));
}

// ── Les traits du mouvement ──────────────────────────────────────────────────
function creerSignes(scene, camera, noms, corps) {
  const plan = planTraits(scene, camera),
    vivants = [],
    traine = noms.map(() => []),
    onde = [],
    flux = noms.map(() => 0),
    pasEau = noms.map(() => ({ g: false, d: false }));
  let temps = 0,
    graine = 7;
  const h = () => ((graine = (graine * 16807) % 2147483647), graine / 2147483647),
    plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
    entre = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u],
    ici = (i, k) => corps[i][k].position.toArray(),
    rot = (i, k, v) => new Ne(...v).applyQuaternion(corps[i][k].quaternion).toArray();
  // la silhouette, hachurée : des traits lancés dans le sens du bond, et des hachures en biais
  function silhouette(i, decale) {
    const S = [];
    for (let k = 0; k < qt.length; k++) {
      const c = plus(ici(i, k), decale),
        f = qt[k].forme,
        r = f.r ?? Math.min(...f.t),
        H = f.h ?? (f.t ? Math.max(...f.t) : 0),
        n = k === 0 || /torse|ventre|cuisse/.test(qt[k].nom) ? 11 : 6;
      for (let j = 0; j < n; j++) {
        const ax = rot(i, k, [0, (h() * 2 - 1) * H, 0]),
          p = [c[0] + ax[0] + (h() - 0.5) * r * 1.6, c[1] + ax[1] + (h() - 0.5) * r * 1.2, c[2] + ax[2] + (h() - 0.5) * r * 1.6];
        S.push({ p, L: 0.3 + h() * 0.95, w: 0.026 + h() * 0.05, biais: j % 2 === 1, blanc: h() < 0.12, t: h() * 0.05, g: h() });
      }
    }
    return S;
  }
  function signe(e) {
    const i = noms.indexOf(e.qui);
    if (i < 0) return;
    if (e.genre === "disparait" || e.genre === "elan" || e.genre === "traits") {
      const de = e.point,
        a = e.vers ?? de,
        D = [a[0] - de[0], a[1] - de[1], a[2] - de[2]],
        l = Math.hypot(...D);
      if (l < 0.05) return;
      const dir = D.map((x) => x / l),
        plein = e.genre === "disparait",
        rubans = Array.from({ length: plein ? 40 : 16 }, () => {
          const y = -0.92 + h() * 1.75,
            r = (0.05 + 0.2 * h()) * (Math.abs(y) > 0.7 ? 0.7 : 1),
            t = h() * 6.283;
          return { o: [Math.cos(t) * r, y, Math.sin(t) * r], t: h() * 0.05, w: 0.016 + 0.05 * h() * h(), a: 0.04 + 0.3 * h(), b: 0.6 + 0.38 * h(), blanc: h() < 0.2 };
        });
      vivants.push({ genre: "elan", age: 0, vie: plein ? 0.5 : 0.32, de, a, dir, rubans });
      plein && vivants.push({ genre: "dissout", age: 0, vie: 0.46, dir, traits: silhouette(i, [de[0] - ici(i, 0)[0], de[1] - ici(i, 0)[1], de[2] - ici(i, 0)[2]]), sens: 1 });
    } else if (e.genre === "reapparait") {
      const v = [e.point[0] - ici(i, 0)[0], e.point[1] - ici(i, 0)[1], e.point[2] - ici(i, 0)[2]],
        dir = e.vers ? cvUnite(cvMoins(e.vers, e.point)) : [0, 0, 1];
      vivants.push({ genre: "dissout", age: 0, vie: 0.24, dir, traits: silhouette(i, v), sens: -1 });
    } else if (e.genre === "aura") vivants.push({ genre: "souffle", age: 0, vie: 0.5, p: plus(e.point, [0, -0.95, 0]), teinte: teinteDe(i) });
  }
  const teinteDe = () => FLUX_TEINTES.corps;
  function dessinerEclats(dt) {
    const d = camera.matrixWorld.elements,
      droite = [d[0], d[1], d[2]],
      haut = [d[4], d[5], d[6]],
      biais = plus([droite[0] * 0.55, droite[1] * 0.55, droite[2] * 0.55], haut, 0.84);
    for (const e of [...vivants]) {
      e.age += dt;
      const u = e.age / e.vie;
      if (u >= 1) {
        vivants.splice(vivants.indexOf(e), 1);
        continue;
      }
      if (e.genre === "elan")
        for (const r of e.rubans) {
          const t = e.age - r.t;
          if (t < 0) continue;
          const tete = Math.min(1, t / 0.07),
            queue = Math.max(0, Math.min(1, (t - 0.09) / (e.vie - 0.14 - r.t * 0.5))),
            q = 1 - (1 - queue) * (1 - queue);
          if (q >= tete) continue;
          const A = plus(entre(e.de, e.a, r.a + (r.b - r.a) * q), r.o),
            B = plus(entre(e.de, e.a, r.a + (r.b - r.a) * tete), r.o);
          plan.trait(A, B, r.w * (1 - u * 0.6), r.blanc ? PAPIER : ENCRE, 1, 0.72);
        }
      else if (e.genre === "dissout")
        for (const s of e.traits) {
          const k = e.sens > 0 ? u : 1 - u,
            f = Math.max(0, Math.min(1, (k - s.t) / (1 - s.t))),
            ouvre = e.sens > 0 ? Math.min(1, 0.35 + e.age / 0.05) : 1,
            L = s.L * ouvre * (1 - f * f) * (s.biais ? 0.45 : 1),
            v = s.biais ? biais : e.dir,
            c = plus(plus(s.p, e.dir, f * (0.1 + 0.35 * s.g) * (e.sens > 0 ? 1 : -0.6)), haut, f * 0.05);
          plan.trait(plus(c, v, -L * (s.biais ? 0.5 : 0.35)), plus(c, v, L * (s.biais ? 0.5 : 0.65)), s.w * (1 - f) * (s.biais ? 0.5 : 1), s.blanc ? PAPIER : ENCRE, 1, 0.5);
        }
      else if (e.genre === "souffle") {
        const R = 0.3 + 1.1 * (1 - (1 - u) * (1 - u)),
          n = 30;
        for (let k = 0; k < n; k++) {
          const a = (k / n) * 6.283,
            b = ((k + 1.05) / n) * 6.283;
          plan.trait([e.p[0] + Math.cos(a) * R, e.p[1] + 0.04, e.p[2] + Math.sin(a) * R], [e.p[0] + Math.cos(b) * R, e.p[1] + 0.04, e.p[2] + Math.sin(b) * R], 0.05 * (1 - u), e.teinte, 0.9 * (1 - u), 0.5);
        }
      }
    }
    for (const o of [...onde]) {
      o.age += dt;
      const u = o.age / o.vie;
      if (u >= 1) {
        onde.splice(onde.indexOf(o), 1);
        continue;
      }
      const R = o.r0 + o.R * Math.sqrt(u),
        n = 22;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * 6.283,
          b = ((k + 1.1) / n) * 6.283;
        plan.trait([o.p[0] + Math.cos(a) * R, o.p[1], o.p[2] + Math.sin(a) * R], [o.p[0] + Math.cos(b) * R, o.p[1], o.p[2] + Math.sin(b) * R], 0.026 * (1 - u) + 0.004, PAPIER, 0.85 * (1 - u), 0.5);
      }
    }
  }
  // la traînée de la lame : un croissant pâle bordé d'encre
  function dessinerLame(i, dt, tire) {
    const H = traine[i];
    if (!tire) {
      H.length = 0;
      return;
    }
    const k = Be.main_d,
      main = { p: ici(i, k), r: corps[i][k].quaternion.toArray() },
      [a, b] = cvLame(main),
      der = H.at(-1);
    if (dt > 0) {
      const v = der ? Math.hypot(...cvMoins(b, der.b)) / dt : 0;
      (v > 90 ? (H.length = 0) : null, H.push({ a, b, v, t: temps }));
    }
    for (; H.length && temps - H[0].t > 0.13;) H.shift();
    for (let j = 1; j < H.length; j++) {
      const p = H[j - 1],
        q = H[j],
        f = Math.max(0, Math.min(1, (q.v - 5) / 7));
      if (!f) continue;
      const da = (x) => Math.pow(1 - (temps - x.t) / 0.13, 1.4) * 0.72 * f,
        L = (x) => cvMoins(x.b, x.a);
      let av = null;
      for (let s = 0; s <= 4; s++) {
        const u = s / 4,
          A = entre(p.a, q.a, u),
          D = cvFois(cvUnite(entre(L(p), L(q), u)), SABRE.lame),
          B = plus(A, D),
          C = plus(A, D, 0.42),
          al = Math.max(0, da(p) + (da(q) - da(p)) * u);
        if (av) (plan.voile(av.C, av.B, B, C, [0.93, 0.97, 1], av.al, al), plan.trait(av.B, B, 0.012, ENCRE, Math.min(1, al * 1.5), 0.5));
        av = { B, C, al };
      }
    }
  }
  // l'énergie : des filets qui montent autour du corps, un anneau sous chaque pied
  function dessinerFlux(i, dt, ou, eau) {
    flux[i] += ((ou ? 1 : 0) - flux[i]) * (1 - Math.exp(-dt * 7));
    const F = flux[i];
    if (F < 0.03) return;
    const c = teinteDe(i),
      clair = c.map((x) => x + (1 - x) * 0.6),
      b = ici(i, 0),
      axe = ou === "mur" ? rot(i, 0, [0, 1, 0]) : [0, 1, 0],
      u1 = cvUnite(Math.abs(axe[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0].map((x, k) => x - axe[k] * axe[1])),
      u2 = [axe[1] * u1[2] - axe[2] * u1[1], axe[2] * u1[0] - axe[0] * u1[2], axe[0] * u1[1] - axe[1] * u1[0]],
      base = plus(b, axe, -0.95);
    for (let k = 0; k < 26; k++) {
      const v = 0.55 + ((k * 37) % 11) / 16,
        t = (temps * v + k * 0.381) % 1,
        a0 = k * 2.4 + temps * 0.9,
        pt = (s) => {
          const y = Math.max(0, s) * 1.9,
            a = a0 + y * 1.5 + 0.35 * Math.sin(temps * 5 + k + y * 3),
            R = 0.3 + 0.16 * Math.sin(y * 1.7 + k) - 0.1 * y * 0.5 + 0.12;
          return plus(plus(plus(base, axe, y), u1, Math.cos(a) * R), u2, Math.sin(a) * R);
        },
        al = Math.sin(Math.PI * t) * 0.85 * F;
      for (let j = 0; j < 5; j++) plan.trait(pt(t - 0.09 + j * 0.045), pt(t + j * 0.045), 0.03 + 0.022 * (1 - t), k % 3 ? c : clair, al * (0.35 + 0.16 * j), 0.5);
    }
    for (const cote of ["g", "d"]) {
      const s = Be["pied_" + cote],
        p = ici(i, s),
        hautP = rot(i, s, [0, 1, 0]),
        o = plus(p, hautP, -0.045),
        e1 = rot(i, s, [1, 0, 0]),
        e2 = rot(i, s, [0, 0, 1]),
        n = 20;
      for (const [R0, w, col] of [
        [0.16 + 0.03 * Math.sin(temps * 6), 0.036, c],
        [0.1 + 0.15 * ((temps * 1.3) % 1), 0.014 * (1 - ((temps * 1.3) % 1)), clair],
      ])
        for (let k = 0; k < n; k++) {
          const P = (q) => plus(plus(o, e1, Math.cos((q / n) * 6.283) * R0 * 0.8), e2, Math.sin((q / n) * 6.283) * R0 * 1.15 + 0.03);
          plan.trait(P(k), P(k + 1.15), w, col, 0.9 * F, 0.5);
        }
      if (eau) {
        const y = eau(p[0], p[2]),
          pose = y !== null && Math.abs(p[1] - 0.045 - y) < 0.05;
        pose && !pasEau[i][cote] && rond([p[0], y + 0.012, p[2]], 0.75);
        pasEau[i][cote] = pose;
      }
    }
  }
  function rond(p, R = 0.6, vie = 0.9) {
    onde.length < 26 && (onde.push({ p, r0: 0.08, R, vie, age: 0 }), onde.push({ p, r0: 0.02, R: R * 0.6, vie: vie * 0.8, age: -0.12 }));
  }
  return {
    signe,
    rond,
    animer(dt, etats, { eau = null } = {}) {
      temps += dt;
      plan.ouvrir();
      dessinerEclats(dt);
      etats?.forEach((s, i) => {
        if (!s || !corps[i]) return;
        dessinerLame(i, dt, s.lame === 1 && !s.voile);
        dessinerFlux(i, dt, s.voile ? null : s.flux, eau);
      });
      plan.fermer();
    },
    vider() {
      ((vivants.length = onde.length = 0), traine.forEach((t) => (t.length = 0)), flux.fill(0));
    },
    get nombre() {
      return plan.nombre;
    },
  };
}
