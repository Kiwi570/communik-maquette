/* Page introuvable : perdu dans le brouillard. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', cadrage: '70% 50%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
  <div class="conteneur introuvable-texte">
    <h1 data-anime="gsap"><span class="titre-ligne">${c.t('introuvable.titre')}</span></h1>
    <p data-info-cle>${c.t('introuvable.texte')}</p>
    <p>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
