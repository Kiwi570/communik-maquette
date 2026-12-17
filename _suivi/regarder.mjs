/* Captures de travail : node _suivi/regarder.mjs /page largeurxhauteur 0,0.3,0.6 [sortie] */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/usr/local/lib/node_modules_global/playwright'); }
const { chromium } = pw;
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', taille = '1440x900', positions = '0', prefixe = '_suivi/cap'] = process.argv;
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const mobile = w < 760;
const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
const p = await ctx.newPage();
const erreurs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.text()); });
p.on('pageerror', (e) => erreurs.push('PAGEERROR ' + e.message));
await p.goto(`${srv.adresse}${chemin}`, { waitUntil: 'load' });
await p.waitForTimeout(3200);
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
let i = 0;
for (const pos of positions.split(',')) {
  const y = pos.includes('px') ? parseFloat(pos) : Math.round(parseFloat(pos) * H);
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(1300);
  await p.screenshot({ path: `${prefixe}-${i++}.jpg`, type: 'jpeg', quality: 70 });
}
console.log('hauteur', H, 'erreurs', JSON.stringify(erreurs.slice(0, 8)));
await b.close(); await srv.fermer(); process.exit(0);
