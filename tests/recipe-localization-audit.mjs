import assert from 'node:assert/strict';
import { RECIPES } from '../app/src/modules/kitchen-data.ts';
import '../app/src/modules/cookbook-all.ts';
import { bookInfo } from '../app/src/modules/cookbook-data.ts';
import { moduleTranslation } from '../app/src/modules/en.ts';

assert.equal(RECIPES.length, 600);
assert.equal(new Set(RECIPES.map(recipe => recipe.id)).size, 600);
const invariant = {
  'Air Fryer': 'Appliance family label',
  Thermomix: 'Product family name',
  Panko: 'Established ingredient name',
  Tofu: 'Established English ingredient name',
  Blender: 'Established English equipment name',
  gluten: 'Established English allergen name',
  Passata: 'Established English ingredient name',
  Mozzarella: 'Established English ingredient name',
  Feta: 'Established English ingredient name',
  Tahini: 'Established English ingredient name',
  Mango: 'Established English ingredient name',
  Mascarpone: 'Established English ingredient name',
  Oregano: 'Established English ingredient name',
  Cheddar: 'Established English ingredient name',
  Kefir: 'Established English ingredient name',
  Hummus: 'Established English ingredient name',
  Tempeh: 'Established English ingredient name',
  'Pak choi': 'Established English ingredient name',
  espresso: 'Established English drink name',
  'Spaghetti arrabbiata': 'Established English dish name',
  'Gnocchi alla sorrentina': 'Established English dish name',
  'Paneer masala': 'Established English dish name',
  'Aloo gobi masala': 'Established English dish name',
};
const numericQuantity = /^(?:[\d\s.,½¼¾⅓⅔–+/-]+)(?:g|kg|ml|l|°C|%)?$/u;
const machineModes = new Set(['AIR FRY', 'ROAST', 'BAKE', 'BROIL', 'REHEAT', 'DEHYDRATE', 'PROOF', 'PREHEAT']);
const numberTokens = /\d+(?:[.,]\d+)?|[½¼¾⅓⅔]/gu;
const numbers = text => (text.match(numberTokens) ?? []).map(token => token.replace(',', '.')).sort();

function* fields(recipe) {
  for (const key of ['name', 'short', 'note']) yield [key, recipe[key]];
  for (const [group, keys] of [['ingredients', ['n', 'q']], ['equipment', ['n']], ['prep', ['n']], ['tasks', ['title', 'detail', 'safety']]]) {
    for (const [index, item] of recipe[group].entries()) for (const key of keys) yield [group + '.' + index + '.' + key, item[key]];
  }
  for (const [index, task] of recipe.tasks.entries()) {
    for (const key of ['name', 'act']) yield ['tasks.' + index + '.timer.' + key, task.timer?.[key]];
    yield ['tasks.' + index + '.fryer.mode', task.fryer?.mode];
  }
  const meta = bookInfo(recipe);
  for (const key of ['cuisine', 'category']) yield ['book.' + key, meta[key]];
  for (const key of ['diets', 'devices', 'allergens']) for (const [index, value] of meta[key].entries()) yield ['book.' + key + '.' + index, value];
  for (const [index, value] of meta.nutrition.entries()) {
    yield ['book.nutrition.' + index + '.n', value.n];
    yield ['book.nutrition.' + index + '.q', value.q];
  }
}

function exception(source, field, language) {
  if (field.endsWith('.fryer.mode') && machineModes.has(source)) return 'Literal mode printed on the appliance';
  if (numericQuantity.test(source)) return 'Numeric value or invariant measurement unit';
  if (Object.hasOwn(invariant, source) && (!invariant[source].includes('English') || language === 'en')) return invariant[source];
}

function reportFor(language) {
  const missingFields = [], numberMismatches = [], groups = {}, incomplete = new Set(), exceptions = new Map();
  let total = 0, covered = 0, exempt = 0;
  for (const recipe of RECIPES) for (const [field, value] of fields(recipe)) {
    if (typeof value !== 'string' || !value.trim()) continue;
    const source = value.trim();
    const group = groups[field.replace(/\.\d+/g, '')] ??= { total: 0, covered: 0, exempt: 0, missing: 0, numberMismatches: 0 };
    const reason = exception(source, field, language);
    total++;
    group.total++;
    if (reason) {
      exempt++;
      group.exempt++;
      const key = JSON.stringify([source, reason]);
      const item = exceptions.get(key) ?? { source, reason, occurrences: 0 };
      item.occurrences++;
      exceptions.set(key, item);
      continue;
    }
    const translation = moduleTranslation(value, language).trim();
    if (translation && translation !== source) {
      if (JSON.stringify(numbers(source)) !== JSON.stringify(numbers(translation))) {
        numberMismatches.push({ id: recipe.id, field, source, translation });
        group.numberMismatches++;
        incomplete.add(recipe.id);
      } else {
        covered++;
        group.covered++;
      }
    } else {
      group.missing++;
      missingFields.push({ id: recipe.id, field, source });
      incomplete.add(recipe.id);
    }
  }
  return {
    total, covered, exempt, missing: missingFields.length, coveragePercent: 100 * (covered + exempt) / total,
    completeRecipes: RECIPES.length - incomplete.size, groups,
    exceptions: [...exceptions.values()], numberMismatches, missingFields,
  };
}

const report = { en: reportFor('en'), uk: reportFor('uk') };
console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--strict')) {
  assert(Object.values(report).every(item => item.missing === 0 && item.numberMismatches.length === 0),
    'Recipe translation gaps or numeric differences remain');
}
