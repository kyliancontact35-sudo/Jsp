var hm = "187",
  Jl = { LEFT: 0, MIDDLE: 1, RIGHT: 2, ROTATE: 0, DOLLY: 1, PAN: 2 },
  Ql = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 },
  jA = 0,
  GM = 1,
  GA = 2,
  ku = 1,
  qA = 2,
  ju = 3,
  va = 0,
  Kr = 1,
  rr = 2,
  Kl = 0,
  Gu = 1,
  qM = 2,
  VM = 3,
  HM = 4,
  VA = 5,
  ec = 100,
  HA = 101,
  XA = 102,
  WA = 103,
  $A = 104,
  YA = 200,
  ZA = 201,
  JA = 202,
  QA = 203,
  XM = 204,
  WM = 205,
  KA = 206,
  eT = 207,
  tT = 208,
  nT = 209,
  rT = 210,
  iT = 211,
  sT = 212,
  aT = 213,
  oT = 214,
  mm = 0,
  vm = 1,
  gm = 2,
  qu = 3,
  bm = 4,
  Mm = 5,
  Qf = 6,
  _m = 7,
  $M = 0,
  lT = 1,
  cT = 2,
  ga = 0,
  YM = 1,
  ZM = 2,
  JM = 3,
  QM = 4,
  KM = 5,
  e2 = 6,
  t2 = 7,
  n2 = "attached",
  uT = "detached",
  r2 = 300,
  tc = 301,
  Vu = 302,
  ym = 303,
  xm = 304,
  Go = 1e3,
  ba = 1001,
  Sm = 1002,
  Ur = 1003,
  pT = 1004,
  Kf = 1005,
  ui = 1006,
  Em = 1007,
  Ma = 1008,
  Yi = 1009,
  i2 = 1010,
  s2 = 1011,
  Hu = 1012,
  wm = 1013,
  Gs = 1014,
  us = 1015,
  qs = 1016,
  Am = 1017,
  Tm = 1018,
  nc = 1020,
  a2 = 35902,
  o2 = 35899,
  l2 = 1021,
  c2 = 1022,
  xs = 1023,
  Ka = 1026,
  eo = 1027,
  Pm = 1028,
  Rm = 1029,
  qo = 1030,
  Cm = 1031,
  Lm = 1033,
  ed = 33776,
  td = 33777,
  nd = 33778,
  rd = 33779,
  Im = 35840,
  Dm = 35841,
  Nm = 35842,
  Om = 35843,
  Um = 36196,
  Fm = 37492,
  zm = 37496,
  Bm = 37488,
  km = 37489,
  id = 37490,
  jm = 37491,
  Gm = 37808,
  qm = 37809,
  Vm = 37810,
  Hm = 37811,
  Xm = 37812,
  Wm = 37813,
  $m = 37814,
  Ym = 37815,
  Zm = 37816,
  Jm = 37817,
  Qm = 37818,
  Km = 37819,
  ev = 37820,
  tv = 37821,
  nv = 36492,
  rv = 36494,
  iv = 36495,
  sv = 36283,
  av = 36284,
  sd = 36285,
  ov = 36286,
  ad = 2300,
  lv = 2301,
  cv = 2302,
  u2 = 2303,
  p2 = 2400,
  f2 = 2401,
  d2 = 2402,
  fT = 3200,
  uv = 0,
  dT = 1,
  to = "",
  ei = "srgb",
  od = "srgb-linear",
  ld = "linear",
  Xn = "srgb",
  pv = 7680,
  hT = 519,
  mT = 512,
  vT = 513,
  gT = 514,
  h2 = 515,
  bT = 516,
  MT = 517,
  m2 = 518,
  v2 = 519,
  g2 = 35044,
  cd = 35048,
  b2 = "300 es",
  Ss = 2e3,
  Xu = 2001;
function _T(e) {
  for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
  return !1;
}
function yT(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function ud(e) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
function xT() {
  const e = ud("canvas");
  return ((e.style.display = "block"), e);
}
var M2 = {},
  rc = null;
function pd(...e) {
  const t = "THREE." + e.shift();
  rc ? rc("log", t, ...e) : console.log(t, ...e);
}
function _2(e) {
  const t = e[0];
  if (typeof t == "string" && t.startsWith("TSL:")) {
    const n = e[1];
    n && n.isStackTrace
      ? (e[0] += " " + n.getLocation())
      : (e[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.');
  }
  return e;
}
function Kt(...e) {
  e = _2(e);
  const t = "THREE." + e.shift();
  if (rc) rc("warn", t, ...e);
  else {
    const n = e[0];
    n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
  }
}
function cn(...e) {
  e = _2(e);
  const t = "THREE." + e.shift();
  if (rc) rc("error", t, ...e);
  else {
    const n = e[0];
    n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
  }
}
function fd(...e) {
  const t = e.join(" ");
  t in M2 || ((M2[t] = !0), Kt(...e));
}
function ST(e, t, n) {
  return new Promise(function (r, i) {
    function s() {
      switch (e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case e.WAIT_FAILED:
          i();
          break;
        case e.TIMEOUT_EXPIRED:
          setTimeout(s, n);
          break;
        default:
          r();
      }
    }
    setTimeout(s, n);
  });
}
var ET = { [mm]: mm, [gm]: Qf, [bm]: bm, [qu]: Mm, [vm]: vm, [Qf]: gm, [_m]: _m, [Mm]: qu },
  no = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      const n = this._listeners;
      (n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t));
    }
    hasEventListener(e, t) {
      const n = this._listeners;
      return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      const n = this._listeners;
      if (n === void 0) return;
      const r = n[e];
      if (r !== void 0) {
        const i = r.indexOf(t);
        i !== -1 && r.splice(i, 1);
      }
    }
    dispatchEvent(e) {
      const t = this._listeners;
      if (t === void 0) return;
      const n = t[e.type];
      if (n !== void 0) {
        e.target = this;
        const r = n.slice(0);
        for (let i = 0, s = r.length; i < s; i++) r[i].call(this, e);
        e.target = null;
      }
    }
  },
  bi = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff",
  ],
  y2 = 1234567,
  ic = Math.PI / 180,
  Wu = 180 / Math.PI;
function Vs() {
  const e = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0,
    r = (Math.random() * 4294967295) | 0;
  return (
    bi[e & 255] +
    bi[(e >> 8) & 255] +
    bi[(e >> 16) & 255] +
    bi[(e >> 24) & 255] +
    "-" +
    bi[t & 255] +
    bi[(t >> 8) & 255] +
    "-" +
    bi[((t >> 16) & 15) | 64] +
    bi[(t >> 24) & 255] +
    "-" +
    bi[(n & 63) | 128] +
    bi[(n >> 8) & 255] +
    "-" +
    bi[(n >> 16) & 255] +
    bi[(n >> 24) & 255] +
    bi[r & 255] +
    bi[(r >> 8) & 255] +
    bi[(r >> 16) & 255] +
    bi[(r >> 24) & 255]
  ).toLowerCase();
}
function pn(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function fv(e, t) {
  return ((e % t) + t) % t;
}
function wT(e, t, n, r, i) {
  return r + ((e - t) * (i - r)) / (n - t);
}
function AT(e, t, n) {
  return e !== t ? (n - e) / (t - e) : 0;
}
function $u(e, t, n) {
  return (1 - n) * e + n * t;
}
function TT(e, t, n, r) {
  return $u(e, t, 1 - Math.exp(-n * r));
}
function PT(e, t = 1) {
  return t - Math.abs(fv(e, t * 2) - t);
}
function RT(e, t, n) {
  return e <= t ? 0 : e >= n ? 1 : ((e = (e - t) / (n - t)), e * e * (3 - 2 * e));
}
function CT(e, t, n) {
  return e <= t ? 0 : e >= n ? 1 : ((e = (e - t) / (n - t)), e * e * e * (e * (e * 6 - 15) + 10));
}
function LT(e, t) {
  return e + Math.floor(Math.random() * (t - e + 1));
}
function IT(e, t) {
  return e + Math.random() * (t - e);
}
function DT(e) {
  return e * (0.5 - Math.random());
}
function NT(e) {
  e !== void 0 && (y2 = e);
  let t = (y2 += 1831565813);
  return ((t = Math.imul(t ^ (t >>> 15), t | 1)), (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
}
function OT(e) {
  return e * ic;
}
function UT(e) {
  return e * Wu;
}
function FT(e) {
  return e > 0 && Number.isInteger(e) && Pt(2, Math.round(Math.log2(e))) === e;
}
function zT(e) {
  return Math.pow(2, Math.ceil(Math.log(e) / Math.LN2));
}
function x2(e) {
  return Math.pow(2, Math.floor(Math.log(e) / Math.LN2));
}
function BT(e, t, n, r, i) {
  const s = Math.cos,
    a = Math.sin,
    o = s(n / 2),
    l = a(n / 2),
    u = s((t + r) / 2),
    f = a((t + r) / 2),
    p = s((t - r) / 2),
    d = a((t - r) / 2),
    c = s((r - t) / 2),
    h = a((r - t) / 2);
  switch (i) {
    case "XYX":
      e.set(o * f, l * p, l * d, o * u);
      break;
    case "YZY":
      e.set(l * d, o * f, l * p, o * u);
      break;
    case "ZXZ":
      e.set(l * p, l * d, o * f, o * u);
      break;
    case "XZX":
      e.set(o * f, l * h, l * c, o * u);
      break;
    case "YXY":
      e.set(l * c, o * f, l * h, o * u);
      break;
    case "ZYZ":
      e.set(l * h, l * c, o * f, o * u);
      break;
    default:
      Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function dd(e) {
  switch (e.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function dv(e, t) {
  if (t.constructor === Float32Array) return e;
  const n = dd(t);
  if (n === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(e / n, -1);
}
function hv(e, t) {
  if (t.constructor === Float32Array) return e;
  const n = dd(t);
  if (n === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(e * n);
}
var kT = {
    DEG2RAD: ic,
    RAD2DEG: Wu,
    generateUUID: Vs,
    clamp: pn,
    euclideanModulo: fv,
    mapLinear: wT,
    inverseLerp: AT,
    lerp: $u,
    damp: TT,
    pingpong: PT,
    smoothstep: RT,
    smootherstep: CT,
    randInt: LT,
    randFloat: IT,
    randFloatSpread: DT,
    seededRandom: NT,
    degToRad: OT,
    radToDeg: UT,
    isPowerOfTwo: FT,
    ceilPowerOfTwo: zT,
    floorPowerOfTwo: x2,
    setQuaternionFromProperEuler: BT,
    normalize: hv,
    denormalize: dv,
  },
  It = class {
    static {
      this.prototype.isVector2 = !0;
    }
    constructor(e = 0, t = 0) {
      ((this.x = e), (this.y = t));
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return ((this.x = e), (this.y = t), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), this);
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      const t = this.x,
        n = this.y,
        r = e.elements;
      return ((this.x = r[0] * t + r[3] * n + r[6]), (this.y = r[1] * t + r[4] * n + r[7]), this);
    }
    min(e) {
      return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), this);
    }
    max(e) {
      return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), this);
    }
    clamp(e, t) {
      return ((this.x = pn(this.x, e.x, t.x)), (this.y = pn(this.y, e.y, t.y)), this);
    }
    clampScalar(e, t) {
      return ((this.x = pn(this.x, e, t)), (this.y = pn(this.y, e, t)), this);
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(pn(n, e, t));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      const t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      const n = this.dot(e) / t;
      return Math.acos(pn(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      const t = this.x - e.x,
        n = this.y - e.y;
      return t * t + n * n;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), this);
    }
    lerpVectors(e, t, n) {
      return ((this.x = e.x + (t.x - e.x) * n), (this.y = e.y + (t.y - e.y) * n), this);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), this);
    }
    rotateAround(e, t) {
      const n = Math.cos(t),
        r = Math.sin(t),
        i = this.x - e.x,
        s = this.y - e.y;
      return ((this.x = i * n - s * r + e.x), (this.y = i * r + s * n + e.y), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y);
    }
  },
  Cr = class {
    constructor(e = 0, t = 0, n = 0, r = 1) {
      ((this.isQuaternion = !0), (this._x = e), (this._y = t), (this._z = n), (this._w = r));
    }
    static slerpFlat(e, t, n, r, i, s, a) {
      let o = n[r + 0],
        l = n[r + 1],
        u = n[r + 2],
        f = n[r + 3],
        p = i[s + 0],
        d = i[s + 1],
        c = i[s + 2],
        h = i[s + 3];
      if (f !== h || o !== p || l !== d || u !== c) {
        let g = o * p + l * d + u * c + f * h;
        g < 0 && ((p = -p), (d = -d), (c = -c), (h = -h), (g = -g));
        let b = 1 - a;
        if (g < 0.9995) {
          const M = Math.acos(g),
            y = Math.sin(M);
          ((b = Math.sin(b * M) / y), (a = Math.sin(a * M) / y), (o = o * b + p * a), (l = l * b + d * a), (u = u * b + c * a), (f = f * b + h * a));
        } else {
          ((o = o * b + p * a), (l = l * b + d * a), (u = u * b + c * a), (f = f * b + h * a));
          const M = 1 / Math.sqrt(o * o + l * l + u * u + f * f);
          ((o *= M), (l *= M), (u *= M), (f *= M));
        }
      }
      ((e[t] = o), (e[t + 1] = l), (e[t + 2] = u), (e[t + 3] = f));
    }
    static multiplyQuaternionsFlat(e, t, n, r, i, s) {
      const a = n[r],
        o = n[r + 1],
        l = n[r + 2],
        u = n[r + 3],
        f = i[s],
        p = i[s + 1],
        d = i[s + 2],
        c = i[s + 3];
      return (
        (e[t] = a * c + u * f + o * d - l * p),
        (e[t + 1] = o * c + u * p + l * f - a * d),
        (e[t + 2] = l * c + u * d + a * p - o * f),
        (e[t + 3] = u * c - a * f - o * p - l * d),
        e
      );
    }
    get x() {
      return this._x;
    }
    set x(e) {
      ((this._x = e), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(e) {
      ((this._y = e), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(e) {
      ((this._z = e), this._onChangeCallback());
    }
    get w() {
      return this._w;
    }
    set w(e) {
      ((this._w = e), this._onChangeCallback());
    }
    set(e, t, n, r) {
      return ((this._x = e), (this._y = t), (this._z = n), (this._w = r), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return ((this._x = e.x), (this._y = e.y), (this._z = e.z), (this._w = e.w), this._onChangeCallback(), this);
    }
    setFromEuler(e, t = !0) {
      const n = e._x,
        r = e._y,
        i = e._z,
        s = e._order,
        a = Math.cos,
        o = Math.sin,
        l = a(n / 2),
        u = a(r / 2),
        f = a(i / 2),
        p = o(n / 2),
        d = o(r / 2),
        c = o(i / 2);
      switch (s) {
        case "XYZ":
          ((this._x = p * u * f + l * d * c),
            (this._y = l * d * f - p * u * c),
            (this._z = l * u * c + p * d * f),
            (this._w = l * u * f - p * d * c));
          break;
        case "YXZ":
          ((this._x = p * u * f + l * d * c),
            (this._y = l * d * f - p * u * c),
            (this._z = l * u * c - p * d * f),
            (this._w = l * u * f + p * d * c));
          break;
        case "ZXY":
          ((this._x = p * u * f - l * d * c),
            (this._y = l * d * f + p * u * c),
            (this._z = l * u * c + p * d * f),
            (this._w = l * u * f - p * d * c));
          break;
        case "ZYX":
          ((this._x = p * u * f - l * d * c),
            (this._y = l * d * f + p * u * c),
            (this._z = l * u * c - p * d * f),
            (this._w = l * u * f + p * d * c));
          break;
        case "YZX":
          ((this._x = p * u * f + l * d * c),
            (this._y = l * d * f + p * u * c),
            (this._z = l * u * c - p * d * f),
            (this._w = l * u * f - p * d * c));
          break;
        case "XZY":
          ((this._x = p * u * f - l * d * c),
            (this._y = l * d * f - p * u * c),
            (this._z = l * u * c + p * d * f),
            (this._w = l * u * f + p * d * c));
          break;
        default:
          Kt("Quaternion: .setFromEuler() encountered an unknown order: " + s);
      }
      return (t === !0 && this._onChangeCallback(), this);
    }
    setFromAxisAngle(e, t) {
      const n = t / 2,
        r = Math.sin(n);
      return ((this._x = e.x * r), (this._y = e.y * r), (this._z = e.z * r), (this._w = Math.cos(n)), this._onChangeCallback(), this);
    }
    setFromRotationMatrix(e) {
      const t = e.elements,
        n = t[0],
        r = t[4],
        i = t[8],
        s = t[1],
        a = t[5],
        o = t[9],
        l = t[2],
        u = t[6],
        f = t[10],
        p = n + a + f;
      if (p > 0) {
        const d = 0.5 / Math.sqrt(p + 1);
        ((this._w = 0.25 / d), (this._x = (u - o) * d), (this._y = (i - l) * d), (this._z = (s - r) * d));
      } else if (n > a && n > f) {
        const d = 2 * Math.sqrt(1 + n - a - f);
        ((this._w = (u - o) / d), (this._x = 0.25 * d), (this._y = (r + s) / d), (this._z = (i + l) / d));
      } else if (a > f) {
        const d = 2 * Math.sqrt(1 + a - n - f);
        ((this._w = (i - l) / d), (this._x = (r + s) / d), (this._y = 0.25 * d), (this._z = (o + u) / d));
      } else {
        const d = 2 * Math.sqrt(1 + f - n - a);
        ((this._w = (s - r) / d), (this._x = (i + l) / d), (this._y = (o + u) / d), (this._z = 0.25 * d));
      }
      return (this._onChangeCallback(), this);
    }
    setFromUnitVectors(e, t) {
      let n = e.dot(t) + 1;
      return (
        n < 1e-8
          ? ((n = 0),
            Math.abs(e.x) > Math.abs(e.z)
              ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = n))
              : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = n)))
          : ((this._x = e.y * t.z - e.z * t.y), (this._y = e.z * t.x - e.x * t.z), (this._z = e.x * t.y - e.y * t.x), (this._w = n)),
        this.normalize()
      );
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(pn(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      const n = this.angleTo(e);
      if (n === 0) return this;
      const r = Math.min(1, t / n);
      return (this.slerp(e, r), this);
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return (
        e === 0
          ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
          : ((e = 1 / e), (this._x = this._x * e), (this._y = this._y * e), (this._z = this._z * e), (this._w = this._w * e)),
        this._onChangeCallback(),
        this
      );
    }
    multiply(e) {
      return this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      const n = e._x,
        r = e._y,
        i = e._z,
        s = e._w,
        a = t._x,
        o = t._y,
        l = t._z,
        u = t._w;
      return (
        (this._x = n * u + s * a + r * l - i * o),
        (this._y = r * u + s * o + i * a - n * l),
        (this._z = i * u + s * l + n * o - r * a),
        (this._w = s * u - n * a - r * o - i * l),
        this._onChangeCallback(),
        this
      );
    }
    slerp(e, t) {
      let n = e._x,
        r = e._y,
        i = e._z,
        s = e._w,
        a = this.dot(e);
      a < 0 && ((n = -n), (r = -r), (i = -i), (s = -s), (a = -a));
      let o = 1 - t;
      if (a < 0.9995) {
        const l = Math.acos(a),
          u = Math.sin(l);
        ((o = Math.sin(o * l) / u),
          (t = Math.sin(t * l) / u),
          (this._x = this._x * o + n * t),
          (this._y = this._y * o + r * t),
          (this._z = this._z * o + i * t),
          (this._w = this._w * o + s * t),
          this._onChangeCallback());
      } else
        ((this._x = this._x * o + n * t),
          (this._y = this._y * o + r * t),
          (this._z = this._z * o + i * t),
          (this._w = this._w * o + s * t),
          this.normalize());
      return this;
    }
    slerpQuaternions(e, t, n) {
      return this.copy(e).slerp(t, n);
    }
    random() {
      const e = 2 * Math.PI * Math.random(),
        t = 2 * Math.PI * Math.random(),
        n = Math.random(),
        r = Math.sqrt(1 - n),
        i = Math.sqrt(n);
      return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return ((this._x = e[t]), (this._y = e[t + 1]), (this._z = e[t + 2]), (this._w = e[t + 3]), this._onChangeCallback(), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._w), e);
    }
    fromBufferAttribute(e, t) {
      return ((this._x = e.getX(t)), (this._y = e.getY(t)), (this._z = e.getZ(t)), (this._w = e.getW(t)), this._onChangeCallback(), this);
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(e) {
      return ((this._onChangeCallback = e), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._w);
    }
  },
  Ne = class {
    static {
      this.prototype.isVector3 = !0;
    }
    constructor(e = 0, t = 0, n = 0) {
      ((this.x = e), (this.y = t), (this.z = n));
    }
    set(e, t, n) {
      return (n === void 0 && (n = this.z), (this.x = e), (this.y = t), (this.z = n), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), (this.z = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setZ(e) {
      return ((this.z = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), (this.z += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), (this.z -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), (this.z *= e), this);
    }
    multiplyVectors(e, t) {
      return ((this.x = e.x * t.x), (this.y = e.y * t.y), (this.z = e.z * t.z), this);
    }
    applyEuler(e) {
      return this.applyQuaternion(S2.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(S2.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      const t = this.x,
        n = this.y,
        r = this.z,
        i = e.elements;
      return ((this.x = i[0] * t + i[3] * n + i[6] * r), (this.y = i[1] * t + i[4] * n + i[7] * r), (this.z = i[2] * t + i[5] * n + i[8] * r), this);
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      const t = this.x,
        n = this.y,
        r = this.z,
        i = e.elements,
        s = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
      return (
        (this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * s),
        (this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * s),
        (this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * s),
        this
      );
    }
    applyQuaternion(e) {
      const t = this.x,
        n = this.y,
        r = this.z,
        i = e.x,
        s = e.y,
        a = e.z,
        o = e.w,
        l = 2 * (s * r - a * n),
        u = 2 * (a * t - i * r),
        f = 2 * (i * n - s * t);
      return ((this.x = t + o * l + s * f - a * u), (this.y = n + o * u + a * l - i * f), (this.z = r + o * f + i * u - s * l), this);
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      const t = this.x,
        n = this.y,
        r = this.z,
        i = e.elements;
      return (
        (this.x = i[0] * t + i[4] * n + i[8] * r),
        (this.y = i[1] * t + i[5] * n + i[9] * r),
        (this.z = i[2] * t + i[6] * n + i[10] * r),
        this.normalize()
      );
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), (this.z = Math.min(this.z, e.z)), this);
    }
    max(e) {
      return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), (this.z = Math.max(this.z, e.z)), this);
    }
    clamp(e, t) {
      return ((this.x = pn(this.x, e.x, t.x)), (this.y = pn(this.y, e.y, t.y)), (this.z = pn(this.z, e.z, t.z)), this);
    }
    clampScalar(e, t) {
      return ((this.x = pn(this.x, e, t)), (this.y = pn(this.y, e, t)), (this.z = pn(this.z, e, t)), this);
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(pn(n, e, t));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), (this.z += (e.z - this.z) * t), this);
    }
    lerpVectors(e, t, n) {
      return ((this.x = e.x + (t.x - e.x) * n), (this.y = e.y + (t.y - e.y) * n), (this.z = e.z + (t.z - e.z) * n), this);
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      const n = e.x,
        r = e.y,
        i = e.z,
        s = t.x,
        a = t.y,
        o = t.z;
      return ((this.x = r * o - i * a), (this.y = i * s - n * o), (this.z = n * a - r * s), this);
    }
    projectOnVector(e) {
      const t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      const n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return (mv.copy(this).projectOnVector(e), this.sub(mv));
    }
    reflect(e) {
      return this.sub(mv.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      const t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      const n = this.dot(e) / t;
      return Math.acos(pn(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      const t = this.x - e.x,
        n = this.y - e.y,
        r = this.z - e.z;
      return t * t + n * n + r * r;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      const r = Math.sin(t) * e;
      return ((this.x = r * Math.sin(n)), (this.y = Math.cos(t) * e), (this.z = r * Math.cos(n)), this);
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return ((this.x = e * Math.sin(t)), (this.y = n), (this.z = e * Math.cos(t)), this);
    }
    setFromMatrixPosition(e) {
      const t = e.elements;
      return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this);
    }
    setFromMatrixScale(e) {
      const t = this.setFromMatrixColumn(e, 0).length(),
        n = this.setFromMatrixColumn(e, 1).length(),
        r = this.setFromMatrixColumn(e, 2).length();
      return ((this.x = t), (this.y = n), (this.z = r), this);
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
    }
    setFromColor(e) {
      return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
    }
    randomDirection() {
      const e = Math.random() * Math.PI * 2,
        t = Math.random() * 2 - 1,
        n = Math.sqrt(1 - t * t);
      return ((this.x = n * Math.cos(e)), (this.y = t), (this.z = n * Math.sin(e)), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z);
    }
  },
  mv = new Ne(),
  S2 = new Cr(),
  vn = class {
    static {
      this.prototype.isMatrix3 = !0;
    }
    constructor(e, t, n, r, i, s, a, o, l) {
      ((this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), e !== void 0 && this.set(e, t, n, r, i, s, a, o, l));
    }
    set(e, t, n, r, i, s, a, o, l) {
      const u = this.elements;
      return ((u[0] = e), (u[1] = r), (u[2] = a), (u[3] = t), (u[4] = i), (u[5] = o), (u[6] = n), (u[7] = s), (u[8] = l), this);
    }
    identity() {
      return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(e) {
      const t = this.elements,
        n = e.elements;
      return (
        (t[0] = n[0]),
        (t[1] = n[1]),
        (t[2] = n[2]),
        (t[3] = n[3]),
        (t[4] = n[4]),
        (t[5] = n[5]),
        (t[6] = n[6]),
        (t[7] = n[7]),
        (t[8] = n[8]),
        this
      );
    }
    extractBasis(e, t, n) {
      return (e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this);
    }
    setFromMatrix4(e) {
      const t = e.elements;
      return (this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this);
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      const n = e.elements,
        r = t.elements,
        i = this.elements,
        s = n[0],
        a = n[3],
        o = n[6],
        l = n[1],
        u = n[4],
        f = n[7],
        p = n[2],
        d = n[5],
        c = n[8],
        h = r[0],
        g = r[3],
        b = r[6],
        M = r[1],
        y = r[4],
        m = r[7],
        S = r[2],
        C = r[5],
        E = r[8];
      return (
        (i[0] = s * h + a * M + o * S),
        (i[3] = s * g + a * y + o * C),
        (i[6] = s * b + a * m + o * E),
        (i[1] = l * h + u * M + f * S),
        (i[4] = l * g + u * y + f * C),
        (i[7] = l * b + u * m + f * E),
        (i[2] = p * h + d * M + c * S),
        (i[5] = p * g + d * y + c * C),
        (i[8] = p * b + d * m + c * E),
        this
      );
    }
    multiplyScalar(e) {
      const t = this.elements;
      return ((t[0] *= e), (t[3] *= e), (t[6] *= e), (t[1] *= e), (t[4] *= e), (t[7] *= e), (t[2] *= e), (t[5] *= e), (t[8] *= e), this);
    }
    determinant() {
      const e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        i = e[3],
        s = e[4],
        a = e[5],
        o = e[6],
        l = e[7],
        u = e[8];
      return t * s * u - t * a * l - n * i * u + n * a * o + r * i * l - r * s * o;
    }
    invert() {
      const e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        i = e[3],
        s = e[4],
        a = e[5],
        o = e[6],
        l = e[7],
        u = e[8],
        f = u * s - a * l,
        p = a * o - u * i,
        d = l * i - s * o,
        c = t * f + n * p + r * d;
      if (c === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const h = 1 / c;
      return (
        (e[0] = f * h),
        (e[1] = (r * l - u * n) * h),
        (e[2] = (a * n - r * s) * h),
        (e[3] = p * h),
        (e[4] = (u * t - r * o) * h),
        (e[5] = (r * i - a * t) * h),
        (e[6] = d * h),
        (e[7] = (n * o - l * t) * h),
        (e[8] = (s * t - n * i) * h),
        this
      );
    }
    transpose() {
      let e;
      const t = this.elements;
      return ((e = t[1]), (t[1] = t[3]), (t[3] = e), (e = t[2]), (t[2] = t[6]), (t[6] = e), (e = t[5]), (t[5] = t[7]), (t[7] = e), this);
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      const t = this.elements;
      return (
        (e[0] = t[0]),
        (e[1] = t[3]),
        (e[2] = t[6]),
        (e[3] = t[1]),
        (e[4] = t[4]),
        (e[5] = t[7]),
        (e[6] = t[2]),
        (e[7] = t[5]),
        (e[8] = t[8]),
        this
      );
    }
    setUvTransform(e, t, n, r, i, s, a) {
      const o = Math.cos(i),
        l = Math.sin(i);
      return (this.set(n * o, n * l, -n * (o * s + l * a) + s + e, -r * l, r * o, -r * (-l * s + o * a) + a + t, 0, 0, 1), this);
    }
    scale(e, t) {
      return (fd("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(vv.makeScale(e, t)), this);
    }
    rotate(e) {
      return (fd("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(vv.makeRotation(-e)), this);
    }
    translate(e, t) {
      return (fd("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(vv.makeTranslation(e, t)), this);
    }
    makeTranslation(e, t) {
      return (e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this);
    }
    makeRotation(e) {
      const t = Math.cos(e),
        n = Math.sin(e);
      return (this.set(t, -n, 0, n, t, 0, 0, 0, 1), this);
    }
    makeScale(e, t) {
      return (this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this);
    }
    equals(e) {
      const t = this.elements,
        n = e.elements;
      for (let r = 0; r < 9; r++) if (t[r] !== n[r]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      const n = this.elements;
      return (
        (e[t] = n[0]),
        (e[t + 1] = n[1]),
        (e[t + 2] = n[2]),
        (e[t + 3] = n[3]),
        (e[t + 4] = n[4]),
        (e[t + 5] = n[5]),
        (e[t + 6] = n[6]),
        (e[t + 7] = n[7]),
        (e[t + 8] = n[8]),
        e
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  vv = new vn(),
  E2 = new vn().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322),
  w2 = new vn().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function jT() {
  const e = {
      enabled: !0,
      workingColorSpace: od,
      spaces: {},
      convert: function (i, s, a) {
        return (
          this.enabled === !1 ||
            s === a ||
            !s ||
            !a ||
            (this.spaces[s].transfer === Xn && ((i.r = _a(i.r)), (i.g = _a(i.g)), (i.b = _a(i.b))),
            this.spaces[s].primaries !== this.spaces[a].primaries && (i.applyMatrix3(this.spaces[s].toXYZ), i.applyMatrix3(this.spaces[a].fromXYZ)),
            this.spaces[a].transfer === Xn && ((i.r = sc(i.r)), (i.g = sc(i.g)), (i.b = sc(i.b)))),
          i
        );
      },
      workingToColorSpace: function (i, s) {
        return this.convert(i, this.workingColorSpace, s);
      },
      colorSpaceToWorking: function (i, s) {
        return this.convert(i, s, this.workingColorSpace);
      },
      getPrimaries: function (i) {
        return this.spaces[i].primaries;
      },
      getTransfer: function (i) {
        return i === to ? ld : this.spaces[i].transfer;
      },
      getToneMappingMode: function (i) {
        return this.spaces[i].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (i, s = this.workingColorSpace) {
        return i.fromArray(this.spaces[s].luminanceCoefficients);
      },
      define: function (i) {
        Object.assign(this.spaces, i);
      },
      _getMatrix: function (i, s, a) {
        return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ);
      },
      _getDrawingBufferColorSpace: function (i) {
        return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (i = this.workingColorSpace) {
        return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    n = [0.2126, 0.7152, 0.0722],
    r = [0.3127, 0.329];
  return (
    e.define({
      [od]: {
        primaries: t,
        whitePoint: r,
        transfer: ld,
        toXYZ: E2,
        fromXYZ: w2,
        luminanceCoefficients: n,
        workingColorSpaceConfig: { unpackColorSpace: ei },
        outputColorSpaceConfig: { drawingBufferColorSpace: ei },
      },
      [ei]: {
        primaries: t,
        whitePoint: r,
        transfer: Xn,
        toXYZ: E2,
        fromXYZ: w2,
        luminanceCoefficients: n,
        outputColorSpaceConfig: { drawingBufferColorSpace: ei },
      },
    }),
    e
  );
}
var wn = jT();
function _a(e) {
  return e < 0.04045 ? e * 0.0773993808 : Math.pow(e * 0.9478672986 + 0.0521327014, 2.4);
}
function sc(e) {
  return e < 0.0031308 ? e * 12.92 : 1.055 * Math.pow(e, 0.41666) - 0.055;
}
var ac,
  GT = class {
    static getDataURL(e, t = "image/png") {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
      let n;
      if (e instanceof HTMLCanvasElement) n = e;
      else {
        (ac === void 0 && (ac = ud("canvas")), (ac.width = e.width), (ac.height = e.height));
        const r = ac.getContext("2d");
        (e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), (n = ac));
      }
      return n.toDataURL(t);
    }
    static sRGBToLinear(e) {
      if (
        (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
      ) {
        const t = ud("canvas");
        ((t.width = e.width), (t.height = e.height));
        const n = t.getContext("2d");
        n.drawImage(e, 0, 0, e.width, e.height);
        const r = n.getImageData(0, 0, e.width, e.height),
          i = r.data;
        for (let s = 0; s < i.length; s++) i[s] = _a(i[s] / 255) * 255;
        return (n.putImageData(r, 0, 0), t);
      } else if (e.data) {
        const t = e.data.slice(0);
        for (let n = 0; n < t.length; n++)
          t instanceof Uint8Array || t instanceof Uint8ClampedArray ? (t[n] = Math.floor(_a(t[n] / 255) * 255)) : (t[n] = _a(t[n]));
        return { data: t, width: e.width, height: e.height };
      } else return (Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e);
    }
  },
  qT = 0,
  gv = class {
    constructor(e = null) {
      ((this.isTextureSource = !0),
        Object.defineProperty(this, "id", { value: qT++ }),
        (this.uuid = Vs()),
        (this.data = e),
        (this.dataReady = !0),
        (this.version = 0));
    }
    getSize(e) {
      const t = this.data;
      return (
        typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement
          ? e.set(t.videoWidth, t.videoHeight, 0)
          : typeof VideoFrame < "u" && t instanceof VideoFrame
            ? e.set(t.displayWidth, t.displayHeight, 0)
            : t !== null
              ? e.set(t.width || 0, t.height || 0, t.depth || 0)
              : e.set(0, 0, 0),
        e
      );
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string";
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      const n = { uuid: this.uuid, url: "" },
        r = this.data;
      if (r !== null) {
        let i;
        if (Array.isArray(r)) {
          i = [];
          for (let s = 0, a = r.length; s < a; s++) r[s].isDataTexture ? i.push(bv(r[s].image)) : i.push(bv(r[s]));
        } else i = bv(r);
        n.url = i;
      }
      return (t || (e.images[this.uuid] = n), n);
    }
  };
function bv(e) {
  return (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
    ? GT.getDataURL(e)
    : e.data
      ? { data: Array.from(e.data), width: e.width, height: e.height, type: e.data.constructor.name }
      : (Kt("Texture: Unable to serialize Texture."), {});
}
var VT = 0,
  Mv = new Ne(),
  ps = class Rh extends no {
    constructor(t = Rh.DEFAULT_IMAGE, n = Rh.DEFAULT_MAPPING, r = ba, i = ba, s = ui, a = Ma, o = xs, l = Yi, u = Rh.DEFAULT_ANISOTROPY, f = to) {
      (super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: VT++ }),
        (this.uuid = Vs()),
        (this.name = ""),
        (this.source = new gv(t)),
        (this.mipmaps = []),
        (this.mapping = n),
        (this.channel = 0),
        (this.wrapS = r),
        (this.wrapT = i),
        (this.magFilter = s),
        (this.minFilter = a),
        (this.anisotropy = u),
        (this.format = o),
        (this.internalFormat = null),
        (this.type = l),
        (this.offset = new It(0, 0)),
        (this.repeat = new It(1, 1)),
        (this.center = new It(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new vn()),
        (this.generateMipmaps = !0),
        (this.mipmapsAutoUpdate = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = f),
        (this.userData = {}),
        (this.updateRanges = []),
        (this.version = 0),
        (this.onUpdate = null),
        (this.renderTarget = null),
        (this.isRenderTargetTexture = !1),
        (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
        (this.pmremVersion = 0),
        (this.isPMREMTexture = !1),
        (this.normalized = !1));
    }
    get width() {
      return this.source.getSize(Mv).x;
    }
    get height() {
      return this.source.getSize(Mv).y;
    }
    get depth() {
      return this.source.getSize(Mv).z;
    }
    get image() {
      return this.source.data;
    }
    set image(t) {
      this.source.data = t;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    addUpdateRange(t, n) {
      this.updateRanges.push({ start: t, count: n });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.source = t.source),
        (this.mipmaps = t.mipmaps.slice(0)),
        (this.mapping = t.mapping),
        (this.channel = t.channel),
        (this.wrapS = t.wrapS),
        (this.wrapT = t.wrapT),
        (this.magFilter = t.magFilter),
        (this.minFilter = t.minFilter),
        (this.anisotropy = t.anisotropy),
        (this.format = t.format),
        (this.internalFormat = t.internalFormat),
        (this.type = t.type),
        (this.normalized = t.normalized),
        this.offset.copy(t.offset),
        this.repeat.copy(t.repeat),
        this.center.copy(t.center),
        (this.rotation = t.rotation),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this.matrix.copy(t.matrix),
        (this.generateMipmaps = t.generateMipmaps),
        (this.mipmapsAutoUpdate = t.mipmapsAutoUpdate),
        (this.premultiplyAlpha = t.premultiplyAlpha),
        (this.flipY = t.flipY),
        (this.unpackAlignment = t.unpackAlignment),
        (this.colorSpace = t.colorSpace),
        (this.renderTarget = t.renderTarget),
        (this.isRenderTargetTexture = t.isRenderTargetTexture),
        (this.isPMREMTexture = t.isPMREMTexture),
        (this.isArrayTexture = t.isArrayTexture),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    setValues(t) {
      for (const n in t) {
        const r = t[n];
        if (r === void 0) {
          Kt(`Texture.setValues(): parameter '${n}' has value of undefined.`);
          continue;
        }
        const i = this[n];
        if (i === void 0) {
          Kt(`Texture.setValues(): property '${n}' does not exist.`);
          continue;
        }
        (i && r && i.isVector2 && r.isVector2) || (i && r && i.isVector3 && r.isVector3) || (i && r && i.isMatrix3 && r.isMatrix3)
          ? i.copy(r)
          : (this[n] = r);
      }
    }
    toJSON(t) {
      const n = t === void 0 || typeof t == "string";
      if (!n && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
      const r = {
        metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        normalized: this.normalized,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        mipmapsAutoUpdate: this.mipmapsAutoUpdate,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (Object.keys(this.userData).length > 0 && (r.userData = this.userData), n || (t.textures[this.uuid] = r), r);
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t) {
      if (this.mapping !== r2) return t;
      if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
        switch (this.wrapS) {
          case Go:
            t.x = t.x - Math.floor(t.x);
            break;
          case ba:
            t.x = t.x < 0 ? 0 : 1;
            break;
          case Sm:
            Math.abs(Math.floor(t.x) % 2) === 1 ? (t.x = Math.ceil(t.x) - t.x) : (t.x = t.x - Math.floor(t.x));
            break;
        }
      if (t.y < 0 || t.y > 1)
        switch (this.wrapT) {
          case Go:
            t.y = t.y - Math.floor(t.y);
            break;
          case ba:
            t.y = t.y < 0 ? 0 : 1;
            break;
          case Sm:
            Math.abs(Math.floor(t.y) % 2) === 1 ? (t.y = Math.ceil(t.y) - t.y) : (t.y = t.y - Math.floor(t.y));
            break;
        }
      return (this.flipY && (t.y = 1 - t.y), t);
    }
    set needsUpdate(t) {
      t === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(t) {
      t === !0 && this.pmremVersion++;
    }
  };
((ps.DEFAULT_IMAGE = null), (ps.DEFAULT_MAPPING = r2), (ps.DEFAULT_ANISOTROPY = 1));
var er = class {
    static {
      this.prototype.isVector4 = !0;
    }
    constructor(e = 0, t = 0, n = 0, r = 1) {
      ((this.x = e), (this.y = t), (this.z = n), (this.w = r));
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, n, r) {
      return ((this.x = e), (this.y = t), (this.z = n), (this.w = r), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setZ(e) {
      return ((this.z = e), this);
    }
    setW(e) {
      return ((this.w = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), (this.z = e.z), (this.w = e.w !== void 0 ? e.w : 1), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), (this.z += e.z), (this.w += e.w), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), (this.z += e), (this.w += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), (this.w = e.w + t.w), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), (this.w += e.w * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), (this.w -= e.w), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), (this.w = e.w - t.w), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), (this.w *= e.w), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this);
    }
    applyMatrix4(e) {
      const t = this.x,
        n = this.y,
        r = this.z,
        i = this.w,
        s = e.elements;
      return (
        (this.x = s[0] * t + s[4] * n + s[8] * r + s[12] * i),
        (this.y = s[1] * t + s[5] * n + s[9] * r + s[13] * i),
        (this.z = s[2] * t + s[6] * n + s[10] * r + s[14] * i),
        (this.w = s[3] * t + s[7] * n + s[11] * r + s[15] * i),
        this
      );
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), (this.w /= e.w), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      const t = Math.sqrt(1 - e.w * e.w);
      return (t < 1e-4 ? ((this.x = 1), (this.y = 0), (this.z = 0)) : ((this.x = e.x / t), (this.y = e.y / t), (this.z = e.z / t)), this);
    }
    setAxisAngleFromRotationMatrix(e) {
      let t, n, r, i;
      const o = e.elements,
        l = o[0],
        u = o[4],
        f = o[8],
        p = o[1],
        d = o[5],
        c = o[9],
        h = o[2],
        g = o[6],
        b = o[10];
      if (Math.abs(u - p) < 0.01 && Math.abs(f - h) < 0.01 && Math.abs(c - g) < 0.01) {
        if (Math.abs(u + p) < 0.1 && Math.abs(f + h) < 0.1 && Math.abs(c + g) < 0.1 && Math.abs(l + d + b - 3) < 0.1)
          return (this.set(1, 0, 0, 0), this);
        t = Math.PI;
        const y = (l + 1) / 2,
          m = (d + 1) / 2,
          S = (b + 1) / 2,
          C = (u + p) / 4,
          E = (f + h) / 4,
          A = (c + g) / 4;
        return (
          y > m && y > S
            ? y < 0.01
              ? ((n = 0), (r = 0.707106781), (i = 0.707106781))
              : ((n = Math.sqrt(y)), (r = C / n), (i = E / n))
            : m > S
              ? m < 0.01
                ? ((n = 0.707106781), (r = 0), (i = 0.707106781))
                : ((r = Math.sqrt(m)), (n = C / r), (i = A / r))
              : S < 0.01
                ? ((n = 0.707106781), (r = 0.707106781), (i = 0))
                : ((i = Math.sqrt(S)), (n = E / i), (r = A / i)),
          this.set(n, r, i, t),
          this
        );
      }
      let M = Math.sqrt((g - c) * (g - c) + (f - h) * (f - h) + (p - u) * (p - u));
      return (
        Math.abs(M) < 0.001 && (M = 1),
        (this.x = (g - c) / M),
        (this.y = (f - h) / M),
        (this.z = (p - u) / M),
        (this.w = Math.acos((l + d + b - 1) / 2)),
        this
      );
    }
    setFromMatrixPosition(e) {
      const t = e.elements;
      return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), (this.w = t[15]), this);
    }
    min(e) {
      return (
        (this.x = Math.min(this.x, e.x)),
        (this.y = Math.min(this.y, e.y)),
        (this.z = Math.min(this.z, e.z)),
        (this.w = Math.min(this.w, e.w)),
        this
      );
    }
    max(e) {
      return (
        (this.x = Math.max(this.x, e.x)),
        (this.y = Math.max(this.y, e.y)),
        (this.z = Math.max(this.z, e.z)),
        (this.w = Math.max(this.w, e.w)),
        this
      );
    }
    clamp(e, t) {
      return (
        (this.x = pn(this.x, e.x, t.x)),
        (this.y = pn(this.y, e.y, t.y)),
        (this.z = pn(this.z, e.z, t.z)),
        (this.w = pn(this.w, e.w, t.w)),
        this
      );
    }
    clampScalar(e, t) {
      return ((this.x = pn(this.x, e, t)), (this.y = pn(this.y, e, t)), (this.z = pn(this.z, e, t)), (this.w = pn(this.w, e, t)), this);
    }
    clampLength(e, t) {
      const n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(pn(n, e, t));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), (this.w = Math.floor(this.w)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), (this.w = Math.ceil(this.w)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), (this.w = Math.round(this.w)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), (this.w = Math.trunc(this.w)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), (this.z += (e.z - this.z) * t), (this.w += (e.w - this.w) * t), this);
    }
    lerpVectors(e, t, n) {
      return (
        (this.x = e.x + (t.x - e.x) * n),
        (this.y = e.y + (t.y - e.y) * n),
        (this.z = e.z + (t.z - e.z) * n),
        (this.w = e.w + (t.w - e.w) * n),
        this
      );
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), (this.w = e[t + 3]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), (e[t + 3] = this.w), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), (this.w = e.getW(t)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), (this.w = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z, yield this.w);
    }
  },
  HT = class extends no {
    constructor(e = 1, t = 1, n = {}) {
      (super(),
        (n = Object.assign(
          {
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: ui,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveColorBuffer: !0,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            storeMultisampledColorBuffer: !0,
            storeMultisampledDepthBuffer: !0,
            storeMultisampledStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
            depth: 1,
            multiview: !1,
            useArrayDepthTexture: !1,
          },
          n,
        )),
        (this.isRenderTarget = !0),
        (this.width = e),
        (this.height = t),
        (this.depth = n.depth),
        (this.scissor = new er(0, 0, e, t)),
        (this.scissorTest = !1),
        (this.viewport = new er(0, 0, e, t)),
        (this.textures = []));
      const r = n.count;
      for (let i = 0; i < r; i++)
        ((this.textures[i] = new ps({ width: e, height: t, depth: n.depth })),
          (this.textures[i].isRenderTargetTexture = !0),
          (this.textures[i].renderTarget = this));
      (this._setTextureOptions(n),
        (this.depthBuffer = n.depthBuffer),
        (this.stencilBuffer = n.stencilBuffer),
        (this.resolveColorBuffer = n.resolveColorBuffer),
        (this.resolveDepthBuffer = n.resolveDepthBuffer),
        (this.resolveStencilBuffer = n.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer),
        (this._depthTexture = null),
        (this.depthTexture = n.depthTexture),
        (this.samples = n.samples),
        (this.multiview = n.multiview),
        (this.useArrayDepthTexture = n.useArrayDepthTexture));
    }
    _setTextureOptions(e = {}) {
      const t = { minFilter: ui, generateMipmaps: !1, flipY: !1, internalFormat: null };
      (e.mapping !== void 0 && (t.mapping = e.mapping),
        e.wrapS !== void 0 && (t.wrapS = e.wrapS),
        e.wrapT !== void 0 && (t.wrapT = e.wrapT),
        e.wrapR !== void 0 && (t.wrapR = e.wrapR),
        e.magFilter !== void 0 && (t.magFilter = e.magFilter),
        e.minFilter !== void 0 && (t.minFilter = e.minFilter),
        e.format !== void 0 && (t.format = e.format),
        e.type !== void 0 && (t.type = e.type),
        e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy),
        e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
        e.flipY !== void 0 && (t.flipY = e.flipY),
        e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps),
        e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
        e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat));
      for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(e) {
      this.textures[0] = e;
    }
    set depthTexture(e) {
      (this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null),
        e !== null && e.renderTarget === null && (e.renderTarget = this),
        (this._depthTexture = e));
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(e, t, n = 1) {
      if (this.width !== e || this.height !== t || this.depth !== n) {
        ((this.width = e), (this.height = t), (this.depth = n));
        for (let r = 0, i = this.textures.length; r < i; r++)
          ((this.textures[r].image.width = e),
            (this.textures[r].image.height = t),
            (this.textures[r].image.depth = n),
            this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1));
        this.dispose();
      }
      (this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      ((this.width = e.width),
        (this.height = e.height),
        (this.depth = e.depth),
        this.scissor.copy(e.scissor),
        (this.scissorTest = e.scissorTest),
        this.viewport.copy(e.viewport),
        (this.textures.length = 0));
      for (let t = 0, n = e.textures.length; t < n; t++) {
        ((this.textures[t] = e.textures[t].clone()), (this.textures[t].isRenderTargetTexture = !0), (this.textures[t].renderTarget = this));
        const r = Object.assign({}, e.textures[t].image);
        this.textures[t].source = new gv(r);
      }
      if (
        ((this.depthBuffer = e.depthBuffer),
        (this.stencilBuffer = e.stencilBuffer),
        (this.resolveColorBuffer = e.resolveColorBuffer),
        (this.resolveDepthBuffer = e.resolveDepthBuffer),
        (this.resolveStencilBuffer = e.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer),
        e.depthTexture !== null)
      )
        if (e.depthTexture.renderTarget === e) {
          const t = e.depthTexture.clone();
          ((t.renderTarget = null), (this.depthTexture = t));
        } else this.depthTexture = e.depthTexture;
      else this.depthTexture = null;
      return ((this.samples = e.samples), (this.multiview = e.multiview), (this.useArrayDepthTexture = e.useArrayDepthTexture), this);
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Hs = class extends HT {
    constructor(e = 1, t = 1, n = {}) {
      (super(e, t, n), (this.isWebGLRenderTarget = !0));
    }
  },
  A2 = class extends ps {
    constructor(e = null, t = 1, n = 1, r = 1) {
      (super(null),
        (this.isDataArrayTexture = !0),
        (this.image = { data: e, width: t, height: n, depth: r }),
        (this.magFilter = Ur),
        (this.minFilter = Ur),
        (this.wrapR = ba),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1),
        (this.layerUpdates = new Set()));
    }
    copy(e) {
      return (super.copy(e), (this.wrapR = e.wrapR), this);
    }
    addLayerUpdate(e) {
      this.layerUpdates.add(e);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  },
  XT = class extends ps {
    constructor(e = null, t = 1, n = 1, r = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: e, width: t, height: n, depth: r }),
        (this.magFilter = Ur),
        (this.minFilter = Ur),
        (this.wrapR = ba),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
    copy(e) {
      return (super.copy(e), (this.wrapR = e.wrapR), this);
    }
  },
  dn = class _S {
    static {
      this.prototype.isMatrix4 = !0;
    }
    constructor(t, n, r, i, s, a, o, l, u, f, p, d, c, h, g, b) {
      ((this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), t !== void 0 && this.set(t, n, r, i, s, a, o, l, u, f, p, d, c, h, g, b));
    }
    set(t, n, r, i, s, a, o, l, u, f, p, d, c, h, g, b) {
      const M = this.elements;
      return (
        (M[0] = t),
        (M[4] = n),
        (M[8] = r),
        (M[12] = i),
        (M[1] = s),
        (M[5] = a),
        (M[9] = o),
        (M[13] = l),
        (M[2] = u),
        (M[6] = f),
        (M[10] = p),
        (M[14] = d),
        (M[3] = c),
        (M[7] = h),
        (M[11] = g),
        (M[15] = b),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    clone() {
      return new _S().fromArray(this.elements);
    }
    copy(t) {
      const n = this.elements,
        r = t.elements;
      return (
        (n[0] = r[0]),
        (n[1] = r[1]),
        (n[2] = r[2]),
        (n[3] = r[3]),
        (n[4] = r[4]),
        (n[5] = r[5]),
        (n[6] = r[6]),
        (n[7] = r[7]),
        (n[8] = r[8]),
        (n[9] = r[9]),
        (n[10] = r[10]),
        (n[11] = r[11]),
        (n[12] = r[12]),
        (n[13] = r[13]),
        (n[14] = r[14]),
        (n[15] = r[15]),
        this
      );
    }
    copyPosition(t) {
      const n = this.elements,
        r = t.elements;
      return ((n[12] = r[12]), (n[13] = r[13]), (n[14] = r[14]), this);
    }
    setFromMatrix3(t) {
      const n = t.elements;
      return (this.set(n[0], n[3], n[6], 0, n[1], n[4], n[7], 0, n[2], n[5], n[8], 0, 0, 0, 0, 1), this);
    }
    extractBasis(t, n, r) {
      return this.determinantAffine() === 0
        ? (t.set(1, 0, 0), n.set(0, 1, 0), r.set(0, 0, 1), this)
        : (t.setFromMatrixColumn(this, 0), n.setFromMatrixColumn(this, 1), r.setFromMatrixColumn(this, 2), this);
    }
    makeBasis(t, n, r) {
      return (this.set(t.x, n.x, r.x, 0, t.y, n.y, r.y, 0, t.z, n.z, r.z, 0, 0, 0, 0, 1), this);
    }
    extractRotation(t) {
      if (t.determinantAffine() === 0) return this.identity();
      const n = this.elements,
        r = t.elements,
        i = 1 / oc.setFromMatrixColumn(t, 0).length(),
        s = 1 / oc.setFromMatrixColumn(t, 1).length(),
        a = 1 / oc.setFromMatrixColumn(t, 2).length();
      return (
        (n[0] = r[0] * i),
        (n[1] = r[1] * i),
        (n[2] = r[2] * i),
        (n[3] = 0),
        (n[4] = r[4] * s),
        (n[5] = r[5] * s),
        (n[6] = r[6] * s),
        (n[7] = 0),
        (n[8] = r[8] * a),
        (n[9] = r[9] * a),
        (n[10] = r[10] * a),
        (n[11] = 0),
        (n[12] = 0),
        (n[13] = 0),
        (n[14] = 0),
        (n[15] = 1),
        this
      );
    }
    makeRotationFromEuler(t) {
      const n = this.elements,
        r = t.x,
        i = t.y,
        s = t.z,
        a = Math.cos(r),
        o = Math.sin(r),
        l = Math.cos(i),
        u = Math.sin(i),
        f = Math.cos(s),
        p = Math.sin(s);
      if (t.order === "XYZ") {
        const d = a * f,
          c = a * p,
          h = o * f,
          g = o * p;
        ((n[0] = l * f),
          (n[4] = -l * p),
          (n[8] = u),
          (n[1] = c + h * u),
          (n[5] = d - g * u),
          (n[9] = -o * l),
          (n[2] = g - d * u),
          (n[6] = h + c * u),
          (n[10] = a * l));
      } else if (t.order === "YXZ") {
        const d = l * f,
          c = l * p,
          h = u * f,
          g = u * p;
        ((n[0] = d + g * o),
          (n[4] = h * o - c),
          (n[8] = a * u),
          (n[1] = a * p),
          (n[5] = a * f),
          (n[9] = -o),
          (n[2] = c * o - h),
          (n[6] = g + d * o),
          (n[10] = a * l));
      } else if (t.order === "ZXY") {
        const d = l * f,
          c = l * p,
          h = u * f,
          g = u * p;
        ((n[0] = d - g * o),
          (n[4] = -a * p),
          (n[8] = h + c * o),
          (n[1] = c + h * o),
          (n[5] = a * f),
          (n[9] = g - d * o),
          (n[2] = -a * u),
          (n[6] = o),
          (n[10] = a * l));
      } else if (t.order === "ZYX") {
        const d = a * f,
          c = a * p,
          h = o * f,
          g = o * p;
        ((n[0] = l * f),
          (n[4] = h * u - c),
          (n[8] = d * u + g),
          (n[1] = l * p),
          (n[5] = g * u + d),
          (n[9] = c * u - h),
          (n[2] = -u),
          (n[6] = o * l),
          (n[10] = a * l));
      } else if (t.order === "YZX") {
        const d = a * l,
          c = a * u,
          h = o * l,
          g = o * u;
        ((n[0] = l * f),
          (n[4] = g - d * p),
          (n[8] = h * p + c),
          (n[1] = p),
          (n[5] = a * f),
          (n[9] = -o * f),
          (n[2] = -u * f),
          (n[6] = c * p + h),
          (n[10] = d - g * p));
      } else if (t.order === "XZY") {
        const d = a * l,
          c = a * u,
          h = o * l,
          g = o * u;
        ((n[0] = l * f),
          (n[4] = -p),
          (n[8] = u * f),
          (n[1] = d * p + g),
          (n[5] = a * f),
          (n[9] = c * p - h),
          (n[2] = h * p - c),
          (n[6] = o * f),
          (n[10] = g * p + d));
      }
      return ((n[3] = 0), (n[7] = 0), (n[11] = 0), (n[12] = 0), (n[13] = 0), (n[14] = 0), (n[15] = 1), this);
    }
    makeRotationFromQuaternion(t) {
      return this.compose(WT, t, $T);
    }
    lookAt(t, n, r) {
      const i = this.elements;
      return (
        Zi.subVectors(t, n),
        Zi.lengthSq() === 0 && (Zi.z = 1),
        Zi.normalize(),
        ro.crossVectors(r, Zi),
        ro.lengthSq() === 0 && (Math.abs(r.z) === 1 ? (Zi.x += 1e-4) : (Zi.z += 1e-4), Zi.normalize(), ro.crossVectors(r, Zi)),
        ro.normalize(),
        hd.crossVectors(Zi, ro),
        (i[0] = ro.x),
        (i[4] = hd.x),
        (i[8] = Zi.x),
        (i[1] = ro.y),
        (i[5] = hd.y),
        (i[9] = Zi.y),
        (i[2] = ro.z),
        (i[6] = hd.z),
        (i[10] = Zi.z),
        this
      );
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, n) {
      const r = t.elements,
        i = n.elements,
        s = this.elements,
        a = r[0],
        o = r[4],
        l = r[8],
        u = r[12],
        f = r[1],
        p = r[5],
        d = r[9],
        c = r[13],
        h = r[2],
        g = r[6],
        b = r[10],
        M = r[14],
        y = r[3],
        m = r[7],
        S = r[11],
        C = r[15],
        E = i[0],
        A = i[4],
        D = i[8],
        v = i[12],
        L = i[1],
        w = i[5],
        R = i[9],
        I = i[13],
        _ = i[2],
        P = i[6],
        z = i[10],
        x = i[14],
        T = i[3],
        O = i[7],
        N = i[11],
        q = i[15];
      return (
        (s[0] = a * E + o * L + l * _ + u * T),
        (s[4] = a * A + o * w + l * P + u * O),
        (s[8] = a * D + o * R + l * z + u * N),
        (s[12] = a * v + o * I + l * x + u * q),
        (s[1] = f * E + p * L + d * _ + c * T),
        (s[5] = f * A + p * w + d * P + c * O),
        (s[9] = f * D + p * R + d * z + c * N),
        (s[13] = f * v + p * I + d * x + c * q),
        (s[2] = h * E + g * L + b * _ + M * T),
        (s[6] = h * A + g * w + b * P + M * O),
        (s[10] = h * D + g * R + b * z + M * N),
        (s[14] = h * v + g * I + b * x + M * q),
        (s[3] = y * E + m * L + S * _ + C * T),
        (s[7] = y * A + m * w + S * P + C * O),
        (s[11] = y * D + m * R + S * z + C * N),
        (s[15] = y * v + m * I + S * x + C * q),
        this
      );
    }
    multiplyScalar(t) {
      const n = this.elements;
      return (
        (n[0] *= t),
        (n[4] *= t),
        (n[8] *= t),
        (n[12] *= t),
        (n[1] *= t),
        (n[5] *= t),
        (n[9] *= t),
        (n[13] *= t),
        (n[2] *= t),
        (n[6] *= t),
        (n[10] *= t),
        (n[14] *= t),
        (n[3] *= t),
        (n[7] *= t),
        (n[11] *= t),
        (n[15] *= t),
        this
      );
    }
    determinant() {
      const t = this.elements,
        n = t[0],
        r = t[4],
        i = t[8],
        s = t[12],
        a = t[1],
        o = t[5],
        l = t[9],
        u = t[13],
        f = t[2],
        p = t[6],
        d = t[10],
        c = t[14],
        h = t[3],
        g = t[7],
        b = t[11],
        M = t[15],
        y = l * c - u * d,
        m = o * c - u * p,
        S = o * d - l * p,
        C = a * c - u * f,
        E = a * d - l * f,
        A = a * p - o * f;
      return n * (g * y - b * m + M * S) - r * (h * y - b * C + M * E) + i * (h * m - g * C + M * A) - s * (h * S - g * E + b * A);
    }
    determinantAffine() {
      const t = this.elements,
        n = t[0],
        r = t[4],
        i = t[8],
        s = t[1],
        a = t[5],
        o = t[9],
        l = t[2],
        u = t[6],
        f = t[10];
      return n * (a * f - o * u) - r * (s * f - o * l) + i * (s * u - a * l);
    }
    transpose() {
      const t = this.elements;
      let n;
      return (
        (n = t[1]),
        (t[1] = t[4]),
        (t[4] = n),
        (n = t[2]),
        (t[2] = t[8]),
        (t[8] = n),
        (n = t[6]),
        (t[6] = t[9]),
        (t[9] = n),
        (n = t[3]),
        (t[3] = t[12]),
        (t[12] = n),
        (n = t[7]),
        (t[7] = t[13]),
        (t[13] = n),
        (n = t[11]),
        (t[11] = t[14]),
        (t[14] = n),
        this
      );
    }
    setPosition(t, n, r) {
      const i = this.elements;
      return (t.isVector3 ? ((i[12] = t.x), (i[13] = t.y), (i[14] = t.z)) : ((i[12] = t), (i[13] = n), (i[14] = r)), this);
    }
    invert() {
      const t = this.elements,
        n = t[0],
        r = t[1],
        i = t[2],
        s = t[3],
        a = t[4],
        o = t[5],
        l = t[6],
        u = t[7],
        f = t[8],
        p = t[9],
        d = t[10],
        c = t[11],
        h = t[12],
        g = t[13],
        b = t[14],
        M = t[15],
        y = n * o - r * a,
        m = n * l - i * a,
        S = n * u - s * a,
        C = r * l - i * o,
        E = r * u - s * o,
        A = i * u - s * l,
        D = f * g - p * h,
        v = f * b - d * h,
        L = f * M - c * h,
        w = p * b - d * g,
        R = p * M - c * g,
        I = d * M - c * b,
        _ = y * I - m * R + S * w + C * L - E * v + A * D;
      if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const P = 1 / _;
      return (
        (t[0] = (o * I - l * R + u * w) * P),
        (t[1] = (i * R - r * I - s * w) * P),
        (t[2] = (g * A - b * E + M * C) * P),
        (t[3] = (d * E - p * A - c * C) * P),
        (t[4] = (l * L - a * I - u * v) * P),
        (t[5] = (n * I - i * L + s * v) * P),
        (t[6] = (b * S - h * A - M * m) * P),
        (t[7] = (f * A - d * S + c * m) * P),
        (t[8] = (a * R - o * L + u * D) * P),
        (t[9] = (r * L - n * R - s * D) * P),
        (t[10] = (h * E - g * S + M * y) * P),
        (t[11] = (p * S - f * E - c * y) * P),
        (t[12] = (o * v - a * w - l * D) * P),
        (t[13] = (n * w - r * v + i * D) * P),
        (t[14] = (g * m - h * C - b * y) * P),
        (t[15] = (f * C - p * m + d * y) * P),
        this
      );
    }
    scale(t) {
      const n = this.elements,
        r = t.x,
        i = t.y,
        s = t.z;
      return (
        (n[0] *= r),
        (n[4] *= i),
        (n[8] *= s),
        (n[1] *= r),
        (n[5] *= i),
        (n[9] *= s),
        (n[2] *= r),
        (n[6] *= i),
        (n[10] *= s),
        (n[3] *= r),
        (n[7] *= i),
        (n[11] *= s),
        this
      );
    }
    getMaxScaleOnAxis() {
      const t = this.elements,
        n = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
        r = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
        i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
      return Math.sqrt(Math.max(n, r, i));
    }
    makeTranslation(t, n, r) {
      return (
        t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, n, 0, 0, 1, r, 0, 0, 0, 1),
        this
      );
    }
    makeRotationX(t) {
      const n = Math.cos(t),
        r = Math.sin(t);
      return (this.set(1, 0, 0, 0, 0, n, -r, 0, 0, r, n, 0, 0, 0, 0, 1), this);
    }
    makeRotationY(t) {
      const n = Math.cos(t),
        r = Math.sin(t);
      return (this.set(n, 0, r, 0, 0, 1, 0, 0, -r, 0, n, 0, 0, 0, 0, 1), this);
    }
    makeRotationZ(t) {
      const n = Math.cos(t),
        r = Math.sin(t);
      return (this.set(n, -r, 0, 0, r, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    makeRotationAxis(t, n) {
      const r = Math.cos(n),
        i = Math.sin(n),
        s = 1 - r,
        a = t.x,
        o = t.y,
        l = t.z,
        u = s * a,
        f = s * o;
      return (
        this.set(
          u * a + r,
          u * o - i * l,
          u * l + i * o,
          0,
          u * o + i * l,
          f * o + r,
          f * l - i * a,
          0,
          u * l - i * o,
          f * l + i * a,
          s * l * l + r,
          0,
          0,
          0,
          0,
          1,
        ),
        this
      );
    }
    makeScale(t, n, r) {
      return (this.set(t, 0, 0, 0, 0, n, 0, 0, 0, 0, r, 0, 0, 0, 0, 1), this);
    }
    makeShear(t, n, r, i, s, a) {
      return (this.set(1, r, s, 0, t, 1, a, 0, n, i, 1, 0, 0, 0, 0, 1), this);
    }
    compose(t, n, r) {
      const i = this.elements,
        s = n._x,
        a = n._y,
        o = n._z,
        l = n._w,
        u = s + s,
        f = a + a,
        p = o + o,
        d = s * u,
        c = s * f,
        h = s * p,
        g = a * f,
        b = a * p,
        M = o * p,
        y = l * u,
        m = l * f,
        S = l * p,
        C = r.x,
        E = r.y,
        A = r.z;
      return (
        (i[0] = (1 - (g + M)) * C),
        (i[1] = (c + S) * C),
        (i[2] = (h - m) * C),
        (i[3] = 0),
        (i[4] = (c - S) * E),
        (i[5] = (1 - (d + M)) * E),
        (i[6] = (b + y) * E),
        (i[7] = 0),
        (i[8] = (h + m) * A),
        (i[9] = (b - y) * A),
        (i[10] = (1 - (d + g)) * A),
        (i[11] = 0),
        (i[12] = t.x),
        (i[13] = t.y),
        (i[14] = t.z),
        (i[15] = 1),
        this
      );
    }
    decompose(t, n, r) {
      const i = this.elements;
      ((t.x = i[12]), (t.y = i[13]), (t.z = i[14]));
      const s = this.determinantAffine();
      if (s === 0) return (r.set(1, 1, 1), n.identity(), this);
      let a = oc.set(i[0], i[1], i[2]).length();
      const o = oc.set(i[4], i[5], i[6]).length(),
        l = oc.set(i[8], i[9], i[10]).length();
      (s < 0 && (a = -a), Es.copy(this));
      const u = 1 / a,
        f = 1 / o,
        p = 1 / l;
      return (
        (Es.elements[0] *= u),
        (Es.elements[1] *= u),
        (Es.elements[2] *= u),
        (Es.elements[4] *= f),
        (Es.elements[5] *= f),
        (Es.elements[6] *= f),
        (Es.elements[8] *= p),
        (Es.elements[9] *= p),
        (Es.elements[10] *= p),
        n.setFromRotationMatrix(Es),
        (r.x = a),
        (r.y = o),
        (r.z = l),
        this
      );
    }
    makePerspective(t, n, r, i, s, a, o = Ss, l = !1) {
      const u = this.elements,
        f = (2 * s) / (n - t),
        p = (2 * s) / (r - i),
        d = (n + t) / (n - t),
        c = (r + i) / (r - i);
      let h, g;
      if (l) ((h = s / (a - s)), (g = (a * s) / (a - s)));
      else if (o === Ss) ((h = -(a + s) / (a - s)), (g = (-2 * a * s) / (a - s)));
      else if (o === Xu) ((h = -a / (a - s)), (g = (-a * s) / (a - s)));
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return (
        (u[0] = f),
        (u[4] = 0),
        (u[8] = d),
        (u[12] = 0),
        (u[1] = 0),
        (u[5] = p),
        (u[9] = c),
        (u[13] = 0),
        (u[2] = 0),
        (u[6] = 0),
        (u[10] = h),
        (u[14] = g),
        (u[3] = 0),
        (u[7] = 0),
        (u[11] = -1),
        (u[15] = 0),
        this
      );
    }
    makeOrthographic(t, n, r, i, s, a, o = Ss, l = !1) {
      const u = this.elements,
        f = 2 / (n - t),
        p = 2 / (r - i),
        d = -(n + t) / (n - t),
        c = -(r + i) / (r - i);
      let h, g;
      if (l) ((h = 1 / (a - s)), (g = a / (a - s)));
      else if (o === Ss) ((h = -2 / (a - s)), (g = -(a + s) / (a - s)));
      else if (o === Xu) ((h = -1 / (a - s)), (g = -s / (a - s)));
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return (
        (u[0] = f),
        (u[4] = 0),
        (u[8] = 0),
        (u[12] = d),
        (u[1] = 0),
        (u[5] = p),
        (u[9] = 0),
        (u[13] = c),
        (u[2] = 0),
        (u[6] = 0),
        (u[10] = h),
        (u[14] = g),
        (u[3] = 0),
        (u[7] = 0),
        (u[11] = 0),
        (u[15] = 1),
        this
      );
    }
    equals(t) {
      const n = this.elements,
        r = t.elements;
      for (let i = 0; i < 16; i++) if (n[i] !== r[i]) return !1;
      return !0;
    }
    fromArray(t, n = 0) {
      for (let r = 0; r < 16; r++) this.elements[r] = t[r + n];
      return this;
    }
    toArray(t = [], n = 0) {
      const r = this.elements;
      return (
        (t[n] = r[0]),
        (t[n + 1] = r[1]),
        (t[n + 2] = r[2]),
        (t[n + 3] = r[3]),
        (t[n + 4] = r[4]),
        (t[n + 5] = r[5]),
        (t[n + 6] = r[6]),
        (t[n + 7] = r[7]),
        (t[n + 8] = r[8]),
        (t[n + 9] = r[9]),
        (t[n + 10] = r[10]),
        (t[n + 11] = r[11]),
        (t[n + 12] = r[12]),
        (t[n + 13] = r[13]),
        (t[n + 14] = r[14]),
        (t[n + 15] = r[15]),
        t
      );
    }
  },
  oc = new Ne(),
  Es = new dn(),
  WT = new Ne(0, 0, 0),
  $T = new Ne(1, 1, 1),
  ro = new Ne(),
  hd = new Ne(),
  Zi = new Ne(),
  T2 = new dn(),
  P2 = new Cr(),
  Yu = class yS {
    constructor(t = 0, n = 0, r = 0, i = yS.DEFAULT_ORDER) {
      ((this.isEuler = !0), (this._x = t), (this._y = n), (this._z = r), (this._order = i));
    }
    get x() {
      return this._x;
    }
    set x(t) {
      ((this._x = t), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(t) {
      ((this._y = t), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(t) {
      ((this._z = t), this._onChangeCallback());
    }
    get order() {
      return this._order;
    }
    set order(t) {
      ((this._order = t), this._onChangeCallback());
    }
    set(t, n, r, i = this._order) {
      return ((this._x = t), (this._y = n), (this._z = r), (this._order = i), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
      return ((this._x = t._x), (this._y = t._y), (this._z = t._z), (this._order = t._order), this._onChangeCallback(), this);
    }
    setFromRotationMatrix(t, n = this._order, r = !0) {
      const i = t.elements,
        s = i[0],
        a = i[4],
        o = i[8],
        l = i[1],
        u = i[5],
        f = i[9],
        p = i[2],
        d = i[6],
        c = i[10];
      switch (n) {
        case "XYZ":
          ((this._y = Math.asin(pn(o, -1, 1))),
            Math.abs(o) < 0.9999999 ? ((this._x = Math.atan2(-f, c)), (this._z = Math.atan2(-a, s))) : ((this._x = Math.atan2(d, u)), (this._z = 0)));
          break;
        case "YXZ":
          ((this._x = Math.asin(-pn(f, -1, 1))),
            Math.abs(f) < 0.9999999 ? ((this._y = Math.atan2(o, c)), (this._z = Math.atan2(l, u))) : ((this._y = Math.atan2(-p, s)), (this._z = 0)));
          break;
        case "ZXY":
          ((this._x = Math.asin(pn(d, -1, 1))),
            Math.abs(d) < 0.9999999 ? ((this._y = Math.atan2(-p, c)), (this._z = Math.atan2(-a, u))) : ((this._y = 0), (this._z = Math.atan2(l, s))));
          break;
        case "ZYX":
          ((this._y = Math.asin(-pn(p, -1, 1))),
            Math.abs(p) < 0.9999999 ? ((this._x = Math.atan2(d, c)), (this._z = Math.atan2(l, s))) : ((this._x = 0), (this._z = Math.atan2(-a, u))));
          break;
        case "YZX":
          ((this._z = Math.asin(pn(l, -1, 1))),
            Math.abs(l) < 0.9999999 ? ((this._x = Math.atan2(-f, u)), (this._y = Math.atan2(-p, s))) : ((this._x = 0), (this._y = Math.atan2(o, c))));
          break;
        case "XZY":
          ((this._z = Math.asin(-pn(a, -1, 1))),
            Math.abs(a) < 0.9999999 ? ((this._x = Math.atan2(d, u)), (this._y = Math.atan2(o, s))) : ((this._x = Math.atan2(-f, c)), (this._y = 0)));
          break;
        default:
          Kt("Euler: .setFromRotationMatrix() encountered an unknown order: " + n);
      }
      return ((this._order = n), r === !0 && this._onChangeCallback(), this);
    }
    setFromQuaternion(t, n, r) {
      return (T2.makeRotationFromQuaternion(t), this.setFromRotationMatrix(T2, n, r));
    }
    setFromVector3(t, n = this._order) {
      return this.set(t.x, t.y, t.z, n);
    }
    reorder(t) {
      return (P2.setFromEuler(this), this.setFromQuaternion(P2, t));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
    }
    fromArray(t) {
      return ((this._x = t[0]), (this._y = t[1]), (this._z = t[2]), t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this);
    }
    toArray(t = [], n = 0) {
      return ((t[n] = this._x), (t[n + 1] = this._y), (t[n + 2] = this._z), (t[n + 3] = this._order), t);
    }
    _onChange(t) {
      return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._order);
    }
  };
Yu.DEFAULT_ORDER = "XYZ";
var _v = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = ((1 << e) | 0) >>> 0;
    }
    enable(e) {
      this.mask |= (1 << e) | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= (1 << e) | 0;
    }
    disable(e) {
      this.mask &= ~((1 << e) | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return (this.mask & ((1 << e) | 0)) !== 0;
    }
  },
  YT = 0,
  R2 = new Ne(),
  lc = new Cr(),
  ya = new dn(),
  md = new Ne(),
  Zu = new Ne(),
  ZT = new Ne(),
  JT = new Cr(),
  C2 = new Ne(1, 0, 0),
  L2 = new Ne(0, 1, 0),
  I2 = new Ne(0, 0, 1),
  D2 = { type: "added" },
  QT = { type: "removed" },
  cc = { type: "childadded", child: null },
  yv = { type: "childremoved", child: null },
  Fr = class Ch extends no {
    constructor() {
      (super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: YT++ }),
        (this.uuid = Vs()),
        (this.name = ""),
        (this.type = "Object3D"),
        (this.parent = null),
        (this.children = []),
        (this.up = Ch.DEFAULT_UP.clone()));
      const t = new Ne(),
        n = new Yu(),
        r = new Cr(),
        i = new Ne(1, 1, 1);
      function s() {
        r.setFromEuler(n, !1);
      }
      function a() {
        n.setFromQuaternion(r, void 0, !1);
      }
      (n._onChange(s),
        r._onChange(a),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: t },
          rotation: { configurable: !0, enumerable: !0, value: n },
          quaternion: { configurable: !0, enumerable: !0, value: r },
          scale: { configurable: !0, enumerable: !0, value: i },
          modelViewMatrix: { value: new dn() },
          normalMatrix: { value: new vn() },
        }),
        (this.matrix = new dn()),
        (this.matrixWorld = new dn()),
        (this.matrixAutoUpdate = Ch.DEFAULT_MATRIX_AUTO_UPDATE),
        (this.matrixWorldAutoUpdate = Ch.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new _v()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.customDepthMaterial = void 0),
        (this.customDistanceMaterial = void 0),
        (this.static = !1),
        (this.userData = {}),
        (this.pivot = null));
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(t),
        this.matrix.decompose(this.position, this.quaternion, this.scale),
        this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot));
    }
    applyQuaternion(t) {
      return (this.quaternion.premultiply(t), this);
    }
    setRotationFromAxisAngle(t, n) {
      this.quaternion.setFromAxisAngle(t, n);
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t);
    }
    rotateOnAxis(t, n) {
      return (lc.setFromAxisAngle(t, n), this.quaternion.multiply(lc), this);
    }
    rotateOnWorldAxis(t, n) {
      return (lc.setFromAxisAngle(t, n), this.quaternion.premultiply(lc), this);
    }
    rotateX(t) {
      return this.rotateOnAxis(C2, t);
    }
    rotateY(t) {
      return this.rotateOnAxis(L2, t);
    }
    rotateZ(t) {
      return this.rotateOnAxis(I2, t);
    }
    translateOnAxis(t, n) {
      return (R2.copy(t).applyQuaternion(this.quaternion), this.position.add(R2.multiplyScalar(n)), this);
    }
    translateX(t) {
      return this.translateOnAxis(C2, t);
    }
    translateY(t) {
      return this.translateOnAxis(L2, t);
    }
    translateZ(t) {
      return this.translateOnAxis(I2, t);
    }
    localToWorld(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld));
    }
    worldToLocal(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(ya.copy(this.matrixWorld).invert()));
    }
    lookAt(t, n, r) {
      t.isVector3 ? md.copy(t) : md.set(t, n, r);
      const i = this.parent;
      (this.updateWorldMatrix(!0, !1),
        Zu.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? ya.lookAt(Zu, md, this.up) : ya.lookAt(md, Zu, this.up),
        this.quaternion.setFromRotationMatrix(ya),
        i && (ya.extractRotation(i.matrixWorld), lc.setFromRotationMatrix(ya), this.quaternion.premultiply(lc.invert())));
    }
    add(t) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.add(arguments[n]);
        return this;
      }
      return t === this
        ? (cn("Object3D.add: object can't be added as a child of itself.", t), this)
        : (t && t.isObject3D
            ? (t.removeFromParent(),
              (t.parent = this),
              this.children.push(t),
              t.dispatchEvent(D2),
              (cc.child = t),
              this.dispatchEvent(cc),
              (cc.child = null))
            : cn("Object3D.add: object not an instance of THREE.Object3D.", t),
          this);
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let r = 0; r < arguments.length; r++) this.remove(arguments[r]);
        return this;
      }
      const n = this.children.indexOf(t);
      return (
        n !== -1 && ((t.parent = null), this.children.splice(n, 1), t.dispatchEvent(QT), (yv.child = t), this.dispatchEvent(yv), (yv.child = null)),
        this
      );
    }
    removeFromParent() {
      const t = this.parent;
      return (t !== null && t.remove(this), this);
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        ya.copy(this.matrixWorld).invert(),
        t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), ya.multiply(t.parent.matrixWorld)),
        t.applyMatrix4(ya),
        t.removeFromParent(),
        (t.parent = this),
        this.children.push(t),
        t.updateWorldMatrix(!1, !0),
        t.dispatchEvent(D2),
        (cc.child = t),
        this.dispatchEvent(cc),
        (cc.child = null),
        this
      );
    }
    getObjectById(t) {
      return this.getObjectByProperty("id", t);
    }
    getObjectByName(t) {
      return this.getObjectByProperty("name", t);
    }
    getObjectByProperty(t, n) {
      if (this[t] === n) return this;
      for (let r = 0, i = this.children.length; r < i; r++) {
        const a = this.children[r].getObjectByProperty(t, n);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(t, n, r = []) {
      this[t] === n && r.push(this);
      const i = this.children;
      for (let s = 0, a = i.length; s < a; s++) i[s].getObjectsByProperty(t, n, r);
      return r;
    }
    getWorldPosition(t) {
      return (this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld));
    }
    getWorldQuaternion(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Zu, t, ZT), t);
    }
    getWorldScale(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Zu, JT, t), t);
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      const n = this.matrixWorld.elements;
      return t.set(n[8], n[9], n[10]).normalize();
    }
    raycast() {}
    intersectsFrustum() {
      return !0;
    }
    traverse(t) {
      t(this);
      const n = this.children;
      for (let r = 0, i = n.length; r < i; r++) n[r].traverse(t);
    }
    traverseVisible(t) {
      if (this.visible === !1) return;
      t(this);
      const n = this.children;
      for (let r = 0, i = n.length; r < i; r++) n[r].traverseVisible(t);
    }
    traverseAncestors(t) {
      const n = this.parent;
      n !== null && (t(n), n.traverseAncestors(t));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      const t = this.pivot;
      if (t !== null) {
        const n = t.x,
          r = t.y,
          i = t.z,
          s = this.matrix.elements;
        ((s[12] += n - s[0] * n - s[4] * r - s[8] * i),
          (s[13] += r - s[1] * n - s[5] * r - s[9] * i),
          (s[14] += i - s[2] * n - s[6] * r - s[10] * i));
      }
      this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || t) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (t = !0)));
      const n = this.children;
      for (let r = 0, i = n.length; r < i; r++) n[r].updateMatrixWorld(t);
    }
    updateWorldMatrix(t, n, r = !1) {
      const i = this.parent;
      if (
        (t === !0 && i !== null && i.updateWorldMatrix(!0, !1),
        this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || r) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (r = !0)),
        n === !0)
      ) {
        const s = this.children;
        for (let a = 0, o = s.length; a < o; a++) s[a].updateWorldMatrix(!1, !0, r);
      }
    }
    toJSON(t) {
      const n = t === void 0 || typeof t == "string",
        r = {};
      n &&
        ((t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }),
        (r.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
      const i = {};
      ((i.uuid = this.uuid),
        (i.type = this.type),
        (i.name = this.name),
        (i.castShadow = this.castShadow),
        (i.receiveShadow = this.receiveShadow),
        (i.visible = this.visible),
        (i.frustumCulled = this.frustumCulled),
        (i.renderOrder = this.renderOrder),
        (i.static = this.static),
        (i.matrixAutoUpdate = this.matrixAutoUpdate),
        Object.keys(this.userData).length > 0 && (i.userData = this.userData),
        (i.layers = this.layers.mask),
        (i.matrix = this.matrix.toArray()),
        (i.up = this.up.toArray()),
        this.pivot !== null && (i.pivot = this.pivot.toArray()),
        this.morphTargetDictionary !== void 0 && (i.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)),
        this.morphTargetInfluences !== void 0 && (i.morphTargetInfluences = this.morphTargetInfluences.slice()),
        this.isInstancedMesh &&
          ((i.type = "InstancedMesh"),
          (i.count = this.count),
          (i.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())),
        this.isBatchedMesh &&
          ((i.type = "BatchedMesh"),
          (i.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (i.sortObjects = this.sortObjects),
          (i.drawRanges = this._drawRanges),
          (i.reservedRanges = this._reservedRanges),
          (i.geometryInfo = this._geometryInfo.map((o) => ({
            ...o,
            boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
            boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0,
          }))),
          (i.instanceInfo = this._instanceInfo.map((o) => ({ ...o }))),
          (i.availableInstanceIds = this._availableInstanceIds.slice()),
          (i.availableGeometryIds = this._availableGeometryIds.slice()),
          (i.nextIndexStart = this._nextIndexStart),
          (i.nextVertexStart = this._nextVertexStart),
          (i.geometryCount = this._geometryCount),
          (i.maxInstanceCount = this._maxInstanceCount),
          (i.maxVertexCount = this._maxVertexCount),
          (i.maxIndexCount = this._maxIndexCount),
          (i.geometryInitialized = this._geometryInitialized),
          (i.matricesTexture = this._matricesTexture.toJSON(t)),
          (i.indirectTexture = this._indirectTexture.toJSON(t)),
          this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)),
          this.boundingSphere !== null && (i.boundingSphere = this.boundingSphere.toJSON()),
          this.boundingBox !== null && (i.boundingBox = this.boundingBox.toJSON())));
      function s(o, l) {
        return (o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid);
      }
      if (this.isScene)
        (this.background &&
          (this.background.isColor
            ? (i.background = this.background.toJSON())
            : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (i.environment = this.environment.toJSON(t).uuid));
      else if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = s(t.geometries, this.geometry);
        const o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          const l = o.shapes;
          if (Array.isArray(l))
            for (let u = 0, f = l.length; u < f; u++) {
              const p = l[u];
              s(t.shapes, p);
            }
          else s(t.shapes, l);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((i.bindMode = this.bindMode),
          (i.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), (i.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      )
        if (Array.isArray(this.material)) {
          const o = [];
          for (let l = 0, u = this.material.length; l < u; l++) o.push(s(t.materials, this.material[l]));
          i.material = o;
        } else i.material = s(t.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let o = 0; o < this.children.length; o++) i.children.push(this.children[o].toJSON(t).object);
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          const l = this.animations[o];
          i.animations.push(s(t.animations, l));
        }
      }
      if (n) {
        const o = a(t.geometries),
          l = a(t.materials),
          u = a(t.textures),
          f = a(t.images),
          p = a(t.shapes),
          d = a(t.skeletons),
          c = a(t.animations),
          h = a(t.nodes);
        (o.length > 0 && (r.geometries = o),
          l.length > 0 && (r.materials = l),
          u.length > 0 && (r.textures = u),
          f.length > 0 && (r.images = f),
          p.length > 0 && (r.shapes = p),
          d.length > 0 && (r.skeletons = d),
          c.length > 0 && (r.animations = c),
          h.length > 0 && (r.nodes = h));
      }
      return ((r.object = i), r);
      function a(o) {
        const l = [];
        for (const u in o) {
          const f = o[u];
          (delete f.metadata, l.push(f));
        }
        return l;
      }
    }
    clone(t) {
      return new this.constructor().copy(this, t);
    }
    copy(t, n = !0) {
      if (
        ((this.name = t.name),
        this.up.copy(t.up),
        this.position.copy(t.position),
        (this.rotation.order = t.rotation.order),
        this.quaternion.copy(t.quaternion),
        this.scale.copy(t.scale),
        (this.pivot = t.pivot !== null ? t.pivot.clone() : null),
        this.matrix.copy(t.matrix),
        this.matrixWorld.copy(t.matrixWorld),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
        (this.layers.mask = t.layers.mask),
        (this.visible = t.visible),
        (this.castShadow = t.castShadow),
        (this.receiveShadow = t.receiveShadow),
        (this.frustumCulled = t.frustumCulled),
        (this.renderOrder = t.renderOrder),
        (this.static = t.static),
        (this.animations = t.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        n === !0)
      )
        for (let r = 0; r < t.children.length; r++) {
          const i = t.children[r];
          this.add(i.clone());
        }
      return this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
((Fr.DEFAULT_UP = new Ne(0, 1, 0)), (Fr.DEFAULT_MATRIX_AUTO_UPDATE = !0), (Fr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0));
var br = class extends Fr {
    constructor() {
      (super(), (this.isGroup = !0), (this.type = "Group"));
    }
  },
  KT = { type: "move" },
  xv = class {
    constructor() {
      ((this._targetRay = null), (this._grip = null), (this._hand = null));
    }
    getHandSpace() {
      return (
        this._hand === null &&
          ((this._hand = new br()),
          (this._hand.matrixAutoUpdate = !1),
          (this._hand.visible = !1),
          (this._hand.joints = {}),
          (this._hand.inputState = { pinching: !1 })),
        this._hand
      );
    }
    getTargetRaySpace() {
      return (
        this._targetRay === null &&
          ((this._targetRay = new br()),
          (this._targetRay.matrixAutoUpdate = !1),
          (this._targetRay.visible = !1),
          (this._targetRay.hasLinearVelocity = !1),
          (this._targetRay.linearVelocity = new Ne()),
          (this._targetRay.hasAngularVelocity = !1),
          (this._targetRay.angularVelocity = new Ne())),
        this._targetRay
      );
    }
    getGripSpace() {
      return (
        this._grip === null &&
          ((this._grip = new br()),
          (this._grip.matrixAutoUpdate = !1),
          (this._grip.visible = !1),
          (this._grip.hasLinearVelocity = !1),
          (this._grip.linearVelocity = new Ne()),
          (this._grip.hasAngularVelocity = !1),
          (this._grip.angularVelocity = new Ne()),
          (this._grip.eventsEnabled = !1)),
        this._grip
      );
    }
    dispatchEvent(e) {
      return (
        this._targetRay !== null && this._targetRay.dispatchEvent(e),
        this._grip !== null && this._grip.dispatchEvent(e),
        this._hand !== null && this._hand.dispatchEvent(e),
        this
      );
    }
    connect(e) {
      if (e && e.hand) {
        const t = this._hand;
        if (t) for (const n of e.hand.values()) this._getHandJoint(t, n);
      }
      return (this.dispatchEvent({ type: "connected", data: e }), this);
    }
    disconnect(e) {
      return (
        this.dispatchEvent({ type: "disconnected", data: e }),
        this._targetRay !== null && (this._targetRay.visible = !1),
        this._grip !== null && (this._grip.visible = !1),
        this._hand !== null && (this._hand.visible = !1),
        this
      );
    }
    update(e, t, n) {
      let r = null,
        i = null,
        s = null;
      const a = this._targetRay,
        o = this._grip,
        l = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred") {
        if (l && e.hand) {
          s = !0;
          for (const h of e.hand.values()) {
            const g = t.getJointPose(h, n),
              b = this._getHandJoint(l, h);
            (g !== null &&
              (b.matrix.fromArray(g.transform.matrix),
              b.matrix.decompose(b.position, b.quaternion, b.scale),
              (b.matrixWorldNeedsUpdate = !0),
              (b.jointRadius = g.radius)),
              (b.visible = g !== null));
          }
          const u = l.joints["index-finger-tip"],
            f = l.joints["thumb-tip"],
            p = u.position.distanceTo(f.position),
            d = 0.02,
            c = 0.005;
          l.inputState.pinching && p > d + c
            ? ((l.inputState.pinching = !1), this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this }))
            : !l.inputState.pinching &&
              p <= d - c &&
              ((l.inputState.pinching = !0), this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
        } else
          o !== null &&
            e.gripSpace &&
            ((i = t.getPose(e.gripSpace, n)),
            i !== null &&
              (o.matrix.fromArray(i.transform.matrix),
              o.matrix.decompose(o.position, o.quaternion, o.scale),
              (o.matrixWorldNeedsUpdate = !0),
              i.linearVelocity ? ((o.hasLinearVelocity = !0), o.linearVelocity.copy(i.linearVelocity)) : (o.hasLinearVelocity = !1),
              i.angularVelocity ? ((o.hasAngularVelocity = !0), o.angularVelocity.copy(i.angularVelocity)) : (o.hasAngularVelocity = !1),
              o.eventsEnabled && o.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
        a !== null &&
          ((r = t.getPose(e.targetRaySpace, n)),
          r === null && i !== null && (r = i),
          r !== null &&
            (a.matrix.fromArray(r.transform.matrix),
            a.matrix.decompose(a.position, a.quaternion, a.scale),
            (a.matrixWorldNeedsUpdate = !0),
            r.linearVelocity ? ((a.hasLinearVelocity = !0), a.linearVelocity.copy(r.linearVelocity)) : (a.hasLinearVelocity = !1),
            r.angularVelocity ? ((a.hasAngularVelocity = !0), a.angularVelocity.copy(r.angularVelocity)) : (a.hasAngularVelocity = !1),
            this.dispatchEvent(KT)));
      }
      return (a !== null && (a.visible = r !== null), o !== null && (o.visible = i !== null), l !== null && (l.visible = s !== null), this);
    }
    _getHandJoint(e, t) {
      if (e.joints[t.jointName] === void 0) {
        const n = new br();
        ((n.matrixAutoUpdate = !1), (n.visible = !1), (e.joints[t.jointName] = n), e.add(n));
      }
      return e.joints[t.jointName];
    }
  },
  N2 = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  io = { h: 0, s: 0, l: 0 },
  vd = { h: 0, s: 0, l: 0 };
function Sv(e, t, n) {
  return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e);
}
var rn = class {
    constructor(e, t, n) {
      return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(e, t, n));
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        const r = e;
        r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return ((this.r = e), (this.g = e), (this.b = e), this);
    }
    setHex(e, t = ei) {
      return (
        (e = Math.floor(e)),
        (this.r = ((e >> 16) & 255) / 255),
        (this.g = ((e >> 8) & 255) / 255),
        (this.b = (e & 255) / 255),
        wn.colorSpaceToWorking(this, t),
        this
      );
    }
    setRGB(e, t, n, r = wn.workingColorSpace) {
      return ((this.r = e), (this.g = t), (this.b = n), wn.colorSpaceToWorking(this, r), this);
    }
    setHSL(e, t, n, r = wn.workingColorSpace) {
      if (((e = fv(e, 1)), (t = pn(t, 0, 1)), (n = pn(n, 0, 1)), t === 0)) this.r = this.g = this.b = n;
      else {
        const i = n <= 0.5 ? n * (1 + t) : n + t - n * t,
          s = 2 * n - i;
        ((this.r = Sv(s, i, e + 1 / 3)), (this.g = Sv(s, i, e)), (this.b = Sv(s, i, e - 1 / 3)));
      }
      return (wn.colorSpaceToWorking(this, r), this);
    }
    setStyle(e, t = ei) {
      function n(i) {
        i !== void 0 && parseFloat(i) < 1 && Kt("Color: Alpha component of " + e + " will be ignored.");
      }
      let r;
      if ((r = /^(\w+)\(([^\)]*)\)/.exec(e))) {
        let i;
        const s = r[1],
          a = r[2];
        switch (s) {
          case "rgb":
          case "rgba":
            if ((i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)))
              return (
                n(i[4]),
                this.setRGB(
                  Math.min(255, parseInt(i[1], 10)) / 255,
                  Math.min(255, parseInt(i[2], 10)) / 255,
                  Math.min(255, parseInt(i[3], 10)) / 255,
                  t,
                )
              );
            if (
              (i =
                /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (
                n(i[4]),
                this.setRGB(Math.min(100, parseFloat(i[1])) / 100, Math.min(100, parseFloat(i[2])) / 100, Math.min(100, parseFloat(i[3])) / 100, t)
              );
            break;
          case "hsl":
          case "hsla":
            if (
              (i =
                /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t));
            break;
          default:
            Kt("Color: Unknown color model " + e);
        }
      } else if ((r = /^\#([A-Fa-f\d]+)$/.exec(e))) {
        const i = r[1],
          s = i.length;
        if (s === 3) return this.setRGB(parseInt(i.charAt(0), 16) / 15, parseInt(i.charAt(1), 16) / 15, parseInt(i.charAt(2), 16) / 15, t);
        if (s === 6) return this.setHex(parseInt(i, 16), t);
        Kt("Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = ei) {
      const n = N2[e.toLowerCase()];
      return (n !== void 0 ? this.setHex(n, t) : Kt("Color: Unknown color " + e), this);
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
    }
    copySRGBToLinear(e) {
      return ((this.r = _a(e.r)), (this.g = _a(e.g)), (this.b = _a(e.b)), this);
    }
    copyLinearToSRGB(e) {
      return ((this.r = sc(e.r)), (this.g = sc(e.g)), (this.b = sc(e.b)), this);
    }
    convertSRGBToLinear() {
      return (this.copySRGBToLinear(this), this);
    }
    convertLinearToSRGB() {
      return (this.copyLinearToSRGB(this), this);
    }
    getHex(e = ei) {
      return (
        wn.workingToColorSpace(Mi.copy(this), e),
        Math.round(pn(Mi.r * 255, 0, 255)) * 65536 + Math.round(pn(Mi.g * 255, 0, 255)) * 256 + Math.round(pn(Mi.b * 255, 0, 255))
      );
    }
    getHexString(e = ei) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = wn.workingColorSpace) {
      wn.workingToColorSpace(Mi.copy(this), t);
      const n = Mi.r,
        r = Mi.g,
        i = Mi.b,
        s = Math.max(n, r, i),
        a = Math.min(n, r, i);
      let o, l;
      const u = (a + s) / 2;
      if (a === s) ((o = 0), (l = 0));
      else {
        const f = s - a;
        switch (((l = u <= 0.5 ? f / (s + a) : f / (2 - s - a)), s)) {
          case n:
            o = (r - i) / f + (r < i ? 6 : 0);
            break;
          case r:
            o = (i - n) / f + 2;
            break;
          case i:
            o = (n - r) / f + 4;
            break;
        }
        o /= 6;
      }
      return ((e.h = o), (e.s = l), (e.l = u), e);
    }
    getRGB(e, t = wn.workingColorSpace) {
      return (wn.workingToColorSpace(Mi.copy(this), t), (e.r = Mi.r), (e.g = Mi.g), (e.b = Mi.b), e);
    }
    getStyle(e = ei) {
      wn.workingToColorSpace(Mi.copy(this), e);
      const t = Mi.r,
        n = Mi.g,
        r = Mi.b;
      return e !== ei
        ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`
        : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
    }
    offsetHSL(e, t, n) {
      return (this.getHSL(io), this.setHSL(io.h + e, io.s + t, io.l + n));
    }
    add(e) {
      return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
    }
    addColors(e, t) {
      return ((this.r = e.r + t.r), (this.g = e.g + t.g), (this.b = e.b + t.b), this);
    }
    addScalar(e) {
      return ((this.r += e), (this.g += e), (this.b += e), this);
    }
    sub(e) {
      return ((this.r = Math.max(0, this.r - e.r)), (this.g = Math.max(0, this.g - e.g)), (this.b = Math.max(0, this.b - e.b)), this);
    }
    multiply(e) {
      return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
    }
    multiplyScalar(e) {
      return ((this.r *= e), (this.g *= e), (this.b *= e), this);
    }
    lerp(e, t) {
      return ((this.r += (e.r - this.r) * t), (this.g += (e.g - this.g) * t), (this.b += (e.b - this.b) * t), this);
    }
    lerpColors(e, t, n) {
      return ((this.r = e.r + (t.r - e.r) * n), (this.g = e.g + (t.g - e.g) * n), (this.b = e.b + (t.b - e.b) * n), this);
    }
    lerpHSL(e, t) {
      (this.getHSL(io), e.getHSL(vd));
      const n = $u(io.h, vd.h, t),
        r = $u(io.s, vd.s, t),
        i = $u(io.l, vd.l, t);
      return (this.setHSL(n, r, i), this);
    }
    setFromVector3(e) {
      return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
    }
    applyMatrix3(e) {
      const t = this.r,
        n = this.g,
        r = this.b,
        i = e.elements;
      return ((this.r = i[0] * t + i[3] * n + i[6] * r), (this.g = i[1] * t + i[4] * n + i[7] * r), (this.b = i[2] * t + i[5] * n + i[8] * r), this);
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return ((this.r = e[t]), (this.g = e[t + 1]), (this.b = e[t + 2]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.r = e.getX(t)), (this.g = e.getY(t)), (this.b = e.getZ(t)), this);
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      (yield this.r, yield this.g, yield this.b);
    }
  },
  Mi = new rn();
rn.NAMES = N2;
var e4 = class xS {
    constructor(t, n = 1, r = 1e3) {
      ((this.isFog = !0), (this.name = ""), (this.color = new rn(t)), (this.near = n), (this.far = r));
    }
    clone() {
      return new xS(this.color, this.near, this.far);
    }
    toJSON() {
      return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
    }
  },
  O2 = class extends Fr {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new Yu()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new Yu()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.background = e.background !== null ? e.background.clone() : null),
        (this.environment = e.environment !== null ? e.environment.clone() : null),
        (this.fog = e.fog !== null ? e.fog.clone() : null),
        (this.backgroundBlurriness = e.backgroundBlurriness),
        (this.backgroundIntensity = e.backgroundIntensity),
        this.backgroundRotation.copy(e.backgroundRotation),
        (this.environmentIntensity = e.environmentIntensity),
        this.environmentRotation.copy(e.environmentRotation),
        (this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        this
      );
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return (
        this.fog !== null && (t.object.fog = this.fog.toJSON()),
        (t.object.backgroundBlurriness = this.backgroundBlurriness),
        (t.object.backgroundIntensity = this.backgroundIntensity),
        (t.object.backgroundRotation = this.backgroundRotation.toArray()),
        (t.object.environmentIntensity = this.environmentIntensity),
        (t.object.environmentRotation = this.environmentRotation.toArray()),
        t
      );
    }
  },
  ws = new Ne(),
  xa = new Ne(),
  Ev = new Ne(),
  Sa = new Ne(),
  uc = new Ne(),
  pc = new Ne(),
  U2 = new Ne(),
  wv = new Ne(),
  Av = new Ne(),
  Tv = new Ne(),
  Pv = new er(),
  Rv = new er(),
  Cv = new er(),
  so = class Yc {
    constructor(t = new Ne(), n = new Ne(), r = new Ne()) {
      ((this.a = t), (this.b = n), (this.c = r));
    }
    static getNormal(t, n, r, i) {
      (i.subVectors(r, n), ws.subVectors(t, n), i.cross(ws));
      const s = i.lengthSq();
      return s > 0 ? i.multiplyScalar(1 / Math.sqrt(s)) : i.set(0, 0, 0);
    }
    static getBarycoord(t, n, r, i, s) {
      (ws.subVectors(i, n), xa.subVectors(r, n), Ev.subVectors(t, n));
      const a = ws.dot(ws),
        o = ws.dot(xa),
        l = ws.dot(Ev),
        u = xa.dot(xa),
        f = xa.dot(Ev),
        p = a * u - o * o;
      if (p === 0) return (s.set(0, 0, 0), null);
      const d = 1 / p,
        c = (u * l - o * f) * d,
        h = (a * f - o * l) * d;
      return s.set(1 - c - h, h, c);
    }
    static containsPoint(t, n, r, i) {
      return this.getBarycoord(t, n, r, i, Sa) === null ? !1 : Sa.x >= 0 && Sa.y >= 0 && Sa.x + Sa.y <= 1;
    }
    static getInterpolation(t, n, r, i, s, a, o, l) {
      return this.getBarycoord(t, n, r, i, Sa) === null
        ? ((l.x = 0), (l.y = 0), "z" in l && (l.z = 0), "w" in l && (l.w = 0), null)
        : (l.setScalar(0), l.addScaledVector(s, Sa.x), l.addScaledVector(a, Sa.y), l.addScaledVector(o, Sa.z), l);
    }
    static getInterpolatedAttribute(t, n, r, i, s, a) {
      return (
        Pv.setScalar(0),
        Rv.setScalar(0),
        Cv.setScalar(0),
        Pv.fromBufferAttribute(t, n),
        Rv.fromBufferAttribute(t, r),
        Cv.fromBufferAttribute(t, i),
        a.setScalar(0),
        a.addScaledVector(Pv, s.x),
        a.addScaledVector(Rv, s.y),
        a.addScaledVector(Cv, s.z),
        a
      );
    }
    static isFrontFacing(t, n, r, i) {
      return (ws.subVectors(r, n), xa.subVectors(t, n), ws.cross(xa).dot(i) < 0);
    }
    set(t, n, r) {
      return (this.a.copy(t), this.b.copy(n), this.c.copy(r), this);
    }
    setFromPointsAndIndices(t, n, r, i) {
      return (this.a.copy(t[n]), this.b.copy(t[r]), this.c.copy(t[i]), this);
    }
    setFromAttributeAndIndices(t, n, r, i) {
      return (this.a.fromBufferAttribute(t, n), this.b.fromBufferAttribute(t, r), this.c.fromBufferAttribute(t, i), this);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
    }
    getArea() {
      return (ws.subVectors(this.c, this.b), xa.subVectors(this.a, this.b), ws.cross(xa).length() * 0.5);
    }
    getMidpoint(t) {
      return t
        .addVectors(this.a, this.b)
        .add(this.c)
        .multiplyScalar(1 / 3);
    }
    getNormal(t) {
      return Yc.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, n) {
      return Yc.getBarycoord(t, this.a, this.b, this.c, n);
    }
    getInterpolation(t, n, r, i, s) {
      return Yc.getInterpolation(t, this.a, this.b, this.c, n, r, i, s);
    }
    containsPoint(t) {
      return Yc.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
      return Yc.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, n) {
      const r = this.a,
        i = this.b,
        s = this.c;
      let a, o;
      (uc.subVectors(i, r), pc.subVectors(s, r), wv.subVectors(t, r));
      const l = uc.dot(wv),
        u = pc.dot(wv);
      if (l <= 0 && u <= 0) return n.copy(r);
      Av.subVectors(t, i);
      const f = uc.dot(Av),
        p = pc.dot(Av);
      if (f >= 0 && p <= f) return n.copy(i);
      const d = l * p - f * u;
      if (d <= 0 && l >= 0 && f <= 0 && l - f > 0) return ((a = l / (l - f)), n.copy(r).addScaledVector(uc, a));
      Tv.subVectors(t, s);
      const c = uc.dot(Tv),
        h = pc.dot(Tv);
      if (h >= 0 && c <= h) return n.copy(s);
      const g = c * u - l * h;
      if (g <= 0 && u >= 0 && h <= 0) return ((o = u / (u - h)), n.copy(r).addScaledVector(pc, o));
      const b = f * h - c * p;
      if (b <= 0 && p - f >= 0 && c - h >= 0) return (U2.subVectors(s, i), (o = (p - f) / (p - f + (c - h))), n.copy(i).addScaledVector(U2, o));
      const M = 1 / (b + g + d);
      return ((a = g * M), (o = d * M), n.copy(r).addScaledVector(uc, a).addScaledVector(pc, o));
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
  },
  ao = class {
    constructor(e = new Ne(1 / 0, 1 / 0, 1 / 0), t = new Ne(-1 / 0, -1 / 0, -1 / 0)) {
      ((this.isBox3 = !0), (this.min = e), (this.max = t));
    }
    set(e, t) {
      return (this.min.copy(e), this.max.copy(t), this);
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(As.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(As.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      const n = As.copy(t).multiplyScalar(0.5);
      return (this.min.copy(e).sub(n), this.max.copy(e).add(n), this);
    }
    setFromObject(e, t = !1) {
      return (this.makeEmpty(), this.expandByObject(e, t));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return (this.min.copy(e.min), this.max.copy(e.max), this);
    }
    makeEmpty() {
      return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return (this.min.min(e), this.max.max(e), this);
    }
    expandByVector(e) {
      return (this.min.sub(e), this.max.add(e), this);
    }
    expandByScalar(e) {
      return (this.min.addScalar(-e), this.max.addScalar(e), this);
    }
    expandByObject(e, t = !1) {
      e.updateWorldMatrix(!1, !1);
      const n = e.geometry;
      if (n !== void 0) {
        const i = n.getAttribute("position");
        if (t === !0 && i !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0)
          for (let s = 0, a = i.count; s < a; s++)
            (e.isMesh === !0 ? e.getVertexPosition(s, As) : As.fromBufferAttribute(i, s), As.applyMatrix4(e.matrixWorld), this.expandByPoint(As));
        else
          (e.boundingBox !== void 0
            ? (e.boundingBox === null && e.computeBoundingBox(), gd.copy(e.boundingBox))
            : (n.boundingBox === null && n.computeBoundingBox(), gd.copy(n.boundingBox)),
            gd.applyMatrix4(e.matrixWorld),
            this.union(gd));
      }
      const r = e.children;
      for (let i = 0, s = r.length; i < s; i++) this.expandByObject(r[i], t);
      return this;
    }
    containsPoint(e) {
      return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
    }
    containsBox(e) {
      return (
        this.min.x <= e.min.x &&
        e.max.x <= this.max.x &&
        this.min.y <= e.min.y &&
        e.max.y <= this.max.y &&
        this.min.z <= e.min.z &&
        e.max.z <= this.max.z
      );
    }
    getParameter(e, t) {
      return t.set(
        (e.x - this.min.x) / (this.max.x - this.min.x),
        (e.y - this.min.y) / (this.max.y - this.min.y),
        (e.z - this.min.z) / (this.max.z - this.min.z),
      );
    }
    intersectsBox(e) {
      return (
        e.max.x >= this.min.x &&
        e.min.x <= this.max.x &&
        e.max.y >= this.min.y &&
        e.min.y <= this.max.y &&
        e.max.z >= this.min.z &&
        e.min.z <= this.max.z
      );
    }
    intersectsSphere(e) {
      return (this.clampPoint(e.center, As), As.distanceToSquared(e.center) <= e.radius * e.radius);
    }
    intersectsPlane(e) {
      let t, n;
      return (
        e.normal.x > 0
          ? ((t = e.normal.x * this.min.x), (n = e.normal.x * this.max.x))
          : ((t = e.normal.x * this.max.x), (n = e.normal.x * this.min.x)),
        e.normal.y > 0
          ? ((t += e.normal.y * this.min.y), (n += e.normal.y * this.max.y))
          : ((t += e.normal.y * this.max.y), (n += e.normal.y * this.min.y)),
        e.normal.z > 0
          ? ((t += e.normal.z * this.min.z), (n += e.normal.z * this.max.z))
          : ((t += e.normal.z * this.max.z), (n += e.normal.z * this.min.z)),
        t <= -e.constant && n >= -e.constant
      );
    }
    intersectsTriangle(e) {
      if (this.isEmpty()) return !1;
      (this.getCenter(Ju),
        bd.subVectors(this.max, Ju),
        fc.subVectors(e.a, Ju),
        dc.subVectors(e.b, Ju),
        hc.subVectors(e.c, Ju),
        oo.subVectors(dc, fc),
        lo.subVectors(hc, dc),
        Vo.subVectors(fc, hc));
      let t = [
        0,
        -oo.z,
        oo.y,
        0,
        -lo.z,
        lo.y,
        0,
        -Vo.z,
        Vo.y,
        oo.z,
        0,
        -oo.x,
        lo.z,
        0,
        -lo.x,
        Vo.z,
        0,
        -Vo.x,
        -oo.y,
        oo.x,
        0,
        -lo.y,
        lo.x,
        0,
        -Vo.y,
        Vo.x,
        0,
      ];
      return !Lv(t, fc, dc, hc, bd) || ((t = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Lv(t, fc, dc, hc, bd))
        ? !1
        : (Md.crossVectors(oo, lo), (t = [Md.x, Md.y, Md.z]), Lv(t, fc, dc, hc, bd));
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, As).distanceTo(e);
    }
    getBoundingSphere(e) {
      return (this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), (e.radius = this.getSize(As).length() * 0.5)), e);
    }
    intersect(e) {
      return (this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this);
    }
    union(e) {
      return (this.min.min(e.min), this.max.max(e.max), this);
    }
    applyMatrix4(e) {
      return this.isEmpty()
        ? this
        : (Ea[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
          Ea[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
          Ea[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
          Ea[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
          Ea[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
          Ea[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
          Ea[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
          Ea[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
          this.setFromPoints(Ea),
          this);
    }
    translate(e) {
      return (this.min.add(e), this.max.add(e), this);
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
    toJSON() {
      return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(e) {
      return (this.min.fromArray(e.min), this.max.fromArray(e.max), this);
    }
  },
  Ea = [new Ne(), new Ne(), new Ne(), new Ne(), new Ne(), new Ne(), new Ne(), new Ne()],
  As = new Ne(),
  gd = new ao(),
  fc = new Ne(),
  dc = new Ne(),
  hc = new Ne(),
  oo = new Ne(),
  lo = new Ne(),
  Vo = new Ne(),
  Ju = new Ne(),
  bd = new Ne(),
  Md = new Ne(),
  Ho = new Ne();
function Lv(e, t, n, r, i) {
  for (let s = 0, a = e.length - 3; s <= a; s += 3) {
    Ho.fromArray(e, s);
    const o = i.x * Math.abs(Ho.x) + i.y * Math.abs(Ho.y) + i.z * Math.abs(Ho.z),
      l = t.dot(Ho),
      u = n.dot(Ho),
      f = r.dot(Ho);
    if (Math.max(-Math.max(l, u, f), Math.min(l, u, f)) > o) return !1;
  }
  return !0;
}
var zr = new Ne(),
  _d = new It(),
  t4 = 0,
  ti = class extends no {
    constructor(e, t, n = !1) {
      if ((super(), Array.isArray(e))) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      ((this.isBufferAttribute = !0),
        Object.defineProperty(this, "id", { value: t4++ }),
        (this.name = ""),
        (this.array = e),
        (this.itemSize = t),
        (this.count = e !== void 0 ? e.length / t : 0),
        (this.normalized = n),
        (this.usage = g2),
        (this.updateRanges = []),
        (this.gpuType = us),
        (this.version = 0),
        (this._normalizationScale = e !== void 0 ? dd(e) : void 0));
    }
    onUploadCallback() {}
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    setUsage(e) {
      return ((this.usage = e), this);
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return (
        (this.name = e.name),
        (this.array = new e.array.constructor(e.array)),
        (this.itemSize = e.itemSize),
        (this.count = e.count),
        (this.normalized = e.normalized),
        (this.usage = e.usage),
        (this.gpuType = e.gpuType),
        (this._normalizationScale = e._normalizationScale),
        this
      );
    }
    copyAt(e, t, n) {
      ((e *= this.itemSize), (n *= t.itemSize));
      for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
      return this;
    }
    copyArray(e) {
      return (this.array.set(e), this);
    }
    applyMatrix3(e) {
      if (this.itemSize === 2)
        for (let t = 0, n = this.count; t < n; t++) (_d.fromBufferAttribute(this, t), _d.applyMatrix3(e), this.setXY(t, _d.x, _d.y));
      else if (this.itemSize === 3)
        for (let t = 0, n = this.count; t < n; t++) (zr.fromBufferAttribute(this, t), zr.applyMatrix3(e), this.setXYZ(t, zr.x, zr.y, zr.z));
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.count; t < n; t++) (zr.fromBufferAttribute(this, t), zr.applyMatrix4(e), this.setXYZ(t, zr.x, zr.y, zr.z));
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++) (zr.fromBufferAttribute(this, t), zr.applyNormalMatrix(e), this.setXYZ(t, zr.x, zr.y, zr.z));
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++) (zr.fromBufferAttribute(this, t), zr.transformDirection(e), this.setXYZ(t, zr.x, zr.y, zr.z));
      return this;
    }
    set(e, t = 0) {
      return (this.array.set(e, t), this);
    }
    getComponent(e, t) {
      let n = this.array[e * this.itemSize + t];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    setComponent(e, t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.array[e * this.itemSize + t] = n), this);
    }
    getX(e) {
      let t = this.array[e * this.itemSize];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setX(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize] = t), this);
    }
    getY(e) {
      let t = this.array[e * this.itemSize + 1];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setY(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 1] = t), this);
    }
    getZ(e) {
      let t = this.array[e * this.itemSize + 2];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setZ(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 2] = t), this);
    }
    getW(e) {
      let t = this.array[e * this.itemSize + 3];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setW(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 3] = t), this);
    }
    setXY(e, t, n) {
      return (
        (e *= this.itemSize),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        this
      );
    }
    setXYZ(e, t, n, r) {
      return (
        (e *= this.itemSize),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (r = this._normalize(r))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        (this.array[e + 2] = r),
        this
      );
    }
    setXYZW(e, t, n, r, i) {
      return (
        (e *= this.itemSize),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (r = this._normalize(r)), (i = this._normalize(i))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        (this.array[e + 2] = r),
        (this.array[e + 3] = i),
        this
      );
    }
    onUpload(e) {
      return ((this.onUploadCallback = e), this);
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
      return ((e.name = this.name), (e.usage = this.usage), (e.gpuType = this.gpuType), e);
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    _denormalize(e) {
      const t = this._normalizationScale;
      return t !== void 0 ? Math.max(e / t, -1) : dv(e, this.array);
    }
    _normalize(e) {
      const t = this._normalizationScale;
      return t !== void 0 ? Math.round(e * t) : hv(e, this.array);
    }
  },
  Iv = class extends ti {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  },
  F2 = class extends ti {
    constructor(e, t, n) {
      super(new Uint32Array(e), t, n);
    }
  },
  Yt = class extends ti {
    constructor(e, t, n) {
      super(new Float32Array(e), t, n);
    }
  },
  n4 = new ao(),
  Qu = new Ne(),
  Dv = new Ne(),
  co = class {
    constructor(e = new Ne(), t = -1) {
      ((this.isSphere = !0), (this.center = e), (this.radius = t));
    }
    set(e, t) {
      return (this.center.copy(e), (this.radius = t), this);
    }
    setFromPoints(e, t) {
      const n = this.center;
      t !== void 0 ? n.copy(t) : n4.setFromPoints(e).getCenter(n);
      let r = 0;
      for (let i = 0, s = e.length; i < s; i++) r = Math.max(r, n.distanceToSquared(e[i]));
      return ((this.radius = Math.sqrt(r)), this);
    }
    copy(e) {
      return (this.center.copy(e.center), (this.radius = e.radius), this);
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return (this.center.set(0, 0, 0), (this.radius = -1), this);
    }
    containsPoint(e) {
      return e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      const t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      const n = this.center.distanceToSquared(e);
      return (t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t);
    }
    getBoundingBox(e) {
      return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return (this.center.applyMatrix4(e), (this.radius = this.radius * e.getMaxScaleOnAxis()), this);
    }
    translate(e) {
      return (this.center.add(e), this);
    }
    expandByPoint(e) {
      if (this.isEmpty()) return (this.center.copy(e), (this.radius = 0), this);
      Qu.subVectors(e, this.center);
      const t = Qu.lengthSq();
      if (t > this.radius * this.radius) {
        const n = Math.sqrt(t),
          r = (n - this.radius) * 0.5;
        (this.center.addScaledVector(Qu, r / n), (this.radius += r));
      }
      return this;
    }
    union(e) {
      return e.isEmpty()
        ? this
        : this.isEmpty()
          ? (this.copy(e), this)
          : (this.center.equals(e.center) === !0
              ? (this.radius = Math.max(this.radius, e.radius))
              : (Dv.subVectors(e.center, this.center).setLength(e.radius),
                this.expandByPoint(Qu.copy(e.center).add(Dv)),
                this.expandByPoint(Qu.copy(e.center).sub(Dv))),
            this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(e) {
      return ((this.radius = e.radius), this.center.fromArray(e.center), this);
    }
  },
  r4 = 0,
  fs = new dn(),
  Nv = new Fr(),
  mc = new Ne(),
  Ji = new ao(),
  Ku = new ao(),
  ni = new Ne(),
  Pn = class SS extends no {
    constructor() {
      (super(),
        (this.isBufferGeometry = !0),
        Object.defineProperty(this, "id", { value: r4++ }),
        (this.uuid = Vs()),
        (this.name = ""),
        (this.type = "BufferGeometry"),
        (this.index = null),
        (this.indirect = null),
        (this.indirectOffset = 0),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.morphTargetsRelative = !1),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null),
        (this.drawRange = { start: 0, count: 1 / 0 }),
        (this.userData = {}),
        (this._transformed = !1));
    }
    getIndex() {
      return this.index;
    }
    setIndex(t) {
      return (Array.isArray(t) ? (this.index = new (_T(t) ? F2 : Iv)(t, 1)) : (this.index = t), this);
    }
    setIndirect(t, n = 0) {
      return ((this.indirect = t), (this.indirectOffset = n), this);
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t) {
      return this.attributes[t];
    }
    setAttribute(t, n) {
      return ((this.attributes[t] = n), this);
    }
    deleteAttribute(t) {
      return (delete this.attributes[t], this);
    }
    hasAttribute(t) {
      return this.attributes[t] !== void 0;
    }
    addGroup(t, n, r = 0) {
      this.groups.push({ start: t, count: n, materialIndex: r });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t, n) {
      ((this.drawRange.start = t), (this.drawRange.count = n));
    }
    applyMatrix4(t) {
      const n = this.attributes.position;
      n !== void 0 && (n.applyMatrix4(t), (n.needsUpdate = !0));
      const r = this.attributes.normal;
      if (r !== void 0) {
        const s = new vn().getNormalMatrix(t);
        (r.applyNormalMatrix(s), (r.needsUpdate = !0));
      }
      const i = this.attributes.tangent;
      return (
        i !== void 0 && (i.transformDirection(t), (i.needsUpdate = !0)),
        this.boundingBox !== null && this.computeBoundingBox(),
        this.boundingSphere !== null && this.computeBoundingSphere(),
        (this._transformed = !0),
        this
      );
    }
    applyQuaternion(t) {
      return (fs.makeRotationFromQuaternion(t), this.applyMatrix4(fs), this);
    }
    rotateX(t) {
      return (fs.makeRotationX(t), this.applyMatrix4(fs), this);
    }
    rotateY(t) {
      return (fs.makeRotationY(t), this.applyMatrix4(fs), this);
    }
    rotateZ(t) {
      return (fs.makeRotationZ(t), this.applyMatrix4(fs), this);
    }
    translate(t, n, r) {
      return (fs.makeTranslation(t, n, r), this.applyMatrix4(fs), this);
    }
    scale(t, n, r) {
      return (fs.makeScale(t, n, r), this.applyMatrix4(fs), this);
    }
    lookAt(t) {
      return (Nv.lookAt(t), Nv.updateMatrix(), this.applyMatrix4(Nv.matrix), this);
    }
    center() {
      return (this.computeBoundingBox(), this.boundingBox.getCenter(mc).negate(), this.translate(mc.x, mc.y, mc.z), this);
    }
    setFromPoints(t) {
      const n = this.getAttribute("position");
      if (n === void 0) {
        const r = [];
        for (let i = 0, s = t.length; i < s; i++) {
          const a = t[i];
          r.push(a.x, a.y, a.z || 0);
        }
        this.setAttribute("position", new Yt(r, 3));
      } else {
        const r = Math.min(t.length, n.count);
        for (let i = 0; i < r; i++) {
          const s = t[i];
          n.setXYZ(i, s.x, s.y, s.z || 0);
        }
        (t.length > n.count && Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
          (n.needsUpdate = !0));
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new ao());
      const t = this.attributes.position,
        n = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (cn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this),
          this.boundingBox.set(new Ne(-1 / 0, -1 / 0, -1 / 0), new Ne(1 / 0, 1 / 0, 1 / 0)));
        return;
      }
      if (t !== void 0) {
        if ((this.boundingBox.setFromBufferAttribute(t), n))
          for (let r = 0, i = n.length; r < i; r++) {
            const s = n[r];
            (Ji.setFromBufferAttribute(s),
              this.morphTargetsRelative
                ? (ni.addVectors(this.boundingBox.min, Ji.min),
                  this.boundingBox.expandByPoint(ni),
                  ni.addVectors(this.boundingBox.max, Ji.max),
                  this.boundingBox.expandByPoint(ni))
                : (this.boundingBox.expandByPoint(Ji.min), this.boundingBox.expandByPoint(Ji.max)));
          }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
        cn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new co());
      const t = this.attributes.position,
        n = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (cn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this),
          this.boundingSphere.set(new Ne(), 1 / 0));
        return;
      }
      if (t) {
        const r = this.boundingSphere.center;
        if ((Ji.setFromBufferAttribute(t), n))
          for (let s = 0, a = n.length; s < a; s++) {
            const o = n[s];
            (Ku.setFromBufferAttribute(o),
              this.morphTargetsRelative
                ? (ni.addVectors(Ji.min, Ku.min), Ji.expandByPoint(ni), ni.addVectors(Ji.max, Ku.max), Ji.expandByPoint(ni))
                : (Ji.expandByPoint(Ku.min), Ji.expandByPoint(Ku.max)));
          }
        Ji.getCenter(r);
        let i = 0;
        for (let s = 0, a = t.count; s < a; s++) (ni.fromBufferAttribute(t, s), (i = Math.max(i, r.distanceToSquared(ni))));
        if (n)
          for (let s = 0, a = n.length; s < a; s++) {
            const o = n[s],
              l = this.morphTargetsRelative;
            for (let u = 0, f = o.count; u < f; u++)
              (ni.fromBufferAttribute(o, u), l && (mc.fromBufferAttribute(t, u), ni.add(mc)), (i = Math.max(i, r.distanceToSquared(ni))));
          }
        ((this.boundingSphere.radius = Math.sqrt(i)),
          isNaN(this.boundingSphere.radius) &&
            cn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this));
      }
    }
    computeTangents() {
      const t = this.index,
        n = this.attributes;
      if (t === null || n.position === void 0 || n.normal === void 0 || n.uv === void 0) {
        cn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      const r = n.position,
        i = n.normal,
        s = n.uv;
      let a = this.getAttribute("tangent");
      (a === void 0 || a.count !== r.count) && ((a = new ti(new Float32Array(4 * r.count), 4)), this.setAttribute("tangent", a));
      const o = [],
        l = [],
        u = new Uint8Array(r.count);
      for (let v = 0; v < r.count; v++) ((o[v] = new Ne()), (l[v] = new Ne()));
      const f = new Ne(),
        p = new Ne(),
        d = new Ne(),
        c = new It(),
        h = new It(),
        g = new It(),
        b = new Ne(),
        M = new Ne();
      function y(v, L, w) {
        ((u[v] = u[L] = u[w] = 1),
          f.fromBufferAttribute(r, v),
          p.fromBufferAttribute(r, L),
          d.fromBufferAttribute(r, w),
          c.fromBufferAttribute(s, v),
          h.fromBufferAttribute(s, L),
          g.fromBufferAttribute(s, w),
          p.sub(f),
          d.sub(f),
          h.sub(c),
          g.sub(c));
        const R = 1 / (h.x * g.y - g.x * h.y);
        isFinite(R) &&
          (b.copy(p).multiplyScalar(g.y).addScaledVector(d, -h.y).multiplyScalar(R),
          M.copy(d).multiplyScalar(h.x).addScaledVector(p, -g.x).multiplyScalar(R),
          o[v].add(b),
          o[L].add(b),
          o[w].add(b),
          l[v].add(M),
          l[L].add(M),
          l[w].add(M));
      }
      let m = this.groups;
      m.length === 0 && (m = [{ start: 0, count: t.count }]);
      for (let v = 0, L = m.length; v < L; ++v) {
        const w = m[v],
          R = w.start,
          I = w.count;
        for (let _ = R, P = R + I; _ < P; _ += 3) y(t.getX(_ + 0), t.getX(_ + 1), t.getX(_ + 2));
      }
      const S = new Ne(),
        C = new Ne(),
        E = new Ne(),
        A = new Ne();
      function D(v) {
        (E.fromBufferAttribute(i, v), A.copy(E));
        const L = o[v];
        (S.copy(L), S.sub(E.multiplyScalar(E.dot(L))).normalize(), C.crossVectors(A, L));
        const R = C.dot(l[v]) < 0 ? -1 : 1;
        a.setXYZW(v, S.x, S.y, S.z, R);
      }
      for (let v = 0, L = r.count; v < L; ++v) u[v] && D(v);
      this._transformed = !0;
    }
    computeVertexNormals() {
      const t = this.index,
        n = this.getAttribute("position");
      if (n !== void 0) {
        let r = this.getAttribute("normal");
        if (r === void 0 || r.count !== n.count) ((r = new ti(new Float32Array(n.count * 3), 3)), this.setAttribute("normal", r));
        else for (let d = 0, c = r.count; d < c; d++) r.setXYZ(d, 0, 0, 0);
        const i = new Ne(),
          s = new Ne(),
          a = new Ne(),
          o = new Ne(),
          l = new Ne(),
          u = new Ne(),
          f = new Ne(),
          p = new Ne();
        if (t)
          for (let d = 0, c = t.count; d < c; d += 3) {
            const h = t.getX(d + 0),
              g = t.getX(d + 1),
              b = t.getX(d + 2);
            (i.fromBufferAttribute(n, h),
              s.fromBufferAttribute(n, g),
              a.fromBufferAttribute(n, b),
              f.subVectors(a, s),
              p.subVectors(i, s),
              f.cross(p),
              o.fromBufferAttribute(r, h),
              l.fromBufferAttribute(r, g),
              u.fromBufferAttribute(r, b),
              o.add(f),
              l.add(f),
              u.add(f),
              r.setXYZ(h, o.x, o.y, o.z),
              r.setXYZ(g, l.x, l.y, l.z),
              r.setXYZ(b, u.x, u.y, u.z));
          }
        else
          for (let d = 0, c = n.count; d < c; d += 3)
            (i.fromBufferAttribute(n, d + 0),
              s.fromBufferAttribute(n, d + 1),
              a.fromBufferAttribute(n, d + 2),
              f.subVectors(a, s),
              p.subVectors(i, s),
              f.cross(p),
              r.setXYZ(d + 0, f.x, f.y, f.z),
              r.setXYZ(d + 1, f.x, f.y, f.z),
              r.setXYZ(d + 2, f.x, f.y, f.z));
        (this.normalizeNormals(), (r.needsUpdate = !0));
      }
    }
    normalizeNormals() {
      const t = this.attributes.normal;
      for (let n = 0, r = t.count; n < r; n++) (ni.fromBufferAttribute(t, n), ni.normalize(), t.setXYZ(n, ni.x, ni.y, ni.z));
    }
    toNonIndexed() {
      function t(o, l) {
        const u = o.array,
          f = o.itemSize,
          p = o.normalized,
          d = new u.constructor(l.length * f);
        let c = 0,
          h = 0;
        for (let g = 0, b = l.length; g < b; g++) {
          o.isInterleavedBufferAttribute ? (c = l[g] * o.data.stride + o.offset) : (c = l[g] * f);
          for (let M = 0; M < f; M++) d[h++] = u[c++];
        }
        return new ti(d, f, p);
      }
      if (this.index === null) return (Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
      const n = new SS(),
        r = this.index.array,
        i = this.attributes;
      for (const o in i) {
        const l = i[o],
          u = t(l, r);
        n.setAttribute(o, u);
      }
      const s = this.morphAttributes;
      for (const o in s) {
        const l = [],
          u = s[o];
        for (let f = 0, p = u.length; f < p; f++) {
          const d = u[f],
            c = t(d, r);
          l.push(c);
        }
        n.morphAttributes[o] = l;
      }
      n.morphTargetsRelative = this.morphTargetsRelative;
      const a = this.groups;
      for (let o = 0, l = a.length; o < l; o++) {
        const u = a[o];
        n.addGroup(u.start, u.count, u.materialIndex);
      }
      return n;
    }
    toJSON() {
      const t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (
        ((t.uuid = this.uuid),
        (t.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type),
        (t.name = this.name),
        Object.keys(this.userData).length > 0 && (t.userData = this.userData),
        this.parameters !== void 0 && this._transformed !== !0)
      ) {
        const l = this.parameters;
        for (const u in l) l[u] !== void 0 && (t[u] = l[u]);
        return t;
      }
      t.data = { attributes: {} };
      const n = this.index;
      n !== null && (t.data.index = { type: n.array.constructor.name, array: Array.prototype.slice.call(n.array) });
      const r = this.attributes;
      for (const l in r) {
        const u = r[l];
        t.data.attributes[l] = u.toJSON(t.data);
      }
      const i = {};
      let s = !1;
      for (const l in this.morphAttributes) {
        const u = this.morphAttributes[l],
          f = [];
        for (let p = 0, d = u.length; p < d; p++) {
          const c = u[p];
          f.push(c.toJSON(t.data));
        }
        f.length > 0 && ((i[l] = f), (s = !0));
      }
      s && ((t.data.morphAttributes = i), (t.data.morphTargetsRelative = this.morphTargetsRelative));
      const a = this.groups;
      a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
      const o = this.boundingSphere;
      return (o !== null && (t.data.boundingSphere = o.toJSON()), t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.index = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      const n = {};
      this.name = t.name;
      const r = t.index;
      r !== null && this.setIndex(r.clone());
      const i = t.attributes;
      for (const u in i) {
        const f = i[u];
        this.setAttribute(u, f.clone(n));
      }
      const s = t.morphAttributes;
      for (const u in s) {
        const f = [],
          p = s[u];
        for (let d = 0, c = p.length; d < c; d++) f.push(p[d].clone(n));
        this.morphAttributes[u] = f;
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      const a = t.groups;
      for (let u = 0, f = a.length; u < f; u++) {
        const p = a[u];
        this.addGroup(p.start, p.count, p.materialIndex);
      }
      const o = t.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      const l = t.boundingSphere;
      return (
        l !== null && (this.boundingSphere = l.clone()),
        (this.drawRange.start = t.drawRange.start),
        (this.drawRange.count = t.drawRange.count),
        (this.userData = t.userData),
        (this._transformed = t._transformed),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  i4 = class {
    constructor(e, t) {
      ((this.isInterleavedBuffer = !0),
        (this.array = e),
        (this.stride = t),
        (this.count = e !== void 0 ? e.length / t : 0),
        (this.usage = g2),
        (this.updateRanges = []),
        (this.version = 0),
        (this.uuid = Vs()));
    }
    onUploadCallback() {}
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    setUsage(e) {
      return ((this.usage = e), this);
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return ((this.array = new e.array.constructor(e.array)), (this.count = e.count), (this.stride = e.stride), (this.usage = e.usage), this);
    }
    copyAt(e, t, n) {
      ((e *= this.stride), (n *= t.stride));
      for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
      return this;
    }
    set(e, t = 0) {
      return (this.array.set(e, t), this);
    }
    clone(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {});
      const t = z2(this.array);
      e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
      const n = new this.array.constructor(e.arrayBuffers[t]),
        r = new this.constructor(n, this.stride);
      return (r.setUsage(this.usage), r);
    }
    onUpload(e) {
      return ((this.onUploadCallback = e), this);
    }
    toJSON(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {});
      const t = z2(this.array);
      e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
      const n = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
      return ((n.usage = this.usage), n);
    }
  };
function z2(e) {
  return (
    e.buffer._uuid === void 0 && (e.buffer._uuid = Vs()),
    e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer._uuid : e.buffer._uuid + ":" + e.byteOffset + ":" + e.byteLength
  );
}
var wi = new Ne(),
  B2 = class ES {
    constructor(t, n, r, i = !1) {
      ((this.isInterleavedBufferAttribute = !0),
        (this.name = ""),
        (this.data = t),
        (this.itemSize = n),
        (this.offset = r),
        (this.normalized = i),
        (this._normalizationScale = t !== void 0 ? dd(t.array) : void 0));
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(t) {
      this.data.needsUpdate = t;
    }
    applyMatrix4(t) {
      for (let n = 0, r = this.data.count; n < r; n++) (wi.fromBufferAttribute(this, n), wi.applyMatrix4(t), this.setXYZ(n, wi.x, wi.y, wi.z));
      return this;
    }
    applyNormalMatrix(t) {
      for (let n = 0, r = this.count; n < r; n++) (wi.fromBufferAttribute(this, n), wi.applyNormalMatrix(t), this.setXYZ(n, wi.x, wi.y, wi.z));
      return this;
    }
    transformDirection(t) {
      for (let n = 0, r = this.count; n < r; n++) (wi.fromBufferAttribute(this, n), wi.transformDirection(t), this.setXYZ(n, wi.x, wi.y, wi.z));
      return this;
    }
    getComponent(t, n) {
      let r = this.array[t * this.data.stride + this.offset + n];
      return (this.normalized && (r = this._denormalize(r)), r);
    }
    setComponent(t, n, r) {
      return (this.normalized && (r = this._normalize(r)), (this.data.array[t * this.data.stride + this.offset + n] = r), this);
    }
    setX(t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.data.array[t * this.data.stride + this.offset] = n), this);
    }
    setY(t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.data.array[t * this.data.stride + this.offset + 1] = n), this);
    }
    setZ(t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.data.array[t * this.data.stride + this.offset + 2] = n), this);
    }
    setW(t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.data.array[t * this.data.stride + this.offset + 3] = n), this);
    }
    getX(t) {
      let n = this.data.array[t * this.data.stride + this.offset];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    getY(t) {
      let n = this.data.array[t * this.data.stride + this.offset + 1];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    getZ(t) {
      let n = this.data.array[t * this.data.stride + this.offset + 2];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    getW(t) {
      let n = this.data.array[t * this.data.stride + this.offset + 3];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    setXY(t, n, r) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized && ((n = this._normalize(n)), (r = this._normalize(r))),
        (this.data.array[t + 0] = n),
        (this.data.array[t + 1] = r),
        this
      );
    }
    setXYZ(t, n, r, i) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized && ((n = this._normalize(n)), (r = this._normalize(r)), (i = this._normalize(i))),
        (this.data.array[t + 0] = n),
        (this.data.array[t + 1] = r),
        (this.data.array[t + 2] = i),
        this
      );
    }
    setXYZW(t, n, r, i, s) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized && ((n = this._normalize(n)), (r = this._normalize(r)), (i = this._normalize(i)), (s = this._normalize(s))),
        (this.data.array[t + 0] = n),
        (this.data.array[t + 1] = r),
        (this.data.array[t + 2] = i),
        (this.data.array[t + 3] = s),
        this
      );
    }
    clone(t) {
      if (t === void 0) {
        pd("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        const n = [];
        for (let r = 0; r < this.count; r++) {
          const i = r * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++) n.push(this.data.array[i + s]);
        }
        return new ti(new this.array.constructor(n), this.itemSize, this.normalized);
      } else
        return (
          t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
          t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
          new ES(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
        );
    }
    toJSON(t) {
      if (t === void 0) {
        pd("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        const n = [];
        for (let r = 0; r < this.count; r++) {
          const i = r * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++) n.push(this.data.array[i + s]);
        }
        return { itemSize: this.itemSize, type: this.array.constructor.name, array: n, normalized: this.normalized };
      } else
        return (
          t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
          t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)),
          { isInterleavedBufferAttribute: !0, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized }
        );
    }
    _denormalize(t) {
      const n = this._normalizationScale;
      return n !== void 0 ? Math.max(t / n, -1) : dv(t, this.data.array);
    }
    _normalize(t) {
      const n = this._normalizationScale;
      return n !== void 0 ? Math.round(t * n) : hv(t, this.data.array);
    }
  },
  Ov = new Ne(),
  s4 = new Ne(),
  a4 = new vn(),
  Oi = class {
    constructor(e = new Ne(1, 0, 0), t = 0) {
      ((this.isPlane = !0), (this.normal = e), (this.constant = t));
    }
    set(e, t) {
      return (this.normal.copy(e), (this.constant = t), this);
    }
    setComponents(e, t, n, r) {
      return (this.normal.set(e, t, n), (this.constant = r), this);
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return (this.normal.copy(e), (this.constant = -t.dot(this.normal)), this);
    }
    setFromCoplanarPoints(e, t, n) {
      const r = Ov.subVectors(n, t).cross(s4.subVectors(e, t)).normalize();
      return (this.setFromNormalAndCoplanarPoint(r, e), this);
    }
    copy(e) {
      return (this.normal.copy(e.normal), (this.constant = e.constant), this);
    }
    normalize() {
      const e = 1 / this.normal.length();
      return (this.normal.multiplyScalar(e), (this.constant *= e), this);
    }
    negate() {
      return ((this.constant *= -1), this.normal.negate(), this);
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t, n = !0) {
      const r = e.delta(Ov),
        i = this.normal.dot(r);
      if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      const s = -(e.start.dot(this.normal) + this.constant) / i;
      return n === !0 && (s < 0 || s > 1) ? null : t.copy(e.start).addScaledVector(r, s);
    }
    intersectsLine(e) {
      const t = this.distanceToPoint(e.start),
        n = this.distanceToPoint(e.end);
      return (t < 0 && n > 0) || (n < 0 && t > 0);
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      const n = t || a4.getNormalMatrix(e),
        r = this.coplanarPoint(Ov).applyMatrix4(e),
        i = this.normal.applyMatrix3(n).normalize();
      return ((this.constant = -r.dot(i)), this);
    }
    translate(e) {
      return ((this.constant -= e.dot(this.normal)), this);
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { normal: this.normal.toArray(), constant: this.constant };
    }
    fromJSON(e) {
      return (this.normal.fromArray(e.normal), (this.constant = e.constant), this);
    }
  },
  o4 = 0,
  Xo = class extends no {
    constructor() {
      (super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, "id", { value: o4++ }),
        (this.uuid = Vs()),
        (this.name = ""),
        (this.type = "Material"),
        (this.blending = Gu),
        (this.side = va),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = XM),
        (this.blendDst = WM),
        (this.blendEquation = ec),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new rn(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = qu),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = hT),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = pv),
        (this.stencilZFail = pv),
        (this.stencilZPass = pv),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.allowOverride = !0),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0));
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0)
        for (const t in e) {
          const n = e[t];
          if (n === void 0) {
            Kt(`Material: parameter '${t}' has value of undefined.`);
            continue;
          }
          const r = this[t];
          if (r === void 0) {
            Kt(`Material: '${t}' is not a property of THREE.${this.type}.`);
            continue;
          }
          r && r.isColor
            ? r.set(n)
            : (r && r.isVector2 && n && n.isVector2) || (r && r.isEuler && n && n.isEuler) || (r && r.isVector3 && n && n.isVector3)
              ? r.copy(n)
              : (this[t] = n);
        }
    }
    toJSON(e) {
      const t = e === void 0 || typeof e == "string";
      t && (e = { textures: {}, images: {} });
      const n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
      ((n.uuid = this.uuid),
        (n.type = this.type),
        (n.blending = this.blending),
        (n.side = this.side),
        (n.shadowSide = this.shadowSide),
        (n.vertexColors = this.vertexColors),
        (n.opacity = this.opacity),
        (n.transparent = this.transparent),
        (n.blendSrc = this.blendSrc),
        (n.blendDst = this.blendDst),
        (n.blendEquation = this.blendEquation),
        (n.blendSrcAlpha = this.blendSrcAlpha),
        (n.blendDstAlpha = this.blendDstAlpha),
        (n.blendEquationAlpha = this.blendEquationAlpha),
        (n.blendColor = this.blendColor.getHex()),
        (n.blendAlpha = this.blendAlpha),
        (n.depthFunc = this.depthFunc),
        (n.depthTest = this.depthTest),
        (n.depthWrite = this.depthWrite),
        (n.colorWrite = this.colorWrite),
        (n.clipIntersection = this.clipIntersection),
        (n.clipShadows = this.clipShadows),
        (n.stencilWriteMask = this.stencilWriteMask),
        (n.stencilFunc = this.stencilFunc),
        (n.stencilRef = this.stencilRef),
        (n.stencilFuncMask = this.stencilFuncMask),
        (n.stencilFail = this.stencilFail),
        (n.stencilZFail = this.stencilZFail),
        (n.stencilZPass = this.stencilZPass),
        (n.stencilWrite = this.stencilWrite),
        (n.polygonOffset = this.polygonOffset),
        (n.polygonOffsetFactor = this.polygonOffsetFactor),
        (n.polygonOffsetUnits = this.polygonOffsetUnits),
        (n.dithering = this.dithering),
        (n.alphaTest = this.alphaTest),
        (n.alphaHash = this.alphaHash),
        (n.alphaToCoverage = this.alphaToCoverage),
        (n.premultipliedAlpha = this.premultipliedAlpha),
        (n.forceSinglePass = this.forceSinglePass),
        (n.allowOverride = this.allowOverride),
        (n.visible = this.visible),
        (n.toneMapped = this.toneMapped),
        (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
        this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity),
        this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
        this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
        this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness),
        this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid),
        this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
        this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid), (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
        this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum),
        this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum),
        this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
        this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid),
        this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid),
        this.lightMap && this.lightMap.isTexture && ((n.lightMap = this.lightMap.toJSON(e).uuid), (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap && this.aoMap.isTexture && ((n.aoMap = this.aoMap.toJSON(e).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap && this.bumpMap.isTexture && ((n.bumpMap = this.bumpMap.toJSON(e).uuid), (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(e).uuid), (n.normalMapType = this.normalMapType), (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(e).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
        this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid),
        this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
        this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid),
        this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
        this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid),
        this.envMap && this.envMap.isTexture && ((n.envMap = this.envMap.toJSON(e).uuid), this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
        this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
        this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
        Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((i) => i.toJSON())),
        this.rotation !== void 0 && (n.rotation = this.rotation),
        this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking),
        this.linewidth !== void 0 && (n.linewidth = this.linewidth),
        this.linecap !== void 0 && (n.linecap = this.linecap),
        this.linejoin !== void 0 && (n.linejoin = this.linejoin),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.wireframe !== void 0 && (n.wireframe = this.wireframe),
        this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading !== void 0 && (n.flatShading = this.flatShading),
        this.fog !== void 0 && (n.fog = this.fog),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData));
      function r(i) {
        const s = [];
        for (const a in i) {
          const o = i[a];
          (delete o.metadata, s.push(o));
        }
        return s;
      }
      if (t) {
        const i = r(e.textures),
          s = r(e.images);
        (i.length > 0 && (n.textures = i), s.length > 0 && (n.images = s));
      }
      return n;
    }
    fromJSON(e, t) {
      if (
        (e.uuid !== void 0 && (this.uuid = e.uuid),
        e.name !== void 0 && (this.name = e.name),
        e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color),
        e.roughness !== void 0 && (this.roughness = e.roughness),
        e.metalness !== void 0 && (this.metalness = e.metalness),
        e.sheen !== void 0 && (this.sheen = e.sheen),
        e.sheenColor !== void 0 && (this.sheenColor = new rn().setHex(e.sheenColor)),
        e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness),
        e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive),
        e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular),
        e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity),
        e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor),
        e.shininess !== void 0 && (this.shininess = e.shininess),
        e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat),
        e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness),
        e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness),
        e.dispersion !== void 0 && (this.dispersion = e.dispersion),
        e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity),
        e.iridescence !== void 0 && (this.iridescence = e.iridescence),
        e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR),
        e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
        e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
        e.iridescenceThicknessRange !== void 0 &&
          ((this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0]), (this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1])),
        e.transmission !== void 0 && (this.transmission = e.transmission),
        e.thickness !== void 0 && (this.thickness = e.thickness),
        e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance),
        e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor),
        e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy),
        e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation),
        e.fog !== void 0 && (this.fog = e.fog),
        e.flatShading !== void 0 && (this.flatShading = e.flatShading),
        e.blending !== void 0 && (this.blending = e.blending),
        e.combine !== void 0 && (this.combine = e.combine),
        e.side !== void 0 && (this.side = e.side),
        e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide),
        e.opacity !== void 0 && (this.opacity = e.opacity),
        e.transparent !== void 0 && (this.transparent = e.transparent),
        e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest),
        e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash),
        e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc),
        e.depthTest !== void 0 && (this.depthTest = e.depthTest),
        e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite),
        e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite),
        e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((n) => new Oi().fromJSON(n))),
        e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection),
        e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows),
        e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking),
        e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc),
        e.blendDst !== void 0 && (this.blendDst = e.blendDst),
        e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation),
        e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha),
        e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha),
        e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha),
        e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor),
        e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha),
        e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask),
        e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc),
        e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef),
        e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask),
        e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail),
        e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail),
        e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass),
        e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite),
        e.wireframe !== void 0 && (this.wireframe = e.wireframe),
        e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth),
        e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap),
        e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin),
        e.rotation !== void 0 && (this.rotation = e.rotation),
        e.linewidth !== void 0 && (this.linewidth = e.linewidth),
        e.linecap !== void 0 && (this.linecap = e.linecap),
        e.linejoin !== void 0 && (this.linejoin = e.linejoin),
        e.dashSize !== void 0 && (this.dashSize = e.dashSize),
        e.gapSize !== void 0 && (this.gapSize = e.gapSize),
        e.scale !== void 0 && (this.scale = e.scale),
        e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset),
        e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor),
        e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits),
        e.dithering !== void 0 && (this.dithering = e.dithering),
        e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage),
        e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha),
        e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass),
        e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride),
        e.visible !== void 0 && (this.visible = e.visible),
        e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped),
        e.userData !== void 0 && (this.userData = e.userData),
        e.vertexColors !== void 0 &&
          (typeof e.vertexColors == "number" ? (this.vertexColors = e.vertexColors > 0) : (this.vertexColors = e.vertexColors)),
        e.size !== void 0 && (this.size = e.size),
        e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation),
        e.map !== void 0 && (this.map = t[e.map] || null),
        e.matcap !== void 0 && (this.matcap = t[e.matcap] || null),
        e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null),
        e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null),
        e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale),
        e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null),
        e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType),
        e.normalScale !== void 0)
      ) {
        let n = e.normalScale;
        (Array.isArray(n) === !1 && (n = [n, n]), (this.normalScale = new It().fromArray(n)));
      }
      return (
        e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null),
        e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale),
        e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias),
        e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null),
        e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null),
        e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null),
        e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity),
        e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null),
        e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null),
        e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null),
        e.envMap !== void 0 && (this.envMap = t[e.envMap] || null),
        e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation),
        e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity),
        e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity),
        e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio),
        e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null),
        e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity),
        e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null),
        e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity),
        e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null),
        e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null),
        e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null),
        e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null),
        e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new It().fromArray(e.clearcoatNormalScale)),
        e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null),
        e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null),
        e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null),
        e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null),
        e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null),
        e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null),
        e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null),
        e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      ((this.name = e.name),
        (this.blending = e.blending),
        (this.side = e.side),
        (this.vertexColors = e.vertexColors),
        (this.opacity = e.opacity),
        (this.transparent = e.transparent),
        (this.blendSrc = e.blendSrc),
        (this.blendDst = e.blendDst),
        (this.blendEquation = e.blendEquation),
        (this.blendSrcAlpha = e.blendSrcAlpha),
        (this.blendDstAlpha = e.blendDstAlpha),
        (this.blendEquationAlpha = e.blendEquationAlpha),
        this.blendColor.copy(e.blendColor),
        (this.blendAlpha = e.blendAlpha),
        (this.depthFunc = e.depthFunc),
        (this.depthTest = e.depthTest),
        (this.depthWrite = e.depthWrite),
        (this.stencilWriteMask = e.stencilWriteMask),
        (this.stencilFunc = e.stencilFunc),
        (this.stencilRef = e.stencilRef),
        (this.stencilFuncMask = e.stencilFuncMask),
        (this.stencilFail = e.stencilFail),
        (this.stencilZFail = e.stencilZFail),
        (this.stencilZPass = e.stencilZPass),
        (this.stencilWrite = e.stencilWrite));
      const t = e.clippingPlanes;
      let n = null;
      if (t !== null) {
        const r = t.length;
        n = new Array(r);
        for (let i = 0; i !== r; ++i) n[i] = t[i].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = e.clipIntersection),
        (this.clipShadows = e.clipShadows),
        (this.shadowSide = e.shadowSide),
        (this.colorWrite = e.colorWrite),
        (this.precision = e.precision),
        (this.polygonOffset = e.polygonOffset),
        (this.polygonOffsetFactor = e.polygonOffsetFactor),
        (this.polygonOffsetUnits = e.polygonOffsetUnits),
        (this.dithering = e.dithering),
        (this.alphaTest = e.alphaTest),
        (this.alphaHash = e.alphaHash),
        (this.alphaToCoverage = e.alphaToCoverage),
        (this.premultipliedAlpha = e.premultipliedAlpha),
        (this.forceSinglePass = e.forceSinglePass),
        (this.allowOverride = e.allowOverride),
        (this.visible = e.visible),
        (this.toneMapped = e.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
  },
  Uv = class extends Xo {
    constructor(e) {
      (super(),
        (this.isSpriteMaterial = !0),
        (this.type = "SpriteMaterial"),
        (this.color = new rn(16777215)),
        (this.map = null),
        (this.alphaMap = null),
        (this.rotation = 0),
        (this.sizeAttenuation = !0),
        (this.transparent = !0),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.rotation = e.rotation),
        (this.sizeAttenuation = e.sizeAttenuation),
        (this.fog = e.fog),
        this
      );
    }
  },
  vc,
  ep = new Ne(),
  gc = new Ne(),
  bc = new Ne(),
  Mc = new It(),
  tp = new It(),
  k2 = new dn(),
  yd = new Ne(),
  np = new Ne(),
  xd = new Ne(),
  j2 = new It(),
  Fv = new It(),
  G2 = new It(),
  q2 = class extends Fr {
    constructor(e = new Uv()) {
      if ((super(), (this.isSprite = !0), (this.type = "Sprite"), vc === void 0)) {
        vc = new Pn();
        const t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]),
          n = new i4(t, 5);
        (vc.setIndex([0, 1, 2, 0, 2, 3]), vc.setAttribute("position", new B2(n, 3, 0, !1)), vc.setAttribute("uv", new B2(n, 2, 3, !1)));
      }
      ((this.geometry = vc), (this.material = e), (this.center = new It(0.5, 0.5)), (this.count = 1));
    }
    intersectsFrustum(e) {
      return e.intersectsSprite(this);
    }
    raycast(e, t) {
      (e.camera === null && cn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),
        gc.setFromMatrixScale(this.matrixWorld),
        k2.copy(e.camera.matrixWorld),
        this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld),
        bc.setFromMatrixPosition(this.modelViewMatrix),
        e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && gc.multiplyScalar(-bc.z));
      const n = this.material.rotation;
      let r, i;
      n !== 0 && ((i = Math.cos(n)), (r = Math.sin(n)));
      const s = this.center;
      (Sd(yd.set(-0.5, -0.5, 0), bc, s, gc, r, i),
        Sd(np.set(0.5, -0.5, 0), bc, s, gc, r, i),
        Sd(xd.set(0.5, 0.5, 0), bc, s, gc, r, i),
        j2.set(0, 0),
        Fv.set(1, 0),
        G2.set(1, 1));
      let a = e.ray.intersectTriangle(yd, np, xd, !1, ep);
      if (a === null && (Sd(np.set(-0.5, 0.5, 0), bc, s, gc, r, i), Fv.set(0, 1), (a = e.ray.intersectTriangle(yd, xd, np, !1, ep)), a === null))
        return;
      const o = e.ray.origin.distanceTo(ep);
      o < e.near ||
        o > e.far ||
        t.push({ distance: o, point: ep.clone(), uv: so.getInterpolation(ep, yd, np, xd, j2, Fv, G2, new It()), face: null, object: this });
    }
    copy(e, t) {
      return (super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), (this.material = e.material), this);
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return ((t.object.center = this.center.toArray()), t);
    }
  };
function Sd(e, t, n, r, i, s) {
  (Mc.subVectors(e, n).addScalar(0.5).multiply(r),
    i !== void 0 ? ((tp.x = s * Mc.x - i * Mc.y), (tp.y = i * Mc.x + s * Mc.y)) : tp.copy(Mc),
    e.copy(t),
    (e.x += tp.x),
    (e.y += tp.y),
    e.applyMatrix4(k2));
}
var wa = new Ne(),
  zv = new Ne(),
  Ed = new Ne(),
  wd = new Ne(),
  rp = class {
    constructor(e = new Ne(), t = new Ne(0, 0, -1)) {
      ((this.origin = e), (this.direction = t));
    }
    set(e, t) {
      return (this.origin.copy(e), this.direction.copy(t), this);
    }
    copy(e) {
      return (this.origin.copy(e.origin), this.direction.copy(e.direction), this);
    }
    at(e, t) {
      return t.copy(this.origin).addScaledVector(this.direction, e);
    }
    lookAt(e) {
      return (this.direction.copy(e).sub(this.origin).normalize(), this);
    }
    recast(e) {
      return (this.origin.copy(this.at(e, wa)), this);
    }
    closestPointToPoint(e, t) {
      t.subVectors(e, this.origin);
      const n = t.dot(this.direction);
      return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      const t = wa.subVectors(e, this.origin).dot(this.direction);
      return t < 0 ? this.origin.distanceToSquared(e) : (wa.copy(this.origin).addScaledVector(this.direction, t), wa.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, n, r) {
      (zv.copy(e).add(t).multiplyScalar(0.5), Ed.copy(t).sub(e).normalize(), wd.copy(this.origin).sub(zv));
      const i = e.distanceTo(t) * 0.5,
        s = -this.direction.dot(Ed),
        a = wd.dot(this.direction),
        o = -wd.dot(Ed),
        l = wd.lengthSq(),
        u = Math.abs(1 - s * s);
      let f, p, d, c;
      if (u > 0)
        if (((f = s * o - a), (p = s * a - o), (c = i * u), f >= 0))
          if (p >= -c)
            if (p <= c) {
              const h = 1 / u;
              ((f *= h), (p *= h), (d = f * (f + s * p + 2 * a) + p * (s * f + p + 2 * o) + l));
            } else ((p = i), (f = Math.max(0, -(s * p + a))), (d = -f * f + p * (p + 2 * o) + l));
          else ((p = -i), (f = Math.max(0, -(s * p + a))), (d = -f * f + p * (p + 2 * o) + l));
        else
          p <= -c
            ? ((f = Math.max(0, -(-s * i + a))), (p = f > 0 ? -i : Math.min(Math.max(-i, -o), i)), (d = -f * f + p * (p + 2 * o) + l))
            : p <= c
              ? ((f = 0), (p = Math.min(Math.max(-i, -o), i)), (d = p * (p + 2 * o) + l))
              : ((f = Math.max(0, -(s * i + a))), (p = f > 0 ? i : Math.min(Math.max(-i, -o), i)), (d = -f * f + p * (p + 2 * o) + l));
      else ((p = s > 0 ? -i : i), (f = Math.max(0, -(s * p + a))), (d = -f * f + p * (p + 2 * o) + l));
      return (n && n.copy(this.origin).addScaledVector(this.direction, f), r && r.copy(zv).addScaledVector(Ed, p), d);
    }
    intersectSphere(e, t) {
      if (e.radius < 0) return null;
      wa.subVectors(e.center, this.origin);
      const n = wa.dot(this.direction),
        r = wa.dot(wa) - n * n,
        i = e.radius * e.radius;
      if (r > i) return null;
      const s = Math.sqrt(i - r),
        a = n - s,
        o = n + s;
      return o < 0 ? null : a < 0 ? this.at(o, t) : this.at(a, t);
    }
    intersectsSphere(e) {
      return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      const t = e.normal.dot(this.direction);
      if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      const n = -(this.origin.dot(e.normal) + e.constant) / t;
      return n >= 0 ? n : null;
    }
    intersectPlane(e, t) {
      const n = this.distanceToPlane(e);
      return n === null ? null : this.at(n, t);
    }
    intersectsPlane(e) {
      const t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let n, r, i, s, a, o;
      const l = 1 / this.direction.x,
        u = 1 / this.direction.y,
        f = 1 / this.direction.z,
        p = this.origin;
      return (
        l >= 0 ? ((n = (e.min.x - p.x) * l), (r = (e.max.x - p.x) * l)) : ((n = (e.max.x - p.x) * l), (r = (e.min.x - p.x) * l)),
        u >= 0 ? ((i = (e.min.y - p.y) * u), (s = (e.max.y - p.y) * u)) : ((i = (e.max.y - p.y) * u), (s = (e.min.y - p.y) * u)),
        n > s ||
        i > r ||
        ((i > n || isNaN(n)) && (n = i),
        (s < r || isNaN(r)) && (r = s),
        f >= 0 ? ((a = (e.min.z - p.z) * f), (o = (e.max.z - p.z) * f)) : ((a = (e.max.z - p.z) * f), (o = (e.min.z - p.z) * f)),
        n > o || a > r) ||
        ((a > n || n !== n) && (n = a), (o < r || r !== r) && (r = o), r < 0)
          ? null
          : this.at(n >= 0 ? n : r, t)
      );
    }
    intersectsBox(e) {
      return this.intersectBox(e, wa) !== null;
    }
    intersectTriangle(e, t, n, r, i) {
      const s = this.origin,
        a = this.direction,
        o = a.x,
        l = a.y,
        u = a.z,
        f = e.x - s.x,
        p = e.y - s.y,
        d = e.z - s.z,
        c = t.x - s.x,
        h = t.y - s.y,
        g = t.z - s.z,
        b = n.x - s.x,
        M = n.y - s.y,
        y = n.z - s.z,
        m = Math.abs(o),
        S = Math.abs(l),
        C = Math.abs(u);
      let E, A, D, v, L, w, R, I, _, P, z, x;
      if (
        (m >= S && m >= C
          ? ((D = o),
            (w = f),
            (_ = c),
            (x = b),
            o >= 0
              ? ((E = l), (A = u), (v = p), (L = d), (R = h), (I = g), (P = M), (z = y))
              : ((E = u), (A = l), (v = d), (L = p), (R = g), (I = h), (P = y), (z = M)))
          : S >= C
            ? ((D = l),
              (w = p),
              (_ = h),
              (x = M),
              l >= 0
                ? ((E = u), (A = o), (v = d), (L = f), (R = g), (I = c), (P = y), (z = b))
                : ((E = o), (A = u), (v = f), (L = d), (R = c), (I = g), (P = b), (z = y)))
            : ((D = u),
              (w = d),
              (_ = g),
              (x = y),
              u >= 0
                ? ((E = o), (A = l), (v = f), (L = p), (R = c), (I = h), (P = b), (z = M))
                : ((E = l), (A = o), (v = p), (L = f), (R = h), (I = c), (P = M), (z = b))),
        D === 0)
      )
        return null;
      const T = E / D,
        O = A / D,
        N = 1 / D,
        q = v - T * w,
        k = L - O * w,
        W = R - T * _,
        V = I - O * _,
        oe = P - T * x,
        j = z - O * x,
        te = oe * V - j * W,
        Z = q * j - k * oe,
        me = W * k - V * q;
      if (r) {
        if (te < 0 || Z < 0 || me < 0) return null;
      } else if ((te < 0 || Z < 0 || me < 0) && (te > 0 || Z > 0 || me > 0)) return null;
      const B = te + Z + me;
      if (B === 0) return null;
      const Y = N * (te * w + Z * _ + me * x);
      return (B > 0 ? Y < 0 : Y > 0) ? null : this.at(Y / B, i);
    }
    applyMatrix4(e) {
      return (this.origin.applyMatrix4(e), this.direction.transformDirection(e), this);
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Gn = class extends Xo {
    constructor(e) {
      (super(),
        (this.isMeshBasicMaterial = !0),
        (this.type = "MeshBasicMaterial"),
        (this.color = new rn(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Yu()),
        (this.combine = $M),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        (this.specularMap = e.specularMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.combine = e.combine),
        (this.reflectivity = e.reflectivity),
        (this.refractionRatio = e.refractionRatio),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  V2 = new dn(),
  Wo = new rp(),
  Ad = new co(),
  H2 = new Ne(),
  Td = new Ne(),
  Pd = new Ne(),
  Rd = new Ne(),
  Bv = new Ne(),
  Cd = new Ne(),
  X2 = new Ne(),
  Ld = new Ne(),
  Zt = class extends Fr {
    constructor(e = new Pn(), t = new Gn()) {
      (super(),
        (this.isMesh = !0),
        (this.type = "Mesh"),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        (this.count = 1),
        this.updateMorphTargets());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.morphTargetInfluences !== void 0 ? (this.morphTargetInfluences = e.morphTargetInfluences.slice()) : (this.morphTargetInfluences = void 0),
        e.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes,
        n = Object.keys(t);
      if (n.length > 0) {
        const r = t[n[0]];
        if (r !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let i = 0, s = r.length; i < s; i++) {
            const a = r[i].name || String(i);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[a] = i));
          }
        }
      }
    }
    getVertexPosition(e, t) {
      const n = this.geometry,
        r = n.attributes.position,
        i = n.morphAttributes.position,
        s = n.morphTargetsRelative;
      t.fromBufferAttribute(r, e);
      const a = this.morphTargetInfluences;
      if (i && a) {
        Cd.set(0, 0, 0);
        for (let o = 0, l = i.length; o < l; o++) {
          const u = a[o],
            f = i[o];
          u !== 0 && (Bv.fromBufferAttribute(f, e), s ? Cd.addScaledVector(Bv, u) : Cd.addScaledVector(Bv.sub(t), u));
        }
        t.add(Cd);
      }
      return t;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      const n = this.geometry,
        r = this.material,
        i = this.matrixWorld;
      r !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        Ad.copy(n.boundingSphere),
        Ad.applyMatrix4(i),
        Wo.copy(e.ray).recast(e.near),
        !(Ad.containsPoint(Wo.origin) === !1 && (Wo.intersectSphere(Ad, H2) === null || Wo.origin.distanceToSquared(H2) > Pt(e.far - e.near, 2))) &&
          (V2.copy(i).invert(),
          Wo.copy(e.ray).applyMatrix4(V2),
          !(n.boundingBox !== null && Wo.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, Wo)));
    }
    _computeIntersections(e, t, n) {
      let r;
      const i = this.geometry,
        s = this.material,
        a = i.index,
        o = i.attributes.position,
        l = i.attributes.uv,
        u = i.attributes.uv1,
        f = i.attributes.normal,
        p = i.groups,
        d = i.drawRange;
      if (a !== null)
        if (Array.isArray(s))
          for (let c = 0, h = p.length; c < h; c++) {
            const g = p[c],
              b = s[g.materialIndex],
              M = Math.max(g.start, d.start),
              y = Math.min(a.count, Math.min(g.start + g.count, d.start + d.count));
            for (let m = M, S = y; m < S; m += 3) {
              const C = a.getX(m),
                E = a.getX(m + 1),
                A = a.getX(m + 2);
              ((r = Id(this, b, e, n, l, u, f, C, E, A)),
                r && ((r.faceIndex = Math.floor(m / 3)), (r.face.materialIndex = g.materialIndex), t.push(r)));
            }
          }
        else {
          const c = Math.max(0, d.start),
            h = Math.min(a.count, d.start + d.count);
          for (let g = c, b = h; g < b; g += 3) {
            const M = a.getX(g),
              y = a.getX(g + 1),
              m = a.getX(g + 2);
            ((r = Id(this, s, e, n, l, u, f, M, y, m)), r && ((r.faceIndex = Math.floor(g / 3)), t.push(r)));
          }
        }
      else if (o !== void 0)
        if (Array.isArray(s))
          for (let c = 0, h = p.length; c < h; c++) {
            const g = p[c],
              b = s[g.materialIndex],
              M = Math.max(g.start, d.start),
              y = Math.min(o.count, Math.min(g.start + g.count, d.start + d.count));
            for (let m = M, S = y; m < S; m += 3) {
              const C = m,
                E = m + 1,
                A = m + 2;
              ((r = Id(this, b, e, n, l, u, f, C, E, A)),
                r && ((r.faceIndex = Math.floor(m / 3)), (r.face.materialIndex = g.materialIndex), t.push(r)));
            }
          }
        else {
          const c = Math.max(0, d.start),
            h = Math.min(o.count, d.start + d.count);
          for (let g = c, b = h; g < b; g += 3) {
            const M = g,
              y = g + 1,
              m = g + 2;
            ((r = Id(this, s, e, n, l, u, f, M, y, m)), r && ((r.faceIndex = Math.floor(g / 3)), t.push(r)));
          }
        }
    }
  };
function l4(e, t, n, r, i, s, a, o) {
  let l;
  if ((t.side === Kr ? (l = r.intersectTriangle(a, s, i, !0, o)) : (l = r.intersectTriangle(i, s, a, t.side === va, o)), l === null)) return null;
  (Ld.copy(o), Ld.applyMatrix4(e.matrixWorld));
  const u = n.ray.origin.distanceTo(Ld);
  return u < n.near || u > n.far ? null : { distance: u, point: Ld.clone(), object: e };
}
function Id(e, t, n, r, i, s, a, o, l, u) {
  (e.getVertexPosition(o, Td), e.getVertexPosition(l, Pd), e.getVertexPosition(u, Rd));
  const f = l4(e, t, n, r, Td, Pd, Rd, X2);
  if (f) {
    const p = new Ne();
    (so.getBarycoord(X2, Td, Pd, Rd, p),
      i && (f.uv = so.getInterpolatedAttribute(i, o, l, u, p, new It())),
      s && (f.uv1 = so.getInterpolatedAttribute(s, o, l, u, p, new It())),
      a && ((f.normal = so.getInterpolatedAttribute(a, o, l, u, p, new Ne())), f.normal.dot(r.direction) > 0 && f.normal.multiplyScalar(-1)));
    const d = { a: o, b: l, c: u, normal: new Ne(), materialIndex: 0 };
    (so.getNormal(Td, Pd, Rd, d.normal), (f.face = d), (f.barycoord = p));
  }
  return f;
}
var ip = new er(),
  W2 = new er(),
  $2 = new er(),
  c4 = new er(),
  Y2 = new dn(),
  Dd = new Ne(),
  kv = new co(),
  Z2 = new dn(),
  jv = new rp(),
  u4 = class extends Zt {
    constructor(e, t) {
      (super(e, t),
        (this.isSkinnedMesh = !0),
        (this.type = "SkinnedMesh"),
        (this.bindMode = n2),
        (this.bindMatrix = new dn()),
        (this.bindMatrixInverse = new dn()),
        (this.boundingBox = null),
        (this.boundingSphere = null));
    }
    computeBoundingBox() {
      const e = this.geometry;
      (this.boundingBox === null && (this.boundingBox = new ao()), this.boundingBox.makeEmpty());
      const t = e.getAttribute("position");
      for (let n = 0; n < t.count; n++) (this.getVertexPosition(n, Dd), this.boundingBox.expandByPoint(Dd));
    }
    computeBoundingSphere() {
      const e = this.geometry;
      (this.boundingSphere === null && (this.boundingSphere = new co()), this.boundingSphere.makeEmpty());
      const t = e.getAttribute("position");
      for (let n = 0; n < t.count; n++) (this.getVertexPosition(n, Dd), this.boundingSphere.expandByPoint(Dd));
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.bindMode = e.bindMode),
        this.bindMatrix.copy(e.bindMatrix),
        this.bindMatrixInverse.copy(e.bindMatrixInverse),
        (this.skeleton = e.skeleton),
        (this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null),
        (this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null),
        this
      );
    }
    raycast(e, t) {
      const n = this.material,
        r = this.matrixWorld;
      n !== void 0 &&
        (this.boundingSphere === null && this.computeBoundingSphere(),
        kv.copy(this.boundingSphere),
        kv.applyMatrix4(r),
        e.ray.intersectsSphere(kv) !== !1 &&
          (Z2.copy(r).invert(),
          jv.copy(e.ray).applyMatrix4(Z2),
          !(this.boundingBox !== null && jv.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(e, t, jv)));
    }
    getVertexPosition(e, t) {
      return (super.getVertexPosition(e, t), this.applyBoneTransform(e, t), t);
    }
    bind(e, t) {
      ((this.skeleton = e),
        t === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), (t = this.matrixWorld)),
        this.bindMatrix.copy(t),
        this.bindMatrixInverse.copy(t).invert());
    }
    pose() {
      this.skeleton.pose();
    }
    normalizeSkinWeights() {
      const e = new er(),
        t = this.geometry.attributes.skinWeight;
      for (let n = 0, r = t.count; n < r; n++) {
        e.fromBufferAttribute(t, n);
        const i = 1 / e.manhattanLength();
        (i !== 1 / 0 ? e.multiplyScalar(i) : e.set(1, 0, 0, 0), t.setXYZW(n, e.x, e.y, e.z, e.w));
      }
    }
    updateMatrixWorld(e) {
      (super.updateMatrixWorld(e),
        this.bindMode === n2
          ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
          : this.bindMode === uT
            ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
            : Kt("SkinnedMesh: Unrecognized bindMode: " + this.bindMode));
    }
    applyBoneTransform(e, t) {
      const n = this.skeleton,
        r = this.geometry;
      (W2.fromBufferAttribute(r.attributes.skinIndex, e),
        $2.fromBufferAttribute(r.attributes.skinWeight, e),
        t.isVector4 ? (ip.copy(t), t.set(0, 0, 0, 0)) : (ip.set(t.x, t.y, t.z, 1), t.set(0, 0, 0)),
        ip.applyMatrix4(this.bindMatrix));
      for (let i = 0; i < 4; i++) {
        const s = $2.getComponent(i);
        if (s !== 0) {
          const a = W2.getComponent(i);
          (Y2.multiplyMatrices(n.bones[a].matrixWorld, n.boneInverses[a]), t.addScaledVector(c4.copy(ip).applyMatrix4(Y2), s));
        }
      }
      return (t.isVector4 && (t.w = ip.w), t.applyMatrix4(this.bindMatrixInverse));
    }
  },
  J2 = class extends Fr {
    constructor() {
      (super(), (this.isBone = !0), (this.type = "Bone"));
    }
  },
  uo = class extends ps {
    constructor(e = null, t = 1, n = 1, r, i, s, a, o, l = Ur, u = Ur, f, p) {
      (super(null, s, a, o, l, u, r, i, f, p),
        (this.isDataTexture = !0),
        (this.image = { data: e, width: t, height: n }),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  },
  Q2 = new dn(),
  p4 = new dn(),
  f4 = class wS {
    constructor(t = [], n = []) {
      ((this.uuid = Vs()),
        (this.bones = t.slice(0)),
        (this.boneInverses = n),
        (this.boneMatrices = null),
        (this.previousBoneMatrices = null),
        (this.boneTexture = null),
        (this.previousBoneTexture = null),
        this.init());
    }
    init() {
      const t = this.bones,
        n = this.boneInverses;
      if (((this.boneMatrices = new Float32Array(t.length * 16)), n.length === 0)) this.calculateInverses();
      else if (t.length !== n.length) {
        (Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."), (this.boneInverses = []));
        for (let r = 0, i = this.bones.length; r < i; r++) this.boneInverses.push(new dn());
      }
    }
    calculateInverses() {
      this.boneInverses.length = 0;
      for (let t = 0, n = this.bones.length; t < n; t++) {
        const r = new dn();
        (this.bones[t] && r.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(r));
      }
    }
    pose() {
      for (let t = 0, n = this.bones.length; t < n; t++) {
        const r = this.bones[t];
        r && r.matrixWorld.copy(this.boneInverses[t]).invert();
      }
      for (let t = 0, n = this.bones.length; t < n; t++) {
        const r = this.bones[t];
        r &&
          (r.parent && r.parent.isBone
            ? (r.matrix.copy(r.parent.matrixWorld).invert(), r.matrix.multiply(r.matrixWorld))
            : r.matrix.copy(r.matrixWorld),
          r.matrix.decompose(r.position, r.quaternion, r.scale));
      }
    }
    update() {
      const t = this.bones,
        n = this.boneInverses,
        r = this.boneMatrices,
        i = this.boneTexture;
      for (let s = 0, a = t.length; s < a; s++) {
        const o = t[s] ? t[s].matrixWorld : p4;
        (Q2.multiplyMatrices(o, n[s]), Q2.toArray(r, s * 16));
      }
      i !== null && (i.needsUpdate = !0);
    }
    clone() {
      return new wS(this.bones, this.boneInverses);
    }
    computeBoneTexture() {
      let t = Math.sqrt(this.bones.length * 4);
      ((t = Math.ceil(t / 4) * 4), (t = Math.max(t, 4)));
      const n = new Float32Array(t * t * 4);
      n.set(this.boneMatrices);
      const r = new uo(n, t, t, xs, us);
      return ((r.needsUpdate = !0), (this.boneMatrices = n), (this.boneTexture = r), this);
    }
    getBoneByName(t) {
      for (let n = 0, r = this.bones.length; n < r; n++) {
        const i = this.bones[n];
        if (i.name === t) return i;
      }
    }
    dispose() {
      (this.boneTexture !== null && (this.boneTexture.dispose(), (this.boneTexture = null)),
        this.previousBoneTexture !== null && (this.previousBoneTexture.dispose(), (this.previousBoneTexture = null)));
    }
    fromJSON(t, n) {
      this.uuid = t.uuid;
      for (let r = 0, i = t.bones.length; r < i; r++) {
        const s = t.bones[r];
        let a = n[s];
        (a === void 0 && (Kt("Skeleton: No bone found with UUID:", s), (a = new J2())),
          this.bones.push(a),
          this.boneInverses.push(new dn().fromArray(t.boneInverses[r])));
      }
      return (this.init(), this);
    }
    toJSON() {
      const t = { metadata: { version: 4.7, type: "Skeleton", generator: "Skeleton.toJSON" }, bones: [], boneInverses: [] };
      t.uuid = this.uuid;
      const n = this.bones,
        r = this.boneInverses;
      for (let i = 0, s = n.length; i < s; i++) {
        const a = n[i];
        t.bones.push(a.uuid);
        const o = r[i];
        t.boneInverses.push(o.toArray());
      }
      return t;
    }
  },
  Gv = class extends ti {
    constructor(e, t, n, r = 1) {
      (super(e, t, n), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = r));
    }
    copy(e) {
      return (super.copy(e), (this.meshPerAttribute = e.meshPerAttribute), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.meshPerAttribute = this.meshPerAttribute), (e.isInstancedBufferAttribute = !0), e);
    }
  },
  _c = new dn(),
  K2 = new dn(),
  Nd = [],
  e_ = new ao(),
  d4 = new dn(),
  sp = new Zt(),
  ap = new co(),
  po = class extends Zt {
    constructor(e, t, n) {
      (super(e, t),
        (this.isInstancedMesh = !0),
        (this.instanceMatrix = new Gv(new Float32Array(n * 16), 16)),
        (this.instanceColor = null),
        (this.morphTexture = null),
        (this.count = n),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      for (let r = 0; r < n; r++) this.setMatrixAt(r, d4);
    }
    computeBoundingBox() {
      const e = this.geometry,
        t = this.count;
      (this.boundingBox === null && (this.boundingBox = new ao()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty());
      for (let n = 0; n < t; n++) (this.getMatrixAt(n, _c), e_.copy(e.boundingBox).applyMatrix4(_c), this.boundingBox.union(e_));
    }
    computeBoundingSphere() {
      const e = this.geometry,
        t = this.count;
      (this.boundingSphere === null && (this.boundingSphere = new co()),
        e.boundingSphere === null && e.computeBoundingSphere(),
        this.boundingSphere.makeEmpty());
      for (let n = 0; n < t; n++) (this.getMatrixAt(n, _c), ap.copy(e.boundingSphere).applyMatrix4(_c), this.boundingSphere.union(ap));
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.instanceMatrix.copy(e.instanceMatrix),
        (this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null),
        (this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null),
        (this.count = e.count),
        (this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null),
        (this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null),
        this
      );
    }
    getColorAt(e, t) {
      return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
    }
    getMatrixAt(e, t) {
      return t.fromArray(this.instanceMatrix.array, e * 16);
    }
    getMorphAt(e, t) {
      const n = t.morphTargetInfluences,
        r = this.morphTexture.source.data.data,
        i = n.length + 1,
        s = e * i + 1;
      for (let a = 0; a < n.length; a++) n[a] = r[s + a];
    }
    raycast(e, t) {
      const n = this.matrixWorld,
        r = this.count;
      if (
        ((sp.geometry = this.geometry),
        (sp.material = this.material),
        sp.material !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          ap.copy(this.boundingSphere),
          ap.applyMatrix4(n),
          e.ray.intersectsSphere(ap) !== !1))
      )
        for (let i = 0; i < r; i++) {
          (this.getMatrixAt(i, _c), K2.multiplyMatrices(n, _c), (sp.matrixWorld = K2), sp.raycast(e, Nd));
          for (let s = 0, a = Nd.length; s < a; s++) {
            const o = Nd[s];
            ((o.instanceId = i), (o.object = this), t.push(o));
          }
          Nd.length = 0;
        }
    }
    setColorAt(e, t) {
      return (
        this.instanceColor === null && (this.instanceColor = new Gv(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
        t.toArray(this.instanceColor.array, e * 3),
        this
      );
    }
    setMatrixAt(e, t) {
      return (t.toArray(this.instanceMatrix.array, e * 16), this);
    }
    setMorphAt(e, t) {
      const n = t.morphTargetInfluences,
        r = n.length + 1;
      this.morphTexture === null && (this.morphTexture = new uo(new Float32Array(r * this.count), r, this.count, Pm, us));
      const i = this.morphTexture.source.data.data;
      let s = 0;
      for (let l = 0; l < n.length; l++) s += n[l];
      const a = this.geometry.morphTargetsRelative ? 1 : 1 - s,
        o = r * e;
      return ((i[o] = a), i.set(n, o + 1), this);
    }
    updateMorphTargets() {}
    dispose() {
      (super.dispose(),
        this.instanceMatrix.dispose(),
        this.instanceColor !== null && this.instanceColor.dispose(),
        this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)));
    }
  },
  $o = new co(),
  h4 = new It(0.5, 0.5),
  Od = new Ne(),
  op = class {
    constructor(e = new Oi(), t = new Oi(), n = new Oi(), r = new Oi(), i = new Oi(), s = new Oi()) {
      this.planes = [e, t, n, r, i, s];
    }
    set(e, t, n, r, i, s) {
      const a = this.planes;
      return (a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(r), a[4].copy(i), a[5].copy(s), this);
    }
    copy(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
      return this;
    }
    setFromProjectionMatrix(e, t = Ss, n = !1) {
      const r = this.planes,
        i = e.elements,
        s = i[0],
        a = i[1],
        o = i[2],
        l = i[3],
        u = i[4],
        f = i[5],
        p = i[6],
        d = i[7],
        c = i[8],
        h = i[9],
        g = i[10],
        b = i[11],
        M = i[12],
        y = i[13],
        m = i[14],
        S = i[15];
      if (
        (r[0].setComponents(l - s, d - u, b - c, S - M).normalize(),
        r[1].setComponents(l + s, d + u, b + c, S + M).normalize(),
        r[2].setComponents(l + a, d + f, b + h, S + y).normalize(),
        r[3].setComponents(l - a, d - f, b - h, S - y).normalize(),
        n)
      )
        (r[4].setComponents(o, p, g, m).normalize(), r[5].setComponents(l - o, d - p, b - g, S - m).normalize());
      else if ((r[4].setComponents(l - o, d - p, b - g, S - m).normalize(), t === Ss)) r[5].setComponents(l + o, d + p, b + g, S + m).normalize();
      else if (t === Xu) r[5].setComponents(o, p, g, m).normalize();
      else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
      return this;
    }
    intersectsObject(e) {
      if (e.boundingSphere !== void 0)
        (e.boundingSphere === null && e.computeBoundingSphere(), $o.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
      else {
        const t = e.geometry;
        (t.boundingSphere === null && t.computeBoundingSphere(), $o.copy(t.boundingSphere).applyMatrix4(e.matrixWorld));
      }
      return this.intersectsSphere($o);
    }
    intersectsSprite(e) {
      $o.center.set(0, 0, 0);
      const t = h4.distanceTo(e.center);
      return (($o.radius = 0.7071067811865476 + t), $o.applyMatrix4(e.matrixWorld), this.intersectsSphere($o));
    }
    intersectsSphere(e) {
      const t = this.planes,
        n = e.center,
        r = -e.radius;
      for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(n) < r) return !1;
      return !0;
    }
    intersectsBox(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) {
        const r = t[n];
        if (
          ((Od.x = r.normal.x > 0 ? e.max.x : e.min.x),
          (Od.y = r.normal.y > 0 ? e.max.y : e.min.y),
          (Od.z = r.normal.z > 0 ? e.max.z : e.min.z),
          r.distanceToPoint(Od) < 0)
        )
          return !1;
      }
      return !0;
    }
    containsPoint(e) {
      const t = this.planes;
      for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  t_ = new dn(),
  m4 = class AS {
    constructor() {
      ((this.coordinateSystem = Ss), (this._frustums = []), (this._count = 0));
    }
    setFromArrayCamera(t) {
      const n = t.cameras,
        r = this._frustums;
      for (let i = 0; i < n.length; i++) {
        const s = n[i];
        (t_.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse),
          r[i] === void 0 && (r[i] = new op()),
          r[i].setFromProjectionMatrix(t_, s.coordinateSystem, s.reversedDepth));
      }
      return ((this._count = n.length), this);
    }
    getFrustum(t) {
      return this._frustums[t];
    }
    intersectsObject(t) {
      const n = this._frustums;
      for (let r = 0; r < this._count; r++) if (n[r].intersectsObject(t)) return !0;
      return !1;
    }
    intersectsSprite(t) {
      const n = this._frustums;
      for (let r = 0; r < this._count; r++) if (n[r].intersectsSprite(t)) return !0;
      return !1;
    }
    intersectsSphere(t) {
      const n = this._frustums;
      for (let r = 0; r < this._count; r++) if (n[r].intersectsSphere(t)) return !0;
      return !1;
    }
    intersectsBox(t) {
      const n = this._frustums;
      for (let r = 0; r < this._count; r++) if (n[r].intersectsBox(t)) return !0;
      return !1;
    }
    containsPoint(t) {
      const n = this._frustums;
      for (let r = 0; r < this._count; r++) if (n[r].containsPoint(t)) return !0;
      return !1;
    }
    copy(t) {
      this.coordinateSystem = t.coordinateSystem;
      const n = this._frustums,
        r = t._frustums;
      for (let i = 0; i < t._count; i++) (n[i] === void 0 && (n[i] = new op()), n[i].copy(r[i]));
      return ((this._count = t._count), this);
    }
    clone() {
      return new AS().copy(this);
    }
  },
  n_ = class extends Xo {
    constructor(e) {
      (super(),
        (this.isLineBasicMaterial = !0),
        (this.type = "LineBasicMaterial"),
        (this.color = new rn(16777215)),
        (this.map = null),
        (this.linewidth = 1),
        (this.linecap = "round"),
        (this.linejoin = "round"),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.linewidth = e.linewidth),
        (this.linecap = e.linecap),
        (this.linejoin = e.linejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  Ud = new Ne(),
  Fd = new Ne(),
  r_ = new dn(),
  lp = new rp(),
  zd = new co(),
  qv = new Ne(),
  i_ = new Ne(),
  v4 = class extends Fr {
    constructor(e = new Pn(), t = new n_()) {
      (super(),
        (this.isLine = !0),
        (this.type = "Line"),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.morphTargetInfluences !== void 0 ? (this.morphTargetInfluences = e.morphTargetInfluences.slice()) : (this.morphTargetInfluences = void 0),
        e.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    computeLineDistances() {
      const e = this.geometry;
      if (e.index === null) {
        const t = e.attributes.position,
          n = [0];
        for (let r = 1, i = t.count; r < i; r++)
          (Ud.fromBufferAttribute(t, r - 1), Fd.fromBufferAttribute(t, r), (n[r] = n[r - 1]), (n[r] += Ud.distanceTo(Fd)));
        e.setAttribute("lineDistance", new Yt(n, 1));
      } else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      const n = this.geometry,
        r = this.matrixWorld,
        i = e.params.Line.threshold,
        s = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        zd.copy(n.boundingSphere),
        zd.applyMatrix4(r),
        (zd.radius += i),
        e.ray.intersectsSphere(zd) === !1)
      )
        return;
      (r_.copy(r).invert(), lp.copy(e.ray).applyMatrix4(r_));
      const a = i / ((this.scale.x + this.scale.y + this.scale.z) / 3),
        o = a * a,
        l = this.isLineSegments ? 2 : 1,
        u = n.index,
        p = n.attributes.position;
      if (u !== null) {
        const d = Math.max(0, s.start),
          c = Math.min(u.count, s.start + s.count);
        for (let h = d, g = c - 1; h < g; h += l) {
          const b = u.getX(h),
            M = u.getX(h + 1),
            y = Bd(this, e, lp, o, b, M, h);
          y && t.push(y);
        }
        if (this.isLineLoop) {
          const h = u.getX(c - 1),
            g = u.getX(d),
            b = Bd(this, e, lp, o, h, g, c - 1);
          b && t.push(b);
        }
      } else {
        const d = Math.max(0, s.start),
          c = Math.min(p.count, s.start + s.count);
        for (let h = d, g = c - 1; h < g; h += l) {
          const b = Bd(this, e, lp, o, h, h + 1, h);
          b && t.push(b);
        }
        if (this.isLineLoop) {
          const h = Bd(this, e, lp, o, c - 1, d, c - 1);
          h && t.push(h);
        }
      }
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes,
        n = Object.keys(t);
      if (n.length > 0) {
        const r = t[n[0]];
        if (r !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let i = 0, s = r.length; i < s; i++) {
            const a = r[i].name || String(i);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[a] = i));
          }
        }
      }
    }
  };
function Bd(e, t, n, r, i, s, a) {
  const o = e.geometry.attributes.position;
  if ((Ud.fromBufferAttribute(o, i), Fd.fromBufferAttribute(o, s), n.distanceSqToSegment(Ud, Fd, qv, i_) > r)) return;
  qv.applyMatrix4(e.matrixWorld);
  const u = t.ray.origin.distanceTo(qv);
  if (!(u < t.near || u > t.far))
    return { distance: u, point: i_.clone().applyMatrix4(e.matrixWorld), index: a, face: null, faceIndex: null, barycoord: null, object: e };
}
var s_ = new Ne(),
  a_ = new Ne(),
  g4 = class extends v4 {
    constructor(e, t) {
      (super(e, t), (this.isLineSegments = !0), (this.type = "LineSegments"));
    }
    computeLineDistances() {
      const e = this.geometry;
      if (e.index === null) {
        const t = e.attributes.position,
          n = [];
        for (let r = 0, i = t.count; r < i; r += 2)
          (s_.fromBufferAttribute(t, r), a_.fromBufferAttribute(t, r + 1), (n[r] = r === 0 ? 0 : n[r - 1]), (n[r + 1] = n[r] + s_.distanceTo(a_)));
        e.setAttribute("lineDistance", new Yt(n, 1));
      } else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  },
  o_ = class extends ps {
    constructor(e = [], t = tc, n, r, i, s, a, o, l, u) {
      (super(e, t, n, r, i, s, a, o, l, u), (this.isCubeTexture = !0), (this.flipY = !1));
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  },
  Yo = class extends ps {
    constructor(e, t, n, r, i, s, a, o, l) {
      (super(e, t, n, r, i, s, a, o, l), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
    }
  },
  yc = class extends ps {
    constructor(e, t, n = Gs, r, i, s, a = Ur, o = Ur, l, u = Ka, f = 1) {
      if (u !== Ka && u !== eo) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      const p = { width: e, height: t, depth: f };
      (super(p, r, i, s, a, o, u, n, l), (this.isDepthTexture = !0), (this.flipY = !1), (this.generateMipmaps = !1), (this.compareFunction = null));
    }
    copy(e) {
      return (super.copy(e), (this.source = new gv(Object.assign({}, e.image))), (this.compareFunction = e.compareFunction), this);
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return ((t.compareFunction = this.compareFunction), t);
    }
  },
  l_ = class extends yc {
    constructor(e, t = Gs, n = tc, r, i, s = Ur, a = Ur, o, l = Ka) {
      const u = { width: e, height: e, depth: 1 },
        f = [u, u, u, u, u, u];
      (super(e, e, t, n, r, i, s, a, o, l), (this.image = f), (this.isCubeDepthTexture = !0), (this.isCubeTexture = !0));
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  },
  c_ = class extends ps {
    constructor(e = null) {
      (super(), (this.sourceTexture = e), (this.isExternalTexture = !0));
    }
    copy(e) {
      return (super.copy(e), (this.sourceTexture = e.sourceTexture), this);
    }
  },
  xc = class TS extends Pn {
    constructor(t = 1, n = 1, r = 1, i = 1, s = 1, a = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = { width: t, height: n, depth: r, widthSegments: i, heightSegments: s, depthSegments: a }));
      const o = this;
      ((i = Math.floor(i)), (s = Math.floor(s)), (a = Math.floor(a)));
      const l = [],
        u = [],
        f = [],
        p = [];
      let d = 0,
        c = 0;
      (h("z", "y", "x", -1, -1, r, n, t, a, s, 0),
        h("z", "y", "x", 1, -1, r, n, -t, a, s, 1),
        h("x", "z", "y", 1, 1, t, r, n, i, a, 2),
        h("x", "z", "y", 1, -1, t, r, -n, i, a, 3),
        h("x", "y", "z", 1, -1, t, n, r, i, s, 4),
        h("x", "y", "z", -1, -1, t, n, -r, i, s, 5),
        this.setIndex(l),
        this.setAttribute("position", new Yt(u, 3)),
        this.setAttribute("normal", new Yt(f, 3)),
        this.setAttribute("uv", new Yt(p, 2)));
      function h(g, b, M, y, m, S, C, E, A, D, v) {
        const L = S / A,
          w = C / D,
          R = S / 2,
          I = C / 2,
          _ = E / 2,
          P = A + 1,
          z = D + 1;
        let x = 0,
          T = 0;
        const O = new Ne();
        for (let N = 0; N < z; N++) {
          const q = N * w - I;
          for (let k = 0; k < P; k++) {
            const W = k * L - R;
            ((O[g] = W * y),
              (O[b] = q * m),
              (O[M] = _),
              u.push(O.x, O.y, O.z),
              (O[g] = 0),
              (O[b] = 0),
              (O[M] = E > 0 ? 1 : -1),
              f.push(O.x, O.y, O.z),
              p.push(k / A),
              p.push(1 - N / D),
              (x += 1));
          }
        }
        for (let N = 0; N < D; N++)
          for (let q = 0; q < A; q++) {
            const k = d + q + P * N,
              W = d + q + P * (N + 1),
              V = d + (q + 1) + P * (N + 1),
              oe = d + (q + 1) + P * N;
            (l.push(k, W, oe), l.push(W, V, oe), (T += 6));
          }
        (o.addGroup(c, T, v), (c += T), (d += x));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new TS(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
    }
  },
  fo = class PS extends Pn {
    constructor(t = 1, n = 1, r = 4, i = 8, s = 1) {
      (super(),
        (this.type = "CapsuleGeometry"),
        (this.parameters = { radius: t, height: n, capSegments: r, radialSegments: i, heightSegments: s }),
        (n = Math.max(0, n)),
        (r = Math.max(1, Math.floor(r))),
        (i = Math.max(3, Math.floor(i))),
        (s = Math.max(1, Math.floor(s))));
      const a = [],
        o = [],
        l = [],
        u = [],
        f = n / 2,
        p = (Math.PI / 2) * t,
        d = n,
        c = 2 * p + d,
        h = r * 2 + s,
        g = i + 1,
        b = new Ne(),
        M = new Ne();
      for (let y = 0; y <= h; y++) {
        let m = 0,
          S = 0,
          C = 0,
          E = 0;
        if (y <= r) {
          const v = y / r,
            L = (v * Math.PI) / 2;
          ((S = -f - t * Math.cos(L)), (C = t * Math.sin(L)), (E = -t * Math.cos(L)), (m = v * p));
        } else if (y <= r + s) {
          const v = (y - r) / s;
          ((S = -f + v * n), (C = t), (E = 0), (m = p + v * d));
        } else {
          const v = (y - r - s) / r,
            L = (v * Math.PI) / 2;
          ((S = f + t * Math.sin(L)), (C = t * Math.cos(L)), (E = t * Math.sin(L)), (m = p + d + v * p));
        }
        const A = Math.max(0, Math.min(1, m / c));
        let D = 0;
        y === 0 ? (D = 0.5 / i) : y === h && (D = -0.5 / i);
        for (let v = 0; v <= i; v++) {
          const L = v / i,
            w = L * Math.PI * 2,
            R = Math.sin(w),
            I = Math.cos(w);
          ((M.x = -C * I),
            (M.y = S),
            (M.z = C * R),
            o.push(M.x, M.y, M.z),
            b.set(-C * I, E, C * R),
            b.normalize(),
            l.push(b.x, b.y, b.z),
            u.push(L + D, A));
        }
        if (y > 0) {
          const v = (y - 1) * g;
          for (let L = 0; L < i; L++) {
            const w = v + L,
              R = v + L + 1,
              I = y * g + L,
              _ = y * g + L + 1;
            (a.push(w, R, I), a.push(R, _, I));
          }
        }
      }
      (this.setIndex(a),
        this.setAttribute("position", new Yt(o, 3)),
        this.setAttribute("normal", new Yt(l, 3)),
        this.setAttribute("uv", new Yt(u, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new PS(t.radius, t.height, t.capSegments, t.radialSegments, t.heightSegments);
    }
  },
  kd = class RS extends Pn {
    constructor(t = 1, n = 32, r = 0, i = Math.PI * 2) {
      (super(), (this.type = "CircleGeometry"), (this.parameters = { radius: t, segments: n, thetaStart: r, thetaLength: i }), (n = Math.max(3, n)));
      const s = [],
        a = [],
        o = [],
        l = [],
        u = new Ne(),
        f = new It();
      (a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5));
      for (let p = 0, d = 3; p <= n; p++, d += 3) {
        const c = r + (p / n) * i;
        ((u.x = t * Math.cos(c)),
          (u.y = t * Math.sin(c)),
          a.push(u.x, u.y, u.z),
          o.push(0, 0, 1),
          (f.x = (a[d] / t + 1) / 2),
          (f.y = (a[d + 1] / t + 1) / 2),
          l.push(f.x, f.y));
      }
      for (let p = 1; p <= n; p++) s.push(p, p + 1, 0);
      (this.setIndex(s),
        this.setAttribute("position", new Yt(a, 3)),
        this.setAttribute("normal", new Yt(o, 3)),
        this.setAttribute("uv", new Yt(l, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new RS(t.radius, t.segments, t.thetaStart, t.thetaLength);
    }
  },
  Zo = class CS extends Pn {
    constructor(t = 1, n = 1, r = 1, i = 32, s = 1, a = !1, o = 0, l = Math.PI * 2) {
      (super(),
        (this.type = "CylinderGeometry"),
        (this.parameters = {
          radiusTop: t,
          radiusBottom: n,
          height: r,
          radialSegments: i,
          heightSegments: s,
          openEnded: a,
          thetaStart: o,
          thetaLength: l,
        }));
      const u = this;
      ((i = Math.floor(i)), (s = Math.floor(s)));
      const f = [],
        p = [],
        d = [],
        c = [];
      let h = 0;
      const g = [],
        b = r / 2;
      let M = 0;
      (y(),
        a === !1 && (t > 0 && m(!0), n > 0 && m(!1)),
        this.setIndex(f),
        this.setAttribute("position", new Yt(p, 3)),
        this.setAttribute("normal", new Yt(d, 3)),
        this.setAttribute("uv", new Yt(c, 2)));
      function y() {
        const S = new Ne(),
          C = new Ne();
        let E = 0;
        const A = (n - t) / r;
        for (let D = 0; D <= s; D++) {
          const v = [],
            L = D / s,
            w = L * (n - t) + t;
          for (let R = 0; R <= i; R++) {
            const I = R / i,
              _ = I * l + o,
              P = Math.sin(_),
              z = Math.cos(_);
            ((C.x = w * P),
              (C.y = -L * r + b),
              (C.z = w * z),
              p.push(C.x, C.y, C.z),
              S.set(P, A, z).normalize(),
              d.push(S.x, S.y, S.z),
              c.push(I, 1 - L),
              v.push(h++));
          }
          g.push(v);
        }
        for (let D = 0; D < i; D++)
          for (let v = 0; v < s; v++) {
            const L = g[v][D],
              w = g[v + 1][D],
              R = g[v + 1][D + 1],
              I = g[v][D + 1];
            ((t > 0 || v !== 0) && (f.push(L, w, I), (E += 3)), (n > 0 || v !== s - 1) && (f.push(w, R, I), (E += 3)));
          }
        (u.addGroup(M, E, 0), (M += E));
      }
      function m(S) {
        const C = h,
          E = new It(),
          A = new Ne();
        let D = 0;
        const v = S === !0 ? t : n,
          L = S === !0 ? 1 : -1;
        for (let R = 1; R <= i; R++) (p.push(0, b * L, 0), d.push(0, L, 0), c.push(0.5, 0.5), h++);
        const w = h;
        for (let R = 0; R <= i; R++) {
          const _ = (R / i) * l + o,
            P = Math.cos(_),
            z = Math.sin(_);
          ((A.x = v * z),
            (A.y = b * L),
            (A.z = v * P),
            p.push(A.x, A.y, A.z),
            d.push(0, L, 0),
            (E.x = P * 0.5 + 0.5),
            (E.y = z * 0.5 * L + 0.5),
            c.push(E.x, E.y),
            h++);
        }
        for (let R = 0; R < i; R++) {
          const I = C + R,
            _ = w + R;
          (S === !0 ? f.push(_, _ + 1, I) : f.push(_ + 1, _, I), (D += 3));
        }
        (u.addGroup(M, D, S === !0 ? 1 : 2), (M += D));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new CS(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
    }
  },
  Vv = class LS extends Zo {
    constructor(t = 1, n = 1, r = 32, i = 1, s = !1, a = 0, o = Math.PI * 2) {
      (super(0, t, n, r, i, s, a, o),
        (this.type = "ConeGeometry"),
        (this.parameters = { radius: t, height: n, radialSegments: r, heightSegments: i, openEnded: s, thetaStart: a, thetaLength: o }));
    }
    static fromJSON(t) {
      return new LS(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
    }
  },
  b4 = class IS extends Pn {
    constructor(t = [], n = [], r = 1, i = 0) {
      (super(), (this.type = "PolyhedronGeometry"), (this.parameters = { vertices: t, indices: n, radius: r, detail: i }));
      const s = [],
        a = [];
      (o(i),
        u(r),
        f(),
        this.setAttribute("position", new Yt(s, 3)),
        this.setAttribute("normal", new Yt(s.slice(), 3)),
        this.setAttribute("uv", new Yt(a, 2)),
        i === 0 ? this.computeVertexNormals() : this.normalizeNormals());
      function o(y) {
        const m = new Ne(),
          S = new Ne(),
          C = new Ne();
        for (let E = 0; E < n.length; E += 3) (c(n[E + 0], m), c(n[E + 1], S), c(n[E + 2], C), l(m, S, C, y));
      }
      function l(y, m, S, C) {
        const E = C + 1,
          A = [];
        for (let D = 0; D <= E; D++) {
          A[D] = [];
          const v = y.clone().lerp(S, D / E),
            L = m.clone().lerp(S, D / E),
            w = E - D;
          for (let R = 0; R <= w; R++) R === 0 && D === E ? (A[D][R] = v) : (A[D][R] = v.clone().lerp(L, R / w));
        }
        for (let D = 0; D < E; D++)
          for (let v = 0; v < 2 * (E - D) - 1; v++) {
            const L = Math.floor(v / 2);
            v % 2 === 0 ? (d(A[D][L + 1]), d(A[D + 1][L]), d(A[D][L])) : (d(A[D][L + 1]), d(A[D + 1][L + 1]), d(A[D + 1][L]));
          }
      }
      function u(y) {
        const m = new Ne();
        for (let S = 0; S < s.length; S += 3)
          ((m.x = s[S + 0]),
            (m.y = s[S + 1]),
            (m.z = s[S + 2]),
            m.normalize().multiplyScalar(y),
            (s[S + 0] = m.x),
            (s[S + 1] = m.y),
            (s[S + 2] = m.z));
      }
      function f() {
        const y = new Ne();
        for (let m = 0; m < s.length; m += 3) {
          ((y.x = s[m + 0]), (y.y = s[m + 1]), (y.z = s[m + 2]));
          const S = b(y) / 2 / Math.PI + 0.5,
            C = M(y) / Math.PI + 0.5;
          a.push(S, 1 - C);
        }
        (h(), p());
      }
      function p() {
        for (let y = 0; y < a.length; y += 6) {
          const m = a[y + 0],
            S = a[y + 2],
            C = a[y + 4],
            E = Math.max(m, S, C),
            A = Math.min(m, S, C);
          E > 0.9 && A < 0.1 && (m < 0.2 && (a[y + 0] += 1), S < 0.2 && (a[y + 2] += 1), C < 0.2 && (a[y + 4] += 1));
        }
      }
      function d(y) {
        s.push(y.x, y.y, y.z);
      }
      function c(y, m) {
        const S = y * 3;
        ((m.x = t[S + 0]), (m.y = t[S + 1]), (m.z = t[S + 2]));
      }
      function h() {
        const y = new Ne(),
          m = new Ne(),
          S = new Ne(),
          C = new Ne(),
          E = new It(),
          A = new It(),
          D = new It();
        for (let v = 0, L = 0; v < s.length; v += 9, L += 6) {
          (y.set(s[v + 0], s[v + 1], s[v + 2]),
            m.set(s[v + 3], s[v + 4], s[v + 5]),
            S.set(s[v + 6], s[v + 7], s[v + 8]),
            E.set(a[L + 0], a[L + 1]),
            A.set(a[L + 2], a[L + 3]),
            D.set(a[L + 4], a[L + 5]),
            C.copy(y).add(m).add(S).divideScalar(3));
          const w = b(C);
          (g(E, L + 0, y, w), g(A, L + 2, m, w), g(D, L + 4, S, w));
        }
      }
      function g(y, m, S, C) {
        (C < 0 && y.x === 1 && (a[m] = y.x - 1), S.x === 0 && S.z === 0 && (a[m] = C / 2 / Math.PI + 0.5));
      }
      function b(y) {
        return Math.atan2(y.z, -y.x);
      }
      function M(y) {
        return Math.atan2(-y.y, Math.sqrt(y.x * y.x + y.z * y.z));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new IS(t.vertices, t.indices, t.radius, t.detail);
    }
  },
  jd = new Ne(),
  Gd = new Ne(),
  Hv = new Ne(),
  qd = new so(),
  M4 = class extends Pn {
    constructor(e = null, t = 1) {
      if ((super(), (this.type = "EdgesGeometry"), (this.parameters = { geometry: e, thresholdAngle: t }), e !== null)) {
        const r = Math.pow(10, 4),
          i = Math.cos(ic * t),
          s = e.getIndex(),
          a = e.getAttribute("position"),
          o = s ? s.count : a.count,
          l = [0, 0, 0],
          u = ["a", "b", "c"],
          f = new Array(3),
          p = new Map(),
          d = [];
        for (let c = 0; c < o; c += 3) {
          s ? ((l[0] = s.getX(c)), (l[1] = s.getX(c + 1)), (l[2] = s.getX(c + 2))) : ((l[0] = c), (l[1] = c + 1), (l[2] = c + 2));
          const { a: h, b: g, c: b } = qd;
          if (
            (h.fromBufferAttribute(a, l[0]),
            g.fromBufferAttribute(a, l[1]),
            b.fromBufferAttribute(a, l[2]),
            qd.getNormal(Hv),
            (f[0] = `${Math.round(h.x * r)},${Math.round(h.y * r)},${Math.round(h.z * r)}`),
            (f[1] = `${Math.round(g.x * r)},${Math.round(g.y * r)},${Math.round(g.z * r)}`),
            (f[2] = `${Math.round(b.x * r)},${Math.round(b.y * r)},${Math.round(b.z * r)}`),
            !(f[0] === f[1] || f[1] === f[2] || f[2] === f[0]))
          )
            for (let M = 0; M < 3; M++) {
              const y = (M + 1) % 3,
                m = f[M],
                S = f[y],
                C = qd[u[M]],
                E = qd[u[y]],
                A = `${m}_${S}`,
                D = `${S}_${m}`,
                v = p.get(D);
              v
                ? (Hv.dot(v.normal) <= i && (d.push(C.x, C.y, C.z), d.push(E.x, E.y, E.z)), p.set(D, null))
                : p.has(A) || p.set(A, { index0: l[M], index1: l[y], normal: Hv.clone() });
            }
        }
        for (const c of p.values())
          if (c) {
            const { index0: h, index1: g } = c;
            (jd.fromBufferAttribute(a, h), Gd.fromBufferAttribute(a, g), d.push(jd.x, jd.y, jd.z), d.push(Gd.x, Gd.y, Gd.z));
          }
        this.setAttribute("position", new Yt(d, 3));
      }
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
  },
  Xs = class {
    constructor() {
      ((this.type = "Curve"), (this.arcLengthDivisions = 200), (this.needsUpdate = !1), (this.cacheArcLengths = null));
    }
    getPoint() {
      Kt("Curve: .getPoint() not implemented.");
    }
    getPointAt(e, t) {
      const n = this.getUtoTmapping(e);
      return this.getPoint(n, t);
    }
    getPoints(e = 5) {
      const t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
      return t;
    }
    getSpacedPoints(e = 5) {
      const t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
      return t;
    }
    getLength() {
      const e = this.getLengths();
      return e[e.length - 1];
    }
    getLengths(e = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = !1;
      const t = [];
      let n,
        r = this.getPoint(0),
        i = 0;
      t.push(0);
      for (let s = 1; s <= e; s++) ((n = this.getPoint(s / e)), (i += n.distanceTo(r)), t.push(i), (r = n));
      return ((this.cacheArcLengths = t), t);
    }
    updateArcLengths() {
      ((this.needsUpdate = !0), this.getLengths());
    }
    getUtoTmapping(e, t = null) {
      const n = this.getLengths();
      let r = 0;
      const i = n.length;
      let s;
      t ? (s = t) : (s = e * n[i - 1]);
      let a = 0,
        o = i - 1,
        l;
      for (; a <= o;)
        if (((r = Math.floor(a + (o - a) / 2)), (l = n[r] - s), l < 0)) a = r + 1;
        else if (l > 0) o = r - 1;
        else {
          o = r;
          break;
        }
      if (((r = o), n[r] === s)) return r / (i - 1);
      const u = n[r],
        p = n[r + 1] - u,
        d = (s - u) / p;
      return (r + d) / (i - 1);
    }
    getTangent(e, t) {
      let r = e - 1e-4,
        i = e + 1e-4;
      (r < 0 && (r = 0), i > 1 && (i = 1));
      const s = this.getPoint(r),
        a = this.getPoint(i),
        o = t || (s.isVector2 ? new It() : new Ne());
      return (o.copy(a).sub(s).normalize(), o);
    }
    getTangentAt(e, t) {
      const n = this.getUtoTmapping(e);
      return this.getTangent(n, t);
    }
    computeFrenetFrames(e, t = !1) {
      const n = new Ne(),
        r = [],
        i = [],
        s = [],
        a = new Ne(),
        o = new dn();
      for (let d = 0; d <= e; d++) {
        const c = d / e;
        r[d] = this.getTangentAt(c, new Ne());
      }
      ((i[0] = new Ne()), (s[0] = new Ne()));
      let l = Number.MAX_VALUE;
      const u = Math.abs(r[0].x),
        f = Math.abs(r[0].y),
        p = Math.abs(r[0].z);
      (u <= l && ((l = u), n.set(1, 0, 0)),
        f <= l && ((l = f), n.set(0, 1, 0)),
        p <= l && n.set(0, 0, 1),
        a.crossVectors(r[0], n).normalize(),
        i[0].crossVectors(r[0], a),
        s[0].crossVectors(r[0], i[0]));
      for (let d = 1; d <= e; d++) {
        if (((i[d] = i[d - 1].clone()), (s[d] = s[d - 1].clone()), a.crossVectors(r[d - 1], r[d]), a.length() > Number.EPSILON)) {
          a.normalize();
          const c = Math.acos(pn(r[d - 1].dot(r[d]), -1, 1));
          i[d].applyMatrix4(o.makeRotationAxis(a, c));
        }
        s[d].crossVectors(r[d], i[d]);
      }
      if (t === !0) {
        let d = Math.acos(pn(i[0].dot(i[e]), -1, 1));
        ((d /= e), r[0].dot(a.crossVectors(i[0], i[e])) > 0 && (d = -d));
        for (let c = 1; c <= e; c++) (i[c].applyMatrix4(o.makeRotationAxis(r[c], d * c)), s[c].crossVectors(r[c], i[c]));
      }
      return { tangents: r, normals: i, binormals: s };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
    }
    toJSON() {
      const e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
      return ((e.arcLengthDivisions = this.arcLengthDivisions), (e.type = this.type), e);
    }
    fromJSON(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
    }
  },
  Xv = class extends Xs {
    constructor(e = 0, t = 0, n = 1, r = 1, i = 0, s = Math.PI * 2, a = !1, o = 0) {
      (super(),
        (this.isEllipseCurve = !0),
        (this.type = "EllipseCurve"),
        (this.aX = e),
        (this.aY = t),
        (this.xRadius = n),
        (this.yRadius = r),
        (this.aStartAngle = i),
        (this.aEndAngle = s),
        (this.aClockwise = a),
        (this.aRotation = o));
    }
    getPoint(e, t = new It()) {
      const n = t,
        r = Math.PI * 2;
      let i = this.aEndAngle - this.aStartAngle;
      const s = Math.abs(i) < Number.EPSILON;
      for (; i < 0;) i += r;
      for (; i > r;) i -= r;
      (i < Number.EPSILON && (s ? (i = 0) : (i = r)), this.aClockwise === !0 && !s && (i === r ? (i = -r) : (i = i - r)));
      const a = this.aStartAngle + e * i;
      let o = this.aX + this.xRadius * Math.cos(a),
        l = this.aY + this.yRadius * Math.sin(a);
      if (this.aRotation !== 0) {
        const u = Math.cos(this.aRotation),
          f = Math.sin(this.aRotation),
          p = o - this.aX,
          d = l - this.aY;
        ((o = p * u - d * f + this.aX), (l = p * f + d * u + this.aY));
      }
      return n.set(o, l);
    }
    copy(e) {
      return (
        super.copy(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
    toJSON() {
      const e = super.toJSON();
      return (
        (e.aX = this.aX),
        (e.aY = this.aY),
        (e.xRadius = this.xRadius),
        (e.yRadius = this.yRadius),
        (e.aStartAngle = this.aStartAngle),
        (e.aEndAngle = this.aEndAngle),
        (e.aClockwise = this.aClockwise),
        (e.aRotation = this.aRotation),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
  },
  _4 = class extends Xv {
    constructor(e, t, n, r, i, s) {
      (super(e, t, n, n, r, i, s), (this.isArcCurve = !0), (this.type = "ArcCurve"));
    }
  };
function Wv() {
  let e = 0,
    t = 0,
    n = 0,
    r = 0;
  function i(s, a, o, l) {
    ((e = s), (t = o), (n = -3 * s + 3 * a - 2 * o - l), (r = 2 * s - 2 * a + o + l));
  }
  return {
    initCatmullRom: function (s, a, o, l, u) {
      i(a, o, u * (o - s), u * (l - a));
    },
    initNonuniformCatmullRom: function (s, a, o, l, u, f, p) {
      let d = (a - s) / u - (o - s) / (u + f) + (o - a) / f,
        c = (o - a) / f - (l - a) / (f + p) + (l - o) / p;
      ((d *= f), (c *= f), i(a, o, d, c));
    },
    calc: function (s) {
      const a = s * s,
        o = a * s;
      return e + t * s + n * a + r * o;
    },
  };
}
var u_ = new Ne(),
  p_ = new Ne(),
  $v = new Wv(),
  Yv = new Wv(),
  Zv = new Wv(),
  Vd = class extends Xs {
    constructor(e = [], t = !1, n = "centripetal", r = 0.5) {
      (super(),
        (this.isCatmullRomCurve3 = !0),
        (this.type = "CatmullRomCurve3"),
        (this.points = e),
        (this.closed = t),
        (this.curveType = n),
        (this.tension = r));
    }
    getPoint(e, t = new Ne()) {
      const n = t,
        r = this.points,
        i = r.length,
        s = (i - (this.closed ? 0 : 1)) * e;
      let a = Math.floor(s),
        o = s - a;
      this.closed ? (a += a > 0 ? 0 : (Math.floor(Math.abs(a) / i) + 1) * i) : o === 0 && a === i - 1 && ((a = i - 2), (o = 1));
      let l, u;
      this.closed || a > 0 ? (l = r[(a - 1) % i]) : (p_.subVectors(r[0], r[1]).add(r[0]), (l = p_));
      const f = r[a % i],
        p = r[(a + 1) % i];
      if (
        (this.closed || a + 2 < i ? (u = r[(a + 2) % i]) : (u_.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), (u = u_)),
        this.curveType === "centripetal" || this.curveType === "chordal")
      ) {
        const d = this.curveType === "chordal" ? 0.5 : 0.25;
        let c = Math.pow(l.distanceToSquared(f), d),
          h = Math.pow(f.distanceToSquared(p), d),
          g = Math.pow(p.distanceToSquared(u), d);
        (h < 1e-4 && (h = 1),
          c < 1e-4 && (c = h),
          g < 1e-4 && (g = h),
          $v.initNonuniformCatmullRom(l.x, f.x, p.x, u.x, c, h, g),
          Yv.initNonuniformCatmullRom(l.y, f.y, p.y, u.y, c, h, g),
          Zv.initNonuniformCatmullRom(l.z, f.z, p.z, u.z, c, h, g));
      } else
        this.curveType === "catmullrom" &&
          ($v.initCatmullRom(l.x, f.x, p.x, u.x, this.tension),
          Yv.initCatmullRom(l.y, f.y, p.y, u.y, this.tension),
          Zv.initCatmullRom(l.z, f.z, p.z, u.z, this.tension));
      return (n.set($v.calc(o), Yv.calc(o), Zv.calc(o)), n);
    }
    copy(e) {
      (super.copy(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        const r = e.points[t];
        this.points.push(r.clone());
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
    toJSON() {
      const e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        const r = this.points[t];
        e.points.push(r.toArray());
      }
      return ((e.closed = this.closed), (e.curveType = this.curveType), (e.tension = this.tension), e);
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        const r = e.points[t];
        this.points.push(new Ne().fromArray(r));
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
  };
function f_(e, t, n, r, i) {
  const s = (r - t) * 0.5,
    a = (i - n) * 0.5,
    o = e * e,
    l = e * o;
  return (2 * n - 2 * r + s + a) * l + (-3 * n + 3 * r - 2 * s - a) * o + s * e + n;
}
function y4(e, t) {
  const n = 1 - e;
  return n * n * t;
}
function x4(e, t) {
  return 2 * (1 - e) * e * t;
}
function S4(e, t) {
  return e * e * t;
}
function cp(e, t, n, r) {
  return y4(e, t) + x4(e, n) + S4(e, r);
}
function E4(e, t) {
  const n = 1 - e;
  return n * n * n * t;
}
function w4(e, t) {
  const n = 1 - e;
  return 3 * n * n * e * t;
}
function A4(e, t) {
  return 3 * (1 - e) * e * e * t;
}
function T4(e, t) {
  return e * e * e * t;
}
function up(e, t, n, r, i) {
  return E4(e, t) + w4(e, n) + A4(e, r) + T4(e, i);
}
var d_ = class extends Xs {
    constructor(e = new It(), t = new It(), n = new It(), r = new It()) {
      (super(), (this.isCubicBezierCurve = !0), (this.type = "CubicBezierCurve"), (this.v0 = e), (this.v1 = t), (this.v2 = n), (this.v3 = r));
    }
    getPoint(e, t = new It()) {
      const n = t,
        r = this.v0,
        i = this.v1,
        s = this.v2,
        a = this.v3;
      return (n.set(up(e, r.x, i.x, s.x, a.x), up(e, r.y, i.y, s.y, a.y)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), (e.v3 = this.v3.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this);
    }
  },
  P4 = class extends Xs {
    constructor(e = new Ne(), t = new Ne(), n = new Ne(), r = new Ne()) {
      (super(), (this.isCubicBezierCurve3 = !0), (this.type = "CubicBezierCurve3"), (this.v0 = e), (this.v1 = t), (this.v2 = n), (this.v3 = r));
    }
    getPoint(e, t = new Ne()) {
      const n = t,
        r = this.v0,
        i = this.v1,
        s = this.v2,
        a = this.v3;
      return (n.set(up(e, r.x, i.x, s.x, a.x), up(e, r.y, i.y, s.y, a.y), up(e, r.z, i.z, s.z, a.z)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), (e.v3 = this.v3.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this);
    }
  },
  h_ = class extends Xs {
    constructor(e = new It(), t = new It()) {
      (super(), (this.isLineCurve = !0), (this.type = "LineCurve"), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new It()) {
      const n = t;
      return (e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n);
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new It()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  R4 = class extends Xs {
    constructor(e = new Ne(), t = new Ne()) {
      (super(), (this.isLineCurve3 = !0), (this.type = "LineCurve3"), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new Ne()) {
      const n = t;
      return (e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n);
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new Ne()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  m_ = class extends Xs {
    constructor(e = new It(), t = new It(), n = new It()) {
      (super(), (this.isQuadraticBezierCurve = !0), (this.type = "QuadraticBezierCurve"), (this.v0 = e), (this.v1 = t), (this.v2 = n));
    }
    getPoint(e, t = new It()) {
      const n = t,
        r = this.v0,
        i = this.v1,
        s = this.v2;
      return (n.set(cp(e, r.x, i.x, s.x), cp(e, r.y, i.y, s.y)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  Jv = class extends Xs {
    constructor(e = new Ne(), t = new Ne(), n = new Ne()) {
      (super(), (this.isQuadraticBezierCurve3 = !0), (this.type = "QuadraticBezierCurve3"), (this.v0 = e), (this.v1 = t), (this.v2 = n));
    }
    getPoint(e, t = new Ne()) {
      const n = t,
        r = this.v0,
        i = this.v1,
        s = this.v2;
      return (n.set(cp(e, r.x, i.x, s.x), cp(e, r.y, i.y, s.y), cp(e, r.z, i.z, s.z)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  v_ = class extends Xs {
    constructor(e = []) {
      (super(), (this.isSplineCurve = !0), (this.type = "SplineCurve"), (this.points = e));
    }
    getPoint(e, t = new It()) {
      const n = t,
        r = this.points,
        i = (r.length - 1) * e,
        s = Math.floor(i),
        a = i - s,
        o = r[s === 0 ? s : s - 1],
        l = r[s],
        u = r[s > r.length - 2 ? r.length - 1 : s + 1],
        f = r[s > r.length - 3 ? r.length - 1 : s + 2];
      return (n.set(f_(a, o.x, l.x, u.x, f.x), f_(a, o.y, l.y, u.y, f.y)), n);
    }
    copy(e) {
      (super.copy(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        const r = e.points[t];
        this.points.push(r.clone());
      }
      return this;
    }
    toJSON() {
      const e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        const r = this.points[t];
        e.points.push(r.toArray());
      }
      return e;
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        const r = e.points[t];
        this.points.push(new It().fromArray(r));
      }
      return this;
    }
  },
  Qv = Object.freeze({
    __proto__: null,
    ArcCurve: _4,
    CatmullRomCurve3: Vd,
    CubicBezierCurve: d_,
    CubicBezierCurve3: P4,
    EllipseCurve: Xv,
    LineCurve: h_,
    LineCurve3: R4,
    QuadraticBezierCurve: m_,
    QuadraticBezierCurve3: Jv,
    SplineCurve: v_,
  }),
  C4 = class extends Xs {
    constructor() {
      (super(), (this.type = "CurvePath"), (this.curves = []), (this.autoClose = !1), (this.cacheLengths = null));
    }
    add(e) {
      this.curves.push(e);
    }
    closePath() {
      const e = this.curves[0].getPoint(0),
        t = this.curves[this.curves.length - 1].getPoint(1);
      if (!e.equals(t)) {
        const n = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
        this.curves.push(new Qv[n](t, e));
      }
      return this;
    }
    getPoint(e, t) {
      const n = e * this.getLength(),
        r = this.getCurveLengths();
      let i = 0;
      for (; i < r.length;) {
        if (r[i] >= n) {
          const s = r[i] - n,
            a = this.curves[i],
            o = a.getLength(),
            l = o === 0 ? 0 : 1 - s / o;
          return a.getPointAt(l, t);
        }
        i++;
      }
      return null;
    }
    getLength() {
      const e = this.getCurveLengths();
      return e[e.length - 1];
    }
    updateArcLengths() {
      ((this.needsUpdate = !0), (this.cacheLengths = null), this.getCurveLengths());
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      const e = [];
      let t = 0;
      for (let n = 0, r = this.curves.length; n < r; n++) ((t += this.curves[n].getLength()), e.push(t));
      return ((this.cacheLengths = e), e);
    }
    getSpacedPoints(e = 40) {
      const t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
      return (this.autoClose && t.push(t[0]), t);
    }
    getPoints(e = 12) {
      const t = [];
      let n;
      for (let r = 0, i = this.curves; r < i.length; r++) {
        const s = i[r],
          a = s.isEllipseCurve ? e * 2 : s.isLineCurve || s.isLineCurve3 ? 1 : s.isSplineCurve ? e * s.points.length : e,
          o = s.getPoints(a);
        for (let l = 0; l < o.length; l++) {
          const u = o[l];
          (n && n.equals(u)) || (t.push(u), (n = u));
        }
      }
      return (this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t);
    }
    copy(e) {
      (super.copy(e), (this.curves = []));
      for (let t = 0, n = e.curves.length; t < n; t++) {
        const r = e.curves[t];
        this.curves.push(r.clone());
      }
      return ((this.autoClose = e.autoClose), (this.cacheLengths = null), this);
    }
    toJSON() {
      const e = super.toJSON();
      ((e.autoClose = this.autoClose), (e.curves = []));
      for (let t = 0, n = this.curves.length; t < n; t++) {
        const r = this.curves[t];
        e.curves.push(r.toJSON());
      }
      return e;
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.autoClose = e.autoClose), (this.curves = []));
      for (let t = 0, n = e.curves.length; t < n; t++) {
        const r = e.curves[t];
        this.curves.push(new Qv[r.type]().fromJSON(r));
      }
      return ((this.cacheLengths = null), this);
    }
  },
  g_ = class extends C4 {
    constructor(e) {
      (super(), (this.type = "Path"), (this.currentPoint = new It()), e && this.setFromPoints(e));
    }
    setFromPoints(e) {
      this.moveTo(e[0].x, e[0].y);
      for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
      return this;
    }
    moveTo(e, t) {
      return (this.currentPoint.set(e, t), this);
    }
    lineTo(e, t) {
      const n = new h_(this.currentPoint.clone(), new It(e, t));
      return (this.curves.push(n), this.currentPoint.set(e, t), this);
    }
    quadraticCurveTo(e, t, n, r) {
      const i = new m_(this.currentPoint.clone(), new It(e, t), new It(n, r));
      return (this.curves.push(i), this.currentPoint.set(n, r), this);
    }
    bezierCurveTo(e, t, n, r, i, s) {
      const a = new d_(this.currentPoint.clone(), new It(e, t), new It(n, r), new It(i, s));
      return (this.curves.push(a), this.currentPoint.set(i, s), this);
    }
    splineThru(e) {
      const t = [this.currentPoint.clone()].concat(e),
        n = new v_(t);
      return (this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this);
    }
    arc(e, t, n, r, i, s) {
      const a = this.currentPoint.x,
        o = this.currentPoint.y;
      return (this.absarc(e + a, t + o, n, r, i, s), this);
    }
    absarc(e, t, n, r, i, s) {
      return (this.absellipse(e, t, n, n, r, i, s), this);
    }
    ellipse(e, t, n, r, i, s, a, o) {
      const l = this.currentPoint.x,
        u = this.currentPoint.y;
      return (this.absellipse(e + l, t + u, n, r, i, s, a, o), this);
    }
    absellipse(e, t, n, r, i, s, a, o) {
      const l = new Xv(e, t, n, r, i, s, a, o);
      if (this.curves.length > 0) {
        const f = l.getPoint(0);
        f.equals(this.currentPoint) || this.lineTo(f.x, f.y);
      }
      this.curves.push(l);
      const u = l.getPoint(1);
      return (this.currentPoint.copy(u), this);
    }
    copy(e) {
      return (super.copy(e), this.currentPoint.copy(e.currentPoint), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.currentPoint = this.currentPoint.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this);
    }
  },
  b_ = class extends g_ {
    constructor(e) {
      (super(e), (this.uuid = Vs()), (this.type = "Shape"), (this.holes = []));
    }
    getPointsHoles(e) {
      const t = [];
      for (let n = 0, r = this.holes.length; n < r; n++) t[n] = this.holes[n].getPoints(e);
      return t;
    }
    extractPoints(e) {
      return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
    }
    copy(e) {
      (super.copy(e), (this.holes = []));
      for (let t = 0, n = e.holes.length; t < n; t++) {
        const r = e.holes[t];
        this.holes.push(r.clone());
      }
      return this;
    }
    toJSON() {
      const e = super.toJSON();
      ((e.uuid = this.uuid), (e.holes = []));
      for (let t = 0, n = this.holes.length; t < n; t++) {
        const r = this.holes[t];
        e.holes.push(r.toJSON());
      }
      return e;
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.uuid = e.uuid), (this.holes = []));
      for (let t = 0, n = e.holes.length; t < n; t++) {
        const r = e.holes[t];
        this.holes.push(new g_().fromJSON(r));
      }
      return this;
    }
  };
function L4(e, t, n = 2) {
  const r = t && t.length,
    i = r ? t[0] * n : e.length;
  let s = M_(e, 0, i, n, !0);
  const a = [];
  if (!s || s.next === s.prev) return a;
  let o, l, u;
  if ((r && (s = U4(e, t, s, n)), e.length > 80 * n)) {
    ((o = e[0]), (l = e[1]));
    let f = o,
      p = l;
    for (let d = n; d < i; d += n) {
      const c = e[d],
        h = e[d + 1];
      (c < o && (o = c), h < l && (l = h), c > f && (f = c), h > p && (p = h));
    }
    ((u = Math.max(f - o, p - l)), (u = u !== 0 ? 32767 / u : 0));
  }
  return (pp(s, a, n, o, l, u, 0), a);
}
function M_(e, t, n, r, i) {
  let s;
  if (i === W4(e, t, n, r) > 0) for (let a = t; a < n; a += r) s = S_((a / r) | 0, e[a], e[a + 1], s);
  else for (let a = n - r; a >= t; a -= r) s = S_((a / r) | 0, e[a], e[a + 1], s);
  return (s && Sc(s, s.next) && (hp(s), (s = s.next)), s);
}
function Jo(e, t) {
  if (!e) return e;
  t || (t = e);
  let n = e,
    r;
  do
    if (((r = !1), !n.steiner && (Sc(n, n.next) || dr(n.prev, n, n.next) === 0))) {
      if ((hp(n), (n = t = n.prev), n === n.next)) break;
      r = !0;
    } else n = n.next;
  while (r || n !== t);
  return t;
}
function pp(e, t, n, r, i, s, a) {
  if (!e) return;
  !a && s && j4(e, r, i, s);
  let o = e;
  for (; e.prev !== e.next;) {
    const l = e.prev,
      u = e.next;
    if (s ? D4(e, r, i, s) : I4(e)) {
      (t.push(l.i, e.i, u.i), hp(e), (e = u.next), (o = u.next));
      continue;
    }
    if (((e = u), e === o)) {
      a ? (a === 1 ? ((e = N4(Jo(e), t)), pp(e, t, n, r, i, s, 2)) : a === 2 && O4(e, t, n, r, i, s)) : pp(Jo(e), t, n, r, i, s, 1);
      break;
    }
  }
}
function I4(e) {
  const t = e.prev,
    n = e,
    r = e.next;
  if (dr(t, n, r) >= 0) return !1;
  const i = t.x,
    s = n.x,
    a = r.x,
    o = t.y,
    l = n.y,
    u = r.y,
    f = Math.min(i, s, a),
    p = Math.min(o, l, u),
    d = Math.max(i, s, a),
    c = Math.max(o, l, u);
  let h = r.next;
  for (; h !== t;) {
    if (h.x >= f && h.x <= d && h.y >= p && h.y <= c && fp(i, o, s, l, a, u, h.x, h.y) && dr(h.prev, h, h.next) >= 0) return !1;
    h = h.next;
  }
  return !0;
}
function D4(e, t, n, r) {
  const i = e.prev,
    s = e,
    a = e.next;
  if (dr(i, s, a) >= 0) return !1;
  const o = i.x,
    l = s.x,
    u = a.x,
    f = i.y,
    p = s.y,
    d = a.y,
    c = Math.min(o, l, u),
    h = Math.min(f, p, d),
    g = Math.max(o, l, u),
    b = Math.max(f, p, d),
    M = Kv(c, h, t, n, r),
    y = Kv(g, b, t, n, r);
  let m = e.prevZ,
    S = e.nextZ;
  for (; m && m.z >= M && S && S.z <= y;) {
    if (
      (m.x >= c && m.x <= g && m.y >= h && m.y <= b && m !== i && m !== a && fp(o, f, l, p, u, d, m.x, m.y) && dr(m.prev, m, m.next) >= 0) ||
      ((m = m.prevZ),
      S.x >= c && S.x <= g && S.y >= h && S.y <= b && S !== i && S !== a && fp(o, f, l, p, u, d, S.x, S.y) && dr(S.prev, S, S.next) >= 0)
    )
      return !1;
    S = S.nextZ;
  }
  for (; m && m.z >= M;) {
    if (m.x >= c && m.x <= g && m.y >= h && m.y <= b && m !== i && m !== a && fp(o, f, l, p, u, d, m.x, m.y) && dr(m.prev, m, m.next) >= 0) return !1;
    m = m.prevZ;
  }
  for (; S && S.z <= y;) {
    if (S.x >= c && S.x <= g && S.y >= h && S.y <= b && S !== i && S !== a && fp(o, f, l, p, u, d, S.x, S.y) && dr(S.prev, S, S.next) >= 0) return !1;
    S = S.nextZ;
  }
  return !0;
}
function N4(e, t) {
  let n = e;
  do {
    const r = n.prev,
      i = n.next.next;
    (!Sc(r, i) && y_(r, n, n.next, i) && dp(r, i) && dp(i, r) && (t.push(r.i, n.i, i.i), hp(n), hp(n.next), (n = e = i)), (n = n.next));
  } while (n !== e);
  return Jo(n);
}
function O4(e, t, n, r, i, s) {
  let a = e;
  do {
    let o = a.next.next;
    for (; o !== a.prev;) {
      if (a.i !== o.i && V4(a, o)) {
        let l = x_(a, o);
        ((a = Jo(a, a.next)), (l = Jo(l, l.next)), pp(a, t, n, r, i, s, 0), pp(l, t, n, r, i, s, 0));
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== e);
}
function U4(e, t, n, r) {
  const i = [];
  for (let s = 0, a = t.length; s < a; s++) {
    const o = t[s] * r,
      l = s < a - 1 ? t[s + 1] * r : e.length,
      u = M_(e, o, l, r, !1);
    (u === u.next && (u.steiner = !0), i.push(q4(u)));
  }
  i.sort(F4);
  for (let s = 0; s < i.length; s++) n = z4(i[s], n);
  return n;
}
function F4(e, t) {
  let n = e.x - t.x;
  if (n === 0 && ((n = e.y - t.y), n === 0)) {
    const r = (e.next.y - e.y) / (e.next.x - e.x),
      i = (t.next.y - t.y) / (t.next.x - t.x);
    n = r - i;
  }
  return n;
}
function z4(e, t) {
  const n = B4(e, t);
  if (!n) return t;
  const r = x_(n, e);
  return (Jo(r, r.next), Jo(n, n.next));
}
function B4(e, t) {
  let n = t;
  const r = e.x,
    i = e.y;
  let s = -1 / 0,
    a;
  if (Sc(e, n)) return n;
  do {
    if (Sc(e, n.next)) return n.next;
    if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
      const p = n.x + ((i - n.y) * (n.next.x - n.x)) / (n.next.y - n.y);
      if (p <= r && p > s && ((s = p), (a = n.x < n.next.x ? n : n.next), p === r)) return a;
    }
    n = n.next;
  } while (n !== t);
  if (!a) return null;
  const o = a,
    l = a.x,
    u = a.y;
  let f = 1 / 0;
  n = a;
  do {
    if (r >= n.x && n.x >= l && r !== n.x && __(i < u ? r : s, i, l, u, i < u ? s : r, i, n.x, n.y)) {
      const p = Math.abs(i - n.y) / (r - n.x);
      dp(n, e) && (p < f || (p === f && (n.x > a.x || (n.x === a.x && k4(a, n))))) && ((a = n), (f = p));
    }
    n = n.next;
  } while (n !== o);
  return a;
}
function k4(e, t) {
  return dr(e.prev, e, t.prev) < 0 && dr(t.next, e, e.next) < 0;
}
function j4(e, t, n, r) {
  let i = e;
  do (i.z === 0 && (i.z = Kv(i.x, i.y, t, n, r)), (i.prevZ = i.prev), (i.nextZ = i.next), (i = i.next));
  while (i !== e);
  ((i.prevZ.nextZ = null), (i.prevZ = null), G4(i));
}
function G4(e) {
  let t,
    n = 1;
  do {
    let r = e,
      i;
    e = null;
    let s = null;
    for (t = 0; r;) {
      t++;
      let a = r,
        o = 0;
      for (let u = 0; u < n && (o++, (a = a.nextZ), !!a); u++);
      let l = n;
      for (; o > 0 || (l > 0 && a);)
        (o !== 0 && (l === 0 || !a || r.z <= a.z) ? ((i = r), (r = r.nextZ), o--) : ((i = a), (a = a.nextZ), l--),
          s ? (s.nextZ = i) : (e = i),
          (i.prevZ = s),
          (s = i));
      r = a;
    }
    ((s.nextZ = null), (n *= 2));
  } while (t > 1);
  return e;
}
function Kv(e, t, n, r, i) {
  return (
    (e = ((e - n) * i) | 0),
    (t = ((t - r) * i) | 0),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    e | (t << 1)
  );
}
function q4(e) {
  let t = e,
    n = e;
  do ((t.x < n.x || (t.x === n.x && t.y < n.y)) && (n = t), (t = t.next));
  while (t !== e);
  return n;
}
function __(e, t, n, r, i, s, a, o) {
  return (i - a) * (t - o) >= (e - a) * (s - o) && (e - a) * (r - o) >= (n - a) * (t - o) && (n - a) * (s - o) >= (i - a) * (r - o);
}
function fp(e, t, n, r, i, s, a, o) {
  return !(e === a && t === o) && __(e, t, n, r, i, s, a, o);
}
function V4(e, t) {
  return (
    e.next.i !== t.i &&
    e.prev.i !== t.i &&
    !H4(e, t) &&
    ((dp(e, t) && dp(t, e) && X4(e, t) && (dr(e.prev, e, t.prev) || dr(e, t.prev, t))) ||
      (Sc(e, t) && dr(e.prev, e, e.next) > 0 && dr(t.prev, t, t.next) > 0))
  );
}
function dr(e, t, n) {
  return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function Sc(e, t) {
  return e.x === t.x && e.y === t.y;
}
function y_(e, t, n, r) {
  const i = Xd(dr(e, t, n)),
    s = Xd(dr(e, t, r)),
    a = Xd(dr(n, r, e)),
    o = Xd(dr(n, r, t));
  return !!((i !== s && a !== o) || (i === 0 && Hd(e, n, t)) || (s === 0 && Hd(e, r, t)) || (a === 0 && Hd(n, e, r)) || (o === 0 && Hd(n, t, r)));
}
function Hd(e, t, n) {
  return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function Xd(e) {
  return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function H4(e, t) {
  let n = e;
  do {
    if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && y_(n, n.next, e, t)) return !0;
    n = n.next;
  } while (n !== e);
  return !1;
}
function dp(e, t) {
  return dr(e.prev, e, e.next) < 0 ? dr(e, t, e.next) >= 0 && dr(e, e.prev, t) >= 0 : dr(e, t, e.prev) < 0 || dr(e, e.next, t) < 0;
}
function X4(e, t) {
  let n = e,
    r = !1;
  const i = (e.x + t.x) / 2,
    s = (e.y + t.y) / 2;
  do (n.y > s != n.next.y > s && n.next.y !== n.y && i < ((n.next.x - n.x) * (s - n.y)) / (n.next.y - n.y) + n.x && (r = !r), (n = n.next));
  while (n !== e);
  return r;
}
function x_(e, t) {
  const n = e1(e.i, e.x, e.y),
    r = e1(t.i, t.x, t.y),
    i = e.next,
    s = t.prev;
  return ((e.next = t), (t.prev = e), (n.next = i), (i.prev = n), (r.next = n), (n.prev = r), (s.next = r), (r.prev = s), r);
}
function S_(e, t, n, r) {
  const i = e1(e, t, n);
  return (r ? ((i.next = r.next), (i.prev = r), (r.next.prev = i), (r.next = i)) : ((i.prev = i), (i.next = i)), i);
}
function hp(e) {
  ((e.next.prev = e.prev), (e.prev.next = e.next), e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ));
}
function e1(e, t, n) {
  return { i: e, x: t, y: n, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: !1 };
}
function W4(e, t, n, r) {
  let i = 0;
  for (let s = t, a = n - r; s < n; s += r) ((i += (e[a] - e[s]) * (e[s + 1] + e[a + 1])), (a = s));
  return i;
}
var $4 = class {
    static triangulate(e, t, n = 2) {
      return L4(e, t, n);
    }
  },
  t1 = class DS {
    static area(t) {
      const n = t.length;
      let r = 0;
      for (let i = n - 1, s = 0; s < n; i = s++) r += t[i].x * t[s].y - t[s].x * t[i].y;
      return r * 0.5;
    }
    static isClockWise(t) {
      return DS.area(t) < 0;
    }
    static triangulateShape(t, n) {
      const r = [],
        i = [],
        s = [];
      (E_(t), w_(r, t));
      let a = t.length;
      n.forEach(E_);
      for (let l = 0; l < n.length; l++) (i.push(a), (a += n[l].length), w_(r, n[l]));
      const o = $4.triangulate(r, i);
      for (let l = 0; l < o.length; l += 3) s.push(o.slice(l, l + 3));
      return s;
    }
  };
function E_(e) {
  const t = e.length;
  t > 2 && e[t - 1].equals(e[0]) && e.pop();
}
function w_(e, t) {
  for (let n = 0; n < t.length; n++) (e.push(t[n].x), e.push(t[n].y));
}
var Ws = class NS extends b4 {
    constructor(t = 1, n = 0) {
      const r = (1 + Math.sqrt(5)) / 2,
        i = [-1, r, 0, 1, r, 0, -1, -r, 0, 1, -r, 0, 0, -1, r, 0, 1, r, 0, -1, -r, 0, 1, -r, r, 0, -1, r, 0, 1, -r, 0, -1, -r, 0, 1],
        s = [
          0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8,
          9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
        ];
      (super(i, s, t, n), (this.type = "IcosahedronGeometry"), (this.parameters = { radius: t, detail: n }));
    }
    static fromJSON(t) {
      return new NS(t.radius, t.detail);
    }
  },
  Aa = class OS extends Pn {
    constructor(t = 1, n = 1, r = 1, i = 1) {
      (super(), (this.type = "PlaneGeometry"), (this.parameters = { width: t, height: n, widthSegments: r, heightSegments: i }));
      const s = t / 2,
        a = n / 2,
        o = Math.floor(r),
        l = Math.floor(i),
        u = o + 1,
        f = l + 1,
        p = t / o,
        d = n / l,
        c = [],
        h = [],
        g = [],
        b = [];
      for (let M = 0; M < f; M++) {
        const y = M * d - a;
        for (let m = 0; m < u; m++) {
          const S = m * p - s;
          (h.push(S, -y, 0), g.push(0, 0, 1), b.push(m / o), b.push(1 - M / l));
        }
      }
      for (let M = 0; M < l; M++)
        for (let y = 0; y < o; y++) {
          const m = y + u * M,
            S = y + u * (M + 1),
            C = y + 1 + u * (M + 1),
            E = y + 1 + u * M;
          (c.push(m, S, E), c.push(S, C, E));
        }
      (this.setIndex(c),
        this.setAttribute("position", new Yt(h, 3)),
        this.setAttribute("normal", new Yt(g, 3)),
        this.setAttribute("uv", new Yt(b, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new OS(t.width, t.height, t.widthSegments, t.heightSegments);
    }
  },
  ho = class US extends Pn {
    constructor(t = 0.5, n = 1, r = 32, i = 1, s = 0, a = Math.PI * 2) {
      (super(),
        (this.type = "RingGeometry"),
        (this.parameters = { innerRadius: t, outerRadius: n, thetaSegments: r, phiSegments: i, thetaStart: s, thetaLength: a }),
        (r = Math.max(3, r)),
        (i = Math.max(1, i)));
      const o = [],
        l = [],
        u = [],
        f = [];
      let p = t;
      const d = (n - t) / i,
        c = new Ne(),
        h = new It();
      for (let g = 0; g <= i; g++) {
        for (let b = 0; b <= r; b++) {
          const M = s + (b / r) * a;
          ((c.x = p * Math.cos(M)),
            (c.y = p * Math.sin(M)),
            l.push(c.x, c.y, c.z),
            u.push(0, 0, 1),
            (h.x = (c.x / n + 1) / 2),
            (h.y = (c.y / n + 1) / 2),
            f.push(h.x, h.y));
        }
        p += d;
      }
      for (let g = 0; g < i; g++) {
        const b = g * (r + 1);
        for (let M = 0; M < r; M++) {
          const y = M + b,
            m = y,
            S = y + r + 1,
            C = y + r + 2,
            E = y + 1;
          (o.push(m, S, E), o.push(S, C, E));
        }
      }
      (this.setIndex(o),
        this.setAttribute("position", new Yt(l, 3)),
        this.setAttribute("normal", new Yt(u, 3)),
        this.setAttribute("uv", new Yt(f, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new US(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
    }
  },
  Y4 = class FS extends Pn {
    constructor(t = new b_([new It(0, 0.5), new It(-0.5, -0.5), new It(0.5, -0.5)]), n = 12) {
      (super(), (this.type = "ShapeGeometry"), (this.parameters = { shapes: t, curveSegments: n }));
      const r = [],
        i = [],
        s = [],
        a = [];
      let o = 0,
        l = 0;
      if (Array.isArray(t) === !1) u(t);
      else for (let f = 0; f < t.length; f++) (u(t[f]), this.addGroup(o, l, f), (o += l), (l = 0));
      (this.setIndex(r),
        this.setAttribute("position", new Yt(i, 3)),
        this.setAttribute("normal", new Yt(s, 3)),
        this.setAttribute("uv", new Yt(a, 2)));
      function u(f) {
        const p = i.length / 3,
          d = f.extractPoints(n);
        let c = d.shape;
        const h = d.holes;
        t1.isClockWise(c) === !1 && (c = c.reverse());
        for (let b = 0, M = h.length; b < M; b++) {
          const y = h[b];
          t1.isClockWise(y) === !0 && (h[b] = y.reverse());
        }
        const g = t1.triangulateShape(c, h);
        for (let b = 0, M = h.length; b < M; b++) {
          const y = h[b];
          c = c.concat(y);
        }
        for (let b = 0, M = c.length; b < M; b++) {
          const y = c[b];
          (i.push(y.x, y.y, 0), s.push(0, 0, 1), a.push(y.x, y.y));
        }
        for (let b = 0, M = g.length; b < M; b++) {
          const y = g[b],
            m = y[0] + p,
            S = y[1] + p,
            C = y[2] + p;
          (r.push(m, S, C), (l += 3));
        }
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    toJSON() {
      const t = super.toJSON(),
        n = this.parameters.shapes;
      return Z4(n, t);
    }
    static fromJSON(t, n) {
      const r = [];
      for (let i = 0, s = t.shapes.length; i < s; i++) {
        const a = n[t.shapes[i]];
        r.push(a);
      }
      return new FS(r, t.curveSegments);
    }
  };
function Z4(e, t) {
  if (((t.shapes = []), Array.isArray(e)))
    for (let n = 0, r = e.length; n < r; n++) {
      const i = e[n];
      t.shapes.push(i.uuid);
    }
  else t.shapes.push(e.uuid);
  return t;
}
var _i = class zS extends Pn {
    constructor(t = 1, n = 32, r = 16, i = 0, s = Math.PI * 2, a = 0, o = Math.PI) {
      (super(),
        (this.type = "SphereGeometry"),
        (this.parameters = { radius: t, widthSegments: n, heightSegments: r, phiStart: i, phiLength: s, thetaStart: a, thetaLength: o }),
        (n = Math.max(3, Math.floor(n))),
        (r = Math.max(2, Math.floor(r))));
      const l = Math.min(a + o, Math.PI);
      let u = 0;
      const f = [],
        p = new Ne(),
        d = new Ne(),
        c = [],
        h = [],
        g = [],
        b = [];
      for (let M = 0; M <= r; M++) {
        const y = [],
          m = M / r,
          S = a + m * o,
          C = t * Math.cos(S),
          E = Math.sqrt(t * t - C * C);
        let A = 0;
        M === 0 && a === 0 ? (A = 0.5 / n) : M === r && l === Math.PI && (A = -0.5 / n);
        for (let D = 0; D <= n; D++) {
          const v = D / n,
            L = i + v * s;
          ((p.x = -E * Math.cos(L)),
            (p.y = C),
            (p.z = E * Math.sin(L)),
            h.push(p.x, p.y, p.z),
            d.copy(p).normalize(),
            g.push(d.x, d.y, d.z),
            b.push(v + A, 1 - m),
            y.push(u++));
        }
        f.push(y);
      }
      for (let M = 0; M < r; M++)
        for (let y = 0; y < n; y++) {
          const m = f[M][y + 1],
            S = f[M][y],
            C = f[M + 1][y],
            E = f[M + 1][y + 1];
          ((M !== 0 || a > 0) && c.push(m, S, E), (M !== r - 1 || l < Math.PI) && c.push(S, C, E));
        }
      (this.setIndex(c),
        this.setAttribute("position", new Yt(h, 3)),
        this.setAttribute("normal", new Yt(g, 3)),
        this.setAttribute("uv", new Yt(b, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new zS(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
    }
  },
  Qo = class BS extends Pn {
    constructor(t = 1, n = 0.4, r = 12, i = 48, s = Math.PI * 2, a = 0, o = Math.PI * 2) {
      (super(),
        (this.type = "TorusGeometry"),
        (this.parameters = { radius: t, tube: n, radialSegments: r, tubularSegments: i, arc: s, thetaStart: a, thetaLength: o }),
        (r = Math.floor(r)),
        (i = Math.floor(i)));
      const l = [],
        u = [],
        f = [],
        p = [],
        d = new Ne(),
        c = new Ne(),
        h = new Ne();
      for (let g = 0; g <= r; g++) {
        const b = a + (g / r) * o;
        for (let M = 0; M <= i; M++) {
          const y = (M / i) * s;
          ((c.x = (t + n * Math.cos(b)) * Math.cos(y)),
            (c.y = (t + n * Math.cos(b)) * Math.sin(y)),
            (c.z = n * Math.sin(b)),
            u.push(c.x, c.y, c.z),
            (d.x = t * Math.cos(y)),
            (d.y = t * Math.sin(y)),
            h.subVectors(c, d).normalize(),
            f.push(h.x, h.y, h.z),
            p.push(M / i),
            p.push(g / r));
        }
      }
      for (let g = 1; g <= r; g++)
        for (let b = 1; b <= i; b++) {
          const M = (i + 1) * g + b - 1,
            y = (i + 1) * (g - 1) + b - 1,
            m = (i + 1) * (g - 1) + b,
            S = (i + 1) * g + b;
          (l.push(M, y, S), l.push(y, m, S));
        }
      (this.setIndex(l),
        this.setAttribute("position", new Yt(u, 3)),
        this.setAttribute("normal", new Yt(f, 3)),
        this.setAttribute("uv", new Yt(p, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new BS(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc, t.thetaStart, t.thetaLength);
    }
  },
  A_ = class kS extends Pn {
    constructor(t = new Jv(new Ne(-1, -1, 0), new Ne(-1, 1, 0), new Ne(1, 1, 0)), n = 64, r = 1, i = 8, s = !1) {
      (super(), (this.type = "TubeGeometry"), (this.parameters = { path: t, tubularSegments: n, radius: r, radialSegments: i, closed: s }));
      const a = t.computeFrenetFrames(n, s);
      ((this.tangents = a.tangents), (this.normals = a.normals), (this.binormals = a.binormals));
      const o = new Ne(),
        l = new Ne(),
        u = new It();
      let f = new Ne();
      const p = [],
        d = [],
        c = [],
        h = [];
      (g(),
        this.setIndex(h),
        this.setAttribute("position", new Yt(p, 3)),
        this.setAttribute("normal", new Yt(d, 3)),
        this.setAttribute("uv", new Yt(c, 2)));
      function g() {
        for (let m = 0; m < n; m++) b(m);
        (b(s === !1 ? n : 0), y(), M());
      }
      function b(m) {
        f = t.getPointAt(m / n, f);
        const S = a.normals[m],
          C = a.binormals[m];
        for (let E = 0; E <= i; E++) {
          const A = (E / i) * Math.PI * 2,
            D = Math.sin(A),
            v = -Math.cos(A);
          ((l.x = v * S.x + D * C.x),
            (l.y = v * S.y + D * C.y),
            (l.z = v * S.z + D * C.z),
            l.normalize(),
            d.push(l.x, l.y, l.z),
            (o.x = f.x + r * l.x),
            (o.y = f.y + r * l.y),
            (o.z = f.z + r * l.z),
            p.push(o.x, o.y, o.z));
        }
      }
      function M() {
        for (let m = 1; m <= n; m++)
          for (let S = 1; S <= i; S++) {
            const C = (i + 1) * (m - 1) + (S - 1),
              E = (i + 1) * m + (S - 1),
              A = (i + 1) * m + S,
              D = (i + 1) * (m - 1) + S;
            (h.push(C, E, D), h.push(E, A, D));
          }
      }
      function y() {
        for (let m = 0; m <= n; m++) for (let S = 0; S <= i; S++) ((u.x = m / n), (u.y = S / i), c.push(u.x, u.y));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    toJSON() {
      const t = super.toJSON();
      return ((t.path = this.parameters.path.toJSON()), t);
    }
    static fromJSON(t) {
      return new kS(new Qv[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
    }
  };
function Ec(e) {
  const t = {};
  for (const n in e) {
    t[n] = {};
    for (const r in e[n]) {
      const i = e[n][r];
      if (T_(i))
        i.isRenderTargetTexture
          ? (Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), (t[n][r] = null))
          : (t[n][r] = i.clone());
      else if (Array.isArray(i))
        if (T_(i[0])) {
          const s = [];
          for (let a = 0, o = i.length; a < o; a++) s[a] = i[a].clone();
          t[n][r] = s;
        } else t[n][r] = i.slice();
      else t[n][r] = i;
    }
  }
  return t;
}
function Ai(e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = Ec(e[n]);
    for (const i in r) t[i] = r[i];
  }
  return t;
}
function T_(e) {
  return e && (e.isColor || e.isMatrix3 || e.isMatrix4 || e.isVector2 || e.isVector3 || e.isVector4 || e.isTexture || e.isQuaternion);
}
function J4(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) t.push(e[n].clone());
  return t;
}
function P_(e) {
  const t = e.getRenderTarget();
  return t === null ? e.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : wn.workingColorSpace;
}
var Q4 = { clone: Ec, merge: Ai },
  K4 = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  eP = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  Ta = class extends Xo {
    constructor(e) {
      (super(),
        (this.isShaderMaterial = !0),
        (this.type = "ShaderMaterial"),
        (this.defines = {}),
        (this.uniforms = {}),
        (this.uniformsGroups = []),
        (this.vertexShader = K4),
        (this.fragmentShader = eP),
        (this.linewidth = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.fog = !1),
        (this.lights = !1),
        (this.clipping = !1),
        (this.forceSinglePass = !0),
        (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
        (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
        (this.index0AttributeName = void 0),
        (this.uniformsNeedUpdate = !1),
        (this.glslVersion = null),
        e !== void 0 && this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.fragmentShader = e.fragmentShader),
        (this.vertexShader = e.vertexShader),
        (this.uniforms = Ec(e.uniforms)),
        (this.uniformsGroups = J4(e.uniformsGroups)),
        (this.defines = Object.assign({}, e.defines)),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.fog = e.fog),
        (this.lights = e.lights),
        (this.clipping = e.clipping),
        (this.extensions = Object.assign({}, e.extensions)),
        (this.glslVersion = e.glslVersion),
        (this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues)),
        (this.index0AttributeName = e.index0AttributeName),
        (this.uniformsNeedUpdate = e.uniformsNeedUpdate),
        this
      );
    }
    toJSON(e) {
      const t = super.toJSON(e);
      ((t.glslVersion = this.glslVersion), (t.uniforms = {}));
      for (const r in this.uniforms) {
        const s = this.uniforms[r].value;
        s && s.isTexture
          ? (t.uniforms[r] = { type: "t", value: s.toJSON(e).uuid })
          : s && s.isColor
            ? (t.uniforms[r] = { type: "c", value: s.getHex() })
            : s && s.isVector2
              ? (t.uniforms[r] = { type: "v2", value: s.toArray() })
              : s && s.isVector3
                ? (t.uniforms[r] = { type: "v3", value: s.toArray() })
                : s && s.isVector4
                  ? (t.uniforms[r] = { type: "v4", value: s.toArray() })
                  : s && s.isMatrix3
                    ? (t.uniforms[r] = { type: "m3", value: s.toArray() })
                    : s && s.isMatrix4
                      ? (t.uniforms[r] = { type: "m4", value: s.toArray() })
                      : (t.uniforms[r] = { value: s });
      }
      (Object.keys(this.defines).length > 0 && (t.defines = this.defines),
        (t.vertexShader = this.vertexShader),
        (t.fragmentShader = this.fragmentShader),
        (t.lights = this.lights),
        (t.clipping = this.clipping));
      const n = {};
      for (const r in this.extensions) this.extensions[r] === !0 && (n[r] = !0);
      return (Object.keys(n).length > 0 && (t.extensions = n), t);
    }
    fromJSON(e, t) {
      if ((super.fromJSON(e, t), e.uniforms !== void 0))
        for (const n in e.uniforms) {
          const r = e.uniforms[n];
          switch (((this.uniforms[n] = {}), r.type)) {
            case "t":
              this.uniforms[n].value = t[r.value] || null;
              break;
            case "c":
              this.uniforms[n].value = new rn().setHex(r.value);
              break;
            case "v2":
              this.uniforms[n].value = new It().fromArray(r.value);
              break;
            case "v3":
              this.uniforms[n].value = new Ne().fromArray(r.value);
              break;
            case "v4":
              this.uniforms[n].value = new er().fromArray(r.value);
              break;
            case "m3":
              this.uniforms[n].value = new vn().fromArray(r.value);
              break;
            case "m4":
              this.uniforms[n].value = new dn().fromArray(r.value);
              break;
            default:
              this.uniforms[n].value = r.value;
          }
        }
      if (
        (e.defines !== void 0 && (this.defines = e.defines),
        e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader),
        e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader),
        e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion),
        e.extensions !== void 0)
      )
        for (const n in e.extensions) this.extensions[n] = e.extensions[n];
      return (e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this);
    }
  },
  tP = class extends Ta {
    constructor(e) {
      (super(e), (this.isRawShaderMaterial = !0), (this.type = "RawShaderMaterial"));
    }
  },
  $s = class extends Xo {
    constructor(e) {
      (super(),
        (this.isMeshToonMaterial = !0),
        (this.defines = { TOON: "" }),
        (this.type = "MeshToonMaterial"),
        (this.color = new rn(16777215)),
        (this.map = null),
        (this.gradientMap = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new rn(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = uv),
        (this.normalScale = new It(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.alphaMap = null),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.gradientMap = e.gradientMap),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.alphaMap = e.alphaMap),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  nP = class extends Xo {
    constructor(e) {
      (super(),
        (this.isMeshDepthMaterial = !0),
        (this.type = "MeshDepthMaterial"),
        (this.depthPacking = fT),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.depthPacking = e.depthPacking),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        this
      );
    }
  },
  rP = class extends Xo {
    constructor(e) {
      (super(),
        (this.isMeshDistanceMaterial = !0),
        (this.type = "MeshDistanceMaterial"),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        this
      );
    }
  };
function wc(e, t) {
  return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function Wd(e) {
  return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
var mp = class {
    constructor(e, t, n, r) {
      ((this.parameterPositions = e),
        (this._cachedIndex = 0),
        (this.resultBuffer = r !== void 0 ? r : new t.constructor(n)),
        (this.sampleValues = t),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {}));
    }
    evaluate(e) {
      const t = this.parameterPositions;
      let n = this._cachedIndex,
        r = t[n],
        i = t[n - 1];
      n: {
        e: {
          let s;
          t: {
            r: if (!(e < r)) {
              for (let a = n + 2; ;) {
                if (r === void 0) {
                  if (e < i) break r;
                  return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                }
                if (n === a) break;
                if (((i = r), (r = t[++n]), e < r)) break e;
              }
              s = t.length;
              break t;
            }
            if (!(e >= i)) {
              const a = t[1];
              e < a && ((n = 2), (i = a));
              for (let o = n - 2; ;) {
                if (i === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === o) break;
                if (((r = i), (i = t[--n - 1]), e >= i)) break e;
              }
              ((s = n), (n = 0));
              break t;
            }
            break n;
          }
          for (; n < s;) {
            const a = (n + s) >>> 1;
            e < t[a] ? (s = a) : (n = a + 1);
          }
          if (((r = t[n]), (i = t[n - 1]), i === void 0)) return ((this._cachedIndex = 0), this.copySampleValue_(0));
          if (r === void 0) return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
        }
        ((this._cachedIndex = n), this.intervalChanged_(n, i, r));
      }
      return this.interpolate_(n, i, e, r);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      const t = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        i = e * r;
      for (let s = 0; s !== r; ++s) t[s] = n[i + s];
      return t;
    }
    interpolate_() {
      throw new Error("THREE.Interpolant: Call to abstract method.");
    }
    intervalChanged_() {}
  },
  iP = class extends mp {
    constructor(e, t, n, r) {
      (super(e, t, n, r),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: p2, endingEnd: p2 }));
    }
    intervalChanged_(e, t, n) {
      const r = this.parameterPositions;
      let i = e - 2,
        s = e + 1,
        a = r[i],
        o = r[s];
      if (a === void 0)
        switch (this.getSettings_().endingStart) {
          case f2:
            ((i = e), (a = 2 * t - n));
            break;
          case d2:
            ((i = r.length - 2), (a = t + r[i] - r[i + 1]));
            break;
          default:
            ((i = e), (a = n));
        }
      if (o === void 0)
        switch (this.getSettings_().endingEnd) {
          case f2:
            ((s = e), (o = 2 * n - t));
            break;
          case d2:
            ((s = 1), (o = n + r[1] - r[0]));
            break;
          default:
            ((s = e - 1), (o = t));
        }
      const l = (n - t) * 0.5,
        u = this.valueSize;
      ((this._weightPrev = l / (t - a)), (this._weightNext = l / (o - n)), (this._offsetPrev = i * u), (this._offsetNext = s * u));
    }
    interpolate_(e, t, n, r) {
      const i = this.resultBuffer,
        s = this.sampleValues,
        a = this.valueSize,
        o = e * a,
        l = o - a,
        u = this._offsetPrev,
        f = this._offsetNext,
        p = this._weightPrev,
        d = this._weightNext,
        c = (n - t) / (r - t),
        h = c * c,
        g = h * c,
        b = -p * g + 2 * p * h - p * c,
        M = (1 + p) * g + (-1.5 - 2 * p) * h + (-0.5 + p) * c + 1,
        y = (-1 - d) * g + (1.5 + d) * h + 0.5 * c,
        m = d * g - d * h;
      for (let S = 0; S !== a; ++S) i[S] = b * s[u + S] + M * s[l + S] + y * s[o + S] + m * s[f + S];
      return i;
    }
  },
  sP = class extends mp {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e, t, n, r) {
      const i = this.resultBuffer,
        s = this.sampleValues,
        a = this.valueSize,
        o = e * a,
        l = o - a,
        u = (n - t) / (r - t),
        f = 1 - u;
      for (let p = 0; p !== a; ++p) i[p] = s[l + p] * f + s[o + p] * u;
      return i;
    }
  },
  aP = class extends mp {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  },
  oP = class extends mp {
    interpolate_(e, t, n, r) {
      const i = this.resultBuffer,
        s = this.sampleValues,
        a = this.valueSize,
        o = e * a,
        l = o - a,
        u = this.inTangents,
        f = this.outTangents;
      if (!u || !f) {
        const c = (n - t) / (r - t),
          h = 1 - c;
        for (let g = 0; g !== a; ++g) i[g] = s[l + g] * h + s[o + g] * c;
        return i;
      }
      const p = a * 2,
        d = e - 1;
      for (let c = 0; c !== a; ++c) {
        const h = s[l + c],
          g = s[o + c],
          b = d * p + c * 2,
          M = f[b],
          y = f[b + 1],
          m = e * p + c * 2,
          S = u[m],
          C = u[m + 1],
          E = cP(n, t, M, S, r);
        i[c] = R_(E, h, y, C, g);
      }
      return i;
    }
  };
function R_(e, t, n, r, i) {
  const s = 1 - e;
  return s * s * s * t + 3 * s * s * e * n + 3 * s * e * e * r + e * e * e * i;
}
function lP(e, t, n, r, i) {
  const s = 1 - e;
  return 3 * s * s * (n - t) + 6 * s * e * (r - n) + 3 * e * e * (i - r);
}
function cP(e, t, n, r, i) {
  let s = (e - t) / (i - t);
  for (let a = 0; a < 8; a++) {
    const o = R_(s, t, n, r, i) - e;
    if (Math.abs(o) < 1e-10) break;
    const l = lP(s, t, n, r, i);
    if (Math.abs(l) < 1e-10) break;
    s = Math.max(0, Math.min(1, s - o / l));
  }
  return s;
}
var Ys = class {
  constructor(e, t, n, r) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    ((this.name = e),
      (this.times = wc(t, this.TimeBufferType)),
      (this.values = wc(n, this.ValueBufferType)),
      this.setInterpolation(r || this.DefaultInterpolation));
  }
  static toJSON(e) {
    const t = e.constructor;
    let n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: wc(e.times, Array), values: wc(e.values, Array) };
      const r = e.getInterpolation();
      (r !== e.DefaultInterpolation && (n.interpolation = r),
        Wd(e.settings) && (n.settings = { inTangents: wc(e.settings.inTangents, Array), outTangents: wc(e.settings.outTangents, Array) }));
    }
    return ((n.type = e.ValueTypeName), n);
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new aP(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new sP(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new iP(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    const t = new oP(this.times, this.values, this.getValueSize(), e);
    return (this.settings && ((t.inTangents = this.settings.inTangents), (t.outTangents = this.settings.outTangents)), t);
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case ad:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case lv:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case cv:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case u2:
        t = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (t === void 0) {
      const n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(n);
      return (Kt("KeyframeTrack:", n), this);
    }
    return ((this.createInterpolant = t), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return ad;
      case this.InterpolantFactoryMethodLinear:
        return lv;
      case this.InterpolantFactoryMethodSmooth:
        return cv;
      case this.InterpolantFactoryMethodBezier:
        return u2;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      const t = this.times;
      for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
      Wd(this.settings) && (C_(this.settings.inTangents, e), C_(this.settings.outTangents, e));
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      const t = this.times;
      for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
      Wd(this.settings) && (L_(this.settings.inTangents, e), L_(this.settings.outTangents, e));
    }
    return this;
  }
  trim(e, t) {
    const n = this.times,
      r = n.length;
    let i = 0,
      s = r - 1;
    for (; i !== r && n[i] < e;) ++i;
    for (; s !== -1 && n[s] > t;) --s;
    if ((++s, i !== 0 || s !== r)) {
      i >= s && ((s = Math.max(s, 1)), (i = s - 1));
      const a = this.getValueSize();
      ((this.times = n.slice(i, s)), (this.values = this.values.slice(i * a, s * a)));
    }
    return this;
  }
  validate() {
    let e = !0;
    const t = this.getValueSize();
    t - Math.floor(t) !== 0 && (cn("KeyframeTrack: Invalid value size in track.", this), (e = !1));
    const n = this.times,
      r = this.values,
      i = n.length;
    i === 0 && (cn("KeyframeTrack: Track is empty.", this), (e = !1));
    let s = null;
    for (let a = 0; a !== i; a++) {
      const o = n[a];
      if (typeof o == "number" && isNaN(o)) {
        (cn("KeyframeTrack: Time is not a valid number.", this, a, o), (e = !1));
        break;
      }
      if (s !== null && s > o) {
        (cn("KeyframeTrack: Out of order keys.", this, a, o, s), (e = !1));
        break;
      }
      s = o;
    }
    if (r !== void 0 && yT(r))
      for (let a = 0, o = r.length; a !== o; ++a) {
        const l = r[a];
        if (isNaN(l)) {
          (cn("KeyframeTrack: Value is not a valid number.", this, a, l), (e = !1));
          break;
        }
      }
    return e;
  }
  optimize() {
    const e = this.times.slice(),
      t = this.values.slice(),
      n = this.getValueSize(),
      r = this.getInterpolation() === cv,
      i = e.length - 1;
    let s = 1;
    for (let a = 1; a < i; ++a) {
      let o = !1;
      const l = e[a],
        u = e[a + 1];
      if (l !== u && (a !== 1 || l !== e[0]))
        if (r) o = !0;
        else {
          const f = a * n,
            p = f - n,
            d = f + n;
          for (let c = 0; c !== n; ++c) {
            const h = t[f + c];
            if (h !== t[p + c] || h !== t[d + c]) {
              o = !0;
              break;
            }
          }
        }
      if (o) {
        if (a !== s) {
          e[s] = e[a];
          const f = a * n,
            p = s * n;
          for (let d = 0; d !== n; ++d) t[p + d] = t[f + d];
        }
        ++s;
      }
    }
    if (i > 0) {
      e[s] = e[i];
      for (let a = i * n, o = s * n, l = 0; l !== n; ++l) t[o + l] = t[a + l];
      ++s;
    }
    return (s !== e.length ? ((this.times = e.slice(0, s)), (this.values = t.slice(0, s * n))) : ((this.times = e), (this.values = t)), this);
  }
  clone() {
    const e = this.times.slice(),
      t = this.values.slice(),
      n = this.constructor,
      r = new n(this.name, e, t);
    return (
      (r.createInterpolant = this.createInterpolant),
      Wd(this.settings) && (r.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }),
      r
    );
  }
};
function C_(e, t) {
  for (let n = 0, r = e.length; n !== r; n += 2) e[n] += t;
}
function L_(e, t) {
  for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
}
((Ys.prototype.ValueTypeName = ""),
  (Ys.prototype.TimeBufferType = Float32Array),
  (Ys.prototype.ValueBufferType = Float32Array),
  (Ys.prototype.DefaultInterpolation = lv));
var vp = class extends Ys {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
((vp.prototype.ValueTypeName = "bool"),
  (vp.prototype.ValueBufferType = Array),
  (vp.prototype.DefaultInterpolation = ad),
  (vp.prototype.InterpolantFactoryMethodLinear = void 0),
  (vp.prototype.InterpolantFactoryMethodSmooth = void 0));
var uP = class extends Ys {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
uP.prototype.ValueTypeName = "color";
var pP = class extends Ys {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
pP.prototype.ValueTypeName = "number";
var fP = class extends mp {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e, t, n, r) {
      const i = this.resultBuffer,
        s = this.sampleValues,
        a = this.valueSize,
        o = (n - t) / (r - t);
      let l = e * a;
      for (let u = l + a; l !== u; l += 4) Cr.slerpFlat(i, 0, s, l - a, s, l, o);
      return i;
    }
  },
  I_ = class extends Ys {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    InterpolantFactoryMethodLinear(e) {
      return new fP(this.times, this.values, this.getValueSize(), e);
    }
  };
((I_.prototype.ValueTypeName = "quaternion"), (I_.prototype.InterpolantFactoryMethodSmooth = void 0));
var gp = class extends Ys {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
((gp.prototype.ValueTypeName = "string"),
  (gp.prototype.ValueBufferType = Array),
  (gp.prototype.DefaultInterpolation = ad),
  (gp.prototype.InterpolantFactoryMethodLinear = void 0),
  (gp.prototype.InterpolantFactoryMethodSmooth = void 0));
var dP = class extends Ys {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
dP.prototype.ValueTypeName = "vector";
var hP = class {
    constructor(e, t, n) {
      const r = this;
      let i = !1,
        s = 0,
        a = 0,
        o;
      const l = [];
      ((this.onStart = void 0),
        (this.onLoad = e),
        (this.onProgress = t),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (u) {
          (a++, i === !1 && r.onStart !== void 0 && r.onStart(u, s, a), (i = !0));
        }),
        (this.itemEnd = function (u) {
          (s++, r.onProgress !== void 0 && r.onProgress(u, s, a), s === a && ((i = !1), r.onLoad !== void 0 && r.onLoad()));
        }),
        (this.itemError = function (u) {
          r.onError !== void 0 && r.onError(u);
        }),
        (this.resolveURL = function (u) {
          return ((u = u.normalize("NFC")), o ? o(u) : u);
        }),
        (this.setURLModifier = function (u) {
          return ((o = u), this);
        }),
        (this.addHandler = function (u, f) {
          return (l.push(u, f), this);
        }),
        (this.removeHandler = function (u) {
          const f = l.indexOf(u);
          return (f !== -1 && l.splice(f, 2), this);
        }),
        (this.getHandler = function (u) {
          for (let f = 0, p = l.length; f < p; f += 2) {
            const d = l[f],
              c = l[f + 1];
            if ((d.global && (d.lastIndex = 0), d.test(u))) return c;
          }
          return null;
        }),
        (this.abort = function () {
          return (this.abortController.abort(), (this._abortController = null), this);
        }));
    }
    get abortController() {
      return (this._abortController || (this._abortController = new AbortController()), this._abortController);
    }
  },
  mP = new hP(),
  vP = class {
    constructor(e) {
      ((this.manager = e !== void 0 ? e : mP),
        (this.crossOrigin = "anonymous"),
        (this.withCredentials = !1),
        (this.path = ""),
        (this.resourcePath = ""),
        (this.requestHeader = {}),
        (this.priority = "auto"),
        (this.cache = "default"),
        typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    load() {}
    loadAsync(e, t) {
      const n = this;
      return new Promise(function (r, i) {
        n.load(e, r, t, i);
      });
    }
    parse() {}
    setCrossOrigin(e) {
      return ((this.crossOrigin = e), this);
    }
    setWithCredentials(e) {
      return ((this.withCredentials = e), this);
    }
    setPath(e) {
      return ((this.path = e), this);
    }
    setResourcePath(e) {
      return ((this.resourcePath = e), this);
    }
    setRequestHeader(e) {
      return ((this.requestHeader = e), this);
    }
    setPriority(e) {
      return ((this.priority = e), this);
    }
    setCache(e) {
      return ((this.cache = e), this);
    }
    abort() {
      return this;
    }
  };
vP.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var D_ = class extends Fr {
    static registerNode(e) {
      this.prototype._lightNode = e;
    }
    constructor(e, t = 1) {
      (super(), (this.isLight = !0), (this.type = "Light"), (this.color = new rn(e)), (this.intensity = t));
    }
    copy(e, t) {
      return (super.copy(e, t), this.color.copy(e.color), (this.intensity = e.intensity), this);
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return ((t.object.color = this.color.getHex()), (t.object.intensity = this.intensity), t);
    }
  },
  N_ = class extends D_ {
    constructor(e, t, n) {
      (super(e, n),
        (this.isHemisphereLight = !0),
        (this.type = "HemisphereLight"),
        this.position.copy(Fr.DEFAULT_UP),
        this.updateMatrix(),
        (this.groundColor = new rn(t)));
    }
    copy(e, t) {
      return (super.copy(e, t), this.groundColor.copy(e.groundColor), this);
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return ((t.object.groundColor = this.groundColor.getHex()), t);
    }
  },
  n1 = new dn(),
  O_ = new Ne(),
  U_ = new Ne(),
  gP = class {
    constructor(e) {
      ((this.camera = e),
        (this.intensity = 1),
        (this.bias = 0),
        (this.biasNode = null),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new It(512, 512)),
        (this.mapType = Yi),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new dn()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new op()),
        (this._frameExtents = new It(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new er(0, 0, 1, 1)]));
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      const t = this.camera;
      (O_.setFromMatrixPosition(e.matrixWorld),
        t.position.copy(O_),
        U_.setFromMatrixPosition(e.target.matrixWorld),
        t.lookAt(U_),
        t.updateMatrixWorld(),
        this._updateMatrix(t, this.matrix, this._frustum));
    }
    _updateMatrix(e, t, n, r) {
      (n1.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(n1, e.coordinateSystem, e.reversedDepth));
      const i = this._frameExtents,
        s = r ? r.z / i.x : 1,
        a = r ? r.w / i.y : 1,
        o = r ? r.x / i.x : 0,
        l = r ? r.y / i.y : 0;
      (e.coordinateSystem === Xu || e.reversedDepth
        ? t.set(0.5 * s, 0, 0, 0.5 * s + o, 0, 0.5 * a, 0, 0.5 * a + l, 0, 0, 1, 0, 0, 0, 0, 1)
        : t.set(0.5 * s, 0, 0, 0.5 * s + o, 0, 0.5 * a, 0, 0.5 * a + l, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        t.multiply(n1));
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
    }
    copy(e) {
      return (
        (this.camera = e.camera.clone()),
        (this.intensity = e.intensity),
        (this.bias = e.bias),
        (this.radius = e.radius),
        (this.autoUpdate = e.autoUpdate),
        (this.needsUpdate = e.needsUpdate),
        (this.normalBias = e.normalBias),
        (this.blurSamples = e.blurSamples),
        this.mapSize.copy(e.mapSize),
        (this.mapType = e.mapType),
        (this.biasNode = e.biasNode),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      const e = {};
      return (
        (e.intensity = this.intensity),
        (e.bias = this.bias),
        (e.normalBias = this.normalBias),
        (e.radius = this.radius),
        (e.blurSamples = this.blurSamples),
        (e.mapSize = this.mapSize.toArray()),
        (e.mapType = this.mapType),
        (e.camera = this.camera.toJSON(!1).object),
        delete e.camera.matrix,
        e
      );
    }
  },
  $d = new Ne(),
  Yd = new Cr(),
  Zs = new Ne(),
  F_ = class extends Fr {
    constructor() {
      (super(),
        (this.isCamera = !0),
        (this.type = "Camera"),
        (this.matrixWorldInverse = new dn()),
        (this.projectionMatrix = new dn()),
        (this.projectionMatrixInverse = new dn()),
        (this.coordinateSystem = Ss),
        (this._reversedDepth = !1));
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.matrixWorldInverse.copy(e.matrixWorldInverse),
        this.projectionMatrix.copy(e.projectionMatrix),
        this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
        (this.coordinateSystem = e.coordinateSystem),
        this
      );
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      (super.updateMatrixWorld(e),
        this.matrixWorld.decompose($d, Yd, Zs),
        Zs.x === 1 && Zs.y === 1 && Zs.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose($d, Yd, Zs.set(1, 1, 1)).invert());
    }
    updateWorldMatrix(e, t, n = !1) {
      (super.updateWorldMatrix(e, t, n),
        this.matrixWorld.decompose($d, Yd, Zs),
        Zs.x === 1 && Zs.y === 1 && Zs.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose($d, Yd, Zs.set(1, 1, 1)).invert());
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  mo = new Ne(),
  z_ = new It(),
  B_ = new It(),
  ds = class extends F_ {
    constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
      (super(),
        (this.isPerspectiveCamera = !0),
        (this.type = "PerspectiveCamera"),
        (this.fov = e),
        (this.zoom = 1),
        (this.near = n),
        (this.far = r),
        (this.focus = 10),
        (this.aspect = t),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.fov = e.fov),
        (this.zoom = e.zoom),
        (this.near = e.near),
        (this.far = e.far),
        (this.focus = e.focus),
        (this.aspect = e.aspect),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        (this.filmGauge = e.filmGauge),
        (this.filmOffset = e.filmOffset),
        this
      );
    }
    setFocalLength(e) {
      const t = (0.5 * this.getFilmHeight()) / e;
      ((this.fov = Wu * 2 * Math.atan(t)), this.updateProjectionMatrix());
    }
    getFocalLength() {
      const e = Math.tan(ic * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / e;
    }
    getEffectiveFOV() {
      return Wu * 2 * Math.atan(Math.tan(ic * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, n) {
      (mo.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        t.set(mo.x, mo.y).multiplyScalar(-e / mo.z),
        mo.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(mo.x, mo.y).multiplyScalar(-e / mo.z));
    }
    getViewSize(e, t) {
      return (this.getViewBounds(e, z_, B_), t.subVectors(B_, z_));
    }
    setViewOffset(e, t, n, r, i, s) {
      ((this.aspect = e / t),
        this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = r),
        (this.view.width = i),
        (this.view.height = s),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      const e = this.near;
      let t = (e * Math.tan(ic * 0.5 * this.fov)) / this.zoom,
        n = 2 * t,
        r = this.aspect * n,
        i = -0.5 * r;
      const s = this.view;
      if (this.view !== null && this.view.enabled) {
        const o = s.fullWidth,
          l = s.fullHeight;
        ((i += (s.offsetX * r) / o), (t -= (s.offsetY * n) / l), (r *= s.width / o), (n *= s.height / l));
      }
      const a = this.filmOffset;
      (a !== 0 && (i += (e * a) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return (
        (t.object.fov = this.fov),
        (t.object.zoom = this.zoom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        (t.object.focus = this.focus),
        (t.object.aspect = this.aspect),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        (t.object.filmGauge = this.filmGauge),
        (t.object.filmOffset = this.filmOffset),
        t
      );
    }
  },
  k_ = class extends F_ {
    constructor(e = -1, t = 1, n = 1, r = -1, i = 0.1, s = 2e3) {
      (super(),
        (this.isOrthographicCamera = !0),
        (this.type = "OrthographicCamera"),
        (this.zoom = 1),
        (this.view = null),
        (this.left = e),
        (this.right = t),
        (this.top = n),
        (this.bottom = r),
        (this.near = i),
        (this.far = s),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.left = e.left),
        (this.right = e.right),
        (this.top = e.top),
        (this.bottom = e.bottom),
        (this.near = e.near),
        (this.far = e.far),
        (this.zoom = e.zoom),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        this
      );
    }
    setViewOffset(e, t, n, r, i, s) {
      (this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = r),
        (this.view.width = i),
        (this.view.height = s),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      const e = (this.right - this.left) / (2 * this.zoom),
        t = (this.top - this.bottom) / (2 * this.zoom),
        n = (this.right + this.left) / 2,
        r = (this.top + this.bottom) / 2;
      let i = n - e,
        s = n + e,
        a = r + t,
        o = r - t;
      if (this.view !== null && this.view.enabled) {
        const l = (this.right - this.left) / this.view.fullWidth / this.zoom,
          u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        ((i += l * this.view.offsetX), (s = i + l * this.view.width), (a -= u * this.view.offsetY), (o = a - u * this.view.height));
      }
      (this.projectionMatrix.makeOrthographic(i, s, a, o, this.near, this.far, this.coordinateSystem, this.reversedDepth),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return (
        (t.object.zoom = this.zoom),
        (t.object.left = this.left),
        (t.object.right = this.right),
        (t.object.top = this.top),
        (t.object.bottom = this.bottom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        t
      );
    }
  },
  bP = class extends gP {
    constructor() {
      (super(new k_(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
    }
  },
  j_ = class extends D_ {
    constructor(e, t) {
      (super(e, t),
        (this.isDirectionalLight = !0),
        (this.type = "DirectionalLight"),
        this.position.copy(Fr.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new Fr()),
        (this.shadow = new bP()));
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(e) {
      return (super.copy(e), (this.target = e.target.clone()), (this.shadow = e.shadow.clone()), this);
    }
    toJSON(e) {
      const t = super.toJSON(e);
      return ((t.object.shadow = this.shadow.toJSON()), (t.object.target = this.target.uuid), t);
    }
  },
  MP = class extends Pn {
    constructor() {
      (super(), (this.isInstancedBufferGeometry = !0), (this.type = "InstancedBufferGeometry"), (this.instanceCount = 1 / 0));
    }
    copy(e) {
      return (super.copy(e), (this.instanceCount = e.instanceCount), this);
    }
    toJSON() {
      const e = super.toJSON();
      return ((e.instanceCount = this.instanceCount), (e.isInstancedBufferGeometry = !0), e);
    }
  },
  Ac = -90,
  Tc = 1,
  r1 = class extends Fr {
    constructor(e, t, n) {
      (super(), (this.type = "CubeCamera"), (this.renderTarget = n), (this.coordinateSystem = null), (this.activeMipmapLevel = 0));
      const r = new ds(Ac, Tc, e, t);
      ((r.layers = this.layers), this.add(r));
      const i = new ds(Ac, Tc, e, t);
      ((i.layers = this.layers), this.add(i));
      const s = new ds(Ac, Tc, e, t);
      ((s.layers = this.layers), this.add(s));
      const a = new ds(Ac, Tc, e, t);
      ((a.layers = this.layers), this.add(a));
      const o = new ds(Ac, Tc, e, t);
      ((o.layers = this.layers), this.add(o));
      const l = new ds(Ac, Tc, e, t);
      ((l.layers = this.layers), this.add(l));
    }
    updateCoordinateSystem() {
      const e = this.coordinateSystem,
        t = this.children.concat(),
        [n, r, i, s, a, o] = t;
      for (const l of t) this.remove(l);
      if (e === Ss)
        (n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          r.up.set(0, 1, 0),
          r.lookAt(-1, 0, 0),
          i.up.set(0, 0, -1),
          i.lookAt(0, 1, 0),
          s.up.set(0, 0, 1),
          s.lookAt(0, -1, 0),
          a.up.set(0, 1, 0),
          a.lookAt(0, 0, 1),
          o.up.set(0, 1, 0),
          o.lookAt(0, 0, -1));
      else if (e === Xu)
        (n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          r.up.set(0, -1, 0),
          r.lookAt(1, 0, 0),
          i.up.set(0, 0, 1),
          i.lookAt(0, 1, 0),
          s.up.set(0, 0, -1),
          s.lookAt(0, -1, 0),
          a.up.set(0, -1, 0),
          a.lookAt(0, 0, 1),
          o.up.set(0, -1, 0),
          o.lookAt(0, 0, -1));
      else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
      for (const l of t) (this.add(l), l.updateMatrixWorld());
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      const { renderTarget: n, activeMipmapLevel: r } = this;
      this.coordinateSystem !== e.coordinateSystem && ((this.coordinateSystem = e.coordinateSystem), this.updateCoordinateSystem());
      const [i, s, a, o, l, u] = this.children,
        f = e.getRenderTarget(),
        p = e.getActiveCubeFace(),
        d = e.getActiveMipmapLevel(),
        c = e.xr.enabled;
      e.xr.enabled = !1;
      const h = n.texture.mipmapsAutoUpdate;
      n.texture.mipmapsAutoUpdate = !1;
      let g = !1;
      (e.isWebGLRenderer === !0 ? (g = e.state.buffers.depth.getReversed()) : (g = e.reversedDepthBuffer),
        e.setRenderTarget(n, 0, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, i),
        e.setRenderTarget(n, 1, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, s),
        e.setRenderTarget(n, 2, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, a),
        e.setRenderTarget(n, 3, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, o),
        e.setRenderTarget(n, 4, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, l),
        (n.texture.mipmapsAutoUpdate = h),
        e.setRenderTarget(n, 5, r),
        g && e.autoClear === !1 && e.clearDepth(),
        e.render(t, u),
        e.setRenderTarget(f, p, d),
        (e.xr.enabled = c),
        (n.texture.needsPMREMUpdate = !0));
    }
  },
  _P = class extends ds {
    constructor(e = []) {
      (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = e), (this.perCameraFrustumCulled = !1));
    }
  },
  i1 = "\\[\\]\\.:\\/",
  yP = new RegExp("[" + i1 + "]", "g"),
  s1 = "[^" + i1 + "]",
  xP = "[^" + i1.replace("\\.", "") + "]",
  SP = /((?:WC+[\/:])*)/.source.replace("WC", s1),
  EP = /(WCOD+)?/.source.replace("WCOD", xP),
  wP = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", s1),
  AP = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", s1),
  TP = new RegExp("^" + SP + EP + wP + AP + "$"),
  PP = ["material", "materials", "bones", "map"],
  RP = class {
    constructor(e, t, n) {
      const r = n || Mr.parseTrackName(t);
      ((this._targetGroup = e), (this._bindings = e.subscribe_(t, r)));
    }
    getValue(e, t) {
      this.bind();
      const n = this._targetGroup.nCachedObjects_,
        r = this._bindings[n];
      r !== void 0 && r.getValue(e, t);
    }
    setValue(e, t) {
      const n = this._bindings;
      for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
    }
    bind() {
      const e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
    }
    unbind() {
      const e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
    }
  },
  Mr = class Zc {
    constructor(t, n, r) {
      ((this.path = n),
        (this.parsedPath = r || Zc.parseTrackName(n)),
        (this.node = Zc.findNode(t, this.parsedPath.nodeName)),
        (this.rootNode = t),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
    static create(t, n, r) {
      return t && t.isAnimationObjectGroup ? new Zc.Composite(t, n, r) : new Zc(t, n, r);
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, "_").replace(yP, "");
    }
    static parseTrackName(t) {
      const n = TP.exec(t);
      if (n === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + t);
      const r = { nodeName: n[2], objectName: n[3], objectIndex: n[4], propertyName: n[5], propertyIndex: n[6] },
        i = r.nodeName && r.nodeName.lastIndexOf(".");
      if (i !== void 0 && i !== -1) {
        const s = r.nodeName.substring(i + 1);
        PP.indexOf(s) !== -1 && ((r.nodeName = r.nodeName.substring(0, i)), (r.objectName = s));
      }
      if (r.propertyName === null || r.propertyName.length === 0)
        throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + t);
      return r;
    }
    static findNode(t, n) {
      if (n === void 0 || n === "" || n === "." || n === -1 || n === t.name || n === t.uuid) return t;
      if (t.skeleton) {
        const r = t.skeleton.getBoneByName(n);
        if (r !== void 0) return r;
      }
      if (t.children) {
        const r = function (s) {
            for (let a = 0; a < s.length; a++) {
              const o = s[a];
              if (o.name === n || o.uuid === n) return o;
              const l = r(o.children);
              if (l) return l;
            }
            return null;
          },
          i = r(t.children);
        if (i) return i;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, n) {
      t[n] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, n) {
      const r = this.resolvedProperty;
      for (let i = 0, s = r.length; i !== s; ++i) t[n++] = r[i];
    }
    _getValue_arrayElement(t, n) {
      t[n] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, n) {
      this.resolvedProperty.toArray(t, n);
    }
    _setValue_direct(t, n) {
      this.targetObject[this.propertyName] = t[n];
    }
    _setValue_direct_setNeedsUpdate(t, n) {
      ((this.targetObject[this.propertyName] = t[n]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, n) {
      ((this.targetObject[this.propertyName] = t[n]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(t, n) {
      const r = this.resolvedProperty;
      for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
    }
    _setValue_array_setNeedsUpdate(t, n) {
      const r = this.resolvedProperty;
      for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, n) {
      const r = this.resolvedProperty;
      for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, n) {
      this.resolvedProperty[this.propertyIndex] = t[n];
    }
    _setValue_arrayElement_setNeedsUpdate(t, n) {
      ((this.resolvedProperty[this.propertyIndex] = t[n]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, n) {
      ((this.resolvedProperty[this.propertyIndex] = t[n]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(t, n) {
      this.resolvedProperty.fromArray(t, n);
    }
    _setValue_fromArray_setNeedsUpdate(t, n) {
      (this.resolvedProperty.fromArray(t, n), (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, n) {
      (this.resolvedProperty.fromArray(t, n), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(t, n) {
      (this.bind(), this.getValue(t, n));
    }
    _setValue_unbound(t, n) {
      (this.bind(), this.setValue(t, n));
    }
    bind() {
      let t = this.node;
      const n = this.parsedPath,
        r = n.objectName,
        i = n.propertyName;
      let s = n.propertyIndex;
      if (
        (t || ((t = Zc.findNode(this.rootNode, n.nodeName)), (this.node = t)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !t)
      ) {
        Kt("PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (r) {
        let u = n.objectIndex;
        switch (r) {
          case "materials":
            if (!t.material) {
              cn("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!t.material.materials) {
              cn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            t = t.material.materials;
            break;
          case "bones":
            if (!t.skeleton) {
              cn("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            t = t.skeleton.bones;
            for (let f = 0; f < t.length; f++)
              if (t[f].name === u) {
                u = f;
                break;
              }
            break;
          case "map":
            if ("map" in t) {
              t = t.map;
              break;
            }
            if (!t.material) {
              cn("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!t.material.map) {
              cn("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            t = t.material.map;
            break;
          default:
            if (t[r] === void 0) {
              cn("PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            t = t[r];
        }
        if (u !== void 0) {
          if (t[u] === void 0) {
            cn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
            return;
          }
          t = t[u];
        }
      }
      const a = t[i];
      if (a === void 0) {
        const u = n.nodeName;
        cn("PropertyBinding: Trying to update property for track: " + u + "." + i + " but it wasn't found.", t);
        return;
      }
      let o = this.Versioning.None;
      ((this.targetObject = t),
        t.isMaterial === !0 ? (o = this.Versioning.NeedsUpdate) : t.isObject3D === !0 && (o = this.Versioning.MatrixWorldNeedsUpdate));
      let l = this.BindingType.Direct;
      if (s !== void 0) {
        if (i === "morphTargetInfluences") {
          if (!t.geometry) {
            cn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!t.geometry.morphAttributes) {
            cn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          t.morphTargetDictionary[s] !== void 0 && (s = t.morphTargetDictionary[s]);
        }
        ((l = this.BindingType.ArrayElement), (this.resolvedProperty = a), (this.propertyIndex = s));
      } else
        a.fromArray !== void 0 && a.toArray !== void 0
          ? ((l = this.BindingType.HasFromToArray), (this.resolvedProperty = a))
          : Array.isArray(a)
            ? ((l = this.BindingType.EntireArray), (this.resolvedProperty = a))
            : (this.propertyName = i);
      ((this.getValue = this.GetterByBindingType[l]), (this.setValue = this.SetterByBindingTypeAndVersioning[l][o]));
    }
    unbind() {
      ((this.node = null), (this.getValue = this._getValue_unbound), (this.setValue = this._setValue_unbound));
    }
  };
((Mr.Composite = RP),
  (Mr.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }),
  (Mr.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }),
  (Mr.prototype.GetterByBindingType = [
    Mr.prototype._getValue_direct,
    Mr.prototype._getValue_array,
    Mr.prototype._getValue_arrayElement,
    Mr.prototype._getValue_toArray,
  ]),
  (Mr.prototype.SetterByBindingTypeAndVersioning = [
    [Mr.prototype._setValue_direct, Mr.prototype._setValue_direct_setNeedsUpdate, Mr.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
    [Mr.prototype._setValue_array, Mr.prototype._setValue_array_setNeedsUpdate, Mr.prototype._setValue_array_setMatrixWorldNeedsUpdate],
    [
      Mr.prototype._setValue_arrayElement,
      Mr.prototype._setValue_arrayElement_setNeedsUpdate,
      Mr.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [Mr.prototype._setValue_fromArray, Mr.prototype._setValue_fromArray_setNeedsUpdate, Mr.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate],
  ]));
var JF = new Float32Array(1),
  G_ = new dn(),
  CP = class {
    constructor(e, t, n = 0, r = 1 / 0) {
      ((this.ray = new rp(e, t)),
        (this.near = n),
        (this.far = r),
        (this.camera = null),
        (this.layers = new _v()),
        (this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} }));
    }
    set(e, t) {
      this.ray.set(e, t);
    }
    setFromCamera(e, t) {
      t.isPerspectiveCamera
        ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld),
          this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(),
          (this.camera = t))
        : t.isOrthographicCamera
          ? (this.ray.origin.set(e.x, e.y, t.projectionMatrix.elements[14]).unproject(t),
            this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld),
            (this.camera = t))
          : cn("Raycaster: Unsupported camera type: " + t.type);
    }
    setFromXRController(e) {
      return (
        G_.identity().extractRotation(e.matrixWorld),
        this.ray.origin.setFromMatrixPosition(e.matrixWorld),
        this.ray.direction.set(0, 0, -1).applyMatrix4(G_),
        this
      );
    }
    intersectObject(e, t = !0, n = []) {
      return (a1(e, this, n, t), n.sort(q_), n);
    }
    intersectObjects(e, t = !0, n = []) {
      for (let r = 0, i = e.length; r < i; r++) a1(e[r], this, n, t);
      return (n.sort(q_), n);
    }
  };
function q_(e, t) {
  return e.distance - t.distance;
}
function a1(e, t, n, r) {
  let i = !0;
  if ((e.layers.test(t.layers) && e.raycast(t, n) === !1 && (i = !1), i === !0 && r === !0)) {
    const s = e.children;
    for (let a = 0, o = s.length; a < o; a++) a1(s[a], t, n, !0);
  }
}
var V_ = class {
    constructor(e = 1, t = 0, n = 0) {
      ((this.radius = e), (this.phi = t), (this.theta = n));
    }
    set(e, t, n) {
      return ((this.radius = e), (this.phi = t), (this.theta = n), this);
    }
    copy(e) {
      return ((this.radius = e.radius), (this.phi = e.phi), (this.theta = e.theta), this);
    }
    makeSafe() {
      return ((this.phi = pn(this.phi, 1e-6, Math.PI - 1e-6)), this);
    }
    setFromVector3(e) {
      return this.setFromCartesianCoords(e.x, e.y, e.z);
    }
    setFromCartesianCoords(e, t, n) {
      return (
        (this.radius = Math.sqrt(e * e + t * t + n * n)),
        this.radius === 0
          ? ((this.theta = 0), (this.phi = 0))
          : ((this.theta = Math.atan2(e, n)), (this.phi = Math.acos(pn(t / this.radius, -1, 1)))),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  QF = class {
    static {
      this.prototype.isMatrix2 = !0;
    }
    constructor(e, t, n, r) {
      ((this.elements = [1, 0, 0, 1]), e !== void 0 && this.set(e, t, n, r));
    }
    identity() {
      return (this.set(1, 0, 0, 1), this);
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
      return this;
    }
    set(e, t, n, r) {
      const i = this.elements;
      return ((i[0] = e), (i[2] = t), (i[1] = n), (i[3] = r), this);
    }
  },
  H_ = new Ne(),
  Zd = new Ne(),
  Pc = new Ne(),
  Rc = new Ne(),
  o1 = new Ne(),
  LP = new Ne(),
  IP = new Ne(),
  DP = class {
    constructor(e = new Ne(), t = new Ne()) {
      ((this.start = e), (this.end = t));
    }
    set(e, t) {
      return (this.start.copy(e), this.end.copy(t), this);
    }
    copy(e) {
      return (this.start.copy(e.start), this.end.copy(e.end), this);
    }
    getCenter(e) {
      return e.addVectors(this.start, this.end).multiplyScalar(0.5);
    }
    delta(e) {
      return e.subVectors(this.end, this.start);
    }
    distanceSq() {
      return this.start.distanceToSquared(this.end);
    }
    distance() {
      return this.start.distanceTo(this.end);
    }
    at(e, t) {
      return this.delta(t).multiplyScalar(e).add(this.start);
    }
    closestPointToPointParameter(e, t) {
      (H_.subVectors(e, this.start), Zd.subVectors(this.end, this.start));
      const n = Zd.dot(Zd);
      if (n === 0) return 0;
      let i = Zd.dot(H_) / n;
      return (t && (i = pn(i, 0, 1)), i);
    }
    closestPointToPoint(e, t, n) {
      const r = this.closestPointToPointParameter(e, t);
      return this.delta(n).multiplyScalar(r).add(this.start);
    }
    distanceSqToLine3(e, t = LP, n = IP) {
      const r = 10000000000000001e-32;
      let i, s;
      const a = this.start,
        o = e.start,
        l = this.end,
        u = e.end;
      (Pc.subVectors(l, a), Rc.subVectors(u, o), o1.subVectors(a, o));
      const f = Pc.dot(Pc),
        p = Rc.dot(Rc),
        d = Rc.dot(o1);
      if (f <= r && p <= r) return (t.copy(a), n.copy(o), t.distanceToSquared(n));
      if (f <= r) ((i = 0), (s = d / p), (s = pn(s, 0, 1)));
      else {
        const c = Pc.dot(o1);
        if (p <= r) ((s = 0), (i = pn(-c / f, 0, 1)));
        else {
          const h = Pc.dot(Rc),
            g = f * p - h * h;
          (g !== 0 ? (i = pn((h * d - c * p) / g, 0, 1)) : (i = 0),
            (s = (h * i + d) / p),
            s < 0 ? ((s = 0), (i = pn(-c / f, 0, 1))) : s > 1 && ((s = 1), (i = pn((h - c) / f, 0, 1))));
        }
      }
      return (t.copy(a).addScaledVector(Pc, i), n.copy(o).addScaledVector(Rc, s), t.distanceToSquared(n));
    }
    applyMatrix4(e) {
      return (this.start.applyMatrix4(e), this.end.applyMatrix4(e), this);
    }
    equals(e) {
      return e.start.equals(this.start) && e.end.equals(this.end);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  NP = class extends no {
    constructor(e, t = null) {
      (super(),
        (this.object = e),
        (this.domElement = t),
        (this.enabled = !0),
        (this.state = -1),
        (this.keys = {}),
        (this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }),
        (this.touches = { ONE: null, TWO: null }));
    }
    connect(e) {
      (this.domElement !== null && this.disconnect(), (this.domElement = e));
    }
    disconnect() {}
    dispose() {}
    update() {}
  };
function X_(e, t, n, r) {
  const i = OP(r);
  switch (n) {
    case l2:
      return e * t;
    case Pm:
      return ((e * t) / i.components) * i.byteLength;
    case Rm:
      return ((e * t) / i.components) * i.byteLength;
    case qo:
      return ((e * t * 2) / i.components) * i.byteLength;
    case Cm:
      return ((e * t * 2) / i.components) * i.byteLength;
    case c2:
      return ((e * t * 3) / i.components) * i.byteLength;
    case xs:
      return ((e * t * 4) / i.components) * i.byteLength;
    case Lm:
      return ((e * t * 4) / i.components) * i.byteLength;
    case ed:
    case td:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case nd:
    case rd:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Dm:
    case Om:
      return (Math.max(e, 16) * Math.max(t, 8)) / 4;
    case Im:
    case Nm:
      return (Math.max(e, 8) * Math.max(t, 8)) / 2;
    case Um:
    case Fm:
    case Bm:
    case km:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case zm:
    case id:
    case jm:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Gm:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case qm:
      return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case Vm:
      return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Hm:
      return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Xm:
      return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Wm:
      return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case $m:
      return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Ym:
      return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Zm:
      return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Jm:
      return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Qm:
      return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case Km:
      return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case ev:
      return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case tv:
      return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case nv:
    case rv:
    case iv:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
    case sv:
    case av:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
    case sd:
    case ov:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${n} format.`);
}
function OP(e) {
  switch (e) {
    case Yi:
    case i2:
      return { byteLength: 1, components: 1 };
    case Hu:
    case s2:
    case qs:
      return { byteLength: 2, components: 1 };
    case Am:
    case Tm:
      return { byteLength: 2, components: 4 };
    case Gs:
    case wm:
    case us:
      return { byteLength: 4, components: 1 };
    case a2:
    case o2:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`);
}
(typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: hm } })),
  typeof window < "u" && (window.__THREE__ ? Kt("WARNING: Multiple instances of Three.js being imported.") : (window.__THREE__ = hm)));
function W_() {
  let e = null,
    t = !1,
    n = null,
    r = null;
  function i(s, a) {
    ((r = e.requestAnimationFrame(i)), n(s, a));
  }
  return {
    start: function () {
      t !== !0 && n !== null && e !== null && ((r = e.requestAnimationFrame(i)), (t = !0));
    },
    stop: function () {
      (e !== null && e.cancelAnimationFrame(r), (t = !1));
    },
    setAnimationLoop: function (s) {
      n = s;
    },
    setContext: function (s) {
      e = s;
    },
  };
}
function UP(e) {
  const t = new WeakMap();
  function n(o, l) {
    const u = o.array,
      f = o.usage,
      p = u.byteLength,
      d = e.createBuffer();
    (e.bindBuffer(l, d), e.bufferData(l, u, f), o.onUploadCallback());
    let c;
    if (u instanceof Float32Array) c = e.FLOAT;
    else if (typeof Float16Array < "u" && u instanceof Float16Array) c = e.HALF_FLOAT;
    else if (u instanceof Uint16Array) o.isFloat16BufferAttribute ? (c = e.HALF_FLOAT) : (c = e.UNSIGNED_SHORT);
    else if (u instanceof Int16Array) c = e.SHORT;
    else if (u instanceof Uint32Array) c = e.UNSIGNED_INT;
    else if (u instanceof Int32Array) c = e.INT;
    else if (u instanceof Int8Array) c = e.BYTE;
    else if (u instanceof Uint8Array) c = e.UNSIGNED_BYTE;
    else if (u instanceof Uint8ClampedArray) c = e.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + u);
    return { buffer: d, type: c, bytesPerElement: u.BYTES_PER_ELEMENT, version: o.version, size: p };
  }
  function r(o, l, u) {
    const f = l.array,
      p = l.updateRanges;
    if ((e.bindBuffer(u, o), p.length === 0)) e.bufferSubData(u, 0, f);
    else {
      p.sort((c, h) => c.start - h.start);
      let d = 0;
      for (let c = 1; c < p.length; c++) {
        const h = p[d],
          g = p[c];
        g.start <= h.start + h.count + 1 ? (h.count = Math.max(h.count, g.start + g.count - h.start)) : (++d, (p[d] = g));
      }
      p.length = d + 1;
      for (let c = 0, h = p.length; c < h; c++) {
        const g = p[c];
        e.bufferSubData(u, g.start * f.BYTES_PER_ELEMENT, f, g.start, g.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(o) {
    return (o.isInterleavedBufferAttribute && (o = o.data), t.get(o));
  }
  function s(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (e.deleteBuffer(l.buffer), t.delete(o));
  }
  function a(o, l) {
    if ((o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)) {
      const f = t.get(o);
      (!f || f.version < o.version) && t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    const u = t.get(o);
    if (u === void 0) t.set(o, n(o, l));
    else if (u.version < o.version) {
      if (u.size !== o.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (r(u.buffer, o, l), (u.version = o.version));
    }
  }
  return { get: i, remove: s, update: a };
}
var FP = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  zP = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  BP = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  kP = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  jP = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  GP = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  qP = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  VP = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  HP = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
  XP = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  WP = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  $P = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  YP = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  ZP = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  JP = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  QP = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  KP = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  eR = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  tR = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  nR = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
  rR = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
  iR = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
  sR = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
  aR = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  oR = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
  lR = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  cR = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  uR = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  pR = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  fR = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  dR = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  hR = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
  mR = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
  vR = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  gR = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  bR = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  MR = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  _R = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  yR = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  xR = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  SR = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  ER = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  wR = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  AR = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  TR = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,
  PR = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
  RR = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  CR = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  LR = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  IR = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  DR = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  NR = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  OR = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  UR = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  FR = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  zR = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
  BR = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  kR = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  jR = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  GR = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  qR = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  VR = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  HR = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  XR = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  WR = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  $R = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  YR = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  ZR = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  JR = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  QR = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  KR = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  eC = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  tC = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  nC = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  rC = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  iC = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
  sC = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  aC = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  oC = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  lC = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  cC = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  uC = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  pC = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
  fC = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  dC = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  hC = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  mC = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  vC = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  gC = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  bC = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
  MC = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  _C = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  yC = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  xC = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  SC = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  EC = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  wC = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  AC = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  TC = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  PC = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  RC = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  CC = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  LC = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  IC = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  DC = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  NC = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  OC = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  UC = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  FC = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  zC = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  BC = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  kC = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  jC = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  GC = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  qC = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  VC = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  HC = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
  XC = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  WC = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  $C = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  YC = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  ZC = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  JC = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  QC = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  KC = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  e6 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  t6 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  n6 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  r6 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  i6 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  s6 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  a6 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  o6 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  l6 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  c6 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  u6 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  p6 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  f6 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  d6 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  h6 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  m6 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  yn = {
    alphahash_fragment: FP,
    alphahash_pars_fragment: zP,
    alphamap_fragment: BP,
    alphamap_pars_fragment: kP,
    alphatest_fragment: jP,
    alphatest_pars_fragment: GP,
    aomap_fragment: qP,
    aomap_pars_fragment: VP,
    batching_pars_vertex: HP,
    batching_vertex: XP,
    begin_vertex: WP,
    beginnormal_vertex: $P,
    bsdfs: YP,
    iridescence_fragment: ZP,
    bumpmap_pars_fragment: JP,
    clipping_planes_fragment: QP,
    clipping_planes_pars_fragment: KP,
    clipping_planes_pars_vertex: eR,
    clipping_planes_vertex: tR,
    color_fragment: nR,
    color_pars_fragment: rR,
    color_pars_vertex: iR,
    color_vertex: sR,
    common: aR,
    defaultnormal_vertex: oR,
    displacementmap_pars_vertex: lR,
    displacementmap_vertex: cR,
    emissivemap_fragment: uR,
    emissivemap_pars_fragment: pR,
    colorspace_fragment: fR,
    colorspace_pars_fragment: dR,
    envmap_fragment: hR,
    envmap_common_pars_fragment: mR,
    envmap_pars_fragment: vR,
    envmap_pars_vertex: gR,
    envmap_physical_pars_fragment: PR,
    envmap_vertex: bR,
    fog_vertex: MR,
    fog_pars_vertex: _R,
    fog_fragment: yR,
    fog_pars_fragment: xR,
    gradientmap_pars_fragment: SR,
    lightmap_pars_fragment: ER,
    lights_lambert_fragment: wR,
    lights_lambert_pars_fragment: AR,
    lights_pars_begin: TR,
    lights_toon_fragment: RR,
    lights_toon_pars_fragment: CR,
    lights_phong_fragment: LR,
    lights_phong_pars_fragment: IR,
    lights_physical_fragment: DR,
    lights_physical_pars_fragment: NR,
    lights_fragment_begin: OR,
    lights_fragment_maps: UR,
    lights_fragment_end: FR,
    lightprobes_pars_fragment: zR,
    logdepthbuf_fragment: BR,
    logdepthbuf_pars_fragment: kR,
    logdepthbuf_pars_vertex: jR,
    logdepthbuf_vertex: GR,
    map_fragment: qR,
    map_pars_fragment: VR,
    map_particle_fragment: HR,
    map_particle_pars_fragment: XR,
    metalnessmap_fragment: WR,
    metalnessmap_pars_fragment: $R,
    morphinstance_vertex: YR,
    morphcolor_vertex: ZR,
    morphnormal_vertex: JR,
    morphtarget_pars_vertex: QR,
    morphtarget_vertex: KR,
    normal_fragment_begin: eC,
    normal_fragment_maps: tC,
    normal_pars_fragment: nC,
    normal_pars_vertex: rC,
    normal_vertex: iC,
    normalmap_pars_fragment: sC,
    clearcoat_normal_fragment_begin: aC,
    clearcoat_normal_fragment_maps: oC,
    clearcoat_pars_fragment: lC,
    iridescence_pars_fragment: cC,
    opaque_fragment: uC,
    packing: pC,
    premultiplied_alpha_fragment: fC,
    project_vertex: dC,
    dithering_fragment: hC,
    dithering_pars_fragment: mC,
    roughnessmap_fragment: vC,
    roughnessmap_pars_fragment: gC,
    shadowmap_pars_fragment: bC,
    shadowmap_pars_vertex: MC,
    shadowmap_vertex: _C,
    shadowmask_pars_fragment: yC,
    skinbase_vertex: xC,
    skinning_pars_vertex: SC,
    skinning_vertex: EC,
    skinnormal_vertex: wC,
    specularmap_fragment: AC,
    specularmap_pars_fragment: TC,
    tonemapping_fragment: PC,
    tonemapping_pars_fragment: RC,
    transmission_fragment: CC,
    transmission_pars_fragment: LC,
    uv_pars_fragment: IC,
    uv_pars_vertex: DC,
    uv_vertex: NC,
    worldpos_vertex: OC,
    background_vert: UC,
    background_frag: FC,
    backgroundCube_vert: zC,
    backgroundCube_frag: BC,
    cube_vert: kC,
    cube_frag: jC,
    depth_vert: GC,
    depth_frag: qC,
    distance_vert: VC,
    distance_frag: HC,
    equirect_vert: XC,
    equirect_frag: WC,
    linedashed_vert: $C,
    linedashed_frag: YC,
    meshbasic_vert: ZC,
    meshbasic_frag: JC,
    meshlambert_vert: QC,
    meshlambert_frag: KC,
    meshmatcap_vert: e6,
    meshmatcap_frag: t6,
    meshnormal_vert: n6,
    meshnormal_frag: r6,
    meshphong_vert: i6,
    meshphong_frag: s6,
    meshphysical_vert: a6,
    meshphysical_frag: o6,
    meshtoon_vert: l6,
    meshtoon_frag: c6,
    points_vert: u6,
    points_frag: p6,
    shadow_vert: f6,
    shadow_frag: d6,
    sprite_vert: h6,
    sprite_frag: m6,
  },
  zt = {
    common: {
      diffuse: { value: new rn(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new vn() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new vn() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new vn() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new vn() },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
      dfgLUT: { value: null },
    },
    aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new vn() } },
    lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new vn() } },
    bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new vn() }, bumpScale: { value: 1 } },
    normalmap: { normalMap: { value: null }, normalMapTransform: { value: new vn() }, normalScale: { value: new It(1, 1) } },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new vn() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new vn() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new vn() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new vn() } },
    gradientmap: { gradientMap: { value: null } },
    fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new rn(16777215) } },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      sunLights: { value: [], properties: { direction: {}, color: {} } },
      sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } },
      sunShadowMatrix: { value: [] },
      sunShadowCascade: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      directionalShadowMatrix: { value: [] },
      spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } },
      spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } },
      spotLightMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
      probesSH: { value: [] },
      probesMin: { value: [] },
      probesMax: { value: [] },
      probesResolution: { value: [] },
    },
    points: {
      diffuse: { value: new rn(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new vn() },
      alphaTest: { value: 0 },
      uvTransform: { value: new vn() },
    },
    sprite: {
      diffuse: { value: new rn(16777215) },
      opacity: { value: 1 },
      center: { value: new It(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new vn() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new vn() },
      alphaTest: { value: 0 },
    },
  },
  Js = {
    basic: {
      uniforms: Ai([zt.common, zt.specularmap, zt.envmap, zt.aomap, zt.lightmap, zt.fog]),
      vertexShader: yn.meshbasic_vert,
      fragmentShader: yn.meshbasic_frag,
    },
    lambert: {
      uniforms: Ai([
        zt.common,
        zt.specularmap,
        zt.envmap,
        zt.aomap,
        zt.lightmap,
        zt.emissivemap,
        zt.bumpmap,
        zt.normalmap,
        zt.displacementmap,
        zt.fog,
        zt.lights,
        { emissive: { value: new rn(0) }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: yn.meshlambert_vert,
      fragmentShader: yn.meshlambert_frag,
    },
    phong: {
      uniforms: Ai([
        zt.common,
        zt.specularmap,
        zt.envmap,
        zt.aomap,
        zt.lightmap,
        zt.emissivemap,
        zt.bumpmap,
        zt.normalmap,
        zt.displacementmap,
        zt.fog,
        zt.lights,
        { emissive: { value: new rn(0) }, specular: { value: new rn(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: yn.meshphong_vert,
      fragmentShader: yn.meshphong_frag,
    },
    standard: {
      uniforms: Ai([
        zt.common,
        zt.envmap,
        zt.aomap,
        zt.lightmap,
        zt.emissivemap,
        zt.bumpmap,
        zt.normalmap,
        zt.displacementmap,
        zt.roughnessmap,
        zt.metalnessmap,
        zt.fog,
        zt.lights,
        { emissive: { value: new rn(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: yn.meshphysical_vert,
      fragmentShader: yn.meshphysical_frag,
    },
    toon: {
      uniforms: Ai([
        zt.common,
        zt.aomap,
        zt.lightmap,
        zt.emissivemap,
        zt.bumpmap,
        zt.normalmap,
        zt.displacementmap,
        zt.gradientmap,
        zt.fog,
        zt.lights,
        { emissive: { value: new rn(0) } },
      ]),
      vertexShader: yn.meshtoon_vert,
      fragmentShader: yn.meshtoon_frag,
    },
    matcap: {
      uniforms: Ai([zt.common, zt.bumpmap, zt.normalmap, zt.displacementmap, zt.fog, { matcap: { value: null } }]),
      vertexShader: yn.meshmatcap_vert,
      fragmentShader: yn.meshmatcap_frag,
    },
    points: { uniforms: Ai([zt.points, zt.fog]), vertexShader: yn.points_vert, fragmentShader: yn.points_frag },
    dashed: {
      uniforms: Ai([zt.common, zt.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
      vertexShader: yn.linedashed_vert,
      fragmentShader: yn.linedashed_frag,
    },
    depth: { uniforms: Ai([zt.common, zt.displacementmap]), vertexShader: yn.depth_vert, fragmentShader: yn.depth_frag },
    normal: {
      uniforms: Ai([zt.common, zt.bumpmap, zt.normalmap, zt.displacementmap, { opacity: { value: 1 } }]),
      vertexShader: yn.meshnormal_vert,
      fragmentShader: yn.meshnormal_frag,
    },
    sprite: { uniforms: Ai([zt.sprite, zt.fog]), vertexShader: yn.sprite_vert, fragmentShader: yn.sprite_frag },
    background: {
      uniforms: { uvTransform: { value: new vn() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
      vertexShader: yn.background_vert,
      fragmentShader: yn.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new vn() },
      },
      vertexShader: yn.backgroundCube_vert,
      fragmentShader: yn.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: yn.cube_vert,
      fragmentShader: yn.cube_frag,
    },
    equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: yn.equirect_vert, fragmentShader: yn.equirect_frag },
    distance: {
      uniforms: Ai([
        zt.common,
        zt.displacementmap,
        { referencePosition: { value: new Ne() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
      ]),
      vertexShader: yn.distance_vert,
      fragmentShader: yn.distance_frag,
    },
    shadow: {
      uniforms: Ai([zt.lights, zt.fog, { color: { value: new rn(0) }, opacity: { value: 1 } }]),
      vertexShader: yn.shadow_vert,
      fragmentShader: yn.shadow_frag,
    },
  };
Js.physical = {
  uniforms: Ai([
    Js.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new vn() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new vn() },
      clearcoatNormalScale: { value: new It(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new vn() },
      diffuseRoughness: { value: 0 },
      diffuseRoughnessMap: { value: null },
      diffuseRoughnessMapTransform: { value: new vn() },
      dispersion: { value: 0 },
      retroreflectivity: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new vn() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new vn() },
      sheen: { value: 0 },
      sheenColor: { value: new rn(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new vn() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new vn() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new vn() },
      transmissionSamplerSize: { value: new It() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new vn() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new rn(0) },
      specularColor: { value: new rn(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new vn() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new vn() },
      anisotropyVector: { value: new It() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new vn() },
    },
  ]),
  vertexShader: yn.meshphysical_vert,
  fragmentShader: yn.meshphysical_frag,
};
var Jd = { r: 0, b: 0, g: 0 },
  v6 = new dn(),
  $_ = new vn();
$_.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function g6(e, t, n, r, i, s) {
  const a = new rn(0);
  let o = i === !0 ? 0 : 1,
    l,
    u,
    f = null,
    p = 0,
    d = null;
  function c(y) {
    let m = y.isScene === !0 ? y.background : null;
    if (m && m.isTexture) {
      const S = y.backgroundBlurriness > 0;
      m = t.get(m, S);
    }
    return m;
  }
  function h(y) {
    let m = !1;
    const S = c(y);
    S === null ? b(a, o) : S && S.isColor && (b(S, 1), (m = !0));
    const C = e.xr.getEnvironmentBlendMode();
    (C === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, s) : C === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, s),
      (e.autoClear || m) &&
        (n.buffers.depth.setTest(!0),
        n.buffers.depth.setMask(!0),
        n.buffers.color.setMask(!0),
        e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil)));
  }
  function g(y, m) {
    const S = c(m);
    S && S.isCubeTexture
      ? (u === void 0 &&
          ((u = new Zt(
            new xc(1, 1, 1),
            new Ta({
              name: "BackgroundCubeMaterial",
              uniforms: Ec(Js.backgroundCube.uniforms),
              vertexShader: Js.backgroundCube.vertexShader,
              fragmentShader: Js.backgroundCube.fragmentShader,
              side: Kr,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          u.geometry.deleteAttribute("normal"),
          u.geometry.deleteAttribute("uv"),
          (u.onBeforeRender = function (C, E, A) {
            this.matrixWorld.copyPosition(A.matrixWorld);
          }),
          Object.defineProperty(u.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          r.update(u)),
        (u.material.uniforms.envMap.value = S),
        (u.material.uniforms.backgroundBlurriness.value = m.backgroundBlurriness),
        (u.material.uniforms.backgroundIntensity.value = m.backgroundIntensity),
        u.material.uniforms.backgroundRotation.value.setFromMatrix4(v6.makeRotationFromEuler(m.backgroundRotation)).transpose(),
        S.isRenderTargetTexture === !1 && u.material.uniforms.backgroundRotation.value.premultiply($_),
        (u.material.toneMapped = wn.getTransfer(S.colorSpace) !== Xn),
        (f !== S || p !== S.version || d !== e.toneMapping) && ((u.material.needsUpdate = !0), (f = S), (p = S.version), (d = e.toneMapping)),
        u.layers.enableAll(),
        y.unshift(u, u.geometry, u.material, 0, 0, null))
      : S &&
        S.isTexture &&
        (l === void 0 &&
          ((l = new Zt(
            new Aa(2, 2),
            new Ta({
              name: "BackgroundMaterial",
              uniforms: Ec(Js.background.uniforms),
              vertexShader: Js.background.vertexShader,
              fragmentShader: Js.background.fragmentShader,
              side: va,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          l.geometry.deleteAttribute("normal"),
          Object.defineProperty(l.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          r.update(l)),
        (l.material.uniforms.t2D.value = S),
        (l.material.uniforms.backgroundIntensity.value = m.backgroundIntensity),
        (l.material.toneMapped = wn.getTransfer(S.colorSpace) !== Xn),
        S.matrixAutoUpdate === !0 && S.updateMatrix(),
        l.material.uniforms.uvTransform.value.copy(S.matrix),
        (f !== S || p !== S.version || d !== e.toneMapping) && ((l.material.needsUpdate = !0), (f = S), (p = S.version), (d = e.toneMapping)),
        l.layers.enableAll(),
        y.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function b(y, m) {
    (y.getRGB(Jd, P_(e)), n.buffers.color.setClear(Jd.r, Jd.g, Jd.b, m, s));
  }
  function M() {
    (u !== void 0 && (u.geometry.dispose(), u.material.dispose(), (u = void 0)),
      l !== void 0 && (l.geometry.dispose(), l.material.dispose(), (l = void 0)));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (y, m = 1) {
      (a.set(y), (o = m), b(a, o));
    },
    getClearAlpha: function () {
      return o;
    },
    setClearAlpha: function (y) {
      ((o = y), b(a, o));
    },
    render: h,
    addToRenderList: g,
    dispose: M,
  };
}
function b6(e, t) {
  const n = e.getParameter(e.MAX_VERTEX_ATTRIBS),
    r = {},
    i = d(null);
  let s = i,
    a = !1;
  function o(w, R, I, _, P) {
    let z = !1;
    const x = p(w, _, I, R);
    (s !== x && ((s = x), u(s.object)),
      (z = c(w, _, I, P)),
      z && h(w, _, I, P),
      P !== null && t.update(P, e.ELEMENT_ARRAY_BUFFER),
      (z || a) && ((a = !1), S(w, R, I, _), P !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(P).buffer)));
  }
  function l() {
    return e.createVertexArray();
  }
  function u(w) {
    return e.bindVertexArray(w);
  }
  function f(w) {
    return e.deleteVertexArray(w);
  }
  function p(w, R, I, _) {
    const P = _.wireframe === !0;
    let z = r[R.id];
    z === void 0 && ((z = {}), (r[R.id] = z));
    const x = w.isInstancedMesh === !0 ? w.id : 0;
    let T = z[x];
    T === void 0 && ((T = {}), (z[x] = T));
    let O = T[I.id];
    O === void 0 && ((O = {}), (T[I.id] = O));
    let N = O[P];
    return (N === void 0 && ((N = d(l())), (O[P] = N)), N);
  }
  function d(w) {
    const R = [],
      I = [],
      _ = [];
    for (let P = 0; P < n; P++) ((R[P] = 0), (I[P] = 0), (_[P] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: R,
      enabledAttributes: I,
      attributeDivisors: _,
      object: w,
      attributes: {},
      index: null,
    };
  }
  function c(w, R, I, _) {
    const P = s.attributes,
      z = R.attributes;
    let x = 0;
    const T = I.getAttributes();
    for (const O in T)
      if (T[O].location >= 0) {
        const q = P[O];
        let k = z[O];
        if (
          (k === void 0 &&
            (O === "instanceMatrix" && w.instanceMatrix && (k = w.instanceMatrix), O === "instanceColor" && w.instanceColor && (k = w.instanceColor)),
          q === void 0 || q.attribute !== k || (k && q.data !== k.data))
        )
          return !0;
        x++;
      }
    return s.attributesNum !== x || s.index !== _;
  }
  function h(w, R, I, _) {
    const P = {},
      z = R.attributes;
    let x = 0;
    const T = I.getAttributes();
    for (const O in T)
      if (T[O].location >= 0) {
        let q = z[O];
        q === void 0 &&
          (O === "instanceMatrix" && w.instanceMatrix && (q = w.instanceMatrix), O === "instanceColor" && w.instanceColor && (q = w.instanceColor));
        const k = {};
        ((k.attribute = q), q && q.data && (k.data = q.data), (P[O] = k), x++);
      }
    ((s.attributes = P), (s.attributesNum = x), (s.index = _));
  }
  function g() {
    const w = s.newAttributes;
    for (let R = 0, I = w.length; R < I; R++) w[R] = 0;
  }
  function b(w) {
    M(w, 0);
  }
  function M(w, R) {
    const I = s.newAttributes,
      _ = s.enabledAttributes,
      P = s.attributeDivisors;
    ((I[w] = 1), _[w] === 0 && (e.enableVertexAttribArray(w), (_[w] = 1)), P[w] !== R && (e.vertexAttribDivisor(w, R), (P[w] = R)));
  }
  function y() {
    const w = s.newAttributes,
      R = s.enabledAttributes;
    for (let I = 0, _ = R.length; I < _; I++) R[I] !== w[I] && (e.disableVertexAttribArray(I), (R[I] = 0));
  }
  function m(w, R, I, _, P, z, x) {
    x === !0 ? e.vertexAttribIPointer(w, R, I, P, z) : e.vertexAttribPointer(w, R, I, _, P, z);
  }
  function S(w, R, I, _) {
    g();
    const P = _.attributes,
      z = I.getAttributes(),
      x = R.defaultAttributeValues;
    for (const T in z) {
      const O = z[T];
      if (O.location >= 0) {
        let N = P[T];
        if (
          (N === void 0 &&
            (T === "instanceMatrix" && w.instanceMatrix && (N = w.instanceMatrix), T === "instanceColor" && w.instanceColor && (N = w.instanceColor)),
          N !== void 0)
        ) {
          const q = N.normalized,
            k = N.itemSize,
            W = t.get(N);
          if (W === void 0) continue;
          const V = W.buffer,
            oe = W.type,
            j = W.bytesPerElement,
            te = oe === e.INT || oe === e.UNSIGNED_INT || N.gpuType === wm;
          if (N.isInterleavedBufferAttribute) {
            const Z = N.data,
              me = Z.isInterleavedBuffer === !0 ? Z.stride : Z.itemSize,
              B = N.offset;
            if (Z.isInstancedInterleavedBuffer || Z.isInstancedBufferAttribute) {
              for (let Y = 0; Y < O.locationSize; Y++) M(O.location + Y, Z.meshPerAttribute);
              w.isInstancedMesh !== !0 && _._maxInstanceCount === void 0 && (_._maxInstanceCount = Z.meshPerAttribute * Z.count);
            } else for (let Y = 0; Y < O.locationSize; Y++) b(O.location + Y);
            e.bindBuffer(e.ARRAY_BUFFER, V);
            for (let Y = 0; Y < O.locationSize; Y++) m(O.location + Y, k / O.locationSize, oe, q, me * j, (B + (k / O.locationSize) * Y) * j, te);
          } else {
            if (N.isInstancedBufferAttribute) {
              for (let Z = 0; Z < O.locationSize; Z++) M(O.location + Z, N.meshPerAttribute);
              w.isInstancedMesh !== !0 && _._maxInstanceCount === void 0 && (_._maxInstanceCount = N.meshPerAttribute * N.count);
            } else for (let Z = 0; Z < O.locationSize; Z++) b(O.location + Z);
            e.bindBuffer(e.ARRAY_BUFFER, V);
            for (let Z = 0; Z < O.locationSize; Z++) m(O.location + Z, k / O.locationSize, oe, q, k * j, (k / O.locationSize) * Z * j, te);
          }
        } else if (x !== void 0) {
          const q = x[T];
          if (q !== void 0)
            switch (q.length) {
              case 2:
                e.vertexAttrib2fv(O.location, q);
                break;
              case 3:
                e.vertexAttrib3fv(O.location, q);
                break;
              case 4:
                e.vertexAttrib4fv(O.location, q);
                break;
              default:
                e.vertexAttrib1fv(O.location, q);
            }
        }
      }
    }
    y();
  }
  function C() {
    v();
    for (const w in r) {
      const R = r[w];
      for (const I in R) {
        const _ = R[I];
        for (const P in _) {
          const z = _[P];
          for (const x in z) (f(z[x].object), delete z[x]);
          delete _[P];
        }
      }
      delete r[w];
    }
  }
  function E(w) {
    if (r[w.id] === void 0) return;
    const R = r[w.id];
    for (const I in R) {
      const _ = R[I];
      for (const P in _) {
        const z = _[P];
        for (const x in z) (f(z[x].object), delete z[x]);
        delete _[P];
      }
    }
    delete r[w.id];
  }
  function A(w) {
    for (const R in r) {
      const I = r[R];
      for (const _ in I) {
        const P = I[_];
        if (P[w.id] === void 0) continue;
        const z = P[w.id];
        for (const x in z) (f(z[x].object), delete z[x]);
        delete P[w.id];
      }
    }
  }
  function D(w) {
    for (const R in r) {
      const I = r[R],
        _ = w.isInstancedMesh === !0 ? w.id : 0,
        P = I[_];
      if (P !== void 0) {
        for (const z in P) {
          const x = P[z];
          for (const T in x) (f(x[T].object), delete x[T]);
          delete P[z];
        }
        (delete I[_], Object.keys(I).length === 0 && delete r[R]);
      }
    }
  }
  function v() {
    (L(), (a = !0), s !== i && ((s = i), u(s.object)));
  }
  function L() {
    ((i.geometry = null), (i.program = null), (i.wireframe = !1));
  }
  return {
    setup: o,
    reset: v,
    resetDefaultState: L,
    dispose: C,
    releaseStatesOfGeometry: E,
    releaseStatesOfObject: D,
    releaseStatesOfProgram: A,
    initAttributes: g,
    enableAttribute: b,
    disableUnusedAttributes: y,
  };
}
function M6(e, t, n) {
  let r;
  function i(l) {
    r = l;
  }
  function s(l, u) {
    (e.drawArrays(r, l, u), n.update(u, r, 1));
  }
  function a(l, u, f) {
    f !== 0 && (e.drawArraysInstanced(r, l, u, f), n.update(u, r, f));
  }
  function o(l, u, f) {
    if (f === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, l, 0, u, 0, f);
    let d = 0;
    for (let c = 0; c < f; c++) d += u[c];
    n.update(d, r, 1);
  }
  ((this.setMode = i), (this.render = s), (this.renderInstances = a), (this.renderMultiDraw = o));
}
function _6(e, t, n, r) {
  let i;
  function s() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const A = t.get("EXT_texture_filter_anisotropic");
      i = e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i = 0;
    return i;
  }
  function a(A) {
    return !(A !== xs && r.convert(A) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(A) {
    const D = A === qs && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(A !== Yi && A !== us && !D && r.convert(A) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(A) {
    if (A === "highp") {
      if (
        e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 &&
        e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0
      )
        return "highp";
      A = "mediump";
    }
    return A === "mediump" &&
      e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 &&
      e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let u = n.precision !== void 0 ? n.precision : "highp";
  const f = l(u);
  f !== u && (Kt("WebGLRenderer:", u, "not supported, using", f, "instead."), (u = f));
  const p = n.reversedDepthBuffer === !0 && t.has("EXT_clip_control"),
    d = n.logarithmicDepthBuffer === !0 && p === !1;
  (n.reversedDepthBuffer === !0 &&
    p === !1 &&
    Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),
    n.logarithmicDepthBuffer === !0 && p === !0 && Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."));
  const c = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),
    h = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    g = e.getParameter(e.MAX_TEXTURE_SIZE),
    b = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),
    M = e.getParameter(e.MAX_VERTEX_ATTRIBS),
    y = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),
    m = e.getParameter(e.MAX_VARYING_VECTORS),
    S = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),
    C = e.getParameter(e.MAX_SAMPLES),
    E = e.getParameter(e.SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: u,
    logarithmicDepthBuffer: d,
    reversedDepthBuffer: p,
    maxTextures: c,
    maxVertexTextures: h,
    maxTextureSize: g,
    maxCubemapSize: b,
    maxAttributes: M,
    maxVertexUniforms: y,
    maxVaryings: m,
    maxFragmentUniforms: S,
    maxSamples: C,
    samples: E,
  };
}
function y6(e) {
  const t = this;
  let n = null,
    r = 0,
    i = !1,
    s = !1;
  const a = new Oi(),
    o = new vn(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (p, d) {
      const c = p.length !== 0 || d || r !== 0 || i;
      return ((i = d), (r = p.length), c);
    }),
    (this.beginShadows = function () {
      ((s = !0), f(null));
    }),
    (this.endShadows = function () {
      s = !1;
    }),
    (this.setGlobalState = function (p, d) {
      n = f(p, d, 0);
    }),
    (this.setState = function (p, d, c) {
      const h = p.clippingPlanes,
        g = p.clipIntersection,
        b = p.clipShadows,
        M = e.get(p);
      if (!i || h === null || h.length === 0 || (s && !b)) s ? f(null) : u();
      else {
        const y = s ? 0 : r,
          m = y * 4;
        let S = M.clippingState || null;
        ((l.value = S), (S = f(h, d, m, c)));
        for (let C = 0; C !== m; ++C) S[C] = n[C];
        ((M.clippingState = S), (this.numIntersection = g ? this.numPlanes : 0), (this.numPlanes += y));
      }
    }));
  function u() {
    (l.value !== n && ((l.value = n), (l.needsUpdate = r > 0)), (t.numPlanes = r), (t.numIntersection = 0));
  }
  function f(p, d, c, h) {
    const g = p !== null ? p.length : 0;
    let b = null;
    if (g !== 0) {
      if (((b = l.value), h !== !0 || b === null)) {
        const M = c + g * 4,
          y = d.matrixWorldInverse;
        (o.getNormalMatrix(y), (b === null || b.length < M) && (b = new Float32Array(M)));
        for (let m = 0, S = c; m !== g; ++m, S += 4) (a.copy(p[m]).applyMatrix4(y, o), a.normal.toArray(b, S), (b[S + 3] = a.constant));
      }
      ((l.value = b), (l.needsUpdate = !0));
    }
    return ((t.numPlanes = g), (t.numIntersection = 0), b);
  }
}
var l1 = class extends Hs {
    constructor(e = 1, t = {}) {
      (super(e, e, t), (this.isWebGLCubeRenderTarget = !0));
      const n = { width: e, height: e, depth: 1 },
        r = [n, n, n, n, n, n];
      ((this.texture = new o_(r)), this._setTextureOptions(t), (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(e, t) {
      ((this.texture.type = t.type),
        (this.texture.colorSpace = t.colorSpace),
        (this.texture.generateMipmaps = t.generateMipmaps),
        (this.texture.minFilter = t.minFilter),
        (this.texture.magFilter = t.magFilter));
      const n = {
          uniforms: { tEquirect: { value: null } },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        },
        r = new xc(5, 5, 5),
        i = new Ta({
          name: "CubemapFromEquirect",
          uniforms: Ec(n.uniforms),
          vertexShader: n.vertexShader,
          fragmentShader: n.fragmentShader,
          side: Kr,
          blending: Kl,
        });
      i.uniforms.tEquirect.value = t;
      const s = new Zt(r, i),
        a = t.minFilter;
      return (
        t.minFilter === Ma && (t.minFilter = ui),
        new r1(1, 10, this).update(e, s),
        (t.minFilter = a),
        s.geometry.dispose(),
        s.material.dispose(),
        this
      );
    }
    clear(e, t = !0, n = !0, r = !0) {
      const i = e.getRenderTarget();
      for (let s = 0; s < 6; s++) (e.setRenderTarget(this, s), e.clear(t, n, r));
      e.setRenderTarget(i);
    }
  },
  Y_ = 256,
  x6 = 3,
  S6 = 20,
  Z_ = 256,
  J_ = 16,
  E6 = 3,
  w6 = new Ne(),
  A6 = new rn(),
  Q_ = class jS {
    constructor(t) {
      ((this._renderer = t),
        (this._cubeSize = 0),
        (this._sourceTarget = null),
        (this._cubeCamera = new r1(1, 10, null)),
        (this._boxMesh = new Zt(new xc(5, 5, 5), null)),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        (this._blurMaterial = null),
        (this._ggxMaterial = null),
        (this._integrationMaterial = null));
    }
    fromScene(t, n = 0, r = 0.1, i = 100, s = {}) {
      const { size: a = 256, position: o = w6 } = s,
        l = this._renderer;
      this._setSize(a);
      const u = this._allocateTarget(),
        f = this._getSourceTarget(!0);
      n > 0 && (f.texture.mipmapsAutoUpdate = !1);
      const p = l.autoClear,
        d = l.autoClearColor,
        c = l.autoClearDepth,
        h = l.autoClearStencil,
        g = t.background;
      ((l.autoClear = !0),
        (l.autoClearColor = !0),
        (l.autoClearDepth = !0),
        (l.autoClearStencil = !0),
        g === null && (t.background = l.getClearColor(A6)));
      const b = new r1(r, i, f);
      return (
        b.position.copy(o),
        b.update(l, t),
        (l.autoClear = p),
        (l.autoClearColor = d),
        (l.autoClearDepth = c),
        (l.autoClearStencil = h),
        (t.background = g),
        n > 0 && ((f.texture.mipmapsAutoUpdate = !0), this._blur(u, n)),
        this._applyPMREM(u),
        u
      );
    }
    fromEquirectangular(t, n = null) {
      return this._fromTexture(t, n);
    }
    fromCubemap(t, n = null) {
      return this._fromTexture(t, n);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && ((this._cubemapMaterial = ty()), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && ((this._equirectMaterial = ey()), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._sourceTarget !== null && this._sourceTarget.dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._integrationMaterial !== null && this._integrationMaterial.dispose(),
        this._boxMesh.geometry.dispose());
    }
    static lodToRoughness(t, n) {
      return n > 0 ? 1 - Math.sqrt(1 - t / n) : 0;
    }
    _setSize(t) {
      this._cubeSize = Math.max(Y_, x2(t));
    }
    _fromTexture(t, n) {
      t.mapping === tc || t.mapping === Vu
        ? this._setSize(t.image.length === 0 ? Y_ : t.image[0].width || t.image[0].image.width)
        : this._setSize(t.image.width / 4);
      const r = n || this._allocateTarget();
      return (this._textureToCubemap(t), this._applyPMREM(r), r);
    }
    _allocateTarget() {
      const t = this._cubeSize,
        n = K_(t, !1, !1),
        r = Math.log2(t) - x6;
      for (let i = 0; i <= r; i++) n.texture.mipmaps.push({ width: t >> i, height: t >> i });
      return ((n.texture.name = "PMREM"), (n.texture.isPMREMTexture = !0), n);
    }
    _getSourceTarget(t = !1) {
      const n = this._cubeSize,
        r = this._sourceTarget;
      return (
        (r === null || r.width !== n || (t && r.depthBuffer === !1)) && (r !== null && r.dispose(), (this._sourceTarget = K_(n, !0, t))),
        this._sourceTarget
      );
    }
    _compileMaterial(t) {
      ((this._boxMesh.material = t), this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]));
    }
    _renderCube(t, n, r) {
      const i = this._boxMesh,
        s = this._cubeCamera;
      ((i.material = r), (s.renderTarget = t), (s.activeMipmapLevel = n));
      const a = t.width >> n;
      (t.viewport.set(0, 0, a, a), s.update(this._renderer, i), t.viewport.set(0, 0, t.width, t.height));
    }
    _textureToCubemap(t) {
      let n;
      (t.mapping === tc || t.mapping === Vu
        ? (this._cubemapMaterial === null && (this._cubemapMaterial = ty()),
          (n = this._cubemapMaterial),
          (n.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1))
        : (this._equirectMaterial === null && (this._equirectMaterial = ey()), (n = this._equirectMaterial)),
        (n.uniforms.envMap.value = t),
        this._renderCube(this._getSourceTarget(), 0, n));
    }
    _applyPMREM(t) {
      this._ggxMaterial === null && ((this._ggxMaterial = T6()), (this._integrationMaterial = P6()));
      const n = this._cubeSize,
        r = t.texture.mipmaps.length - 1,
        i = this._ggxMaterial.uniforms;
      i.envMap.value = this._sourceTarget.texture;
      const s = this._integrationMaterial.uniforms;
      ((s.envMap.value = this._sourceTarget.texture), (s.sourceLod.value = Math.log2(n / J_)));
      for (let a = 0; a <= r; a++) {
        const o = jS.lodToRoughness(a, r);
        if (a > r - E6) ((s.roughness.value = o), this._renderCube(t, a, this._integrationMaterial));
        else {
          const l = o > 0 ? Math.log2(n) + 0.5 * Math.log2(6 / (Z_ * Math.pow(o, 4))) + 0.5 : 0;
          ((i.roughness.value = o), (i.lodBias.value = l), this._renderCube(t, a, this._ggxMaterial));
        }
      }
    }
    _blur(t, n) {
      this._blurMaterial === null && (this._blurMaterial = R6());
      const r = this._blurMaterial,
        i = r.uniforms,
        s = this._sourceTarget;
      ((i.sigma.value = Math.min(n, Math.PI) / Math.SQRT2),
        (i.envMap.value = s.texture),
        this._renderCube(t, 0, r),
        (i.envMap.value = t.texture),
        this._renderCube(s, 0, r));
    }
  };
function K_(e, t, n) {
  return new l1(e, { minFilter: Ma, generateMipmaps: t, type: qs, colorSpace: od, depthBuffer: n });
}
function bp(e, t, n) {
  return new Ta({ name: e, uniforms: t, vertexShader: yn.cube_vert, fragmentShader: n, side: Kr, blending: Kl, depthTest: !1, depthWrite: !1 });
}
function T6() {
  return bp(
    "PMREMGGXConvolution",
    { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } },
    `

		#define GGX_SAMPLES ${Z_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function P6() {
  return bp(
    "PMREMGGXIntegration",
    { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: J_ } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function R6() {
  return bp(
    "PMREMSphericalGaussianBlur",
    { envMap: { value: null }, sigma: { value: 0 } },
    `

		#define SAMPLES ${S6}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`,
  );
}
function ey() {
  return bp(
    "PMREMEquirectangularToCubemap",
    { envMap: { value: null } },
    `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`,
  );
}
function ty() {
  return bp(
    "PMREMCubemapToCubemap",
    { envMap: { value: null }, flipEnvMap: { value: -1 } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`,
  );
}
function C6(e) {
  let t = new WeakMap(),
    n = new WeakMap(),
    r = null;
  function i(d, c = !1) {
    return d == null ? null : c ? a(d) : s(d);
  }
  function s(d) {
    if (d && d.isTexture) {
      const c = d.mapping;
      if (c === ym || c === xm)
        if (t.has(d)) {
          const h = t.get(d).texture;
          return o(h, d.mapping);
        } else {
          const h = d.image;
          if (h && h.height > 0) {
            const g = new l1(h.height);
            return (g.fromEquirectangularTexture(e, d), t.set(d, g), d.addEventListener("dispose", u), o(g.texture, d.mapping));
          } else return null;
        }
    }
    return d;
  }
  function a(d) {
    if (d && d.isTexture && d.isPMREMTexture !== !0) {
      const c = d.mapping,
        h = c === ym || c === xm,
        g = c === tc || c === Vu;
      if (h || g) {
        let b = n.get(d);
        const M = b !== void 0 ? b.texture.pmremVersion : 0;
        if (d.isRenderTargetTexture && d.pmremVersion !== M)
          return (
            r === null && (r = new Q_(e)),
            (b = h ? r.fromEquirectangular(d, b) : r.fromCubemap(d, b)),
            (b.texture.pmremVersion = d.pmremVersion),
            n.set(d, b),
            b.texture
          );
        if (b !== void 0) return b.texture;
        {
          const y = d.image;
          return (h && y && y.height > 0) || (g && y && l(y))
            ? (r === null && (r = new Q_(e)),
              (b = h ? r.fromEquirectangular(d) : r.fromCubemap(d)),
              (b.texture.pmremVersion = d.pmremVersion),
              n.set(d, b),
              d.addEventListener("dispose", f),
              b.texture)
            : null;
        }
      }
    }
    return d;
  }
  function o(d, c) {
    return (c === ym ? (d.mapping = tc) : c === xm && (d.mapping = Vu), d);
  }
  function l(d) {
    let c = 0;
    const h = 6;
    for (let g = 0; g < h; g++) d[g] !== void 0 && c++;
    return c === h;
  }
  function u(d) {
    const c = d.target;
    c.removeEventListener("dispose", u);
    const h = t.get(c);
    h !== void 0 && (t.delete(c), h.dispose());
  }
  function f(d) {
    const c = d.target;
    c.removeEventListener("dispose", f);
    const h = n.get(c);
    h !== void 0 && (n.delete(c), h.dispose());
  }
  function p() {
    ((t = new WeakMap()), (n = new WeakMap()), r !== null && (r.dispose(), (r = null)));
  }
  return { get: i, dispose: p };
}
function L6(e) {
  const t = {};
  function n(r) {
    if (t[r] !== void 0) return t[r];
    const i = e.getExtension(r);
    return ((t[r] = i), i);
  }
  return {
    has: function (r) {
      return n(r) !== null;
    },
    init: function () {
      (n("EXT_color_buffer_float"),
        n("WEBGL_clip_cull_distance"),
        n("OES_texture_float_linear"),
        n("EXT_color_buffer_half_float"),
        n("WEBGL_multisampled_render_to_texture"),
        n("WEBGL_render_shared_exponent"));
    },
    get: function (r) {
      const i = n(r);
      return (i === null && fd("WebGLRenderer: " + r + " extension not supported."), i);
    },
  };
}
function I6(e, t, n, r) {
  const i = {},
    s = new WeakMap(),
    a = new FinalizationRegistry((h) => delete i[h]);
  function o(h) {
    l(h.target);
  }
  function l(h) {
    h.index !== null && t.remove(h.index);
    for (const b in h.attributes) t.remove(h.attributes[b]);
    (h.removeEventListener("dispose", o), delete i[h.id], a.unregister(h));
    const g = s.get(h);
    (g && (t.remove(g), s.delete(h)),
      r.releaseStatesOfGeometry(h),
      h.isInstancedBufferGeometry === !0 && delete h._maxInstanceCount,
      n.memory.geometries--);
  }
  function u(h, g) {
    return (i[g.id] !== void 0 || (g.addEventListener("dispose", o), (i[g.id] = new WeakRef(g)), a.register(g, g.id, g), n.memory.geometries++), g);
  }
  function f(h) {
    const g = h.attributes;
    for (const b in g) t.update(g[b], e.ARRAY_BUFFER);
  }
  function p(h) {
    const g = h.index,
      b = h.attributes.position;
    let M = 0;
    if (b === void 0) return;
    const y = g !== null ? g.array.length : b.array.length / 3 - 1,
      m = b.count >= 65535 ? F2 : Iv,
      S = new m(Math.ceil(y / 3) * 6, 1),
      C = S.array;
    if (g !== null) {
      const A = g.array;
      M = g.version;
      for (let D = 0, v = 0; D < y; D += 3) {
        const L = A[D + 0],
          w = A[D + 1],
          R = A[D + 2];
        ((C[v++] = L), (C[v++] = w), (C[v++] = w), (C[v++] = R), (C[v++] = R), (C[v++] = L));
      }
    } else {
      M = b.version;
      for (let A = 0, D = 0; A < y; A += 3) {
        const v = A + 0,
          L = A + 1,
          w = A + 2;
        ((C[D++] = v), (C[D++] = L), (C[D++] = L), (C[D++] = w), (C[D++] = w), (C[D++] = v));
      }
    }
    S.version = M;
    const E = s.get(h);
    (E && t.remove(E), s.set(h, S));
  }
  function d(h) {
    const g = s.get(h);
    if (g) {
      const b = h.index;
      b !== null && g.version < b.version && p(h);
    } else p(h);
    return s.get(h);
  }
  function c() {
    for (const h in i) {
      const g = i[h].deref();
      g !== void 0 && l(g);
    }
  }
  return { get: u, update: f, getWireframeAttribute: d, dispose: c };
}
function D6(e, t, n) {
  let r;
  function i(p) {
    r = p;
  }
  let s, a;
  function o(p) {
    ((s = p.type), (a = p.bytesPerElement));
  }
  function l(p, d) {
    (e.drawElements(r, d, s, p * a), n.update(d, r, 1));
  }
  function u(p, d, c) {
    c !== 0 && (e.drawElementsInstanced(r, d, s, p * a, c), n.update(d, r, c));
  }
  function f(p, d, c) {
    if (c === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, d, 0, s, p, 0, c);
    let g = 0;
    for (let b = 0; b < c; b++) g += d[b];
    n.update(g, r, 1);
  }
  ((this.setMode = i), (this.setIndex = o), (this.render = l), (this.renderInstances = u), (this.renderMultiDraw = f));
}
function N6(e) {
  const t = { geometries: 0, textures: 0 },
    n = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function r(s, a, o) {
    switch ((n.calls++, a)) {
      case e.TRIANGLES:
        n.triangles += o * (s / 3);
        break;
      case e.LINES:
        n.lines += o * (s / 2);
        break;
      case e.LINE_STRIP:
        n.lines += o * (s - 1);
        break;
      case e.LINE_LOOP:
        n.lines += o * s;
        break;
      case e.POINTS:
        n.points += o * s;
        break;
      default:
        cn("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    ((n.calls = 0), (n.triangles = 0), (n.points = 0), (n.lines = 0));
  }
  return { memory: t, render: n, programs: null, autoReset: !0, reset: i, update: r };
}
function O6(e, t, n) {
  const r = new WeakMap(),
    i = new er();
  function s(a, o, l) {
    const u = a.morphTargetInfluences,
      f = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      p = f !== void 0 ? f.length : 0;
    let d = r.get(o);
    if (d === void 0 || d.count !== p) {
      let c = function () {
        (D.dispose(), r.delete(o), o.removeEventListener("dispose", c));
      };
      d !== void 0 && d.texture.dispose();
      const h = o.morphAttributes.position !== void 0,
        g = o.morphAttributes.normal !== void 0,
        b = o.morphAttributes.color !== void 0,
        M = o.morphAttributes.position || [],
        y = o.morphAttributes.normal || [],
        m = o.morphAttributes.color || [];
      let S = 0;
      (h === !0 && (S = 1), g === !0 && (S = 2), b === !0 && (S = 3));
      let C = o.attributes.position.count * S,
        E = 1;
      C > t.maxTextureSize && ((E = Math.ceil(C / t.maxTextureSize)), (C = t.maxTextureSize));
      const A = new Float32Array(C * E * 4 * p),
        D = new A2(A, C, E, p);
      ((D.type = us), (D.needsUpdate = !0));
      const v = S * 4;
      for (let L = 0; L < p; L++) {
        const w = M[L],
          R = y[L],
          I = m[L],
          _ = C * E * 4 * L;
        for (let P = 0; P < w.count; P++) {
          const z = P * v;
          (h === !0 && (i.fromBufferAttribute(w, P), (A[_ + z + 0] = i.x), (A[_ + z + 1] = i.y), (A[_ + z + 2] = i.z), (A[_ + z + 3] = 0)),
            g === !0 && (i.fromBufferAttribute(R, P), (A[_ + z + 4] = i.x), (A[_ + z + 5] = i.y), (A[_ + z + 6] = i.z), (A[_ + z + 7] = 0)),
            b === !0 &&
              (i.fromBufferAttribute(I, P),
              (A[_ + z + 8] = i.x),
              (A[_ + z + 9] = i.y),
              (A[_ + z + 10] = i.z),
              (A[_ + z + 11] = I.itemSize === 4 ? i.w : 1)));
        }
      }
      ((d = { count: p, texture: D, size: new It(C, E) }), r.set(o, d), o.addEventListener("dispose", c));
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null) l.getUniforms().setValue(e, "morphTexture", a.morphTexture, n);
    else {
      let c = 0;
      for (let g = 0; g < u.length; g++) c += u[g];
      const h = o.morphTargetsRelative ? 1 : 1 - c;
      (l.getUniforms().setValue(e, "morphTargetBaseInfluence", h), l.getUniforms().setValue(e, "morphTargetInfluences", u));
    }
    (l.getUniforms().setValue(e, "morphTargetsTexture", d.texture, n), l.getUniforms().setValue(e, "morphTargetsTextureSize", d.size));
  }
  return { update: s };
}
function U6(e, t, n, r, i) {
  let s = new WeakMap();
  function a(u) {
    const f = i.render.frame,
      p = u.geometry,
      d = t.get(u, p);
    if (
      (s.get(d) !== f && (t.update(d), s.set(d, f)),
      u.isInstancedMesh &&
        (u.hasEventListener("dispose", l) === !1 && u.addEventListener("dispose", l),
        s.get(u) !== f &&
          (n.update(u.instanceMatrix, e.ARRAY_BUFFER), u.instanceColor !== null && n.update(u.instanceColor, e.ARRAY_BUFFER), s.set(u, f))),
      u.isSkinnedMesh)
    ) {
      const c = u.skeleton;
      s.get(c) !== f && (c.update(), s.set(c, f));
    }
    return d;
  }
  function o() {
    s = new WeakMap();
  }
  function l(u) {
    const f = u.target;
    (f.removeEventListener("dispose", l),
      r.releaseStatesOfObject(f),
      n.remove(f.instanceMatrix),
      f.instanceColor !== null && n.remove(f.instanceColor));
  }
  return { update: a, dispose: o };
}
var F6 = {
  [YM]: "LINEAR_TONE_MAPPING",
  [ZM]: "REINHARD_TONE_MAPPING",
  [JM]: "CINEON_TONE_MAPPING",
  [QM]: "ACES_FILMIC_TONE_MAPPING",
  [e2]: "AGX_TONE_MAPPING",
  [t2]: "NEUTRAL_TONE_MAPPING",
  [KM]: "CUSTOM_TONE_MAPPING",
};
function z6(e, t, n, r, i, s) {
  const a = new Hs(t, n, {
    type: e,
    depthBuffer: i,
    stencilBuffer: s,
    samples: r ? 4 : 0,
    storeMultisampledDepthBuffer: !1,
    storeMultisampledStencilBuffer: !1,
    resolveDepthBuffer: !1,
    resolveStencilBuffer: !1,
  });
  let o = null,
    l = null,
    u = null;
  const f = new Pn();
  (f.setAttribute("position", new Yt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), f.setAttribute("uv", new Yt([0, 2, 0, 0, 2, 0], 2)));
  const p = new tP({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
      fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
      depthTest: !1,
      depthWrite: !1,
    }),
    d = new Zt(f, p),
    c = new k_(-1, 1, 1, -1, 0, 1);
  let h = null,
    g = null,
    b = !1,
    M,
    y = null,
    m = [],
    S = !1;
  ((this.setSize = function (C, E) {
    (a.setSize(C, E), o !== null && o.setSize(C, E), l !== null && l.setSize(C, E));
    for (let A = 0; A < m.length; A++) {
      const D = m[A];
      D.setSize && D.setSize(C, E);
    }
  }),
    (this.setEffects = function (C) {
      ((m = C), (S = m.length > 0 && m[0].isRenderPass === !0));
      const E = a.width,
        A = a.height;
      m.length > 0 &&
        o === null &&
        ((o = new Hs(E, A, { type: qs, depthBuffer: !1, stencilBuffer: !1 })), (l = new Hs(E, A, { type: qs, depthBuffer: !1, stencilBuffer: !1 })));
      const D = i === !0 && m.some((v) => v.needsDepthTexture === !0);
      D !== (a.depthTexture !== null) &&
        (D === !0 && u === null && ((u = new yc(E, A)), s === !0 && ((u.format = eo), (u.type = nc))),
        a.dispose(),
        (a.depthTexture = D ? u : null),
        (a.resolveDepthBuffer = D),
        (a.storeMultisampledDepthBuffer = D));
      for (let v = 0; v < m.length; v++) {
        const L = m[v];
        (L.setSize && L.setSize(E, A), D && L.needsDepthTexture === !0 && L.setDepthTexture && L.setDepthTexture(u));
      }
    }),
    (this.begin = function (C, E) {
      if (b || (C.toneMapping === ga && m.length === 0)) return !1;
      if (((y = E), E !== null)) {
        const A = E.width,
          D = E.height;
        (a.width !== A || a.height !== D) && this.setSize(A, D);
      }
      return (S === !1 && C.setRenderTarget(a), (M = C.toneMapping), (C.toneMapping = ga), !0);
    }),
    (this.hasRenderPass = function () {
      return S;
    }),
    (this.end = function (C, E) {
      ((C.toneMapping = M), (b = !0));
      let A = a,
        D = o;
      for (let v = 0; v < m.length; v++) {
        const L = m[v];
        L.enabled !== !1 && (L.render(C, D, A, E), L.needsSwap !== !1 && ((A = D), (D = D === o ? l : o)));
      }
      if (h !== C.outputColorSpace || g !== C.toneMapping) {
        ((h = C.outputColorSpace), (g = C.toneMapping), (p.defines = {}), wn.getTransfer(h) === Xn && (p.defines.SRGB_TRANSFER = ""));
        const v = F6[g];
        (v && (p.defines[v] = ""), (p.needsUpdate = !0));
      }
      ((p.uniforms.tDiffuse.value = A.texture), C.setRenderTarget(y), C.render(d, c), (y = null), (b = !1));
    }),
    (this.isCompositing = function () {
      return b;
    }),
    (this.dispose = function () {
      (a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), f.dispose(), p.dispose());
    }));
}
var ny = new ps(),
  ry = new yc(1, 1),
  iy = new l_(1),
  sy = new A2(),
  ay = new XT(),
  oy = new o_(),
  ly = [],
  cy = [],
  uy = new Float32Array(16),
  py = new Float32Array(9),
  fy = new Float32Array(4);
function Cc(e, t, n) {
  const r = e[0];
  if (r <= 0 || r > 0) return e;
  const i = t * n;
  let s = ly[i];
  if ((s === void 0 && ((s = new Float32Array(i)), (ly[i] = s)), t !== 0)) {
    r.toArray(s, 0);
    for (let a = 1, o = 0; a !== t; ++a) ((o += n), e[a].toArray(s, o));
  }
  return s;
}
function qr(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Vr(e, t) {
  for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function Qd(e, t) {
  let n = cy[t];
  n === void 0 && ((n = new Int32Array(t)), (cy[t] = n));
  for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
  return n;
}
function B6(e, t) {
  const n = this.cache;
  n[0] !== t && (e.uniform1f(this.addr, t), (n[0] = t));
}
function k6(e, t) {
  const n = this.cache;
  if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), (n[0] = t.x), (n[1] = t.y));
  else {
    if (qr(n, t)) return;
    (e.uniform2fv(this.addr, t), Vr(n, t));
  }
}
function j6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z));
  else if (t.r !== void 0)
    (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), (n[0] = t.r), (n[1] = t.g), (n[2] = t.b));
  else {
    if (qr(n, t)) return;
    (e.uniform3fv(this.addr, t), Vr(n, t));
  }
}
function G6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) &&
      (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z), (n[3] = t.w));
  else {
    if (qr(n, t)) return;
    (e.uniform4fv(this.addr, t), Vr(n, t));
  }
}
function q6(e, t) {
  const n = this.cache,
    r = t.elements;
  if (r === void 0) {
    if (qr(n, t)) return;
    (e.uniformMatrix2fv(this.addr, !1, t), Vr(n, t));
  } else {
    if (qr(n, r)) return;
    (fy.set(r), e.uniformMatrix2fv(this.addr, !1, fy), Vr(n, r));
  }
}
function V6(e, t) {
  const n = this.cache,
    r = t.elements;
  if (r === void 0) {
    if (qr(n, t)) return;
    (e.uniformMatrix3fv(this.addr, !1, t), Vr(n, t));
  } else {
    if (qr(n, r)) return;
    (py.set(r), e.uniformMatrix3fv(this.addr, !1, py), Vr(n, r));
  }
}
function H6(e, t) {
  const n = this.cache,
    r = t.elements;
  if (r === void 0) {
    if (qr(n, t)) return;
    (e.uniformMatrix4fv(this.addr, !1, t), Vr(n, t));
  } else {
    if (qr(n, r)) return;
    (uy.set(r), e.uniformMatrix4fv(this.addr, !1, uy), Vr(n, r));
  }
}
function X6(e, t) {
  const n = this.cache;
  n[0] !== t && (e.uniform1i(this.addr, t), (n[0] = t));
}
function W6(e, t) {
  const n = this.cache;
  if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), (n[0] = t.x), (n[1] = t.y));
  else {
    if (qr(n, t)) return;
    (e.uniform2iv(this.addr, t), Vr(n, t));
  }
}
function $6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z));
  else {
    if (qr(n, t)) return;
    (e.uniform3iv(this.addr, t), Vr(n, t));
  }
}
function Y6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) &&
      (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z), (n[3] = t.w));
  else {
    if (qr(n, t)) return;
    (e.uniform4iv(this.addr, t), Vr(n, t));
  }
}
function Z6(e, t) {
  const n = this.cache;
  n[0] !== t && (e.uniform1ui(this.addr, t), (n[0] = t));
}
function J6(e, t) {
  const n = this.cache;
  if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), (n[0] = t.x), (n[1] = t.y));
  else {
    if (qr(n, t)) return;
    (e.uniform2uiv(this.addr, t), Vr(n, t));
  }
}
function Q6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z));
  else {
    if (qr(n, t)) return;
    (e.uniform3uiv(this.addr, t), Vr(n, t));
  }
}
function K6(e, t) {
  const n = this.cache;
  if (t.x !== void 0)
    (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) &&
      (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), (n[0] = t.x), (n[1] = t.y), (n[2] = t.z), (n[3] = t.w));
  else {
    if (qr(n, t)) return;
    (e.uniform4uiv(this.addr, t), Vr(n, t));
  }
}
function Kd(e) {
  return (e.version === 0 && ((e.compareFunction = v2), (e.needsUpdate = !0)), e);
}
function eL(e, t, n) {
  const r = this.cache,
    i = n.allocateTextureUnit();
  r[0] !== i && (e.uniform1i(this.addr, i), (r[0] = i));
  let s;
  (this.type === e.SAMPLER_2D_SHADOW ? (s = Kd(ry)) : (s = ny), n.setTexture2D(t || s, i));
}
function tL(e, t, n) {
  const r = this.cache,
    i = n.allocateTextureUnit();
  (r[0] !== i && (e.uniform1i(this.addr, i), (r[0] = i)), n.setTexture3D(t || ay, i));
}
function nL(e, t, n) {
  const r = this.cache,
    i = n.allocateTextureUnit();
  r[0] !== i && (e.uniform1i(this.addr, i), (r[0] = i));
  let s;
  (this.type === e.SAMPLER_CUBE_SHADOW ? (s = Kd(iy)) : (s = oy), n.setTextureCube(t || s, i));
}
function rL(e, t, n) {
  const r = this.cache,
    i = n.allocateTextureUnit();
  (r[0] !== i && (e.uniform1i(this.addr, i), (r[0] = i)), n.setTexture2DArray(t || sy, i));
}
function iL(e) {
  switch (e) {
    case 5126:
      return B6;
    case 35664:
      return k6;
    case 35665:
      return j6;
    case 35666:
      return G6;
    case 35674:
      return q6;
    case 35675:
      return V6;
    case 35676:
      return H6;
    case 5124:
    case 35670:
      return X6;
    case 35667:
    case 35671:
      return W6;
    case 35668:
    case 35672:
      return $6;
    case 35669:
    case 35673:
      return Y6;
    case 5125:
      return Z6;
    case 36294:
      return J6;
    case 36295:
      return Q6;
    case 36296:
      return K6;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return eL;
    case 35679:
    case 36299:
    case 36307:
      return tL;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return nL;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return rL;
  }
}
function sL(e, t) {
  e.uniform1fv(this.addr, t);
}
function aL(e, t) {
  const n = Cc(t, this.size, 2);
  e.uniform2fv(this.addr, n);
}
function oL(e, t) {
  const n = Cc(t, this.size, 3);
  e.uniform3fv(this.addr, n);
}
function lL(e, t) {
  const n = Cc(t, this.size, 4);
  e.uniform4fv(this.addr, n);
}
function cL(e, t) {
  const n = Cc(t, this.size, 4);
  e.uniformMatrix2fv(this.addr, !1, n);
}
function uL(e, t) {
  const n = Cc(t, this.size, 9);
  e.uniformMatrix3fv(this.addr, !1, n);
}
function pL(e, t) {
  const n = Cc(t, this.size, 16);
  e.uniformMatrix4fv(this.addr, !1, n);
}
function fL(e, t) {
  e.uniform1iv(this.addr, t);
}
function dL(e, t) {
  e.uniform2iv(this.addr, t);
}
function hL(e, t) {
  e.uniform3iv(this.addr, t);
}
function mL(e, t) {
  e.uniform4iv(this.addr, t);
}
function vL(e, t) {
  e.uniform1uiv(this.addr, t);
}
function gL(e, t) {
  e.uniform2uiv(this.addr, t);
}
function bL(e, t) {
  e.uniform3uiv(this.addr, t);
}
function ML(e, t) {
  e.uniform4uiv(this.addr, t);
}
function _L(e, t, n) {
  const r = this.cache,
    i = t.length,
    s = Qd(n, i);
  qr(r, s) || (e.uniform1iv(this.addr, s), Vr(r, s));
  let a;
  this.type === e.SAMPLER_2D_SHADOW ? (a = Kd(ry)) : (a = ny);
  for (let o = 0; o !== i; ++o) n.setTexture2D(t[o] || a, s[o]);
}
function yL(e, t, n) {
  const r = this.cache,
    i = t.length,
    s = Qd(n, i);
  qr(r, s) || (e.uniform1iv(this.addr, s), Vr(r, s));
  for (let a = 0; a !== i; ++a) n.setTexture3D(t[a] || ay, s[a]);
}
function xL(e, t, n) {
  const r = this.cache,
    i = t.length,
    s = Qd(n, i);
  qr(r, s) || (e.uniform1iv(this.addr, s), Vr(r, s));
  let a;
  this.type === e.SAMPLER_CUBE_SHADOW ? (a = Kd(iy)) : (a = oy);
  for (let o = 0; o !== i; ++o) n.setTextureCube(t[o] || a, s[o]);
}
function SL(e, t, n) {
  const r = this.cache,
    i = t.length,
    s = Qd(n, i);
  qr(r, s) || (e.uniform1iv(this.addr, s), Vr(r, s));
  for (let a = 0; a !== i; ++a) n.setTexture2DArray(t[a] || sy, s[a]);
}
function EL(e) {
  switch (e) {
    case 5126:
      return sL;
    case 35664:
      return aL;
    case 35665:
      return oL;
    case 35666:
      return lL;
    case 35674:
      return cL;
    case 35675:
      return uL;
    case 35676:
      return pL;
    case 5124:
    case 35670:
      return fL;
    case 35667:
    case 35671:
      return dL;
    case 35668:
    case 35672:
      return hL;
    case 35669:
    case 35673:
      return mL;
    case 5125:
      return vL;
    case 36294:
      return gL;
    case 36295:
      return bL;
    case 36296:
      return ML;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return _L;
    case 35679:
    case 36299:
    case 36307:
      return yL;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return xL;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return SL;
  }
}
var wL = class {
    constructor(e, t, n) {
      ((this.id = e), (this.addr = n), (this.cache = []), (this.type = t.type), (this.setValue = iL(t.type)));
    }
  },
  AL = class {
    constructor(e, t, n) {
      ((this.id = e), (this.addr = n), (this.cache = []), (this.type = t.type), (this.size = t.size), (this.setValue = EL(t.type)));
    }
  },
  TL = class {
    constructor(e) {
      ((this.id = e), (this.seq = []), (this.map = {}));
    }
    setValue(e, t, n) {
      const r = this.seq;
      for (let i = 0, s = r.length; i !== s; ++i) {
        const a = r[i];
        a.setValue(e, t[a.id], n);
      }
    }
  },
  c1 = /(\w+)(\])?(\[|\.)?/g;
function dy(e, t) {
  (e.seq.push(t), (e.map[t.id] = t));
}
function PL(e, t, n) {
  const r = e.name,
    i = r.length;
  for (c1.lastIndex = 0; ;) {
    const s = c1.exec(r),
      a = c1.lastIndex;
    let o = s[1];
    const l = s[2] === "]",
      u = s[3];
    if ((l && (o = o | 0), u === void 0 || (u === "[" && a + 2 === i))) {
      dy(n, u === void 0 ? new wL(o, e, t) : new AL(o, e, t));
      break;
    } else {
      let p = n.map[o];
      (p === void 0 && ((p = new TL(o)), dy(n, p)), (n = p));
    }
  }
}
var eh = class {
  constructor(e, t) {
    ((this.seq = []), (this.map = {}));
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const a = e.getActiveUniform(t, s),
        o = e.getUniformLocation(t, a.name);
      PL(a, o, this);
    }
    const r = [],
      i = [];
    for (const s of this.seq)
      s.type === e.SAMPLER_2D_SHADOW || s.type === e.SAMPLER_CUBE_SHADOW || s.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(s) : i.push(s);
    r.length > 0 && (this.seq = r.concat(i));
  }
  setValue(e, t, n, r) {
    const i = this.map[t];
    i !== void 0 && i.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let i = 0, s = t.length; i !== s; ++i) {
      const a = t[i],
        o = n[a.id];
      o.needsUpdate !== !1 && a.setValue(e, o.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, i = e.length; r !== i; ++r) {
      const s = e[r];
      s.id in t && n.push(s);
    }
    return n;
  }
};
function hy(e, t, n) {
  const r = e.createShader(t);
  return (e.shaderSource(r, n), e.compileShader(r), r);
}
var RL = 37297,
  CL = 0;
function LL(e, t) {
  const n = e.split(`
`),
    r = [],
    i = Math.max(t - 6, 0),
    s = Math.min(t + 6, n.length);
  for (let a = i; a < s; a++) {
    const o = a + 1;
    r.push(`${o === t ? ">" : " "} ${o}: ${n[a]}`);
  }
  return r.join(`
`);
}
var my = new vn();
function IL(e) {
  wn._getMatrix(my, wn.workingColorSpace, e);
  const t = `mat3( ${my.elements.map((n) => n.toFixed(4))} )`;
  switch (wn.getTransfer(e)) {
    case ld:
      return [t, "LinearTransferOETF"];
    case Xn:
      return [t, "sRGBTransferOETF"];
    default:
      return (Kt("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"]);
  }
}
function vy(e, t, n) {
  const r = e.getShaderParameter(t, e.COMPILE_STATUS),
    s = (e.getShaderInfoLog(t) || "").trim();
  if (r && s === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(s);
  if (a) {
    const o = parseInt(a[1]);
    return (
      n.toUpperCase() +
      `

` +
      s +
      `

` +
      LL(e.getShaderSource(t), o)
    );
  } else return s;
}
function DL(e, t) {
  const n = IL(t);
  return [`vec4 ${e}( vec4 value ) {`, `	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
var NL = { [YM]: "Linear", [ZM]: "Reinhard", [JM]: "Cineon", [QM]: "ACESFilmic", [e2]: "AgX", [t2]: "Neutral", [KM]: "Custom" };
function OL(e, t) {
  const n = NL[t];
  return n === void 0
    ? (Kt("WebGLProgram: Unsupported toneMapping:", t), "vec3 " + e + "( vec3 color ) { return LinearToneMapping( color ); }")
    : "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
var th = new Ne();
function UL() {
  wn.getLuminanceCoefficients(th);
  const e = th.x.toFixed(4),
    t = th.y.toFixed(4),
    n = th.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${e}, ${t}, ${n} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function FL(e) {
  return [
    e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(Mp).join(`
`);
}
function zL(e) {
  const t = [];
  for (const n in e) {
    const r = e[n];
    r !== !1 && t.push("#define " + n + " " + r);
  }
  return t.join(`
`);
}
function BL(e, t) {
  const n = {},
    r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < r; i++) {
    const s = e.getActiveAttrib(t, i),
      a = s.name;
    let o = 1;
    (s.type === e.FLOAT_MAT2 && (o = 2),
      s.type === e.FLOAT_MAT3 && (o = 3),
      s.type === e.FLOAT_MAT4 && (o = 4),
      (n[a] = { type: s.type, location: e.getAttribLocation(t, a), locationSize: o }));
  }
  return n;
}
function Mp(e) {
  return e !== "";
}
function gy(e, t) {
  const n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return e
    .replace(/NUM_SUN_LIGHTS/g, t.numSunLights)
    .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, n)
    .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
    .replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows)
    .replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function by(e, t) {
  return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var kL = /^[ \t]*#include +<([\w\d./]+)>/gm;
function u1(e) {
  return e.replace(kL, jL);
}
function jL(e, t) {
  const n = yn[t];
  if (n === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
  return u1(n);
}
var GL =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function My(e) {
  return e.replace(GL, qL);
}
function qL(e, t, n, r) {
  let i = "";
  for (let s = parseInt(t); s < parseInt(n); s++) i += r.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return i;
}
function _y(e) {
  let t = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
  return (
    e.precision === "highp"
      ? (t += `
#define HIGH_PRECISION`)
      : e.precision === "mediump"
        ? (t += `
#define MEDIUM_PRECISION`)
        : e.precision === "lowp" &&
          (t += `
#define LOW_PRECISION`),
    t
  );
}
var VL = { [ku]: "SHADOWMAP_TYPE_PCF", [ju]: "SHADOWMAP_TYPE_VSM" };
function HL(e) {
  return VL[e.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var XL = { [Vu]: "ENVMAP_MODE_REFRACTION" };
function WL(e) {
  return e.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : XL[e.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var $L = { [$M]: "ENVMAP_BLENDING_MULTIPLY", [lT]: "ENVMAP_BLENDING_MIX", [cT]: "ENVMAP_BLENDING_ADD" };
function YL(e) {
  return e.envMap === !1 ? "ENVMAP_BLENDING_NONE" : $L[e.combine] || "ENVMAP_BLENDING_NONE";
}
function ZL(e, t, n, r) {
  const i = e.getContext(),
    s = n.defines;
  let a = n.vertexShader,
    o = n.fragmentShader;
  const l = HL(n),
    u = n.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE",
    f = WL(n),
    p = YL(n),
    d = FL(n),
    c = zL(s),
    h = i.createProgram();
  let g,
    b,
    M = n.glslVersion
      ? "#version " +
        n.glslVersion +
        `
`
      : "";
  (n.isRawShaderMaterial
    ? ((g = ["#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, c].filter(Mp).join(`
`)),
      g.length > 0 &&
        (g += `
`),
      (b = ["#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, c].filter(Mp).join(`
`)),
      b.length > 0 &&
        (b += `
`))
    : ((g = [
        _y(n),
        "#define SHADER_TYPE " + n.shaderType,
        "#define SHADER_NAME " + n.shaderName,
        c,
        n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        n.batching ? "#define USE_BATCHING" : "",
        n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        n.instancing ? "#define USE_INSTANCING" : "",
        n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        n.useFog && n.fog ? "#define USE_FOG" : "",
        n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
        n.map ? "#define USE_MAP" : "",
        n.envMap ? "#define USE_ENVMAP" : "",
        n.envMap ? "#define " + f : "",
        n.lightMap ? "#define USE_LIGHTMAP" : "",
        n.aoMap ? "#define USE_AOMAP" : "",
        n.bumpMap ? "#define USE_BUMPMAP" : "",
        n.normalMap ? "#define USE_NORMALMAP" : "",
        n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        n.anisotropy ? "#define USE_ANISOTROPY" : "",
        n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        n.specularMap ? "#define USE_SPECULARMAP" : "",
        n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        n.metalnessMap ? "#define USE_METALNESSMAP" : "",
        n.alphaMap ? "#define USE_ALPHAMAP" : "",
        n.alphaHash ? "#define USE_ALPHAHASH" : "",
        n.transmission ? "#define USE_TRANSMISSION" : "",
        n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        n.mapUv ? "#define MAP_UV " + n.mapUv : "",
        n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
        n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
        n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
        n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
        n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
        n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
        n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
        n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
        n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
        n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
        n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
        n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
        n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
        n.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + n.diffuseRoughnessMapUv : "",
        n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
        n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
        n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
        n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
        n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
        n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
        n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
        n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
        n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
        n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
        n.vertexNormals ? "#define HAS_NORMAL" : "",
        n.vertexColors ? "#define USE_COLOR" : "",
        n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        n.vertexUv1s ? "#define USE_UV1" : "",
        n.vertexUv2s ? "#define USE_UV2" : "",
        n.vertexUv3s ? "#define USE_UV3" : "",
        n.pointsUvs ? "#define USE_POINTS_UV" : "",
        n.flatShading ? "#define FLAT_SHADED" : "",
        n.skinning ? "#define USE_SKINNING" : "",
        n.morphTargets ? "#define USE_MORPHTARGETS" : "",
        n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        n.morphColors ? "#define USE_MORPHCOLORS" : "",
        n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
        n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
        n.doubleSided ? "#define DOUBLE_SIDED" : "",
        n.flipSided ? "#define FLIP_SIDED" : "",
        n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        n.shadowMapEnabled ? "#define " + l : "",
        n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(Mp).join(`
`)),
      (b = [
        _y(n),
        "#define SHADER_TYPE " + n.shaderType,
        "#define SHADER_NAME " + n.shaderName,
        c,
        n.useFog && n.fog ? "#define USE_FOG" : "",
        n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
        n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        n.map ? "#define USE_MAP" : "",
        n.matcap ? "#define USE_MATCAP" : "",
        n.envMap ? "#define USE_ENVMAP" : "",
        n.envMap ? "#define " + u : "",
        n.envMap ? "#define " + f : "",
        n.envMap ? "#define " + p : "",
        n.envMapPMREM ? "#define ENVMAP_MAX_LOD " + n.envMapMaxLod + ".0" : "",
        n.envMapPMREM ? "#define ENVMAP_SIZE " + n.envMapSize + ".0" : "",
        n.lightMap ? "#define USE_LIGHTMAP" : "",
        n.aoMap ? "#define USE_AOMAP" : "",
        n.bumpMap ? "#define USE_BUMPMAP" : "",
        n.normalMap ? "#define USE_NORMALMAP" : "",
        n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        n.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
        n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        n.anisotropy ? "#define USE_ANISOTROPY" : "",
        n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        n.clearcoat ? "#define USE_CLEARCOAT" : "",
        n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        n.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
        n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        n.dispersion ? "#define USE_DISPERSION" : "",
        n.retroreflection ? "#define USE_RETROREFLECTION" : "",
        n.iridescence ? "#define USE_IRIDESCENCE" : "",
        n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        n.specularMap ? "#define USE_SPECULARMAP" : "",
        n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        n.metalnessMap ? "#define USE_METALNESSMAP" : "",
        n.alphaMap ? "#define USE_ALPHAMAP" : "",
        n.alphaTest ? "#define USE_ALPHATEST" : "",
        n.alphaHash ? "#define USE_ALPHAHASH" : "",
        n.sheen ? "#define USE_SHEEN" : "",
        n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        n.transmission ? "#define USE_TRANSMISSION" : "",
        n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
        n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
        n.vertexAlphas || n.batchingColor ? "#define USE_COLOR_ALPHA" : "",
        n.vertexUv1s ? "#define USE_UV1" : "",
        n.vertexUv2s ? "#define USE_UV2" : "",
        n.vertexUv3s ? "#define USE_UV3" : "",
        n.pointsUvs ? "#define USE_POINTS_UV" : "",
        n.gradientMap ? "#define USE_GRADIENTMAP" : "",
        n.flatShading ? "#define FLAT_SHADED" : "",
        n.doubleSided ? "#define DOUBLE_SIDED" : "",
        n.flipSided ? "#define FLIP_SIDED" : "",
        n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        n.shadowMapEnabled ? "#define " + l : "",
        n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        n.toneMapping !== ga ? "#define TONE_MAPPING" : "",
        n.toneMapping !== ga ? yn.tonemapping_pars_fragment : "",
        n.toneMapping !== ga ? OL("toneMapping", n.toneMapping) : "",
        n.dithering ? "#define DITHERING" : "",
        n.opaque ? "#define OPAQUE" : "",
        yn.colorspace_pars_fragment,
        DL("linearToOutputTexel", n.outputColorSpace),
        UL(),
        n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
        `
`,
      ].filter(Mp).join(`
`))),
    (a = u1(a)),
    (a = gy(a, n)),
    (a = by(a, n)),
    (o = u1(o)),
    (o = gy(o, n)),
    (o = by(o, n)),
    (a = My(a)),
    (o = My(o)),
    n.isRawShaderMaterial !== !0 &&
      ((M = `#version 300 es
`),
      (g =
        [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        g),
      (b =
        [
          "#define varying in",
          n.glslVersion === b2 ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          n.glslVersion === b2 ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        b)));
  const y = M + g + a,
    m = M + b + o,
    S = hy(i, i.VERTEX_SHADER, y),
    C = hy(i, i.FRAGMENT_SHADER, m);
  (i.attachShader(h, S),
    i.attachShader(h, C),
    n.index0AttributeName !== void 0
      ? i.bindAttribLocation(h, 0, n.index0AttributeName)
      : n.hasPositionAttribute === !0 && i.bindAttribLocation(h, 0, "position"),
    i.linkProgram(h));
  function E(L) {
    if (e.debug.checkShaderErrors) {
      const w = i.getProgramInfoLog(h) || "",
        R = i.getShaderInfoLog(S) || "",
        I = i.getShaderInfoLog(C) || "",
        _ = w.trim(),
        P = R.trim(),
        z = I.trim();
      let x = !0,
        T = !0;
      if (i.getProgramParameter(h, i.LINK_STATUS) === !1)
        if (((x = !1), typeof e.debug.onShaderError == "function")) e.debug.onShaderError(i, h, S, C);
        else {
          const O = vy(i, S, "vertex"),
            N = vy(i, C, "fragment");
          cn(
            "WebGLProgram: Shader Error " +
              i.getError() +
              " - VALIDATE_STATUS " +
              i.getProgramParameter(h, i.VALIDATE_STATUS) +
              `

Material Name: ` +
              L.name +
              `
Material Type: ` +
              L.type +
              `

Program Info Log: ` +
              _ +
              `
` +
              O +
              `
` +
              N,
          );
        }
      else _ !== "" ? Kt("WebGLProgram: Program Info Log:", _) : (P === "" || z === "") && (T = !1);
      T && (L.diagnostics = { runnable: x, programLog: _, vertexShader: { log: P, prefix: g }, fragmentShader: { log: z, prefix: b } });
    }
    (i.deleteShader(S), i.deleteShader(C), (A = new eh(i, h)), (D = BL(i, h)));
  }
  let A;
  this.getUniforms = function () {
    return (A === void 0 && E(this), A);
  };
  let D;
  this.getAttributes = function () {
    return (D === void 0 && E(this), D);
  };
  let v = n.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (v === !1 && (v = i.getProgramParameter(h, RL)), v);
    }),
    (this.destroy = function () {
      (r.releaseStatesOfProgram(this), i.deleteProgram(h), (this.program = void 0));
    }),
    (this.type = n.shaderType),
    (this.name = n.shaderName),
    (this.id = CL++),
    (this.cacheKey = t),
    (this.usedTimes = 1),
    (this.program = h),
    (this.vertexShader = S),
    (this.fragmentShader = C),
    this
  );
}
var JL = 0,
  QL = class {
    constructor() {
      ((this.shaderCache = new Map()), (this.materialCache = new Map()));
    }
    update(e, t, n) {
      const r = this._getShaderCacheForMaterial(e);
      return (r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this);
    }
    remove(e) {
      const t = this.materialCache.get(e);
      for (const n of t) (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
      return (this.materialCache.delete(e), this);
    }
    getVertexShaderStage(e) {
      return this._getShaderStage(e.vertexShader);
    }
    getFragmentShaderStage(e) {
      return this._getShaderStage(e.fragmentShader);
    }
    dispose() {
      (this.shaderCache.clear(), this.materialCache.clear());
    }
    _getShaderCacheForMaterial(e) {
      const t = this.materialCache;
      let n = t.get(e);
      return (n === void 0 && ((n = new Set()), t.set(e, n)), n);
    }
    _getShaderStage(e) {
      const t = this.shaderCache;
      let n = t.get(e);
      return (n === void 0 && ((n = new KL(e)), t.set(e, n)), n);
    }
  },
  KL = class {
    constructor(e) {
      ((this.id = JL++), (this.code = e), (this.usedTimes = 0));
    }
  };
function eI(e) {
  return e === qo || e === id || e === sd;
}
function tI(e, t, n, r, i, s) {
  const a = new _v(),
    o = new QL(),
    l = new Set(),
    u = [],
    f = new Map(),
    p = r.logarithmicDepthBuffer,
    d = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distance",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function c(A) {
    return (l.add(A), A === 0 ? "uv" : `uv${A}`);
  }
  function h(A, D, v, L, w, R) {
    const I = L.fog,
      _ = w.geometry,
      P = A.isMeshStandardMaterial || A.isMeshLambertMaterial || A.isMeshPhongMaterial ? L.environment : null,
      z = A.isMeshStandardMaterial || (A.isMeshLambertMaterial && !A.envMap) || (A.isMeshPhongMaterial && !A.envMap),
      x = t.get(A.envMap || P, z),
      T = d[A.type];
    let O = r.precision;
    A.precision !== null &&
      ((O = r.getMaxPrecision(A.precision)),
      O !== A.precision && Kt("WebGLProgram.getParameters:", A.precision, "not supported, using", O, "instead."));
    const N = _.morphAttributes.position || _.morphAttributes.normal || _.morphAttributes.color,
      q = N !== void 0 ? N.length : 0;
    let k = 0;
    (_.morphAttributes.position !== void 0 && (k = 1), _.morphAttributes.normal !== void 0 && (k = 2), _.morphAttributes.color !== void 0 && (k = 3));
    let W, V, oe, j;
    if (T) {
      const Ue = Js[T];
      ((W = Ue.vertexShader), (V = Ue.fragmentShader));
    } else {
      ((W = A.vertexShader), (V = A.fragmentShader));
      const Ue = o.getVertexShaderStage(A),
        Fe = o.getFragmentShaderStage(A);
      (o.update(A, Ue, Fe), (oe = Ue.id), (j = Fe.id));
    }
    const te = e.getRenderTarget(),
      Z = e.state.buffers.depth.getReversed(),
      me = w.isInstancedMesh === !0,
      B = w.isBatchedMesh === !0,
      Y = !!A.map,
      H = !!A.matcap,
      K = !!x,
      ne = K && x.isPMREMTexture === !0,
      Q = !!A.aoMap,
      se = !!A.lightMap,
      he = !!A.bumpMap && A.wireframe === !1,
      Ee = !!A.normalMap,
      Ae = !!A.displacementMap,
      le = !!A.emissiveMap,
      Pe = !!A.metalnessMap,
      ke = !!A.roughnessMap,
      de = A.anisotropy > 0,
      Oe = A.clearcoat > 0,
      ye = A.diffuseRoughness > 0,
      Le = A.dispersion > 0,
      ee = A.retroreflectivity > 0,
      Ce = A.iridescence > 0,
      De = A.sheen > 0,
      qe = A.transmission > 0,
      $e = de && !!A.anisotropyMap,
      ae = Oe && !!A.clearcoatMap,
      $ = Oe && !!A.clearcoatNormalMap,
      be = Oe && !!A.clearcoatRoughnessMap,
      Ie = ye && !!A.diffuseRoughnessMap,
      Ge = Ce && !!A.iridescenceMap,
      We = Ce && !!A.iridescenceThicknessMap,
      Je = De && !!A.sheenColorMap,
      ze = De && !!A.sheenRoughnessMap,
      je = !!A.specularMap,
      nt = !!A.specularColorMap,
      xe = !!A.specularIntensityMap,
      Ye = qe && !!A.transmissionMap,
      ce = qe && !!A.thicknessMap,
      _e = !!A.gradientMap,
      ue = !!A.alphaMap,
      we = A.alphaTest > 0,
      Qe = !!A.alphaHash,
      Ze = !!A.extensions;
    let He = ga;
    A.toneMapped && (te === null || te.isXRRenderTarget === !0) && (He = e.toneMapping);
    const fe = ne ? (x.isCompressedCubeTexture ? x.image[0].mipmaps : x.mipmaps) : null,
      Xe = {
        shaderID: T,
        shaderType: A.type,
        shaderName: A.name,
        vertexShader: W,
        fragmentShader: V,
        defines: A.defines,
        customVertexShaderID: oe,
        customFragmentShaderID: j,
        isRawShaderMaterial: A.isRawShaderMaterial === !0,
        glslVersion: A.glslVersion,
        precision: O,
        batching: B,
        batchingColor: B && w._colorsTexture !== null,
        instancing: me,
        instancingColor: me && w.instanceColor !== null,
        instancingMorph: me && w.morphTexture !== null,
        outputColorSpace: te === null ? e.outputColorSpace : te.isXRRenderTarget === !0 ? te.texture.colorSpace : wn.workingColorSpace,
        alphaToCoverage: !!A.alphaToCoverage,
        map: Y,
        matcap: H,
        envMap: K,
        envMapMode: K && x.mapping,
        envMapPMREM: ne,
        envMapMaxLod: ne ? fe.length - 1 : null,
        envMapSize: ne ? fe[0].width : null,
        aoMap: Q,
        lightMap: se,
        bumpMap: he,
        normalMap: Ee,
        displacementMap: Ae,
        emissiveMap: le,
        normalMapObjectSpace: Ee && A.normalMapType === dT,
        normalMapTangentSpace: Ee && A.normalMapType === uv,
        packedNormalMap: Ee && A.normalMapType === uv && eI(A.normalMap.format),
        metalnessMap: Pe,
        roughnessMap: ke,
        anisotropy: de,
        anisotropyMap: $e,
        clearcoat: Oe,
        clearcoatMap: ae,
        clearcoatNormalMap: $,
        clearcoatRoughnessMap: be,
        diffuseRoughness: ye,
        diffuseRoughnessMap: Ie,
        dispersion: Le,
        retroreflection: ee,
        iridescence: Ce,
        iridescenceMap: Ge,
        iridescenceThicknessMap: We,
        sheen: De,
        sheenColorMap: Je,
        sheenRoughnessMap: ze,
        specularMap: je,
        specularColorMap: nt,
        specularIntensityMap: xe,
        transmission: qe,
        transmissionMap: Ye,
        thicknessMap: ce,
        gradientMap: _e,
        opaque: A.transparent === !1 && A.blending === Gu && A.alphaToCoverage === !1,
        alphaMap: ue,
        alphaTest: we,
        alphaHash: Qe,
        combine: A.combine,
        mapUv: Y && c(A.map.channel),
        aoMapUv: Q && c(A.aoMap.channel),
        lightMapUv: se && c(A.lightMap.channel),
        bumpMapUv: he && c(A.bumpMap.channel),
        normalMapUv: Ee && c(A.normalMap.channel),
        displacementMapUv: Ae && c(A.displacementMap.channel),
        emissiveMapUv: le && c(A.emissiveMap.channel),
        metalnessMapUv: Pe && c(A.metalnessMap.channel),
        roughnessMapUv: ke && c(A.roughnessMap.channel),
        anisotropyMapUv: $e && c(A.anisotropyMap.channel),
        clearcoatMapUv: ae && c(A.clearcoatMap.channel),
        clearcoatNormalMapUv: $ && c(A.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: be && c(A.clearcoatRoughnessMap.channel),
        diffuseRoughnessMapUv: Ie && c(A.diffuseRoughnessMap.channel),
        iridescenceMapUv: Ge && c(A.iridescenceMap.channel),
        iridescenceThicknessMapUv: We && c(A.iridescenceThicknessMap.channel),
        sheenColorMapUv: Je && c(A.sheenColorMap.channel),
        sheenRoughnessMapUv: ze && c(A.sheenRoughnessMap.channel),
        specularMapUv: je && c(A.specularMap.channel),
        specularColorMapUv: nt && c(A.specularColorMap.channel),
        specularIntensityMapUv: xe && c(A.specularIntensityMap.channel),
        transmissionMapUv: Ye && c(A.transmissionMap.channel),
        thicknessMapUv: ce && c(A.thicknessMap.channel),
        alphaMapUv: ue && c(A.alphaMap.channel),
        vertexTangents: !!_.attributes.tangent && (Ee || de),
        vertexNormals: !!_.attributes.normal,
        vertexColors: A.vertexColors,
        vertexAlphas: A.vertexColors === !0 && !!_.attributes.color && _.attributes.color.itemSize === 4,
        pointsUvs: w.isPoints === !0 && !!_.attributes.uv && (Y || ue),
        fog: !!I,
        useFog: A.fog === !0,
        fogExp2: !!I && I.isFogExp2,
        flatShading:
          A.wireframe === !1 &&
          (A.flatShading === !0 ||
            (_.attributes.normal === void 0 &&
              Ee === !1 &&
              (A.isMeshLambertMaterial || A.isMeshPhongMaterial || A.isMeshStandardMaterial || A.isMeshPhysicalMaterial))),
        sizeAttenuation: A.sizeAttenuation === !0,
        logarithmicDepthBuffer: p,
        reversedDepthBuffer: Z,
        skinning: w.isSkinnedMesh === !0,
        hasPositionAttribute: _.attributes.position !== void 0,
        morphTargets: _.morphAttributes.position !== void 0,
        morphNormals: _.morphAttributes.normal !== void 0,
        morphColors: _.morphAttributes.color !== void 0,
        morphTargetsCount: q,
        morphTextureStride: k,
        numSunLights: D.sun.length,
        numDirLights: D.directional.length,
        numPointLights: D.point.length,
        numSpotLights: D.spot.length,
        numSpotLightMaps: D.spotLightMap.length,
        numRectAreaLights: D.rectArea.length,
        numHemiLights: D.hemi.length,
        numSunLightShadows: D.sunShadowMap.length,
        numDirLightShadows: D.directionalShadowMap.length,
        numPointLightShadows: D.pointShadowMap.length,
        numSpotLightShadows: D.spotShadowMap.length,
        numSpotLightShadowsWithMaps: D.numSpotLightShadowsWithMaps,
        numLightProbes: D.numLightProbes,
        numLightProbeGrids: R.filter((Ue) => Ue.texture !== null).length,
        numClippingPlanes: s.numPlanes,
        numClipIntersection: s.numIntersection,
        dithering: A.dithering,
        shadowMapEnabled: e.shadowMap.enabled && v.length > 0,
        shadowMapType: e.shadowMap.type,
        toneMapping: He,
        decodeVideoTexture: Y && A.map.isVideoTexture === !0 && wn.getTransfer(A.map.colorSpace) === Xn,
        decodeVideoTextureEmissive: le && A.emissiveMap.isVideoTexture === !0 && wn.getTransfer(A.emissiveMap.colorSpace) === Xn,
        premultipliedAlpha: A.premultipliedAlpha,
        doubleSided: A.side === rr,
        flipSided: A.side === Kr,
        useDepthPacking: A.depthPacking >= 0,
        depthPacking: A.depthPacking || 0,
        index0AttributeName: A.index0AttributeName,
        extensionClipCullDistance: Ze && A.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw: ((Ze && A.extensions.multiDraw === !0) || B) && n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: A.customProgramCacheKey(),
      };
    return ((Xe.vertexUv1s = l.has(1)), (Xe.vertexUv2s = l.has(2)), (Xe.vertexUv3s = l.has(3)), l.clear(), Xe);
  }
  function g(A) {
    const D = [];
    if ((A.shaderID ? D.push(A.shaderID) : (D.push(A.customVertexShaderID), D.push(A.customFragmentShaderID)), A.defines !== void 0))
      for (const v in A.defines) (D.push(v), D.push(A.defines[v]));
    return (A.isRawShaderMaterial === !1 && (b(D, A), M(D, A), D.push(e.outputColorSpace)), D.push(A.customProgramCacheKey), D.join());
  }
  function b(A, D) {
    (A.push(D.precision),
      A.push(D.outputColorSpace),
      A.push(D.envMapMode),
      A.push(D.envMapPMREM),
      A.push(D.envMapMaxLod),
      A.push(D.envMapSize),
      A.push(D.mapUv),
      A.push(D.alphaMapUv),
      A.push(D.lightMapUv),
      A.push(D.aoMapUv),
      A.push(D.bumpMapUv),
      A.push(D.normalMapUv),
      A.push(D.displacementMapUv),
      A.push(D.emissiveMapUv),
      A.push(D.metalnessMapUv),
      A.push(D.roughnessMapUv),
      A.push(D.anisotropyMapUv),
      A.push(D.clearcoatMapUv),
      A.push(D.clearcoatNormalMapUv),
      A.push(D.clearcoatRoughnessMapUv),
      A.push(D.diffuseRoughnessMapUv),
      A.push(D.iridescenceMapUv),
      A.push(D.iridescenceThicknessMapUv),
      A.push(D.sheenColorMapUv),
      A.push(D.sheenRoughnessMapUv),
      A.push(D.specularMapUv),
      A.push(D.specularColorMapUv),
      A.push(D.specularIntensityMapUv),
      A.push(D.transmissionMapUv),
      A.push(D.thicknessMapUv),
      A.push(D.combine),
      A.push(D.fogExp2),
      A.push(D.sizeAttenuation),
      A.push(D.morphTargetsCount),
      A.push(D.numSunLights),
      A.push(D.numDirLights),
      A.push(D.numPointLights),
      A.push(D.numSpotLights),
      A.push(D.numSpotLightMaps),
      A.push(D.numHemiLights),
      A.push(D.numRectAreaLights),
      A.push(D.numSunLightShadows),
      A.push(D.numDirLightShadows),
      A.push(D.numPointLightShadows),
      A.push(D.numSpotLightShadows),
      A.push(D.numSpotLightShadowsWithMaps),
      A.push(D.numLightProbes),
      A.push(D.numLightProbeGrids),
      A.push(D.shadowMapType),
      A.push(D.toneMapping),
      A.push(D.numClippingPlanes),
      A.push(D.numClipIntersection),
      A.push(D.depthPacking));
  }
  function M(A, D) {
    (a.disableAll(),
      D.instancing && a.enable(0),
      D.instancingColor && a.enable(1),
      D.instancingMorph && a.enable(2),
      D.matcap && a.enable(3),
      D.envMap && a.enable(4),
      D.normalMapObjectSpace && a.enable(5),
      D.normalMapTangentSpace && a.enable(6),
      D.clearcoat && a.enable(7),
      D.iridescence && a.enable(8),
      D.alphaTest && a.enable(9),
      D.vertexColors && a.enable(10),
      D.vertexAlphas && a.enable(11),
      D.vertexUv1s && a.enable(12),
      D.vertexUv2s && a.enable(13),
      D.vertexUv3s && a.enable(14),
      D.vertexTangents && a.enable(15),
      D.anisotropy && a.enable(16),
      D.alphaHash && a.enable(17),
      D.batching && a.enable(18),
      D.dispersion && a.enable(19),
      D.retroreflection && a.enable(24),
      D.diffuseRoughness && a.enable(25),
      D.batchingColor && a.enable(20),
      D.gradientMap && a.enable(21),
      D.packedNormalMap && a.enable(22),
      D.vertexNormals && a.enable(23),
      A.push(a.mask),
      a.disableAll(),
      D.fog && a.enable(0),
      D.useFog && a.enable(1),
      D.flatShading && a.enable(2),
      D.logarithmicDepthBuffer && a.enable(3),
      D.reversedDepthBuffer && a.enable(4),
      D.skinning && a.enable(5),
      D.morphTargets && a.enable(6),
      D.morphNormals && a.enable(7),
      D.morphColors && a.enable(8),
      D.premultipliedAlpha && a.enable(9),
      D.shadowMapEnabled && a.enable(10),
      D.doubleSided && a.enable(11),
      D.flipSided && a.enable(12),
      D.useDepthPacking && a.enable(13),
      D.dithering && a.enable(14),
      D.transmission && a.enable(15),
      D.sheen && a.enable(16),
      D.opaque && a.enable(17),
      D.pointsUvs && a.enable(18),
      D.decodeVideoTexture && a.enable(19),
      D.decodeVideoTextureEmissive && a.enable(20),
      D.alphaToCoverage && a.enable(21),
      D.numLightProbeGrids > 0 && a.enable(22),
      D.hasPositionAttribute && a.enable(23),
      A.push(a.mask));
  }
  function y(A) {
    const D = d[A.type];
    let v;
    if (D) {
      const L = Js[D];
      v = Q4.clone(L.uniforms);
    } else v = A.uniforms;
    return v;
  }
  function m(A, D) {
    let v = f.get(D);
    return (v !== void 0 ? ++v.usedTimes : ((v = new ZL(e, D, A, i)), u.push(v), f.set(D, v)), v);
  }
  function S(A) {
    if (--A.usedTimes === 0) {
      const D = u.indexOf(A);
      ((u[D] = u[u.length - 1]), u.pop(), f.delete(A.cacheKey), A.destroy());
    }
  }
  function C(A) {
    o.remove(A);
  }
  function E() {
    o.dispose();
  }
  return {
    getParameters: h,
    getProgramCacheKey: g,
    getUniforms: y,
    acquireProgram: m,
    releaseProgram: S,
    releaseShaderCache: C,
    programs: u,
    dispose: E,
  };
}
function nI() {
  let e = new WeakMap();
  function t(a) {
    return e.has(a);
  }
  function n(a) {
    let o = e.get(a);
    return (o === void 0 && ((o = {}), e.set(a, o)), o);
  }
  function r(a) {
    e.delete(a);
  }
  function i(a, o, l) {
    e.get(a)[o] = l;
  }
  function s() {
    e = new WeakMap();
  }
  return { has: t, get: n, remove: r, update: i, dispose: s };
}
function rI(e, t) {
  return e.groupOrder !== t.groupOrder
    ? e.groupOrder - t.groupOrder
    : e.renderOrder !== t.renderOrder
      ? e.renderOrder - t.renderOrder
      : e.material.id !== t.material.id
        ? e.material.id - t.material.id
        : e.materialVariant !== t.materialVariant
          ? e.materialVariant - t.materialVariant
          : e.z !== t.z
            ? e.z - t.z
            : e.id - t.id;
}
function yy(e, t) {
  return e.groupOrder !== t.groupOrder
    ? e.groupOrder - t.groupOrder
    : e.renderOrder !== t.renderOrder
      ? e.renderOrder - t.renderOrder
      : e.z !== t.z
        ? t.z - e.z
        : e.id - t.id;
}
function xy() {
  const e = [];
  let t = 0;
  const n = [],
    r = [],
    i = [];
  function s() {
    ((t = 0), (n.length = 0), (r.length = 0), (i.length = 0));
  }
  function a(d) {
    let c = 0;
    return (d.isInstancedMesh && (c += 2), d.isSkinnedMesh && (c += 1), c);
  }
  function o(d, c, h, g, b, M) {
    let y = e[t];
    return (
      y === void 0
        ? ((y = { id: d.id, object: d, geometry: c, material: h, materialVariant: a(d), groupOrder: g, renderOrder: d.renderOrder, z: b, group: M }),
          (e[t] = y))
        : ((y.id = d.id),
          (y.object = d),
          (y.geometry = c),
          (y.material = h),
          (y.materialVariant = a(d)),
          (y.groupOrder = g),
          (y.renderOrder = d.renderOrder),
          (y.z = b),
          (y.group = M)),
      t++,
      y
    );
  }
  function l(d, c, h, g, b, M, y) {
    y.reversedDepth === !0 && (b = -b);
    const m = o(d, c, h, g, b, M);
    h.transmission > 0 ? r.push(m) : h.transparent === !0 ? i.push(m) : n.push(m);
  }
  function u(d, c, h, g, b, M) {
    const y = o(d, c, h, g, b, M);
    h.transmission > 0 ? r.unshift(y) : h.transparent === !0 ? i.unshift(y) : n.unshift(y);
  }
  function f(d, c) {
    (n.length > 1 && n.sort(d || rI), r.length > 1 && r.sort(c || yy), i.length > 1 && i.sort(c || yy));
  }
  function p() {
    for (let d = t, c = e.length; d < c; d++) {
      const h = e[d];
      if (h.id === null) break;
      ((h.id = null), (h.object = null), (h.geometry = null), (h.material = null), (h.group = null));
    }
  }
  return { opaque: n, transmissive: r, transparent: i, init: s, push: l, unshift: u, finish: p, sort: f };
}
function iI() {
  let e = new WeakMap();
  function t(r, i) {
    const s = e.get(r);
    let a;
    return (s === void 0 ? ((a = new xy()), e.set(r, [a])) : i >= s.length ? ((a = new xy()), s.push(a)) : (a = s[i]), a);
  }
  function n() {
    e = new WeakMap();
  }
  return { get: t, dispose: n };
}
function sI() {
  const e = {};
  return {
    get: function (t) {
      if (e[t.id] !== void 0) return e[t.id];
      let n;
      switch (t.type) {
        case "SunLight":
        case "DirectionalLight":
          n = { direction: new Ne(), color: new rn() };
          break;
        case "SpotLight":
          n = { position: new Ne(), direction: new Ne(), color: new rn(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          n = { position: new Ne(), color: new rn(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          n = { direction: new Ne(), skyColor: new rn(), groundColor: new rn() };
          break;
        case "RectAreaLight":
          n = { color: new rn(), position: new Ne(), halfWidth: new Ne(), halfHeight: new Ne() };
          break;
      }
      return ((e[t.id] = n), n);
    },
  };
}
function aI() {
  const e = {};
  return {
    get: function (t) {
      if (e[t.id] !== void 0) return e[t.id];
      let n;
      switch (t.type) {
        case "SunLight":
        case "DirectionalLight":
          n = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new It() };
          break;
        case "SpotLight":
          n = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new It() };
          break;
        case "PointLight":
          n = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new It(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((e[t.id] = n), n);
    },
  };
}
var oI = 0;
function lI(e, t) {
  return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (e.map ? 1 : 0);
}
function cI(e) {
  const t = new sI(),
    n = aI(),
    r = {
      version: 0,
      hash: {
        sunLength: -1,
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numSunShadows: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      sun: [],
      sunShadow: [],
      sunShadowMap: [],
      sunShadowMatrix: [],
      sunShadowCascade: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let u = 0; u < 9; u++) r.probe.push(new Ne());
  const i = new Ne(),
    s = new dn(),
    a = new dn();
  function o(u) {
    let f = 0,
      p = 0,
      d = 0;
    for (let R = 0; R < 9; R++) r.probe[R].set(0, 0, 0);
    let c = 0,
      h = 0,
      g = 0,
      b = 0,
      M = 0,
      y = 0,
      m = 0,
      S = 0,
      C = 0,
      E = 0,
      A = 0,
      D = 0,
      v = 0,
      L = 0;
    u.sort(lI);
    for (let R = 0, I = u.length; R < I; R++) {
      const _ = u[R],
        P = _.color,
        z = _.intensity,
        x = _.distance;
      let T = null;
      if (
        (_.shadow &&
          _.shadow.map &&
          (_.shadow.map.texture.format === qo ? (T = _.shadow.map.texture) : (T = _.shadow.map.depthTexture || _.shadow.map.texture)),
        _.isAmbientLight)
      )
        ((f += P.r * z), (p += P.g * z), (d += P.b * z));
      else if (_.isLightProbe) {
        for (let O = 0; O < 9; O++) r.probe[O].addScaledVector(_.sh.coefficients[O], z);
        L++;
      } else if (_.isSunLight) {
        const O = t.get(_);
        if ((O.color.copy(_.color).multiplyScalar(_.intensity), _.castShadow)) {
          const N = _.shadow,
            q = n.get(_);
          ((q.shadowIntensity = N.intensity),
            (q.shadowBias = N.bias),
            (q.shadowNormalBias = N.normalBias),
            (q.shadowRadius = N.radius),
            q.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),
            (r.sunShadow[h] = q),
            (r.sunShadowMap[h] = T));
          const k = N.getViewportCount();
          for (let W = 0; W < k; W++) ((r.sunShadowMatrix[g + W] = N.getMatrix(W)), (r.sunShadowCascade[g + W] = N._cascadeData[W]));
          ((g += k), h++);
        }
        ((r.sun[c] = O), c++);
      } else if (_.isDirectionalLight) {
        const O = t.get(_);
        if ((O.color.copy(_.color).multiplyScalar(_.intensity), _.castShadow)) {
          const N = _.shadow,
            q = n.get(_);
          ((q.shadowIntensity = N.intensity),
            (q.shadowBias = N.bias),
            (q.shadowNormalBias = N.normalBias),
            (q.shadowRadius = N.radius),
            (q.shadowMapSize = N.mapSize),
            (r.directionalShadow[b] = q),
            (r.directionalShadowMap[b] = T),
            (r.directionalShadowMatrix[b] = _.shadow.matrix),
            C++);
        }
        ((r.directional[b] = O), b++);
      } else if (_.isSpotLight) {
        const O = t.get(_);
        (O.position.setFromMatrixPosition(_.matrixWorld),
          O.color.copy(P).multiplyScalar(z),
          (O.distance = x),
          (O.coneCos = Math.cos(_.angle)),
          (O.penumbraCos = Math.cos(_.angle * (1 - _.penumbra))),
          (O.decay = _.decay),
          (r.spot[y] = O));
        const N = _.shadow;
        if (
          (_.map && ((r.spotLightMap[D] = _.map), D++, N.updateMatrices(_), _.castShadow && v++), (r.spotLightMatrix[y] = N.matrix), _.castShadow)
        ) {
          const q = n.get(_);
          ((q.shadowIntensity = N.intensity),
            (q.shadowBias = N.bias),
            (q.shadowNormalBias = N.normalBias),
            (q.shadowRadius = N.radius),
            (q.shadowMapSize = N.mapSize),
            (r.spotShadow[y] = q),
            (r.spotShadowMap[y] = T),
            A++);
        }
        y++;
      } else if (_.isRectAreaLight) {
        const O = t.get(_);
        (O.color.copy(P).multiplyScalar(z), O.halfWidth.set(_.width * 0.5, 0, 0), O.halfHeight.set(0, _.height * 0.5, 0), (r.rectArea[m] = O), m++);
      } else if (_.isPointLight) {
        const O = t.get(_);
        if ((O.color.copy(_.color).multiplyScalar(_.intensity), (O.distance = _.distance), (O.decay = _.decay), _.castShadow)) {
          const N = _.shadow,
            q = n.get(_);
          ((q.shadowIntensity = N.intensity),
            (q.shadowBias = N.bias),
            (q.shadowNormalBias = N.normalBias),
            (q.shadowRadius = N.radius),
            (q.shadowMapSize = N.mapSize),
            (q.shadowCameraNear = N.camera.near),
            (q.shadowCameraFar = N.camera.far),
            (r.pointShadow[M] = q),
            (r.pointShadowMap[M] = T),
            (r.pointShadowMatrix[M] = _.shadow.matrix),
            E++);
        }
        ((r.point[M] = O), M++);
      } else if (_.isHemisphereLight) {
        const O = t.get(_);
        (O.skyColor.copy(_.color).multiplyScalar(z), O.groundColor.copy(_.groundColor).multiplyScalar(z), (r.hemi[S] = O), S++);
      }
    }
    (m > 0 &&
      (e.has("OES_texture_float_linear") === !0
        ? ((r.rectAreaLTC1 = zt.LTC_FLOAT_1), (r.rectAreaLTC2 = zt.LTC_FLOAT_2))
        : ((r.rectAreaLTC1 = zt.LTC_HALF_1), (r.rectAreaLTC2 = zt.LTC_HALF_2))),
      (r.ambient[0] = f),
      (r.ambient[1] = p),
      (r.ambient[2] = d));
    const w = r.hash;
    (w.sunLength !== c ||
      w.directionalLength !== b ||
      w.pointLength !== M ||
      w.spotLength !== y ||
      w.rectAreaLength !== m ||
      w.hemiLength !== S ||
      w.numSunShadows !== h ||
      w.numDirectionalShadows !== C ||
      w.numPointShadows !== E ||
      w.numSpotShadows !== A ||
      w.numSpotMaps !== D ||
      w.numLightProbes !== L) &&
      ((r.sun.length = c),
      (r.directional.length = b),
      (r.spot.length = y),
      (r.rectArea.length = m),
      (r.point.length = M),
      (r.hemi.length = S),
      (r.sunShadow.length = h),
      (r.sunShadowMap.length = h),
      (r.sunShadowMatrix.length = g),
      (r.sunShadowCascade.length = g),
      (r.directionalShadow.length = C),
      (r.directionalShadowMap.length = C),
      (r.directionalShadowMatrix.length = C),
      (r.pointShadow.length = E),
      (r.pointShadowMap.length = E),
      (r.pointShadowMatrix.length = E),
      (r.spotShadow.length = A),
      (r.spotShadowMap.length = A),
      (r.spotLightMatrix.length = A + D - v),
      (r.spotLightMap.length = D),
      (r.numSpotLightShadowsWithMaps = v),
      (r.numLightProbes = L),
      (w.sunLength = c),
      (w.directionalLength = b),
      (w.pointLength = M),
      (w.spotLength = y),
      (w.rectAreaLength = m),
      (w.hemiLength = S),
      (w.numSunShadows = h),
      (w.numDirectionalShadows = C),
      (w.numPointShadows = E),
      (w.numSpotShadows = A),
      (w.numSpotMaps = D),
      (w.numLightProbes = L),
      (r.version = oI++));
  }
  function l(u, f) {
    let p = 0,
      d = 0,
      c = 0,
      h = 0,
      g = 0,
      b = 0;
    const M = f.matrixWorldInverse;
    for (let y = 0, m = u.length; y < m; y++) {
      const S = u[y];
      if (S.isSunLight) {
        const C = r.sun[p];
        (C.direction.setFromMatrixPosition(S.matrixWorld), C.direction.transformDirection(M), p++);
      } else if (S.isDirectionalLight) {
        const C = r.directional[d];
        (C.direction.setFromMatrixPosition(S.matrixWorld),
          i.setFromMatrixPosition(S.target.matrixWorld),
          C.direction.sub(i),
          C.direction.transformDirection(M),
          d++);
      } else if (S.isSpotLight) {
        const C = r.spot[h];
        (C.position.setFromMatrixPosition(S.matrixWorld),
          C.position.applyMatrix4(M),
          C.direction.setFromMatrixPosition(S.matrixWorld),
          i.setFromMatrixPosition(S.target.matrixWorld),
          C.direction.sub(i),
          C.direction.transformDirection(M),
          h++);
      } else if (S.isRectAreaLight) {
        const C = r.rectArea[g];
        (C.position.setFromMatrixPosition(S.matrixWorld),
          C.position.applyMatrix4(M),
          a.identity(),
          s.copy(S.matrixWorld),
          s.premultiply(M),
          a.extractRotation(s),
          C.halfWidth.set(S.width * 0.5, 0, 0),
          C.halfHeight.set(0, S.height * 0.5, 0),
          C.halfWidth.applyMatrix4(a),
          C.halfHeight.applyMatrix4(a),
          g++);
      } else if (S.isPointLight) {
        const C = r.point[c];
        (C.position.setFromMatrixPosition(S.matrixWorld), C.position.applyMatrix4(M), c++);
      } else if (S.isHemisphereLight) {
        const C = r.hemi[b];
        (C.direction.setFromMatrixPosition(S.matrixWorld), C.direction.transformDirection(M), b++);
      }
    }
  }
  return { setup: o, setupView: l, state: r };
}
function Sy(e) {
  const t = new cI(e),
    n = [],
    r = [],
    i = [];
  function s(p) {
    ((f.camera = p), (n.length = 0), (r.length = 0), (i.length = 0));
  }
  function a(p) {
    p.isLightProbeGrid ? i.push(p) : n.push(p);
  }
  function o(p) {
    r.push(p);
  }
  function l() {
    (t.setup(n), i.sort((p, d) => p.priority - d.priority || p.id - d.id));
  }
  function u(p) {
    t.setupView(n, p);
  }
  const f = { lightsArray: n, shadowsArray: r, lightProbeGridArray: i, camera: null, lights: t, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: s, state: f, setupLights: l, setupLightsView: u, pushLight: a, pushShadow: o };
}
function uI(e) {
  let t = new WeakMap();
  function n(i, s = 0) {
    const a = t.get(i);
    let o;
    return (a === void 0 ? ((o = new Sy(e)), t.set(i, [o])) : s >= a.length ? ((o = new Sy(e)), a.push(o)) : (o = a[s]), o);
  }
  function r() {
    t = new WeakMap();
  }
  return { get: n, dispose: r };
}
var pI = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  fI = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,
  dI = [new Ne(1, 0, 0), new Ne(-1, 0, 0), new Ne(0, 1, 0), new Ne(0, -1, 0), new Ne(0, 0, 1), new Ne(0, 0, -1)],
  hI = [new Ne(0, -1, 0), new Ne(0, -1, 0), new Ne(0, 0, 1), new Ne(0, 0, -1), new Ne(0, -1, 0), new Ne(0, -1, 0)],
  Ey = new dn(),
  _p = new Ne(),
  p1 = new Ne();
function mI(e, t, n) {
  let r = new op();
  const i = new It(),
    s = new It(),
    a = new er(),
    o = new nP(),
    l = new rP(),
    u = {},
    f = n.maxTextureSize,
    p = { [va]: Kr, [Kr]: va, [rr]: rr },
    d = new Ta({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new It() }, radius: { value: 4 } },
      vertexShader: pI,
      fragmentShader: fI,
    }),
    c = d.clone();
  c.defines.HORIZONTAL_PASS = 1;
  const h = new Pn();
  h.setAttribute("position", new ti(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const g = new Zt(h, d),
    b = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = ku));
  let M = this.type;
  this.render = function (E, A, D) {
    if (b.enabled === !1 || (b.autoUpdate === !1 && b.needsUpdate === !1) || E.length === 0) return;
    this.type === qA && (Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), (this.type = ku));
    const v = e.getRenderTarget(),
      L = e.getActiveCubeFace(),
      w = e.getActiveMipmapLevel(),
      R = e.state;
    (R.setBlending(Kl),
      R.buffers.depth.getReversed() === !0 ? R.buffers.color.setClear(0, 0, 0, 0) : R.buffers.color.setClear(1, 1, 1, 1),
      R.buffers.depth.setTest(!0),
      R.setScissorTest(!1));
    const I = M !== this.type;
    I &&
      A.traverse(function (_) {
        _.material && (Array.isArray(_.material) ? _.material.forEach((P) => (P.needsUpdate = !0)) : (_.material.needsUpdate = !0));
      });
    for (let _ = 0, P = E.length; _ < P; _++) {
      const z = E[_],
        x = z.shadow;
      if (x === void 0) {
        Kt("WebGLShadowMap:", z, "has no shadow.");
        continue;
      }
      if (x.autoUpdate === !1 && x.needsUpdate === !1) continue;
      i.copy(x.mapSize);
      const T = x.getFrameExtents();
      (i.multiply(T),
        s.copy(x.mapSize),
        (i.x > f || i.y > f) &&
          (i.x > f && ((s.x = Math.floor(f / T.x)), (i.x = s.x * T.x), (x.mapSize.x = s.x)),
          i.y > f && ((s.y = Math.floor(f / T.y)), (i.y = s.y * T.y), (x.mapSize.y = s.y))));
      const O = e.state.buffers.depth.getReversed();
      if (((x.camera._reversedDepth = O), x.map === null || I === !0)) {
        if (
          (x.map !== null && (x.map.depthTexture !== null && (x.map.depthTexture.dispose(), (x.map.depthTexture = null)), x.map.dispose()),
          this.type === ju)
        ) {
          if (z.isPointLight) {
            Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          ((x.map = new Hs(i.x, i.y, { format: qo, type: qs, minFilter: ui, magFilter: ui, generateMipmaps: !1 })),
            (x.map.texture.name = z.name + ".shadowMap"),
            (x.map.depthTexture = new yc(i.x, i.y, us)),
            (x.map.depthTexture.name = z.name + ".shadowMapDepth"),
            (x.map.depthTexture.format = Ka),
            (x.map.depthTexture.compareFunction = null),
            (x.map.depthTexture.minFilter = Ur),
            (x.map.depthTexture.magFilter = Ur));
        } else
          (z.isPointLight
            ? ((x.map = new l1(i.x)), (x.map.depthTexture = new l_(i.x, Gs)))
            : ((x.map = new Hs(i.x, i.y)), (x.map.depthTexture = new yc(i.x, i.y, Gs))),
            (x.map.depthTexture.name = z.name + ".shadowMap"),
            (x.map.depthTexture.format = Ka),
            this.type === ku
              ? ((x.map.depthTexture.compareFunction = O ? m2 : h2), (x.map.depthTexture.minFilter = ui), (x.map.depthTexture.magFilter = ui))
              : ((x.map.depthTexture.compareFunction = null), (x.map.depthTexture.minFilter = Ur), (x.map.depthTexture.magFilter = Ur)));
        x.camera.updateProjectionMatrix();
      }
      x.map.isWebGLCubeRenderTarget !== !0 && (x.map.width !== i.x || x.map.height !== i.y) && x.map.setSize(i.x, i.y);
      const N = x.map.isWebGLCubeRenderTarget ? 6 : x.getViewportCount();
      z.isPointLight !== !0 && x.updateMatrices(z, D);
      const q = (x.camera.layers.mask & 4294967294) !== 0 ? x.camera.layers : D.layers;
      for (let k = 0; k < N; k++) {
        const W = x.getCamera(k);
        if (z.isPointLight) {
          const V = x.camera,
            oe = x.matrix,
            j = z.distance || V.far;
          (j !== V.far && ((V.far = j), V.updateProjectionMatrix()),
            _p.setFromMatrixPosition(z.matrixWorld),
            V.position.copy(_p),
            p1.copy(V.position),
            p1.add(dI[k]),
            V.up.copy(hI[k]),
            V.lookAt(p1),
            V.updateMatrixWorld(),
            oe.makeTranslation(-_p.x, -_p.y, -_p.z),
            Ey.multiplyMatrices(V.projectionMatrix, V.matrixWorldInverse),
            x._frustum.setFromProjectionMatrix(Ey, V.coordinateSystem, V.reversedDepth));
        }
        if (x.map.isWebGLCubeRenderTarget) (e.setRenderTarget(x.map, k), e.clear());
        else {
          k === 0 && (e.setRenderTarget(x.map), e.clear());
          const V = x.getViewport(k);
          (a.set(s.x * V.x, s.y * V.y, s.x * V.z, s.y * V.w), R.viewport(a));
        }
        ((r = x.getFrustum(k)), S(A, D, W, z, q, this.type));
      }
      (x.isPointLightShadow !== !0 && this.type === ju && y(x, D), (x.needsUpdate = !1));
    }
    ((M = this.type), (b.needsUpdate = !1), e.setRenderTarget(v, L, w));
  };
  function y(E, A) {
    const D = t.update(g);
    (d.defines.VSM_SAMPLES !== E.blurSamples &&
      ((d.defines.VSM_SAMPLES = E.blurSamples), (c.defines.VSM_SAMPLES = E.blurSamples), (d.needsUpdate = !0), (c.needsUpdate = !0)),
      E.mapPass === null
        ? (E.mapPass = new Hs(i.x, i.y, { format: qo, type: qs }))
        : (E.mapPass.width !== E.map.width || E.mapPass.height !== E.map.height) && E.mapPass.setSize(E.map.width, E.map.height),
      (d.uniforms.shadow_pass.value = E.map.depthTexture),
      d.uniforms.resolution.value.set(E.map.width, E.map.height),
      (d.uniforms.radius.value = E.radius),
      e.setRenderTarget(E.mapPass),
      e.clear(),
      e.renderBufferDirect(A, null, D, d, g, null),
      (c.uniforms.shadow_pass.value = E.mapPass.texture),
      c.uniforms.resolution.value.set(E.map.width, E.map.height),
      (c.uniforms.radius.value = E.radius),
      e.setRenderTarget(E.map),
      e.clear(),
      e.renderBufferDirect(A, null, D, c, g, null));
  }
  function m(E, A, D, v) {
    let L = null;
    const w = D.isPointLight === !0 ? E.customDistanceMaterial : E.customDepthMaterial;
    if (w !== void 0) L = w;
    else if (
      ((L = D.isPointLight === !0 ? l : o),
      (e.localClippingEnabled && A.clipShadows === !0 && Array.isArray(A.clippingPlanes) && A.clippingPlanes.length !== 0) ||
        (A.displacementMap && A.displacementScale !== 0) ||
        (A.alphaMap && A.alphaTest > 0) ||
        (A.map && A.alphaTest > 0) ||
        A.alphaToCoverage === !0)
    ) {
      const R = L.uuid,
        I = A.uuid;
      let _ = u[R];
      _ === void 0 && ((_ = {}), (u[R] = _));
      let P = _[I];
      (P === void 0 && ((P = L.clone()), (_[I] = P), A.addEventListener("dispose", C)), (L = P));
    }
    if (
      ((L.visible = A.visible),
      (L.wireframe = A.wireframe),
      v === ju ? (L.side = A.shadowSide !== null ? A.shadowSide : A.side) : (L.side = A.shadowSide !== null ? A.shadowSide : p[A.side]),
      (L.alphaMap = A.alphaMap),
      (L.alphaTest = A.alphaToCoverage === !0 ? 0.5 : A.alphaTest),
      (L.map = A.map),
      (L.clipShadows = A.clipShadows),
      (L.clippingPlanes = A.clippingPlanes),
      (L.clipIntersection = A.clipIntersection),
      (L.displacementMap = A.displacementMap),
      (L.displacementScale = A.displacementScale),
      (L.displacementBias = A.displacementBias),
      (L.wireframeLinewidth = A.wireframeLinewidth),
      (L.linewidth = A.linewidth),
      D.isPointLight === !0 && L.isMeshDistanceMaterial === !0)
    ) {
      const R = e.properties.get(L);
      R.light = D;
    }
    return L;
  }
  function S(E, A, D, v, L, w) {
    if (E.visible === !1) return;
    if (
      E.layers.test(L) &&
      (E.isMesh || E.isLine || E.isPoints) &&
      (E.castShadow || (E.receiveShadow && w === ju)) &&
      (!E.frustumCulled || E.intersectsFrustum(r))
    ) {
      E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, E.matrixWorld);
      const _ = t.update(E),
        P = E.material;
      if (Array.isArray(P)) {
        const z = _.groups;
        for (let x = 0, T = z.length; x < T; x++) {
          const O = z[x],
            N = P[O.materialIndex];
          if (N && N.visible) {
            const q = m(E, N, v, w);
            (E.onBeforeShadow(e, E, A, D, _, q, O), e.renderBufferDirect(D, null, _, q, E, O), E.onAfterShadow(e, E, A, D, _, q, O));
          }
        }
      } else if (P.visible) {
        const z = m(E, P, v, w);
        (E.onBeforeShadow(e, E, A, D, _, z, null), e.renderBufferDirect(D, null, _, z, E, null), E.onAfterShadow(e, E, A, D, _, z, null));
      }
    }
    const I = E.children;
    for (let _ = 0, P = I.length; _ < P; _++) S(I[_], A, D, v, L, w);
  }
  function C(E) {
    E.target.removeEventListener("dispose", C);
    for (const D in u) {
      const v = u[D],
        L = E.target.uuid;
      L in v && (v[L].dispose(), delete v[L]);
    }
  }
}
function vI(e, t) {
  function n() {
    let xe = !1;
    const Ye = new er();
    let ce = null;
    const _e = new er(0, 0, 0, 0);
    return {
      setMask: function (ue) {
        ce !== ue && !xe && (e.colorMask(ue, ue, ue, ue), (ce = ue));
      },
      setLocked: function (ue) {
        xe = ue;
      },
      setClear: function (ue, we, Qe, Ze, He) {
        (He === !0 && ((ue *= Ze), (we *= Ze), (Qe *= Ze)),
          Ye.set(ue, we, Qe, Ze),
          _e.equals(Ye) === !1 && (e.clearColor(ue, we, Qe, Ze), _e.copy(Ye)));
      },
      reset: function () {
        ((xe = !1), (ce = null), _e.set(-1, 0, 0, 0));
      },
    };
  }
  function r() {
    let xe = !1,
      Ye = !1,
      ce = null,
      _e = null,
      ue = null;
    return {
      setReversed: function (we) {
        if (Ye !== we) {
          const Qe = t.get("EXT_clip_control");
          (we ? Qe.clipControlEXT(Qe.LOWER_LEFT_EXT, Qe.ZERO_TO_ONE_EXT) : Qe.clipControlEXT(Qe.LOWER_LEFT_EXT, Qe.NEGATIVE_ONE_TO_ONE_EXT),
            (Ye = we));
          const Ze = ue;
          ((ue = null), this.setClear(Ze));
        }
      },
      getReversed: function () {
        return Ye;
      },
      setTest: function (we) {
        we ? Z(e.DEPTH_TEST) : me(e.DEPTH_TEST);
      },
      setMask: function (we) {
        ce !== we && !xe && (e.depthMask(we), (ce = we));
      },
      setFunc: function (we) {
        if ((Ye && (we = ET[we]), _e !== we)) {
          switch (we) {
            case mm:
              e.depthFunc(e.NEVER);
              break;
            case vm:
              e.depthFunc(e.ALWAYS);
              break;
            case gm:
              e.depthFunc(e.LESS);
              break;
            case qu:
              e.depthFunc(e.LEQUAL);
              break;
            case bm:
              e.depthFunc(e.EQUAL);
              break;
            case Mm:
              e.depthFunc(e.GEQUAL);
              break;
            case Qf:
              e.depthFunc(e.GREATER);
              break;
            case _m:
              e.depthFunc(e.NOTEQUAL);
              break;
            default:
              e.depthFunc(e.LEQUAL);
          }
          _e = we;
        }
      },
      setLocked: function (we) {
        xe = we;
      },
      setClear: function (we) {
        ue !== we && ((ue = we), Ye && (we = 1 - we), e.clearDepth(we));
      },
      reset: function () {
        ((xe = !1), (ce = null), (_e = null), (ue = null), (Ye = !1));
      },
    };
  }
  function i() {
    let xe = !1,
      Ye = null,
      ce = null,
      _e = null,
      ue = null,
      we = null,
      Qe = null,
      Ze = null,
      He = null;
    return {
      setTest: function (fe) {
        xe || (fe ? Z(e.STENCIL_TEST) : me(e.STENCIL_TEST));
      },
      setMask: function (fe) {
        Ye !== fe && !xe && (e.stencilMask(fe), (Ye = fe));
      },
      setFunc: function (fe, Xe, Ue) {
        (ce !== fe || _e !== Xe || ue !== Ue) && (e.stencilFunc(fe, Xe, Ue), (ce = fe), (_e = Xe), (ue = Ue));
      },
      setOp: function (fe, Xe, Ue) {
        (we !== fe || Qe !== Xe || Ze !== Ue) && (e.stencilOp(fe, Xe, Ue), (we = fe), (Qe = Xe), (Ze = Ue));
      },
      setLocked: function (fe) {
        xe = fe;
      },
      setClear: function (fe) {
        He !== fe && (e.clearStencil(fe), (He = fe));
      },
      reset: function () {
        ((xe = !1), (Ye = null), (ce = null), (_e = null), (ue = null), (we = null), (Qe = null), (Ze = null), (He = null));
      },
    };
  }
  const s = new n(),
    a = new r(),
    o = new i();
  let l = {};
  const u = new WeakMap();
  let f = {},
    p = {},
    d = {},
    c = new WeakMap(),
    h = [],
    g = null,
    b = !1,
    M = null,
    y = null,
    m = null,
    S = null,
    C = null,
    E = null,
    A = null,
    D = new rn(0, 0, 0),
    v = 0,
    L = !1,
    w = null,
    R = null,
    I = null,
    _ = null,
    P = null;
  const z = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let x = !1,
    T = 0;
  const O = e.getParameter(e.VERSION);
  O.indexOf("WebGL") !== -1
    ? ((T = parseFloat(/^WebGL (\d)/.exec(O)[1])), (x = T >= 1))
    : O.indexOf("OpenGL ES") !== -1 && ((T = parseFloat(/^OpenGL ES (\d)/.exec(O)[1])), (x = T >= 2));
  let N = null,
    q = {};
  const k = e.getParameter(e.SCISSOR_BOX),
    W = e.getParameter(e.VIEWPORT),
    V = new er().fromArray(k),
    oe = new er().fromArray(W);
  function j(xe, Ye, ce, _e) {
    const ue = new Uint8Array(4),
      we = e.createTexture();
    (e.bindTexture(xe, we), e.texParameteri(xe, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(xe, e.TEXTURE_MAG_FILTER, e.NEAREST));
    for (let Qe = 0; Qe < ce; Qe++)
      xe === e.TEXTURE_3D || xe === e.TEXTURE_2D_ARRAY
        ? e.texImage3D(Ye, 0, e.RGBA, 1, 1, _e, 0, e.RGBA, e.UNSIGNED_BYTE, ue)
        : e.texImage2D(Ye + Qe, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, ue);
    return we;
  }
  const te = {};
  ((te[e.TEXTURE_2D] = j(e.TEXTURE_2D, e.TEXTURE_2D, 1)),
    (te[e.TEXTURE_CUBE_MAP] = j(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (te[e.TEXTURE_2D_ARRAY] = j(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1)),
    (te[e.TEXTURE_3D] = j(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1)),
    s.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    Z(e.DEPTH_TEST),
    a.setFunc(qu),
    he(!1),
    Ee(GM),
    Z(e.CULL_FACE),
    Q(Kl));
  function Z(xe) {
    f[xe] !== !0 && (e.enable(xe), (f[xe] = !0));
  }
  function me(xe) {
    f[xe] !== !1 && (e.disable(xe), (f[xe] = !1));
  }
  function B(xe, Ye) {
    return d[xe] !== Ye
      ? (e.bindFramebuffer(xe, Ye),
        (d[xe] = Ye),
        xe === e.DRAW_FRAMEBUFFER && (d[e.FRAMEBUFFER] = Ye),
        xe === e.FRAMEBUFFER && (d[e.DRAW_FRAMEBUFFER] = Ye),
        !0)
      : !1;
  }
  function Y(xe, Ye) {
    let ce = h,
      _e = !1;
    if (xe) {
      ((ce = c.get(Ye)), ce === void 0 && ((ce = []), c.set(Ye, ce)));
      const ue = xe.textures;
      if (ce.length !== ue.length || ce[0] !== e.COLOR_ATTACHMENT0) {
        for (let we = 0, Qe = ue.length; we < Qe; we++) ce[we] = e.COLOR_ATTACHMENT0 + we;
        ((ce.length = ue.length), (_e = !0));
      }
    } else ce[0] !== e.BACK && ((ce[0] = e.BACK), (_e = !0));
    _e && e.drawBuffers(ce);
  }
  function H(xe) {
    return g !== xe ? (e.useProgram(xe), (g = xe), !0) : !1;
  }
  const K = { [ec]: e.FUNC_ADD, [HA]: e.FUNC_SUBTRACT, [XA]: e.FUNC_REVERSE_SUBTRACT };
  ((K[WA] = e.MIN), (K[$A] = e.MAX));
  const ne = {
    [YA]: e.ZERO,
    [ZA]: e.ONE,
    [JA]: e.SRC_COLOR,
    [XM]: e.SRC_ALPHA,
    [rT]: e.SRC_ALPHA_SATURATE,
    [tT]: e.DST_COLOR,
    [KA]: e.DST_ALPHA,
    [QA]: e.ONE_MINUS_SRC_COLOR,
    [WM]: e.ONE_MINUS_SRC_ALPHA,
    [nT]: e.ONE_MINUS_DST_COLOR,
    [eT]: e.ONE_MINUS_DST_ALPHA,
    [iT]: e.CONSTANT_COLOR,
    [sT]: e.ONE_MINUS_CONSTANT_COLOR,
    [aT]: e.CONSTANT_ALPHA,
    [oT]: e.ONE_MINUS_CONSTANT_ALPHA,
  };
  function Q(xe, Ye, ce, _e, ue, we, Qe, Ze, He, fe) {
    if (xe === Kl) {
      b === !0 && (me(e.BLEND), (b = !1));
      return;
    }
    if ((b === !1 && (Z(e.BLEND), (b = !0)), xe !== VA)) {
      if (xe !== M || fe !== L) {
        if (((y !== ec || C !== ec) && (e.blendEquation(e.FUNC_ADD), (y = ec), (C = ec)), fe))
          switch (xe) {
            case Gu:
              e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
              break;
            case qM:
              e.blendFunc(e.ONE, e.ONE);
              break;
            case VM:
              e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
              break;
            case HM:
              e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
              break;
            default:
              cn("WebGLState: Invalid blending: ", xe);
              break;
          }
        else
          switch (xe) {
            case Gu:
              e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
              break;
            case qM:
              e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
              break;
            case VM:
              cn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case HM:
              cn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              cn("WebGLState: Invalid blending: ", xe);
              break;
          }
        ((m = null), (S = null), (E = null), (A = null), D.set(0, 0, 0), (v = 0), (M = xe), (L = fe));
      }
      return;
    }
    ((ue = ue || Ye),
      (we = we || ce),
      (Qe = Qe || _e),
      (Ye !== y || ue !== C) && (e.blendEquationSeparate(K[Ye], K[ue]), (y = Ye), (C = ue)),
      (ce !== m || _e !== S || we !== E || Qe !== A) && (e.blendFuncSeparate(ne[ce], ne[_e], ne[we], ne[Qe]), (m = ce), (S = _e), (E = we), (A = Qe)),
      (Ze.equals(D) === !1 || He !== v) && (e.blendColor(Ze.r, Ze.g, Ze.b, He), D.copy(Ze), (v = He)),
      (M = xe),
      (L = !1));
  }
  function se(xe, Ye) {
    xe.side === rr ? me(e.CULL_FACE) : Z(e.CULL_FACE);
    let ce = xe.side === Kr;
    (Ye && (ce = !ce),
      he(ce),
      xe.blending === Gu && xe.transparent === !1
        ? Q(Kl)
        : Q(
            xe.blending,
            xe.blendEquation,
            xe.blendSrc,
            xe.blendDst,
            xe.blendEquationAlpha,
            xe.blendSrcAlpha,
            xe.blendDstAlpha,
            xe.blendColor,
            xe.blendAlpha,
            xe.premultipliedAlpha,
          ),
      a.setFunc(xe.depthFunc),
      a.setTest(xe.depthTest),
      a.setMask(xe.depthWrite),
      s.setMask(xe.colorWrite));
    const _e = xe.stencilWrite;
    (o.setTest(_e),
      _e &&
        (o.setMask(xe.stencilWriteMask),
        o.setFunc(xe.stencilFunc, xe.stencilRef, xe.stencilFuncMask),
        o.setOp(xe.stencilFail, xe.stencilZFail, xe.stencilZPass)),
      le(xe.polygonOffset, xe.polygonOffsetFactor, xe.polygonOffsetUnits),
      xe.alphaToCoverage === !0 ? Z(e.SAMPLE_ALPHA_TO_COVERAGE) : me(e.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function he(xe) {
    w !== xe && (xe ? e.frontFace(e.CW) : e.frontFace(e.CCW), (w = xe));
  }
  function Ee(xe) {
    (xe !== jA
      ? (Z(e.CULL_FACE), xe !== R && (xe === GM ? e.cullFace(e.BACK) : xe === GA ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK)))
      : me(e.CULL_FACE),
      (R = xe));
  }
  function Ae(xe) {
    xe !== I && (x && e.lineWidth(xe), (I = xe));
  }
  function le(xe, Ye, ce) {
    xe
      ? (Z(e.POLYGON_OFFSET_FILL),
        (_ !== Ye || P !== ce) && ((_ = Ye), (P = ce), a.getReversed() && ((Ye = -Ye), (ce = -ce)), e.polygonOffset(Ye, ce)))
      : me(e.POLYGON_OFFSET_FILL);
  }
  function Pe(xe) {
    xe ? Z(e.SCISSOR_TEST) : me(e.SCISSOR_TEST);
  }
  function ke(xe) {
    (xe === void 0 && (xe = e.TEXTURE0 + z - 1), N !== xe && (e.activeTexture(xe), (N = xe)));
  }
  function de(xe, Ye, ce) {
    ce === void 0 && (N === null ? (ce = e.TEXTURE0 + z - 1) : (ce = N));
    let _e = q[ce];
    (_e === void 0 && ((_e = { type: void 0, texture: void 0 }), (q[ce] = _e)),
      (_e.type !== xe || _e.texture !== Ye) &&
        (N !== ce && (e.activeTexture(ce), (N = ce)), e.bindTexture(xe, Ye || te[xe]), (_e.type = xe), (_e.texture = Ye)));
  }
  function Oe() {
    const xe = q[N];
    xe !== void 0 && xe.type !== void 0 && (e.bindTexture(xe.type, null), (xe.type = void 0), (xe.texture = void 0));
  }
  function ye() {
    try {
      e.compressedTexImage2D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function Le() {
    try {
      e.compressedTexImage3D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function ee() {
    try {
      e.texSubImage2D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function Ce() {
    try {
      e.texSubImage3D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function De() {
    try {
      e.compressedTexSubImage2D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function qe() {
    try {
      e.compressedTexSubImage3D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function $e() {
    try {
      e.texStorage2D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function ae() {
    try {
      e.texStorage3D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function $() {
    try {
      e.texImage2D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function be() {
    try {
      e.texImage3D(...arguments);
    } catch (xe) {
      cn("WebGLState:", xe);
    }
  }
  function Ie(xe) {
    return p[xe] !== void 0 ? p[xe] : e.getParameter(xe);
  }
  function Ge(xe, Ye) {
    p[xe] !== Ye && (e.pixelStorei(xe, Ye), (p[xe] = Ye));
  }
  function We(xe) {
    V.equals(xe) === !1 && (e.scissor(xe.x, xe.y, xe.z, xe.w), V.copy(xe));
  }
  function Je(xe) {
    oe.equals(xe) === !1 && (e.viewport(xe.x, xe.y, xe.z, xe.w), oe.copy(xe));
  }
  function ze(xe, Ye) {
    let ce = u.get(Ye);
    ce === void 0 && ((ce = new WeakMap()), u.set(Ye, ce));
    let _e = ce.get(xe);
    _e === void 0 && ((_e = e.getUniformBlockIndex(Ye, xe.name)), e.uniformBlockBinding(Ye, _e, _e), ce.set(xe, _e));
  }
  function je(xe, Ye, ce) {
    const ue = u.get(Ye).get(xe);
    l[ue] !== ce && (e.bindBufferBase(e.UNIFORM_BUFFER, ue, ce), (l[ue] = ce));
  }
  function nt() {
    (e.disable(e.BLEND),
      e.disable(e.CULL_FACE),
      e.disable(e.DEPTH_TEST),
      e.disable(e.POLYGON_OFFSET_FILL),
      e.disable(e.SCISSOR_TEST),
      e.disable(e.STENCIL_TEST),
      e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),
      e.blendEquation(e.FUNC_ADD),
      e.blendFunc(e.ONE, e.ZERO),
      e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO),
      e.blendColor(0, 0, 0, 0),
      e.colorMask(!0, !0, !0, !0),
      e.clearColor(0, 0, 0, 0),
      e.depthMask(!0),
      e.depthFunc(e.LESS),
      a.setReversed(!1),
      e.clearDepth(1),
      e.stencilMask(4294967295),
      e.stencilFunc(e.ALWAYS, 0, 4294967295),
      e.stencilOp(e.KEEP, e.KEEP, e.KEEP),
      e.clearStencil(0),
      e.cullFace(e.BACK),
      e.frontFace(e.CCW),
      e.polygonOffset(0, 0),
      e.activeTexture(e.TEXTURE0),
      e.bindFramebuffer(e.FRAMEBUFFER, null),
      e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null),
      e.bindFramebuffer(e.READ_FRAMEBUFFER, null),
      e.useProgram(null),
      e.lineWidth(1),
      e.scissor(0, 0, e.canvas.width, e.canvas.height),
      e.viewport(0, 0, e.canvas.width, e.canvas.height),
      e.pixelStorei(e.PACK_ALIGNMENT, 4),
      e.pixelStorei(e.UNPACK_ALIGNMENT, 4),
      e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1),
      e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
      e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL),
      e.pixelStorei(e.PACK_ROW_LENGTH, 0),
      e.pixelStorei(e.PACK_SKIP_PIXELS, 0),
      e.pixelStorei(e.PACK_SKIP_ROWS, 0),
      e.pixelStorei(e.UNPACK_ROW_LENGTH, 0),
      e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0),
      e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0),
      e.pixelStorei(e.UNPACK_SKIP_ROWS, 0),
      e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0),
      (f = {}),
      (p = {}),
      (N = null),
      (q = {}),
      (d = {}),
      (l = {}),
      (c = new WeakMap()),
      (h = []),
      (g = null),
      (b = !1),
      (M = null),
      (y = null),
      (m = null),
      (S = null),
      (C = null),
      (E = null),
      (A = null),
      (D = new rn(0, 0, 0)),
      (v = 0),
      (L = !1),
      (w = null),
      (R = null),
      (I = null),
      (_ = null),
      (P = null),
      V.set(0, 0, e.canvas.width, e.canvas.height),
      oe.set(0, 0, e.canvas.width, e.canvas.height),
      s.reset(),
      a.reset(),
      o.reset());
  }
  return {
    buffers: { color: s, depth: a, stencil: o },
    enable: Z,
    disable: me,
    bindFramebuffer: B,
    drawBuffers: Y,
    useProgram: H,
    setBlending: Q,
    setMaterial: se,
    setFlipSided: he,
    setCullFace: Ee,
    setLineWidth: Ae,
    setPolygonOffset: le,
    setScissorTest: Pe,
    activeTexture: ke,
    bindTexture: de,
    unbindTexture: Oe,
    compressedTexImage2D: ye,
    compressedTexImage3D: Le,
    texImage2D: $,
    texImage3D: be,
    pixelStorei: Ge,
    getParameter: Ie,
    updateUBOMapping: ze,
    uniformBlockBinding: je,
    texStorage2D: $e,
    texStorage3D: ae,
    texSubImage2D: ee,
    texSubImage3D: Ce,
    compressedTexSubImage2D: De,
    compressedTexSubImage3D: qe,
    scissor: We,
    viewport: Je,
    reset: nt,
  };
}
function gI(e, t, n, r, i, s, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    u = new It(),
    f = new WeakMap(),
    p = new Set();
  let d;
  const c = new WeakMap(),
    h = new Set(),
    g = new FinalizationRegistry((ae) => h.delete(ae));
  let b = !1;
  try {
    b = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function M(ae, $) {
    return b ? new OffscreenCanvas(ae, $) : ud("canvas");
  }
  function y(ae, $, be) {
    let Ie = 1;
    const Ge = $e(ae);
    if (((Ge.width > be || Ge.height > be) && (Ie = be / Math.max(Ge.width, Ge.height)), Ie < 1))
      if (
        (typeof HTMLImageElement < "u" && ae instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && ae instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && ae instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && ae instanceof VideoFrame)
      ) {
        const We = Math.floor(Ie * Ge.width),
          Je = Math.floor(Ie * Ge.height);
        d === void 0 && (d = M(We, Je));
        const ze = $ ? M(We, Je) : d;
        return (
          (ze.width = We),
          (ze.height = Je),
          ze.getContext("2d").drawImage(ae, 0, 0, We, Je),
          Kt("WebGLRenderer: Texture has been resized from (" + Ge.width + "x" + Ge.height + ") to (" + We + "x" + Je + ")."),
          ze
        );
      } else return ("data" in ae && Kt("WebGLRenderer: Image in DataTexture is too big (" + Ge.width + "x" + Ge.height + ")."), ae);
    return ae;
  }
  function m(ae) {
    return ae.generateMipmaps;
  }
  function S(ae) {
    e.generateMipmap(ae);
  }
  function C(ae) {
    return ae.isWebGLCubeRenderTarget
      ? e.TEXTURE_CUBE_MAP
      : ae.isWebGL3DRenderTarget
        ? e.TEXTURE_3D
        : ae.isWebGLArrayRenderTarget || ae.isCompressedArrayTexture
          ? e.TEXTURE_2D_ARRAY
          : e.TEXTURE_2D;
  }
  function E(ae, $, be, Ie, Ge, We = !1) {
    if (ae !== null) {
      if (e[ae] !== void 0) return e[ae];
      Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + ae + "'");
    }
    let Je;
    Ie && ((Je = t.get("EXT_texture_norm16")), Je || Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let ze = $;
    if (
      ($ === e.RED &&
        (be === e.FLOAT && (ze = e.R32F),
        be === e.HALF_FLOAT && (ze = e.R16F),
        be === e.UNSIGNED_BYTE && (ze = e.R8),
        be === e.UNSIGNED_SHORT && Je && (ze = Je.R16_EXT),
        be === e.SHORT && Je && (ze = Je.R16_SNORM_EXT)),
      $ === e.RED_INTEGER &&
        (be === e.UNSIGNED_BYTE && (ze = e.R8UI),
        be === e.UNSIGNED_SHORT && (ze = e.R16UI),
        be === e.UNSIGNED_INT && (ze = e.R32UI),
        be === e.BYTE && (ze = e.R8I),
        be === e.SHORT && (ze = e.R16I),
        be === e.INT && (ze = e.R32I)),
      $ === e.RG &&
        (be === e.FLOAT && (ze = e.RG32F),
        be === e.HALF_FLOAT && (ze = e.RG16F),
        be === e.UNSIGNED_BYTE && (ze = e.RG8),
        be === e.UNSIGNED_SHORT && Je && (ze = Je.RG16_EXT),
        be === e.SHORT && Je && (ze = Je.RG16_SNORM_EXT)),
      $ === e.RG_INTEGER &&
        (be === e.UNSIGNED_BYTE && (ze = e.RG8UI),
        be === e.UNSIGNED_SHORT && (ze = e.RG16UI),
        be === e.UNSIGNED_INT && (ze = e.RG32UI),
        be === e.BYTE && (ze = e.RG8I),
        be === e.SHORT && (ze = e.RG16I),
        be === e.INT && (ze = e.RG32I)),
      $ === e.RGB_INTEGER &&
        (be === e.UNSIGNED_BYTE && (ze = e.RGB8UI),
        be === e.UNSIGNED_SHORT && (ze = e.RGB16UI),
        be === e.UNSIGNED_INT && (ze = e.RGB32UI),
        be === e.BYTE && (ze = e.RGB8I),
        be === e.SHORT && (ze = e.RGB16I),
        be === e.INT && (ze = e.RGB32I)),
      $ === e.RGBA_INTEGER &&
        (be === e.UNSIGNED_BYTE && (ze = e.RGBA8UI),
        be === e.UNSIGNED_SHORT && (ze = e.RGBA16UI),
        be === e.UNSIGNED_INT && (ze = e.RGBA32UI),
        be === e.BYTE && (ze = e.RGBA8I),
        be === e.SHORT && (ze = e.RGBA16I),
        be === e.INT && (ze = e.RGBA32I)),
      $ === e.RGB &&
        (be === e.UNSIGNED_SHORT && Je && (ze = Je.RGB16_EXT),
        be === e.SHORT && Je && (ze = Je.RGB16_SNORM_EXT),
        be === e.UNSIGNED_INT_5_9_9_9_REV && (ze = e.RGB9_E5),
        be === e.UNSIGNED_INT_10F_11F_11F_REV && (ze = e.R11F_G11F_B10F)),
      $ === e.RGBA)
    ) {
      const je = We ? ld : wn.getTransfer(Ge);
      (be === e.FLOAT && (ze = e.RGBA32F),
        be === e.HALF_FLOAT && (ze = e.RGBA16F),
        be === e.UNSIGNED_BYTE && (ze = je === Xn ? e.SRGB8_ALPHA8 : e.RGBA8),
        be === e.UNSIGNED_SHORT && Je && (ze = Je.RGBA16_EXT),
        be === e.SHORT && Je && (ze = Je.RGBA16_SNORM_EXT),
        be === e.UNSIGNED_SHORT_4_4_4_4 && (ze = e.RGBA4),
        be === e.UNSIGNED_SHORT_5_5_5_1 && (ze = e.RGB5_A1));
    }
    return (
      (ze === e.R16F || ze === e.R32F || ze === e.RG16F || ze === e.RG32F || ze === e.RGBA16F || ze === e.RGBA32F) && t.get("EXT_color_buffer_float"),
      ze
    );
  }
  function A(ae, $) {
    let be;
    return (
      ae
        ? $ === null || $ === Gs || $ === nc
          ? (be = e.DEPTH24_STENCIL8)
          : $ === us
            ? (be = e.DEPTH32F_STENCIL8)
            : $ === Hu &&
              ((be = e.DEPTH24_STENCIL8), Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment."))
        : $ === null || $ === Gs || $ === nc
          ? (be = e.DEPTH_COMPONENT24)
          : $ === us
            ? (be = e.DEPTH_COMPONENT32F)
            : $ === Hu && (be = e.DEPTH_COMPONENT16),
      be
    );
  }
  function D(ae, $) {
    return m(ae) === !0 || (ae.isFramebufferTexture && ae.minFilter !== Ur && ae.minFilter !== ui)
      ? Math.log2(Math.max($.width, $.height)) + 1
      : ae.mipmaps.length > 0
        ? ae.mipmaps.length
        : ae.isCompressedTexture && Array.isArray(ae.image)
          ? $.mipmaps.length
          : 1;
  }
  function v(ae) {
    const $ = new WeakRef(ae);
    ((r.get(ae).__ref = $), h.add($), g.register(ae, $, $));
  }
  function L(ae) {
    const $ = r.get(ae).__ref;
    $ !== void 0 && (h.delete($), g.unregister($));
  }
  function w(ae) {
    I(ae.target);
  }
  function R(ae) {
    _(ae.target);
  }
  function I(ae) {
    (ae.removeEventListener("dispose", w), L(ae), z(ae), ae.isVideoTexture && f.delete(ae), ae.isHTMLTexture && p.delete(ae));
  }
  function _(ae) {
    (ae.removeEventListener("dispose", R), L(ae), T(ae));
  }
  function P() {
    for (const ae of h) {
      const $ = ae.deref();
      $ !== void 0 && ($.isRenderTarget === !0 ? _($) : I($));
    }
    (h.clear(), p.clear());
  }
  function z(ae) {
    const $ = r.get(ae);
    if ($.__webglInit === void 0) return;
    const be = ae.source,
      Ie = c.get(be);
    if (Ie) {
      const Ge = Ie[$.__cacheKey];
      (Ge.usedTimes--, Ge.usedTimes === 0 && x(ae), Object.keys(Ie).length === 0 && c.delete(be));
    }
    r.remove(ae);
  }
  function x(ae) {
    const $ = r.get(ae);
    e.deleteTexture($.__webglTexture);
    const be = ae.source,
      Ie = c.get(be);
    (delete Ie[$.__cacheKey], a.memory.textures--);
  }
  function T(ae) {
    const $ = r.get(ae);
    $.__depthDisposeCallback && $.__depthDisposeCallback();
    const be = ae.depthTexture;
    if ((be && be.renderTarget === ae && I(be), ae.isWebGLCubeRenderTarget))
      for (let Ge = 0; Ge < 6; Ge++) {
        if (Array.isArray($.__webglFramebuffer[Ge]))
          for (let We = 0; We < $.__webglFramebuffer[Ge].length; We++) e.deleteFramebuffer($.__webglFramebuffer[Ge][We]);
        else e.deleteFramebuffer($.__webglFramebuffer[Ge]);
        $.__webglDepthbuffer && e.deleteRenderbuffer($.__webglDepthbuffer[Ge]);
      }
    else {
      if (Array.isArray($.__webglFramebuffer)) for (let Ge = 0; Ge < $.__webglFramebuffer.length; Ge++) e.deleteFramebuffer($.__webglFramebuffer[Ge]);
      else e.deleteFramebuffer($.__webglFramebuffer);
      if (
        ($.__webglDepthbuffer && e.deleteRenderbuffer($.__webglDepthbuffer),
        $.__webglMultisampledFramebuffer && e.deleteFramebuffer($.__webglMultisampledFramebuffer),
        $.__webglColorRenderbuffer)
      )
        for (let Ge = 0; Ge < $.__webglColorRenderbuffer.length; Ge++)
          $.__webglColorRenderbuffer[Ge] && e.deleteRenderbuffer($.__webglColorRenderbuffer[Ge]);
      $.__webglDepthRenderbuffer && e.deleteRenderbuffer($.__webglDepthRenderbuffer);
    }
    const Ie = ae.textures;
    for (let Ge = 0, We = Ie.length; Ge < We; Ge++) {
      const Je = r.get(Ie[Ge]);
      (Je.__webglTexture && (e.deleteTexture(Je.__webglTexture), a.memory.textures--), r.remove(Ie[Ge]));
    }
    r.remove(ae);
  }
  let O = 0;
  function N() {
    O = 0;
  }
  function q() {
    return O;
  }
  function k(ae) {
    O = ae;
  }
  function W() {
    const ae = O;
    return (
      ae >= i.maxTextures && Kt("WebGLTextures: Trying to use " + (ae + 1) + " texture units while this GPU supports only " + i.maxTextures),
      (O += 1),
      ae
    );
  }
  function V(ae) {
    const $ = [];
    return (
      $.push(ae.wrapS),
      $.push(ae.wrapT),
      $.push(ae.wrapR || 0),
      $.push(ae.magFilter),
      $.push(ae.minFilter),
      $.push(ae.anisotropy),
      $.push(ae.internalFormat),
      $.push(ae.format),
      $.push(ae.type),
      $.push(ae.generateMipmaps),
      $.push(ae.mipmapsAutoUpdate),
      $.push(ae.premultiplyAlpha),
      $.push(ae.flipY),
      $.push(ae.unpackAlignment),
      $.push(ae.colorSpace),
      $.join()
    );
  }
  function oe(ae, $) {
    const be = r.get(ae);
    if (
      (ae.isVideoTexture && De(ae), ae.isRenderTargetTexture === !1 && ae.isExternalTexture !== !0 && ae.version > 0 && be.__version !== ae.version)
    ) {
      const Ie = ae.image;
      if (Ie === null) Kt("WebGLRenderer: Texture marked for update but no image data found.");
      else if (Ie.complete === !1) Kt("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        se(be, ae, $);
        return;
      }
    } else ae.isExternalTexture && (be.__webglTexture = ae.sourceTexture ? ae.sourceTexture : null);
    n.bindTexture(e.TEXTURE_2D, be.__webglTexture, e.TEXTURE0 + $);
  }
  function j(ae, $) {
    const be = r.get(ae);
    if (ae.isRenderTargetTexture === !1 && ae.version > 0 && be.__version !== ae.version) {
      se(be, ae, $);
      return;
    } else ae.isExternalTexture && (be.__webglTexture = ae.sourceTexture ? ae.sourceTexture : null);
    n.bindTexture(e.TEXTURE_2D_ARRAY, be.__webglTexture, e.TEXTURE0 + $);
  }
  function te(ae, $) {
    const be = r.get(ae);
    if (ae.isRenderTargetTexture === !1 && ae.version > 0 && be.__version !== ae.version) {
      se(be, ae, $);
      return;
    }
    n.bindTexture(e.TEXTURE_3D, be.__webglTexture, e.TEXTURE0 + $);
  }
  function Z(ae, $) {
    const be = r.get(ae);
    if (ae.version > 0 && be.__version !== ae.version) {
      he(be, ae, $);
      return;
    }
    n.bindTexture(e.TEXTURE_CUBE_MAP, be.__webglTexture, e.TEXTURE0 + $);
  }
  const me = { [Go]: e.REPEAT, [ba]: e.CLAMP_TO_EDGE, [Sm]: e.MIRRORED_REPEAT },
    B = {
      [Ur]: e.NEAREST,
      [pT]: e.NEAREST_MIPMAP_NEAREST,
      [Kf]: e.NEAREST_MIPMAP_LINEAR,
      [ui]: e.LINEAR,
      [Em]: e.LINEAR_MIPMAP_NEAREST,
      [Ma]: e.LINEAR_MIPMAP_LINEAR,
    },
    Y = { [mT]: e.NEVER, [v2]: e.ALWAYS, [vT]: e.LESS, [h2]: e.LEQUAL, [gT]: e.EQUAL, [m2]: e.GEQUAL, [bT]: e.GREATER, [MT]: e.NOTEQUAL };
  function H(ae, $) {
    if (
      ($.type === us &&
        t.has("OES_texture_float_linear") === !1 &&
        ($.magFilter === ui ||
          $.magFilter === Em ||
          $.magFilter === Kf ||
          $.magFilter === Ma ||
          $.minFilter === ui ||
          $.minFilter === Em ||
          $.minFilter === Kf ||
          $.minFilter === Ma) &&
        Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
      e.texParameteri(ae, e.TEXTURE_WRAP_S, me[$.wrapS]),
      e.texParameteri(ae, e.TEXTURE_WRAP_T, me[$.wrapT]),
      (ae === e.TEXTURE_3D || ae === e.TEXTURE_2D_ARRAY) && e.texParameteri(ae, e.TEXTURE_WRAP_R, me[$.wrapR]),
      e.texParameteri(ae, e.TEXTURE_MAG_FILTER, B[$.magFilter]),
      e.texParameteri(ae, e.TEXTURE_MIN_FILTER, B[$.minFilter]),
      $.compareFunction &&
        (e.texParameteri(ae, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(ae, e.TEXTURE_COMPARE_FUNC, Y[$.compareFunction])),
      t.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if ($.magFilter === Ur || ($.minFilter !== Kf && $.minFilter !== Ma) || ($.type === us && t.has("OES_texture_float_linear") === !1)) return;
      if ($.anisotropy > 1 || r.get($).__currentAnisotropy) {
        const be = t.get("EXT_texture_filter_anisotropic");
        (e.texParameterf(ae, be.TEXTURE_MAX_ANISOTROPY_EXT, Math.min($.anisotropy, i.getMaxAnisotropy())),
          (r.get($).__currentAnisotropy = $.anisotropy));
      }
    }
  }
  function K(ae, $) {
    let be = !1;
    ae.__webglInit === void 0 && ((ae.__webglInit = !0), $.addEventListener("dispose", w), v($));
    const Ie = $.source;
    let Ge = c.get(Ie);
    Ge === void 0 && ((Ge = {}), c.set(Ie, Ge));
    const We = V($);
    if (We !== ae.__cacheKey) {
      (Ge[We] === void 0 && ((Ge[We] = { texture: e.createTexture(), usedTimes: 0 }), a.memory.textures++, (be = !0)), Ge[We].usedTimes++);
      const Je = Ge[ae.__cacheKey];
      (Je !== void 0 && (Ge[ae.__cacheKey].usedTimes--, Je.usedTimes === 0 && x($)), (ae.__cacheKey = We), (ae.__webglTexture = Ge[We].texture));
    }
    return be;
  }
  function ne(ae, $, be) {
    return Math.floor(Math.floor(ae / be) / $);
  }
  function Q(ae, $, be, Ie) {
    const We = ae.updateRanges;
    if (We.length === 0) n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, $.width, $.height, be, Ie, $.data);
    else {
      We.sort((xe, Ye) => xe.start - Ye.start);
      let Je = 0;
      for (let xe = 1; xe < We.length; xe++) {
        const Ye = We[Je],
          ce = We[xe],
          _e = Ye.start + Ye.count,
          ue = ne(ce.start, $.width, 4),
          we = ne(Ye.start, $.width, 4);
        ce.start <= _e + 1 && ue === we && ne(ce.start + ce.count - 1, $.width, 4) === ue
          ? (Ye.count = Math.max(Ye.count, ce.start + ce.count - Ye.start))
          : (++Je, (We[Je] = ce));
      }
      We.length = Je + 1;
      const ze = n.getParameter(e.UNPACK_ROW_LENGTH),
        je = n.getParameter(e.UNPACK_SKIP_PIXELS),
        nt = n.getParameter(e.UNPACK_SKIP_ROWS);
      n.pixelStorei(e.UNPACK_ROW_LENGTH, $.width);
      for (let xe = 0, Ye = We.length; xe < Ye; xe++) {
        const ce = We[xe],
          _e = Math.floor(ce.start / 4),
          ue = Math.ceil(ce.count / 4),
          we = _e % $.width,
          Qe = Math.floor(_e / $.width),
          Ze = ue,
          He = 1;
        (n.pixelStorei(e.UNPACK_SKIP_PIXELS, we),
          n.pixelStorei(e.UNPACK_SKIP_ROWS, Qe),
          n.texSubImage2D(e.TEXTURE_2D, 0, we, Qe, Ze, He, be, Ie, $.data));
      }
      (ae.clearUpdateRanges(),
        n.pixelStorei(e.UNPACK_ROW_LENGTH, ze),
        n.pixelStorei(e.UNPACK_SKIP_PIXELS, je),
        n.pixelStorei(e.UNPACK_SKIP_ROWS, nt));
    }
  }
  function se(ae, $, be) {
    let Ie = e.TEXTURE_2D;
    (($.isDataArrayTexture || $.isCompressedArrayTexture) && (Ie = e.TEXTURE_2D_ARRAY), $.isData3DTexture && (Ie = e.TEXTURE_3D));
    const Ge = K(ae, $),
      We = $.source;
    n.bindTexture(Ie, ae.__webglTexture, e.TEXTURE0 + be);
    const Je = r.get(We);
    if (We.version !== Je.__version || Ge === !0) {
      if ((n.activeTexture(e.TEXTURE0 + be), (typeof ImageBitmap < "u" && $.image instanceof ImageBitmap) === !1)) {
        const He = wn.getPrimaries(wn.workingColorSpace),
          fe = $.colorSpace === to ? null : wn.getPrimaries($.colorSpace),
          Xe = $.colorSpace === to || He === fe ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
        (n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, $.flipY),
          n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, $.premultiplyAlpha),
          n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, Xe));
      }
      n.pixelStorei(e.UNPACK_ALIGNMENT, $.unpackAlignment);
      let je = y($.image, !1, i.maxTextureSize);
      je = qe($, je);
      const nt = s.convert($.format, $.colorSpace),
        xe = s.convert($.type);
      let Ye = E($.internalFormat, nt, xe, $.normalized, $.colorSpace, $.isVideoTexture);
      H(Ie, $);
      let ce;
      const _e = $.mipmaps,
        ue = $.isVideoTexture !== !0,
        we = Je.__version === void 0 || Ge === !0,
        Qe = We.dataReady,
        Ze = D($, je);
      if ($.isDepthTexture)
        ((Ye = A($.format === eo, $.type)),
          we &&
            (ue
              ? n.texStorage2D(e.TEXTURE_2D, 1, Ye, je.width, je.height)
              : n.texImage2D(e.TEXTURE_2D, 0, Ye, je.width, je.height, 0, nt, xe, null)));
      else if ($.isDataTexture)
        if (_e.length > 0) {
          ue && we && n.texStorage2D(e.TEXTURE_2D, Ze, Ye, _e[0].width, _e[0].height);
          for (let He = 0, fe = _e.length; He < fe; He++)
            ((ce = _e[He]),
              ue
                ? Qe && n.texSubImage2D(e.TEXTURE_2D, He, 0, 0, ce.width, ce.height, nt, xe, ce.data)
                : n.texImage2D(e.TEXTURE_2D, He, Ye, ce.width, ce.height, 0, nt, xe, ce.data));
          $.generateMipmaps = !1;
        } else
          ue
            ? (we && n.texStorage2D(e.TEXTURE_2D, Ze, Ye, je.width, je.height), Qe && Q($, je, nt, xe))
            : n.texImage2D(e.TEXTURE_2D, 0, Ye, je.width, je.height, 0, nt, xe, je.data);
      else if ($.isCompressedTexture)
        if ($.isCompressedArrayTexture) {
          ue && we && n.texStorage3D(e.TEXTURE_2D_ARRAY, Ze, Ye, _e[0].width, _e[0].height, je.depth);
          for (let He = 0, fe = _e.length; He < fe; He++)
            if (((ce = _e[He]), $.format !== xs))
              if (nt !== null)
                if (ue) {
                  if (Qe)
                    if ($.layerUpdates.size > 0) {
                      const Xe = X_(ce.width, ce.height, $.format, $.type);
                      for (const Ue of $.layerUpdates) {
                        const Fe = ce.data.subarray((Ue * Xe) / ce.data.BYTES_PER_ELEMENT, ((Ue + 1) * Xe) / ce.data.BYTES_PER_ELEMENT);
                        n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, He, 0, 0, Ue, ce.width, ce.height, 1, nt, Fe);
                      }
                    } else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, He, 0, 0, 0, ce.width, ce.height, je.depth, nt, ce.data);
                } else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, He, Ye, ce.width, ce.height, je.depth, 0, ce.data, 0, 0);
              else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              ue
                ? Qe && n.texSubImage3D(e.TEXTURE_2D_ARRAY, He, 0, 0, 0, ce.width, ce.height, je.depth, nt, xe, ce.data)
                : n.texImage3D(e.TEXTURE_2D_ARRAY, He, Ye, ce.width, ce.height, je.depth, 0, nt, xe, ce.data);
          $.layerUpdates.size > 0 && $.clearLayerUpdates();
        } else {
          ue && we && n.texStorage2D(e.TEXTURE_2D, Ze, Ye, _e[0].width, _e[0].height);
          for (let He = 0, fe = _e.length; He < fe; He++)
            ((ce = _e[He]),
              $.format !== xs
                ? nt !== null
                  ? ue
                    ? Qe && n.compressedTexSubImage2D(e.TEXTURE_2D, He, 0, 0, ce.width, ce.height, nt, ce.data)
                    : n.compressedTexImage2D(e.TEXTURE_2D, He, Ye, ce.width, ce.height, 0, ce.data)
                  : Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()")
                : ue
                  ? Qe && n.texSubImage2D(e.TEXTURE_2D, He, 0, 0, ce.width, ce.height, nt, xe, ce.data)
                  : n.texImage2D(e.TEXTURE_2D, He, Ye, ce.width, ce.height, 0, nt, xe, ce.data));
        }
      else if ($.isDataArrayTexture)
        if (ue) {
          if ((we && n.texStorage3D(e.TEXTURE_2D_ARRAY, Ze, Ye, je.width, je.height, je.depth), Qe))
            if ($.layerUpdates.size > 0) {
              const He = X_(je.width, je.height, $.format, $.type);
              for (const fe of $.layerUpdates) {
                const Xe = je.data.subarray((fe * He) / je.data.BYTES_PER_ELEMENT, ((fe + 1) * He) / je.data.BYTES_PER_ELEMENT);
                n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, fe, je.width, je.height, 1, nt, xe, Xe);
              }
              $.clearLayerUpdates();
            } else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, je.width, je.height, je.depth, nt, xe, je.data);
        } else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, Ye, je.width, je.height, je.depth, 0, nt, xe, je.data);
      else if ($.isData3DTexture)
        ue
          ? (we && n.texStorage3D(e.TEXTURE_3D, Ze, Ye, je.width, je.height, je.depth),
            Qe && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, je.width, je.height, je.depth, nt, xe, je.data))
          : n.texImage3D(e.TEXTURE_3D, 0, Ye, je.width, je.height, je.depth, 0, nt, xe, je.data);
      else if ($.isFramebufferTexture) {
        if (we)
          if (ue) n.texStorage2D(e.TEXTURE_2D, Ze, Ye, je.width, je.height);
          else {
            let He = je.width,
              fe = je.height;
            for (let Xe = 0; Xe < Ze; Xe++) (n.texImage2D(e.TEXTURE_2D, Xe, Ye, He, fe, 0, nt, xe, null), (He >>= 1), (fe >>= 1));
          }
      } else if ($.isHTMLTexture) {
        if ("texElementImage2D" in e) {
          const He = e.canvas;
          if ((He.hasAttribute("layoutsubtree") || He.setAttribute("layoutsubtree", "true"), je.parentNode !== He)) {
            (He.appendChild(je),
              p.add($),
              (He.onpaint = (fe) => {
                const Xe = fe.changedElements;
                for (const Ue of p) Xe.includes(Ue.image) && (Ue.needsUpdate = !0);
              }),
              He.requestPaint());
            return;
          }
          if (e.texElementImage2D.length === 3) e.texElementImage2D(e.TEXTURE_2D, e.RGBA8, je);
          else {
            const Xe = e.RGBA,
              Ue = e.RGBA,
              Fe = e.UNSIGNED_BYTE;
            e.texElementImage2D(e.TEXTURE_2D, 0, Xe, Ue, Fe, je);
          }
          (e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR),
            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE));
        }
      } else if (_e.length > 0) {
        if (ue && we) {
          const He = $e(_e[0]);
          n.texStorage2D(e.TEXTURE_2D, Ze, Ye, He.width, He.height);
        }
        for (let He = 0, fe = _e.length; He < fe; He++)
          ((ce = _e[He]), ue ? Qe && n.texSubImage2D(e.TEXTURE_2D, He, 0, 0, nt, xe, ce) : n.texImage2D(e.TEXTURE_2D, He, Ye, nt, xe, ce));
        $.generateMipmaps = !1;
      } else if (ue) {
        if (we) {
          const He = $e(je);
          n.texStorage2D(e.TEXTURE_2D, Ze, Ye, He.width, He.height);
        }
        Qe && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, nt, xe, je);
      } else n.texImage2D(e.TEXTURE_2D, 0, Ye, nt, xe, je);
      (m($) && $.mipmapsAutoUpdate === !0 && S(Ie), (Je.__version = We.version), $.onUpdate && $.onUpdate($));
    }
    ae.__version = $.version;
  }
  function he(ae, $, be) {
    if ($.image.length !== 6) return;
    const Ie = K(ae, $),
      Ge = $.source;
    n.bindTexture(e.TEXTURE_CUBE_MAP, ae.__webglTexture, e.TEXTURE0 + be);
    const We = r.get(Ge);
    if (Ge.version !== We.__version || Ie === !0) {
      n.activeTexture(e.TEXTURE0 + be);
      const Je = wn.getPrimaries(wn.workingColorSpace),
        ze = $.colorSpace === to ? null : wn.getPrimaries($.colorSpace),
        je = $.colorSpace === to || Je === ze ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
      (n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, $.flipY),
        n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, $.premultiplyAlpha),
        n.pixelStorei(e.UNPACK_ALIGNMENT, $.unpackAlignment),
        n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, je));
      const nt = $.isCompressedTexture || $.image[0].isCompressedTexture,
        xe = $.image[0] && $.image[0].isDataTexture,
        Ye = [];
      for (let Ue = 0; Ue < 6; Ue++)
        (!nt && !xe ? (Ye[Ue] = y($.image[Ue], !0, i.maxCubemapSize)) : (Ye[Ue] = xe ? $.image[Ue].image : $.image[Ue]), (Ye[Ue] = qe($, Ye[Ue])));
      const ce = Ye[0],
        _e = s.convert($.format, $.colorSpace),
        ue = s.convert($.type);
      let we = E($.internalFormat, _e, ue, $.normalized, $.colorSpace);
      const Qe = $.isVideoTexture !== !0,
        Ze = We.__version === void 0 || Ie === !0,
        He = Ge.dataReady;
      let fe = D($, ce);
      H(e.TEXTURE_CUBE_MAP, $);
      let Xe;
      if ($.isDepthTexture) {
        if (((we = A($.format === eo, $.type)), Ze))
          if (Qe) n.texStorage2D(e.TEXTURE_CUBE_MAP, 1, we, ce.width, ce.height);
          else for (let Ue = 0; Ue < 6; Ue++) n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, 0, we, ce.width, ce.height, 0, _e, ue, null);
      } else if (nt) {
        Qe && Ze && n.texStorage2D(e.TEXTURE_CUBE_MAP, fe, we, ce.width, ce.height);
        for (let Ue = 0; Ue < 6; Ue++) {
          Xe = Ye[Ue].mipmaps;
          for (let Fe = 0; Fe < Xe.length; Fe++) {
            const at = Xe[Fe];
            $.format !== xs
              ? _e !== null
                ? Qe
                  ? He && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe, 0, 0, at.width, at.height, _e, at.data)
                  : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe, we, at.width, at.height, 0, at.data)
                : Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()")
              : Qe
                ? He && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe, 0, 0, at.width, at.height, _e, ue, at.data)
                : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe, we, at.width, at.height, 0, _e, ue, at.data);
          }
        }
      } else {
        if (((Xe = $.mipmaps), Qe && Ze)) {
          Xe.length > 0 && fe++;
          const Ue = $e(Ye[0]);
          n.texStorage2D(e.TEXTURE_CUBE_MAP, fe, we, Ue.width, Ue.height);
        }
        for (let Ue = 0; Ue < 6; Ue++)
          if (xe) {
            Qe
              ? He && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, 0, 0, 0, Ye[Ue].width, Ye[Ue].height, _e, ue, Ye[Ue].data)
              : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, 0, we, Ye[Ue].width, Ye[Ue].height, 0, _e, ue, Ye[Ue].data);
            for (let Fe = 0; Fe < Xe.length; Fe++) {
              const vt = Xe[Fe].image[Ue].image;
              Qe
                ? He && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe + 1, 0, 0, vt.width, vt.height, _e, ue, vt.data)
                : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe + 1, we, vt.width, vt.height, 0, _e, ue, vt.data);
            }
          } else {
            Qe
              ? He && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, 0, 0, 0, _e, ue, Ye[Ue])
              : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, 0, we, _e, ue, Ye[Ue]);
            for (let Fe = 0; Fe < Xe.length; Fe++) {
              const at = Xe[Fe];
              Qe
                ? He && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe + 1, 0, 0, _e, ue, at.image[Ue])
                : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + Ue, Fe + 1, we, _e, ue, at.image[Ue]);
            }
          }
      }
      (m($) && $.mipmapsAutoUpdate === !0 && S(e.TEXTURE_CUBE_MAP), (We.__version = Ge.version), $.onUpdate && $.onUpdate($));
    }
    ae.__version = $.version;
  }
  function Ee(ae, $, be, Ie, Ge, We) {
    const Je = s.convert(be.format, be.colorSpace),
      ze = s.convert(be.type),
      je = E(be.internalFormat, Je, ze, be.normalized, be.colorSpace),
      nt = r.get($),
      xe = r.get(be);
    if (((xe.__renderTarget = $), !nt.__hasExternalTextures)) {
      const Ye = Math.max(1, $.width >> We),
        ce = Math.max(1, $.height >> We);
      Ge === e.TEXTURE_3D || Ge === e.TEXTURE_2D_ARRAY
        ? n.texImage3D(Ge, We, je, Ye, ce, $.depth, 0, Je, ze, null)
        : n.texImage2D(Ge, We, je, Ye, ce, 0, Je, ze, null);
    }
    (n.bindFramebuffer(e.FRAMEBUFFER, ae),
      Ce($)
        ? o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, Ie, Ge, xe.__webglTexture, 0, ee($))
        : (Ge === e.TEXTURE_2D || (Ge >= e.TEXTURE_CUBE_MAP_POSITIVE_X && Ge <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          e.framebufferTexture2D(e.FRAMEBUFFER, Ie, Ge, xe.__webglTexture, We),
      n.bindFramebuffer(e.FRAMEBUFFER, null));
  }
  function Ae(ae, $, be) {
    if ((e.bindRenderbuffer(e.RENDERBUFFER, ae), $.depthBuffer)) {
      const Ie = $.depthTexture,
        Ge = Ie && Ie.isDepthTexture ? Ie.type : null,
        We = A($.stencilBuffer, Ge),
        Je = $.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
      (Ce($)
        ? o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, ee($), We, $.width, $.height)
        : be
          ? e.renderbufferStorageMultisample(e.RENDERBUFFER, ee($), We, $.width, $.height)
          : e.renderbufferStorage(e.RENDERBUFFER, We, $.width, $.height),
        e.framebufferRenderbuffer(e.FRAMEBUFFER, Je, e.RENDERBUFFER, ae));
    } else {
      const Ie = $.textures;
      for (let Ge = 0; Ge < Ie.length; Ge++) {
        const We = Ie[Ge],
          Je = s.convert(We.format, We.colorSpace),
          ze = s.convert(We.type),
          je = E(We.internalFormat, Je, ze, We.normalized, We.colorSpace);
        Ce($)
          ? o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, ee($), je, $.width, $.height)
          : be
            ? e.renderbufferStorageMultisample(e.RENDERBUFFER, ee($), je, $.width, $.height)
            : e.renderbufferStorage(e.RENDERBUFFER, je, $.width, $.height);
      }
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null);
  }
  function le(ae, $, be) {
    const Ie = $.isWebGLCubeRenderTarget === !0;
    if ((n.bindFramebuffer(e.FRAMEBUFFER, ae), !($.depthTexture && $.depthTexture.isDepthTexture)))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const Ge = r.get($.depthTexture);
    Ge.__renderTarget = $;
    const We = Ie ? $.depthTexture.image[0] : $.depthTexture.image;
    ((!Ge.__webglTexture || We.width !== $.width || We.height !== $.height) &&
      ((We.width = $.width), (We.height = $.height), ($.depthTexture.needsUpdate = !0)),
      Ie ? Z($.depthTexture, 0) : oe($.depthTexture, 0));
    const Je = Ge.__webglTexture,
      ze = ee($),
      je = Ie ? e.TEXTURE_CUBE_MAP_POSITIVE_X + be : e.TEXTURE_2D,
      nt = $.depthTexture.format === eo ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
    if ($.depthTexture.format === Ka)
      Ce($) ? o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, nt, je, Je, 0, ze) : e.framebufferTexture2D(e.FRAMEBUFFER, nt, je, Je, 0);
    else if ($.depthTexture.format === eo)
      Ce($) ? o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, nt, je, Je, 0, ze) : e.framebufferTexture2D(e.FRAMEBUFFER, nt, je, Je, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Pe(ae) {
    const $ = r.get(ae),
      be = ae.isWebGLCubeRenderTarget === !0;
    if ($.__boundDepthTexture !== ae.depthTexture) {
      const Ie = ae.depthTexture;
      if (($.__depthDisposeCallback && $.__depthDisposeCallback(), Ie)) {
        const Ge = () => {
          (delete $.__boundDepthTexture, delete $.__depthDisposeCallback, Ie.removeEventListener("dispose", Ge));
        };
        (Ie.addEventListener("dispose", Ge), ($.__depthDisposeCallback = Ge));
      }
      $.__boundDepthTexture = Ie;
    }
    if (ae.depthTexture && !$.__autoAllocateDepthBuffer)
      if (be) for (let Ie = 0; Ie < 6; Ie++) le($.__webglFramebuffer[Ie], ae, Ie);
      else ae.texture.mipmaps.length > 0 ? le($.__webglFramebuffer[0], ae, 0) : le($.__webglFramebuffer, ae, 0);
    else if (be) {
      $.__webglDepthbuffer = [];
      for (let Ie = 0; Ie < 6; Ie++)
        if ((n.bindFramebuffer(e.FRAMEBUFFER, $.__webglFramebuffer[Ie]), $.__webglDepthbuffer[Ie] === void 0))
          (($.__webglDepthbuffer[Ie] = e.createRenderbuffer()), Ae($.__webglDepthbuffer[Ie], ae, !1));
        else {
          const Ge = ae.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
            We = $.__webglDepthbuffer[Ie];
          (e.bindRenderbuffer(e.RENDERBUFFER, We), e.framebufferRenderbuffer(e.FRAMEBUFFER, Ge, e.RENDERBUFFER, We));
        }
    } else if (
      (ae.texture.mipmaps.length > 0
        ? n.bindFramebuffer(e.FRAMEBUFFER, $.__webglFramebuffer[0])
        : n.bindFramebuffer(e.FRAMEBUFFER, $.__webglFramebuffer),
      $.__webglDepthbuffer === void 0)
    )
      (($.__webglDepthbuffer = e.createRenderbuffer()), Ae($.__webglDepthbuffer, ae, !1));
    else {
      const Ge = ae.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
        We = $.__webglDepthbuffer;
      (e.bindRenderbuffer(e.RENDERBUFFER, We), e.framebufferRenderbuffer(e.FRAMEBUFFER, Ge, e.RENDERBUFFER, We));
    }
    n.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function ke(ae, $, be) {
    const Ie = r.get(ae);
    ($ !== void 0 && Ee(Ie.__webglFramebuffer, ae, ae.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), be !== void 0 && Pe(ae));
  }
  function de(ae) {
    const $ = ae.texture,
      be = r.get(ae),
      Ie = r.get($);
    (ae.addEventListener("dispose", R), v(ae));
    const Ge = ae.textures,
      We = ae.isWebGLCubeRenderTarget === !0,
      Je = Ge.length > 1;
    if ((Je || (Ie.__webglTexture === void 0 && (Ie.__webglTexture = e.createTexture()), (Ie.__version = $.version), a.memory.textures++), We)) {
      be.__webglFramebuffer = [];
      for (let ze = 0; ze < 6; ze++)
        if ($.mipmaps.length > 0) {
          be.__webglFramebuffer[ze] = [];
          for (let je = 0; je < $.mipmaps.length; je++) be.__webglFramebuffer[ze][je] = e.createFramebuffer();
        } else be.__webglFramebuffer[ze] = e.createFramebuffer();
    } else {
      if ($.mipmaps.length > 0) {
        be.__webglFramebuffer = [];
        for (let ze = 0; ze < $.mipmaps.length; ze++) be.__webglFramebuffer[ze] = e.createFramebuffer();
      } else be.__webglFramebuffer = e.createFramebuffer();
      if (Je)
        for (let ze = 0, je = Ge.length; ze < je; ze++) {
          const nt = r.get(Ge[ze]);
          nt.__webglTexture === void 0 && ((nt.__webglTexture = e.createTexture()), a.memory.textures++);
        }
      if (ae.samples > 0 && Ce(ae) === !1) {
        ((be.__webglMultisampledFramebuffer = e.createFramebuffer()),
          (be.__webglColorRenderbuffer = []),
          n.bindFramebuffer(e.FRAMEBUFFER, be.__webglMultisampledFramebuffer));
        for (let ze = 0; ze < Ge.length; ze++) {
          const je = Ge[ze];
          ((be.__webglColorRenderbuffer[ze] = e.createRenderbuffer()), e.bindRenderbuffer(e.RENDERBUFFER, be.__webglColorRenderbuffer[ze]));
          const nt = s.convert(je.format, je.colorSpace),
            xe = s.convert(je.type),
            Ye = E(je.internalFormat, nt, xe, je.normalized, je.colorSpace, ae.isXRRenderTarget === !0),
            ce = ee(ae);
          (e.renderbufferStorageMultisample(e.RENDERBUFFER, ce, Ye, ae.width, ae.height),
            e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + ze, e.RENDERBUFFER, be.__webglColorRenderbuffer[ze]));
        }
        (e.bindRenderbuffer(e.RENDERBUFFER, null),
          ae.depthBuffer && ((be.__webglDepthRenderbuffer = e.createRenderbuffer()), Ae(be.__webglDepthRenderbuffer, ae, !0)),
          n.bindFramebuffer(e.FRAMEBUFFER, null));
      }
    }
    if (We) {
      (n.bindTexture(e.TEXTURE_CUBE_MAP, Ie.__webglTexture), H(e.TEXTURE_CUBE_MAP, $));
      for (let ze = 0; ze < 6; ze++)
        if ($.mipmaps.length > 0)
          for (let je = 0; je < $.mipmaps.length; je++)
            Ee(be.__webglFramebuffer[ze][je], ae, $, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + ze, je);
        else Ee(be.__webglFramebuffer[ze], ae, $, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + ze, 0);
      (m($) ? S(e.TEXTURE_CUBE_MAP) : $.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, $.mipmaps.length - 1),
        n.unbindTexture());
    } else if (Je) {
      for (let ze = 0, je = Ge.length; ze < je; ze++) {
        const nt = Ge[ze],
          xe = r.get(nt);
        let Ye = e.TEXTURE_2D;
        ((ae.isWebGL3DRenderTarget || ae.isWebGLArrayRenderTarget) && (Ye = ae.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY),
          n.bindTexture(Ye, xe.__webglTexture),
          H(Ye, nt),
          Ee(be.__webglFramebuffer, ae, nt, e.COLOR_ATTACHMENT0 + ze, Ye, 0),
          m(nt) && S(Ye));
      }
      n.unbindTexture();
    } else {
      let ze = e.TEXTURE_2D;
      if (
        ((ae.isWebGL3DRenderTarget || ae.isWebGLArrayRenderTarget) && (ze = ae.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY),
        n.bindTexture(ze, Ie.__webglTexture),
        H(ze, $),
        $.mipmaps.length > 0)
      )
        for (let je = 0; je < $.mipmaps.length; je++) Ee(be.__webglFramebuffer[je], ae, $, e.COLOR_ATTACHMENT0, ze, je);
      else Ee(be.__webglFramebuffer, ae, $, e.COLOR_ATTACHMENT0, ze, 0);
      (m($) ? S(ze) : $.mipmaps.length > 0 && e.texParameteri(ze, e.TEXTURE_MAX_LEVEL, $.mipmaps.length - 1), n.unbindTexture());
    }
    ae.depthBuffer && Pe(ae);
  }
  function Oe(ae) {
    const $ = ae.textures;
    for (let be = 0, Ie = $.length; be < Ie; be++) {
      const Ge = $[be];
      if (m(Ge) && Ge.mipmapsAutoUpdate === !0) {
        const We = C(ae),
          Je = r.get(Ge).__webglTexture;
        (n.bindTexture(We, Je), S(We), n.unbindTexture());
      }
    }
  }
  const ye = [];
  function Le(ae) {
    if (ae.samples > 0) {
      if (Ce(ae) === !1) {
        const $ = ae.textures,
          be = ae.width,
          Ie = ae.height;
        let Ge = e.COLOR_BUFFER_BIT;
        const We = ae.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
          Je = r.get(ae),
          ze = $.length > 1;
        if (ze)
          for (let nt = 0; nt < $.length; nt++)
            (n.bindFramebuffer(e.FRAMEBUFFER, Je.__webglMultisampledFramebuffer),
              e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + nt, e.RENDERBUFFER, null),
              n.bindFramebuffer(e.FRAMEBUFFER, Je.__webglFramebuffer),
              e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + nt, e.TEXTURE_2D, null, 0));
        (n.bindFramebuffer(e.READ_FRAMEBUFFER, Je.__webglMultisampledFramebuffer),
          ae.texture.mipmaps.length > 0
            ? n.bindFramebuffer(e.DRAW_FRAMEBUFFER, Je.__webglFramebuffer[0])
            : n.bindFramebuffer(e.DRAW_FRAMEBUFFER, Je.__webglFramebuffer));
        for (let nt = 0; nt < $.length; nt++) {
          if (
            (ae.resolveDepthBuffer &&
              (ae.depthBuffer && (Ge |= e.DEPTH_BUFFER_BIT), ae.stencilBuffer && ae.resolveStencilBuffer && (Ge |= e.STENCIL_BUFFER_BIT)),
            ze)
          ) {
            e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, Je.__webglColorRenderbuffer[nt]);
            const xe = r.get($[nt]).__webglTexture;
            e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, xe, 0);
          }
          (e.blitFramebuffer(0, 0, be, Ie, 0, 0, be, Ie, Ge, e.NEAREST),
            l === !0 &&
              ((ye.length = 0),
              ye.push(e.COLOR_ATTACHMENT0 + nt),
              ae.depthBuffer && ae.storeMultisampledDepthBuffer === !1 && ye.push(We),
              e.invalidateFramebuffer(e.READ_FRAMEBUFFER, ye)));
        }
        if ((n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), ze))
          for (let nt = 0; nt < $.length; nt++) {
            (n.bindFramebuffer(e.FRAMEBUFFER, Je.__webglMultisampledFramebuffer),
              e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + nt, e.RENDERBUFFER, Je.__webglColorRenderbuffer[nt]));
            const xe = r.get($[nt]).__webglTexture;
            (n.bindFramebuffer(e.FRAMEBUFFER, Je.__webglFramebuffer),
              e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + nt, e.TEXTURE_2D, xe, 0));
          }
        n.bindFramebuffer(e.DRAW_FRAMEBUFFER, Je.__webglMultisampledFramebuffer);
      } else if (ae.depthBuffer && ae.storeMultisampledDepthBuffer === !1 && l) {
        const $ = ae.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
        e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [$]);
      }
    }
  }
  function ee(ae) {
    return Math.min(i.maxSamples, ae.samples);
  }
  function Ce(ae) {
    const $ = r.get(ae);
    return ae.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && $.__useRenderToTexture !== !1;
  }
  function De(ae) {
    const $ = a.render.frame;
    f.get(ae) !== $ && (f.set(ae, $), ae.update());
  }
  function qe(ae, $) {
    const be = ae.colorSpace,
      Ie = ae.format,
      Ge = ae.type;
    return (
      ae.isCompressedTexture === !0 ||
        ae.isVideoTexture === !0 ||
        (be !== od &&
          be !== to &&
          (wn.getTransfer(be) === Xn
            ? (Ie !== xs || Ge !== Yi) && Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
            : cn("WebGLTextures: Unsupported texture color space:", be))),
      $
    );
  }
  function $e(ae) {
    return (
      typeof HTMLImageElement < "u" && ae instanceof HTMLImageElement
        ? ((u.width = ae.naturalWidth || ae.width), (u.height = ae.naturalHeight || ae.height))
        : typeof VideoFrame < "u" && ae instanceof VideoFrame
          ? ((u.width = ae.displayWidth), (u.height = ae.displayHeight))
          : ((u.width = ae.width), (u.height = ae.height)),
      u
    );
  }
  ((this.allocateTextureUnit = W),
    (this.resetTextureUnits = N),
    (this.getTextureUnits = q),
    (this.setTextureUnits = k),
    (this.setTexture2D = oe),
    (this.setTexture2DArray = j),
    (this.setTexture3D = te),
    (this.setTextureCube = Z),
    (this.rebindTextures = ke),
    (this.setupRenderTarget = de),
    (this.updateRenderTargetMipmap = Oe),
    (this.updateMultisampleRenderTarget = Le),
    (this.setupDepthRenderbuffer = Pe),
    (this.setupFrameBufferTexture = Ee),
    (this.useMultisampledRTT = Ce),
    (this.dispose = P));
}
function bI(e, t) {
  function n(r, i = to) {
    let s;
    const a = wn.getTransfer(i);
    if (r === Yi) return e.UNSIGNED_BYTE;
    if (r === Am) return e.UNSIGNED_SHORT_4_4_4_4;
    if (r === Tm) return e.UNSIGNED_SHORT_5_5_5_1;
    if (r === a2) return e.UNSIGNED_INT_5_9_9_9_REV;
    if (r === o2) return e.UNSIGNED_INT_10F_11F_11F_REV;
    if (r === i2) return e.BYTE;
    if (r === s2) return e.SHORT;
    if (r === Hu) return e.UNSIGNED_SHORT;
    if (r === wm) return e.INT;
    if (r === Gs) return e.UNSIGNED_INT;
    if (r === us) return e.FLOAT;
    if (r === qs) return e.HALF_FLOAT;
    if (r === l2) return e.ALPHA;
    if (r === c2) return e.RGB;
    if (r === xs) return e.RGBA;
    if (r === Ka) return e.DEPTH_COMPONENT;
    if (r === eo) return e.DEPTH_STENCIL;
    if (r === Pm) return e.RED;
    if (r === Rm) return e.RED_INTEGER;
    if (r === qo) return e.RG;
    if (r === Cm) return e.RG_INTEGER;
    if (r === Lm) return e.RGBA_INTEGER;
    if (r === ed || r === td || r === nd || r === rd)
      if (a === Xn)
        if (((s = t.get("WEBGL_compressed_texture_s3tc_srgb")), s !== null)) {
          if (r === ed) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (r === td) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (r === nd) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (r === rd) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((s = t.get("WEBGL_compressed_texture_s3tc")), s !== null)) {
        if (r === ed) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (r === td) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (r === nd) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (r === rd) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (r === Im || r === Dm || r === Nm || r === Om)
      if (((s = t.get("WEBGL_compressed_texture_pvrtc")), s !== null)) {
        if (r === Im) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (r === Dm) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (r === Nm) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (r === Om) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (r === Um || r === Fm || r === zm || r === Bm || r === km || r === id || r === jm)
      if (((s = t.get("WEBGL_compressed_texture_etc")), s !== null)) {
        if (r === Um || r === Fm) return a === Xn ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (r === zm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
        if (r === Bm) return s.COMPRESSED_R11_EAC;
        if (r === km) return s.COMPRESSED_SIGNED_R11_EAC;
        if (r === id) return s.COMPRESSED_RG11_EAC;
        if (r === jm) return s.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    if (
      r === Gm ||
      r === qm ||
      r === Vm ||
      r === Hm ||
      r === Xm ||
      r === Wm ||
      r === $m ||
      r === Ym ||
      r === Zm ||
      r === Jm ||
      r === Qm ||
      r === Km ||
      r === ev ||
      r === tv
    )
      if (((s = t.get("WEBGL_compressed_texture_astc")), s !== null)) {
        if (r === Gm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (r === qm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (r === Vm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (r === Hm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (r === Xm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (r === Wm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (r === $m) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (r === Ym) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (r === Zm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (r === Jm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (r === Qm) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (r === Km) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (r === ev) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (r === tv) return a === Xn ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (r === nv || r === rv || r === iv)
      if (((s = t.get("EXT_texture_compression_bptc")), s !== null)) {
        if (r === nv) return a === Xn ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (r === rv) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (r === iv) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (r === sv || r === av || r === sd || r === ov)
      if (((s = t.get("EXT_texture_compression_rgtc")), s !== null)) {
        if (r === sv) return s.COMPRESSED_RED_RGTC1_EXT;
        if (r === av) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (r === sd) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (r === ov) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return r === nc ? e.UNSIGNED_INT_24_8 : e[r] !== void 0 ? e[r] : null;
  }
  return { convert: n };
}
var MI = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  _I = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  yI = class {
    constructor() {
      ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
    }
    init(e, t) {
      if (this.texture === null) {
        const n = new c_(e.texture);
        ((e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
          (this.texture = n));
      }
    }
    getMesh(e) {
      if (this.texture !== null && this.mesh === null) {
        const t = e.cameras[0].viewport,
          n = new Ta({
            vertexShader: MI,
            fragmentShader: _I,
            uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } },
          });
        this.mesh = new Zt(new Aa(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      ((this.texture = null), (this.mesh = null));
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  xI = class extends no {
    constructor(e, t) {
      super();
      const n = this;
      let r = null,
        i = 1,
        s = null,
        a = "local-floor",
        o = 1,
        l = null,
        u = null,
        f = null,
        p = null,
        d = null,
        c = null;
      const h = typeof XRWebGLBinding < "u",
        g = new yI(),
        b = {},
        M = t.getContextAttributes();
      let y = null,
        m = null;
      const S = [],
        C = [],
        E = new It();
      let A = null,
        D = null;
      const v = new ds();
      v.viewport = new er();
      const L = new ds();
      L.viewport = new er();
      const w = [v, L],
        R = new _P();
      let I = null,
        _ = null;
      ((this.cameraAutoUpdate = !0),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.getController = function (W) {
          let V = S[W];
          return (V === void 0 && ((V = new xv()), (S[W] = V)), V.getTargetRaySpace());
        }),
        (this.getControllerGrip = function (W) {
          let V = S[W];
          return (V === void 0 && ((V = new xv()), (S[W] = V)), V.getGripSpace());
        }),
        (this.getHand = function (W) {
          let V = S[W];
          return (V === void 0 && ((V = new xv()), (S[W] = V)), V.getHandSpace());
        }));
      function P(W) {
        const V = C.indexOf(W.inputSource);
        if (V === -1) return;
        const oe = S[V];
        oe !== void 0 && (oe.update(W.inputSource, W.frame, l || s), oe.dispatchEvent({ type: W.type, data: W.inputSource }));
      }
      function z() {
        (r.removeEventListener("select", P),
          r.removeEventListener("selectstart", P),
          r.removeEventListener("selectend", P),
          r.removeEventListener("squeeze", P),
          r.removeEventListener("squeezestart", P),
          r.removeEventListener("squeezeend", P),
          r.removeEventListener("end", z),
          r.removeEventListener("inputsourceschange", x));
        for (let W = 0; W < S.length; W++) {
          const V = C[W];
          V !== null && ((C[W] = null), S[W].disconnect(V));
        }
        ((I = null), (_ = null), g.reset());
        for (const W in b) delete b[W];
        if (
          (e.setRenderTarget(y),
          (d = null),
          (p = null),
          (f = null),
          (r = null),
          (m = null),
          k.stop(),
          (n.isPresenting = !1),
          e.setPixelRatio(A),
          e.setSize(E.width, E.height, !1),
          D !== null)
        ) {
          const W = D.camera;
          ((W.fov = D.fov), (W.zoom = D.zoom), W.updateProjectionMatrix(), (D = null));
        }
        n.dispatchEvent({ type: "sessionend" });
      }
      ((this.setFramebufferScaleFactor = function (W) {
        ((i = W), n.isPresenting === !0 && Kt("WebXRManager: Cannot change framebuffer scale while presenting."));
      }),
        (this.setReferenceSpaceType = function (W) {
          ((a = W), n.isPresenting === !0 && Kt("WebXRManager: Cannot change reference space type while presenting."));
        }),
        (this.getReferenceSpace = function () {
          return l || s;
        }),
        (this.setReferenceSpace = function (W) {
          l = W;
        }),
        (this.getBaseLayer = function () {
          return p !== null ? p : d;
        }),
        (this.getBinding = function () {
          return (f === null && h && (f = new XRWebGLBinding(r, t)), f);
        }),
        (this.getFrame = function () {
          return c;
        }),
        (this.getSession = function () {
          return r;
        }),
        (this.setSession = async function (W) {
          if (((r = W), r !== null)) {
            if (
              ((y = e.getRenderTarget()),
              r.addEventListener("select", P),
              r.addEventListener("selectstart", P),
              r.addEventListener("selectend", P),
              r.addEventListener("squeeze", P),
              r.addEventListener("squeezestart", P),
              r.addEventListener("squeezeend", P),
              r.addEventListener("end", z),
              r.addEventListener("inputsourceschange", x),
              M.xrCompatible !== !0 && (await t.makeXRCompatible()),
              (A = e.getPixelRatio()),
              e.getSize(E),
              h && "createProjectionLayer" in XRWebGLBinding.prototype)
            ) {
              let oe = null,
                j = null,
                te = null;
              M.depth && ((te = M.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24), (oe = M.stencil ? eo : Ka), (j = M.stencil ? nc : Gs));
              const Z = { colorFormat: t.RGBA8, depthFormat: te, scaleFactor: i };
              ((f = this.getBinding()),
                (p = f.createProjectionLayer(Z)),
                r.updateRenderState({ layers: [p] }),
                e.setPixelRatio(1),
                e.setSize(p.textureWidth, p.textureHeight, !1),
                (m = new Hs(p.textureWidth, p.textureHeight, {
                  format: xs,
                  type: Yi,
                  depthTexture: new yc(p.textureWidth, p.textureHeight, j, void 0, void 0, void 0, void 0, void 0, void 0, oe),
                  stencilBuffer: M.stencil,
                  colorSpace: e.outputColorSpace,
                  samples: M.antialias ? 4 : 0,
                  resolveDepthBuffer: p.ignoreDepthValues === !1,
                  resolveStencilBuffer: p.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: p.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: p.ignoreDepthValues === !1,
                })));
            } else {
              const oe = { antialias: M.antialias, alpha: !0, depth: M.depth, stencil: M.stencil, framebufferScaleFactor: i };
              ((d = new XRWebGLLayer(r, t, oe)),
                r.updateRenderState({ baseLayer: d }),
                e.setPixelRatio(1),
                e.setSize(d.framebufferWidth, d.framebufferHeight, !1),
                (m = new Hs(d.framebufferWidth, d.framebufferHeight, {
                  format: xs,
                  type: Yi,
                  colorSpace: e.outputColorSpace,
                  stencilBuffer: M.stencil,
                  resolveDepthBuffer: d.ignoreDepthValues === !1,
                  resolveStencilBuffer: d.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: d.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: d.ignoreDepthValues === !1,
                })));
            }
            ((m.isXRRenderTarget = !0),
              this.setFoveation(o),
              (l = null),
              (s = await r.requestReferenceSpace(a)),
              k.setContext(r),
              k.start(),
              (n.isPresenting = !0),
              n.dispatchEvent({ type: "sessionstart" }));
          }
        }),
        (this.getEnvironmentBlendMode = function () {
          if (r !== null) return r.environmentBlendMode;
        }),
        (this.getDepthTexture = function () {
          return g.getDepthTexture();
        }));
      function x(W) {
        for (let V = 0; V < W.removed.length; V++) {
          const oe = W.removed[V],
            j = C.indexOf(oe);
          j >= 0 && ((C[j] = null), S[j].disconnect(oe));
        }
        for (let V = 0; V < W.added.length; V++) {
          const oe = W.added[V];
          let j = C.indexOf(oe);
          if (j === -1) {
            for (let Z = 0; Z < S.length; Z++)
              if (Z >= C.length) {
                (C.push(oe), (j = Z));
                break;
              } else if (C[Z] === null) {
                ((C[Z] = oe), (j = Z));
                break;
              }
            if (j === -1) break;
          }
          const te = S[j];
          te && te.connect(oe);
        }
      }
      function T(W, V) {
        (V === null ? W.matrixWorld.copy(W.matrix) : W.matrixWorld.multiplyMatrices(V.matrixWorld, W.matrix),
          W.matrixWorldInverse.copy(W.matrixWorld).invert());
      }
      this.updateCamera = function (W) {
        if (r === null) return;
        let V = W.near,
          oe = W.far;
        (g.texture !== null && (g.depthNear > 0 && (V = g.depthNear), g.depthFar > 0 && (oe = g.depthFar)),
          (R.near = L.near = v.near = V),
          (R.far = L.far = v.far = oe),
          (I !== R.near || _ !== R.far) && (r.updateRenderState({ depthNear: R.near, depthFar: R.far }), (I = R.near), (_ = R.far)),
          (R.layers.mask = W.layers.mask | 6),
          (v.layers.mask = R.layers.mask & -5),
          (L.layers.mask = R.layers.mask & -3));
        const j = W.parent,
          te = R.cameras;
        T(R, j);
        for (let Z = 0; Z < te.length; Z++) T(te[Z], j);
        (R.projectionMatrix.copy(v.projectionMatrix),
          R.projectionMatrixInverse.copy(v.projectionMatrixInverse),
          D === null && W.isPerspectiveCamera && (D = { camera: W, fov: W.fov, zoom: W.zoom }),
          O(W, R, j));
      };
      function O(W, V, oe) {
        (oe === null ? W.matrix.copy(V.matrixWorld) : (W.matrix.copy(oe.matrixWorld), W.matrix.invert(), W.matrix.multiply(V.matrixWorld)),
          W.matrix.decompose(W.position, W.quaternion, W.scale),
          W.updateMatrixWorld(!0),
          W.projectionMatrix.copy(V.projectionMatrix),
          W.projectionMatrixInverse.copy(V.projectionMatrixInverse),
          W.isPerspectiveCamera && ((W.fov = Wu * 2 * Math.atan(1 / W.projectionMatrix.elements[5])), (W.zoom = 1)));
      }
      ((this.getCamera = function () {
        return R;
      }),
        (this.getFoveation = function () {
          if (!(p === null && d === null)) return o;
        }),
        (this.setFoveation = function (W) {
          ((o = W), p !== null && (p.fixedFoveation = W), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = W));
        }),
        (this.hasDepthSensing = function () {
          return g.texture !== null;
        }),
        (this.getDepthSensingMesh = function () {
          return g.getMesh(R);
        }),
        (this.getCameraTexture = function (W) {
          return b[W];
        }));
      let N = null;
      function q(W, V) {
        if (((u = V.getViewerPose(l || s)), (c = V), u !== null)) {
          const oe = u.views;
          d !== null && (e.setRenderTargetFramebuffer(m, d.framebuffer), e.setRenderTarget(m));
          let j = !1;
          oe.length !== R.cameras.length && ((R.cameras.length = 0), (j = !0));
          for (let B = 0; B < oe.length; B++) {
            const Y = oe[B];
            let H = null;
            if (d !== null) H = d.getViewport(Y);
            else {
              const ne = f.getViewSubImage(p, Y);
              ((H = ne.viewport), B === 0 && (e.setRenderTargetTextures(m, ne.colorTexture, ne.depthStencilTexture), e.setRenderTarget(m)));
            }
            let K = w[B];
            (K === void 0 && ((K = new ds()), K.layers.enable(B), (K.viewport = new er()), (w[B] = K)),
              K.matrix.fromArray(Y.transform.matrix),
              K.matrix.decompose(K.position, K.quaternion, K.scale),
              K.projectionMatrix.fromArray(Y.projectionMatrix),
              K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),
              K.viewport.set(H.x, H.y, H.width, H.height),
              B === 0 && (R.matrix.copy(K.matrix), R.matrix.decompose(R.position, R.quaternion, R.scale)),
              j === !0 && R.cameras.push(K));
          }
          const te = r.enabledFeatures;
          if (te && te.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && h) {
            f = n.getBinding();
            const B = f.getDepthInformation(oe[0]);
            B && B.isValid && B.texture && g.init(B, r.renderState);
          }
          if (te && te.includes("camera-access") && h) {
            (e.state.unbindTexture(), (f = n.getBinding()));
            for (let B = 0; B < oe.length; B++) {
              const Y = oe[B].camera;
              if (Y) {
                let H = b[Y];
                H || ((H = new c_()), (b[Y] = H));
                const K = f.getCameraImage(Y);
                H.sourceTexture = K;
              }
            }
          }
        }
        for (let oe = 0; oe < S.length; oe++) {
          const j = C[oe],
            te = S[oe];
          j !== null && te !== void 0 && te.update(j, V, l || s);
        }
        (N && N(W, V), V.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: V }), (c = null));
      }
      const k = new W_();
      (k.setAnimationLoop(q),
        (this.setAnimationLoop = function (W) {
          N = W;
        }),
        (this.dispose = function () {}));
    }
  },
  SI = new dn(),
  wy = new vn();
wy.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function EI(e, t) {
  function n(b, M) {
    (b.matrixAutoUpdate === !0 && b.updateMatrix(), M.value.copy(b.matrix));
  }
  function r(b, M) {
    (M.color.getRGB(b.fogColor.value, P_(e)),
      M.isFog ? ((b.fogNear.value = M.near), (b.fogFar.value = M.far)) : M.isFogExp2 && (b.fogDensity.value = M.density));
  }
  function i(b, M, y, m, S) {
    M.isNodeMaterial
      ? (M.uniformsNeedUpdate = !1)
      : M.isMeshBasicMaterial
        ? s(b, M)
        : M.isMeshLambertMaterial
          ? (s(b, M), M.envMap && (b.envMapIntensity.value = M.envMapIntensity))
          : M.isMeshToonMaterial
            ? (s(b, M), p(b, M))
            : M.isMeshPhongMaterial
              ? (s(b, M), f(b, M), M.envMap && (b.envMapIntensity.value = M.envMapIntensity))
              : M.isMeshStandardMaterial
                ? (s(b, M), d(b, M), M.isMeshPhysicalMaterial && c(b, M, S))
                : M.isMeshMatcapMaterial
                  ? (s(b, M), h(b, M))
                  : M.isMeshDepthMaterial
                    ? s(b, M)
                    : M.isMeshDistanceMaterial
                      ? (s(b, M), g(b, M))
                      : M.isMeshNormalMaterial
                        ? s(b, M)
                        : M.isLineBasicMaterial
                          ? (a(b, M), M.isLineDashedMaterial && o(b, M))
                          : M.isPointsMaterial
                            ? l(b, M, y, m)
                            : M.isSpriteMaterial
                              ? u(b, M)
                              : M.isShadowMaterial
                                ? (b.color.value.copy(M.color), (b.opacity.value = M.opacity))
                                : M.isShaderMaterial && (M.uniformsNeedUpdate = !1);
  }
  function s(b, M) {
    ((b.opacity.value = M.opacity),
      M.color && b.diffuse.value.copy(M.color),
      M.emissive && b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),
      M.map && ((b.map.value = M.map), n(M.map, b.mapTransform)),
      M.alphaMap && ((b.alphaMap.value = M.alphaMap), n(M.alphaMap, b.alphaMapTransform)),
      M.bumpMap &&
        ((b.bumpMap.value = M.bumpMap),
        n(M.bumpMap, b.bumpMapTransform),
        (b.bumpScale.value = M.bumpScale),
        M.side === Kr && (b.bumpScale.value *= -1)),
      M.normalMap &&
        ((b.normalMap.value = M.normalMap),
        n(M.normalMap, b.normalMapTransform),
        b.normalScale.value.copy(M.normalScale),
        M.side === Kr && b.normalScale.value.negate()),
      M.displacementMap &&
        ((b.displacementMap.value = M.displacementMap),
        n(M.displacementMap, b.displacementMapTransform),
        (b.displacementScale.value = M.displacementScale),
        (b.displacementBias.value = M.displacementBias)),
      M.emissiveMap && ((b.emissiveMap.value = M.emissiveMap), n(M.emissiveMap, b.emissiveMapTransform)),
      M.specularMap && ((b.specularMap.value = M.specularMap), n(M.specularMap, b.specularMapTransform)),
      M.alphaTest > 0 && (b.alphaTest.value = M.alphaTest));
    const y = t.get(M),
      m = y.envMap,
      S = y.envMapRotation;
    (m &&
      ((b.envMap.value = m),
      b.envMapRotation.value.setFromMatrix4(SI.makeRotationFromEuler(S)).transpose(),
      m.isCubeTexture && m.isRenderTargetTexture === !1 && b.envMapRotation.value.premultiply(wy),
      (b.reflectivity.value = M.reflectivity),
      (b.ior.value = M.ior),
      (b.refractionRatio.value = M.refractionRatio)),
      M.lightMap && ((b.lightMap.value = M.lightMap), (b.lightMapIntensity.value = M.lightMapIntensity), n(M.lightMap, b.lightMapTransform)),
      M.aoMap && ((b.aoMap.value = M.aoMap), (b.aoMapIntensity.value = M.aoMapIntensity), n(M.aoMap, b.aoMapTransform)));
  }
  function a(b, M) {
    (b.diffuse.value.copy(M.color), (b.opacity.value = M.opacity), M.map && ((b.map.value = M.map), n(M.map, b.mapTransform)));
  }
  function o(b, M) {
    ((b.dashSize.value = M.dashSize), (b.totalSize.value = M.dashSize + M.gapSize), (b.scale.value = M.scale));
  }
  function l(b, M, y, m) {
    (b.diffuse.value.copy(M.color),
      (b.opacity.value = M.opacity),
      (b.size.value = M.size * y),
      (b.scale.value = m * 0.5),
      M.map && ((b.map.value = M.map), n(M.map, b.uvTransform)),
      M.alphaMap && ((b.alphaMap.value = M.alphaMap), n(M.alphaMap, b.alphaMapTransform)),
      M.alphaTest > 0 && (b.alphaTest.value = M.alphaTest));
  }
  function u(b, M) {
    (b.diffuse.value.copy(M.color),
      (b.opacity.value = M.opacity),
      (b.rotation.value = M.rotation),
      M.map && ((b.map.value = M.map), n(M.map, b.mapTransform)),
      M.alphaMap && ((b.alphaMap.value = M.alphaMap), n(M.alphaMap, b.alphaMapTransform)),
      M.alphaTest > 0 && (b.alphaTest.value = M.alphaTest));
  }
  function f(b, M) {
    (b.specular.value.copy(M.specular), (b.shininess.value = Math.max(M.shininess, 1e-4)));
  }
  function p(b, M) {
    M.gradientMap && (b.gradientMap.value = M.gradientMap);
  }
  function d(b, M) {
    ((b.metalness.value = M.metalness),
      M.metalnessMap && ((b.metalnessMap.value = M.metalnessMap), n(M.metalnessMap, b.metalnessMapTransform)),
      (b.roughness.value = M.roughness),
      M.roughnessMap && ((b.roughnessMap.value = M.roughnessMap), n(M.roughnessMap, b.roughnessMapTransform)),
      M.envMap && (b.envMapIntensity.value = M.envMapIntensity));
  }
  function c(b, M, y) {
    ((b.ior.value = M.ior),
      M.diffuseRoughness > 0 &&
        ((b.diffuseRoughness.value = M.diffuseRoughness),
        M.diffuseRoughnessMap && ((b.diffuseRoughnessMap.value = M.diffuseRoughnessMap), n(M.diffuseRoughnessMap, b.diffuseRoughnessMapTransform))),
      M.sheen > 0 &&
        (b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),
        (b.sheenRoughness.value = M.sheenRoughness),
        M.sheenColorMap && ((b.sheenColorMap.value = M.sheenColorMap), n(M.sheenColorMap, b.sheenColorMapTransform)),
        M.sheenRoughnessMap && ((b.sheenRoughnessMap.value = M.sheenRoughnessMap), n(M.sheenRoughnessMap, b.sheenRoughnessMapTransform))),
      M.clearcoat > 0 &&
        ((b.clearcoat.value = M.clearcoat),
        (b.clearcoatRoughness.value = M.clearcoatRoughness),
        M.clearcoatMap && ((b.clearcoatMap.value = M.clearcoatMap), n(M.clearcoatMap, b.clearcoatMapTransform)),
        M.clearcoatRoughnessMap &&
          ((b.clearcoatRoughnessMap.value = M.clearcoatRoughnessMap), n(M.clearcoatRoughnessMap, b.clearcoatRoughnessMapTransform)),
        M.clearcoatNormalMap &&
          ((b.clearcoatNormalMap.value = M.clearcoatNormalMap),
          n(M.clearcoatNormalMap, b.clearcoatNormalMapTransform),
          b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),
          M.side === Kr && b.clearcoatNormalScale.value.negate())),
      M.dispersion > 0 && (b.dispersion.value = M.dispersion),
      M.retroreflectivity > 0 && (b.retroreflectivity.value = M.retroreflectivity),
      M.iridescence > 0 &&
        ((b.iridescence.value = M.iridescence),
        (b.iridescenceIOR.value = M.iridescenceIOR),
        (b.iridescenceThicknessMinimum.value = M.iridescenceThicknessMinimum),
        (b.iridescenceThicknessMaximum.value = M.iridescenceThicknessMaximum),
        M.iridescenceMap && ((b.iridescenceMap.value = M.iridescenceMap), n(M.iridescenceMap, b.iridescenceMapTransform)),
        M.iridescenceThicknessMap &&
          ((b.iridescenceThicknessMap.value = M.iridescenceThicknessMap), n(M.iridescenceThicknessMap, b.iridescenceThicknessMapTransform))),
      M.transmission > 0 &&
        ((b.transmission.value = M.transmission),
        (b.transmissionSamplerMap.value = y.texture),
        b.transmissionSamplerSize.value.set(y.width, y.height),
        M.transmissionMap && ((b.transmissionMap.value = M.transmissionMap), n(M.transmissionMap, b.transmissionMapTransform)),
        (b.thickness.value = M.thickness),
        M.thicknessMap && ((b.thicknessMap.value = M.thicknessMap), n(M.thicknessMap, b.thicknessMapTransform)),
        (b.attenuationDistance.value = M.attenuationDistance),
        b.attenuationColor.value.copy(M.attenuationColor)),
      M.anisotropy > 0 &&
        (b.anisotropyVector.value.set(M.anisotropy * Math.cos(M.anisotropyRotation), M.anisotropy * Math.sin(M.anisotropyRotation)),
        M.anisotropyMap && ((b.anisotropyMap.value = M.anisotropyMap), n(M.anisotropyMap, b.anisotropyMapTransform))),
      (b.specularIntensity.value = M.specularIntensity),
      b.specularColor.value.copy(M.specularColor),
      M.specularColorMap && ((b.specularColorMap.value = M.specularColorMap), n(M.specularColorMap, b.specularColorMapTransform)),
      M.specularIntensityMap &&
        ((b.specularIntensityMap.value = M.specularIntensityMap), n(M.specularIntensityMap, b.specularIntensityMapTransform)));
  }
  function h(b, M) {
    M.matcap && (b.matcap.value = M.matcap);
  }
  function g(b, M) {
    const y = t.get(M).light;
    (b.referencePosition.value.setFromMatrixPosition(y.matrixWorld),
      (b.nearDistance.value = y.shadow.camera.near),
      (b.farDistance.value = y.shadow.camera.far));
  }
  return { refreshFogUniforms: r, refreshMaterialUniforms: i };
}
function wI(e, t, n, r) {
  let i = {},
    s = {};
  function a(y, m) {
    const S = m.program;
    r.uniformBlockBinding(y, S, i[y.id]);
  }
  function o(y, m) {
    let S = i[y.id];
    S === void 0 && (h(y), (S = l(y)), (i[y.id] = S), y.addEventListener("dispose", b));
    const C = m.program;
    r.updateUBOMapping(y, C);
    const E = t.render.frame;
    s[y.id] !== E && (u(y), (s[y.id] = E));
  }
  function l(y) {
    const m = e.createBuffer(),
      S = y.__size,
      C = y.usage;
    return (e.bindBuffer(e.UNIFORM_BUFFER, m), e.bufferData(e.UNIFORM_BUFFER, S, C), e.bindBuffer(e.UNIFORM_BUFFER, null), m);
  }
  function u(y) {
    const m = i[y.id],
      S = y.uniforms,
      C = y.__cache;
    e.bindBuffer(e.UNIFORM_BUFFER, m);
    for (let E = 0, A = S.length; E < A; E++) {
      const D = S[E];
      if (Array.isArray(D)) for (let v = 0, L = D.length; v < L; v++) f(D[v], E, v, C);
      else f(D, E, 0, C);
    }
    e.bindBuffer(e.UNIFORM_BUFFER, null);
  }
  function f(y, m, S, C) {
    if (d(y, m, S, C) === !0) {
      const E = y.__offset,
        A = y.value;
      if (Array.isArray(A)) {
        let D = 0;
        for (let v = 0; v < A.length; v++) {
          const L = A[v],
            w = g(L, !0);
          (p(L, y.__data, D), (D += w.storage / Float32Array.BYTES_PER_ELEMENT));
        }
      } else p(A, y.__data, 0);
      e.bufferSubData(e.UNIFORM_BUFFER, E, y.__data);
    }
  }
  function p(y, m, S) {
    typeof y == "number" || typeof y == "boolean"
      ? (m[S] = y)
      : y.isMatrix3
        ? ((m[S] = y.elements[0]),
          (m[S + 1] = y.elements[1]),
          (m[S + 2] = y.elements[2]),
          (m[S + 3] = 0),
          (m[S + 4] = y.elements[3]),
          (m[S + 5] = y.elements[4]),
          (m[S + 6] = y.elements[5]),
          (m[S + 7] = 0),
          (m[S + 8] = y.elements[6]),
          (m[S + 9] = y.elements[7]),
          (m[S + 10] = y.elements[8]),
          (m[S + 11] = 0))
        : ArrayBuffer.isView(y)
          ? m.set(y.subarray(0, m.length - S), S)
          : y.toArray(m, S);
  }
  function d(y, m, S, C) {
    const E = y.value,
      A = m + "_" + S;
    if (Array.isArray(E)) {
      C[A] === void 0 && (C[A] = []);
      const D = C[A];
      let v = !1;
      for (let L = 0; L < E.length; L++) c(E[L], D, L) === !0 && (v = !0);
      return v;
    }
    return c(E, C, A);
  }
  function c(y, m, S) {
    if (m[S] === void 0)
      return (typeof y == "number" || typeof y == "boolean" ? (m[S] = y) : ArrayBuffer.isView(y) ? (m[S] = y.slice()) : (m[S] = y.clone()), !0);
    {
      const C = m[S];
      if (typeof y == "number" || typeof y == "boolean") {
        if (C !== y) return ((m[S] = y), !0);
      } else {
        if (ArrayBuffer.isView(y)) return !0;
        if (C.equals(y) === !1) return (C.copy(y), !0);
      }
    }
    return !1;
  }
  function h(y) {
    const m = y.uniforms;
    let S = 0;
    const C = 16;
    for (let A = 0, D = m.length; A < D; A++) {
      const v = Array.isArray(m[A]) ? m[A] : [m[A]];
      for (let L = 0, w = v.length; L < w; L++) {
        const R = v[L],
          I = Array.isArray(R.value) ? R.value : [R.value],
          _ = Array.isArray(m[A]) || Array.isArray(R.value);
        let P = S;
        for (let x = 0, T = I.length; x < T; x++) {
          const O = I[x],
            N = g(O, _),
            q = S % C,
            k = q % N.boundary,
            W = q + k;
          ((S += k), W !== 0 && C - W < N.storage && (S += C - W), x === 0 && (P = S), (S += N.storage));
        }
        const z = R.type === "int" ? Int32Array : R.type === "uint" ? Uint32Array : Float32Array;
        ((R.__data = new z((S - P) / Float32Array.BYTES_PER_ELEMENT)), (R.__offset = P));
      }
    }
    const E = S % C;
    return (E > 0 && (S += C - E), (y.__size = S), (y.__cache = {}), this);
  }
  function g(y, m) {
    const S = { boundary: 0, storage: 0 };
    return (
      typeof y == "number" || typeof y == "boolean"
        ? ((S.boundary = 4), (S.storage = 4))
        : y.isVector2
          ? ((S.boundary = 8), (S.storage = 8))
          : y.isVector3 || y.isColor
            ? ((S.boundary = 16), (S.storage = 12))
            : y.isVector4
              ? ((S.boundary = 16), (S.storage = 16))
              : y.isMatrix3
                ? ((S.boundary = 16), (S.storage = 48))
                : y.isMatrix4
                  ? ((S.boundary = 16), (S.storage = 64))
                  : y.isTexture
                    ? Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                    : ArrayBuffer.isView(y)
                      ? ((S.boundary = 16), (S.storage = y.byteLength))
                      : Kt("WebGLRenderer: Unsupported uniform value type.", y),
      m === !0 && ((S.boundary = 16), (S.storage = Math.ceil(S.storage / 16) * 16)),
      S
    );
  }
  function b(y) {
    const m = y.target;
    (m.removeEventListener("dispose", b), e.deleteBuffer(i[m.id]), delete i[m.id], delete s[m.id]);
  }
  function M() {
    for (const y in i) e.deleteBuffer(i[y]);
    ((i = {}), (s = {}));
  }
  return { bind: a, update: o, dispose: M };
}
var AI = new Uint16Array([
    12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039,
    11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732,
    14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858,
    9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509,
    14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769,
    13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352,
    14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859,
    10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156,
    15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519,
    8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343,
    14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631,
    15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507,
    14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910,
    14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871,
    15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171,
    15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357,
    14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824,
    15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123,
    15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543,
    14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429,
    15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137,
    15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305,
    14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492,
    15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183,
  ]),
  Qs = null;
function TI() {
  return (
    Qs === null &&
      ((Qs = new uo(AI, 16, 16, qo, qs)),
      (Qs.name = "DFG_LUT"),
      (Qs.minFilter = ui),
      (Qs.magFilter = ui),
      (Qs.wrapS = ba),
      (Qs.wrapT = ba),
      (Qs.generateMipmaps = !1),
      (Qs.needsUpdate = !0)),
    Qs
  );
}
var PI = class {
    constructor(e = {}) {
      const {
        canvas: t = xT(),
        context: n = null,
        depth: r = !0,
        stencil: i = !1,
        alpha: s = !1,
        antialias: a = !1,
        premultipliedAlpha: o = !0,
        preserveDrawingBuffer: l = !1,
        powerPreference: u = "default",
        failIfMajorPerformanceCaveat: f = !1,
        reversedDepthBuffer: p = !1,
        outputBufferType: d = Yi,
      } = e;
      this.isWebGLRenderer = !0;
      let c;
      if (n !== null) {
        if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
          throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        c = n.getContextAttributes().alpha;
      } else c = s;
      const h = d,
        g = new Set([Lm, Cm, Rm]),
        b = new Set([Yi, Gs, Hu, nc, Am, Tm]),
        M = new Uint32Array(4),
        y = new Int32Array(4),
        m = { textures: [], min: [], max: [], resolution: [] };
      let S = null,
        C = null;
      const E = [],
        A = [];
      let D = null;
      ((this.domElement = t),
        (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this.toneMapping = ga),
        (this.toneMappingExposure = 1),
        (this.transmissionResolutionScale = 1));
      const v = this;
      let L = !1,
        w = null,
        R = null,
        I = null,
        _ = null;
      this._outputColorSpace = ei;
      let P = 0,
        z = 0,
        x = null,
        T = -1,
        O = null;
      const N = new er(),
        q = new er();
      let k = null;
      const W = new rn(0);
      let V = 0,
        oe = t.width,
        j = t.height,
        te = 1,
        Z = null,
        me = null;
      const B = new er(0, 0, oe, j),
        Y = new er(0, 0, oe, j);
      let H = !1;
      const K = new op(),
        ne = new m4();
      let Q = !1,
        se = !1;
      const he = new dn(),
        Ee = new Ne(),
        Ae = new er(),
        le = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
      let Pe = !1;
      function ke() {
        return x === null ? te : 1;
      }
      let de = n;
      function Oe(F, J) {
        return t.getContext(F, J);
      }
      let ye, Le, ee, Ce, De, qe, $e, ae, $, be, Ie, Ge, We, Je, ze, je, nt, xe, Ye, ce, _e, ue, we;
      try {
        const F = {
          alpha: !0,
          depth: r,
          stencil: i,
          antialias: a,
          premultipliedAlpha: o,
          preserveDrawingBuffer: l,
          powerPreference: u,
          failIfMajorPerformanceCaveat: f,
        };
        if (
          ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${hm}`),
          t.addEventListener("webglcontextlost", He, !1),
          t.addEventListener("webglcontextrestored", fe, !1),
          t.addEventListener("webglcontextcreationerror", Xe, !1),
          de === null)
        ) {
          const J = "webgl2";
          if (((de = Oe(J, F)), de === null))
            throw Oe(J)
              ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.")
              : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
        }
        Qe();
      } catch (F) {
        throw (
          t.removeEventListener("webglcontextlost", He, !1),
          t.removeEventListener("webglcontextrestored", fe, !1),
          t.removeEventListener("webglcontextcreationerror", Xe, !1),
          cn("WebGLRenderer: " + F.message),
          F
        );
      }
      function Qe() {
        ((ye = new L6(de)),
          ye.init(),
          (_e = new bI(de, ye)),
          (Le = new _6(de, ye, e, _e)),
          (ee = new vI(de, ye)),
          Le.reversedDepthBuffer && p && ee.buffers.depth.setReversed(!0),
          (R = de.createFramebuffer()),
          (I = de.createFramebuffer()),
          (_ = de.createFramebuffer()),
          (Ce = new N6(de)),
          (De = new nI()),
          (qe = new gI(de, ye, ee, De, Le, _e, Ce)),
          ($e = new C6(v)),
          (ae = new UP(de)),
          (ue = new b6(de, ae)),
          ($ = new I6(de, ae, Ce, ue)),
          (be = new U6(de, $, ae, ue, Ce)),
          (xe = new O6(de, Le, qe)),
          (ze = new y6(De)),
          (Ie = new tI(v, $e, ye, Le, ue, ze)),
          (Ge = new EI(v, De)),
          (We = new iI()),
          (Je = new uI(ye)),
          (nt = new g6(v, $e, ee, be, c, o)),
          (je = new mI(v, be, Le)),
          (we = new wI(de, Ce, Le, ee)),
          (Ye = new M6(de, ye, Ce)),
          (ce = new D6(de, ye, Ce)),
          (Ce.programs = Ie.programs),
          (v.capabilities = Le),
          (v.extensions = ye),
          (v.properties = De),
          (v.renderLists = We),
          (v.shadowMap = je),
          (v.state = ee),
          (v.info = Ce));
      }
      h !== Yi && (D = new z6(h, t.width, t.height, a, r, i));
      const Ze = new xI(v, de);
      ((this.xr = Ze),
        (this.getContext = function () {
          return de;
        }),
        (this.getContextAttributes = function () {
          return de.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          const F = ye.get("WEBGL_lose_context");
          F && F.loseContext();
        }),
        (this.forceContextRestore = function () {
          const F = ye.get("WEBGL_lose_context");
          F && F.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return te;
        }),
        (this.setPixelRatio = function (F) {
          F !== void 0 && ((te = F), this.setSize(oe, j, !1));
        }),
        (this.getSize = function (F) {
          return F.set(oe, j);
        }),
        (this.setSize = function (F, J, ge = !0) {
          if (Ze.isPresenting) {
            Kt("WebGLRenderer: Can't change size while VR device is presenting.");
            return;
          }
          ((oe = F),
            (j = J),
            (t.width = Math.floor(F * te)),
            (t.height = Math.floor(J * te)),
            ge === !0 && ((t.style.width = F + "px"), (t.style.height = J + "px")),
            D !== null && D.setSize(t.width, t.height),
            this.setViewport(0, 0, F, J));
        }),
        (this.getDrawingBufferSize = function (F) {
          return F.set(oe * te, j * te).floor();
        }),
        (this.setDrawingBufferSize = function (F, J, ge) {
          ((oe = F), (j = J), (te = ge), (t.width = Math.floor(F * ge)), (t.height = Math.floor(J * ge)), this.setViewport(0, 0, F, J));
        }),
        (this.setEffects = function (F) {
          if (h === Yi) {
            cn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
            return;
          }
          if (F) {
            for (let J = 0; J < F.length; J++)
              if (F[J].isOutputPass === !0) {
                Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
                break;
              }
          }
          D.setEffects(F || []);
        }),
        (this.getCurrentViewport = function (F) {
          return F.copy(N);
        }),
        (this.getViewport = function (F) {
          return F.copy(B);
        }),
        (this.setViewport = function (F, J, ge, Se) {
          (F.isVector4 ? B.set(F.x, F.y, F.z, F.w) : B.set(F, J, ge, Se), ee.viewport(N.copy(B).multiplyScalar(ke()).round()));
        }),
        (this.getScissor = function (F) {
          return F.copy(Y);
        }),
        (this.setScissor = function (F, J, ge, Se) {
          (F.isVector4 ? Y.set(F.x, F.y, F.z, F.w) : Y.set(F, J, ge, Se), ee.scissor(q.copy(Y).multiplyScalar(ke()).round()));
        }),
        (this.getScissorTest = function () {
          return H;
        }),
        (this.setScissorTest = function (F) {
          ee.setScissorTest((H = F));
        }),
        (this.setOpaqueSort = function (F) {
          Z = F;
        }),
        (this.setTransparentSort = function (F) {
          me = F;
        }),
        (this.getClearColor = function (F) {
          return F.copy(nt.getClearColor());
        }),
        (this.setClearColor = function () {
          nt.setClearColor(...arguments);
        }),
        (this.getClearAlpha = function () {
          return nt.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          nt.setClearAlpha(...arguments);
        }),
        (this.clear = function (F = !0, J = !0, ge = !0) {
          let Se = 0;
          if (F) {
            let Re = !1;
            if (x !== null) {
              const Ve = x.texture.format;
              Re = g.has(Ve);
            }
            if (Re) {
              const Ve = x.texture.type,
                et = b.has(Ve),
                tt = nt.getClearColor(),
                rt = nt.getClearAlpha(),
                ut = tt.r,
                dt = tt.g,
                it = tt.b;
              et
                ? ((M[0] = ut), (M[1] = dt), (M[2] = it), (M[3] = rt), de.clearBufferuiv(de.COLOR, 0, M))
                : ((y[0] = ut), (y[1] = dt), (y[2] = it), (y[3] = rt), de.clearBufferiv(de.COLOR, 0, y));
            } else Se |= de.COLOR_BUFFER_BIT;
          }
          (J && ((Se |= de.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
            ge && ((Se |= de.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
            Se !== 0 && de.clear(Se));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.setNodesHandler = function (F) {
          (F.setRenderer(this), (w = F));
        }),
        (this.dispose = function () {
          (t.removeEventListener("webglcontextlost", He, !1),
            t.removeEventListener("webglcontextrestored", fe, !1),
            t.removeEventListener("webglcontextcreationerror", Xe, !1),
            nt.dispose(),
            We.dispose(),
            Je.dispose(),
            qe.dispose(),
            De.dispose(),
            $e.dispose(),
            be.dispose(),
            $.dispose(),
            ue.dispose(),
            we.dispose(),
            Ie.dispose(),
            Ze.dispose(),
            Ze.removeEventListener("sessionstart", yt),
            Ze.removeEventListener("sessionend", Bt),
            tn.stop());
        }));
      function He(F) {
        (F.preventDefault(), pd("WebGLRenderer: Context Lost."), (L = !0));
      }
      function fe() {
        (pd("WebGLRenderer: Context Restored."), (L = !1));
        const F = Ce.autoReset,
          J = je.enabled,
          ge = je.autoUpdate,
          Se = je.needsUpdate,
          Re = je.type;
        (Qe(), (Ce.autoReset = F), (je.enabled = J), (je.autoUpdate = ge), (je.needsUpdate = Se), (je.type = Re));
      }
      function Xe(F) {
        cn("WebGLRenderer: A WebGL context could not be created. Reason: ", F.statusMessage);
      }
      function Ue(F) {
        const J = F.target;
        (J.removeEventListener("dispose", Ue), Fe(J));
      }
      function Fe(F) {
        (at(F), De.remove(F));
      }
      function at(F) {
        const J = De.get(F).programs;
        J !== void 0 &&
          (J.forEach(function (ge) {
            Ie.releaseProgram(ge);
          }),
          F.isShaderMaterial && Ie.releaseShaderCache(F));
      }
      this.renderBufferDirect = function (F, J, ge, Se, Re, Ve) {
        J === null && (J = le);
        const et = Re.isMesh && Re.matrixWorld.determinantAffine() < 0,
          tt = pe(F, J, ge, Se, Re);
        ee.setMaterial(Se, et);
        let rt = ge.index,
          ut = 1;
        if (Se.wireframe === !0) {
          if (((rt = $.getWireframeAttribute(ge)), rt === void 0)) return;
          ut = 2;
        }
        const dt = ge.drawRange,
          it = ge.attributes.position;
        let st = dt.start * ut,
          gt = (dt.start + dt.count) * ut;
        (Ve !== null && ((st = Math.max(st, Ve.start * ut)), (gt = Math.min(gt, (Ve.start + Ve.count) * ut))),
          rt !== null
            ? ((st = Math.max(st, 0)), (gt = Math.min(gt, rt.count)))
            : it != null && ((st = Math.max(st, 0)), (gt = Math.min(gt, it.count))));
        const Mt = gt - st;
        if (Mt < 0 || Mt === 1 / 0) return;
        ue.setup(Re, Se, tt, ge, rt);
        let ht,
          _t = Ye;
        if ((rt !== null && ((ht = ae.get(rt)), (_t = ce), _t.setIndex(ht)), Re.isMesh))
          Se.wireframe === !0 ? (ee.setLineWidth(Se.wireframeLinewidth * ke()), _t.setMode(de.LINES)) : _t.setMode(de.TRIANGLES);
        else if (Re.isLine) {
          let Et = Se.linewidth;
          (Et === void 0 && (Et = 1),
            ee.setLineWidth(Et * ke()),
            Re.isLineSegments ? _t.setMode(de.LINES) : Re.isLineLoop ? _t.setMode(de.LINE_LOOP) : _t.setMode(de.LINE_STRIP));
        } else Re.isPoints ? _t.setMode(de.POINTS) : Re.isSprite && _t.setMode(de.TRIANGLES);
        if (Re.isBatchedMesh)
          if (ye.get("WEBGL_multi_draw")) _t.renderMultiDraw(Re._multiDrawStarts, Re._multiDrawCounts, Re._multiDrawCount);
          else {
            const Et = Re._multiDrawStarts,
              mt = Re._multiDrawCounts,
              Ct = Re._multiDrawCount,
              St = rt ? ae.get(rt).bytesPerElement : 1,
              Rt = De.get(Se).currentProgram.getUniforms();
            for (let Ot = 0; Ot < Ct; Ot++) (Rt.setValue(de, "_gl_DrawID", Ot), _t.render(Et[Ot] / St, mt[Ot]));
          }
        else if (Re.isInstancedMesh) _t.renderInstances(st, Mt, Re.count);
        else if (ge.isInstancedBufferGeometry) {
          const Et = ge._maxInstanceCount !== void 0 ? ge._maxInstanceCount : 1 / 0,
            mt = Math.min(ge.instanceCount, Et);
          _t.renderInstances(st, Mt, mt);
        } else _t.render(st, Mt);
      };
      function vt(F, J, ge, Se) {
        (w !== null && F.isNodeMaterial && w.setObject(Se, F),
          Q === !0 && ze.setState(F, ge, !1),
          F.transparent === !0 && F.side === rr && F.forceSinglePass === !1
            ? ((F.side = Kr), (F.needsUpdate = !0), hn(F, J, Se), (F.side = va), (F.needsUpdate = !0), hn(F, J, Se), (F.side = rr))
            : hn(F, J, Se));
      }
      ((this.compile = function (F, J, ge = null) {
        (ge === null && (ge = F),
          w !== null && w.renderStart(F, J, ge),
          (C = Je.get(ge)),
          C.init(J),
          A.push(C),
          ge.traverseVisible(function (Re) {
            Re.isLight && Re.layers.test(J.layers) && (C.pushLight(Re), Re.castShadow && C.pushShadow(Re));
          }),
          F !== ge &&
            F.traverseVisible(function (Re) {
              Re.isLight && Re.layers.test(J.layers) && (C.pushLight(Re), Re.castShadow && C.pushShadow(Re));
            }),
          C.setupLights(),
          w !== null && w.updateLights(C.state.lightsArray),
          (se = this.localClippingEnabled),
          (Q = ze.init(this.clippingPlanes, se)),
          Q === !0 && ze.setGlobalState(this.clippingPlanes, J),
          w !== null && je.render(C.state.shadowsArray, ge, J));
        const Se = new Set();
        return (
          F.traverse(function (Re) {
            if (!(Re.isMesh || Re.isPoints || Re.isLine || Re.isSprite)) return;
            const Ve = Re.material;
            if (Ve)
              if (Array.isArray(Ve))
                for (let et = 0; et < Ve.length; et++) {
                  const tt = Ve[et];
                  (vt(tt, ge, J, Re), Se.add(tt));
                }
              else (vt(Ve, ge, J, Re), Se.add(Ve));
          }),
          (C = A.pop()),
          w !== null && w.renderEnd(),
          Se
        );
      }),
        (this.compileAsync = function (F, J, ge = null) {
          const Se = this.compile(F, J, ge);
          return new Promise((Re) => {
            function Ve() {
              if (
                (Se.forEach(function (et) {
                  const rt = De.get(et).currentProgram;
                  (rt === void 0 || rt.isReady()) && Se.delete(et);
                }),
                Se.size === 0)
              ) {
                Re(F);
                return;
              }
              setTimeout(Ve, 10);
            }
            ye.get("KHR_parallel_shader_compile") !== null ? Ve() : setTimeout(Ve, 10);
          });
        }));
      let ft = null;
      function pt(F) {
        ft && ft(F);
      }
      function yt() {
        tn.stop();
      }
      function Bt() {
        tn.start();
      }
      const tn = new W_();
      (tn.setAnimationLoop(pt),
        typeof self < "u" && tn.setContext(self),
        (this.setAnimationLoop = function (F) {
          ((ft = F), Ze.setAnimationLoop(F), F === null ? tn.stop() : tn.start());
        }),
        Ze.addEventListener("sessionstart", yt),
        Ze.addEventListener("sessionend", Bt),
        (this.render = function (F, J) {
          if (J !== void 0 && J.isCamera !== !0) {
            cn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
            return;
          }
          if (L === !0) return;
          w !== null && w.renderStart(F, J);
          const ge = Ze.enabled === !0 && Ze.isPresenting === !0,
            Se = D !== null && (x === null || ge) && D.begin(v, x);
          if (
            (F.matrixWorldAutoUpdate === !0 && F.updateMatrixWorld(),
            J.parent === null && J.matrixWorldAutoUpdate === !0 && J.updateMatrixWorld(),
            Ze.enabled === !0 &&
              Ze.isPresenting === !0 &&
              (D === null || D.isCompositing() === !1) &&
              (Ze.cameraAutoUpdate === !0 && Ze.updateCamera(J), (J = Ze.getCamera())),
            F.isScene === !0 && F.onBeforeRender(v, F, J, x),
            (C = Je.get(F, A.length)),
            C.init(J),
            (C.state.textureUnits = qe.getTextureUnits()),
            A.push(C),
            he.multiplyMatrices(J.projectionMatrix, J.matrixWorldInverse),
            J.isArrayCamera ? ne.setFromArrayCamera(J) : K.setFromProjectionMatrix(he, Ss, J.reversedDepth),
            (se = this.localClippingEnabled),
            (Q = ze.init(this.clippingPlanes, se)),
            (S = We.get(F, E.length)),
            S.init(),
            E.push(S),
            this.info.render.frame++,
            Ze.enabled === !0 && Ze.isPresenting === !0)
          ) {
            const et = v.xr.getDepthSensingMesh();
            et !== null && ln(et, J, -1 / 0, v.sortObjects);
          }
          (ln(F, J, 0, v.sortObjects),
            S.finish(),
            w !== null && w.updateLights(C.state.lightsArray),
            v.sortObjects === !0 && S.sort(Z, me),
            (Pe = Ze.enabled === !1 || Ze.isPresenting === !1 || Ze.hasDepthSensing() === !1),
            Pe && nt.addToRenderList(S, F),
            this.info.autoReset === !0 && this.info.reset(),
            Q === !0 && ze.beginShadows());
          const Re = C.state.shadowsArray;
          if ((je.render(Re, F, J), Q === !0 && ze.endShadows(), (Se && D.hasRenderPass()) === !1)) {
            const et = S.opaque,
              tt = S.transmissive;
            if ((C.setupLights(), J.isArrayCamera)) {
              const rt = J.cameras;
              if (tt.length > 0)
                for (let ut = 0, dt = rt.length; ut < dt; ut++) {
                  const it = rt[ut];
                  nn(et, tt, F, it);
                }
              Pe && nt.render(F);
              for (let ut = 0, dt = rt.length; ut < dt; ut++) {
                const it = rt[ut];
                mn(S, F, it, it.viewport);
              }
            } else (tt.length > 0 && nn(et, tt, F, J), Pe && nt.render(F), mn(S, F, J));
          }
          (x !== null && z === 0 && (qe.updateMultisampleRenderTarget(x), qe.updateRenderTargetMipmap(x)),
            Se && D.end(v),
            F.isScene === !0 && F.onAfterRender(v, F, J),
            ue.resetDefaultState(),
            (T = -1),
            (O = null),
            A.pop(),
            A.length > 0
              ? ((C = A[A.length - 1]), qe.setTextureUnits(C.state.textureUnits), Q === !0 && ze.setGlobalState(v.clippingPlanes, C.state.camera))
              : (C = null),
            E.pop(),
            E.length > 0 ? (S = E[E.length - 1]) : (S = null),
            w !== null && w.renderEnd());
        }));
      function ln(F, J, ge, Se) {
        if (F.visible === !1) return;
        if (F.layers.test(J.layers)) {
          if (F.isGroup) ge = F.renderOrder;
          else if (F.isLOD) F.autoUpdate === !0 && F.update(J);
          else if (F.isLight) (C.pushLight(F), F.castShadow && C.pushShadow(F));
          else if (F.isSprite) {
            const et = J.isArrayCamera ? ne : K;
            if (!F.frustumCulled || F.intersectsFrustum(et)) {
              Se && Ae.setFromMatrixPosition(F.matrixWorld).applyMatrix4(he);
              const tt = be.update(F),
                rt = F.material;
              rt.visible && S.push(F, tt, rt, ge, Ae.z, null, J);
            }
          } else if (F.isMesh || F.isLine || F.isPoints) {
            const et = J.isArrayCamera ? ne : K;
            if (!F.frustumCulled || F.intersectsFrustum(et)) {
              const tt = be.update(F),
                rt = F.material;
              if (
                (Se &&
                  (F.boundingSphere !== void 0
                    ? (F.boundingSphere === null && F.computeBoundingSphere(), Ae.copy(F.boundingSphere.center))
                    : (tt.boundingSphere === null && tt.computeBoundingSphere(), Ae.copy(tt.boundingSphere.center)),
                  Ae.applyMatrix4(F.matrixWorld).applyMatrix4(he)),
                Array.isArray(rt))
              ) {
                const ut = tt.groups;
                for (let dt = 0, it = ut.length; dt < it; dt++) {
                  const st = ut[dt],
                    gt = rt[st.materialIndex];
                  gt && gt.visible && S.push(F, tt, gt, ge, Ae.z, st, J);
                }
              } else rt.visible && S.push(F, tt, rt, ge, Ae.z, null, J);
            }
          }
        }
        const Ve = F.children;
        for (let et = 0, tt = Ve.length; et < tt; et++) ln(Ve[et], J, ge, Se);
      }
      function mn(F, J, ge, Se) {
        const { opaque: Re, transmissive: Ve, transparent: et } = F;
        (C.setupLightsView(ge),
          Q === !0 && ze.setGlobalState(v.clippingPlanes, ge),
          Se && ee.viewport(N.copy(Se)),
          Re.length > 0 && Xt(Re, J, ge),
          Ve.length > 0 && Xt(Ve, J, ge),
          et.length > 0 && Xt(et, J, ge),
          ee.buffers.depth.setTest(!0),
          ee.buffers.depth.setMask(!0),
          ee.buffers.color.setMask(!0),
          ee.setPolygonOffset(!1));
      }
      function nn(F, J, ge, Se) {
        if ((ge.isScene === !0 ? ge.overrideMaterial : null) !== null) return;
        if (C.state.transmissionRenderTarget[Se.id] === void 0) {
          const st = ye.has("EXT_color_buffer_half_float") || ye.has("EXT_color_buffer_float");
          C.state.transmissionRenderTarget[Se.id] = new Hs(1, 1, {
            generateMipmaps: !0,
            type: st ? qs : Yi,
            minFilter: Ma,
            samples: Math.max(4, Le.samples),
            stencilBuffer: i,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            storeMultisampledDepthBuffer: !1,
            storeMultisampledStencilBuffer: !1,
            colorSpace: wn.workingColorSpace,
          });
        }
        const Ve = C.state.transmissionRenderTarget[Se.id],
          et = Se.viewport || N;
        Ve.setSize(et.z * v.transmissionResolutionScale, et.w * v.transmissionResolutionScale);
        const tt = v.getRenderTarget(),
          rt = v.getActiveCubeFace(),
          ut = v.getActiveMipmapLevel();
        (v.setRenderTarget(Ve), v.getClearColor(W), (V = v.getClearAlpha()), V < 1 && v.setClearColor(16777215, 0.5), v.clear(), Pe && nt.render(ge));
        const dt = v.toneMapping;
        v.toneMapping = ga;
        const it = Se.viewport;
        if (
          (Se.viewport !== void 0 && (Se.viewport = void 0),
          C.setupLightsView(Se),
          Q === !0 && ze.setGlobalState(v.clippingPlanes, Se),
          Xt(F, ge, Se),
          qe.updateMultisampleRenderTarget(Ve),
          qe.updateRenderTargetMipmap(Ve),
          ye.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let st = !1;
          for (let gt = 0, Mt = J.length; gt < Mt; gt++) {
            const ht = J[gt],
              { object: _t, geometry: Et, material: mt, group: Ct } = ht;
            if (mt.side === rr && _t.layers.test(Se.layers)) {
              const St = mt.side;
              ((mt.side = Kr), (mt.needsUpdate = !0), Ln(_t, ge, Se, Et, mt, Ct), (mt.side = St), (mt.needsUpdate = !0), (st = !0));
            }
          }
          st === !0 && (qe.updateMultisampleRenderTarget(Ve), qe.updateRenderTargetMipmap(Ve));
        }
        (v.setRenderTarget(tt, rt, ut), v.setClearColor(W, V), it !== void 0 && (Se.viewport = it), (v.toneMapping = dt));
      }
      function Xt(F, J, ge) {
        const Se = J.isScene === !0 ? J.overrideMaterial : null;
        for (let Re = 0, Ve = F.length; Re < Ve; Re++) {
          const et = F[Re],
            { object: tt, geometry: rt, group: ut } = et;
          let dt = et.material;
          (dt.allowOverride === !0 && Se !== null && (dt = Se), tt.layers.test(ge.layers) && Ln(tt, J, ge, rt, dt, ut));
        }
      }
      function Ln(F, J, ge, Se, Re, Ve) {
        (w !== null && Re.isNodeMaterial && w.setObject(F, Re),
          F.onBeforeRender(v, J, ge, Se, Re, Ve),
          F.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse, F.matrixWorld),
          F.normalMatrix.getNormalMatrix(F.modelViewMatrix),
          Re.onBeforeRender(v, J, ge, Se, F, Ve),
          Re.transparent === !0 && Re.side === rr && Re.forceSinglePass === !1
            ? ((Re.side = Kr),
              (Re.needsUpdate = !0),
              v.renderBufferDirect(ge, J, Se, Re, F, Ve),
              (Re.side = va),
              (Re.needsUpdate = !0),
              v.renderBufferDirect(ge, J, Se, Re, F, Ve),
              (Re.side = rr))
            : v.renderBufferDirect(ge, J, Se, Re, F, Ve),
          F.onAfterRender(v, J, ge, Se, Re, Ve));
      }
      function Sn(F) {
        let J = 0;
        for (const ge of F) ge.texture !== null && J++;
        return J;
      }
      function hn(F, J, ge) {
        J.isScene !== !0 && (J = le);
        const Se = De.get(F),
          Re = C.state.lights,
          Ve = C.state.shadowsArray,
          et = Re.state.version,
          tt = Ie.getParameters(F, Re.state, Ve, J, ge, C.state.lightProbeGridArray),
          rt = Ie.getProgramCacheKey(tt);
        let ut = Se.programs;
        ((Se.environment = F.isMeshStandardMaterial || F.isMeshLambertMaterial || F.isMeshPhongMaterial ? J.environment : null), (Se.fog = J.fog));
        const dt = F.isMeshStandardMaterial || (F.isMeshLambertMaterial && !F.envMap) || (F.isMeshPhongMaterial && !F.envMap);
        ((Se.envMap = $e.get(F.envMap || Se.environment, dt)),
          (Se.envMapRotation = Se.environment !== null && F.envMap === null ? J.environmentRotation : F.envMapRotation),
          ut === void 0 && (F.addEventListener("dispose", Ue), (ut = new Map()), (Se.programs = ut), (Se.programVariants = new Map())));
        let it = ut.get(rt);
        if (it !== void 0) {
          if (Se.currentProgram === it && Se.lightsStateVersion === et) return (G(F, tt), it);
        } else
          ((tt.uniforms = Ie.getUniforms(F)),
            w !== null && F.isNodeMaterial && w.build(F, ge, tt),
            F.onBeforeCompile(tt, v),
            (it = Ie.acquireProgram(tt, rt)),
            ut.set(rt, it),
            (Se.uniforms = tt.uniforms));
        const st = Se.uniforms;
        return (
          ((!F.isShaderMaterial && !F.isRawShaderMaterial) || F.clipping === !0) && (st.clippingPlanes = ze.uniform),
          G(F, tt),
          (Se.needsLights = X(F)),
          (Se.lightsStateVersion = et),
          Se.needsLights &&
            ((st.ambientLightColor.value = Re.state.ambient),
            (st.lightProbe.value = Re.state.probe),
            (st.sunLights.value = Re.state.sun),
            (st.sunLightShadows.value = Re.state.sunShadow),
            (st.directionalLights.value = Re.state.directional),
            (st.directionalLightShadows.value = Re.state.directionalShadow),
            (st.spotLights.value = Re.state.spot),
            (st.spotLightShadows.value = Re.state.spotShadow),
            (st.rectAreaLights.value = Re.state.rectArea),
            (st.ltc_1.value = Re.state.rectAreaLTC1),
            (st.ltc_2.value = Re.state.rectAreaLTC2),
            (st.pointLights.value = Re.state.point),
            (st.pointLightShadows.value = Re.state.pointShadow),
            (st.hemisphereLights.value = Re.state.hemi),
            (st.sunShadowMatrix.value = Re.state.sunShadowMatrix),
            (st.sunShadowCascade.value = Re.state.sunShadowCascade),
            (st.directionalShadowMatrix.value = Re.state.directionalShadowMatrix),
            (st.spotLightMatrix.value = Re.state.spotLightMatrix),
            (st.spotLightMap.value = Re.state.spotLightMap),
            (st.pointShadowMatrix.value = Re.state.pointShadowMatrix)),
          (Se.numLightProbeGrids = Sn(C.state.lightProbeGridArray)),
          (Se.currentProgram = it),
          (Se.uniformsList = null),
          it
        );
      }
      function Me(F, J, ge, Se, Re) {
        const Ve = De.get(F),
          et = Ve.currentProgram.id + "," + Se + "," + Re;
        let tt = Ve.programVariants.get(et);
        return (
          tt === void 0
            ? ((tt = hn(F, J, ge)), Ve.programVariants.set(et, tt))
            : ((Ve.currentProgram = tt), (Ve.uniformsList = null), (Ve.outputColorSpace = Se), (Ve.toneMapping = Re)),
          tt
        );
      }
      function Te(F) {
        if (F.uniformsList === null) {
          const J = F.currentProgram.getUniforms();
          F.uniformsList = eh.seqWithValue(J.seq, F.uniforms);
        }
        return F.uniformsList;
      }
      function G(F, J) {
        const ge = De.get(F);
        ((ge.outputColorSpace = J.outputColorSpace),
          (ge.batching = J.batching),
          (ge.batchingColor = J.batchingColor),
          (ge.instancing = J.instancing),
          (ge.instancingColor = J.instancingColor),
          (ge.instancingMorph = J.instancingMorph),
          (ge.skinning = J.skinning),
          (ge.morphTargets = J.morphTargets),
          (ge.morphNormals = J.morphNormals),
          (ge.morphColors = J.morphColors),
          (ge.morphTargetsCount = J.morphTargetsCount),
          (ge.numClippingPlanes = J.numClippingPlanes),
          (ge.numIntersection = J.numClipIntersection),
          (ge.vertexAlphas = J.vertexAlphas),
          (ge.vertexTangents = J.vertexTangents),
          (ge.toneMapping = J.toneMapping));
      }
      function pe(F, J, ge, Se, Re) {
        (J.isScene !== !0 && (J = le), qe.resetTextureUnits());
        const Ve = J.fog,
          et = Se.isMeshStandardMaterial || Se.isMeshLambertMaterial || Se.isMeshPhongMaterial ? J.environment : null,
          tt = x === null ? v.outputColorSpace : x.isXRRenderTarget === !0 ? x.texture.colorSpace : wn.workingColorSpace,
          rt = Se.isMeshStandardMaterial || (Se.isMeshLambertMaterial && !Se.envMap) || (Se.isMeshPhongMaterial && !Se.envMap),
          ut = $e.get(Se.envMap || et, rt),
          dt = Se.vertexColors === !0 && !!ge.attributes.color && ge.attributes.color.itemSize === 4,
          it = !!ge.attributes.tangent && (!!Se.normalMap || Se.anisotropy > 0),
          st = !!ge.morphAttributes.position,
          gt = !!ge.morphAttributes.normal,
          Mt = !!ge.morphAttributes.color;
        let ht = ga;
        Se.toneMapped && (x === null || x.isXRRenderTarget === !0) && (ht = v.toneMapping);
        const _t = ge.morphAttributes.position || ge.morphAttributes.normal || ge.morphAttributes.color,
          Et = _t !== void 0 ? _t.length : 0,
          mt = De.get(Se),
          Ct = C.state.lights;
        if (Q === !0 && (se === !0 || F !== O)) {
          const Ft = F === O && Se.id === T;
          ze.setState(Se, F, Ft);
        }
        let St = !1,
          Rt = !1;
        Se.version === mt.__version
          ? (mt.needsLights && mt.lightsStateVersion !== Ct.state.version) ||
            (Re.isBatchedMesh && mt.batching === !1) ||
            (!Re.isBatchedMesh && mt.batching === !0) ||
            (Re.isBatchedMesh && mt.batchingColor === !0 && Re._colorsTexture === null) ||
            (Re.isBatchedMesh && mt.batchingColor === !1 && Re._colorsTexture !== null) ||
            (Re.isInstancedMesh && mt.instancing === !1) ||
            (!Re.isInstancedMesh && mt.instancing === !0) ||
            (Re.isSkinnedMesh && mt.skinning === !1) ||
            (!Re.isSkinnedMesh && mt.skinning === !0) ||
            (Re.isInstancedMesh && mt.instancingColor === !0 && Re.instanceColor === null) ||
            (Re.isInstancedMesh && mt.instancingColor === !1 && Re.instanceColor !== null) ||
            (Re.isInstancedMesh && mt.instancingMorph === !0 && Re.morphTexture === null) ||
            (Re.isInstancedMesh && mt.instancingMorph === !1 && Re.morphTexture !== null) ||
            mt.envMap !== ut ||
            (Se.fog === !0 && mt.fog !== Ve) ||
            (mt.numClippingPlanes !== void 0 && (mt.numClippingPlanes !== ze.numPlanes || mt.numIntersection !== ze.numIntersection)) ||
            mt.vertexAlphas !== dt ||
            mt.vertexTangents !== it ||
            mt.morphTargets !== st ||
            mt.morphNormals !== gt ||
            mt.morphColors !== Mt ||
            mt.morphTargetsCount !== Et ||
            mt.numLightProbeGrids !== Sn(C.state.lightProbeGridArray)
            ? (St = !0)
            : (mt.outputColorSpace !== tt || mt.toneMapping !== ht) && (Rt = !0)
          : ((St = !0), (mt.__version = Se.version));
        let Ot = mt.currentProgram;
        (St === !0 || Rt === !0) &&
          ((Ot = Rt === !0 ? Me(Se, J, Re, tt, ht) : hn(Se, J, Re)), w && Se.isNodeMaterial && w.onUpdateProgram(Se, Ot, mt));
        let Ut = !1,
          Nt = !1,
          kt = !1;
        const lt = Ot.getUniforms(),
          bt = mt.uniforms;
        if ((ee.useProgram(Ot.program) && ((Ut = !0), (Nt = !0), (kt = !0)), Se.id !== T && ((T = Se.id), (Nt = !0)), Ut || O !== F)) {
          (ee.buffers.depth.getReversed() && F.reversedDepth !== !0 && ((F._reversedDepth = !0), F.updateProjectionMatrix()),
            lt.setValue(de, "projectionMatrix", F.projectionMatrix),
            lt.setValue(de, "viewMatrix", F.matrixWorldInverse));
          const Gt = lt.map.cameraPosition;
          (Gt !== void 0 && Gt.setValue(de, Ee.setFromMatrixPosition(F.matrixWorld)),
            Le.logarithmicDepthBuffer && lt.setValue(de, "logDepthBufFC", 2 / (Math.log(F.far + 1) / Math.LN2)),
            (Se.isMeshPhongMaterial ||
              Se.isMeshToonMaterial ||
              Se.isMeshLambertMaterial ||
              Se.isMeshBasicMaterial ||
              Se.isMeshStandardMaterial ||
              Se.isShaderMaterial) &&
              lt.setValue(de, "isOrthographic", F.isOrthographicCamera === !0),
            O !== F && ((O = F), (Nt = !0), (kt = !0)));
        }
        if (
          (mt.needsLights &&
            (Ct.state.sunShadowMap.length > 0 && lt.setValue(de, "sunShadowMap", Ct.state.sunShadowMap, qe),
            Ct.state.directionalShadowMap.length > 0 && lt.setValue(de, "directionalShadowMap", Ct.state.directionalShadowMap, qe),
            Ct.state.spotShadowMap.length > 0 && lt.setValue(de, "spotShadowMap", Ct.state.spotShadowMap, qe),
            Ct.state.pointShadowMap.length > 0 && lt.setValue(de, "pointShadowMap", Ct.state.pointShadowMap, qe)),
          Re.isSkinnedMesh)
        ) {
          (lt.setOptional(de, Re, "bindMatrix"), lt.setOptional(de, Re, "bindMatrixInverse"));
          const Ft = Re.skeleton;
          Ft && (Ft.boneTexture === null && Ft.computeBoneTexture(), lt.setValue(de, "boneTexture", Ft.boneTexture, qe));
        }
        Re.isBatchedMesh &&
          (lt.setOptional(de, Re, "batchingTexture"),
          lt.setValue(de, "batchingTexture", Re._matricesTexture, qe),
          lt.setOptional(de, Re, "batchingIdTexture"),
          lt.setValue(de, "batchingIdTexture", Re._indirectTexture, qe),
          lt.setOptional(de, Re, "batchingColorTexture"),
          Re._colorsTexture !== null && lt.setValue(de, "batchingColorTexture", Re._colorsTexture, qe));
        const jt = ge.morphAttributes;
        if (
          ((jt.position !== void 0 || jt.normal !== void 0 || jt.color !== void 0) && xe.update(Re, ge, Ot),
          (Nt || mt.receiveShadow !== Re.receiveShadow) &&
            ((mt.receiveShadow = Re.receiveShadow), lt.setValue(de, "receiveShadow", Re.receiveShadow)),
          (Se.isMeshStandardMaterial || Se.isMeshLambertMaterial || Se.isMeshPhongMaterial) &&
            Se.envMap === null &&
            J.environment !== null &&
            (bt.envMapIntensity.value = J.environmentIntensity),
          bt.dfgLUT !== void 0 && (bt.dfgLUT.value = TI()),
          Nt)
        ) {
          if (
            (lt.setValue(de, "toneMappingExposure", v.toneMappingExposure),
            mt.needsLights && ve(bt, kt),
            Ve && Se.fog === !0 && Ge.refreshFogUniforms(bt, Ve),
            Ge.refreshMaterialUniforms(bt, Se, te, j, C.state.transmissionRenderTarget[F.id]),
            mt.needsLights && mt.numLightProbeGrids > 0)
          ) {
            const Ft = m;
            let Gt = 0;
            for (const sn of C.state.lightProbeGridArray)
              sn.texture !== null &&
                ((Ft.textures[Gt] = sn.texture),
                (Ft.min[Gt] = sn.boundingBox.min),
                (Ft.max[Gt] = sn.boundingBox.max),
                (Ft.resolution[Gt] = sn.resolution),
                Gt++);
            for (const sn in Ft) Ft[sn].length = Gt;
            ((bt.probesSH.value = Ft.textures),
              (bt.probesMin.value = Ft.min),
              (bt.probesMax.value = Ft.max),
              (bt.probesResolution.value = Ft.resolution));
          }
          eh.upload(de, Te(mt), bt, qe);
        }
        if (
          (Se.isShaderMaterial && Se.uniformsNeedUpdate === !0 && (eh.upload(de, Te(mt), bt, qe), (Se.uniformsNeedUpdate = !1)),
          Se.isSpriteMaterial && lt.setValue(de, "center", Re.center),
          lt.setValue(de, "modelViewMatrix", Re.modelViewMatrix),
          lt.setValue(de, "normalMatrix", Re.normalMatrix),
          lt.setValue(de, "modelMatrix", Re.matrixWorld),
          Se.uniformsGroups !== void 0)
        ) {
          const Ft = Se.uniformsGroups;
          for (let Gt = 0, sn = Ft.length; Gt < sn; Gt++) {
            const bn = Ft[Gt];
            (we.update(bn, Ot), we.bind(bn, Ot));
          }
        }
        return Ot;
      }
      function ve(F, J) {
        ((F.ambientLightColor.needsUpdate = J),
          (F.lightProbe.needsUpdate = J),
          (F.sunLights.needsUpdate = J),
          (F.sunLightShadows.needsUpdate = J),
          (F.directionalLights.needsUpdate = J),
          (F.directionalLightShadows.needsUpdate = J),
          (F.pointLights.needsUpdate = J),
          (F.pointLightShadows.needsUpdate = J),
          (F.spotLights.needsUpdate = J),
          (F.spotLightShadows.needsUpdate = J),
          (F.rectAreaLights.needsUpdate = J),
          (F.hemisphereLights.needsUpdate = J));
      }
      function X(F) {
        return (
          F.isMeshLambertMaterial ||
          F.isMeshToonMaterial ||
          F.isMeshPhongMaterial ||
          F.isMeshStandardMaterial ||
          F.isShadowMaterial ||
          (F.isShaderMaterial && F.lights === !0)
        );
      }
      ((this.getActiveCubeFace = function () {
        return P;
      }),
        (this.getActiveMipmapLevel = function () {
          return z;
        }),
        (this.getRenderTarget = function () {
          return x;
        }),
        (this.setRenderTargetTextures = function (F, J, ge) {
          const Se = De.get(F);
          ((Se.__autoAllocateDepthBuffer = F.resolveDepthBuffer === !1),
            Se.__autoAllocateDepthBuffer === !1 && (Se.__useRenderToTexture = !1),
            (De.get(F.texture).__webglTexture = J),
            (De.get(F.depthTexture).__webglTexture = Se.__autoAllocateDepthBuffer ? void 0 : ge),
            (Se.__hasExternalTextures = !0));
        }),
        (this.setRenderTargetFramebuffer = function (F, J) {
          const ge = De.get(F);
          ((ge.__webglFramebuffer = J), (ge.__useDefaultFramebuffer = J === void 0));
        }),
        (this.setRenderTarget = function (F, J = 0, ge = 0) {
          ((x = F), (P = J), (z = ge));
          let Se = null,
            Re = !1,
            Ve = !1;
          if (F) {
            const tt = De.get(F);
            if (tt.__useDefaultFramebuffer !== void 0) {
              (ee.bindFramebuffer(de.FRAMEBUFFER, tt.__webglFramebuffer),
                N.copy(F.viewport),
                q.copy(F.scissor),
                (k = F.scissorTest),
                ee.viewport(N),
                ee.scissor(q),
                ee.setScissorTest(k),
                (T = -1));
              return;
            } else if (tt.__webglFramebuffer === void 0) qe.setupRenderTarget(F);
            else if (tt.__hasExternalTextures) qe.rebindTextures(F, De.get(F.texture).__webglTexture, De.get(F.depthTexture).__webglTexture);
            else if (F.depthBuffer) {
              const dt = F.depthTexture;
              if (tt.__boundDepthTexture !== dt) {
                if (dt !== null && De.has(dt) && (F.width !== dt.image.width || F.height !== dt.image.height))
                  throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
                qe.setupDepthRenderbuffer(F);
              }
            }
            const rt = F.texture;
            (rt.isData3DTexture || rt.isDataArrayTexture || rt.isCompressedArrayTexture) && (Ve = !0);
            const ut = De.get(F).__webglFramebuffer;
            (F.isWebGLCubeRenderTarget
              ? (Array.isArray(ut[J]) ? (Se = ut[J][ge]) : (Se = ut[J]), (Re = !0))
              : F.samples > 0 && qe.useMultisampledRTT(F) === !1
                ? (Se = De.get(F).__webglMultisampledFramebuffer)
                : Array.isArray(ut)
                  ? (Se = ut[ge])
                  : (Se = ut),
              N.copy(F.viewport),
              q.copy(F.scissor),
              (k = F.scissorTest));
          } else (N.copy(B).multiplyScalar(te).floor(), q.copy(Y).multiplyScalar(te).floor(), (k = H));
          if (
            (ge !== 0 && (Se = R),
            ee.bindFramebuffer(de.FRAMEBUFFER, Se) && ee.drawBuffers(F, Se),
            ee.viewport(N),
            ee.scissor(q),
            ee.setScissorTest(k),
            Re)
          ) {
            const tt = De.get(F.texture);
            de.framebufferTexture2D(de.FRAMEBUFFER, de.COLOR_ATTACHMENT0, de.TEXTURE_CUBE_MAP_POSITIVE_X + J, tt.__webglTexture, ge);
          } else if (Ve) {
            const tt = J;
            for (let rt = 0; rt < F.textures.length; rt++) {
              const ut = De.get(F.textures[rt]);
              de.framebufferTextureLayer(de.FRAMEBUFFER, de.COLOR_ATTACHMENT0 + rt, ut.__webglTexture, ge, tt);
            }
          } else if (F !== null && ge !== 0) {
            const tt = De.get(F.texture);
            de.framebufferTexture2D(de.FRAMEBUFFER, de.COLOR_ATTACHMENT0, de.TEXTURE_2D, tt.__webglTexture, ge);
          }
          T = -1;
        }));
      function re(F) {
        const J = De.get(F);
        return (
          (J.__readFormat !== F.format || J.__readType !== F.type) &&
            ((J.__readFormat = F.format),
            (J.__readType = F.type),
            (J.__formatReadable = Le.textureFormatReadable(F.format)),
            (J.__typeReadable = Le.textureTypeReadable(F.type))),
          J
        );
      }
      ((this.readRenderTargetPixels = function (F, J, ge, Se, Re, Ve, et, tt = 0) {
        if (!(F && F.isWebGLRenderTarget)) {
          cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let rt = De.get(F).__webglFramebuffer;
        if ((F.isWebGLCubeRenderTarget && et !== void 0 && ((rt = rt[et]), Array.isArray(rt) && (rt = rt[0])), rt)) {
          ee.bindFramebuffer(de.FRAMEBUFFER, rt);
          try {
            const ut = F.textures[tt],
              dt = ut.format,
              it = ut.type;
            F.textures.length > 1 && de.readBuffer(de.COLOR_ATTACHMENT0 + tt);
            const st = re(ut);
            if (st.__formatReadable === !1) {
              cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            if (st.__typeReadable === !1) {
              cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            J >= 0 && J <= F.width - Se && ge >= 0 && ge <= F.height - Re && de.readPixels(J, ge, Se, Re, _e.convert(dt), _e.convert(it), Ve);
          } finally {
            const ut = x !== null ? De.get(x).__webglFramebuffer : null;
            ee.bindFramebuffer(de.FRAMEBUFFER, ut);
          }
        }
      }),
        (this.readRenderTargetPixelsAsync = async function (F, J, ge, Se, Re, Ve, et, tt = 0) {
          if (!(F && F.isWebGLRenderTarget))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          let rt = De.get(F).__webglFramebuffer;
          if ((F.isWebGLCubeRenderTarget && et !== void 0 && ((rt = rt[et]), Array.isArray(rt) && (rt = rt[0])), rt))
            if (J >= 0 && J <= F.width - Se && ge >= 0 && ge <= F.height - Re) {
              ee.bindFramebuffer(de.FRAMEBUFFER, rt);
              const ut = F.textures[tt],
                dt = ut.format,
                it = ut.type;
              F.textures.length > 1 && de.readBuffer(de.COLOR_ATTACHMENT0 + tt);
              const st = re(ut);
              if (st.__formatReadable === !1)
                throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
              if (st.__typeReadable === !1)
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              const gt = de.createBuffer();
              (de.bindBuffer(de.PIXEL_PACK_BUFFER, gt),
                de.bufferData(de.PIXEL_PACK_BUFFER, Ve.byteLength, de.STREAM_READ),
                de.readPixels(J, ge, Se, Re, _e.convert(dt), _e.convert(it), 0),
                de.bindBuffer(de.PIXEL_PACK_BUFFER, null));
              const Mt = x !== null ? De.get(x).__webglFramebuffer : null;
              ee.bindFramebuffer(de.FRAMEBUFFER, Mt);
              const ht = de.fenceSync(de.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                de.flush(),
                await ST(de, ht, 4),
                de.bindBuffer(de.PIXEL_PACK_BUFFER, gt),
                de.getBufferSubData(de.PIXEL_PACK_BUFFER, 0, Ve),
                de.bindBuffer(de.PIXEL_PACK_BUFFER, null),
                de.deleteBuffer(gt),
                de.deleteSync(ht),
                Ve
              );
            } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }),
        (this.copyFramebufferToTexture = function (F, J = null, ge = 0) {
          const Se = Math.pow(2, -ge),
            Re = Math.floor(F.image.width * Se),
            Ve = Math.floor(F.image.height * Se),
            et = J !== null ? J.x : 0,
            tt = J !== null ? J.y : 0;
          (qe.setTexture2D(F, 0), de.copyTexSubImage2D(de.TEXTURE_2D, ge, 0, 0, et, tt, Re, Ve), ee.unbindTexture());
        }),
        (this.copyTextureToTexture = function (F, J, ge = null, Se = null, Re = 0, Ve = 0) {
          let et, tt, rt, ut, dt, it, st, gt, Mt;
          const ht = F.isCompressedTexture ? F.mipmaps[Ve] : F.image;
          if (ge !== null)
            ((et = ge.max.x - ge.min.x),
              (tt = ge.max.y - ge.min.y),
              (rt = ge.isBox3 ? ge.max.z - ge.min.z : 1),
              (ut = ge.min.x),
              (dt = ge.min.y),
              (it = ge.isBox3 ? ge.min.z : 0));
          else {
            const lt = Math.pow(2, -Re);
            ((et = Math.floor(ht.width * lt)),
              (tt = Math.floor(ht.height * lt)),
              F.isDataArrayTexture ? (rt = ht.depth) : F.isData3DTexture ? (rt = Math.floor(ht.depth * lt)) : (rt = 1),
              (ut = 0),
              (dt = 0),
              (it = 0));
          }
          Se !== null ? ((st = Se.x), (gt = Se.y), (Mt = Se.z)) : ((st = 0), (gt = 0), (Mt = 0));
          const _t = _e.convert(J.format),
            Et = _e.convert(J.type);
          let mt;
          (J.isData3DTexture
            ? (qe.setTexture3D(J, 0), (mt = de.TEXTURE_3D))
            : J.isDataArrayTexture || J.isCompressedArrayTexture
              ? (qe.setTexture2DArray(J, 0), (mt = de.TEXTURE_2D_ARRAY))
              : (qe.setTexture2D(J, 0), (mt = de.TEXTURE_2D)),
            ee.activeTexture(de.TEXTURE0),
            ee.pixelStorei(de.UNPACK_FLIP_Y_WEBGL, J.flipY),
            ee.pixelStorei(de.UNPACK_PREMULTIPLY_ALPHA_WEBGL, J.premultiplyAlpha),
            ee.pixelStorei(de.UNPACK_ALIGNMENT, J.unpackAlignment));
          const Ct = ee.getParameter(de.UNPACK_ROW_LENGTH),
            St = ee.getParameter(de.UNPACK_IMAGE_HEIGHT),
            Rt = ee.getParameter(de.UNPACK_SKIP_PIXELS),
            Ot = ee.getParameter(de.UNPACK_SKIP_ROWS),
            Ut = ee.getParameter(de.UNPACK_SKIP_IMAGES);
          (ee.pixelStorei(de.UNPACK_ROW_LENGTH, ht.width),
            ee.pixelStorei(de.UNPACK_IMAGE_HEIGHT, ht.height),
            ee.pixelStorei(de.UNPACK_SKIP_PIXELS, ut),
            ee.pixelStorei(de.UNPACK_SKIP_ROWS, dt),
            ee.pixelStorei(de.UNPACK_SKIP_IMAGES, it));
          const Nt = F.isDataArrayTexture || F.isData3DTexture,
            kt = J.isDataArrayTexture || J.isData3DTexture;
          if (F.isDepthTexture) {
            const lt = De.get(F),
              bt = De.get(J),
              jt = De.get(lt.__renderTarget),
              Ft = De.get(bt.__renderTarget);
            (ee.bindFramebuffer(de.READ_FRAMEBUFFER, jt.__webglFramebuffer), ee.bindFramebuffer(de.DRAW_FRAMEBUFFER, Ft.__webglFramebuffer));
            for (let Gt = 0; Gt < rt; Gt++)
              (Nt &&
                (de.framebufferTextureLayer(de.READ_FRAMEBUFFER, de.COLOR_ATTACHMENT0, De.get(F).__webglTexture, Re, it + Gt),
                de.framebufferTextureLayer(de.DRAW_FRAMEBUFFER, de.COLOR_ATTACHMENT0, De.get(J).__webglTexture, Ve, Mt + Gt)),
                de.blitFramebuffer(ut, dt, ut + et, dt + tt, st, gt, st + et, gt + tt, de.DEPTH_BUFFER_BIT, de.NEAREST));
            (ee.bindFramebuffer(de.READ_FRAMEBUFFER, null), ee.bindFramebuffer(de.DRAW_FRAMEBUFFER, null));
          } else if (Re !== 0 || F.isRenderTargetTexture || De.has(F)) {
            const lt = De.get(F),
              bt = De.get(J);
            (ee.bindFramebuffer(de.READ_FRAMEBUFFER, I), ee.bindFramebuffer(de.DRAW_FRAMEBUFFER, _));
            for (let jt = 0; jt < rt; jt++)
              (Nt
                ? de.framebufferTextureLayer(de.READ_FRAMEBUFFER, de.COLOR_ATTACHMENT0, lt.__webglTexture, Re, it + jt)
                : de.framebufferTexture2D(de.READ_FRAMEBUFFER, de.COLOR_ATTACHMENT0, de.TEXTURE_2D, lt.__webglTexture, Re),
                kt
                  ? de.framebufferTextureLayer(de.DRAW_FRAMEBUFFER, de.COLOR_ATTACHMENT0, bt.__webglTexture, Ve, Mt + jt)
                  : de.framebufferTexture2D(de.DRAW_FRAMEBUFFER, de.COLOR_ATTACHMENT0, de.TEXTURE_2D, bt.__webglTexture, Ve),
                Re !== 0
                  ? de.blitFramebuffer(ut, dt, ut + et, dt + tt, st, gt, st + et, gt + tt, de.COLOR_BUFFER_BIT, de.NEAREST)
                  : kt
                    ? de.copyTexSubImage3D(mt, Ve, st, gt, Mt + jt, ut, dt, et, tt)
                    : de.copyTexSubImage2D(mt, Ve, st, gt, ut, dt, et, tt));
            (ee.bindFramebuffer(de.READ_FRAMEBUFFER, null), ee.bindFramebuffer(de.DRAW_FRAMEBUFFER, null));
          } else
            kt
              ? F.isDataTexture || F.isData3DTexture
                ? de.texSubImage3D(mt, Ve, st, gt, Mt, et, tt, rt, _t, Et, ht.data)
                : J.isCompressedArrayTexture
                  ? de.compressedTexSubImage3D(mt, Ve, st, gt, Mt, et, tt, rt, _t, ht.data)
                  : de.texSubImage3D(mt, Ve, st, gt, Mt, et, tt, rt, _t, Et, ht)
              : F.isDataTexture
                ? de.texSubImage2D(de.TEXTURE_2D, Ve, st, gt, et, tt, _t, Et, ht.data)
                : F.isCompressedTexture
                  ? de.compressedTexSubImage2D(de.TEXTURE_2D, Ve, st, gt, ht.width, ht.height, _t, ht.data)
                  : de.texSubImage2D(de.TEXTURE_2D, Ve, st, gt, et, tt, _t, Et, ht);
          (ee.pixelStorei(de.UNPACK_ROW_LENGTH, Ct),
            ee.pixelStorei(de.UNPACK_IMAGE_HEIGHT, St),
            ee.pixelStorei(de.UNPACK_SKIP_PIXELS, Rt),
            ee.pixelStorei(de.UNPACK_SKIP_ROWS, Ot),
            ee.pixelStorei(de.UNPACK_SKIP_IMAGES, Ut),
            Ve === 0 && J.generateMipmaps === !0 && J.mipmapsAutoUpdate === !0 && de.generateMipmap(mt),
            ee.unbindTexture());
        }),
        (this.initRenderTarget = function (F) {
          De.get(F).__webglFramebuffer === void 0 && qe.setupRenderTarget(F);
        }),
        (this.initTexture = function (F) {
          (F.isCubeTexture
            ? qe.setTextureCube(F, 0)
            : F.isData3DTexture
              ? qe.setTexture3D(F, 0)
              : F.isDataArrayTexture || F.isCompressedArrayTexture
                ? qe.setTexture2DArray(F, 0)
                : qe.setTexture2D(F, 0),
            ee.unbindTexture());
        }),
        (this.resetState = function () {
          ((P = 0), (z = 0), (x = null), ee.reset(), ue.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    get coordinateSystem() {
      return Ss;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(e) {
      this._outputColorSpace = e;
      const t = this.getContext();
      ((t.drawingBufferColorSpace = wn._getDrawingBufferColorSpace(e)), (t.unpackColorSpace = wn._getUnpackColorSpace()));
    }
  },
  Ay = { type: "change" },
  f1 = { type: "start" },
  Ty = { type: "end" },
  nh = new rp(),
  Py = new Oi(),
  RI = Math.cos(70 * kT.DEG2RAD),
  Hr = new Ne(),
  Ui = 2 * Math.PI,
  Fn = { NONE: -1, ROTATE: 0, DOLLY: 1, PAN: 2, TOUCH_ROTATE: 3, TOUCH_PAN: 4, TOUCH_DOLLY_PAN: 5, TOUCH_DOLLY_ROTATE: 6 },
  d1 = 1e-6,
  CI = class extends NP {
    constructor(e, t = null) {
      (super(e, t),
        (this.state = Fn.NONE),
        (this.target = new Ne()),
        (this.cursor = new Ne()),
        (this.minDistance = 0),
        (this.maxDistance = 1 / 0),
        (this.minZoom = 0),
        (this.maxZoom = 1 / 0),
        (this.minTargetRadius = 0),
        (this.maxTargetRadius = 1 / 0),
        (this.minPolarAngle = 0),
        (this.maxPolarAngle = Math.PI),
        (this.minAzimuthAngle = -1 / 0),
        (this.maxAzimuthAngle = 1 / 0),
        (this.enableDamping = !1),
        (this.dampingFactor = 0.05),
        (this.enableZoom = !0),
        (this.zoomSpeed = 1),
        (this.enableRotate = !0),
        (this.rotateSpeed = 1),
        (this.keyRotateSpeed = 1),
        (this.enablePan = !0),
        (this.panSpeed = 1),
        (this.screenSpacePanning = !0),
        (this.keyPanSpeed = 7),
        (this.zoomToCursor = !1),
        (this.autoRotate = !1),
        (this.autoRotateSpeed = 2),
        (this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }),
        (this.mouseButtons = { LEFT: Jl.ROTATE, MIDDLE: Jl.DOLLY, RIGHT: Jl.PAN }),
        (this.touches = { ONE: Ql.ROTATE, TWO: Ql.DOLLY_PAN }),
        (this.target0 = this.target.clone()),
        (this.position0 = this.object.position.clone()),
        (this.zoom0 = this.object.zoom),
        (this._cursorStyle = "auto"),
        (this._domElementKeyEvents = null),
        (this._lastPosition = new Ne()),
        (this._lastQuaternion = new Cr()),
        (this._lastTargetPosition = new Ne()),
        (this._quat = new Cr().setFromUnitVectors(e.up, new Ne(0, 1, 0))),
        (this._quatInverse = this._quat.clone().invert()),
        (this._spherical = new V_()),
        (this._sphericalDelta = new V_()),
        (this._scale = 1),
        (this._panOffset = new Ne()),
        (this._rotateStart = new It()),
        (this._rotateEnd = new It()),
        (this._rotateDelta = new It()),
        (this._panStart = new It()),
        (this._panEnd = new It()),
        (this._panDelta = new It()),
        (this._dollyStart = new It()),
        (this._dollyEnd = new It()),
        (this._dollyDelta = new It()),
        (this._dollyDirection = new Ne()),
        (this._mouse = new It()),
        (this._performCursorZoom = !1),
        (this._pointers = []),
        (this._pointerPositions = {}),
        (this._controlActive = !1),
        (this._onPointerMove = II.bind(this)),
        (this._onPointerDown = LI.bind(this)),
        (this._onPointerUp = DI.bind(this)),
        (this._onContextMenu = kI.bind(this)),
        (this._onMouseWheel = UI.bind(this)),
        (this._onKeyDown = FI.bind(this)),
        (this._onTouchStart = zI.bind(this)),
        (this._onTouchMove = BI.bind(this)),
        (this._onMouseDown = NI.bind(this)),
        (this._onMouseMove = OI.bind(this)),
        (this._interceptControlDown = jI.bind(this)),
        (this._interceptControlUp = GI.bind(this)),
        this.domElement !== null && this.connect(this.domElement),
        this.update());
    }
    set cursorStyle(e) {
      ((this._cursorStyle = e), e === "grab" ? (this.domElement.style.cursor = "grab") : (this.domElement.style.cursor = "auto"));
    }
    get cursorStyle() {
      return this._cursorStyle;
    }
    connect(e) {
      (super.connect(e),
        this.domElement.addEventListener("pointerdown", this._onPointerDown),
        this.domElement.addEventListener("pointercancel", this._onPointerUp),
        this.domElement.addEventListener("contextmenu", this._onContextMenu),
        this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }),
        this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }),
        (this.domElement.style.touchAction = "none"));
    }
    disconnect() {
      ((this.state = Fn.NONE),
        this.domElement.removeEventListener("pointerdown", this._onPointerDown),
        this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp),
        this.domElement.removeEventListener("pointercancel", this._onPointerUp),
        this.domElement.removeEventListener("wheel", this._onMouseWheel),
        this.domElement.removeEventListener("contextmenu", this._onContextMenu),
        this.stopListenToKeyEvents(),
        this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }),
        this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }),
        (this._controlActive = !1),
        (this._pointers.length = 0),
        (this._pointerPositions = {}),
        (this.domElement.style.touchAction = ""),
        (this.domElement.style.cursor = "auto"));
    }
    dispose() {
      this.disconnect();
    }
    getPolarAngle() {
      return this._spherical.phi;
    }
    getAzimuthalAngle() {
      return this._spherical.theta;
    }
    getDistance() {
      return this.object.position.distanceTo(this.target);
    }
    listenToKeyEvents(e) {
      (e.addEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = e));
    }
    stopListenToKeyEvents() {
      this._domElementKeyEvents !== null &&
        (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = null));
    }
    saveState() {
      (this.target0.copy(this.target), this.position0.copy(this.object.position), (this.zoom0 = this.object.zoom));
    }
    reset() {
      (this.target.copy(this.target0),
        this.object.position.copy(this.position0),
        (this.object.zoom = this.zoom0),
        this.object.updateProjectionMatrix(),
        this.dispatchEvent(Ay),
        this.update(),
        (this.state = Fn.NONE));
    }
    pan(e, t) {
      (this._pan(e, t), this.update());
    }
    dollyIn(e) {
      (this._dollyIn(e), this.update());
    }
    dollyOut(e) {
      (this._dollyOut(e), this.update());
    }
    rotateLeft(e) {
      (this._rotateLeft(e), this.update());
    }
    rotateUp(e) {
      (this._rotateUp(e), this.update());
    }
    update(e = null) {
      const t = this.object.position;
      (Hr.copy(t).sub(this.target),
        Hr.applyQuaternion(this._quat),
        this._spherical.setFromVector3(Hr),
        this.autoRotate && this.state === Fn.NONE && this._rotateLeft(this._getAutoRotationAngle(e)),
        this.enableDamping
          ? ((this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor),
            (this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor))
          : ((this._spherical.theta += this._sphericalDelta.theta), (this._spherical.phi += this._sphericalDelta.phi)));
      let n = this.minAzimuthAngle,
        r = this.maxAzimuthAngle;
      (isFinite(n) &&
        isFinite(r) &&
        (n < -Math.PI ? (n += Ui) : n > Math.PI && (n -= Ui),
        r < -Math.PI ? (r += Ui) : r > Math.PI && (r -= Ui),
        n <= r
          ? (this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)))
          : (this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta))),
        (this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi))),
        this._spherical.makeSafe(),
        this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset),
        this.target.sub(this.cursor),
        this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
        this.target.add(this.cursor));
      let i = !1;
      if ((this.zoomToCursor && this._performCursorZoom) || this.object.isOrthographicCamera)
        this._spherical.radius = this._clampDistance(this._spherical.radius);
      else {
        const s = this._spherical.radius;
        ((this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale)), (i = s != this._spherical.radius));
      }
      if (
        (Hr.setFromSpherical(this._spherical),
        Hr.applyQuaternion(this._quatInverse),
        t.copy(this.target).add(Hr),
        this.object.lookAt(this.target),
        this.enableDamping === !0
          ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
            (this._sphericalDelta.phi *= 1 - this.dampingFactor),
            this._panOffset.multiplyScalar(1 - this.dampingFactor))
          : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
        this.zoomToCursor && this._performCursorZoom)
      ) {
        let s = null;
        if (this.object.isPerspectiveCamera) {
          const a = Hr.length();
          s = this._clampDistance(a * this._scale);
          const o = a - s;
          (this.object.position.addScaledVector(this._dollyDirection, o), this.object.updateMatrixWorld(), (i = !!o));
        } else if (this.object.isOrthographicCamera) {
          const a = new Ne(this._mouse.x, this._mouse.y, 0);
          a.unproject(this.object);
          const o = this.object.zoom;
          ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
            this.object.updateProjectionMatrix(),
            (i = o !== this.object.zoom));
          const l = new Ne(this._mouse.x, this._mouse.y, 0);
          (l.unproject(this.object), this.object.position.sub(l).add(a), this.object.updateMatrixWorld(), (s = Hr.length()));
        } else (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), (this.zoomToCursor = !1));
        s !== null &&
          (this.screenSpacePanning
            ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position)
            : (nh.origin.copy(this.object.position),
              nh.direction.set(0, 0, -1).transformDirection(this.object.matrix),
              Math.abs(this.object.up.dot(nh.direction)) < RI
                ? this.object.lookAt(this.target)
                : (Py.setFromNormalAndCoplanarPoint(this.object.up, this.target), nh.intersectPlane(Py, this.target))));
      } else if (this.object.isOrthographicCamera) {
        const s = this.object.zoom;
        ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
          s !== this.object.zoom && (this.object.updateProjectionMatrix(), (i = !0)));
      }
      return (
        (this._scale = 1),
        (this._performCursorZoom = !1),
        i ||
        this._lastPosition.distanceToSquared(this.object.position) > d1 ||
        8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > d1 ||
        this._lastTargetPosition.distanceToSquared(this.target) > d1
          ? (this.dispatchEvent(Ay),
            this._lastPosition.copy(this.object.position),
            this._lastQuaternion.copy(this.object.quaternion),
            this._lastTargetPosition.copy(this.target),
            !0)
          : !1
      );
    }
    _getAutoRotationAngle(e) {
      return e !== null ? (Ui / 60) * this.autoRotateSpeed * e : (Ui / 60 / 60) * this.autoRotateSpeed;
    }
    _getZoomScale(e) {
      const t = Math.abs(e * 0.01);
      return Math.pow(0.95, this.zoomSpeed * t);
    }
    _rotateLeft(e) {
      this._sphericalDelta.theta -= e;
    }
    _rotateUp(e) {
      this._sphericalDelta.phi -= e;
    }
    _panLeft(e, t) {
      (Hr.setFromMatrixColumn(t, 0), Hr.multiplyScalar(-e), this._panOffset.add(Hr));
    }
    _panUp(e, t) {
      (this.screenSpacePanning === !0 ? Hr.setFromMatrixColumn(t, 1) : (Hr.setFromMatrixColumn(t, 0), Hr.crossVectors(this.object.up, Hr)),
        Hr.multiplyScalar(e),
        this._panOffset.add(Hr));
    }
    _pan(e, t) {
      const n = this.domElement;
      if (this.object.isPerspectiveCamera) {
        const r = this.object.position;
        Hr.copy(r).sub(this.target);
        let i = Hr.length();
        ((i *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
          this._panLeft((2 * e * i) / n.clientHeight, this.object.matrix),
          this._panUp((2 * t * i) / n.clientHeight, this.object.matrix));
      } else
        this.object.isOrthographicCamera
          ? (this._panLeft((e * (this.object.right - this.object.left)) / this.object.zoom / n.clientWidth, this.object.matrix),
            this._panUp((t * (this.object.top - this.object.bottom)) / this.object.zoom / n.clientHeight, this.object.matrix))
          : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), (this.enablePan = !1));
    }
    _dollyOut(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale /= e)
        : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), (this.enableZoom = !1));
    }
    _dollyIn(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale *= e)
        : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), (this.enableZoom = !1));
    }
    _updateZoomParameters(e, t) {
      if (!this.zoomToCursor) return;
      this._performCursorZoom = !0;
      const n = this.domElement.getBoundingClientRect(),
        r = e - n.left,
        i = t - n.top,
        s = n.width,
        a = n.height;
      ((this._mouse.x = (r / s) * 2 - 1),
        (this._mouse.y = -(i / a) * 2 + 1),
        this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize());
    }
    _clampDistance(e) {
      return Math.max(this.minDistance, Math.min(this.maxDistance, e));
    }
    _handleMouseDownRotate(e) {
      this._rotateStart.set(e.clientX, e.clientY);
    }
    _handleMouseDownDolly(e) {
      (this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY));
    }
    _handleMouseDownPan(e) {
      this._panStart.set(e.clientX, e.clientY);
    }
    _handleMouseMoveRotate(e) {
      (this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed));
      const t = this.domElement;
      (this._rotateLeft((Ui * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((Ui * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd),
        this.update());
    }
    _handleMouseMoveDolly(e) {
      (this._dollyEnd.set(e.clientX, e.clientY),
        this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
        this._dollyDelta.y > 0
          ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
          : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
        this._dollyStart.copy(this._dollyEnd),
        this.zoomToCursor &&
          ((this._performCursorZoom = !0),
          this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()),
        this.update());
    }
    _handleMouseMovePan(e) {
      (this._panEnd.set(e.clientX, e.clientY),
        this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd),
        this.update());
    }
    _handleMouseWheel(e) {
      (this._updateZoomParameters(e.clientX, e.clientY),
        e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)),
        this.update());
    }
    _handleKeyDown(e) {
      let t = !1;
      switch (e.code) {
        case this.keys.UP:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((Ui * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.BOTTOM:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((-Ui * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, -this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.LEFT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateLeft((Ui * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(this.keyPanSpeed, 0),
            (t = !0));
          break;
        case this.keys.RIGHT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateLeft((-Ui * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(-this.keyPanSpeed, 0),
            (t = !0));
          break;
      }
      t && (e.preventDefault(), this.update());
    }
    _handleTouchStartRotate(e) {
      if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._rotateStart.set(n, r);
      }
    }
    _handleTouchStartPan(e) {
      if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._panStart.set(n, r);
      }
    }
    _handleTouchStartDolly(e) {
      const t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        r = e.pageY - t.y,
        i = Math.sqrt(n * n + r * r);
      this._dollyStart.set(0, i);
    }
    _handleTouchStartDollyPan(e) {
      (this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e));
    }
    _handleTouchStartDollyRotate(e) {
      (this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e));
    }
    _handleTouchMoveRotate(e) {
      if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
      else {
        const n = this._getSecondPointerPosition(e),
          r = 0.5 * (e.pageX + n.x),
          i = 0.5 * (e.pageY + n.y);
        this._rotateEnd.set(r, i);
      }
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const t = this.domElement;
      (this._rotateLeft((Ui * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((Ui * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd));
    }
    _handleTouchMovePan(e) {
      if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._panEnd.set(n, r);
      }
      (this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd));
    }
    _handleTouchMoveDolly(e) {
      const t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        r = e.pageY - t.y,
        i = Math.sqrt(n * n + r * r);
      (this._dollyEnd.set(0, i),
        this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)),
        this._dollyOut(this._dollyDelta.y),
        this._dollyStart.copy(this._dollyEnd));
      const s = (e.pageX + t.x) * 0.5,
        a = (e.pageY + t.y) * 0.5;
      this._updateZoomParameters(s, a);
    }
    _handleTouchMoveDollyPan(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e));
    }
    _handleTouchMoveDollyRotate(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e));
    }
    _addPointer(e) {
      this._pointers.push(e.pointerId);
    }
    _removePointer(e) {
      delete this._pointerPositions[e.pointerId];
      for (let t = 0; t < this._pointers.length; t++)
        if (this._pointers[t] == e.pointerId) {
          this._pointers.splice(t, 1);
          return;
        }
    }
    _isTrackingPointer(e) {
      for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
      return !1;
    }
    _trackPointer(e) {
      let t = this._pointerPositions[e.pointerId];
      (t === void 0 && ((t = new It()), (this._pointerPositions[e.pointerId] = t)), t.set(e.pageX, e.pageY));
    }
    _getSecondPointerPosition(e) {
      const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
      return this._pointerPositions[t];
    }
    _customWheelEvent(e) {
      const t = e.deltaMode,
        n = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
      switch (t) {
        case 1:
          n.deltaY *= 16;
          break;
        case 2:
          n.deltaY *= 100;
          break;
      }
      return (e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n);
    }
  };
function LI(e) {
  this.enabled !== !1 &&
    (this._pointers.length === 0 &&
      (this.domElement.setPointerCapture(e.pointerId),
      this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove),
      this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)),
    !this._isTrackingPointer(e) &&
      (this._addPointer(e),
      e.pointerType === "touch" ? this._onTouchStart(e) : this._onMouseDown(e),
      this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function II(e) {
  this.enabled !== !1 && (e.pointerType === "touch" ? this._onTouchMove(e) : this._onMouseMove(e));
}
function DI(e) {
  switch ((this._removePointer(e), this._pointers.length)) {
    case 0:
      (this.domElement.releasePointerCapture(e.pointerId),
        this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp),
        this.dispatchEvent(Ty),
        (this.state = Fn.NONE),
        this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab"));
      break;
    case 1:
      const t = this._pointers[0],
        n = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: n.x, pageY: n.y });
      break;
  }
}
function NI(e) {
  let t;
  switch (e.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case Jl.DOLLY:
      if (this.enableZoom === !1) return;
      (this._handleMouseDownDolly(e), (this.state = Fn.DOLLY));
      break;
    case Jl.ROTATE:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = Fn.PAN));
      } else {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = Fn.ROTATE));
      }
      break;
    case Jl.PAN:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = Fn.ROTATE));
      } else {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = Fn.PAN));
      }
      break;
    default:
      this.state = Fn.NONE;
  }
  this.state !== Fn.NONE && this.dispatchEvent(f1);
}
function OI(e) {
  switch (this.state) {
    case Fn.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(e);
      break;
    case Fn.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(e);
      break;
    case Fn.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(e);
      break;
  }
}
function UI(e) {
  this.enabled === !1 ||
    this.enableZoom === !1 ||
    this.state !== Fn.NONE ||
    (e.preventDefault(), this.dispatchEvent(f1), this._handleMouseWheel(this._customWheelEvent(e)), this.dispatchEvent(Ty));
}
function FI(e) {
  this.enabled !== !1 && this._handleKeyDown(e);
}
function zI(e) {
  switch ((this._trackPointer(e), this._pointers.length)) {
    case 1:
      switch (this.touches.ONE) {
        case Ql.ROTATE:
          if (this.enableRotate === !1) {
            this.state = Fn.NONE;
            break;
          }
          (this._handleTouchStartRotate(e), (this.state = Fn.TOUCH_ROTATE));
          break;
        case Ql.PAN:
          if (this.enablePan === !1) {
            this.state = Fn.NONE;
            break;
          }
          (this._handleTouchStartPan(e), (this.state = Fn.TOUCH_PAN));
          break;
        default:
          this.state = Fn.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Ql.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          (this._handleTouchStartDollyPan(e), (this.state = Fn.TOUCH_DOLLY_PAN));
          break;
        case Ql.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          (this._handleTouchStartDollyRotate(e), (this.state = Fn.TOUCH_DOLLY_ROTATE));
          break;
        default:
          this.state = Fn.NONE;
      }
      break;
    default:
      this.state = Fn.NONE;
  }
  this.state !== Fn.NONE && this.dispatchEvent(f1);
}
function BI(e) {
  switch ((this._trackPointer(e), this.state)) {
    case Fn.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      (this._handleTouchMoveRotate(e), this.update());
      break;
    case Fn.TOUCH_PAN:
      if (this.enablePan === !1) return;
      (this._handleTouchMovePan(e), this.update());
      break;
    case Fn.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      (this._handleTouchMoveDollyPan(e), this.update());
      break;
    case Fn.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      (this._handleTouchMoveDollyRotate(e), this.update());
      break;
    default:
      this.state = Fn.NONE;
  }
}
function kI(e) {
  this.enabled !== !1 && e.preventDefault();
}
function jI(e) {
  e.key === "Control" &&
    ((this._controlActive = !0), this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function GI(e) {
  e.key === "Control" &&
    ((this._controlActive = !1), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
var qI = 0.9;
function VI(e, t) {
  const n = new CI(e, t),
    r = new Ne();
  return (
    n.target.set(0, 1, 0),
    (n.enableDamping = !0),
    (n.minDistance = 1.2),
    (n.maxDistance = 16),
    (n.maxPolarAngle = 1.52),
    {
      get mode() {
        return "essai";
      },
      basculer() {
        return "essai";
      },
      attacher() {},
      bouger() {},
      presenter() {},
      quitterScene() {},
      recentrer() {},
      secouer() {},
      suivre(i, s, a) {
        r.set((i[0] + s[0]) / 2, qI, (i[2] + s[2]) / 2);
        const o = n.target.clone();
        (n.target.lerp(r, a), e.position.add(n.target.clone().sub(o)));
      },
      maj() {
        n.update();
      },
      placer(i, s) {
        (e.position.set(...i), n.target.set(...s));
      },
    }
  );
}
var Ry = (e, t, n) => {
    const r = Math.max(0, Math.min(1, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  Ks = (e, t, n) => e + (t - e) * n,
  rh = 0.35,
  HI = 0.235,
  Cy = [0.3, 1.7];
function XI(e, t, n, tetes = null) {
  if (n.nom === "essai") return VI(e, t);
  const r = 1.5,
    i = () => n.arbres.map((Z) => ({ c: [Z.x, (Z.hauteur + 1.2 * Z.taille) * r, Z.z], r: 3.05 * Z.taille }));
  let s = i(),
    a = "duel",
    o = null,
    l = 0,
    u = !1;
  const f = e.fov,
    p = { lacet: 0, tangage: 0, zoom: 1 },
    d = new Ne(...e.position.toArray()),
    c = new Ne(0, 1, 0),
    h = new Ne(),
    g = new Ne(),
    b = { lacet: 0, tangage: 0, v: new Ne(), voulu: [0, 0, 0], vite: !1 };
  function M(Z, me, B = !1) {
    let Y = o?.structures.length ? (o.rayon(Z, me) ?? 1) : 1;
    const H = Math.hypot(me[0] - Z[0], me[1] - Z[1], me[2] - Z[2]) || 1e-6;
    ((Z = [Z[0], Z[1] * r, Z[2]]), (me = [me[0], me[1] * r, me[2]]));
    const K = Math.hypot(me[0] - Z[0], me[1] - Z[1], me[2] - Z[2]) || 1e-6,
      ne = [0, 1, 2].map((Q) => (me[Q] - Z[Q]) / K);
    for (const { c: Q, r: se } of s) {
      const he = [0, 1, 2].map((ke) => Z[ke] - Q[ke]),
        Ee = he[0] * ne[0] + he[1] * ne[1] + he[2] * ne[2],
        Ae = Pt(he[0], 2) + Pt(he[1], 2) + Pt(he[2], 2) - se * se,
        le = Ee * Ee - Ae;
      if (Ae <= 0 || le < 0 || Ee > 0) continue;
      const Pe = (-Ee - Math.sqrt(le)) / K;
      Pe >= 0 && Pe < Y && (B || Math.hypot(...[0, 1, 2].map((ke) => me[ke] - Q[ke])) < se) && (Y = Pe);
    }
    return { u: Y, L: H };
  }
  function y(Z, me) {
    for (let B = 0; B < 4; B++) {
      const { u: Y, L: H } = M(Z, me, !0);
      if (Y < 1) {
        const ne = Math.max(Y * 0.5, Y - rh / H);
        me = me.map((Q, se) => Z[se] + (Q - Z[se]) * ne);
      }
      const K = n.hauteurSol(me[0], me[2]) + rh;
      if (me[1] >= K) return me;
      me[1] = K;
    }
    return me;
  }
  function m(Z, me, B) {
    let Y = me[0] - Z[0],
      H = me[2] - Z[2];
    const K = Math.hypot(Y, H);
    K > 0.05 ? ((Y /= K), (H /= K)) : ((Y = 0), (H = -1));
    const ne = B === 0 ? 1 : -1,
      Q = H * ne,
      se = -Y * ne;
    (!l || l * se > 0.45) && (l = se < 0 ? 1 : -1);
    const he = Ry(0.42, 0.95, p.zoom),
      Ee = Ry(0.55, 1.45, e.aspect),
      Ae = Ks(0.32, Ks(0.3, 1, Ee), he),
      le = Ks(0.12, 0.45, he),
      Pe = Ks(1.12, 1, Ee);
    let ke = [Math.cos(Ae) * Y + Math.sin(Ae) * Q * l, Math.cos(Ae) * H + Math.sin(Ae) * se * l];
    const de = Math.cos(p.lacet),
      Oe = Math.sin(p.lacet);
    ke = [ke[0] * de - ke[1] * Oe, ke[0] * Oe + ke[1] * de];
    const ye = Math.max(0, Math.abs(Z[1] - me[1]) - 0.3) * he,
      Le = Ks(2.6, Math.max(5.6, K * 0.95 + 2.2) * Pe, he) * Ks(1, p.zoom, he) * O + ye * 1.7,
      ee = Math.max(-0.12, Math.min(1.35, Ks(0.36, HI, Ee) + p.tangage)),
      Ce = [
        Z[0] + (me[0] - Z[0]) * le,
        Ks(1.35, Ks(0.35, 1.12, Ee), he) + Ks(Z[1] - 1, (Z[1] + me[1]) / 2 - 1, he) + ye * 0.3,
        Z[2] + (me[2] - Z[2]) * le,
      ],
      De = [Z[0], Z[1] + 0.55, Z[2]];
    return { p: y(De, [Ce[0] - ke[0] * Le * Math.cos(ee), Ce[1] + Le * Math.sin(ee), Ce[2] - ke[1] * Le * Math.cos(ee)]), F: Ce, oeil: De };
  }
  function S(Z, me) {
    const B = (Ee) => {
        const Ae = Ee[0] - d.x,
          le = Ee[1] - d.y,
          Pe = Ee[2] - d.z;
        return [Math.atan2(Ae, Pe), Math.atan2(le, Math.hypot(Ae, Pe))];
      },
      Y = B([me[0], me[1] - 0.25, me[2]]),
      H = B(Z.toArray()),
      K = (e.fov * Math.PI) / 360,
      ne = Math.atan(Math.tan(K) * e.aspect),
      Q = Math.atan2(Math.sin(H[0] - Y[0]), Math.cos(H[0] - Y[0])),
      se = Y[0] + Math.max(-ne * 0.72, Math.min(ne * 0.72, Q)),
      he = Y[1] + Math.max(-K * 0.6, Math.min(K * 0.6, H[1] - Y[1]));
    return new Ne(d.x + Math.sin(se) * Math.cos(he), d.y + Math.sin(he), d.z + Math.cos(se) * Math.cos(he));
  }
  function C(Z, me, B, Y, H) {
    const K = Math.exp(-Y * H),
      ne = Z.clone().sub(B),
      Q = me.clone().addScaledVector(ne, Y).multiplyScalar(H);
    (me.addScaledVector(Q, -Y).multiplyScalar(K), Z.copy(B).add(ne.add(Q).multiplyScalar(K)));
  }
  let E = null;
  const A = (Z) => {
    (k(Z), (a === "duel" || a === "cinema") && P(Z));
  };
  // ── Le gros plan : la caméra tourne autour d'un visage, de deux mètres à cinq centimètres du nez
  const gros = { d: 0, qui: 0, lacet: 0.45, tangage: 0.05, p: new Ne(), c: new Ne(), neuf: !0 };
  function grosPlan(Z, me = 0.62) {
    if (Z === null || !tetes) return ((gros.d = 0), (u = !1), !1);
    ((gros.qui = Z), (gros.d = me), (gros.neuf = !0), (gros.lacet = 0.45), (gros.tangage = 0.05));
    return !0;
  }
  function suivreVisage(Z) {
    const T = tetes()[gros.qui],
      me = U.tourner(T.r, [0, 0, 1]),
      cap = Math.atan2(me[0], me[2]),
      pres = Math.max(0, Math.min(1, (0.6 - gros.d) / 0.45)),
      B = U.tourner(T.r, [0, 0.01 - 0.042 * pres, 0.045 + 0.075 * pres]),
      Y = new Ne(T.p[0] + B[0], T.p[1] + B[1], T.p[2] + B[2]);
    gros.neuf ? ((gros.cap = cap), gros.c.copy(Y)) : ((gros.cap += Math.atan2(Math.sin(cap - gros.cap), Math.cos(cap - gros.cap)) * (1 - Math.exp(-Z * 3))), gros.c.lerp(Y, 1 - Math.exp(-Z * (14 + 20 * pres))));
    const H = gros.cap + gros.lacet,
      K = gros.tangage,
      se = [gros.c.x + Math.sin(H) * Math.cos(K) * gros.d, gros.c.y + Math.sin(K) * gros.d, gros.c.z + Math.cos(H) * Math.cos(K) * gros.d];
    ((se[1] = Math.max(se[1], n.hauteurSol(se[0], se[2]) + 0.04)), gros.p.set(...se), (gros.neuf = !1));
    (d.copy(gros.p), c.copy(gros.c), e.position.copy(d), e.lookAt(c));
  }
  let D = null,
    v = 0;
  const L = globalThis.matchMedia?.("(prefers-reduced-motion:reduce)").matches ?? !1;
  function w(Z) {
    v += Z;
    const me = t.clientWidth || 1,
      B = t.clientHeight || 1,
      { haut: Y, bas: H } = D.zone(),
      K = Math.max(120, H - Y),
      ne = Math.tan((e.fov * Math.PI) / 360),
      Q = Math.max(D.largeur / ((2 * ne * me) / B), D.hauteur / ((2 * ne * K) / B)),
      se = D.cap + (L ? 0 : 0.055 * Math.sin(v * 0.22)),
      he = n.hauteurSol(...D.centre) + 0.93;
    (e.setViewOffset(me, B, 0, Math.round(B / 2 - (Y + H) / 2), me, B),
      d.set(D.centre[0] + Math.sin(se) * Q, he + Q * 0.075, D.centre[1] + Math.cos(se) * Q),
      c.set(D.centre[0], he, D.centre[1]),
      e.position.copy(d),
      e.lookAt(c));
  }
  let R = 0,
    I = 0;
  const _ = (Z) => {
    L || (R = Math.max(R, Math.min(1, Z)));
  };
  function P(Z) {
    if (R < 0.01) {
      R = 0;
      return;
    }
    I += Z;
    const me = R * 0.045;
    ((e.position.x += me * Math.sin(I * 151)),
      (e.position.y += me * Math.sin(I * 173 + 1)),
      e.rotateZ(R * 0.006 * Math.sin(I * 127)),
      (R *= Math.exp(-Z * 11)));
  }
  const z = (Z) => {
      ((D = Z), (a = "scene"));
    },
    x = () => {
      a === "scene" && ((a = "duel"), (D = null), (u = !1), e.clearViewOffset());
    };
  let T = null,
    O = 1;
  const N = (Z) => {
      ((T = Z), (O = 1), Z || e.clearViewOffset());
    },
    q = () => {
      if (!T) return;
      const Z = t.clientWidth || 1,
        me = t.clientHeight || 1,
        { haut: B, bas: Y, gauche: H = 0, droite: K = 0 } = T();
      ((O = Math.max(1, Math.min(2.4, ((Z < me ? 0.85 : 0.6) * me) / Math.max(80, Y - B)))),
        e.setViewOffset(Z, me, Math.round((K - H) / 2), Math.round(me / 2 - (B + Y) / 2), Z, me));
    };
  function k(Z) {
    if (a === "scene") {
      w(Z);
      return;
    }
    if ((q(), gros.d && (a === "duel" || a === "orbite"))) {
      suivreVisage(Z);
      return;
    }
    if (a === "libre") {
      V(Z);
      return;
    }
    if (a === "orbite" && E) {
      const me = E[2] === 0 ? E[0] : E[1],
        B = 0.6 - p.lacet,
        Y = Math.max(-0.1, Math.min(1.4, 0.2 + p.tangage)),
        H = 3.9 * p.zoom * O,
        K = [me[0], Math.max(0.55, me[1] * 0.9), me[2]],
        ne = new Ne(K[0] + Math.sin(B) * Math.cos(Y) * H, K[1] + Math.sin(Y) * H, K[2] + Math.cos(B) * Math.cos(Y) * H);
      if (!u) (d.copy(ne), c.set(...K), (u = !0));
      else {
        const Q = 1 - Math.exp(-Z * 9);
        (d.lerp(ne, Q), c.lerp(new Ne(...K), Q));
      }
      (d.set(...y([K[0], K[1] + 0.3, K[2]], d.toArray())), e.position.copy(d), e.lookAt(c));
      return;
    }
    if (a === "duel" && E) {
      const me = m(...E),
        B = new Ne(...me.p),
        Y = new Ne(...me.F);
      (u ? (C(d, h, B, 5.5, Z), C(c, g, Y, 5.5, Z)) : (d.copy(B), c.copy(Y), h.set(0, 0, 0), g.set(0, 0, 0), (u = !0)),
        d.set(...y(me.oeil, d.toArray())),
        e.position.copy(d),
        e.lookAt(S(c, me.oeil)));
      return;
    }
    (e.position.copy(d), e.lookAt(c));
  }
  const W = () => new Ne(Math.sin(b.lacet) * Math.cos(b.tangage), Math.sin(b.tangage), Math.cos(b.lacet) * Math.cos(b.tangage));
  function V(Z) {
    const me = W(),
      B = new Ne(me.z, 0, -me.x).normalize(),
      [Y, H, K] = b.voulu,
      ne = b.vite ? 11 : 4.5,
      Q = me.clone().multiplyScalar(Y).addScaledVector(B, H);
    ((Q.y += K), Q.lengthSq() > 1 && Q.normalize(), Q.multiplyScalar(ne), b.v.lerp(Q, 1 - Math.exp(-Z * 12)));
    const se = n.demi - 0.5;
    for (const he of ["x", "y", "z"]) {
      const Ee = b.v[he] * Z;
      if (Math.abs(Ee) < 1e-6) continue;
      const Ae = d.toArray(),
        le = d.toArray(),
        Pe = "xyz".indexOf(he);
      if (((le[Pe] += Ee + Math.sign(Ee) * rh), M(Ae, le).u < 1)) {
        b.v[he] = 0;
        continue;
      }
      d[he] += Ee;
    }
    ((d.x = Math.max(-se, Math.min(se, d.x))),
      (d.z = Math.max(-se, Math.min(se, d.z))),
      (d.y = Math.max(n.hauteurSol(d.x, d.z) + rh, Math.min(13, d.y))),
      c.copy(d).add(W()),
      e.position.copy(d),
      e.lookAt(c));
  }
  const oe = new Map();
  let j = 0;
  (t.addEventListener("contextmenu", (Z) => Z.preventDefault()),
    t.addEventListener("pointerdown", (Z) => {
      (oe.set(Z.pointerId, [Z.clientX, Z.clientY]), t.setPointerCapture?.(Z.pointerId), (j = 0));
    }));
  for (const Z of ["pointerup", "pointercancel"])
    t.addEventListener(Z, (me) => {
      (oe.delete(me.pointerId), (j = 0));
    });
  t.addEventListener("pointermove", (Z) => {
    const me = oe.get(Z.pointerId);
    if (!me || a === "fixe" || a === "cinema") return;
    const B = Z.clientX - me[0],
      Y = Z.clientY - me[1];
    if ((oe.set(Z.pointerId, [Z.clientX, Z.clientY]), oe.size === 2)) {
      const [K, ne] = [...oe.values()],
        Q = Math.hypot(K[0] - ne[0], K[1] - ne[1]);
      (j && te(j / Q), (j = Q));
      return;
    }
    if (oe.size > 2) return;
    const H = 3.2 / t.clientHeight;
    if (gros.d && a !== "libre") {
      ((gros.lacet -= B * H), (gros.tangage = Math.max(-1.1, Math.min(1.3, gros.tangage + Y * H))));
      return;
    }
    a === "libre"
      ? ((b.lacet -= B * H), (b.tangage = Math.max(-1.5, Math.min(1.5, b.tangage - Y * H))))
      : ((p.lacet += B * H), (p.tangage = Math.max(-0.35, Math.min(1.1, p.tangage + Y * H))));
  });
  const te = (Z) => {
    if (a !== "duel" && a !== "orbite") return;
    // au bout du zoom, on passe au visage ; en reculant, on revient
    if (gros.d) {
      ((gros.d = Math.max(0.05, gros.d * Z)), gros.d > 2.1 && (grosPlan(null), (p.zoom = Cy[0] * 1.1)));
      return;
    }
    const me = p.zoom * Z;
    if (me < Cy[0] * 0.92 && tetes && E) {
      (grosPlan(E[2] ? 1 : 0, 1.5), (gros.lacet = 0.7));
      return;
    }
    p.zoom = Math.max(Cy[0], Math.min(Cy[1], me));
  };
  return (
    t.addEventListener(
      "wheel",
      (Z) => {
        (Z.preventDefault(),
          a === "libre" ? b.v.addScaledVector(W(), -Math.sign(Z.deltaY) * 5) : te(Math.exp(Math.max(-60, Math.min(60, Z.deltaY)) * 0.002)));
      },
      { passive: !1 },
    ),
    {
      get mode() {
        return a;
      },
      grosPlan,
      get visage() {
        return gros.d ? gros.qui : null;
      },
      presenter: z,
      quitterScene: x,
      decaler: N,
      secouer: _,
      attacher(Z) {
        o = Z;
      },
      changerLieu() {
        ((s = i()), (u = !1), (l = 0), (gros.d = 0));
      },
      suivre(Z, me, B, Y = 0, H = !1) {
        ((E = Y === 0 ? [Z, me, 0] : [me, Z, 1]), H && (u = !1));
      },
      maj: A,
      recentrer() {
        Object.assign(p, { lacet: 0, tangage: 0, zoom: 1 });
      },
      // tourner autour de lui jusqu'à le voir de trois quarts face
      deFace(cap) {
        Object.assign(p, { lacet: 0.6 - cap - 0.6, tangage: 0, zoom: 1 });
      },
      basculer(Z = a === "libre" ? "duel" : "libre") {
        ((gros.d = 0), (u = !1));
        if (a === "scene" || a === "cinema" || Z === a) return a;
        if (Z === "libre") {
          const me = c.clone().sub(d).normalize();
          ((b.lacet = Math.atan2(me.x, me.z)), (b.tangage = Math.asin(me.y)), b.v.set(0, 0, 0));
        } else (h.set(0, 0, 0), g.set(0, 0, 0));
        return ((a = Z), a);
      },
      bouger(Z, me, B, Y) {
        ((b.voulu = [Z, me, B]), (b.vite = Y));
      },
      placer(Z, me) {
        ((a = "fixe"), d.set(...Z), c.set(...me));
      },
      filmer(Z) {
        if (!Z) {
          a === "cinema" && ((a = "duel"), (u = !1), (e.fov = f), e.updateProjectionMatrix());
          return;
        }
        ((a = "cinema"), d.set(...Z.p), c.set(...Z.v), Math.abs(e.fov - Z.fov) > 0.01 && ((e.fov = Z.fov), e.updateProjectionMatrix()));
      },
      get aspect() {
        return e.aspect;
      },
      libre: (Z, me) => M(Z, me, !0).u >= 1,
    }
  );
}
var ih = 0,
  WI = 1,
  $I = new Ne(),
  Ly = new DP(),
  h1 = new Oi(),
  Iy = new Ne(),
  sh = new so(),
  YI = class {
    constructor() {
      ((this.tolerance = -1),
        (this.faces = []),
        (this.newFaces = []),
        (this.assigned = new Dy()),
        (this.unassigned = new Dy()),
        (this.vertices = []));
    }
    setFromPoints(e) {
      if (e.length >= 4) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t++) this.vertices.push(new ZI(e[t]));
        this._compute();
      }
      return this;
    }
    setFromObject(e) {
      const t = [];
      return (
        e.updateMatrixWorld(!0),
        e.traverse(function (n) {
          const r = n.geometry;
          if (r !== void 0) {
            const i = r.attributes.position;
            if (i !== void 0)
              for (let s = 0, a = i.count; s < a; s++) {
                const o = new Ne();
                (o.fromBufferAttribute(i, s).applyMatrix4(n.matrixWorld), t.push(o));
              }
          }
        }),
        this.setFromPoints(t)
      );
    }
    containsPoint(e) {
      const t = this.faces;
      for (let n = 0, r = t.length; n < r; n++) if (t[n].distanceToPoint(e) > this.tolerance) return !1;
      return !0;
    }
    intersectRay(e, t) {
      const n = this.faces;
      let r = -1 / 0,
        i = 1 / 0;
      for (let s = 0, a = n.length; s < a; s++) {
        const o = n[s],
          l = o.distanceToPoint(e.origin),
          u = o.normal.dot(e.direction);
        if (l > 0 && u >= 0) return null;
        const f = u !== 0 ? -l / u : 0;
        if (!(f <= 0) && (u > 0 ? (i = Math.min(f, i)) : (r = Math.max(f, r)), r > i)) return null;
      }
      return (r !== -1 / 0 ? e.at(r, t) : e.at(i, t), t);
    }
    intersectsRay(e) {
      return this.intersectRay(e, $I) !== null;
    }
    makeEmpty() {
      return ((this.faces = []), (this.vertices = []), this);
    }
    _addVertexToFace(e, t) {
      return ((e.face = t), t.outside === null ? this.assigned.append(e) : this.assigned.insertBefore(t.outside, e), (t.outside = e), this);
    }
    _removeVertexFromFace(e, t) {
      return (e === t.outside && (e.next !== null && e.next.face === t ? (t.outside = e.next) : (t.outside = null)), this.assigned.remove(e), this);
    }
    _removeAllVerticesFromFace(e) {
      if (e.outside !== null) {
        const t = e.outside;
        let n = e.outside;
        for (; n.next !== null && n.next.face === e;) n = n.next;
        return (this.assigned.removeSubList(t, n), (t.prev = n.next = null), (e.outside = null), t);
      }
    }
    _deleteFaceVertices(e, t) {
      const n = this._removeAllVerticesFromFace(e);
      if (n !== void 0)
        if (t === void 0) this.unassigned.appendChain(n);
        else {
          let r = n;
          do {
            const i = r.next;
            (t.distanceToPoint(r.point) > this.tolerance ? this._addVertexToFace(r, t) : this.unassigned.append(r), (r = i));
          } while (r !== null);
        }
      return this;
    }
    _resolveUnassignedPoints(e) {
      if (this.unassigned.isEmpty() === !1) {
        let t = this.unassigned.first();
        do {
          const n = t.next;
          let r = this.tolerance,
            i = null;
          for (let s = 0; s < e.length; s++) {
            const a = e[s];
            if (a.mark === ih) {
              const o = a.distanceToPoint(t.point);
              if ((o > r && ((r = o), (i = a)), r > 1e3 * this.tolerance)) break;
            }
          }
          (i !== null && this._addVertexToFace(t, i), (t = n));
        } while (t !== null);
      }
      return this;
    }
    _computeExtremes() {
      const e = new Ne(),
        t = new Ne(),
        n = [],
        r = [];
      for (let i = 0; i < 3; i++) n[i] = r[i] = this.vertices[0];
      (e.copy(this.vertices[0].point), t.copy(this.vertices[0].point));
      for (let i = 0, s = this.vertices.length; i < s; i++) {
        const a = this.vertices[i],
          o = a.point;
        for (let l = 0; l < 3; l++) o.getComponent(l) < e.getComponent(l) && (e.setComponent(l, o.getComponent(l)), (n[l] = a));
        for (let l = 0; l < 3; l++) o.getComponent(l) > t.getComponent(l) && (t.setComponent(l, o.getComponent(l)), (r[l] = a));
      }
      return (
        (this.tolerance =
          3 *
          Number.EPSILON *
          (Math.max(Math.abs(e.x), Math.abs(t.x)) + Math.max(Math.abs(e.y), Math.abs(t.y)) + Math.max(Math.abs(e.z), Math.abs(t.z)))),
        { min: n, max: r }
      );
    }
    _computeInitialHull() {
      const e = this.vertices,
        t = this._computeExtremes(),
        n = t.min,
        r = t.max;
      let i = 0,
        s = 0;
      for (let p = 0; p < 3; p++) {
        const d = r[p].point.getComponent(p) - n[p].point.getComponent(p);
        d > i && ((i = d), (s = p));
      }
      const a = n[s],
        o = r[s];
      let l, u;
      ((i = 0), Ly.set(a.point, o.point));
      for (let p = 0, d = this.vertices.length; p < d; p++) {
        const c = e[p];
        if (c !== a && c !== o) {
          Ly.closestPointToPoint(c.point, !0, Iy);
          const h = Iy.distanceToSquared(c.point);
          h > i && ((i = h), (l = c));
        }
      }
      ((i = -1), h1.setFromCoplanarPoints(a.point, o.point, l.point));
      for (let p = 0, d = this.vertices.length; p < d; p++) {
        const c = e[p];
        if (c !== a && c !== o && c !== l) {
          const h = Math.abs(h1.distanceToPoint(c.point));
          h > i && ((i = h), (u = c));
        }
      }
      const f = [];
      if (h1.distanceToPoint(u.point) < 0) {
        f.push(Pa.create(a, o, l), Pa.create(u, o, a), Pa.create(u, l, o), Pa.create(u, a, l));
        for (let p = 0; p < 3; p++) {
          const d = (p + 1) % 3;
          (f[p + 1].getEdge(2).setTwin(f[0].getEdge(d)), f[p + 1].getEdge(1).setTwin(f[d + 1].getEdge(0)));
        }
      } else {
        f.push(Pa.create(a, l, o), Pa.create(u, a, o), Pa.create(u, o, l), Pa.create(u, l, a));
        for (let p = 0; p < 3; p++) {
          const d = (p + 1) % 3;
          (f[p + 1].getEdge(2).setTwin(f[0].getEdge((3 - p) % 3)), f[p + 1].getEdge(0).setTwin(f[d + 1].getEdge(1)));
        }
      }
      for (let p = 0; p < 4; p++) this.faces.push(f[p]);
      for (let p = 0, d = e.length; p < d; p++) {
        const c = e[p];
        if (c !== a && c !== o && c !== l && c !== u) {
          i = this.tolerance;
          let h = null;
          for (let g = 0; g < 4; g++) {
            const b = this.faces[g].distanceToPoint(c.point);
            b > i && ((i = b), (h = this.faces[g]));
          }
          h !== null && this._addVertexToFace(c, h);
        }
      }
      return this;
    }
    _reindexFaces() {
      const e = [];
      for (let t = 0; t < this.faces.length; t++) {
        const n = this.faces[t];
        n.mark === ih && e.push(n);
      }
      return ((this.faces = e), this);
    }
    _nextVertexToAdd() {
      if (this.assigned.isEmpty() === !1) {
        let e,
          t = 0;
        const n = this.assigned.first().face;
        let r = n.outside;
        do {
          const i = n.distanceToPoint(r.point);
          (i > t && ((t = i), (e = r)), (r = r.next));
        } while (r !== null && r.face === n);
        return e;
      }
    }
    _computeHorizon(e, t, n, r) {
      (this._deleteFaceVertices(n), (n.mark = WI));
      let i;
      t === null ? (i = t = n.getEdge(0)) : (i = t.next);
      do {
        const s = i.twin,
          a = s.face;
        (a.mark === ih && (a.distanceToPoint(e) > this.tolerance ? this._computeHorizon(e, s, a, r) : r.push(i)), (i = i.next));
      } while (i !== t);
      return this;
    }
    _addAdjoiningFace(e, t) {
      const n = Pa.create(e, t.tail(), t.head());
      return (this.faces.push(n), n.getEdge(-1).setTwin(t.twin), n.getEdge(0));
    }
    _addNewFaces(e, t) {
      this.newFaces = [];
      let n = null,
        r = null;
      for (let i = 0; i < t.length; i++) {
        const s = t[i],
          a = this._addAdjoiningFace(e, s);
        (n === null ? (n = a) : a.next.setTwin(r), this.newFaces.push(a.face), (r = a));
      }
      return (n.next.setTwin(r), this);
    }
    _addVertexToHull(e) {
      const t = [];
      return (
        this.unassigned.clear(),
        this._removeVertexFromFace(e, e.face),
        this._computeHorizon(e.point, null, e.face, t),
        this._addNewFaces(e, t),
        this._resolveUnassignedPoints(this.newFaces),
        this
      );
    }
    _cleanup() {
      return (this.assigned.clear(), this.unassigned.clear(), (this.newFaces = []), this);
    }
    _compute() {
      let e;
      for (this._computeInitialHull(); (e = this._nextVertexToAdd()) !== void 0;) this._addVertexToHull(e);
      return (this._reindexFaces(), this._cleanup(), this);
    }
  },
  Pa = class GS {
    constructor() {
      ((this.normal = new Ne()),
        (this.midpoint = new Ne()),
        (this.area = 0),
        (this.constant = 0),
        (this.outside = null),
        (this.mark = ih),
        (this.edge = null));
    }
    static create(t, n, r) {
      const i = new GS(),
        s = new m1(t, i),
        a = new m1(n, i),
        o = new m1(r, i);
      return ((s.next = o.prev = a), (a.next = s.prev = o), (o.next = a.prev = s), (i.edge = s), i.compute());
    }
    getEdge(t) {
      let n = this.edge;
      for (; t > 0;) ((n = n.next), t--);
      for (; t < 0;) ((n = n.prev), t++);
      return n;
    }
    compute() {
      const t = this.edge.tail(),
        n = this.edge.head(),
        r = this.edge.next.head();
      return (
        sh.set(t.point, n.point, r.point),
        sh.getNormal(this.normal),
        sh.getMidpoint(this.midpoint),
        (this.area = sh.getArea()),
        (this.constant = this.normal.dot(this.midpoint)),
        this
      );
    }
    distanceToPoint(t) {
      return this.normal.dot(t) - this.constant;
    }
  },
  m1 = class {
    constructor(e, t) {
      ((this.vertex = e), (this.prev = null), (this.next = null), (this.twin = null), (this.face = t));
    }
    head() {
      return this.vertex;
    }
    tail() {
      return this.prev ? this.prev.vertex : null;
    }
    length() {
      const e = this.head(),
        t = this.tail();
      return t !== null ? t.point.distanceTo(e.point) : -1;
    }
    lengthSquared() {
      const e = this.head(),
        t = this.tail();
      return t !== null ? t.point.distanceToSquared(e.point) : -1;
    }
    setTwin(e) {
      return ((this.twin = e), (e.twin = this), this);
    }
  },
  ZI = class {
    constructor(e) {
      ((this.point = e), (this.prev = null), (this.next = null), (this.face = null));
    }
  },
  Dy = class {
    constructor() {
      ((this.head = null), (this.tail = null));
    }
    first() {
      return this.head;
    }
    last() {
      return this.tail;
    }
    clear() {
      return ((this.head = this.tail = null), this);
    }
    insertBefore(e, t) {
      return ((t.prev = e.prev), (t.next = e), t.prev === null ? (this.head = t) : (t.prev.next = t), (e.prev = t), this);
    }
    insertAfter(e, t) {
      return ((t.prev = e), (t.next = e.next), t.next === null ? (this.tail = t) : (t.next.prev = t), (e.next = t), this);
    }
    append(e) {
      return (this.head === null ? (this.head = e) : (this.tail.next = e), (e.prev = this.tail), (e.next = null), (this.tail = e), this);
    }
    appendChain(e) {
      for (this.head === null ? (this.head = e) : (this.tail.next = e), e.prev = this.tail; e.next !== null;) e = e.next;
      return ((this.tail = e), this);
    }
    remove(e) {
      return (e.prev === null ? (this.head = e.next) : (e.prev.next = e.next), e.next === null ? (this.tail = e.prev) : (e.next.prev = e.prev), this);
    }
    removeSubList(e, t) {
      return (e.prev === null ? (this.head = t.next) : (e.prev.next = t.next), t.next === null ? (this.tail = e.prev) : (t.next.prev = e.prev), this);
    }
    isEmpty() {
      return this.head === null;
    }
  },
  yp = class extends Pn {
    constructor(e = []) {
      super();
      const t = [],
        n = [],
        i = new YI().setFromPoints(e).faces;
      for (let s = 0; s < i.length; s++) {
        const a = i[s];
        let o = a.edge;
        do {
          const l = o.head().point;
          (t.push(l.x, l.y, l.z), n.push(a.normal.x, a.normal.y, a.normal.z), (o = o.next));
        } while (o !== a.edge);
      }
      (this.setAttribute("position", new Yt(t, 3)), this.setAttribute("normal", new Yt(n, 3)));
    }
  };
