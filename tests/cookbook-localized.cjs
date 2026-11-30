const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { chromium } = require('@playwright/test');
const site = 'http://127.0.0.1:4188/HomeCraft/';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4188','--strictPort']);
let browser;
(async () => {
 for (let attempt=0; attempt<60; attempt++) {
  try { if ((await fetch(site)).ok) break; } catch {}
  if (attempt===59) throw Error('Preview did not start');
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 browser = await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:{});
 const context=await browser.newContext({viewport:{width:320,height:844}});
 const page=await context.newPage();
 await page.goto(site+'#dom/recipes');
 const book=page.locator('.hc-book');
 await book.waitFor();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 for (const [language, search, title] of [
  ['pl','panko frytki','Kurczak w panko, frytki i sałatka'],
  ['en','panko fries','Panko chicken, fries and salad'],
  ['uk','панко фрі','Курятина в панко, картопля фрі й салат'],
 ]) {
  await page.locator('#settingsBtn').click();
  await page.locator('[data-language="'+language+'"]').click();
  await page.locator('#settingsDialog button[type=submit]').click();
  const searchBox=book.getByRole('searchbox');
  await searchBox.fill(search);
  await book.locator('.hc-book-open').first().click();
  assert.equal(await book.locator('.hc-book-detail h2').innerText(),title);
  assert.match(await book.locator('.hc-book-detail').innerText(),/200 °C/);
  await book.locator('button').first().click();
  await searchBox.waitFor();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await context.setOffline(true);
 await page.reload();
 await book.getByRole('searchbox').fill('курятина панко фрі');
 await book.locator('.hc-book-open').first().click();
 assert.equal(await book.locator('.hc-book-detail h2').innerText(),'Курятина в панко, картопля фрі й салат');
 console.log('PASS: cookbook language switch, search, detail, stable temperatures and UA offline at 320 px.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{await browser?.close();server.kill();});
