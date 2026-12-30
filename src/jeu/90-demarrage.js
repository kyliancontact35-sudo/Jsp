var dS = ie("vue"),
  Th = self.claude?.hot,
  // le lieu choisi à l'accueil, retenu d'une fois sur l'autre
  Hc = self.areneDemandee || LIEUX.retenu(),
  pl = Hc === "essai" || !!self.sansAccueil,
  og = {
    fin: !0,
    reactions: !0,
    initiative: !0,
    pauses: !0,
    ...(/[?&]energie=non\b/.test(location.search) ? {} : { energie: !0 }),
    ...(/[?&]cadence=non\b/.test(location.search) ? {} : { cadence: !0 }),
    ...(/[?&]moments=non\b/.test(location.search) ? {} : { moments: !0 }),
  },
  hS = matchMedia("(pointer: coarse)").matches,
  mS = Du(Hc),
  Ke = {
    noms: Hf.slice(),
    duel: null,
    preparation: null,
    interprete: null,
    vue: QN(dS, Hf, mS, { densite: hS ? 0.5 : 1 }),
    get arene() {
      return Hc;
    },
    changerLieu(e) {
      ((Hc = LIEUX.retenir(e)), Ke.vue.changerArene(Du(Hc)), Ke.ecran.lieu(Du(Hc).titre));
    },
    noter: null,
    pret: !1,
    moteurPret: !1,
    suspendu: !1,
    visee: null,
    mimiques: {},
    visages: {},
  };
{
  const e = lO();
  Ke.noter = (t) => {
    (e(t), Ke.recit?.noter(t));
  };
}
((Ke.essai = X8(Ke)), (Ke.sono = NF({ camera: Ke.vue.oreille })), (Ke.touches = XU(Ke.vue)));
for (const e of ["pointerdown", "keydown"]) addEventListener(e, Ke.sono.demarrer, { capture: !0 });
Ke.ecran = nO(Ke, { titreArene: mS.titre });
var GF = cO(Ke, { sauver: () => Th?.snapshot(() => ({ ralenti: ie("ralenti").value })) });
uO(Ke);
var qF = pO(Ke),
  vS = SU(Ke),
  Up = vO(Ke),
  Xc = PU(dS, Ke.noms, Ke.vue);
((Ke.parler = Xc.parler),
  (Ke.recit = YU(Ke)),
  (Ke.accueil = OU(Ke, { commencer: (e, t) => ug(e, og, t) })),
  (Ke.fin = kU(Ke, { revanche: () => ug(Ke.noms, og, Ke.auto ? "seul" : "ici"), changer: () => Fp(Ke.noms) })),
  (Ke.combats = _F(Ke, {
    moteur: () => fl,
    installer: (e, t, n, r) => {
      (Ke.accueil.ouvert && Ke.accueil.fermer(),
        Ke.fin.fermer(),
        Ke.lecon.fermer(),
        (Wc = e),
        (Ke.auto = r === "seul" ? lg(e, (e.monde.graine ^ e.monde.nPas) >>> 0) : null),
        zp(Ke.auto ? Vx(e, 0) : e, t, n));
    },
  })));
