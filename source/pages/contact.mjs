/* Contact · ouverture : titre et coordonnées, image à côté ; le formulaire juste dessous. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-1280.webp' };

export default (c) => html`
<section class="ct-tete" id="debut">
  <div class="conteneur ct-tete-grille">
    <div>
      <p class="surtitre">${c.t('contact.surtitre')}</p>
      <h1 class="ct-titre" data-anime="gsap"><span class="titre-ligne">${c.t('contact.titreA')}</span> <span class="titre-ligne"><em>${c.t('contact.titreB')}</em></span></h1>
      <p class="ct-intro">${c.t('contact.texte')}</p>
      <p class="ct-actions"><a class="bouton" href="#message" data-sans-transition data-action-principale>${c.t('commun.ecrire')}</a><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a></p>
      <p class="ct-info" data-info-cle>${c.t('contact.info')}</p>
    </div>
    ${c.media({ nom: 'grok/contact', alt: c.s('contact.alt'), priorite: true, classe: 'ct-media', cadrage: '70% 55%', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
  </div>
</section>

<section class="ct-corps fond-brume" id="message">
  <div class="conteneur ct-corps-grille">
    <div class="ct-direct">
      <h2 data-anime="lignes">${c.t('contact.directTitre')}</h2>
      <dl class="ct-coord">
        <div class="ct-tel"><dt>${c.t('contact.telephone')}</dt><dd><span class="onde" data-effet="onde-du-telephone" aria-hidden="true"></span><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div><dt>${c.t('contact.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
        <div class="ct-lieu"><dt>${c.t('contact.lieuTitre')}</dt><dd>Yann Chappuis · ${c.t('contact.lieu')}</dd></div>
      </dl>
      <div class="ct-apres" data-anime="cascade">
        <h3>${c.t('contact.apresTitre')}</h3>
        <ol role="list">${c.a('contact.apres').map((x) => html`<li><span>${x}</span></li>`)}</ol>
      </div>
    </div>
    <div class="ct-form-cadre" data-anime><form data-formulaire class="formulaire ct-form" action="#" novalidate>
      <h2 class="ct-form-titre">${c.t('contact.formTitre')}</h2>
      <div class="ct-ligne">
        <div class="champ"><label for="f-prenom">${c.t('contact.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="ct-ligne">
        <div class="champ"><label for="f-email">${c.t('contact.emailChamp')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-sujet">${c.t('contact.sujet')}</label>
        <select id="f-sujet" name="sujet">${['coaching', 'formation', 'mediation', 'confiance', 'autre'].map((s) => html`<option value="${s}">${c.t(`contact.sujets.${s}`)}</option>`)}</select></div>
      <fieldset class="champ ct-mode"><legend>${c.t('contact.mode')}</legend>
        <label><input type="radio" name="mode" value="telephone" checked><span>${c.t('contact.modeTel')}</span></label>
        <label><input type="radio" name="mode" value="visio"><span>${c.t('contact.modeVisio')}</span></label>
      </fieldset>
      <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form></div>
  </div>
</section>
`;
