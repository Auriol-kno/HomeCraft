const { chromium } = require('@playwright/test');
const { spawn } = require('node:child_process');
const { readFile, mkdir } = require('node:fs/promises');
const assert = require('node:assert/strict');
const base = process.env.COFFEE_BASE || '/HomeCraft/';
const port = process.env.COFFEE_PORT || '4188';
const url = 'http://127.0.0.1:' + port + base;
const previewArgs = ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', port, '--strictPort', '--base', base];
if (process.env.COFFEE_OUT_DIR) previewArgs.push('--outDir', process.env.COFFEE_OUT_DIR);
const server = spawn(process.execPath, previewArgs, { stdio: 'pipe' });
let previewLog = '';
server.stderr.on('data', chunk => { previewLog += chunk; });
const ids = ['espresso', 'aeropress', 'v60', 'french', 'turkish', 'moka', 'chemex', 'clever', 'kalita', 'origami', 'batch', 'switch', 'wilfa', 'cupping'];
let browser;
(async () => {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) break; } catch {}
    if (i === 59) throw Error('Preview did not start: ' + previewLog);
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] } : {}) });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url() + ': ' + response.status()); });
  const go = async hash => {
    await page.evaluate(h => { location.hash = h; }, hash);
    await page.locator(`.app-shell[data-screen="${hash.split('/')[0]}"]`).waitFor();
  };
  const order = () => page.locator('#tabs button').evaluateAll(buttons => buttons.map(b => b.dataset.m));
  const active = () => page.evaluate(() => JSON.parse(localStorage.getItem('homecraft.coffeeLab.v1') || '{"cups":[],"recipes":[]}'));
  const label = name => page.getByRole('button', { name, exact: true });
  const lab = page.locator('.coffee-lab');
  await page.goto(url + '#home');
  await page.locator('#tabs button').first().waitFor();
  await page.clock.install({ time: new Date(2026, 10, 29, 12) });
  assert.deepEqual(await order(), ids);
  await page.locator('#settingsBtn').click();
  assert.equal(await page.locator('#settingsCoffeeGrinder').inputValue(), '1zpresso-kultra');
  assert.equal(await page.locator('#settingsCoffeeMachine').inputValue(), 'lelit-anna');
  assert.equal(await page.locator('#settingsFryerDevice').inputValue(), 'cosori-turboblaze-6');
  assert.equal(await page.locator('#settingsRobotDevice').inputValue(), 'tm6');
  await label('Zamknij ustawienia').click();
  await page.locator('#openCoffeeLab').click();
  await page.locator('.coffee-lab:visible').waitFor();
  await go('dom/kitchen');
  await page.locator('[data-shortcut=coffee-lab]').click();
  await page.locator('.coffee-lab:visible').waitFor();
  await go('home');
  await page.locator('[data-m=chemex]').dragTo(page.locator('[data-m=aeropress]'));
  assert.equal((await order())[1], 'chemex');
  await page.locator('[data-m=chemex]').click();
  await page.locator('#methodLater').click();
  assert.equal((await order())[2], 'chemex');
  await page.locator('[data-m=chemex]').focus();
  await page.keyboard.press('Alt+ArrowLeft');
  await page.reload();
  assert.equal((await order())[1], 'chemex');

  for (const id of ids) {
    await go('home');
    await page.locator(`[data-m=${id}]`).click();
    await page.locator('#guideCta').click();
    await page.locator('#gNext').click();
    assert.ok((await page.locator('#gBody').innerText()).trim());
    await page.locator('#gClose').click();
    await go('timer');
    await page.locator('#mainBtn').click();
    await page.clock.fastForward(3500);
    await page.locator('#brewPause').click();
    const progress = Number(await page.locator('#brewProgress').getAttribute('aria-valuenow'));
    assert(progress > 0, id);
    const time = await page.locator('#bTime').innerText();
    await page.clock.fastForward(2500);
    assert.equal(await page.locator('#bTime').innerText(), time, id);
    await page.locator('#resetBtn').click();
    assert.equal(await page.locator('#brewProgress').getAttribute('aria-valuenow'), '0', id);
  }

  await go('coffee-lab');
  const tiles=lab.locator('.coffee-lab-menu button');
  assert.equal(await tiles.first().innerText(),'Ocena i degustacja');
  await label('Zmień kolejność').click();
  await tiles.first().click();
  await tiles.nth(3).click();
  await label('Gotowe').click();
  await page.reload();
  assert.equal(await tiles.first().innerText(),'Przepisy kawowe');
  await label('Dodaj przepis').click();
  const form = lab.locator('form');
  await form.locator('[name=name]').fill('Test Chemex');
  await form.locator('[name=method]').selectOption('chemex');
  for (const [key, value] of Object.entries({ bean: 'Test Roast', dose: '30', water: '500', temp: '94', seconds: '45', grinder: 'K-Pro · 86', instructions: 'Trzy porcje wody' })) {
    await form.locator(`[name=${key}]`).fill(value);
  }
  await label('Zapisz').click();
  assert.equal((await active()).recipes.length, 1);
  await label('Parz według przepisu').click();
  await page.locator('#mainBtn').click();
  await page.clock.fastForward(12000);
  await page.reload();
  await page.locator('#brewPause:not([disabled])').waitFor();
  assert.match(await page.locator('#customBrew').innerText(), /Test Chemex/);
  assert.equal(await page.locator('#bMetric3').innerText(), '00:45');
  await page.clock.fastForward(45000);
  await page.locator('#ratePrompt').waitFor();
  if (await page.locator('#flash').isVisible()) await page.locator('#flash').click();
  await page.getByRole('button', { name: /Zakończ i oceń kawę/ }).click();
  assert.equal((await active()).cups.length, 1);
  assert.equal((await active()).cups[0].method, 'chemex');
  assert.equal((await active()).cups[0].seconds, 45);
  assert.equal((await active()).cups[0].grinder, 'K-Pro · 86');

  await go('coffee-lab');
  await label('Dziennik kawy').click();
  await label('Edytuj').click();
  await lab.getByRole('checkbox').check();
  for (const key of ['aroma', 'aftertaste', 'sweetness', 'acidity', 'body', 'bitterness', 'balance', 'astringency']) await form.locator(`[name=${key}]`).fill('7');
  await form.locator('[name=quality]').fill('8');
  await label('Zapisz').click();
  await label('Dodaj wpis').click();
  await form.locator('[name=bean]').fill('Manual');
  await lab.getByRole('checkbox').check();
  for (const key of ['aroma', 'aftertaste', 'sweetness', 'acidity', 'body', 'bitterness', 'balance', 'astringency']) await form.locator(`[name=${key}]`).fill('5');
  await label('Zapisz').click();
  assert.equal((await active()).cups.length, 2);
  const dl = page.waitForEvent('download');
  await label('Eksportuj CSV').click();
  assert.match(await readFile(await (await dl).path(), 'utf8'), /Test Roast/);
  await label('Kalendarz').click();
  assert.match(await lab.locator('.lab-statistics').innerText(), /Parzenia\s+2/);
  await label('Następny miesiąc').click();
  assert.match(await lab.locator('.lab-statistics').innerText(), /Parzenia\s+0/);
  await label('Ocena i degustacja').click();
  await lab.getByLabel('Druga degustacja').selectOption({ index: 1 });
  const axis=lab.getByRole('slider').first();
  const before=Number(await axis.getAttribute('aria-valuenow'));
  await axis.press(before===10?'ArrowDown':'ArrowUp');
  assert.equal(Number(await axis.getAttribute('aria-valuenow')),before===10?9:before+1);
  const radar=lab.locator('.lab-radar');
  await radar.scrollIntoViewIfNeeded();
  const bounds=await radar.boundingBox();
  await page.mouse.click(bounds.x+bounds.width/2,bounds.y+bounds.height*0.14);
  assert.equal(await axis.getAttribute('aria-valuenow'),'9');
  assert.equal(await lab.locator('.lab-radar-b').count(), 1);
  assert.equal(await lab.locator('.lab-tasting-table tbody tr').count(), 9);
  await go('coffee-lab/journal');
  await page.locator('.backup summary').click();
  const backupDL = page.waitForEvent('download');
  await label('Eksportuj kopię').click();
  const backup = JSON.parse(await readFile(await (await backupDL).path(), 'utf8'));
  assert.equal(JSON.parse(backup.data['homecraft.coffeeLab.v1']).cups.length, 2);
  assert.equal(JSON.parse(backup.data['homecraft.coffee.methodOrder.v1']).length, 14);
  await page.evaluate(() => { localStorage.removeItem('homecraft.coffeeLab.v1'); localStorage.removeItem('homecraft.coffee.methodOrder.v1'); });
  page.once('dialog', dialog => dialog.accept());
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'load' }),
    page.locator('.backup input[type=file]').setInputFiles({ name: 'coffee-lab.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)) }),
  ]);
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('homecraft.coffeeLab.v1') || 'null')?.cups.length === 2);
  assert.equal((await order())[1], 'chemex');

  await mkdir('test-results', { recursive: true });
  for (const width of [320, 390, 960]) {
    await page.setViewportSize({ width, height: 844 });
    for (const theme of ['editorial', 'pastel', 'technical']) {
      for (const mode of ['light', 'dark']) {
        await page.evaluate(({ theme, mode }) => localStorage.setItem('cremalab.preferences.v1', JSON.stringify({ theme, mode, density: 'standard', language: 'uk' })), { theme, mode });
        await go('timer');
        await page.reload();
        await page.locator('#brewTimer').waitFor();
        assert.equal(await page.locator('#bTotalLabel').innerText(), 'Загальний час');
        assert(await page.locator('.primary-nav').isVisible());
        assert(await page.locator('#mainBtn').evaluate(el => el.getBoundingClientRect().height >= 44));
        assert(await page.evaluate(() => {
          const main = document.querySelector('.app-content');
          return document.documentElement.scrollWidth <= innerWidth && main.scrollWidth <= main.clientWidth + 1;
        }), `${width} / ${theme} / ${mode}`);
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => localStorage.setItem('cremalab.preferences.v1', JSON.stringify({ theme: 'editorial', mode: 'light', density: 'standard', language: 'en' })));
  await go('home');
  await page.reload();
  await page.locator('[data-m=v60]').click();
  await go('timer');
  await page.locator('#mainBtn').click();
  await page.clock.fastForward(53000);
  await page.locator('#brewPause').click();
  await page.locator('#app-content').evaluate(main => main.scrollTo(0, 0));
  assert(await page.locator('#mainBtn').evaluate(button =>
    button.getBoundingClientRect().bottom <= document.querySelector('.section-nav').getBoundingClientRect().top + 1));
  await page.screenshot({ path: 'test-results/coffee-lab-concept-2.png' });
  await go('dom/timers');
  const kitchen = page.locator('.kitchen-countdown:visible');
  const kitchenControls = kitchen.locator('.countdown-controls');
  await kitchen.getByRole('button', { name: 'Start the selected countdown' }).click();
  await kitchen.locator('.hc-dial [role=timer]').waitFor();
  await page.clock.fastForward(3000);
  await kitchenControls.getByRole('button', { name: 'Pause' }).click();
  const stopped = await kitchen.getByRole('timer').innerText();
  await page.clock.fastForward(3000);
  assert.equal(await kitchen.getByRole('timer').innerText(), stopped);
  await page.reload();
  await kitchenControls.getByRole('button', { name: 'Resume' }).click();
  await page.clock.fastForward(3000);
  assert.notEqual(await kitchen.getByRole('timer').innerText(), stopped);
  await kitchenControls.getByRole('button', { name: 'Finish' }).click();
  await kitchen.getByRole('button', { name: 'Start timer' }).click();
  await kitchenControls.getByRole('button', { name: 'Reset timer' }).click();
  await kitchen.getByRole('button', { name: 'Start timer' }).click();
  await kitchen.evaluate(card => card.scrollIntoView({ block: 'start' }));
  await page.screenshot({ path: 'test-results/kitchen-concept-2.png' });
  await label('Set another timer').click();
  assert(await kitchen.getByRole('button', { name: 'Start timer' }).isEnabled());
  assert.equal(await page.locator('.hc-timer-round').count(), 1);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await go('coffee-lab');
  await page.reload();
  await label('Coffee recipes').waitFor();
  await ctx.setOffline(true);
  await page.reload();
  await label('Drink atlas').click();
  assert.equal(await lab.locator('.lab-atlas svg').count(), 9);
  await label('History and curiosities').click();
  assert.match(await lab.innerText(), /Ethiopia and Yemen/);
  await label('Coffee journal').click();
  assert.equal(await lab.locator('.lab-entry').count(), 2);
  await ctx.setOffline(false);
  await go('home');
  await page.locator('[data-m=v60]').click();
  await page.locator('#guideCta').click();
  for (let i = 0; i < 4; i++) await page.locator('#gNext').click();
  await page.locator('#guide-brewTimer').waitFor();
  const guideControls = page.locator('#guideBrewActions');
  const controlsInViewport = () => guideControls.evaluate(el => {
    const { top, bottom } = el.getBoundingClientRect();
    return top >= 0 && bottom <= innerHeight + 1;
  });
  assert(await controlsInViewport());
  await page.locator('#guide-mainBtn').click();
  await page.clock.fastForward(9000);
  await page.locator('#guide-brewPause').click();
  assert.equal(await page.locator('#guide-bTime').innerText(), await page.locator('#bTime').innerText());
  await page.locator('#guide').evaluate(guide => guide.scrollTo(0,guide.scrollHeight));
  assert(await controlsInViewport());
  await page.locator('#guide-mainBtn').click();
  await page.clock.fastForward(2000);
  await page.locator('#guide-brewFinish').click();
  assert.equal((await active()).cups.length, 3);
  assert.equal(await page.locator('#guide-brewTimer').count(), 0);
  assert.deepEqual(errors, []);
  console.log('PASS Coffee Lab: 14 methods, drag, persisted order, pause/reset, reload, recipe, journal, CSV/backup, calendar, radar, theme/viewport matrix and offline.');
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
  await browser?.close();
  server.kill('SIGTERM');
});