function lg(e, t, n = Ke.accueil.niveau) {
  return LU(e, 1, { graine: t, niveau: n, essais: Ke.essai.ordinateur });
}
Ke.salon = mF(Ke, {
  moteur: () => fl,
  installer: (e, t, n) => {
    (Up.active && ie("revQuitter").click(), Ke.fin.fermer(), zp(e, t, n));
  },
  revenir: (e) => {
    (Up.active && ie("revQuitter").click(), Ke.fin.fermer(), Fp(e ? e.map((t, n) => t.nom ?? Ke.noms[n]) : Ke.noms));
  },
});
var Wc = null;
((Ke.lecon = wF(Ke, {
  continuer: () => {
    ((Ke.auto = lg(Wc, Wc.monde.graine, "debutant")), Ke.majEtat());
  },
  quitter: () => Fp(Ke.noms),
})),
  (Ke.atelier = eU(Ke, {
    ouvrir(e, t, n) {
      const r = jo(fl, { arene: Hc, noms: e, graine: 2026, regles: Z8(t.energie), noter: Ke.noter, parler: Xc.parler });
      ((Wc = r), (Ke.auto = null), n(r), zp(r, e, null, !0), r.continuer(), Ke.majEtat());
    },
    quitter: () => Fp(Ke.noms),
  })),
  (ie("ouvrirAtelier").onclick = () => {
    !Ke.moteurPret || !Ke.accueil.ouvert || (Ke.accueil.fermer(), Ke.atelier.ouvrir());
  }),
  (Ke.labo = yU(Ke, {
    ouvrir(e) {
      Ke.vue.changerArene(Du("entrainement"));
      const t = jo(fl, { arene: "entrainement", noms: e, graine: 2026, regles: { energie: true }, noter: Ke.noter, parler: Xc.parler });
      ((Wc = t), (Ke.auto = null), zp(t, e, null, !0), t.continuer(), Ke.majEtat());
    },
    revoir: (e) => {
      (Ke.labo.cacher(!0), Up.ouvrirA(e));
    },
    quitter: () => Fp(Ke.noms),
  })),
  (Ke.createur = creerCreateur(Ke)),
  (ie("ouvrirLabo").onclick = () => {
    !Ke.moteurPret || !Ke.accueil.ouvert || (Ke.accueil.fermer(), Ke.labo.ouvrir());
  }));
function Fp(e) {
  (Ke.lecon.fermer(),
    Ke.atelier.fermer(),
    Ke.combats.oublier(),
    (Ke.auto = null),
    Ke.essai.arreter(),
    Ke.vue.montrerFantome(!1),
    Ke.vue.changerArene(Du(Hc)),
    document.body.classList.remove("distant", "solo"),
    Ke.accueil.ouvrir(e));
}
var gS = performance.now(),
  VF = 0,
  $c = 0,
  Ph = !0,
  HF = matchMedia("(prefers-reduced-motion:reduce)").matches,
  cg = Hc === "essai" ? [] : bo.slice();
