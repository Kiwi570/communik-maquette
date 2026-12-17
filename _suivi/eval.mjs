import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/usr/local/lib/node_modules_global/playwright'); }
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', taille = '1440x900', code = '1'] = process.argv;
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 760, isMobile: w < 760 })).newPage();
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto(srv.adresse + chemin); await p.waitForTimeout(3000);
console.log(JSON.stringify(await p.evaluate(code), null, 1));
await b.close(); await srv.fermer(); process.exit(0);
