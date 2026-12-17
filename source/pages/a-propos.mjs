/* À propos · ouverture : le portrait et le titre côte à côte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'a-propos', fichier: 'a-propos', imagePartage: 'yann-chappuis-800.webp' };

export default (c) => html`
<section class="ap-tete" id="debut">
  <div class="conteneur ap-tete-grille">
    ${c.media({ nom: 'yann-chappuis', alt: c.s('apropos.alt'), priorite: true, classe: 'ap-portrait', cadrage: '50% 38%', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
    <div class="ap-tete-texte">
      <p class="surtitre">${c.t('apropos.surtitre')}</p>
      <h1 class="ap-titre" data-anime="gsap"><span class="titre-ligne">${c.t('apropos.titreA')}</span> <span class="titre-ligne ap-sous"><em>${c.t('apropos.titreB')}</em></span></h1>
      <p class="ap-intro">${c.t('apropos.texte')}</p>
      <p class="ap-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('apropos.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ap-info" data-info-cle>${c.t('apropos.info')}</span></p>
    </div>
  </div>
</section>

<section class="parcours fond-brume" id="parcours">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('apropos.parcours.titre')}</h2>
    <div class="frise-piste">
    <span class="frise-trait" data-effet="frise-du-parcours" aria-hidden="true"></span>
    <ol class="frise" role="list">
      ${[1, 2, 3, 4].map((n) => html`<li class="frise-jalon" style="--i:${n - 1}"><span class="frise-point" aria-hidden="true"></span><h3>${c.t(`apropos.parcours.j${n}Titre`)}</h3><p>${c.t(`apropos.parcours.j${n}`)}</p></li>`)}
    </ol>
    </div>
  </div>
</section>

<section class="themes" id="themes">
  <div class="conteneur themes-grille">
    <div>
      <h2 data-anime="lignes">${c.t('apropos.publics.titre')}</h2>
      <p data-anime>${c.t('apropos.publics.texte')}</p>
      <ul class="publics" role="list" data-anime="cascade">${c.a('apropos.publics.liste').map((p) => html`<li>${p}</li>`)}</ul>
    </div>
    <div>
      <h2 class="themes-titre" data-anime="lignes">${c.t('apropos.themes.titre')}</h2>
      <ul class="themes-liste" role="list" data-anime="cascade">${c.a('apropos.themes.liste').map((t) => html`<li>${t}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="ap-brouillard fond-brume" id="brouillard">
  <div class="conteneur ap-brouillard-grille">
    ${c.media({ nom: 'brouillard-coucher', alt: c.s('apropos.brouillard.alt'), classe: 'ap-brouillard-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('apropos.brouillard.titre')}</h2>
      <p data-anime>${c.t('apropos.brouillard.texte')}</p>
    </div>
  </div>
</section>

<section class="fin-bande" id="fin">
  <div class="conteneur fin-bande-grille">
    <h2 data-anime="lignes">${c.t('apropos.fin.titre')}</h2>
    <p data-anime>${c.t('apropos.fin.texte')} <a class="fin-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('apropos.fin.action') })}</p>
  </div>
</section>
`;