function bS(e) {
  requestAnimationFrame(bS);
  const t = performance.now(),
    n = Math.min(0.1, (e - gS) / 1e3);
  if (((gS = e), qF.avancer(n), Ke.salon.image(), Ke.accueil.ouvert)) Ke.vue.animerPresentation(n);
  else if (Up.active) Up.avancer(n);
  else if (Ke.pret) {
    let r = 0;
    $c = Math.max(0, $c - n);
    const i = Ke.duel,
      s = [i.fige, i.attente, i.iActif].join(),
      a = i.monde.nPas;
    if ((i.distant || !i.fige) && (!Ke.suspendu || Ke.labo.ouvert) && !Ke.fin.ouvert && !$c) {
      const o = performance.now(),
        l = Ke.suspendu ? Ke.labo.pas() : n * Ke.vitesse(),
        u = l ? i.avancer(l, Ke.vue.memoriser) : 0;
      (vS.physique(performance.now() - o, u), (r = i.fige ? 0 : l), (ie("horloge").textContent = "t = " + i.horloge()));
    }
    (!Ke.suspendu && !Ke.fin.ouvert && Ke.auto?.image(n),
      ([i.fige, i.attente, i.iActif].join() !== s || (i.fige && i.monde.nPas !== a)) &&
        (i.fige && !i.attente && (Ke.nouveauPlan(), Ke.combats.garder()), Ke.majEtat()),
      Ke.vue.lire(n, r));
    for (const o of Ke.vue.coups)
      (Ke.touches.montrer(o), !pl && !HF && o.donnees.impulsion > 6 && ($c = Math.max($c, Math.min(0.13, 0.03 + o.donnees.impulsion / 220))));
    (Ke.touches.animer(n),
      XF(),
      Ke.duel.fige !== Ph && ((Ph = Ke.duel.fige), Ke.sono.jouer(Ph ? "figer" : "repartir", { force: 0.4 })),
      Ke.sono.image(Ke.duel, Ke.vitesse(), !Ke.fin.ouvert),
      Xc.placer(),
      Ke.fin.ouvert || Ke.ecran.image(n),
      ++VF % 6 === 0 && Ke.ecran.tiroirOuvert && TU(Ke.duel.persos),
      Ke.suivreEndurance(),
      Ke.fin.image(n),
      Ke.atelier.image(n),
      Ke.labo.image());
  }
  if (cg.length && (Ke.accueil.ouvert || Ke.pret)) {
    const r = cg.shift();
    (Object.assign(Ke.visages, Ke.vue.portraits([r])), cg.length || (Ke.accueil.montrerVisages(Ke.visages), Ke.ecran.equiper(Ke.noms)));
  } else if (!pl && Ke.pret && Ke.duel.fige) {
    const r = [0, 1].find((i) => !Ke.mimiques[Ke.noms[i] + i]);
    r !== void 0 &&
      (Ke.mimiques[Ke.noms[r] + r] = Ke.vue.portraitsMines(Ke.noms[r], r, [
        ...Kw.filter((i) => i !== "concentre"),
        ...(vi[Ke.noms[r]] ?? []).map((i) => "concentre " + i),
      ]));
  }
  (Ke.vue.dessiner(n), vS.image(n, performance.now() - t));
}
requestAnimationFrame(bS);
var fl = null;
function ug(e, t = og, n = "ici") {
  (Ke.lecon.fermer(), n === "lecon" && (t = { ...t, initiative: !1 }));
  const r = jo(fl, { arene: Hc, noms: e, graine: (Math.random() * 4294967296) >>> 0, regles: t, noter: Ke.noter, parler: Xc.parler });
  ((Wc = r), (Ke.auto = n === "seul" ? lg(r, r.monde.graine) : n === "lecon" ? Ke.lecon.ouvrir(r) : null), zp(Ke.auto ? Vx(r, 0) : r, e, t));
}
function zp(e, t, n, r = !1) {
  ((Ke.pret = !1), (Ke.suspendu = !1), (Ke.visee = null), Ke.essai.arreter(), Ke.vue.montrerFantome(!1));
  const i = Ke.duel;
  (Ke.vue.changerArene(Du(e.arene.nom)), Ke.ecran.lieu(e.arene.titre));
  if (
    ((Ke.noms = t.slice()),
    (Ke.duel = e),
    document.body.classList.toggle("distant", e.distant),
    document.body.classList.toggle("solo", e.place !== null),
    document.body.classList.toggle("duel", !!n?.fin),
    e.distant)
  )
    for (const a of ["formesPhysiques", "graviteVisible", "toutMontrer"]) ie(a).checked && ((ie(a).checked = !1), ie(a).onchange());
  ((Ke.duel.creations = lireCreations),
    (Ke.preparation = rm(Ke.duel, { noter: Ke.noter })),
    Ke.ecran.equiper(Ke.noms),
    GF.equiper(Ke.noms),
    Xc.equiper(Ke.noms),
    AU(Ke.duel.persos),
    (ie("horloge").textContent = "t = 0,00 s"),
    (ie("abandonner").hidden = !n?.fin),
    (ie("pausesAuto").disabled = !n?.reactions),
    (ie("pausesAuto").closest("label").hidden = !!n?.moments),
    e.distant || e.pauses.regler(!!n?.pauses && (!!n.moments || ie("pausesAuto").checked)),
    Ke.vue.attacher(Ke.duel, Ke.preparation),
    Ke.sono.ecouter(Ke.duel),
    Ke.touches.vider(),
    Ke.recit.vider(),
    (Ke.conteur = pl ? null : jF(e, { percoit: WF(e) })),
    (pg = !0),
    ($c = 0),
    (Ph = !0),
    i?.fermer(),
    r || Ke.essai.demarrer(fl, { adresseJolt: pA(), reserve: hS ? 1 : 2, fil: !self.sansFil && dA() }),
    (Ke.pret = !0),
    (ie("hud").hidden = r),
    Ke.nouveauPlan(),
    Ke.majEtat());
  const s = Ke.duel.initiative;
  Ke.noter(s ? Ke.duel.actif().nom + " commence : " + s.raison + "." : "Prêt. " + Ke.duel.actif().nom + " prépare son action.");
}
var pg = !0;
function XF() {
  if (!Ke.conteur) return;
  const { fige: e, issue: t } = Ke.duel,
    n = e || t.fini;
  (Ke.conteur.ecouter(), n !== pg && ((pg = n), n ? Ke.recit.conter(Ke.conteur.raconter(), !t.fini && !Ke.lecon.ouverte) : Ke.recit.taire()));
}
function WF(e) {
  if (e.place === null) return;
  const t = e.persos[e.place].nom;
  return (n) => [n.source?.perso, n.source?.nom, n.cible?.perso, n.cible?.nom].includes(t) || e.vigilance.voit(e.place);
}
async function MS(e = {}) {
  (e.ralenti && ((ie("ralenti").value = e.ralenti), (ie("ralentiV").textContent = e.ralenti + " %")),
    pl || (Ke.accueil.ouvrir(), ie("charge").classList.add("fini")));
  try {
    ((fl = await uA()),
      (Ke.moteurPret = !0),
      pl && ug(Hf, null),
      kA({ ancien: pl }).then((t) => {
        ((Ke.interprete = t), (ie("interp").textContent = t.claude() ? "Interprète : Claude." : "Interprète : sans IA (Claude indisponible ici)."));
      }),
      pl ? ie("charge").classList.add("fini") : (Ke.accueil.pret(), Ke.salon.accueillirLien()));
  } catch (t) {
    (ie("charge").classList.remove("fini"),
      (ie("charge").textContent = "Le moteur physique n'a pas pu démarrer : " + (t?.message || t)),
      console.error(t));
  }
}
Th?.ready ? Th.ready(MS) : MS(Th?.data ?? {});
var fg = ([e, t]) => {
  const n = Ke.vue.ecran.getBoundingClientRect();
  return [n.left + e, n.top + t];
};
((self.jeu = Ke),
  (self.socleJournal = () => Ke.duel?.journal()),
  (self.socleDuel = () => Ke.duel),
  (self.socleEmpreinte = () => Fu(Ke.duel.monde)),
  (self.socleSalon = () => Ke.salon),
  (self.socleEcran = (e) => fg(Ke.vue.projeter(Ke.vue.positionPoignee(e)))),
  (self.socleCorps = (e, t) => fg(Ke.vue.projeter(Ke.vue.positionPartie(e, t)))),
  (self.socleProjeter = (e) => fg(Ke.vue.projeter(e))),
  (self.socleEtat = () => Ke.duel.persos.map((e) => ({ b: e.m.lire()[0].p, marche: !!e.m.marche, action: Ke.duel.actions.enCours(e.m)?.phase }))),
  (self.socleCamera = (e, t) => Ke.vue.placerCamera(e, t)),
  (self.soclePlan = () => Ke.preparation.plan),
  (self.socleBlessures = () => Ke.duel.persos.map((e) => ({ ...e.zones }))),
  (self.socleMana = () => Ke.duel.persos.map((e) => e.mana)),
  (self.socleOeil = () => Ke.vue.positionCamera()),
  (self.socleEssai = () => Ke.essai.etat),
  (self.socleOrdinateur = () => Ke.auto),
  (self.socleBrume = () => Ke.vue.brume),
  (self.socleMines = () => Ke.vue.visages.slice()));
