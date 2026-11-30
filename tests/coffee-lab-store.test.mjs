import assert from 'node:assert/strict';
import { test } from 'node:test';
import { additionalMethods } from '../app/src/modules/coffee-lab-methods.ts';
import { labStages } from '../app/src/modules/coffee-lab-stages.ts';
import { axes, journalCsv, LAB_KEY, LEGACY_KEY, migrateLab, monthCups, monthStats, parseLab, readLab, updateCup, validRecipe } from '../app/src/modules/coffee-lab-store.ts';
import { DEF, M, ORDER } from '../app/src/recipes.ts';

const cup = {
  id: 'cup1', at: new Date(2026, 11, 31, 23, 59).getTime(), method: 'espresso',
  bean: '=1+2', dose: 18, water: null, yield: 36, temp: 93, seconds: 28,
  grinder: '', machine: '', instructions: '', notes: 'słowa „dwa” i "trzy"',
  cost: 2.5, caffeine: null, quality: 9, sensory: Object.fromEntries(axes.map(axis => [axis, 5])), crema: null,
};
test('the engine has one definition per method with a usable default preset and contiguous stages', () => {
  assert.equal(new Set(ORDER).size, 14);
  for (const id of ORDER) {
    assert.ok(DEF.params[id].dose > 0);
    assert.ok(M[id].presets[DEF.pidx[id]]);
  }
  for (const method of additionalMethods) {
    const total = method.seconds + (method.kind === 'tasting' ? 240 : 0);
    for (const seconds of [total, 45]) {
      const stages = labStages(method, seconds, method.dose * 2, method.water);
      assert.equal(stages[0].a, 0);
      assert.equal(stages.at(-1).b, seconds);
      assert.ok(stages.every((stage, i) => stage.b > stage.a && (!i || stage.a === stages[i - 1].b)), method.id);
    }
  }
});
test('legacy migration keeps known information without inventing caffeine, costs or sensory data', () => {
  const legacy = JSON.stringify({ hist: [
    { ts: cup.at, method: 'espresso', dose: 18, ratio: 2, temp: 93, time: 28, stars: 4, cn: 'Brazil' },
    { ts: cup.at, method: 'espresso', dose: 18, ratio: 2, temp: 93, time: 28, stars: 4, cn: 'Brazil' },
    { ts: cup.at, method: 'unknown' },
  ] });
  const moved = migrateLab(legacy);
  assert.equal(moved.cups.length, 1);
  assert.equal(moved.cups[0].quality, 8);
  assert.equal(moved.cups[0].dose, 18);
  assert.equal(moved.cups[0].yield, 36);
  assert.equal(moved.cups[0].sensory, null);
  assert.equal(moved.cups[0].caffeine, null);
  assert.equal(moved.cups[0].cost, null);
  const store = new Map([[LEGACY_KEY, legacy], [LAB_KEY, '{corrupt']]);
  assert.deepEqual(readLab({ getItem: key => store.get(key) ?? null }), { v: 1, cups: [], recipes: [] });
});
test('an automatic cup is idempotent and an edit can update it by the same ID', () => {
  const store = new Map();
  globalThis.localStorage = { getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) };
  globalThis.window = new EventTarget();
  assert(updateCup(cup)); assert(updateCup({ ...cup, notes: 'different' }));
  assert.equal(readLab().cups.length, 1);
  assert.equal(readLab().cups[0].notes, cup.notes);
  assert(updateCup({ ...cup, notes: 'edited' }, true));
  assert.equal(readLab().cups[0].notes, 'edited');
  store.set(LAB_KEY, '{bad');
  assert.equal(updateCup(cup), false);
  assert.equal(store.get(LAB_KEY), '{bad');
});
test('backup rejects invalid rows and duplicate IDs', () => {
  assert.ok(parseLab(JSON.stringify({ v: 1, cups: [cup], recipes: [] })));
  assert.equal(parseLab(JSON.stringify({ v: 1, cups: [cup, cup], recipes: [] })), null);
  assert.equal(parseLab(JSON.stringify({ v: 1, cups: [{ ...cup, sensory: { aroma: 15 } }], recipes: [] })), null);
  assert.equal(validRecipe({ ...cup, name: 'A', seconds: 0 }), false);
});
test('calendar month changes at local midnight and statistics use only recorded amounts', () => {
  const january = { ...cup, id: 'cup2', method: 'chemex', at: new Date(2027, 0, 1).getTime(), cost: null, caffeine: 90 };
  assert.deepEqual(monthCups([cup, january], 2026, 11), [cup]);
  assert.deepEqual(monthCups([cup, january], 2027, 0), [january]);
  assert.deepEqual(monthStats([cup, january]), { count: 2, methods: new Map([['espresso', 1], ['chemex', 1]]), grams: 36, cost: 2.5, caffeine: 90, knownCost: 1, knownCaffeine: 1 });
});
test('CSV escapes quotes and spreadsheet formulas', () => {
  const csv = journalCsv([cup]);
  assert.match(csv, /"'=1\+2"/);
  assert.match(csv, /""trzy""/);
  assert.match(csv, /"aroma".*"astringency"/);
});
