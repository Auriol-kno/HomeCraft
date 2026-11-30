const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { spawn } = require('node:child_process');
const { chromium } = require('@playwright/test');
const site = 'http://127.0.0.1:4186/HomeCraft/';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4186','--strictPort']);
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
 await page.goto(site+'#dom/thermomix/recipes');
 const picker = page.locator('#robotDevice');
 const cards = page.locator('[data-robot-recipe]:visible');
 for (const id of ['tm5','tm7','monsieur','cookit','icoook','maxcook','cookeasy']) {
  await picker.selectOption(id);
  assert.equal(await cards.count(),10);
  const card = page.locator('[data-robot-recipe="'+id+'-tomato"]:visible');
  await card.locator('summary').click();
  assert(await card.getByText(/500 g pomidorów/).isVisible());
 }
 await page.reload();
 assert.equal(await picker.inputValue(),'cookeasy');
 await page.locator('#settingsBtn').click();
 assert.equal(await page.locator('#settingsRobotDevice').inputValue(),'cookeasy');
 await page.locator('#settingsRobotDevice').selectOption('tm7');
 await page.getByRole('button',{name:'Zamknij ustawienia'}).click();
 assert.equal(await picker.inputValue(),'tm7');
 await page.goto(site+'#dom/recipes');
 await page.getByRole('button',{name:/Filtry i sortowanie/}).click();
 await page.getByRole('combobox',{name:'Urządzenie'}).selectOption('cookit');
 await page.getByRole('searchbox').fill('dyni');
 assert.deepEqual(await cards.evaluateAll(items=>items.map(item=>item.dataset.robotRecipe)),['cookit-pumpkin']);
 await page.goto(site+'#coffee-lab/journal');
 await page.locator('.backup summary').click();
 const backupDownload = page.waitForEvent('download');
 await page.getByRole('button',{name:'Eksportuj kopię'}).click();
 const backup = JSON.parse(await readFile(await (await backupDownload).path(),'utf8'));
 assert.equal(backup.data['homecraft.robot.device.v1'],'tm7');
 await page.evaluate(()=>localStorage.setItem('homecraft.robot.device.v1','tm6'));
 page.once('dialog',dialog=>dialog.accept());
 await Promise.all([
  Promise.race([page.waitForNavigation(), page.locator('.backup [role=status]').filter({hasText:'Nie można wczytać kopii'}).waitFor().then(()=>{throw Error('App rejected its own backup');})]),
  page.locator('.backup input[type=file]').setInputFiles({name:'robot-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))}),
 ]);
 await page.goto(site+'#dom/thermomix/recipes');
 assert.equal(await picker.inputValue(),'tm7');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await context.setOffline(true);
 await page.reload();
 await cards.first().waitFor();
 assert.equal(await cards.count(),10);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('PASS: 7 robot models, manual recipe, settings, selected-model search, backup restore, offline and 320 px.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{await browser?.close();server.kill();});
