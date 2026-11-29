import assert from 'node:assert/strict';
import { RECIPES } from '../app/src/modules/kitchen-data.ts';
import '../app/src/modules/cookbook-all.ts';
import { bookInfo } from '../app/src/modules/cookbook-data.ts';
import { recipeTranslation } from '../app/src/locales.ts';
assert.equal(RECIPES.length,600);
assert.equal(new Set(RECIPES.map(r=>r.id)).size,600);
// Exact invariant terms only; never exempt entire sentences containing a brand.
const invariant=new Set(['Air Fryer','Thermomix','Panko','Blender','Tofu','gluten']);
const numericQuantity=/^[\d\s.,½¼¾⅓⅔–+/-]+(?:g|kg|ml|l|°C|%)?$/u;
function* fields(r){
 for(const k of ['name','short','note'])yield [k,r[k]];
 for(const [group,keys] of [['ingredients',['n','q']],['equipment',['n']],['prep',['n']],['tasks',['title','detail','safety']]]){
  for(const [i,item] of r[group].entries())for(const k of keys)yield [group+'.'+i+'.'+k,item[k]];
 }
 for(const [i,t] of r.tasks.entries())for(const k of ['name','act'])yield ['tasks.'+i+'.timer.'+k,t.timer?.[k]];
 const meta=bookInfo(r);
 for(const k of ['cuisine','category'])yield ['book.'+k,meta[k]];
 for(const k of ['diets','devices','allergens'])for(const [i,v] of meta[k].entries())yield ['book.'+k+'.'+i,v];
 for(const [i,v] of meta.nutrition.entries())yield ['book.nutrition.'+i+'.n',v.n];
}
const report={};
for(const lang of ['en','uk']){
 const missing=[], groups={}, incomplete=new Set();let total=0,covered=0,exempt=0;
 for(const r of RECIPES)for(const [field,source] of fields(r)){
  if(typeof source!=='string'||!source.trim())continue;
  total++;
  const group=field.replace(/\.\d+/g,'');
  const g=groups[group]??={total:0,covered:0,exempt:0,missing:0};g.total++;
  if(invariant.has(source)||numericQuantity.test(source)){exempt++;g.exempt++;continue;}
  const translated=recipeTranslation(source,lang);
  if(translated&&translated!==source){covered++;g.covered++;continue;}
  g.missing++;incomplete.add(r.id);missing.push({id:r.id,field,source});
 }
 report[lang]={total,covered,exempt,missing:missing.length,coveragePercent:100*(covered+exempt)/total,completeRecipes:600-incomplete.size,groups,missingFields:missing};
}
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--strict'))assert(Object.values(report).every(r=>r.missing===0),'Untranslated recipe fields remain');
// Conservative dictionary audit: EN-only UI overrides are not credited; semantic
// correctness, numeric preservation, rendered UI and localized search require separate tests.
