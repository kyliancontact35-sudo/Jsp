function KN(e) {
  const t = { element: null, forme: "projectile", nom: "" },
    n = () => +ie("puissance").value,
    r = (a) => {
      (Object.assign(t, { nom: "" }, a), i());
    };
  function i() {
    if (!e.pret) return;
    const a = e.duel.actif(),
      o = vi[a.nom] || [];
    (t.de !== a.nom && Object.assign(t, { de: a.nom, nom: "" }),
      o.includes(t.element) || (t.element = o[0]),
      (ie("elements").innerHTML = ""),
      (ie("formes").innerHTML = ""),
      (ie("grimoire").innerHTML = ""));
    for (const [l, u] of Object.entries(Xi)) {
      if (!o.includes(l)) continue;
      const f = Fi("btn el" + (l === t.element ? " on" : ""), u.label, () => r({ element: l }));
      (f.style.setProperty("--c", u.couleur), ie("elements").append(f));
    }
    for (const [l, u] of Object.entries(Bo)) ie("formes").append(Fi("btn" + (l === t.forme ? " on" : ""), u.label, () => r({ forme: l })));
    ie("cout").textContent = Math.round($a(t.forme, n(), a.stats)) + " % de mana (il en a " + Math.round(a.mana) + " %)";
    for (const l of a.grimoire) {
      const u = Fi("btn", l.nom, () => {
        ((ie("puissance").value = l.puissance),
          (ie("puissanceV").textContent = l.puissance),
          r({ element: l.element, forme: l.forme, nom: l.nom }),
          s());
      });
      ((u.title = Xi[l.element].label + ", " + Bo[l.forme].label + ", puissance " + l.puissance), ie("grimoire").append(u));
    }
    ie("grimoireVide").style.display = a.grimoire.length ? "none" : "";
  }
  function s() {
    if (e.pret) {
      if ((e.reagir(), ["bouclier", "onde"].includes(t.forme))) {
        const a = e.duel.actif().m.lire()[0].p;
        ((e.visee = null), e.preparation.viser({ type: "pouvoir", tech: e.techCourante() }, { point: [a[0], a[2]] }), e.majEtat());
        return;
      }
      ((e.visee = { type: "pouvoir", cle: "pouvoir" }), e.majEtat());
    }
  }
  return (
    (ie("puissance").oninput = () => {
      ((ie("puissanceV").textContent = ie("puissance").value), r({}));
    }),
    (ie("viserPouvoir").onclick = s),
    (ie("nommer").onclick = () => {
      const a = ie("nomTech").value.trim();
      if (!e.pret || !a) return;
      const o = e.duel.nommerTechnique(e.duel.actif(), { element: t.element, forme: t.forme, puissance: n(), nom: a });
      ((ie("nomTech").value = ""), r({ nom: o.nom }));
    }),
    (e.techCourante = () => ({ element: t.element, forme: t.forme, puissance: n(), nom: t.nom || "" })),
    { maj: i }
  );
}
var eO = { tete: 0.26, torse: 0.24, ventre: 0.18, bras_g: 0.06, bras_d: 0.06, jambe_g: 0.1, jambe_d: 0.1 },
  vh = 1e3,
  N1 = (e) => Math.round(vh * (1 - Object.entries(eO).reduce((t, [n, r]) => t + (r * Math.min(100, e[n])) / 100, 0))),
  tO = {
    attaque: '<path d="M20 4 9 15M6 12l6 6M9 15l-5 5M20 4l-1 5-8 8"/>',
    defense: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    competence: '<path d="M12 3c1 4 5 5 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-10z"/>',
    objet: '<path d="M9 3h6v4H9zM7 7h10l2 5v9H5v-9zM5 13h14"/>',
    deplacement: '<path d="M4 20c0-8 5-11 14-11M14 4l5 5-5 5"/><circle cx="4" cy="20" r="1.2"/>',
  },
  O1 = [
    ["attaque", "Attaque"],
    ["defense", "Défense"],
    ["competence", "Compétence"],
    ["objet", "Objet"],
    ["deplacement", "Déplacement"],
  ];
