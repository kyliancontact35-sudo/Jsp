// ─────────────────────────────────────────────────────────────────────────────
// Le créateur de mouvements : décrire en mots, ou régler chaque étape en tirant sur le corps
// ─────────────────────────────────────────────────────────────────────────────
var CREATIONS_CLE = "duel.creations",
  CRE_POIGNEES = ["main_g", "main_d", "bras_g", "bras_d", "pied_g", "pied_d", "cuisse_g", "cuisse_d", "torse", "tete"];
var creationsLues = null;
function lireCreations() {
  if (creationsLues) return creationsLues;
  let l = [];
  try {
    l = JSON.parse(localStorage.getItem(CREATIONS_CLE) ?? "[]");
  } catch {}
  return (creationsLues = (Array.isArray(l) ? l : []).filter((c) => c?.nom).map((c) => ({ ...compoSure(c), texte: String(c.texte ?? "").slice(0, 2000) })).filter((c) => c.etapes.length));
}
function ecrireCreations(l) {
  creationsLues = l;
  try {
    localStorage.setItem(CREATIONS_CLE, JSON.stringify(l));
    return true;
  } catch {
    return false;
  }
}
// Le menu Attaque du duel montre aussi les mouvements inventés
function majCreations(e) {
  const l = lireCreations(),
    boite = ie("creationsDuel"),
    p = e.duel?.actif?.();
  for (const n of document.querySelectorAll(".mesCreations")) n.hidden = !l.length;
  const cle = l.map((c) => c.nom).join("|");
  if (boite.dataset.cle !== cle) {
    boite.dataset.cle = cle;
    boite.replaceChildren(
      ...l.map((c) => {
        const b = Fi("btn", c.nom, () => {
          e.preparation.agir({ cle: "g_creation", label: c.nom, type: "mouvement", suite: [{ id: "composition", params: { compo: compoSure(lireCreations().find((x) => x.nom === c.nom) ?? c) } }] });
          e.majEtat();
        });
        return ((b.type = "button"), b);
      }),
    );
  }
  const prevu = e.preparation?.plan?.action?.suite?.[0];
  [...boite.children].forEach((b, i) => ((b.disabled = !!(p && compoImpossible(l[i], p))), b.classList.toggle("on", prevu?.id === "composition" && prevu.params?.compo?.nom === l[i].nom)));
}
function creerCreateur(e) {
  let ouvert = false,
    c = null,
    k = 0,
    origine = null,
    passe = [],
    enJeu = 0,
    tire = null,
    montre = null,
    change = false;
  const perso = () => e.duel.persos[0],
    etape = () => c.etapes[k] ?? null,
    dire = (id, t, mal = false) => ((ie(id).textContent = t), ie(id).classList.toggle("manque", mal)),
    retenir = () => {
      const s = JSON.stringify({ c, k });
      passe.at(-1) !== s && passe.push(s);
      passe.length > 60 && passe.shift();
      ie("creAnnuler").disabled = false;
      change = true;
    };
  e.creations = lireCreations;
  function lister() {
    const l = lireCreations();
    ie("laboCreationsN").textContent = String(l.length);
    ie("laboCreationsL").replaceChildren(
      ...l.map((x) => {
        const b = Fi("essai", x.nom, () => ouvrir(x));
        return ((b.type = "button"), (b.title = "Ouvrir pour le jouer ou le changer"), b);
      }),
    );
  }
  function ouvrir(x = null) {
    c = x ? JSON.parse(JSON.stringify(x)) : { nom: "", texte: "", face: true, etapes: [{ ...compoEtape(), nom: "En garde", ...compoPose("garde"), d: 0.3 }] };
    ((origine = x?.nom ?? null), (k = 0), (passe = []), (ouvert = true), (enJeu = 0), (tire = null), (change = false));
    ((ie("createur").hidden = false), (ie("labo").dataset.createur = "1"), (ie("creAnnuler").disabled = true), (ie("creSupprimer").hidden = !x));
    ((ie("creNom").value = c.nom), (ie("creTexte").value = c.texte ?? ""));
    (dire("creLu", ""), dire("creMot", "Tire sur ses mains, ses coudes, ses genoux ou sa tête pour régler l'étape choisie."));
    (e.vue.cameras.basculer("orbite"), e.vue.cameras.deFace(place().cap), e.vue.montrerGravite(false), tracer());
  }
  function fermer() {
    if (!ouvert) return;
    ((ouvert = false), (tire = null));
    ((ie("createur").hidden = true), delete ie("labo").dataset.createur);
    (e.vue.presenterPose(null), e.vue.montrerGravite(ie("laboEquilibre").checked), lister());
  }
  // ── La liste des étapes et les réglages ──
  function tracer() {
    ie("creEtapes").replaceChildren(
      ...c.etapes.map((x, i) => {
        const li = qn("li"),
          b = Fi("", "", () => ((k = i), (enJeu = 0), tracer()));
        b.type = "button";
        b.append(qn("b", String(i + 1)), qn("span", x.nom || (x.fiche ? Jr(x.fiche.id).titre : "Pose")), qn("i", x.fiche ? "geste" : Sh(x.d, 2) + " s"));
        (b.classList.toggle("on", i === k), b.setAttribute("aria-pressed", String(i === k)), li.append(b));
        return li;
      }),
    );
    for (const id of ["creJouer", "creEnregistrer"]) ie(id).disabled = !c.etapes.length;
    ie("crePose").disabled = ie("creGeste").disabled = c.etapes.length >= COMPO_MAX;
    regler();
  }
  const ouverts = new Set(["corps"]);
  function groupe(cle, titre, ...dedans) {
    const d = document.createElement("details"),
      g = qn("div", void 0, "creG");
    (d.append(qn("summary", titre), g), g.append(...dedans.flat()), (d.open = ouverts.has(cle)), (d.dataset.cle = cle));
    d.ontoggle = () => (d.open ? ouverts.add(cle) : ouverts.delete(cle));
    return d;
  }
  function curseur(nom, [a, b, label], pas, unite, lire, ecrire) {
    const l = qn("label", label),
      r = qn("input"),
      o = qn("output"),
      id = "cre-" + nom,
      voir = () => (o.textContent = Sh(+r.value, pas < 1 ? (pas < 0.1 ? 2 : 1) : 0) + unite);
    ((l.htmlFor = r.id = id), (r.type = "range"), (r.min = a), (r.max = b), (r.step = pas), (r.value = lire()));
    let commence = false;
    r.oninput = () => {
      (commence || (retenir(), (commence = true)), ecrire(+r.value), voir(), (enJeu = 0));
    };
    r.onchange = () => (commence = false);
    return (voir(), [l, r, o]);
  }
  function choix(label, id, options, val, faire) {
    const l = qn("label", label),
      s = qn("select");
    ((l.htmlFor = s.id = "cre-" + id), s.replaceChildren(...options.map(([v, t]) => new Option(t, v))), (s.value = val), (s.onchange = () => (retenir(), faire(s.value), tracer())));
    return [l, s];
  }
  function coche(label, lire, faire) {
    const l = qn("label", void 0, "case"),
      i = qn("input");
    ((i.type = "checkbox"), (i.checked = lire()), (i.onchange = () => (retenir(), faire(i.checked), tracer())), l.append(i, " " + label));
    return [l];
  }
  function regler() {
    const x = etape(),
      R = ie("creReglages");
    if (!x) return R.replaceChildren();
    const nom = qn("input");
    ((nom.value = x.nom), (nom.maxLength = 60), nom.setAttribute("aria-label", "Nom de l'étape"), (nom.oninput = () => ((x.nom = nom.value), (ie("creEtapes").children[k].querySelector("span").textContent = nom.value || "Pose"))));
    const bouton = (t, f, non = false, titre = "") => {
        const b = Fi("btn", t, () => (retenir(), f(), (enJeu = 0), tracer()));
        return ((b.type = "button"), (b.disabled = non), titre && (b.title = titre), b);
      },
      rang = qn("div", void 0, "rang"),
      echanger = (i, j) => (([c.etapes[i], c.etapes[j]] = [c.etapes[j], c.etapes[i]]), (k = j));
    rang.append(
      bouton("Plus tôt", () => echanger(k, k - 1), k === 0),
      bouton("Plus tard", () => echanger(k, k + 1), k === c.etapes.length - 1),
      bouton("Doubler", () => (c.etapes.splice(k + 1, 0, JSON.parse(JSON.stringify(x))), k++), c.etapes.length >= COMPO_MAX, "Copier cette étape juste après"),
      bouton("Miroir", () => (c.etapes[k] = compoMiroir(x)), false, "Échanger la gauche et la droite"),
      bouton("Retirer", () => (c.etapes.splice(k, 1), (k = Math.max(0, Math.min(k, c.etapes.length - 1)))), c.etapes.length < 2),
    );
    const tete = [qn("h3", "Étape " + (k + 1)), nom, rang];
    if (x.fiche) {
      const F = Jr(x.fiche.id),
        l = [];
      for (const [n, P] of Object.entries(F.params ?? {})) {
        if (P.valeurs) l.push(...choix(jx[n] ?? n, "f" + n, P.valeurs.map((v) => [v, Gx[v] ?? v]), x.fiche.params[n] ?? P.defaut, (v) => (x.fiche.params[n] = v)));
        else if (P.genre === "nombre") l.push(...curseur("f" + n, [P.min, P.max, jx[n] ?? n], P.pas, "", () => x.fiche.params[n] ?? P.defaut ?? P.min, (v) => (x.fiche.params[n] = v)));
      }
      return R.replaceChildren(...tete, qn("p", "Geste de la bibliothèque : " + F.titre + ".", "aide"), ...(l.length ? [groupe("fiche", "Réglages", l)] : []));
    }
    const degres = (genre, cote) =>
      Object.entries(COMPO_REGLAGES[genre]).flatMap(([n, L]) => {
        const lire = () => {
          const o = cote ? x[genre][cote] : x[genre];
          return Math.round(n === "pointe" ? compoPied(o).pointe : (o?.[n] ?? 0));
        };
        return curseur(genre + (cote ?? "") + n, L, 1, "°", lire, (v) => {
          const o = cote ? x[genre][cote] : (x[genre] ??= {});
          o[n] = v;
          n === "pointe" && (o.plat = false);
          if (x.angles) {
            const mots = { bras: ["bras_", "avantbras_", "main_"], jambes: ["cuisse_", "tibia_", "pied_"] }[genre];
            for (const s of mots ? mots.map((z) => z + cote) : genre === "tete" ? ["tete"] : ["ventre", "torse"]) delete x.angles[s];
          }
        });
      });
    R.replaceChildren(
      ...tete,
      groupe(
        "corps",
        "Ce que fait le corps",
        curseur("d", [0.06, 3, "Durée"], 0.01, " s", () => x.d, (v) => ((x.d = v), (ie("creEtapes").children[k].querySelector("i").textContent = Sh(v, 2) + " s"))),
        choix("Partir d'une pose", "pose", [["", "Choisir…"], ...Object.entries(COMPO_POSES_NOMS)], "", (v) => v && (delete x.angles, delete x.tete, Object.assign(x, compoPose(v)))),
        Object.entries(COMPO_CORPS).flatMap(([n, L]) => curseur(n, L, n === "avance" || n === "cote" ? 0.1 : 15, n === "avance" || n === "cote" ? " m" : "°", () => x[n] ?? 0, (v) => (v ? (x[n] = v) : delete x[n]))),
        choix("Frappe avec", "membre", [["", "Rien"], ...Object.entries(COMPO_FRAPPES).map(([v, [t]]) => [v, t])], x.frappe?.membre ?? "", (v) => (v ? (x.frappe = { membre: v, zone: x.frappe?.zone ?? "torse" }) : delete x.frappe)),
        x.frappe ? choix("Vise", "zone", [["tete", "La tête"], ["torse", "Le torse"], ["ventre", "Le ventre"], ["jambe", "La jambe"]], x.frappe.zone, (v) => (x.frappe.zone = v)) : [],
        coche("En l'air pendant cette étape", () => !!x.air, (v) => (v ? (x.air = true) : delete x.air)),
        coche("Dash : si vite qu'il disparaît dans les traits noirs", () => !!x.trait, (v) => (v ? ((x.trait = true), (x.avance ||= 4), (x.d = Math.min(x.d, 0.12))) : delete x.trait)),
        coche("Va jusqu'à l'adversaire", () => !!x.versLui, (v) => (v ? (x.versLui = true) : delete x.versLui)),
        perso().m.sabre ? coche("La lame coupe, si le sabre est en main", () => !!x.tranche, (v) => (v ? (x.tranche = true) : delete x.tranche)) : [],
      ),
      groupe("brasg", "Bras gauche", degres("bras", "g")),
      groupe("brasd", "Bras droit", degres("bras", "d")),
      groupe("jambesg", "Jambe gauche", degres("jambes", "g")),
      groupe("jambesd", "Jambe droite", degres("jambes", "d")),
      groupe("buste", "Buste", degres("buste")),
      groupe("tete", "Tête", degres("tete")),
    );
  }
  // ── Tirer sur le corps ──
  const place = () => {
      const b = perso().m.lire()[0];
      return { ou: [b.p[0], b.p[2]], cap: la(b.r) };
    },
    ecran = e.vue.ecran;
  ecran.addEventListener(
    "pointerdown",
    (o) => {
      if (!ouvert || enJeu || o.button > 0 || !montre) return;
      const nom = e.vue.poignees.sous(o);
      if (!nom) return;
      (o.stopImmediatePropagation(), o.preventDefault(), retenir());
      tire = { nom, plan: e.vue.planFace(vf(montre.corps, Be[nom])), local: montre.local.map((q) => q.slice()), bassin: montre.bassin.slice() };
      ecran.setPointerCapture(o.pointerId);
    },
    { capture: true },
  );
  ecran.addEventListener("pointermove", (o) => {
    if (!tire) return;
    const p = e.vue.pointSur(o, tire.plan);
    p && (tire.local = ib(tire.local, tire.bassin, Be[tire.nom], p));
  });
  const lacher = () => {
    if (!tire) return;
    const x = etape(),
      { genre, cote, reglages, ecart } = compoAjuster(x, tire.nom, tire.local),
      segs = { bras: ["bras_", "avantbras_", "main_"], jambes: ["cuisse_", "tibia_"] }[genre]?.map((s) => s + cote) ?? (genre === "tete" ? ["tete"] : ["ventre", "torse"]);
    cote ? (x[genre][cote] = reglages) : (x[genre] = reglages);
    for (const s of segs) x.angles && delete x.angles[s];
    // une pose que les réglages ne savent pas dire est gardée telle quelle
    if (ecart > 9) {
      x.angles ??= {};
      for (const s of segs) x.angles[s] = cvLog(tire.local[Be[s]]).map((v) => Math.round((v / cvRad) * 10) / 10);
    }
    ouverts.add(genre + (cote ?? ""));
    ((tire = null), tracer());
  };
  (ecran.addEventListener("pointerup", lacher), ecran.addEventListener("pointercancel", lacher));
  // ── Les boutons ──
  function composer(suite) {
    const t = ie("creTexte").value.trim();
    if (!t) return dire("creLu", "Écris d'abord ce qu'il fait, dans l'ordre.", true);
    const r = compoLire(t, suite ? c.etapes : []);
    if (r.etapes.length <= (suite ? c.etapes.length : 0)) return dire("creLu", "Je n'ai reconnu aucun mouvement. Essaie avec le corps : « lève le bras droit », « saute », « tourne ».", true);
    retenir();
    const avant = suite ? c.etapes.length : 0;
    ((c.etapes = compoSure({ etapes: r.etapes }).etapes), (c.texte = suite ? ((c.texte ?? "") + "\n" + t).trim() : t), (k = avant), (enJeu = 0));
    dire("creLu", r.non.length ? "Pas compris : " + r.non.join(" ; ") + "." : c.etapes.length + " étapes. Choisis-en une pour la retoucher.", !!r.non.length);
    tracer();
    return true;
  }
  ie("creDire").onsubmit = (o) => {
    (o.preventDefault(), composer(false) && jouer());
  };
  ie("creSuite").onclick = () => composer(true);
  ie("crePose").onclick = () => {
    retenir();
    const x = etape(),
      n = x && !x.fiche ? JSON.parse(JSON.stringify(x)) : compoEtape();
    for (const z of [...Object.keys(COMPO_CORPS), "air", "trait", "tranche", "frappe", "versLui"]) delete n[z];
    (c.etapes.splice(k + 1, 0, { ...n, nom: "Pose", d: 0.35 }), (k = Math.min(k + 1, c.etapes.length - 1)), (enJeu = 0), tracer());
  };
  const G = ie("creGeste");
  G.append(new Option("+ Un geste de la bibliothèque…", ""));
  for (const f of PE()) {
    const l = f.fiches.filter((x) => COMPO_FAMILLES.includes(x.famille) || ["dash_ombre", "concentrer", "relacher"].includes(x.id));
    if (!l.length) continue;
    const g = document.createElement("optgroup");
    ((g.label = f.titre), g.append(...l.map((x) => new Option(x.titre, x.id))), G.append(g));
  }
  G.onchange = () => {
    const F = Jr(G.value);
    G.value = "";
    if (!F) return;
    (retenir(), c.etapes.splice(k + 1, 0, { nom: F.titre, fiche: { id: F.id, params: {} } }), k++, (c.etapes = compoSure(c).etapes), (enJeu = 0), tracer());
  };
  function jouer() {
    const s = compoSure({ ...c, nom: ie("creNom").value }),
      non = compoImpossible(s, perso());
    if (non) return dire("creMot", non[0].toUpperCase() + non.slice(1) + ".", true);
    ((enJeu = 1), (tire = null), e.vue.presenterPose(null), dire("creMot", ""));
    e.labo.jouer([[{ id: "composition", params: { compo: s }, dire: ["« " + s.nom + " »"] }]]) || ((enJeu = 0), dire("creMot", "Il ne peut pas le jouer maintenant.", true));
  }
  ie("creJouer").onclick = jouer;
  ie("creAnnuler").onclick = () => {
    const s = passe.pop();
    if (!s) return;
    (({ c, k } = JSON.parse(s)), (enJeu = 0), (ie("creAnnuler").disabled = !passe.length), tracer());
  };
  ie("creEnregistrer").onclick = () => {
    const nom = ie("creNom").value.trim();
    if (!nom) return (ie("creNom").focus(), dire("creMot", "Donne-lui d'abord un nom.", true));
    const l = lireCreations().slice(),
      s = { ...compoSure({ ...c, nom }), texte: c.texte ?? "" },
      i = l.findIndex((x) => x.nom === origine),
      pris = l.findIndex((x, j) => j !== i && x.nom.toLowerCase() === s.nom.toLowerCase());
    if (pris >= 0) return dire("creMot", "Tu as déjà un mouvement de ce nom.", true);
    i >= 0 ? (l[i] = s) : l.push(s);
    const ok = ecrireCreations(l);
    ((origine = s.nom), (change = false), (ie("creSupprimer").hidden = false), lister());
    dire("creMot", ok ? "Enregistré. En duel : menu Attaque, « Mes créations », ou écris son nom." : "Gardé jusqu'à ce que tu fermes la page : ce navigateur refuse d'enregistrer.", !ok);
  };
  let sur = 0;
  ie("creSupprimer").onclick = () => {
    if (performance.now() - sur > 4000) return ((sur = performance.now()), dire("creMot", "Appuie encore une fois pour supprimer « " + origine + " ».", true));
    (ecrireCreations(lireCreations().filter((x) => x.nom !== origine)), fermer());
  };
  ie("creFermer").onclick = () => {
    if (change && performance.now() - sur > 4000) return ((sur = performance.now()), dire("creMot", "Pas encore enregistré. Appuie encore sur Fermer pour quitter sans garder.", true));
    fermer();
  };
  ie("laboCreer").onclick = () => ouvrir();
  lister();
  return {
    get ouvert() {
      return ouvert;
    },
    ouvrir,
    fermer,
    lister,
    // à chaque image : montrer la pose, ou suivre l'étape qui se joue
    image() {
      if (!ouvert) return;
      const g = perso().m.guide;
      if (enJeu) {
        const r = g?.id === "composition" ? g.P.etapes[Math.max(0, g.vus)]?.rang : void 0;
        [...ie("creEtapes").children].forEach((li, i) => li.firstChild.classList.toggle("joue", i === r));
        enJeu = perso().m.menee || g ? 1 : enJeu + 1;
        if (enJeu > 75) enJeu = 0;
        return;
      }
      const x = etape(),
        { ou, cap } = place();
      if (!x || x.fiche) return ((montre = null), e.vue.presenterPose(null));
      montre = compoCorps(x, ou, cap, (a, b) => perso().m.K.sol(a, b), tire ? tire.local : void 0);
      tire && (montre.local = tire.local);
      e.vue.presenterPose(montre.corps, 1 / 60);
      e.vue.poignees.montrer(Object.fromEntries(CRE_POIGNEES.map((n) => [n, vf(montre.corps, Be[n])])), tire?.nom);
    },
  };
}
