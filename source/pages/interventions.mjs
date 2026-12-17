/* Interventions · ouverture : grand titre sur trois lignes, puis bandeau photo (deux fauteuils face à face). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'interventions', fichier: 'interventions', imagePartage: 'grok/ouverture-interventions-1280.webp' };

const ANCRES = ['demarche', 'coaching', 'formations', 'mediation', 'confiance'];

export default (c) => html`
<section class="int-tete" id="debut">
  <div class="conteneur int-tete-texte">
    <p class="surtitre">${c.t('interventions.surtitre')}</p>
    <h1 class="int-titre" data-anime="gsap"><span class="titre-ligne">${c.t('interventions.titreA')}</span> <span class="titre-ligne">${c.t('interventions.titreB')}</span> <span class="titre-ligne">${c.t('interventions.titreC')}</span></h1>
    <div class="int-tete-bas">
      <p class="int-intro">${c.t('interventions.texte')}</p>
      <p class="int-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('interventions.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="int-info" data-info-cle>${c.t('interventions.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/ouverture-interventions', alt: c.s('interventions.alt'), priorite: true, classe: 'int-bandeau', cadrage: '62% 55%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
</section>

<nav class="sous-nav" aria-label="${c.s('interventions.sousNav')}">
  <ul class="conteneur">${ANCRES.map((a) => html`<li><a href="#${a}" data-sans-transition>${c.t(`interventions.ancres.${a}`)}</a></li>`)}</ul>
</nav>

<section class="demarche" id="demarche">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('interventions.demarche.titre')}</h2>
    <div class="demarche-piste">
    <span class="demarche-chemin" data-effet="chemin-qui-se-trace" aria-hidden="true"></span>
    <ol class="demarche-liste" role="list">
      ${[1, 2, 3].map((n) => html`<li><span class="demarche-num" aria-hidden="true">${n}</span><h3>${c.t(`interventions.demarche.t${n}Titre`)}</h3><p>${c.t(`interventions.demarche.t${n}`)}</p></li>`)}
    </ol>
    </div>
  </div>
</section>

<section class="coaching fond-brume" id="coaching">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('interventions.coaching.titre')}</h2>
    <div class="coaching-grille">
      <article class="coaching-carte">
        ${c.media({ nom: 'grok/coaching', alt: c.s('interventions.coaching.altCadres'), classe: 'coaching-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('interventions.coaching.cadresTitre')}</h3>
        <p>${c.t('interventions.coaching.cadres')}</p>
      </article>
      <article class="coaching-carte coaching-carte--decale">
        ${c.media({ nom: 'grok/equipe', alt: c.s('interventions.coaching.altEquipes'), classe: 'coaching-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('interventions.coaching.equipesTitre')}</h3>
        <p>${c.t('interventions.coaching.equipes')}</p>
      </article>
    </div>
    <p data-anime>${c.lien('contact', { params: 'sujet=coaching', classe: 'bouton', texte: c.t('interventions.coaching.action') })}</p>
  </div>
</section>

<section class="int-formations" id="formations">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('interventions.formations.titre')}</h2>
    <blockquote class="int-citation" data-anime="mots"><p>${c.t('interventions.formations.citation')}</p></blockquote>
    <p class="int-formations-texte" data-anime>${c.t('interventions.formations.texte')}</p>
    <h3 class="formations-sous" data-anime>${c.t('interventions.formations.principales')}</h3>
    <ul class="int-formations-liste" role="list" data-anime="cascade">${c.a('formations').filter((f) => f.principale).map((f) => html`<li class="int-formation int-formation--principale"><span class="formation-pastille formation-pastille--${f.cle}" aria-hidden="true"></span><div><strong>${f.titre}</strong><span>${f.public}</span></div>${c.lien('contact', { params: 'sujet=formation', classe: 'lien-fleche', texte: c.t('interventions.formations.sujet') })}</li>`)}</ul>
    <h3 class="formations-sous" data-anime>${c.t('interventions.formations.autres')}</h3>
    <ul class="int-formations-liste int-formations-liste--autres" role="list" data-anime="cascade">${c.a('formations').filter((f) => !f.principale).map((f) => html`<li class="int-formation"><div><strong>${f.titre}</strong><span>${f.public}</span></div>${c.lien('contact', { params: 'sujet=formation', classe: 'lien-fleche', texte: c.t('interventions.formations.sujet') })}</li>`)}</ul>
  </div>
</section>

<section class="int-mediation fond-brume" id="mediation">
  <div class="conteneur int-mediation-grille">
    <div>
      <h2 data-anime="lignes">${c.t('interventions.mediation.titre')}</h2>
      <p data-anime>${c.t('interventions.mediation.texte')}</p>
      <h3 data-anime>${c.t('interventions.mediation.processusTitre')}</h3>
      <ol class="mediation-temps" role="list" data-anime="cascade"><li>${c.t('interventions.mediation.p1')}</li><li>${c.t('interventions.mediation.p2')}</li><li>${c.t('interventions.mediation.p3')}</li></ol>
      <p class="mediation-engagement" data-anime>${c.t('interventions.mediation.engagement')}</p>
      <p data-anime>${c.lien('contact', { params: 'sujet=mediation', classe: 'bouton', texte: c.t('interventions.mediation.action') })}</p>
    </div>
    <div class="med-cadre">
      <div class="med-table" aria-hidden="true">
        <span class="med-plateau" data-effet="table-ronde"></span>
        <span class="med-chaise med-chaise--1"></span><span class="med-chaise med-chaise--2"></span><span class="med-chaise med-chaise--3"></span><span class="med-chaise med-chaise--4"></span>
      </div>
      <p class="med-cadre-titre">${c.t('interventions.mediation.cadreTitre')}</p>
      <ul class="med-mots" role="list" data-anime="cascade">${c.a('interventions.mediation.cadre').map((m) => html`<li>${m}</li>`)}</ul>
      <p class="med-cadre-texte" data-anime>${c.t('interventions.mediation.cadreTexte')}</p>
    </div>
  </div>
</section>

<section class="confiance" id="confiance">
  <div class="conteneur confiance-grille">
    <h2 data-anime="lignes">${c.t('interventions.confiance.titre')}</h2>
    <div>
      <p data-anime>${c.t('interventions.confiance.texte')}</p>
      <p data-anime>${c.lien('contact', { params: 'sujet=confiance', classe: 'lien-fleche', texte: c.t('interventions.confiance.action') })}</p>
    </div>
  </div>
</section>

<section class="fin-bande fond-brume" id="fin">
  <div class="conteneur fin-bande-grille">
    <h2 data-anime="lignes">${c.t('interventions.fin.titre')}</h2>
    <p data-anime>${c.t('interventions.fin.texte')}</p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('interventions.fin.action') })}</p>
  </div>
</section>
`;
