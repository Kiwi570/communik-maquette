/* Effets propres à Communik. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Chaque effet propre porte data-effet="nom-du-plan" (liste effets de _audit/config.json). */
import { demarrer, boucle, versObjet } from './socle/index.js?v=2';
import { initBrume } from './brume.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let brume = null;

/* Effet lié au défilement d'une section : la variable --k (0 à 1) posée sur l'élément qui change. */
function lieAuDefilement(el, declencheur, { debut = 'top 80%', fin = 'top 30%', variable = '--k' } = {}) {
  if (!el || !gsap) return;
  gsap.fromTo(el, { [variable]: 0 }, { [variable]: 1, ease: 'none', scrollTrigger: { trigger: declencheur, start: debut, end: fin, scrub: true, invalidateOnRefresh: true } });
}

function effetsAccueil() {
  /* Constat : « ça ne va pas » s'écrit dans une bulle qui se trace. */
  lieAuDefilement($('[data-effet="bulle-qui-se-dit"]'), '.constat', { debut: 'top 75%', fin: 'top 20%', variable: '--bulle' });
  /* Constat : absentéisme, conflits, désengagement se raturent l'un après l'autre. */
  lieAuDefilement($('[data-effet="mots-qui-se-raturent"]'), '.constat', { debut: 'top 60%', fin: 'bottom 70%' });
  /* Coaching : l'image recule au défilement, on prend du recul. */
  lieAuDefilement($('[data-effet="prendre-du-recul"]'), '.coaching-accueil', { debut: 'top 85%', fin: 'center 40%' });
  /* Les cinq facteurs : les barres poussent, la première va jusqu'au bout et s'allume. */
  const liste = $('[data-effet="premier-facteur"]');
  if (liste && gsap) {
    gsap.fromTo(liste, { '--k': 0 }, { '--k': 1, ease: 'none', scrollTrigger: { trigger: '.facteur', start: 'top 70%', end: 'top 15%', scrub: true,
      onUpdate: (st) => liste.classList.toggle('premier', st.progress > 0.55), onRefresh: (st) => liste.classList.toggle('premier', st.progress > 0.55) } });
  }
  /* Règle des formations : de quelques heures à plusieurs jours. */
  lieAuDefilement($('[data-effet="regle-modulable"]'), '.regle', { debut: 'top 85%', fin: 'top 40%', variable: '--r' });
  /* Parcours de Yann : le trait de 2012 à 2025. */
  lieAuDefilement($('[data-effet="ligne-du-parcours"]'), '.yann-texte', { debut: 'top 70%', fin: 'bottom 60%' });
  /* Médiation : deux bulles venues des bords se rejoignent. */
  $$('[data-effet="bulles-qui-se-rejoignent"]').forEach((b) => lieAuDefilement(b, '.mediation-visuel', { debut: 'top 85%', fin: 'center 45%' }));
  /* Appel final : le soleil se lève derrière le titre. */
  lieAuDefilement($('[data-effet="aube"]'), '.appel', { debut: 'top 90%', fin: 'bottom 80%' });
}

function effetsInterventions() {
  lieAuDefilement($('[data-effet="chemin-qui-se-trace"]'), '.demarche', { debut: 'top 70%', fin: 'bottom 70%' });
  lieAuDefilement($('[data-effet="table-ronde"]'), '.med-cadre', { debut: 'top 80%', fin: 'center 45%' });
  /* Sous-navigation : la partie lue est signalée (positions gardées par ScrollTrigger). */
  const liens = $$('.sous-nav a');
  if (liens.length && window.ScrollTrigger) {
    const zones = liens.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
    const triggers = zones.map((z) => window.ScrollTrigger.create({ trigger: z, start: 'top 45%', end: 'bottom 45%' }));
    const marquer = () => {
      const y = window.scrollY;
      let i = -1; triggers.forEach((t, k) => { if (y >= t.start) i = k; });
      liens.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    };
    window.ScrollTrigger.create({ trigger: zones[0], start: 'top 45%', endTrigger: zones[zones.length - 1], end: 'bottom 45%', onUpdate: marquer, onRefresh: marquer, onLeaveBack: marquer });
  }
}

