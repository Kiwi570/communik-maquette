/* Capture pleine page après un défilement complet (toutes les apparitions jouées) : node _suivi/pleine.mjs /page 1440x900 sortie.jpg */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/usr/local/lib/node_modules_global/playwright'); }
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', taille = '1440x900', sortie = '_suivi/pleine.jpg'] = process.argv;
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 760, isMobile: w < 760 })).newPage();
await p.goto(srv.adresse + chemin); await p.waitForTimeout(3200);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += Math.round(h * 0.5)) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(160); }
await p.waitForTimeout(800);
await p.evaluate(() => { document.documentElement.classList.add('capture'); });
await p.screenshot({ path: sortie, fullPage: true, type: 'jpeg', quality: 70 });
await b.close(); await srv.fermer(); process.exit(0);