function nO(e, { titreArene: t }) {
  const lieu = (_) => (ie("nomArene").textContent = "Arène : " + _);
  lieu(t);
  let n = [];
  function r(_) {
    n = _.map((P, z) => {
      const x = ie("camp-" + z),
        T = (vi[P] || []).map((W) => Xi[W].label.toLowerCase()).join(", "),
        O = e.visages?.[P]?.[z];
      (x.setAttribute("aria-label", P),
        (x.innerHTML = `<img class="portrait" alt=""${O ? ` src="${O}"` : " hidden"}><h2>${P}<small>${T.charAt(0).toUpperCase() + T.slice(1)}</small></h2><div class="barre corps" role="meter" aria-label="État du corps" aria-valuemin="0" aria-valuemax="${vh}"><u></u><b></b></div>
      <div class="barre fine mana" role="meter" aria-label="Mana" aria-valuemin="0" aria-valuemax="100"><u></u><s></s></div><div class="barre fine souffle" role="meter" aria-label="Endurance" aria-valuemin="0" aria-valuemax="100"><u></u><s></s></div><p></p>`));
      const [N, q, k] = x.querySelectorAll(".barre");
      return { vie: N, mana: q, souffle: k, etats: x.querySelector("p"), portrait: x.querySelector(".portrait"), mine: null };
    });
  }
  r(e.noms);
  function i() {
    e.vue.visages.forEach((_, P) => {
      const z = n[P],
        x = e.noms[P],
        T = e.vue.adversaireCache && P === 1 - e.duel.regard ? "neutre" : _;
      if (!z || z.mine === T) return;
      const O = e.mimiques?.[x + P]?.[T];
      O && ((z.mine = T), (z.portrait.src = O), z.portrait.classList.toggle("mal", T === "douleur"));
    });
  }
  function s(_, P, z, x, T) {
    const O = (100 * Math.max(0, P)) / z,
      N = Math.min(O, (100 * x) / z),
      q = _.querySelector("u"),
      k = _.querySelector("s");
    ((q.style.width = O - N + "%"),
      k && ((k.style.width = N + "%"), (k.style[T ? "right" : "left"] = O - N + "%")),
      _.setAttribute("aria-valuenow", Math.round(P)),
      (_.title = _.getAttribute("aria-label") + " : " + Math.round(P) + " / " + z));
  }
  function a(_) {
    const { duel: P } = e;
    P.persos.forEach((z, x) => {
      const T = n[x],
        O = N1(z.zones),
        N = P.monTour && x === P.iActif && _;
      (s(T.vie, O, vh, 0, x), (T.vie.querySelector("b").textContent = O + " / " + vh));
      const q = N && e.essai.etat.bilan,
        k = (V) => (q ? Math.max(0, q[V].avant - q[V].apres) : N ? _[V].cout : 0);
      (s(T.mana, z.mana, 100, k("mana"), x), s(T.souffle, z.endurance, 100, k("endurance"), x));
      const W = [];
      (z.ko > 0 && W.push("K.O. " + In(z.ko) + " s"),
        z.etourdi > 0 && W.push("Étourdi"),
        z.souffle > 0 && W.push("Souffle coupé"),
        z.brulure > 0 && W.push("Brûlé"),
        z.m.debout === !1 && W.push("Au sol"),
        z.epuise ? W.push("À bout de forces") : z.mana <= 0 && W.push("Épuisé"));
      for (const V of Object.keys(ls)) z.zones[V] >= 100 && W.push(ls[V].label + " hors d'usage");
      (z.m.tenu?.autre && W.push("Tient " + e.noms[1 - x]),
        z.m.tenu?.objet && W.push("Tient : " + z.m.tenu.objet.label),
        (T.etats.textContent = W.join(" · ")));
    });
  }
  let o = "";
  const l = (_) => _.replace(/^(la |le |les |l')/, ""),
    u = (_) => "−" + Math.round(Math.max(0, _));
  function f(_) {
    if (((ie("apercu").hidden = !_ || !e.duel.monTour), !_)) {
      o = "";
      return;
    }
    const { bilan: P, erreur: z, calcul: x } = e.essai.etat,
      T = e.noms[1 - e.duel.iActif],
      O = JSON.stringify(_) + !!P + x + z;
    if (O === o) return;
    o = O;
    const N = [["Durée", In(P ? P.fin : _.duree) + " s"]],
      q = (oe, j) => {
        const te = P ? P[j].apres : oe.avant - oe.cout;
        return [
          j === "mana" ? "Mana" : "Endurance",
          u(oe.avant - te) +
            " (" +
            Math.round(oe.avant) +
            " → " +
            Math.max(0, Math.round(te)) +
            ")" +
            (oe.avant - oe.cout < -0.5 ? ", insuffisant" : ""),
          oe.avant - oe.cout < -0.5 ? "alerte" : "",
        ];
      },
      k = P ? P.distance : _.metres;
    if (
      (k > 0.25 && N.push(["Trajet", In(k) + " m" + (_.detours > 0 ? ", " + _.detours + (_.detours > 1 ? " détours" : " détour") : "")]),
      P && P.envol > 0.08 && N.push(["En l'air", "pieds à " + In(P.envol) + " m"]),
      _.detail && N.push([_.etapes.find((oe) => oe.fort)?.nom || "Action", _.detail, "fort"]),
      P)
    ) {
      const oe = P.phases.find((Q) => /Coup|Saisie/.test(Q.nom)),
        j = P.contacts.filter((Q) => Q.avec === T && Q.genre !== "prise"),
        te = oe ? j.filter((Q) => Q.t >= oe.debut - 0.02 && Q.t <= oe.fin + 0.05) : j,
        Z = te[0] || P.contacts.find((Q) => Q.avec === T && Q.genre === "prise"),
        me = [...new Set((te.length ? te : Z ? [Z] : []).filter((Q) => Q.partie !== null).map((Q) => l(os(Q.partie))))].slice(0, 2).join(" puis "),
        B = P.contacts.find((Q) => Q.genre === "prise" && Q.avec !== T),
        Y = P.contacts.find(
          (Q) =>
            Q.genre === "choc" &&
            Q.avec !== T &&
            !/terre|^sol$/.test(Q.avec) &&
            !P.phases.some((se) => se.nom === "Appui" && Q.t > se.debut - 0.2 && Q.t < se.fin + 0.2),
        ),
        H = _.etapes.some((Q) => /Coup$|Saisie/.test(Q.nom)),
        K = P.contacts.some((Q) => Q.genre === "impact");
      (Z
        ? N.push(["Contact", (me ? me + ", " : "") + "à " + In(Z.t) + " s", "fort"])
        : B
          ? N.push(["Contact", B.avec + ", à " + In(B.t) + " s", "fort"])
          : H
            ? N.push(["Contact", "aucun", "alerte"])
            : K && N.push(["Impact", "à " + In(P.contacts.find((Q) => Q.genre === "impact").t) + " s", "fort"]),
        Y && N.push(["Heurte", Y.avec, "alerte"]));
      const ne =
        P.chute !== null
          ? "il tombe à " + In(P.chute) + " s"
          : {
              echouee: "n'aboutit pas",
              interrompue: "interrompu en route",
              impossible: "impossible ici",
              refusee: "impossible dans son état",
              "trop long": "plus de 20 s",
            }[P.resultat];
      ne && N.push(["Attention", ne, "alerte"]);
    } else _.suite && N.push(["Ensuite", _.suite + (_.suite > 1 ? " étapes" : " étape")]);
    (_.mana.cout > 0 && N.push(q(_.mana, "mana")),
      _.endurance.cout >= 0.5 && N.push(q(_.endurance, "endurance")),
      _.paroles && N.push(["Paroles", "« " + (_.paroles.length > 34 ? _.paroles.slice(0, 33) + "…" : _.paroles) + " »"]),
      ie("chiffres").replaceChildren(
        ...N.flatMap(([oe, j, te]) => {
          const Z = document.createElement("dt"),
            me = document.createElement("dd");
          return ((Z.textContent = oe), (me.textContent = j), te && (me.className = te), [Z, me]);
        }),
      ));
    const W = P
        ? P.phases.map((oe) => ({
            nom: oe.nom,
            duree: oe.fin - oe.debut,
            debut: oe.debut,
            fort: !/Marche|Course|Approche|Retour|Freine|Reprend|Appel|Réception|relève/.test(oe.nom),
          }))
        : _.etapes,
      V = P && e.essai.frise();
    (ie("phases").replaceChildren(
      ...W.map((oe, j) => {
        const te = document.createElement("div"),
          Z = document.createElement("i");
        (V
          ? (te.style.cssText = `position:absolute;left:${100 * V[j].x0}%;width:calc(${100 * (V[j].x1 - V[j].x0)}% - 2px)`)
          : te.style.setProperty("--d", oe.duree.toFixed(2)),
          oe.fort && (te.className = "fort"),
          (Z.textContent = j + 1),
          (te.title = oe.nom + ", " + In(oe.duree) + " s"));
        const me = document.createElement("span");
        return ((me.textContent = oe.nom), te.append(Z, me), te);
      }),
      ie("curseur"),
    ),
      ie("lecture").classList.toggle("pret", !!P),
      (ie("essaiLire").disabled = !P),
      (ie("noteEssai").textContent = z
        ? "Fantôme indisponible : ces chiffres sont des estimations."
        : P
          ? P.adversaireImmobile
            ? `Simulé à part. Vrai si ${T} ne bouge pas.`
            : `Simulé à part, en supposant que ${T} continue tout droit.`
          : "Calcul du fantôme…"));
  }
  const p = (_, P, z) => {
      const x = document.createElement("div");
      if (((x.className = "etiquette " + _), (x.hidden = !0), z)) {
        const O = document.createElement("i");
        ((O.textContent = z), x.append(O));
      }
      const T = document.createElement("span");
      return ((T.textContent = P), x.append(T), ie("vue").append(x), { d: x, s: T, i: x.querySelector("i") });
    },
    d = Array.from({ length: 4 }, () => p("but", "", "1")),
    c = p("reel", "Position réelle"),
    h = p("adverse", "Ne voit pas ta prévisualisation"),
    g = p("passe", ""),
    b = p("but", "Arrivée", "1"),
    M = p("but", "", "2");
  function y(_, P, z = 0) {
    const [x, T, O] = P ? e.vue.projeter(P) : [0, 0, !1];
    ((_.d.hidden = !O), O && (_.d.style.transform = `translate(${Math.round(x)}px,${Math.round(T)}px) translate(${z ? z + "px" : "-50%"},-100%)`));
  }
  function m(_) {
    const { duel: P, vue: z } = e,
      x = P.iActif,
      T = z.ecartFantome(),
      O = P.monTour && _ && z.cameras.mode !== "fixe",
      N = (Z) => {
        const [me, B, Y] = z.positionPartie(Z, Be.tete);
        return [me, B + 0.3, Y];
      },
      q = O && e.essai.etat.bilan,
      k = q ? z.essaiCles() : [];
    (y(c, O && (T.arrivee || T.pose || k.length) ? N(x) : null),
      d.forEach((Z, me) => {
        const B = k[me];
        (B && ((Z.i.textContent = B.numero), (Z.s.textContent = B.nom)), y(Z, B && [B.tete[0], B.tete[1] + 0.3, B.tete[2]]));
      }));
    const W = O && !q && T.arrivee ? z.positionArrivee() : null;
    (W && (b.s.textContent = _.etapes[0].nom + ", " + In(_.metres) + " m"), y(b, W && _.metres > 0.15 ? [W[0], W[1] + 1.95, W[2]] : null));
    const V = O && !q && e.preparation.plan.action;
    let oe = null;
    if (V)
      if (V.iCible !== void 0) oe = z.positionPartie(1 - x, V.iCible);
      else if (V.tech?.cible?.perso) oe = z.positionPartie(1 - x, V.tech.cible.i);
      else if (V.objet) oe = e.duel.positionObjet(V.objet);
      else {
        const Z = V.point || V.tech?.cible?.point;
        Z && (oe = [Z[0], e.duel.arene.hauteurSol(...Z) + 0.1, Z[1]]);
      }
    (oe &&
      ((M.i.textContent = 1 + _.etapes.findIndex((Z) => Z.fort)),
      (M.s.textContent = _.detail && !V.tech ? _.detail.charAt(0).toUpperCase() + _.detail.slice(1) : _.detail || "Cible")),
      y(M, oe, 26));
    const j = z.adversaireCache && z.cameras.mode !== "fixe" ? P.vigilance.dernier(P.regard) : null;
    (j && (g.s.textContent = "Vu ici il y a " + In(P.temps - j.t) + " s"), y(g, j && N(1 - P.regard)));
    const te = N(1 - x);
    y(
      h,
      O && !j
        ? [te[0], te[1] + (oe || [W, ...k.map((Z) => Z.tete)].some((Z) => Z && Math.hypot(Z[0] - te[0], Z[2] - te[2]) < 2) ? 0.5 : 0), te[2]]
        : null,
    );
  }
  const S = 1.6;
  function C() {
    const { duel: _, vue: P } = e,
      z = _.place === null || P.cameras.mode === "fixe" ? null : _.vigilance.alerte(_.place),
      x = z?.cap === void 0 ? 9 : _.temps - z.t,
      T = ie("ouie");
    if (((T.hidden = x > S), T.hidden)) return;
    const [O, , N] = P.directionCamera(),
      q = Math.hypot(O, N) || 1,
      k = [Math.sin(z.cap), Math.cos(z.cap)],
      W = (-k[0] * N + k[1] * O) / q,
      V = (k[0] * O + k[1] * N) / q;
    ((T.style.transform = `translate(-50%,-50%) rotate(${((Math.atan2(W, V) * 180) / Math.PI).toFixed(1)}deg)`),
      (T.style.opacity = Math.min(1, 2 * (1 - x / S))),
      (T.title = z.texte));
  }
  let E = "";
  function A() {
    const { duel: _ } = e,
      P = _.moment,
      z = P && _.monTour,
      x = ie("moment");
    if (((x.hidden = !z), z)) {
      const W = P.idees.filter((te) => te.ok).map((te) => te.mot),
        V = P.idees.filter((te) => !te.ok).map((te) => te.mot),
        oe = (te) => (te.length > 1 ? te.slice(0, -1).join(", ") + " ou " + te.at(-1) : te[0]),
        j =
          P.reste === null || !P.idees.length
            ? ""
            : ` Il reste environ ${In(Math.max(0.1, P.reste))} s` +
              (W.length ? ` : de quoi ${oe(W)}.` : ".") +
              (V.length ? ` Trop court pour ${oe(V)}.` : "");
      ((ie("momentQuoi").textContent = P.texte), (ie("momentDetail").textContent = P.detail + j), x.classList.toggle("presse", P.niveau >= 3));
    }
    const T = _.monTour && _.peutLaisser && _.moments.occupe(_.actif());
    ie("laisser").textContent = T ? "Poursuivre mon action" : "Laisser faire";
    const O = _.place !== null,
      N = e.noms[1 - (_.place ?? _.iActif)],
      q = _.monTour ? null : _.peutReagir(),
      k =
        _.monTour || _.issue.fini
          ? ""
          : _.rattrapage != null
            ? "Reprise du combat, " + Math.round(100 * _.rattrapage) + " %"
            : _.attente
              ? "Envoi…"
              : _.fige
                ? `${N} réfléchit. Le temps est figé.`
                : q?.motif === "incapable"
                  ? `${q.texte}, encore ${In(q.dans)} s.`
                  : O
                    ? "Le combat suit son cours. Il s'arrêtera de lui-même dès que tu auras un choix à faire."
                    : "Le combat suit son cours. Il s'arrêtera de lui-même au prochain choix qui compte.";
    k !== E &&
      ((E = k),
      (ie("cours").textContent = k),
      (ie("cours").hidden = !k),
      (ie("texte").placeholder = _.monTour ? "Décris ton action…" : "Prépare ta prochaine phrase"));
  }
  let D = "";
  function v() {
    if (e.duel?.moments?.actif) {
      ((ie("reagir").hidden = !0), A());
      return;
    }
    ((ie("moment").hidden = ie("cours").hidden = !0), (ie("laisser").textContent = "Laisser faire"));
    const { duel: _, pret: P } = e,
      z = ie("reagir");
    if (!_) return;
    const x = e.noms[1 - _.iActif];
    if (_.monTour) {
      ((D = ""), (ie("texte").placeholder = "Décris ton action…"));
      return;
    }
    const T = _.rattrapage ?? null,
      O = _.peutReagir();
    if (_.place !== null && (_.fige || _.attente || O.qui !== _.place || T !== null) && !_.issue.fini) {
      const oe = e.noms[1 - _.place],
        j =
          T !== null
            ? "Reprise du combat, " + Math.round(100 * T) + " %"
            : _.attente === "reagir"
              ? "Tu réagis…"
              : _.attente
                ? "Envoi…"
                : _.fige
                  ? oe + " prépare son action"
                  : "Ton action est en cours",
        te = _.fige && !_.attente ? (_.distant ? "Le temps est figé pour vous deux." : "Le temps est figé.") : "",
        Z = "lui" + j + te;
      Z !== D &&
        ((D = Z),
        (z.disabled = !0),
        (ie("reagirQuoi").textContent = j),
        (ie("reagirPourquoi").textContent = te),
        (ie("reagirPourquoi").hidden = !te),
        (ie("texte").placeholder = _.fige ? "À toi dans un instant" : "Décris ton action dès que tu peux réagir"));
      return;
    }
    const q = P && O.ok,
      k = { tour: "Au tour de " + x, enchaine: e.noms[O.qui] + " enchaîne" }[O.motif] ?? "Réagir avec " + x,
      W =
        O.motif === "libre"
          ? ""
          : O.motif === "incapable"
            ? O.texte + ", encore " + In(O.dans) + " s"
            : O.motif === "fini"
              ? "Le duel est terminé"
              : O.motif === "reflexe"
                ? O.texte + ", le temps de réagir…"
                : O.texte,
      V = q + k + W;
    V !== D &&
      ((D = V),
      (z.disabled = !q),
      (ie("reagirQuoi").textContent = k),
      (ie("reagirPourquoi").textContent = W),
      (ie("reagirPourquoi").hidden = !W),
      (ie("texte").placeholder = q ? "Écrire fige l'action : " + e.noms[O.qui] + " réagit" : x + " ne peut pas encore agir"));
  }
  let L = null;
  for (const [_, [P, z]] of O1.entries()) {
    const x = document.createElement("button");
    ((x.id = "menu-" + P),
      (x.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${tO[P]}</svg><span>${z}</span><kbd>${_ + 1}</kbd>`),
      x.setAttribute("aria-expanded", "false"),
      (x.title = z),
      (x.onclick = () => w(P)),
      ie("menu").append(x));
  }
  function w(_, P = !0) {
    !e.pret ||
      !e.duel.monTour ||
      ((L = P && L === _ ? null : _),
      L === "deplacement" ? (e.visee = { type: "marche", cle: "marche" }) : e.visee?.type === "marche" && (e.visee = null),
      e.majEtat());
  }
  function R() {
    (e.duel && !e.duel.monTour && (L = null), (ie("volet").hidden = !L));
    for (const _ of document.querySelectorAll("[data-volet]")) _.hidden = _.dataset.volet !== L;
    for (const [_] of O1) {
      const P = ie("menu-" + _);
      (P.classList.toggle("on", L === _), P.setAttribute("aria-expanded", String(L === _)), (P.disabled = !e.pret || !e.duel.monTour));
    }
    e.vue.montrerPoignees(
      ie("poigneesToujours").checked || L === "defense",
      ie("poigneesToujours").checked || L === "deplacement" || !!e.preparation?.plan?.dest,
    );
  }
  const I = (_ = ie("tiroir").hidden) => {
    ((ie("tiroir").hidden = !_), _ && ie("fermerOutils").focus({ preventScroll: !0 }));
  };
  return (
    (ie("ouvrirOutils").onclick = () => I()),
    (ie("fermerOutils").onclick = () => I(!1)),
    (ie("boutonCamera").onclick = () => {
      (e.vue.cameras.basculer(), e.majEtat());
    }),
    (e.voirVisage = () => {
      const _ = e.vue.cameras;
      if (_.mode === "libre") _.basculer();
      const P = e.duel?.iActif ?? 0;
      (_.grosPlan(_.visage === null ? P : _.visage === P ? 1 - P : null), e.majEtat());
      for (const z of ["boutonVisage", "laboVisage"]) ie(z).classList.toggle("on", _.visage !== null);
    }),
    (ie("boutonVisage").onclick = ie("laboVisage").onclick = () => e.voirVisage()),
    (ie("formesPhysiques").onchange = () => e.vue.montrerFormes(ie("formesPhysiques").checked)),
    (ie("poigneesToujours").onchange = () => e.majEtat()),
    (ie("graviteVisible").onchange = () => e.vue.montrerGravite(ie("graviteVisible").checked)),
    (ie("pausesAuto").onchange = () => e.duel?.pauses.regler(ie("pausesAuto").checked)),
    (ie("toutMontrer").onchange = () => e.vue.toutMontrer(ie("toutMontrer").checked)),
    addEventListener("click", (_) => {
      _.detail > 0 && _.target.closest?.("button")?.blur();
    }),
    {
      equiper: r,
      lieu,
      menu: w,
      majMenu: R,
      tiroir: I,
      get tiroirOuvert() {
        return !ie("tiroir").hidden;
      },
      get menuOuvert() {
        return L;
      },
      fermerMenu() {
        L = null;
      },
      image(_) {
        const P = e.duel.monTour ? e.preparation.apercu() : null,
          z = e.duel.monTour && e.duel.peutLaisser,
          x =
            P || !e.duel.monTour
              ? "Valider "
              : z
                ? e.duel.moments?.actif && e.duel.moments.occupe(e.duel.actif())
                  ? "Poursuivre "
                  : "Laisser faire "
                : e.duel.pauses.actif()
                  ? "Attendre "
                  : "Valider ",
          T = ie("jouer").firstChild;
        (T.textContent !== x && (T.textContent = x), (ie("laisser").hidden = !P || !z), e.essai.image(P, _), a(P), f(P), m(P), v(), C(), i());
      },
      reaction: v,
      cacherEtiquettes() {
        ie("ouie").hidden = !0;
        for (const _ of [c, h, g, b, M, ...d]) _.d.hidden = !0;
      },
    }
  );
}
function U1(e, t) {
  const n = e.persos[t],
    r = e.persos[1 - t],
    i = e.vigilance,
    s = !i.actif || i.voit(t),
    a = n.m.lire(),
    o = e.corpsConnu(t),
    l = a[0].p,
    u = o[0].p,
    f = Math.hypot(u[0] - l[0], u[2] - l[2]),
    p = U.tourner(a[0].r, [0, 0, 1]),
    d = Math.hypot(p[0], p[2]) || 1,
    c = f < 0.05 ? 1 : ((u[0] - l[0]) * p[0] + (u[2] - l[2]) * p[2]) / (d * f),
    h = e.moment ?? (i.actif ? i.alerte(t) : null),
    g = e.persos.map((m) => m.m.tenu?.objet).filter(Boolean),
    b = (m) => (e.connaissance?.actif ? e.connaissance.objet(t, m) : null),
    M = e.objetsDecor
      .filter((m) => !g.includes(m) && m.masse <= 20 && !b(m)?.perdu)
      .map((m) => {
        const S = b(m)?.p ?? e.positionObjet(m);
        return { type: m.type, d: Math.hypot(S[0] - l[0], S[2] - l[2]) };
      })
      .filter((m) => m.d < 2.5)
      .sort((m, S) => m.d - S.d),
    y = (m) => Math.max(...m.map((S) => n.zones[S] ?? 0));
  return {
    d: f,
    face: c,
    voit: s,
    stats: n.stats,
    sabre: n.m.sabre?.etat ?? null,
    mural: !!n.m.mural,
    concentre: !!n.m.concentre,
    creations: e.creations?.() ?? null,
    perso: n,
    endurance: n.endurance,
    mana: n.mana,
    dons: vi[n.nom] || [],
    peutPayer: (m, S) => $a(m, S, n.stats) <= n.mana,
    reaction: !!e.peutLaisser,
    alerte: h?.texte ?? null,
    tient: n.m.tenu?.autre === r.m,
    porte: n.m.tenu?.objet ?? null,
    tenu: r.m.tenu?.autre === n.m,
    objet: M[0]?.type ?? null,
    blesse: y(["tete", "torse", "ventre"]),
    jambes: y(["jambe_g", "jambe_d"]),
    auSol: !n.m.debout,
    arsenal: !!e.pouvoirs?.cadence,
    detail: h?.moment?.detail ?? h?.detail ?? null,
    luiKO: s && r.ko > 0,
    luiSonne: s && (r.etourdi > 0 || r.souffle > 0),
    luiBas: s && o[Be.tete].p[1] < 0.9,
  };
}
var rO = {
    feu: [
      ["Je lance une boule de feu sur lui", "projectile", 1.4],
      ["Je souffle un torrent de flammes sur lui", "souffle", 1.9],
    ],
    eau: [["Je lance une boule d'eau sur lui", "projectile", 0.5]],
    foudre: [["Je lance un éclair sur lui", "eclair", 1.9]],
    vent: [["Je souffle une rafale de vent sur lui", "souffle", 0.45]],
    terre: [
      ["Je fais surgir des pics de pierre sous ses pieds", "pics", 1.3],
      ["Je lance une boule de terre sur lui", "projectile", 0.8],
    ],
  },
  gh = { caisse: "la caisse", tonneau: "le tonneau", rocher: "le rocher", baton: "le bâton", bâton: "le bâton", brique: "la brique" },
  F1 = { feu: "de feu", eau: "d'eau", terre: "de terre", vent: "de vent", foudre: "de foudre" };
function iO(e, t, { corps: n, elan: r, contact: i, proche: s }) {
  const a = e.dons[0],
    o = a && e.peutPayer("bouclier", 3) ? "Je dresse un bouclier " + F1[a] : null,
    l = e.detail ?? "";
  if (e.reaction && e.alerte) {
    /énergie|sort/.test(e.alerte)
      ? (o && t("garde", 2.2, o),
        t("esquive", 1.6, "Je fais un dash à gauche", "Je fais un dash à droite"),
        /ras du sol/.test(l) && t("esquive", 4, "Je saute"))
      : /armer un coup/.test(e.alerte) && (t("esquive", 1.4, "Je fais un dash en arrière"), t("garde", 1, "Je dévie son coup"));
    return;
  }
  i && !e.tient
    ? (t(
        "poing",
        1.3 * n * r,
        "Je lui donne un crochet du droit à la tête",
        "Je lui mets un uppercut au menton",
        "Je lui donne un crochet du gauche à la tête",
      ),
      e.jambes < 60 && t("pied", 1.2 * n * r, "Je lui donne un coup de pied circulaire dans la jambe"),
      t("pousser", 0.7 * n, "Je le pousse des deux mains"),
      t("distance", 0.6, "Je fais un dash en arrière"),
      a && e.peutPayer("onde", 3) && t("sort", 0.12 * e.stats.mana, "Je libère une onde de choc " + F1[a]))
    : s && a && e.peutPayer("orbe", 3) && t("sort", 0.12 * e.stats.mana, "Je lance une orbe lente " + F1[a] + " sur lui");
}
function z1(e) {
  const t = [],
    n = (f, p, ...d) => d.forEach((c, h) => p > 0 && t.push({ t: c, p: p * (1 - 0.12 * h), g: f })),
    { stats: r } = e,
    i = e.endurance < 15,
    s = Math.min(1, e.endurance / 70),
    a = e.d < 1.35,
    o = e.d < 4;
  if (
    (e.luiKO && n("attendre", 0.5, "J'attends"),
    e.tient && n("projeter", 3 + r.force * 0.4, "Je le projette à gauche", "Je le projette à droite", "Je le projette derrière moi"),
    e.porte && n("lancer", 4, "Je lui lance " + (gh[e.porte.type] ?? "ce que je tiens") + " à la tête"),
    e.reaction &&
      e.alerte &&
      (/armer un coup|le projeter/.test(e.alerte)
        ? (n("esquive", 1.5 + r.reflexes * 0.35, "J'esquive en arrière", "J'esquive sur la gauche", "J'esquive sur la droite"),
          n("garde", 2.2, "Je me mets en garde haute"),
          n("esquive", 0.8, "Je me baisse"),
          e.jambes < 50 && n("esquive", 0.5 + r.reflexes * 0.12, "Je fais un salto arrière"),
          e.mana > 30 && n("esquive", 0.4 + r.reflexes * 0.1, "Je disparais et je réapparais derrière lui"),
          n("contre", r.reflexes * 0.25, "Je lui donne un coup de pied dans le ventre"))
        : /tendre la main|saisi/.test(e.alerte)
          ? (n("contre", 3, "Je le frappe au visage", "Je lui donne un coup de pied dans le ventre"), n("esquive", 2.5, "J'esquive en arrière"))
          : /énergie|sort|quelque chose|lancer un objet/.test(e.alerte)
            ? (n("esquive", 3, "J'esquive sur la gauche", "J'esquive sur la droite"),
              e.d > 4 && n("cachette", 1.5, "Je me cache derrière un pilier"),
              e.d < 2.5 && n("contre", 3, "Je le frappe au visage"))
            : /courir|avancer|bondir/.test(e.alerte) &&
              (n("esquive", 1.5, "J'esquive sur la gauche", "J'esquive sur la droite"), n("distance", 1, "Je recule de deux mètres"))),
    e.tenu && n("contre", 3.5, "Je le frappe au visage", "Je le frappe dans le ventre"),
    i && (n("attendre", 2, "J'attends"), n("distance", e.d < 3 ? 1.5 : 0.3, "Je recule de deux mètres")),
    !e.voit)
  )
    return (
      n("chercher", 3 * s, "Je cours vers lui"),
      n("chercher", 3.4 - 2 * s, "Je marche vers lui"),
      n("cachette", i ? 1.6 : e.blesse > 40 ? 0.6 : 0.3, "Je me cache derrière un pilier"),
      n("attendre", 0.4, "J'attends"),
      px(t)
    );
  const l = ((r.force + r.dexterite) / 13) * (i ? 0.4 : 1),
    u = e.luiKO || e.luiSonne || e.luiBas ? 2 : 1;
  a
    ? (n("poing", 1.7 * l * u, "Je lui donne un coup de poing au visage", "Je lui donne un coup de poing dans le ventre"),
      n("enchaine", 0.6 * l * u, "Je le frappe au ventre, puis au visage"),
      e.jambes < 60 && n("pied", 4 * l * u, "Je lui donne un coup de pied dans le ventre", "Je lui donne un coup de pied dans les jambes"),
      e.tient ||
        n("saisir", r.force * 0.14 * (i ? 0.3 : 1), "Je le saisis et je le projette à gauche", "Je le saisis et je le projette contre le sol"),
      n("distance", r.force < 5 ? 2 : 0.7, "Je recule de deux mètres", "Je saute en arrière"))
    : o
      ? (n("poing", 2 * l * u * s, "Je cours vers lui et je le frappe au visage"),
        n("poing", 1.2 * l * u * (1.4 - s), "Je m'approche et je le frappe au visage", "Je m'approche et je le frappe au ventre"),
        e.jambes < 60 &&
          (n("pied", 3.4 * l * u * s, "Je cours vers lui et je lui donne un coup de pied dans le ventre"),
          n("pied", 3 * l * u * (1.4 - s), "Je m'approche et je lui donne un coup de pied dans les jambes")),
        n("contourner", r.vitesse * 0.12, "Je passe derrière lui"))
      : (n("poing", 1.4 * l * s, "Je cours vers lui et je le frappe au visage"),
        e.jambes < 60 && n("pied", 1.6 * l * s, "Je cours vers lui et je lui donne un coup de pied dans le ventre"),
        n("approche", 0.5 + 1.2 * (1 - s), "Je m'approche de lui"),
        e.blesse > 45 && n("cachette", i ? 1.6 : 0.5, "Je me cache derrière un pilier"));
  for (const f of e.dons)
    for (const [p, d, c] of rO[f])
      e.peutPayer(d, 3) &&
        !(d === "souffle" && e.d > 4.5) &&
        n("sort", c * r.mana * (a ? 0.18 : o ? 0.28 : 0.42) * (e.mana > 45 ? 1 : 0.7) * (e.arsenal && (e.luiSonne || e.luiKO) ? 0.4 : 1), p);
  return (
    ideesGestes(e, n, { corps: l, elan: u, contact: a, proche: o, souffle: s }),
    e.arsenal && iO(e, n, { corps: l, elan: u, contact: a, proche: o }),
    e.objet &&
      gh[e.objet] &&
      !e.porte &&
      !a &&
      n("objet", 0.4 + r.force * 0.05, `Je ramasse ${gh[e.objet]} et je ${gh[e.objet].startsWith("la ") ? "la" : "le"} lance sur lui`),
    px(t)
  );
}
var px = (e) => e.sort((t, n) => n.p - t.p);
function sO(e, t = 4) {
  const n = new Set(),
    r = [];
  e.voit && n.add("approche");
  for (const i of z1(e)) if (!n.has(i.g) && (n.add(i.g), r.push(i.t), r.length === t)) break;
  return r;
}
var aO = [
    { cle: "poing_d", label: "Poing droit", type: "frappe", membre: "main_d" },
    { cle: "poing_g", label: "Poing gauche", type: "frappe", membre: "main_g" },
    { cle: "pied", label: "Coup de pied", type: "frappe", membre: "pied_d" },
    { cle: "crochet", label: "Crochet", type: "frappe", membre: "main_d", style: "crochet", ou: "coups" },
    { cle: "uppercut", label: "Uppercut", type: "frappe", membre: "main_d", style: "uppercut", ou: "coups" },
    { cle: "circulaire", label: "Pied circulaire", type: "frappe", membre: "pied_d", style: "circulaire", ou: "coups" },
    { cle: "poussee", label: "Pousser", type: "frappe", membre: "main_d", style: "poussee", ou: "coups" },
    { cle: "saisir", label: "Saisir", type: "saisie", membre: "main_d" },
    { cle: "projeter", label: "Projeter", type: "projeter" },
    { cle: "lacher", label: "Lâcher", type: "lacher", direct: !0 },
    { cle: "garde_h", label: "Garde haute", type: "garde", zone: "tete", direct: !0, ou: "gardes" },
    { cle: "garde_b", label: "Garde basse", type: "garde", zone: "torse", direct: !0, ou: "gardes" },
    { cle: "parade", label: "Parer", type: "garde", zone: "parade", direct: !0, ou: "gardes" },
    { cle: "buste_g", label: "Buste à gauche", type: "esquiver", buste: !0, direction: "gauche", direct: !0, ou: "esquives" },
    { cle: "buste_d", label: "Buste à droite", type: "esquiver", buste: !0, direction: "droite", direct: !0, ou: "esquives" },
    { cle: "buste_a", label: "Buste en arrière", type: "esquiver", buste: !0, direction: "arriere", direct: !0, ou: "esquives" },
    { cle: "esq_g", label: "Esquive à gauche", type: "esquiver", direction: "gauche", direct: !0, ou: "esquives" },
    { cle: "esq_d", label: "Esquive à droite", type: "esquiver", direction: "droite", direct: !0, ou: "esquives" },
    { cle: "esq_a", label: "Esquive en arrière", type: "esquiver", direction: "arriere", direct: !0, ou: "esquives" },
    { cle: "dash_av", label: "Dash vers lui", type: "esquiver", dash: !0, direction: "avant", direct: !0, ou: "dashs" },
    { cle: "dash_g", label: "Dash à gauche", type: "esquiver", dash: !0, direction: "gauche", direct: !0, ou: "dashs" },
    { cle: "dash_d", label: "Dash à droite", type: "esquiver", dash: !0, direction: "droite", direct: !0, ou: "dashs" },
    { cle: "dash_ar", label: "Dash en arrière", type: "esquiver", dash: !0, direction: "arriere", direct: !0, ou: "dashs" },
    { cle: "esq_b", label: "Se baisser", type: "esquiver", direction: "bas", direct: !0, ou: "esquives" },
    { cle: "saut_haut", label: "Sauter sur place", type: "sauter", direct: !0, ou: "sauts" },
    { cle: "saut", label: "Sauter", type: "sauter", ou: "sauts" },
    { cle: "saut_elan", label: "Sauter avec élan", type: "sauter", elan: !0, ou: "sauts" },
    { cle: "saut_appui", label: "Prendre appui et sauter", type: "appui", ou: "sauts" },
    { cle: "ramasser", label: "Ramasser", type: "ramasser", ou: "objets" },
    { cle: "lancer", label: "Lancer l'objet", type: "lancerObjet", ou: "objets" },
    { cle: "sol", label: "Frapper le sol", type: "frapperSol", direct: !0 },
  ],
  oO = {
    marche: () => "Clique au sol où aller",
    sauter: () => "Clique au sol où retomber",
    appui: () => "Clique au pied d'un pilier, d'un mur ou d'un arbre",
    pouvoir: (e) => "Clique ta cible : " + e + " ou le sol",
    projeter: (e) => "Clique au sol où projeter " + e,
    ramasser: () => "Clique l'objet à ramasser",
    lancerObjet: (e) => "Clique " + e + " ou le sol",
    frappe: (e) => "Clique la partie du corps de " + e + " à viser",
    saisie: (e) => "Clique la partie du corps de " + e + " à saisir",
  },
  fx = 13,
  dx = 90;
function lO() {
  const e = ie("journal");
  return (t) => {
    const n = document.createElement("li");
    for (n.textContent = t, e.prepend(n); e.children.length > 10;) e.lastChild.remove();
  };
}
function cO(e, { sauver: t }) {
  const { noter: n } = e,
    r = KN(e);
  ((e.nouveauPlan = () => {
    (e.preparation.nouveau(), (e.visee = null), e.montrerIdees?.(!1));
  }),
    (e.jouer = () => {
      if (!e.pret || !e.duel.monTour) return;
      const { duel: M, preparation: y } = e;
      if (M.peutLaisser && !y.apercu()) {
        e.laisser();
        return;
      }
      const m = M.regles.fin && !M.actif().incapable && y.impossible();
      if (m) {
        (n("Impossible : " + m + ". Change ton action, ou annule-la pour attendre."), e.majEtat());
        const S = ie("ecart");
        (S.classList.remove("refus"), S.offsetWidth, S.classList.add("refus"));
        return;
      }
      (M.actif().incapable ||
        e.recit?.tour(M.actif().nom, y.plan.texte?.replace(/\*/g, "").replace(/\s+/g, " ") || (y.apercu() ? y.resume() : "attend")),
        M.actif().incapable ? M.passer() : M.jouer(y.intention(), y.plan.paroles),
        e.auto?.joue?.(),
        e.majEtat());
    }),
    (e.reagir = () => {
      e.duel?.moments?.actif || (e.pret && e.duel.reagir() && (e.nouveauPlan(), e.majEtat()));
    }),
    (e.laisser = () => {
      e.pret && e.duel.laisser() && (e.auto?.joue?.(), (e.visee = null), e.ecran.fermerMenu(), e.majEtat());
    }),
    (ie("laisser").onclick = e.laisser),
    (ie("jouer").onclick = e.jouer),
    (ie("reagir").onclick = e.reagir),
    (ie("annuler").onclick = () => {
      e.pret && e.duel.monTour && (e.nouveauPlan(), e.ecran.fermerMenu(), e.majEtat(), n("Plan de " + e.duel.actif().nom + " remis comme avant."));
    }),
    (ie("ralenti").oninput = () => {
      ((ie("ralentiV").textContent = ie("ralenti").value + " %"), e.majEtat(), t());
    }),
    (e.vitesse = () => (e.duel?.distant ? e.duel.vitesse : ie("ralenti").value / 100)));
  const i = (M) =>
    ie("qui").replaceChildren(
      ...M.map((y, m) => {
        const S = Fi("btn qui " + Sp[y].css, y, () => {
          e.pret && e.duel.choisirActif(m) && (e.nouveauPlan(), e.majEtat());
        });
        return ((S.id = "qui-" + m), S);
      }),
    );
  i(e.noms);
  const s = 4.5;
  let a = null;
  ((e.pousserDestination = (M, y, m) => {
    if (!e.pret || !e.duel.monTour) return;
    const { preparation: S, duel: C } = e,
      E = C.actif().m.lire()[0].p,
      [A, , D] = e.vue.directionCamera(),
      v = Math.hypot(M, y) || 1,
      L = (s * m) / v;
    ((a ??= (S.plan.dest || [E[0], E[2]]).slice()),
      (a = C.arene.borner(a[0] + (A * M + D * y) * L, a[1] + (D * M - A * y) * L)),
      S.viserDestination(a));
  }),
    (e.destinationPoussee = () => {
      ((a = null), e.pret && e.duel.monTour && e.preparation.plan.dest && e.preparation.destinationChoisie());
    }));
  for (const [M, y] of Object.entries(bf)) {
    const m = Fi("btn", y.label, () => {
      e.pret && (e.reagir(), e.preparation.choisirPose(M));
    });
    ((m.id = "pose-" + M), ie("poses").append(m));
  }
  for (const M of aO) {
    const y = Fi("btn act", M.label, () => {
      e.pret && (e.reagir(), M.direct ? (e.preparation.agir(M), (e.visee = null)) : ((e.visee = M), e.preparation.oublierAction()), e.majEtat());
    });
    ((y.dataset.cle = M.cle), (y.id = "act-" + M.cle), ie(M.ou || "actions").append(y));
  }
  for (const [M, y] of [
    ["marche", "Marcher"],
    ["course", "Courir"],
  ]) {
    const m = Fi("btn", y, () => {
      e.pret && (e.reagir(), e.preparation.choisirAllure(M), e.majEtat());
    });
    ((m.id = "allure-" + M), ie("allures").append(m));
  }
  async function o() {
    const M = ie("texte"),
      y = M.value.trim();
    if (!(!e.pret || !y || ie("envoyer").disabled)) {
      if ((e.reagir(), !e.duel.monTour && !(await l()))) {
        n(
          e.duel.moments?.actif
            ? "Le combat suit son cours : ton texte est gardé, tu l'enverras au prochain arrêt."
            : "Ce n'est pas encore à toi : garde ton texte, tu pourras l'envoyer dès que tu peux réagir.",
        );
        return;
      }
      ((ie("envoyer").disabled = !0), (ie("envoyer").textContent = "Lecture…"));
      try {
        (await e.preparation.lireTexte(e.interprete, y)) && ((M.value = ""), M.blur(), u());
      } finally {
        ((ie("envoyer").disabled = !1), (ie("envoyer").textContent = "Lire"), e.majEtat());
      }
    }
  }
  const l = async () => {
      const { duel: M } = e;
      if (!M.distant || M.attente !== "reagir") return !1;
      for (let y = 0; y < 40 && !M.monTour; y++) await new Promise((m) => setTimeout(m, 50));
      return M === e.duel && M.monTour;
    },
    u = () => {
      const M = ie("texte");
      ((M.style.height = "auto"), (M.style.height = Math.min(120, M.scrollHeight) + "px"));
    },
    f = (M) => {
      const y = M && e.duel?.monTour ? sO(U1(e.duel, e.duel.iActif)) : [];
      (ie("listeIdees").replaceChildren(
        ...y.map((m) =>
          Fi("idee", m, () => {
            ((ie("texte").value = m), f(!1), o());
          }),
        ),
      ),
        (ie("listeIdees").hidden = !y.length),
        ie("idees").setAttribute("aria-expanded", String(!!y.length)));
    };
  ((ie("idees").onclick = () => f(ie("listeIdees").hidden)),
    (e.montrerIdees = f),
    (e.ecrire = (M) => ((ie("texte").value = M), f(!1), o())),
    (ie("envoyer").onclick = o),
    ie("texte").addEventListener("input", u));
  const p = () => {
    if (!e.pret || !e.duel.monTour) return;
    const M = ie("texte");
    (!M.value && e.preparation.plan.texte && (M.value = e.preparation.plan.texte),
      M.focus(),
      M.setSelectionRange(M.value.length, M.value.length),
      u());
  };
  ((ie("modifier").onclick = p),
    ie("texte").addEventListener("keydown", (M) => {
      M.key === "Escape"
        ? (M.preventDefault(), M.stopPropagation(), M.target.blur())
        : M.key === "Enter" &&
          !M.shiftKey &&
          (M.preventDefault(), M.stopPropagation(), M.target.value.trim() ? o() : (M.target.blur(), e.duel?.monTour && e.jouer()));
    }),
    (ie("pousser").onclick = () => {
      if (!e.pret) return;
      const { duel: M } = e,
        y = M.actif().nom,
        [m, , S] = e.vue.directionCamera();
      (M.commande("pousser", { perso: y, partie: Be.torse, impulsion: [m * dx, 0, S * dx] }),
        n(M.fige ? "Poussée sur " + y + " : elle agira quand le temps reprendra." : "Poussée dans le torse de " + y + "."));
    }));
  function d() {
    if (!e.pret) return;
    const { duel: M } = e,
      y = M.actif().nom,
      m = M.actif().m.lire()[Be.torse].p,
      C = e.vue.positionCamera().map((v, L) => v + (m[L] - v) * 0.35);
    C[1] = Math.max(C[1], 0.4);
    const E = m.map((v, L) => v - C[L]),
      A = Math.sqrt(E[0] * E[0] + E[1] * E[1] + E[2] * E[2]),
      D = E.map((v) => v * (1 / (A || 1)) * fx);
    ((D[1] += (9.81 * (A / fx)) / 2),
      M.commande("boule", { depart: C, vitesse: D, rayon: 0.12, masse: 4 }),
      n(M.fige ? "Boule lancée sur " + y + " : elle reste en l'air tant que le temps est figé." : "Boule de 4 kg lancée sur " + y + "."));
  }
  function c() {
    e.pret &&
      (e.duel.commande("relever"),
      e.nouveauPlan(),
      n("Les deux mannequins sont relevés et soignés, à leur place de départ, et le décor est remis en place."));
  }
  ((ie("boule").onclick = d),
    (ie("relever").onclick = c),
    (ie("endu").oninput = () => {
      const M = +ie("endu").value;
      if (((ie("enduV").textContent = M + " %"), !e.pret)) return;
      const y = e.duel.actif();
      (M === 0 && y.endurance > 0 && n("Endurance de " + y.nom + " à 0 : ses muscles lâchent."),
        e.duel.commande("endurance", { perso: y.nom, valeur: M }));
    }),
    addEventListener("keydown", (M) => {
      if (
        M.target.closest?.("textarea") ||
        M.ctrlKey ||
        M.metaKey ||
        M.altKey ||
        (M.target.closest?.("input, select") && M.code !== "Space" && M.code !== "Escape")
      )
        return;
      const y = e.vue.cameras.mode === "libre",
        m = e.duel?.monTour,
        S = /^(?:Digit|Numpad)([1-5])$/.exec(M.code),
        C = e.ecran.tiroirOuvert;
      if (M.code === "Space") (M.preventDefault(), M.repeat || (m ? e.jouer() : e.reagir()));
      else {
        if (M.repeat) return;
        M.key === "Enter"
          ? !M.target.closest?.("button") && m && (M.preventDefault(), e.jouer())
          : M.code === "Escape"
            ? C
              ? e.ecran.tiroir(!1)
              : y
                ? (e.vue.cameras.basculer(), e.majEtat())
                : e.visee || e.ecran.menuOuvert
                  ? ((e.visee = null), e.ecran.fermerMenu(), e.majEtat())
                  : m && ie("annuler").click()
            : S
              ? (M.preventDefault(), e.ecran.menu(O1[S[1] - 1][0]))
              : M.code === "KeyT"
                ? (M.preventDefault(), e.pret && ie("texte").focus())
                : M.code === "KeyE" && !y
                  ? (M.preventDefault(), p())
                  : M.code === "KeyV" && !y
                    ? e.voirVisage()
                  : M.code === "KeyO"
                    ? e.ecran.tiroir()
                    : M.code === "KeyP"
                      ? e.essai.basculer()
                      : M.code === "KeyH"
                        ? e.recit?.basculer()
                        : M.code === "KeyM" || M.key === "m"
                          ? g()
                          : C && !e.duel?.distant && M.code === "KeyB"
                            ? d()
                            : C && !e.duel?.distant && M.code === "KeyR" && c();
      }
    }));
  const h = () => {
      const M = e.sono;
      ((ie("volume").value = Math.round(M.volume * 100)),
        (ie("volumeV").textContent = M.coupe ? "coupé" : Math.round(M.volume * 100) + " %"),
        (ie("sonCoupe").checked = M.coupe),
        (ie("accueilSon").textContent = M.coupe ? "Remettre le son" : "Couper le son"),
        ie("accueilSon").setAttribute("aria-pressed", String(M.coupe)));
    },
    g = (M) => {
      (e.sono.couper(M), h());
    };
  ((ie("volume").oninput = () => {
    (e.sono.regler(ie("volume").value / 100), h());
  }),
    (ie("volume").onchange = () => e.sono.jouer("coup", { force: 0.7 })),
    (ie("sonCoupe").onchange = () => g(ie("sonCoupe").checked)),
    (ie("accueilSon").onclick = () => g()),
    h(),
    (e.majEtat = () => {
      const { duel: M, pret: y, visee: m, preparation: S, noms: C } = e,
        E = M ? M.monTour : !0,
        A = M ? M.iActif : 0,
        D = C[A],
        v = C[1 - A],
        L = M && M.place !== null,
        w = L && M.fige && !E,
        R = e.vue.cameras.mode === "libre";
      ((ie("tourNom").textContent = L && A === M.place ? "Ton tour" : "Tour de " + D),
        (ie("etat").textContent = E
          ? "Préparation, temps figé"
          : w
            ? "Temps figé"
            : "Action en cours, ralenti " + Math.round(100 * e.vitesse()) + " %"),
        (ie("etat").className = E || w ? "fige" : "run"));
      const I = document.createElement("span"),
        _ = E && M?.peutLaisser && !M.moment ? M.vigilance.alerte(A) : null;
      if (E && m) ((I.className = "vise"), (I.textContent = oO[m.type](v)));
      else if (R) I.textContent = "Caméra libre";
      else if (_ && !M.moments?.actif) I.textContent = _.texte;
      else if (E && M?.vigilance.actif && !M.vigilance.voit(A)) {
        const q = M.vigilance.dernier(A);
        I.textContent = D + " ne voit pas " + v + (q ? ", vu il y a " + In(M.temps - q.t) + " s" : "");
      }
      (ie("tour").replaceChildren(...(I.textContent ? [I] : [])),
        (ie("jouer").disabled = ie("annuler").disabled = ie("modifier").disabled = !y || !E),
        (ie("boutons").hidden = !E),
        (ie("idees").disabled = !y || !E),
        E || e.montrerIdees?.(!1),
        (ie("reagir").hidden = E || !!M?.moments?.actif),
        E || (ie("laisser").hidden = !0),
        e.ecran.reaction());
      const P = S?.plan,
        z = P?.texte ? "« " + P.texte.replace(/\*/g, "").replace(/\s+/g, " ") + " »" : "",
        x = document.createElement("b");
      ((x.textContent = E ? "Prévisualisé : " : "En cours : "), (ie("dit").hidden = !z), ie("dit").replaceChildren(x, z));
      const T = E && P?.compris,
        O = E && y && M.regles.fin && !M.actif().incapable && S.impossible(),
        N = E && ((/^pousser : [^;]*$/.test(P?.ecart ?? "") ? "" : P?.ecart) || O);
      ((ie("compris").hidden = !T),
        (ie("compris").textContent = T ? "Compris : " + D + " " + T.replace(/^il /, "") + "." : ""),
        (ie("ecart").hidden = !N),
        (ie("ecart").textContent = N
          ? /compris/.test(N)
            ? "Je n'ai pas compris cette phrase. Dis ce que fait son corps : il court, frappe, saisit, esquive, lance…"
            : (O ? "Impossible. " : "Pas possible tel quel. ") + N.charAt(0).toUpperCase() + N.slice(1) + "."
          : ""),
        C.forEach((q, k) => {
          const W = ie("qui-" + k);
          (W.classList.toggle("on", k === A), (W.disabled = !y || !E));
        }),
        e.vue.montrerFantome(y && E),
        e.ecran.majMenu(),
        majGestes(e),
        majCreations(e),
        r.maj(),
        ie("viserPouvoir").classList.toggle("on", m?.type === "pouvoir"),
        ie("boutonCamera").classList.toggle("on", R));
      for (const q of ["marche", "course"]) ie("allure-" + q).classList.toggle("on", (S?.allure ?? "marche") === q);
      for (const q of document.querySelectorAll("[data-cle]")) q.dataset.cle.startsWith("g_") || q.classList.toggle("on", !!m && q.dataset.cle === m.cle);
      e.vue.ecran.style.cursor = m ? "crosshair" : "";
    }));
  const b = { stabilite: { couple: 160 }, ancre: { force: 1500 }, muscles: { gain: 1 }, protection: { joules: 40 } };
  for (const [M, y] of Object.entries(b))
    ie("energie-" + M).onchange = (m) => {
      if (!e.pret) return;
      const S = e.duel.actif();
      (e.duel.commande("energie", { perso: S.nom, soutien: M, valeur: m.target.checked ? y : null }),
        n(
          S.nom +
            (m.target.checked ? " appelle son énergie : " : " relâche son énergie : ") +
            m.target.closest("label").textContent.trim().toLowerCase() +
            ".",
        ));
    };
  return (
    (e.suivreEndurance = () => {
      const M = e.duel.actif().m.energie?.actifs ?? [];
      for (const m of Object.keys(b)) ie("energie-" + m).checked = M.includes(m);
      if (document.activeElement === ie("endu")) return;
      const y = e.duel.actif().endurance;
      ((ie("endu").value = Math.round(y / 5) * 5), (ie("enduV").textContent = Math.round(y) + " %"));
    }),
    { equiper: i }
  );
}
function uO(e) {
  const { vue: t } = e,
    { ecran: n } = t;
  let r = null,
    i = -1;
  (n.addEventListener(
    "pointerdown",
    (o) => {
      if (!e.pret || !e.duel.monTour || o.button > 0) return;
      const { duel: l, preparation: u } = e,
        f = t.poigneeSous(o) >= 0 && e.visee?.type === "marche" ? null : e.visee;
      if (f) {
        const d = t.cibleSous(o, hA[f.type], 1 - l.iActif);
        if (!d) return;
        if (f.type === "appui") {
          const c = u.appuiPres(d.point);
          (c && (e.visee = { type: "sauter", cle: "saut_appui", appui: c }), o.stopImmediatePropagation(), o.preventDefault(), e.majEtat());
          return;
        }
        (u.viser(f.type === "pouvoir" ? { ...f, tech: e.techCourante() } : f, d),
          o.stopImmediatePropagation(),
          o.preventDefault(),
          f.type !== "marche" && (e.visee = null),
          e.majEtat());
        return;
      }
      const p = t.poigneeSous(o);
      if (!(p < 0)) {
        if ((o.stopImmediatePropagation(), o.preventDefault(), p === Rp)) r = { i: p, plan: t.planSol() };
        else {
          const d = vf(u.fantome(), p);
          ((r = { i: p, plan: p === 0 ? t.planHorizontal(d[1]) : t.planFace(d), ancre: u.ancre() }), t.surligner(p, !0));
        }
        n.setPointerCapture(o.pointerId);
      }
    },
    { capture: !0 },
  ),
    n.addEventListener("pointermove", (o) => {
      if (!r) {
        a(o);
        return;
      }
      const l = t.pointSur(o, r.plan);
      l && (r.i === Rp ? e.preparation.viserDestination([l[0], l[2]]) : e.preparation.ajusterPose(r.ancre, r.i, l));
    }));
  function s() {
    r && (r.i === Rp ? e.preparation.destinationChoisie() : (t.surligner(r.i, !1), e.preparation.poseAjustee(r.i)), (r = null));
  }
  (n.addEventListener("pointerup", s), n.addEventListener("pointercancel", s));
  function a(o) {
    if (!e.duel?.monTour || o.pointerType === "touch") return;
    const l = t.poigneeSous(o);
    l !== i && (t.surligner(i, !1), t.surligner(l, !0), (i = l), (n.style.cursor = l >= 0 ? "grab" : ""));
  }
}
var hx = {
  KeyW: [1, 0, 0],
  ArrowUp: [1, 0, 0],
  KeyS: [-1, 0, 0],
  ArrowDown: [-1, 0, 0],
  KeyA: [0, 1, 0],
  ArrowLeft: [0, 1, 0],
  KeyD: [0, -1, 0],
  ArrowRight: [0, -1, 0],
  KeyE: [0, 0, 1],
  KeyQ: [0, 0, -1],
};
function pO(e) {
  const t = new Set();
  let n = !1;
  const r = (a) => a.target.closest?.("textarea, input, select"),
    i = () =>
      [0, 1, 2].map((a) =>
        Math.max(
          -1,
          Math.min(
            1,
            [...t].reduce((o, l) => o + hx[l][a], 0),
          ),
        ),
      );
  (addEventListener("keydown", (a) => {
    if (((n = a.shiftKey), !(r(a) || a.ctrlKey || a.metaKey || a.altKey))) {
      if (a.code === "KeyC" && !a.repeat && !e.labo?.ouvert) {
        (e.vue.cameras.basculer(), e.majEtat());
        return;
      }
      hx[a.code] && (t.add(a.code), a.code.startsWith("Arrow") && a.preventDefault());
    }
  }),
    addEventListener("keyup", (a) => {
      ((n = a.shiftKey), t.delete(a.code));
    }),
    addEventListener("blur", () => t.clear()));
  let s = !1;
  return {
    avancer(a) {
      const [o, l, u] = i(),
        f = e.vue.cameras.mode === "libre";
      if (e.labo?.ouvert) {
        o || l ? e.labo.diriger(o, l, n) : e.labo.relacher();
        return;
      }
      (e.vue.cameras.bouger(...(f ? [o, l, u] : [0, 0, 0]), n),
        !f && (o || l) ? ((s = !0), e.pousserDestination?.(o, l, a)) : s && ((s = !1), e.destinationPoussee?.()));
    },
  };
}
var fO = qt.length,
  B1 = (e, t, n) => e.map((r, i) => r + (t[i] - r) * n),
  Qi = (e, t, n = 1) => e.map((r, i) => r + t[i] * n),
  mx = (e, t) => Math.hypot(e[0] - t[0], e[2] - t[2]),
  dO = 6,
  hO = 1.4;
function mO(e, { libre: t = () => !0, sol: n = () => 0, demi: r = 20, aspect: i = () => 16 / 9 } = {}) {
  const s = (x) => x * Math.max(1, Math.min(1.7, 1.15 / i())),
    a = (x, T) => Math.tan((s(x) * Math.PI) / 360) * i() * T,
    { debut: o, fin: l } = e.bornes(),
    u = (x, T, O) => {
      const N = (T * fO + O) * 7,
        q = x.fixes;
      return { p: [q[N], q[N + 1], q[N + 2]], r: [q[N + 3], q[N + 4], q[N + 5], q[N + 6]] };
    },
    f = (x, T, O, N = 0.17) => {
      let q = [0, 0, 0];
      for (const k of [-1, -0.5, 0, 0.5, 1]) q = Qi(q, u(e.imageA(x + k * N), T, O).p, 0.2);
      return q;
    },
    p = (x, T) => {
      const O = f(x - 0.15, T, 0),
        N = f(x + 0.15, T, 0),
        q = [(N[0] - O[0]) / 0.3, (N[2] - O[2]) / 0.3],
        k = Math.hypot(...q);
      return { v: k, d: k > 0.2 ? [q[0] / k, 0, q[1] / k] : null };
    },
    d = (x) => {
      const T = f(x, 0, 0),
        O = f(x, 1, 0),
        N = mx(T, O),
        q = N > 0.05 ? [(O[0] - T[0]) / N, 0, (O[2] - T[2]) / N] : [1, 0, 0];
      return { a: T, b: O, D: N, u: q, n: [-q[2], 0, q[0]] };
    },
    c = [];
  for (const x of e.effetsEntre(o - 1, l)) {
    if (x.genre !== "eclat" || !(x.force >= dO)) continue;
    const T = c.at(-1);
    if (T && x.t - T.t < hO) {
      x.force > T.force && x.t - T.t < 0.35 && Object.assign(T, { t: x.t, point: x.point, force: x.force });
      continue;
    }
    c.push({ t: x.t, point: [...x.point], force: x.force });
  }
  const h = [];
  {
    let x = new Set(),
      T = new Set();
    for (let O = o; O <= l; O += 1 / 30) {
      const N = e.imageA(O)?.aspect,
        q = new Set((N?.charges ?? []).map((k) => k.i));
      for (const k of q) x.has(k) || h.push({ t: O, i: k, quoi: "prepare" });
      for (const k of N?.sorts ?? [])
        if (!T.has(k.id)) {
          T.add(k.id);
          const W = h.findLast((V) => V.quoi === "prepare" && O - V.t < 1.2);
          W && h.push({ t: O, i: W.i, quoi: "part" });
        }
      x = q;
    }
  }
  const g = [],
    b = (x, T, O, N = {}) => {
      ((x = Math.max(o, x)), (T = Math.min(l, T)), T - x > 0.12 && g.push({ t0: x, t1: T, genre: O, ...N }));
    };
  for (const x of c) b(x.t - 0.32, x.t + 0.5, "impact", { ...x, instant: x.t });
  for (const x of h) {
    const [T, O, N] = x.quoi === "prepare" ? [x.t, x.t + 0.42, "visage"] : [x.t - 0.06, x.t + 0.85, "epaule"],
      q = g.find((k) => k.t0 < O && k.t1 > T);
    q ? q.genre === "impact" && q.t0 - T > 0.3 && b(T, q.t0, N, { i: x.i }) : b(T, O, N, { i: x.i });
  }
  g.sort((x, T) => x.t0 - T.t0);
  let M = 0,
    y = null;
  const m = [];
  function S(x, T) {
    for (; T - x > 1e-6;) {
      if (T - x < 0.7 && m.length) {
        m.at(-1).t1 = T;
        return;
      }
      const O = T - x,
        N = O < 4.4 ? O : 2.4 + (M % 3) * 0.7,
        q = d(x + N / 2),
        k = [0, 1].map((j) => p(x + N / 2, j).v),
        W = k[0] >= k[1] ? 0 : 1;
      let V = k[W] > 2.1 && q.D > 2 ? "suivi" : ["large", "epaule", "large", "plongee"][M % 4],
        oe = V === "suivi" ? W : M % 2;
      (V === y && V !== "large" && (V = "large"),
        V === "epaule" && q.D < 1.5 && (V = "large"),
        m.push({ t0: x, t1: x + N, genre: V, i: oe }),
        (y = V),
        M++,
        (x += N));
    }
  }
  let C = o;
  for (const x of g) (x.t0 > C && S(C, x.t0), !(x.t1 <= C) && (m.push({ ...x, t0: Math.max(C, x.t0) }), (y = x.genre), (C = x.t1)));
  S(C, l);
  const E = d(o).n[2] >= 0 ? 1 : -1,
    A = (x, T) => (T ? [x[0] * Math.cos(T) + x[2] * Math.sin(T), x[1], x[2] * Math.cos(T) - x[0] * Math.sin(T)] : x),
    D = (x) => (x.axe ??= d(x.genre === "impact" ? x.instant : (x.t0 + x.t1) / 2)),
    v = (x) => {
      if (x.face === void 0) {
        let T = 0,
          O = 0;
        for (let N = 0; N <= 4; N++) {
          const q = U.tourner(u(e.imageA(x.t0 + ((x.t1 - x.t0) * N) / 4), x.i, Be.tete).r, [0, 0, 1]);
          ((T += q[0]), (O += q[2]));
        }
        x.face = Math.atan2(T, O);
      }
      return x.face;
    },
    L = (x) => {
      let T = 0,
        O = 0;
      for (let q = -3; q <= 3; q++) {
        const k = d(x + q * 0.16).u;
        ((T += k[0]), (O += k[2]));
      }
      const N = Math.hypot(T, O) || 1;
      return [T / N, 0, O / N];
    };
  function w(x, T, O, N) {
    const q = D(x),
      k = Math.max(0.3, x.t1 - x.t0),
      W = x.genre === "plongee",
      V = Math.atan(a(42, 1)),
      oe = i(),
      j = (me, B, Y) => {
        const H = (me - x.t0) / k,
          K = d(me),
          ne = (0.2 * Math.sin((H - 0.5) * 1.8) - B) * O,
          Q = Qi(
            B1(K.a, K.b, 0.5),
            A(
              Qi(
                q.n.map((le) => le * O * Math.cos(ne)),
                q.u,
                Math.sin(ne) + (x.i ? 0.2 : -0.2),
              ),
              N,
            ),
            Y - 0.35 * H,
          ),
          se = (le) => Math.atan2(le[0] - Q[0], le[2] - Q[2]),
          he = se(K.a),
          Ee = se(K.b) - he,
          Ae = Math.atan2(Math.sin(Ee), Math.cos(Ee));
        return {
          p: Q,
          Y: K,
          R: Y,
          cap: he + Ae / 2,
          tient: [K.a, K.b].every((le) => Math.abs(Ae) / 2 + Math.atan(0.75 / Math.max(0.5, mx(le, Q))) < V),
        };
      };
    x.regleA !== oe && ((x.regleA = oe), (x.regles = new Map()));
    const te = O + ":" + N;
    let Z = x.regles.get(te);
    if (!Z) {
      const me = [0, 1, 2, 3, 4, 5, 6].map((K) => x.t0 + ((x.t1 - x.t0) * K) / 6),
        B = (K, ne) => me.every((Q) => j(Q, K, ne).tient);
      let Y = Math.max(...me.map((K) => Math.max(4.3, d(K).D * 0.98 + 2.5))) * (W ? 0.92 : 1),
        H = 0;
      if (!B(0, Y)) {
        for (let ne = 0; ne < 5 && !B(1.35, Y); ne++) Y *= 1.15;
        let K = 0;
        if (((H = 1.35), B(1.35, Y)))
          for (let ne = 0; ne < 12; ne++) {
            const Q = (K + H) / 2;
            B(Q, Y) ? (H = Q) : (K = Q);
          }
      }
      x.regles.set(te, (Z = { axial: H, R: Y }));
    }
    return j(T, Z.axial, Z.R);
  }
  function R(x, T, O, N, q = 0) {
    const k = d(T),
      W = O,
      V = (T - x.t0) / Math.max(0.3, x.t1 - x.t0);
    if (x.genre === "impact") {
      const H = D(x),
        K = (x.corps ??= [0, 1]
          .map((le) => f(x.instant, le, 0))
          .sort((le, Pe) => Math.hypot(...le.map((ke, de) => ke - x.point[de])) - Math.hypot(...Pe.map((ke, de) => ke - x.point[de])))[0]),
        ne = Math.hypot(...K.map((le, Pe) => le - x.point[Pe])) || 1,
        Q = Qi(
          x.point,
          K.map((le, Pe) => (le - x.point[Pe]) / ne),
          Math.min(0.3, ne * 0.6),
        ),
        se = n(Q[0], Q[2]) + 0.4,
        he = [Q[0], Math.max(Q[1], se), Q[2]],
        Ee = 2.75 - 0.35 * V + Math.max(0, se - x.point[1]),
        Ae = A(Qi(Qi([0, 0, 0], H.n, W * 0.93), H.u, 0.34), q);
      return { p: Qi([he[0], he[1] + 0.22 + N, he[2]], Ae, Ee + N * 0.4), v: he, fov: 38 };
    }
    if (x.genre === "visage") {
      const H = v(x) + 0.42 * W,
        K = f(T, x.i, Be.tete, 0.14);
      return { p: [K[0] + Math.sin(H) * 1.18, K[1] + 0.02 + N * 0.5, K[2] + Math.cos(H) * 1.18], v: [K[0], K[1] - 0.03, K[2]], fov: 33 };
    }
    const oe = x.i ? k.b : k.a,
      j = x.i ? k.a : k.b;
    if (x.genre === "epaule") {
      const H = L(T),
        K = x.i ? H.map((Q) => -Q) : H,
        ne = Qi(Qi(oe, K, -2.1 - N * 0.3), [-H[2], 0, H[0]], W * 0.78);
      return { p: [ne[0], oe[1] + 0.62 + N * 0.7, ne[2]], v: Qi(B1(oe, j, 0.72), [0, 1, 0], 0.22), fov: 47 };
    }
    if (x.genre === "suivi") {
      const H = (x.sens ??= p(T, x.i).d ?? (x.i ? k.u.map((ne) => -ne) : k.u)),
        K = Qi(Qi(oe, H, 3.3 - 0.5 * V), [-H[2], 0, H[0]], W * 1.25);
      return { p: [K[0], n(K[0], K[2]) + 0.55 + N * 0.8, K[2]], v: [oe[0], oe[1] + 0.05, oe[2]], fov: 44 };
    }
    const { p: te, Y: Z, R: me, cap: B } = w(x, T, W, q),
      Y = B1(Z.a, Z.b, 0.5);
    return {
      p: [te[0], Y[1] + (x.genre === "plongee" ? 3.1 : 0.42) + N, te[2]],
      v: [te[0] + Math.sin(B) * me, Math.min(Y[1], n(Y[0], Y[2]) + 1.6) + 0.02, te[2] + Math.cos(B) * me],
      fov: 42,
    };
  }
  const I = (x) => Math.max(Math.abs(x.p[0]), Math.abs(x.p[2])) < r - 0.4 && x.p[1] > n(x.p[0], x.p[2]) + 0.16;
  function _(x) {
    if (x.choix) return x.choix;
    const T = [x.t0 + 0.02, (x.t0 + x.t1) / 2, x.t1 - 0.02];
    let O = null;
    const N = ["impact", "large", "plongee"].includes(x.genre);
    for (const [q, k] of [
      [0, 0],
      ...(N
        ? [
            [0, 0.5],
            [0, -0.5],
          ]
        : []),
      [0.7, 0],
      ...(N
        ? [
            [0.3, 1],
            [0.3, -1],
          ]
        : []),
      [1.6, 0],
      [3, 0],
    ])
      for (const W of [E, -E]) {
        const V = T.filter((oe) => {
          const j = R(x, oe, W, q, k);
          return (
            I(j) && t(j.v, j.p) && [0, 1].every((te) => ["impact", "visage", "suivi"].includes(x.genre) || t(Qi(f(oe, te, 0), [0, 0.35, 0]), j.p))
          );
        }).length;
        if (V === 3) return (x.choix = [W, q, k]);
        (!O || V > O[3]) && (O = [W, q, k, V]);
      }
    return !O[3] && x.genre === "impact" ? ((x.genre = "large"), _(x)) : (x.choix = O.slice(0, 3));
  }
  const P = (x) => {
      let T = 0,
        O = m.length - 1;
      for (; T < O;) {
        const N = (T + O + 1) >> 1;
        m[N].t0 <= x ? (T = N) : (O = N - 1);
      }
      return m[T];
    },
    z = (x, T) => (x.genre === "impact" ? (T < x.instant - 0.12 ? 0.55 : T < x.instant + 0.3 ? 0.2 : 0.55) : x.genre === "visage" ? 0.75 : 1);
  return {
    plans: m,
    coups: c,
    sorts: h,
    plan(x) {
      x = Math.max(o, Math.min(l, x));
      const T = P(x),
        O = R(T, x, ..._(T));
      return (
        (O.p[0] = Math.max(0.4 - r, Math.min(r - 0.4, O.p[0]))),
        (O.p[2] = Math.max(0.4 - r, Math.min(r - 0.4, O.p[2]))),
        (O.p[1] = Math.max(n(O.p[0], O.p[2]) + 0.2, O.p[1])),
        { ...O, fov: s(O.fov), vitesse: z(T, x), genre: T.genre }
      );
    },
  };
}
function vO(e) {
  const { vue: t, noter: n } = e;
  let r = null,
    i = null;
  const s = () => {
    ie("revLire").textContent = r.lecture ? "⏸" : "▶";
  };
  function a(h) {
    (t.cameras.filmer || (h = !1),
      (r.cinema = h),
      h || t.cameras.filmer?.(null),
      document.body.classList.toggle("cinema", h),
      ie("revCinema").setAttribute("aria-pressed", String(h)));
  }
  function o(h = null) {
    if (!e.pret) return;
    const { enregistreur: g } = e.duel,
      b = g.bornes();
    if (!b || b.images < 2) {
      n("Rien à revoir pour l'instant : jouez d'abord un peu.");
      return;
    }
    (g.suspendre(), (e.pret = !1));
    const M = typeof h == "number" ? Math.max(b.debut, Math.min(b.fin, h)) : b.debut;
    ((r = {
      t: M,
      tPrec: M,
      lecture: !0,
      vitesse: +ie("revVitesse").value,
      debut: b.debut,
      fin: b.fin,
      film: mO(g, { libre: t.cameras.libre, sol: t.sol, demi: t.demi, aspect: () => t.cameras.aspect ?? 16 / 9 }),
    }),
      ie("revCoups").replaceChildren(
        ...r.film.coups.map((y) => {
          const m = document.createElement("i");
          return ((m.style.left = (100 * (y.t - b.debut)) / (b.fin - b.debut) + "%"), y.force > 15 && (m.className = "fort"), m);
        }),
      ),
      (ie("revSuivant").disabled = !r.film.coups.length),
      (ie("revRejouer").hidden = !!e.duel.distant || !e.duel.regles.fin || !e.combats.couperIci(b.fin)),
      t.montrerFantome(!1),
      t.cacherRepere(),
      e.ecran.cacherEtiquettes(),
      t.cacherEssai(),
      (ie("hud").hidden = ie("tiroir").hidden = !0),
      t.relecture.ouvrir(),
      (ie("revTemps").min = b.debut),
      (ie("revTemps").max = b.fin),
      (ie("revTemps").value = M),
      s(),
      (ie("barreRevoir").hidden = !1),
      t.cameras.decaler?.(() => {
        const y = t.ecran.clientHeight;
        return { haut: 0, bas: t.ecran.clientWidth < y ? ie("barreRevoir").getBoundingClientRect().top : y };
      }),
      a(i ?? !!e.duel.regles.fin),
      n("Revoir le combat : " + In(b.fin - b.debut) + " s enregistrées. La partie reprendra là où elle était."));
  }
  function l() {
    r &&
      (a(!1),
      t.cameras.decaler?.(null),
      t.relecture.fermer(),
      (r = null),
      (ie("barreRevoir").hidden = !0),
      (ie("hud").hidden = !1),
      e.labo?.cacher(!1),
      e.duel.enregistreur.reprendre(),
      (e.pret = !0),
      e.majEtat(),
      e.duel.issue.fini && e.fin?.ouvrir());
  }
  function u(h) {
    const { enregistreur: g } = e.duel,
      b = r.cinema ? r.film.plan(r.t) : null;
    b && t.cameras.filmer(b);
    const M = r.vitesse * (b?.vitesse ?? 1);
    r.lecture && ((r.t = Math.min(r.fin, r.t + h * M)), r.t >= r.fin && ((r.lecture = !1), s()));
    const y = g.imageA(r.t);
    if (!y) return;
    const m = r.t > r.tPrec ? g.effetsEntre(r.tPrec, r.t) : [];
    (t.lireEnregistrement(g, y, m, h, r.t),
      e.sono.relire(t.corpsMontres(), r.t, m, M, t.sol),
      (r.tPrec = r.t),
      (ie("revTemps").value = r.t),
      (ie("revT").textContent = In(r.t) + " s"));
  }
  let f = null,
    p = 0;
  const d = () => {
    ((f = null), clearTimeout(p), (ie("revRejouer").textContent = "Rejouer d'ici"), ie("revRejouer").classList.remove("prim"));
  };
  ((ie("revRejouer").onclick = async () => {
    if (!r || e.combats.occupe) return;
    if (f) {
      const g = f;
      (d(), l(), await e.combats.rejouer(g));
      return;
    }
    const h = e.combats.couperIci(r.t);
    h &&
      ((f = h),
      (r.t = r.tPrec = Math.max(r.debut, h.duree)),
      (r.lecture = !1),
      s(),
      (ie("revRejouer").textContent = `Oui, à ${In(h.duree)} s`),
      ie("revRejouer").classList.add("prim"),
      clearTimeout(p),
      (p = setTimeout(d, 6e3)));
  }),
    (ie("revoir").onclick = () => o()),
    (ie("revQuitter").onclick = l),
    (ie("revLire").onclick = () => {
      r && (r.t >= r.fin && (r.t = r.tPrec = r.debut), (r.lecture = !r.lecture), s());
    }),
    (ie("revTemps").oninput = () => {
      r && ((r.t = r.tPrec = +ie("revTemps").value), (r.lecture = !1), s());
    }),
    (ie("revVitesse").onchange = () => {
      r && (r.vitesse = +ie("revVitesse").value);
    }),
    (ie("revCinema").onclick = () => {
      r && a((i = !r.cinema));
    }),
    (ie("revSuivant").onclick = () => {
      if (!r) return;
      const h = r.film.coups.find((g) => g.t > r.t + 1.55) ?? r.film.coups[0];
      h && ((r.t = r.tPrec = Math.max(r.debut, h.t - 1.5)), (r.lecture = !0), s());
    }));
  let c = null;
  return (
    t.ecran.addEventListener("pointerdown", (h) => {
      c = r?.cinema ? [h.clientX, h.clientY] : null;
    }),
    t.ecran.addEventListener("pointermove", (h) => {
      c && r?.cinema && Math.hypot(h.clientX - c[0], h.clientY - c[1]) > 12 && ((c = null), a((i = !1)));
    }),
    {
      get active() {
        return !!r;
      },
      avancer: u,
      ouvrirA: o,
    }
  );
}