function effetsSecurite() {
  /* 180 points : les équipes s'allument en vague, depuis le coin. */
  const points = $('[data-effet="cent-quatre-vingts"]');
  if (points && !points.children.length) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 180; i++) { const s = document.createElement('i'); s.style.setProperty('--n', String((i % 20) + Math.floor(i / 20))); frag.appendChild(s); }
    points.appendChild(frag);
  }
  if (points && gsap) {
    gsap.fromTo(points, { '--k': 0 }, { '--k': 1, duration: 1.8, ease: 'power2.out', delay: 0.2, onComplete: () => points.classList.add('vague') });
  }
  /* Quatre jauges qui montent ensemble. */
  lieAuDefilement($('[data-effet="quatre-ensemble"]'), '.conditions', { debut: 'top 70%', fin: 'center 50%' });
  /* Diagnostic : quatre questions, sans score. */
  const diag = $('[data-diagnostic]');
  if (diag) {
    const sortie = $('[data-diagnostic-resultat]', diag);
    const maj = () => {
      const rep = $$('input:checked', diag).map((i) => i.value);
      const n = $$('fieldset', diag).length;
      if (rep.length < n) sortie.textContent = sortie.dataset.vide;
      else sortie.textContent = rep.every((r) => r === 'oui') ? sortie.dataset.tout : sortie.dataset.doute;
      diag.dataset.reponses = String(rep.length);
      $$('.diag-progression i', diag).forEach((p, k) => p.classList.toggle('rempli', !!$(`input[name="q${k + 1}"]:checked`, diag)));
    };
    diag.addEventListener('change', maj);
    maj();
  }
}

function effetsApropos() {
  lieAuDefilement($('[data-effet="frise-du-parcours"]'), '.frise', { debut: 'top 75%', fin: 'bottom 55%' });
}

function effetsContact() {
  const onde = $('[data-effet="onde-du-telephone"]');
  if (onde) boucle(onde, (dt, t) => { const o = t * 0.6 % 1; onde.style.setProperty('--o', o.toFixed(3)); onde.style.setProperty('--o2', ((o + 0.5) % 1).toFixed(3)); });
  /* Choix déjà fait selon le bouton d'où l'on vient (?sujet=…) : géré par le socle (formulaires.js). */
}

/* Titre de la page qui monte ligne à ligne (intro ou arrivée sous le voile). */
const lignesTitre = () => $$('#contenu h1 .brume-ligne, #contenu h1 .titre-ligne');

demarrer({
  preparer() {
    brume = initBrume();
    effetsAccueil();
    effetsInterventions();
    effetsSecurite();
    effetsApropos();
    effetsContact();
  },
  /* Intro (2,3 s) : le mot-symbole apparaît, un trait d'aube s'étire, le logo glisse jusqu'au soleil voilé de la page
     (ou jusqu'à l'objet d'ouverture des autres pages) et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.05)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.2)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.85);
    versObjet(tl, { a: 1.0 });
    const titre = $('#contenu h1');
    if (titre) {
      tl.set(titre, { opacity: 1 }, 1.45)
        .fromTo(lignesTitre(), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.12 }, 1.45);
    }
    return tl;
  },
  etatFinal() {
    if (gsap) { gsap.set('#contenu h1', { opacity: 1 }); gsap.set(lignesTitre(), { clearProps: 'transform,opacity' }); }
    if (brume) brume.etatFinal();
  },
  arrivee() {
    if (!gsap) return;
    const titre = $('#contenu h1');
    if (!titre) return;
    gsap.set(titre, { opacity: 1 });
    gsap.fromTo(lignesTitre(), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.12 });
  },
});
