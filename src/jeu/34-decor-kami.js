// ─────────────────────────────────────────────────────────────────────────────
// Le décor de Kamikochi : la rivière, les galets, les mélèzes dorés, le pont suspendu,
// et tout autour les vraies montagnes, tirées du relief Copernicus.
// ─────────────────────────────────────────────────────────────────────────────
var KAMI_SOLEIL = cvUnite([-0.42, 0.62, 0.55]);
// Le terrain en triangles, coupé comme le sol physique. habille(x, z, h) → attributs supplémentaires
function geoRelief(r, demi, attributs = {}, [ci, cj, C] = [0, 0, 1]) {
  // C × C morceaux : la caméra n'affiche que ceux qu'elle voit
  const a0 = Math.max(0, Math.floor((r.bord - demi) / r.pas)),
    a1 = Math.min(r.n - 1, Math.ceil((r.bord + demi) / r.pas)),
    cote = Math.ceil((a1 - a0) / C),
    i0 = a0 + ci * cote,
    j0 = a0 + cj * cote,
    m = Math.min(cote, a1 - i0) + 1,
    mj = Math.min(cote, a1 - j0) + 1,
    pos = new Float32Array(m * mj * 3),
    nor = new Float32Array(m * mj * 3),
    plus = Object.entries(attributs).map(([nom, [taille, f]]) => ({ nom, taille, f, t: new Float32Array(m * mj * taille) })),
    h = (i, j) => r.h[Math.max(0, Math.min(r.n - 1, j)) * r.n + Math.max(0, Math.min(r.n - 1, i))],
    ind = new Uint32Array((m - 1) * (mj - 1) * 6);
  let k = 0;
  for (let j = 0; j < mj; j++)
    for (let i = 0; i < m; i++, k++) {
      const x = (i + i0) * r.pas - r.bord,
        z = (j + j0) * r.pas - r.bord,
        y = h(i + i0, j + j0),
        a = h(i + i0 - 1, j + j0) - h(i + i0 + 1, j + j0),
        b = h(i + i0, j + j0 - 1) - h(i + i0, j + j0 + 1),
        L = Math.hypot(a, 2 * r.pas, b);
      (pos.set([x, y, z], k * 3), nor.set([a / L, (2 * r.pas) / L, b / L], k * 3));
      for (const p of plus) p.t.set([].concat(p.f(x, z, y)), k * p.taille);
    }
  k = 0;
  for (let j = 0; j < mj - 1; j++)
    for (let i = 0; i < m - 1; i++, k += 6) {
      const a = j * m + i;
      ind.set([a, a + m + 1, a + 1, a, a + m, a + m + 1], k);
    }
  const g = new Pn();
  (g.setAttribute("position", new ti(pos, 3)), g.setAttribute("normal", new ti(nor, 3)));
  for (const p of plus) g.setAttribute(p.nom, new ti(p.t, p.taille));
  g.setIndex(new ti(ind, 1));
  return g;
}
// Une matière peinte dont on écrit la couleur soi-même (GLSL), avec les ombres et la brume du jeu
function matierePeinte(cle, { attributs = "", uniformes = {}, tete = "", couleur, ...options }) {
  const m = new $s({ color: "#ffffff", gradientMap: oh, ...options }),
    noms = attributs.split(";").map((x) => x.trim()).filter(Boolean),
    U0 = { uBruit: { value: rD }, uT: { value: 0 }, ...uniformes };
  m.onBeforeCompile = (p) => {
    Object.assign(p.uniforms, U0);
    p.vertexShader = p.vertexShader
      .replace("#include <common>", `#include <common>\n${noms.map((n) => `attribute ${n}; varying ${n.replace(/ /, " v_")};`).join("\n")}\nvarying vec3 vMP; varying vec3 vMN;`)
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>
        vec4 mpt = vec4(transformed, 1.0); vec3 mnt = objectNormal;
        #ifdef USE_INSTANCING
          mpt = instanceMatrix * mpt; mnt = mat3(instanceMatrix) * mnt;
        #endif
        vMP = (modelMatrix * mpt).xyz; vMN = mat3(modelMatrix) * mnt; ${noms.map((n) => { const x = n.split(" ").pop(); return `v_${x} = ${x};`; }).join(" ")}`,
      );
    p.fragmentShader = p.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>\n${noms.map((n) => `varying ${n.replace(/ /, " v_")};`).join("\n")}
        varying vec3 vMP; varying vec3 vMN; uniform sampler2D uBruit; uniform float uT;
        float net(float seuil, float v) { float w = max(fwidth(v), 0.002) * 0.8; return smoothstep(seuil - w, seuil + w, v); }
        vec2 hasard2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        ${Object.keys(uniformes).map((n) => `uniform ${uniformes[n].type ?? "float"} ${n};`).join("\n")}\n${tete}`,
      )
      .replace("#include <color_fragment>", `#include <color_fragment>\n{ ${couleur} }`);
  };
  m.customProgramCacheKey = () => "peinture " + cle;
  m.temps = U0.uT;
  return m;
}
// Des galets : un pavage irrégulier, un liseré sombre, une teinte par pierre ; il s'efface avec la distance
var GLSL_GALETS = `
vec3 galets(vec2 p, vec3 base, float taille) {
  vec2 q = p / taille, c = floor(q), f = fract(q); float d1 = 9., d2 = 9.; vec2 id = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)), h = hasard2(c + g), r = g + 0.18 + 0.64 * h - f; float d = dot(r, r) * (0.8 + 0.5 * h.y); if (d < d1) { d2 = d1; d1 = d; id = c + g; } else if (d < d2) d2 = d; }
  float bord = sqrt(d2) - sqrt(d1), v = hasard2(id + 7.3).x, pres = 1. - smoothstep(0.35, 1.1, length(fwidth(q)));
  vec3 t = base * (0.80 + 0.36 * v); t = mix(t, t * vec3(1.05, 0.98, 0.90), step(0.72, hasard2(id).y));
  t = mix(t * 0.58, t, smoothstep(0.03, 0.10, bord)); t += 0.10 * smoothstep(0.34, 0.5, bord) * step(0.4, v);
  return mix(base, t, pres);
}`;
function solKami(arene) {
  const eau = KAMI.eau,
    arbres = arene.arbres,
    C = 6,
    attributs = {
      zone: [
        3,
        (x, z, y) => {
          const d = Math.abs(z - KAMI.lit(x)) - KAMI.largeur(x),
            n = bruitDoux(x / 5, z / 5, 21),
            herbe = lisseEntre(1.6, 6.5, d + n * 1.6) * (z > KAMI.lit(x) ? 0.55 + 0.45 * lisseEntre(6, 20, Math.hypot(x, z) + n * 5) : 1);
          let sousBois = 0;
          for (const a of arbres) {
            const r2 = (a.x - x) ** 2 + (a.z - z) ** 2;
            r2 < 16 && (sousBois = Math.max(sousBois, 1 - r2 / 16));
          }
          return [herbe, sousBois, y - eau];
        },
      ],
    },
    m = matierePeinte("sol", {
      attributs: "vec3 zone",
      tete: GLSL_GALETS,
      couleur: `
        vec2 p = vMP.xz; vec4 g1 = texture2D(uBruit, p * 0.071), g2 = texture2D(uBruit, p * 0.37 + 0.31), g3 = texture2D(uBruit, p * 1.9);
        float n = g1.r * 0.5 + g2.g * 0.35 + g3.b * 0.15;
        vec3 gravier = mix(vec3(0.795, 0.770, 0.715), vec3(0.700, 0.680, 0.640), net(0.62, g1.g * 0.6 + g2.r * 0.4));
        vec3 c = galets(p, gravier, mix(0.085, 0.17, net(0.55, g1.a)));
        vec3 pre = mix(vec3(0.560, 0.640, 0.300), vec3(0.430, 0.545, 0.260), net(0.52, g2.b * 0.55 + g1.r * 0.45));
        pre = mix(pre, vec3(0.735, 0.700, 0.340), net(0.74, g1.b * 0.5 + g2.a * 0.5));
        float loin = smoothstep(0.004, 0.03, fwidth(p.x) + fwidth(p.y)); pre *= mix(0.93 + 0.14 * net(0.5, g3.r), 1.0, loin);
        c = mix(c, pre, net(1.0 - v_zone.x * 0.98, n));
        vec3 aiguilles = mix(vec3(0.800, 0.560, 0.210), vec3(0.640, 0.420, 0.180), net(0.5, g3.g * 0.6 + g2.r * 0.4));
        c = mix(c, aiguilles, net(1.0 - v_zone.y * 0.62, g2.g * 0.6 + mix(g3.a, 0.5, loin) * 0.4));
        float mouille = 1.0 - smoothstep(0.02, 0.12, v_zone.z + 0.05 * (g2.r - 0.5)); c *= mix(1.0, 0.70, mouille);
        diffuseColor.rgb = c * c;`,
    }),
    sol = new br();
  for (let k = 0; k < C * C; k++) {
    const x = new Zt(geoRelief(arene.relief, 51, attributs, [k % C, Math.floor(k / C), C]), m);
    ((x.receiveShadow = true), sol.add(x));
  }
  return sol;
}
// L'eau : un ruban qui suit le lit, ou un bassin
function eauDe(geo, { vitesse = 1, peu = [0.5, 0.79, 0.74], fond = [0.05, 0.36, 0.43], opaque = 0.9 } = {}) {
  const m = matierePeinte("eau", {
    attributs: "vec3 cours",
    uniformes: { uVit: { value: vitesse }, uPeu: { type: "vec3", value: new Ne(...peu) }, uFond: { type: "vec3", value: new Ne(...fond) }, uOpaque: { value: opaque } },
    couleur: `
      vec2 p = v_cours.xy; float prof = v_cours.z, t = uT * uVit, T = uT;
      vec4 a = texture2D(uBruit, vec2(p.x * 0.045 - t * 0.040, p.y * 0.115 + 0.02 * sin(T * 0.5))), b = texture2D(uBruit, vec2(p.x * 0.110 - t * 0.095, p.y * 0.310 + 0.3)), d = texture2D(uBruit, p * 0.23 + vec2(0.021, -0.017) * T);
      vec3 c = mix(uPeu, uFond, smoothstep(0.02, 0.62, prof + 0.10 * (a.g - 0.5)));
      float ride = a.r * 0.5 + b.g * 0.5;
      c = mix(c, c * 1.22 + 0.03, net(0.60, ride)); c = mix(c, c * 0.84, net(0.72, a.b * 0.5 + b.r * 0.5));
      vec4 f = texture2D(uBruit, vec2(p.x * 0.42 - t * 0.21, p.y * 1.35)); float reflet = net(0.80, b.a * 0.42 + f.r * 0.40 + d.r * 0.18); c = mix(c, vec3(0.93, 0.98, 0.97), reflet * 0.85);
      float bord = 1.0 - smoothstep(0.0, 0.13, prof), ecume = net(1.0 - bord * 0.62, d.g * 0.6 + b.b * 0.4); c = mix(c, vec3(0.97, 0.99, 0.98), ecume);
      diffuseColor.rgb = c * c; diffuseColor.a = max(mix(0.42, uOpaque, smoothstep(0.0, 0.42, prof)), max(ecume * 0.95, reflet * 0.9)) * smoothstep(-0.02, 0.015, prof);`,
    transparent: true,
    depthWrite: false,
  });
  const o = new Zt(geo, m);
  ((o.receiveShadow = true), (o.renderOrder = 2));
  return { objet: o, animer: (t) => (m.temps.value = t) };
}
function rubanEau() {
  const X = 112,
    N = 224,
    M = 12,
    pos = [],
    co = [],
    ind = [];
  for (let i = 0; i <= N; i++) {
    const x = -X + (2 * X * i) / N,
      c = KAMI.lit(x),
      w = KAMI.largeur(x) + 0.75;
    for (let j = 0; j <= M; j++) {
      const v = (j / M) * 2 - 1,
        z = c + v * w;
      (pos.push(x, KAMI.eau, z), co.push(x, v * w, Math.abs(v) > 0.999 ? -0.05 : KAMI.eau - KAMI.hauteur(x, z)));
      if (i < N && j < M) {
        const a = i * (M + 1) + j;
        ind.push(a, a + 1, a + M + 2, a, a + M + 2, a + M + 1);
      }
    }
  }
  const g = new Pn();
  (g.setAttribute("position", new Yt(pos, 3)), g.setAttribute("cours", new Yt(co, 3)), g.setIndex(ind), g.computeVertexNormals());
  return g;
}
// Le fond de la vallée et les sommets : 10 km de vraies montagnes, réduites autour de la clairière
function montagnes() {
  const H = HOTAKA,
    brut = Uint8Array.from(atob(H.donnees), (c) => c.charCodeAt(0)),
    alt = new Float32Array(H.n * H.n),
    E = 0.06, // un kilomètre en vaut soixante mètres
    n = H.n,
    pos = [],
    nor = [],
    vrai = [],
    ind = [],
    dedans = new Int32Array(n * n).fill(-1);
  H.altitudes = alt;
  for (let k = 0; k < alt.length; k++) alt[k] = H.bas + ((brut[2 * k] | (brut[2 * k + 1] << 8)) / 65535) * (H.haut - H.bas);
  const X = (i) => (i / (n - 1) - H.centre[0]) * H.cote * E,
    Z = (j) => (j / (n - 1) - H.centre[1]) * H.cote * E,
    pas = (H.cote / (n - 1)) * E,
    A = (i, j) => alt[Math.max(0, Math.min(n - 1, j)) * n + Math.max(0, Math.min(n - 1, i))],
    y = (i, j) => {
      const x = X(i),
        z = Z(j),
        R = Math.max(Math.abs(x), Math.abs(z)),
        k = lisseEntre(47, 96, R),
        proche = KAMI.hauteur(x, z) - (R < 52 ? 0.12 : 0);
      return (k < 1 ? proche * (1 - k) : 0) + (A(i, j) - H.altitude) * E * k;
    };
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = X(i),
        z = Z(j);
      if (Math.max(Math.abs(x), Math.abs(z)) < 47) continue;
      const a = y(i - 1, j) - y(i + 1, j),
        b = y(i, j - 1) - y(i, j + 1),
        L = Math.hypot(a, 2 * pas, b);
      dedans[j * n + i] = pos.length / 3;
      (pos.push(x, y(i, j), z), nor.push(a / L, (2 * pas) / L, b / L), vrai.push(A(i, j)));
    }
  for (let j = 0; j < n - 1; j++)
    for (let i = 0; i < n - 1; i++) {
      const [a, b, c, d] = [dedans[j * n + i], dedans[j * n + i + 1], dedans[(j + 1) * n + i], dedans[(j + 1) * n + i + 1]];
      (a >= 0 && c >= 0 && d >= 0 && ind.push(a, c, d), a >= 0 && b >= 0 && d >= 0 && ind.push(a, d, b));
    }
  const g = new Pn();
  (g.setAttribute("position", new Yt(pos, 3)), g.setAttribute("normal", new Yt(nor, 3)), g.setAttribute("alt", new Yt(vrai, 1)), g.setIndex(ind));
  const m = new Ta({
    uniforms: { uBruit: { value: rD }, soleil: { value: new Ne(...KAMI_SOLEIL) }, brume: { value: new rn("#bcd3e6") } },
    vertexShader: "attribute float alt; varying float vA; varying vec3 vN, vP; varying float vD; void main() { vA = alt; vN = normal; vP = position; vec4 v = modelViewMatrix * vec4(position, 1.0); vD = length(v.xyz); gl_Position = projectionMatrix * v; }",
    fragmentShader: `varying float vA; varying vec3 vN, vP; varying float vD; uniform sampler2D uBruit; uniform vec3 soleil, brume;
      float net(float s, float v) { float w = max(fwidth(v), 0.002); return smoothstep(s - w, s + w, v); }
      void main() {
        vec3 N = normalize(vN); vec4 g1 = texture2D(uBruit, vP.xz * 0.012), g2 = texture2D(uBruit, vP.xz * 0.055 + 0.2), g3 = texture2D(uBruit, vec2(vP.x + vP.z, vP.y * 2.2) * 0.045), g4 = texture2D(uBruit, vP.xz * 0.21);
        float A = vA + 170.0 * (g1.r - 0.5) + 90.0 * (g2.g - 0.5), raide = 1.0 - N.y;
        vec3 sapin = vec3(0.17, 0.30, 0.22), or = vec3(0.86, 0.60, 0.19), roux = vec3(0.68, 0.33, 0.16), foret = mix(sapin, or, net(0.56, g2.r * 0.5 + g4.g * 0.5)); foret = mix(foret, roux, net(0.80, g2.b * 0.5 + g4.r * 0.5)); foret *= 0.86 + 0.28 * net(0.5, g4.b);
        vec3 lande = mix(vec3(0.60, 0.52, 0.26), vec3(0.44, 0.44, 0.27), net(0.5, g2.a));
        vec3 roche = mix(vec3(0.56, 0.55, 0.57), vec3(0.43, 0.43, 0.48), net(0.52, g3.r * 0.6 + g2.r * 0.4)); roche = mix(roche, vec3(0.67, 0.65, 0.63), net(0.78, g3.g * 0.6 + g4.a * 0.4));
        vec3 c = mix(foret, lande, net(2230.0, A)); c = mix(c, roche, max(net(2480.0, A), net(0.36, raide + 0.10 * (g2.r - 0.5)) * step(1650.0, A)));
        float neige = net(0.0, (A - 2700.0) / 420.0 - raide * 1.25 + 0.55 * (g3.b - 0.5) + 0.30 * (g2.g - 0.5)); c = mix(c, vec3(0.95, 0.97, 1.0), neige);
        float l = dot(N, soleil) + 0.10 * (g2.r - 0.5) + 0.05 * (g4.r - 0.5);
        float ombre = net(0.30, l) * 0.42 + net(0.62, l) * 0.20 + 0.52; vec3 teinte = mix(vec3(0.78, 0.86, 1.10), vec3(1.06, 1.02, 0.95), clamp((ombre - 0.52) / 0.62, 0.0, 1.0));
        c *= ombre * teinte; c = pow(c, vec3(1.7));
        float voile = 1.0 - exp(-max(0.0, vD - 45.0) * 0.0034); voile = min(0.80, voile * mix(1.12, 0.80, smoothstep(0.0, 90.0, vP.y)));
        gl_FragColor = vec4(mix(c, brume, voile), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const o = new Zt(g, m);
  o.frustumCulled = false;
  return o;
}
function cielKami() {
  const o = new Zt(
    new _i(780, 40, 24),
    new Ta({
      side: Kr,
      depthWrite: false,
      uniforms: { uBruit: { value: rD }, uT: { value: 0 }, soleil: { value: new Ne(...KAMI_SOLEIL) } },
      vertexShader: "varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `varying vec3 d; uniform sampler2D uBruit; uniform float uT; uniform vec3 soleil;
        float net(float s, float v, float w) { return smoothstep(s - w, s + w, v); }
        void main() {
          vec3 v = normalize(d); float h = max(v.y, 0.0);
          vec3 c = mix(vec3(0.60, 0.78, 0.90), vec3(0.16, 0.42, 0.74), pow(smoothstep(0.0, 0.75, h), 0.7));
          vec2 p = v.xz / (h + 0.16); vec4 a = texture2D(uBruit, p * 0.045 + uT * 0.0006), b = texture2D(uBruit, p * 0.13 + 0.4 + uT * 0.0010), e = texture2D(uBruit, p * 0.38);
          float n = a.r * 0.58 + b.g * 0.29 + e.b * 0.13, voile = smoothstep(0.05, 0.22, h);
          c = mix(c, vec3(0.80, 0.89, 0.95), net(0.640, n, 0.02) * voile * 0.85); c = mix(c, vec3(0.97, 0.98, 0.99), net(0.690, n, 0.015) * voile);
          float s = max(dot(v, soleil), 0.0); c += vec3(0.30, 0.26, 0.18) * pow(s, 24.0); c = mix(c, vec3(1.0, 0.99, 0.94), smoothstep(0.9988, 0.9992, s));
          gl_FragColor = vec4(c * c, 1.0);
          #include <colorspace_fragment>
        }`,
    }),
  );
  ((o.renderOrder = -10), (o.frustumCulled = false));
  return o;
}
// ── Les arbres ───────────────────────────────────────────────────────────────
var CONIFERES = {
  meleze: { tons: ["#ffd96a", "#f0b437", "#d98f24", "#b06a1f", "#7c4a1c"], pente: 0.05, large: 1.75, serre: 0.8 },
  sapin: { tons: ["#8fb45e", "#5f8f4c", "#3f6f43", "#2c5439", "#1f3e2f"], pente: -0.32, large: 1.9, serre: 1 },
};
// un rameau : une tige et ses folioles, posé à plat, retombant au bout
var geoRameau = null;
function rameau() {
  if (geoRameau) return geoRameau;
  const p = [],
    n = [],
    N = 7;
  for (let k = 0; k < N; k++) {
    const u = k / N,
      v = (k + 1.25) / N,
      L = 0.34 * (1 - u * 0.72) + 0.05,
      y = (t) => -0.16 * t * t;
    for (const s of [-1, 1]) {
      const a = [0, y(u), u],
        b = [s * L, y(u) - 0.07 * L - 0.02, Math.min(1.06, u + 0.17)],
        c = [0, y(v), Math.min(1.1, v)];
      p.push(...(s > 0 ? [...a, ...c, ...b] : [...a, ...b, ...c]));
      for (let q = 0; q < 3; q++) n.push(s * 0.25, 0.95, 0.15);
    }
  }
  geoRameau = new Pn();
  (geoRameau.setAttribute("position", new Yt(p, 3)), geoRameau.setAttribute("normal", new Yt(n, 3)));
  return geoRameau;
}
function foretKami(arbres, densite) {
  const o = new br(),
    T = [],
    f = new Fr(),
    c = new rn(),
    S = KAMI_SOLEIL;
  for (const a of arbres) {
    const e = Si(a.graine),
      E = CONIFERES[a.essence],
      H = a.haut * 1.12,
      bas = a.hauteur * 0.78,
      N = Math.round((a.essence === "sapin" ? 210 : 170) * densite * E.serre);
    for (let k = 0; k < N; k++) {
      const u = Math.pow((k + 0.5) / N, 0.8), // 0 en bas, 1 à la cime
        t = k * 2.39996 + e() * 0.7,
        R = (E.large * Math.pow(1 - u, 0.72) + 0.16) * a.taille * (0.78 + 0.4 * e()),
        d = [Math.sin(t), 0, Math.cos(t)],
        l = 0.62 * (d[0] * S[0] + d[2] * S[2]) + 0.5 * u - 0.2 + (e() - 0.5) * 0.5,
        ton = l > 0.55 ? 0 : l > 0.22 ? 1 : l > -0.12 ? 2 : l > -0.42 ? 3 : 4;
      T.push([a.x, a.y + bas + (H - bas) * u, a.z, t, E.pente + (e() - 0.5) * 0.25 + u * 0.35, R, E.tons[ton], 0.8 + 0.5 * e()]);
    }
  }
  const m = new po(rameau(), new Gn({ side: rr }), T.length);
  T.forEach(([x, y, z, t, i, R, ton, l], k) => {
    (f.position.set(x, y, z), (f.rotation.order = "YXZ"), f.rotation.set(-i, t, 0), f.scale.set(R * l, R, R), f.updateMatrix(), m.setMatrixAt(k, f.matrix), m.setColorAt(k, c.set(ton)));
  });
  ((m.castShadow = true), (m.frustumCulled = false), o.add(m));
  return o;
}
// la forêt qui ferme la clairière, plus simple : des cônes dentelés
function lisiere(densite) {
  const o = new br(),
    e = Si(777),
    pose = { meleze: [], sapin: [] };
  for (let k = 0; k < 2600 * densite; k++) {
    const x = (e() * 2 - 1) * 150,
      z = (e() * 2 - 1) * 150,
      R = Math.max(Math.abs(x), Math.abs(z));
    if (R < 47 || e() > 1.35 - R / 130 || Math.abs(z - KAMI.lit(x)) < KAMI.largeur(x) + 1.5 + 0.02 * R) continue;
    pose[e() < 0.55 ? "meleze" : "sapin"].push([x, z, (0.85 + 0.6 * e()) * (1 - 0.0035 * (R - 47)), e() * 6.28, e()]);
  }
  const etages = (n, large) => {
    const p = [],
      nr = [],
      B = 9;
    for (let s = 0; s < n; s++) {
      const y0 = 2.1 + (s * 7.4) / n,
        r = large * (1 - (s / n) * 0.78),
        y1 = y0 + (7.4 / n) * 1.9;
      for (let b = 0; b < B; b++) {
        const a = ((b + s * 0.4) / B) * 6.283,
          c = ((b + 1 + s * 0.4) / B) * 6.283,
          m = (a + c) / 2,
          q = r * (b % 2 ? 1 : 0.8);
        p.push(0, y1, 0, Math.sin(a) * r * 0.62, y0 + 0.32, Math.cos(a) * r * 0.62, Math.sin(m) * q, y0, Math.cos(m) * q, 0, y1, 0, Math.sin(m) * q, y0, Math.cos(m) * q, Math.sin(c) * r * 0.62, y0 + 0.32, Math.cos(c) * r * 0.62);
        for (let v = 0; v < 6; v++) nr.push(Math.sin(m) * 0.86, 0.5, Math.cos(m) * 0.86);
      }
    }
    const g = new Pn();
    return (g.setAttribute("position", new Yt(p, 3)), g.setAttribute("normal", new Yt(nr, 3)), g);
  };
  const f = new Fr(),
    c = new rn(),
    sol = (x, z) => {
      const R = Math.max(Math.abs(x), Math.abs(z)),
        k = lisseEntre(47, 96, R),
        i = Math.round((x / (HOTAKA.cote * 0.06) + HOTAKA.centre[0]) * (HOTAKA.n - 1)),
        j = Math.round((z / (HOTAKA.cote * 0.06) + HOTAKA.centre[1]) * (HOTAKA.n - 1)),
        t = HOTAKA.altitudes?.[j * HOTAKA.n + i] ?? HOTAKA.altitude;
      return KAMI.hauteur(x, z) * (1 - k) + (t - HOTAKA.altitude) * 0.06 * k;
    },
    troncs = new po(new Zo(0.14, 0.28, 3.4, 6).translate(0, 1.5, 0), new $s({ color: "#4a362c", gradientMap: lh }), pose.meleze.length + pose.sapin.length);
  let t = 0;
  for (const [nom, L] of Object.entries(pose)) {
    const m = new po(etages(nom === "sapin" ? 6 : 5, nom === "sapin" ? 1.75 : 1.55), new $s({ gradientMap: lh, side: rr }), L.length),
      tons = nom === "sapin" ? ["#3e6a45", "#2f5740", "#4c7a49"] : ["#e2a63a", "#cf8a2c", "#efc052", "#b8742a"];
    L.forEach(([x, z, s, a, h], k) => {
      (f.position.set(x, sol(x, z) - 0.15, z), f.rotation.set(0, a, 0), f.scale.set(s, s * (0.95 + 0.35 * h), s), f.updateMatrix());
      (m.setMatrixAt(k, f.matrix), m.setColorAt(k, c.set(tons[Math.floor(h * tons.length)])), troncs.setMatrixAt(t++, f.matrix));
    });
    ((m.frustumCulled = false), o.add(m));
  }
  ((troncs.frustumCulled = false), o.add(troncs));
  return o;
}
// ── Les pièces solides, telles qu'on les voit ────────────────────────────────
function geoFalaise(s) {
  const [a, b, c] = s.forme.t.map((x) => x * 2),
    g = new xc(a, b, c, Math.ceil(a / 0.75), Math.ceil(b / 0.75), Math.ceil(c / 0.75)).toNonIndexed(),
    p = g.attributes.position,
    k = s.graine % 1000;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      n = (f, q) => bruitDoux(x * f + z * 1.7 * f + k, y * f * 0.8 + q, k + q),
      bord = lisseEntre(b / 2 - 0.9, b / 2, y),
      e = 0.07 * n(0.8, 1) + 0.05 * n(1.9, 2) - 0.02,
      L = Math.hypot(x / a, z / c) || 1;
    // les faces restent près du vrai mur : on doit pouvoir y poser le pied
    p.setXYZ(i, x + (x / a / L) * e * 1.4 - x * 0.05 * bord, y + (bord > 0.5 ? 0.35 * n(0.45, 5) : 0), z + (z / c / L) * e * 1.4 - z * 0.05 * bord);
  }
  g.computeVertexNormals();
  return _r(g);
}
function pontKami() {
  const e = Si(33),
    P = KAMI.pont,
    z0 = KAMI.lit(P.x),
    bois = [],
    sombre = [],
    fil = [],
    n = 74,
    L = (P.demiL * 2) / n;
  for (let k = 0; k < n; k++) bois.push(hr(P.large * 2 + 0.1 * (e() - 0.5), 0.075, L - 0.016, 0.012, 0.86 + 0.26 * e()).translate(P.x + 0.03 * (e() - 0.5), P.h - 0.037, z0 - P.demiL + L * (k + 0.5)));
  for (const c of [-1, 1]) {
    const x = P.x + c * (P.large + 0.02);
    (sombre.push(hr(0.14, 0.2, P.demiL * 2, 0.02).translate(P.x + c * 0.85, P.h - 0.17, z0)), bois.push(hr(0.1, 0.09, P.demiL * 2 - 0.3, 0.02).translate(x, P.h + 0.8, z0), hr(0.06, 0.06, P.demiL * 2 - 0.3, 0.015, 0.94).translate(x, P.h + 0.42, z0)));
    for (let k = 0; k <= 13; k++) bois.push(hr(0.09, 0.86, 0.09, 0.015, 0.95).translate(x, P.h + 0.42, z0 - P.demiL + 0.25 + (k * (P.demiL * 2 - 0.5)) / 13));
    const X = P.x + c * (P.large + 0.42),
      y = (z) => P.h + 1.05 + 4.9 * Math.pow((z - z0) / (P.demiL - 0.5), 2),
      pts = [];
    for (let k = 0; k <= 24; k++) {
      const z = z0 + (P.demiL - 0.5) * (k / 12 - 1);
      pts.push(new Ne(X, y(z), z));
      k > 0 && k < 24 && k % 2 === 0 && fil.push(new Zo(0.012, 0.012, y(z) - P.h + 0.1, 5).translate(X, (y(z) + P.h - 0.1) / 2, z));
    }
    fil.push(new A_(new Vd(pts), 60, 0.035, 6));
    for (const s of [-1, 1]) {
      const z = z0 + s * (P.demiL - 0.5);
      (sombre.push(new Zo(0.21, 0.25, 7.4, 14).translate(X, 3.3, z), new Zo(0.3, 0.3, 0.14, 14).translate(X, 7.05, z)), fil.push(new A_(new Vd([new Ne(X, 6.6, z), new Ne(X, 3, z + s * 3), new Ne(X, -0.2, z + s * 5.4)]), 12, 0.035, 6)));
    }
  }
  for (const s of [-1, 1]) sombre.push(hr(P.large * 2 + 1.5, 0.3, 0.26, 0.03).translate(P.x, 6.4, z0 + s * (P.demiL - 0.5)), hr(P.large * 2 + 1.1, 0.2, 0.2, 0.03).translate(P.x, 5.6, z0 + s * (P.demiL - 0.5)));
  return { bois, sombre, fil };
}
function KamiD(scene, arene, { densite = 1 } = {}) {
  const o = new br(),
    sol = arene.hauteurSol,
    M = {
      falaise: matierePeinte("falaise", {
        couleur: `
          vec3 N = normalize(vMN); vec2 p = abs(N.x) > abs(N.z) ? vMP.zy : vMP.xy; if (abs(N.y) > 0.75) p = vMP.xz;
          vec4 a = texture2D(uBruit, p * vec2(0.07, 0.11)), b = texture2D(uBruit, p * vec2(0.23, 0.38) + 0.4), d = texture2D(uBruit, p * 0.9 + 0.1);
          float strate = p.y * 1.15 + 1.5 * a.r + 0.45 * b.g + 0.12 * p.x, pli = fract(strate), rang = floor(strate);
          vec3 c = mix(vec3(0.60, 0.605, 0.60), vec3(0.50, 0.515, 0.53), step(0.5, hasard2(vec2(rang, 3.0)).x));
          c = mix(c, vec3(0.685, 0.675, 0.645), net(0.60, b.r * 0.6 + a.b * 0.4)); c *= mix(1.0, 0.84, net(0.60, d.g * 0.5 + b.b * 0.5));
          float w = fwidth(strate) + 0.012; c *= mix(0.55, 1.0, smoothstep(0.0, w + 0.030 * b.a, min(pli, 1.0 - pli)));
          float bloc = p.x * 0.62 + 1.4 * b.a + 5.0 * hasard2(vec2(rang, 9.0)).x, fb = fract(bloc); c *= mix(0.60, 1.0, smoothstep(0.0, fwidth(bloc) + 0.022, min(fb, 1.0 - fb)));
          c = mix(c, vec3(0.80, 0.79, 0.755), net(0.80, 1.0 - pli) * 0.55 * step(0.45, b.g));
          float haut = net(0.62, N.y + 0.25 * (b.r - 0.5)), coule = net(0.80, a.a * 0.45 + b.g * 0.55) * 0.8; c = mix(c, mix(vec3(0.47, 0.56, 0.27), vec3(0.37, 0.47, 0.24), net(0.5, d.r)), max(haut, coule));
          diffuseColor.rgb = c * c;`,
      }),
      roche: Xr({ base: "#8d918f", clair: "#a8aaa3", sombre: "#6f7678", parts: [0.3, 0.32, 0.42, 0.06], echelle: 1.5, mousse: "#7d9444", mousse2: "#5d7a3c" }),
      bois: Xr({ base: "#b08a5e", clair: "#c6a273", sombre: "#8f6c47", parts: [0.3, 0.3, 0, 0], echelle: 2.4 }),
      sombre: Xr({ base: "#6e4a35", clair: "#835b41", sombre: "#54382a", parts: [0.3, 0.3, 0, 0], echelle: 1.8 }),
      fil: Xr({ base: "#59606a", clair: "#6d7580", sombre: "#474d56", parts: [0.2, 0.2, 0, 0] }),
      ecorce: ky(),
    },
    G = { falaise: [], roche: [], bois: [], sombre: [], fil: [], ecorce: [] },
    e = Si(4),
    q = new Cr(),
    m4 = new dn(),
    un = new Ne(1, 1, 1),
    poser = (g, s) => g.applyMatrix4(m4.compose(new Ne(...s.pos), q.set(...s.rot), un));
  for (const s of arene.solides) {
    if (s.invisible) continue;
    if (s.piece === "paroi") G.falaise.push(poser(geoFalaise(s), s));
    else if (s.piece === "rocher" || s.piece === "gue") G.roche.push(poser(_r(new yp(s.forme.points.map((p) => new Ne(...p)))), s));
    else if (s.piece === "tronc") for (const x of zy.tronc(s, e)) G.ecorce.push(poser(x.geo, s));
    else if (s.piece === "troncCouche") G.ecorce.push(poser(_r(new Zo(s.forme.r, s.forme.r * 1.05, s.forme.h * 2, 12, 3)), s));
    else if (s.piece === "marchePont") G.bois.push(poser(hr(...s.forme.t.map((x) => x * 2), 0.02, 0.9 + 0.15 * e()), s));
  }
  const p = pontKami();
  (G.bois.push(...p.bois), G.sombre.push(...p.sombre), G.fil.push(...p.fil));
  const encre = Lc();
  for (const [nom, L] of Object.entries(G)) {
    if (!L.length) continue;
    const g = Ir(L),
      x = new Zt(g, M[nom]);
    ((x.castShadow = x.receiveShadow = true), o.add(x), nom !== "fil" && o.add(new Zt(Ic(g), encre)));
  }
  const eau = eauDe(rubanEau()),
    monts = montagnes(),
    ciel = cielKami();
  o.add(ciel, monts, solKami(arene), eau.objet, foretKami(arene.arbres, densite), lisiere(densite), semisKami(arene, densite));
  const feuilles = aiguillesQuiTombent(arene);
  o.add(feuilles.objet);
  scene.add(o);
  void sol;
  return {
    objet: o,
    animer(t) {
      (eau.animer(t), feuilles.animer(t), (ciel.material.uniforms.uT.value = t));
    },
  };
}
// herbes, cailloux : ce qui pousse et ce qui traîne
function semisKami(arene, densite) {
  const o = new br(),
    e = Si(91),
    f = new Fr(),
    c = new rn(),
    semer = (geo, mat, N, place, ombre = false) => {
      const m = new po(geo, mat, N);
      let k = 0;
      for (let t = 0; k < N && t < N * 7; t++) {
        const x = (e() * 2 - 1) * 44.5,
          z = (e() * 2 - 1) * 44.5,
          d = Math.abs(z - KAMI.lit(x)) - KAMI.largeur(x);
        if (!place(x, z, d)) continue;
        (f.position.set(x, arene.relief.lire(x, z), z), f.updateMatrix(), m.setMatrixAt(k, f.matrix), m.setColorAt(k, c), k++);
      }
      ((m.count = k), (m.frustumCulled = false), (m.receiveShadow = true), (m.castShadow = ombre), o.add(m));
      return m;
    },
    brins = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * 6.283 + 0.4,
      h = 0.2 + 0.13 * ((k * 5) % 7) / 7,
      C = Math.cos(a),
      S = Math.sin(a),
      w = 0.011;
    brins.push(C * 0.025 - S * w, 0, S * 0.025 + C * w, C * 0.025 + S * w, 0, S * 0.025 - C * w, C * h * 0.55, h, S * h * 0.55);
  }
  const herbe = new Pn();
  (herbe.setAttribute("position", new Yt(brins, 3)), herbe.setAttribute("normal", new Yt(brins.flatMap((_, k) => (k % 3 ? [] : [0, 1, 0])), 3)));
  semer(herbe, new $s({ side: rr, gradientMap: lh }), Math.round(6500 * densite), (x, z, d) => {
    const n = bruitDoux(x / 5, z / 5, 21);
    if (e() > lisseEntre(1.8, 6, d + n * 1.6) * (z > KAMI.lit(x) ? 0.3 + 0.7 * lisseEntre(6, 20, Math.hypot(x, z) + n * 5) : 1)) return false;
    (f.rotation.set(0, e() * 6.28, 0), f.scale.setScalar(0.7 + 1.1 * e()), c.set(["#9db24a", "#7f9f3f", "#c3bd58", "#d8b84f"][Math.floor(e() * 4)]));
    return true;
  });
  const caillou = Ic(_r(new Ws(0.07, 0).scale(1.25, 0.6, 1))),
    cailloux = semer(caillou, Xr({ base: "#ffffff", clair: "#ffffff", sombre: "#d8d4cc", parts: [0, 0.3, 0, 0] }), Math.round(1500 * densite), (x, z, d) => {
      if (d < -1.4 || d > 7 || e() > 1 - Math.max(0, d) / 8) return false;
      (f.rotation.set(e() * 0.5, e() * 6.28, e() * 0.5), f.scale.setScalar(0.5 + 1.9 * Math.pow(e(), 3)), c.set(["#b9b4a8", "#9aa0a0", "#cfc8ba", "#8b8f92"][Math.floor(e() * 4)]));
      return true;
    }, true),
    bord = new po(caillou, Lc(), cailloux.count);
  ((bord.instanceMatrix = cailloux.instanceMatrix), (bord.frustumCulled = false), o.add(bord));
  return o;
}
function aiguillesQuiTombent(arene, n = 70) {
  const e = Si(8),
    or = arene.arbres.filter((a) => a.essence === "meleze"),
    g = new Aa(0.05, 0.018),
    m = new po(g, new Gn({ side: rr }), n),
    f = new Fr(),
    c = new rn(),
    L = Array.from({ length: n }, () => {
      const a = or[Math.floor(e() * or.length)];
      return { x: a.x + (e() - 0.5) * 9, z: a.z + (e() - 0.5) * 9, y: a.y, h: 5 + 4 * e(), p: e() * 100, v: 0.5 + 0.35 * e() };
    });
  (L.forEach((_, k) => m.setColorAt(k, c.set(["#ffd45c", "#f0b03a", "#d9902c"][k % 3]))), (m.frustumCulled = false));
  return {
    objet: m,
    animer(t) {
      L.forEach((l, k) => {
        const d = (t * l.v + l.p) % l.h;
        (f.position.set(l.x + Math.sin(t * 0.7 + l.p) * 0.6 + d * 0.5, l.y + Math.max(0.03, l.h - d), l.z + Math.cos(t * 0.5 + l.p) * 0.5), f.rotation.set(t * 2 + l.p, t + l.p, 0), f.updateMatrix(), m.setMatrixAt(k, f.matrix));
      });
      m.instanceMatrix.needsUpdate = true;
    },
  };
}
Vy.kamikochi = {
  fond: "#bcd3e6",
  brume: [70, 330],
  ciel: "#dbe9fb",
  terre: "#a79f86",
  ambiante: 1.55,
  soleil: "#fff0d2",
  force: 2.7,
  de: KAMI_SOLEIL.map((x) => x * 40),
  ombre: 21,
  carte: 4096,
};
// Le bassin de la salle : un rectangle d'eau calme
function bassinSalle() {
  const B = BASSIN,
    N = 24,
    pos = [],
    co = [],
    ind = [];
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = B.x0 + ((B.x1 - B.x0) * i) / N,
        z = B.z0 + ((B.z1 - B.z0) * j) / N,
        bord = i === 0 || j === 0 || j === N;
      (pos.push(x, B.eau, z), co.push(x, z, bord ? 0.3 : B.eau - BASSIN.hauteur(x, z)));
      if (i < N && j < N) {
        const a = j * (N + 1) + i;
        ind.push(a, a + N + 1, a + N + 2, a, a + N + 2, a + 1);
      }
    }
  const g = new Pn();
  (g.setAttribute("position", new Yt(pos, 3)), g.setAttribute("cours", new Yt(co, 3)), g.setIndex(ind), g.computeVertexNormals());
  return eauDe(g, { vitesse: 0.12, peu: [0.66, 0.86, 0.93], fond: [0.2, 0.52, 0.72], opaque: 0.8 });
}
