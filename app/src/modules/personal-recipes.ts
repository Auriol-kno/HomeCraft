import type { Recipe } from './kitchen-types.ts';

export const PERSONAL_RECIPES = 'homecraft.personal-recipes.v1';
export type RecipeEdit = {id:string; name:string; servings:number; ingredients:string; directions:string};
export function parseRecipeEdits(raw:string): RecipeEdit[] {
 const rows:unknown = JSON.parse(raw);
 if (!Array.isArray(rows) || !rows.every(r => r && ['id','name','ingredients','directions'].every(k => typeof r[k]==='string' && r[k].trim()) && Number.isSafeInteger(r.servings) && r.servings>0)) throw new Error('Invalid recipe data');
 return rows;
}
export function readRecipeEdits(){
 return parseRecipeEdits(localStorage.getItem(PERSONAL_RECIPES) || '[]');
}
export function applyRecipeEdit(recipes:Recipe[], edit:RecipeEdit){
 const index=recipes.findIndex(r=>r.id===edit.id);
 const original=recipes[index];
 const ingredients=edit.ingredients.split('\n').filter(s=>s.trim()).map((line,i)=>{
  const [name,...quantity]=line.split('|');
  return {id:original?.ingredients[i]?.id ?? 'ingredient-'+i,n:name.trim(),q:quantity.join('|').trim()};
 });
 const tasks=edit.directions.split('\n').filter(s=>s.trim()).map((line,i)=>{
  const [title,...detail]=line.split('|');
  const existing=original?.tasks[i];
  return {...existing,id:existing?.id ?? 'step-'+i,lane:existing?.lane ?? 'hands' as const,min:existing?.min ?? 1,after:existing?.after ?? (i?['step-'+(i-1)]:[]),title:title.trim(),detail:detail.join('|').trim()};
 });
 const ids=new Set(tasks.map(task=>task.id));
 tasks.forEach((task,i)=>{task.after=original?.tasks[i]?task.after.filter(id=>ids.has(id)):i?[tasks[i-1].id]:[];});
 const recipe:Recipe={...(original ?? {equipment:[],prep:[],short:'',note:''}),id:edit.id,name:edit.name,servings:edit.servings,ingredients,tasks};
 if(index<0)recipes.push(recipe);else recipes[index]=recipe;
}
