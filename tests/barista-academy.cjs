const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { spawn } = require('node:child_process');
const { chromium } = require('@playwright/test');
const site = 'http://127.0.0.1:4187/HomeCraft/';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4187','--strictPort']);
const key = 'homecraft.baristaAcademy.v1';
let browser;
(async () => {
 for (let attempt=0; attempt<60; attempt++) {
  try { if ((await fetch(site)).ok) break; } catch {}
  if (attempt===59) throw Error('Preview did not start');
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 browser = await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:{});
 const context = await browser.newContext({ viewport: { width:320, height:844 } });
 const page = await context.newPage();
 const errors = [];
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(site+'#coffee-lab');
 await page.getByRole('button',{name:'Akademia Baristy',exact:true}).click();
 const academy = page.locator('.barista-academy');
 const lessons = academy.locator('.academy-list button');
 assert.equal(await lessons.count(),103);
 assert.equal(await page.getByRole('navigation',{name:'Nawigacja główna'}).getByRole('button',{name:/Akademia/}).count(),0);
 await academy.getByRole('searchbox').fill('łabędź');
 await academy.getByRole('button',{name:'Łabędź',exact:true}).click();
 assert.equal(await academy.locator('svg').count(),1);
 await academy.getByLabel('Mnożnik porcji').selectOption('2');
 assert(await academy.getByText('72 g · Espresso',{exact:true}).isVisible());
 await academy.getByRole('button',{name:/Ulubione/}).click();
 await academy.getByRole('button',{name:/Ukończono/}).click();
 await academy.getByText('Zmień ilości dla jednej partii').click();
 await academy.getByRole('spinbutton',{name:'Mleko (ml)'}).fill('120');
 await academy.getByLabel('Moje proporcje i notatki').fill('Mniej mleka');
 await academy.getByRole('button',{name:'Zapisz mój wariant'}).click();
 assert(await academy.getByText('240 ml · Mleko',{exact:true}).isVisible());
 const read = () => page.evaluate(storageKey=>JSON.parse(localStorage.getItem(storageKey)),key);
 assert.deepEqual((await read()).entries.swan,{favourite:true,done:true,notes:'Mniej mleka',amounts:{milk:120}});
 await page.reload();
 await academy.getByRole('button',{name:/Ulubione/}).click();
 assert.equal(await lessons.count(),1);
 await academy.getByRole('button',{name:/Ulubione/}).click();
 await academy.getByRole('button',{name:'Japoński przelew na lód',exact:true}).click();
 await academy.getByRole('button',{name:'Uruchom timer'}).click();
 await academy.getByRole('button',{name:'Pauza'}).click();
 await academy.getByRole('button',{name:'Wznów'}).click();
 await academy.getByRole('button',{name:'Zakończ timer'}).click();
 await page.goto(site+'#coffee-lab/journal');
 await page.locator('.backup summary').click();
 const backupDownload = page.waitForEvent('download');
 await page.getByRole('button',{name:'Eksportuj kopię'}).click();
 const backup = JSON.parse(await readFile(await (await backupDownload).path(),'utf8'));
 assert.deepEqual(JSON.parse(backup.data[key]),await read());
 // Legacy coffee migration on a clean install can generate this sparse marker.
 // A full legacy backup with no Academy key must keep the new progress.
 const fullLegacy = { method:'espresso',params:{},lelit:{} };
 const current = await read();
 backup.data['cremalab.iphone.v3'] = JSON.stringify(fullLegacy);
 const original = structuredClone(backup);
 delete backup.data[key];
 const restore = async data => {
  page.once('dialog',dialog=>dialog.accept());
  await Promise.all([
   page.waitForNavigation(),
   page.locator('.backup input[type=file]').setInputFiles({name:'academy-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))}),
  ]);
 };
 await restore(backup);
 assert.deepEqual(await read(),current);
 await page.locator('.backup summary').click();
 await page.evaluate(storageKey=>localStorage.removeItem(storageKey),key);
 await restore(original);
 assert.deepEqual(await read(),current);
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await context.setOffline(true);
 for (const [lang,mode,title] of [['en','dark','Swan'],['uk','light','Лебідь']]) {
  await page.evaluate(({lang,mode})=>localStorage.setItem('cremalab.preferences.v1',JSON.stringify({theme:'editorial',mode,density:'standard',language:lang})),{lang,mode});
  await page.goto(site+'#coffee-lab/academy');
  await page.reload();
  await academy.getByRole('button',{name:title,exact:false}).click();
  assert(await academy.getByRole('heading',{name:title,exact:true}).isVisible());
  assert.equal(await page.locator('html').getAttribute('data-mode'),mode);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: Academy tile, 103 entries, PL/EN/UA, scaling, variation, progress, favourite, timers, backup and offline 320 px in light/dark.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{await browser?.close();server.kill();});
