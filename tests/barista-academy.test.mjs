import assert from 'node:assert/strict';
import { academyLessons, scaleIngredient } from '../app/src/barista-academy-drinks.ts';
import { equipmentNames, ingredientNames } from '../app/src/barista-academy-lessons.ts';
import { parseAcademy } from '../app/src/barista-academy-store.ts';
assert(academyLessons.length >= 101);
assert.equal(new Set(academyLessons.map(item => item.id)).size, academyLessons.length);
for (const lang of [0,1,2]) {
 const titles = academyLessons.map(item => item.title[lang]);
 assert.equal(new Set(titles).size,titles.length);
 for (const item of academyLessons) {
  assert(item.title[lang] && item.steps.length >= 2 && item.steps.every(step => step[lang]));
  assert(item.variant?.[lang]);
  assert(item.ingredients.every(({id,amount,unit}) => ingredientNames[id]?.[lang] && amount>0 && ['g','ml'].includes(unit)));
  assert.equal(new Set(item.ingredients.map(ingredient=>ingredient.id)).size,item.ingredients.length);
  assert(item.equipment.every(id => equipmentNames[id]?.[lang]));
 }
}
for (const id of ['ristretto','espresso','lungo','americano','flat-white','cortado','espresso-macchiato','cappuccino','caffe-latte']) {
 assert(!academyLessons.some(item => item.id === id),'Atlas duplicate '+id);
}
assert.equal(scaleIngredient(1.15,3),3.45);
assert.equal(scaleIngredient(36,2),72);
const progress = { favourite:true,done:true,notes:'less milk',amounts:{milk:110} };
assert.deepEqual(parseAcademy(JSON.stringify({v:1,entries:{heart:progress}})).entries.heart,progress);
assert.equal(parseAcademy(JSON.stringify({v:1,entries:{unknown:progress}})),null);
assert.equal(parseAcademy(JSON.stringify({v:1,entries:{heart:{...progress,amounts:{water:100}}}})),null);
console.log('PASS: '+academyLessons.length+' unique lesson IDs, localized titles/ingredients/gear/steps, scaling and progress validation.');
