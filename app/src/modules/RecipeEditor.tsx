import { useState } from 'react';
import { moduleLanguage } from './en';
import type { Recipe } from './kitchen-types';
import type { RecipeEdit } from './personal-recipes';
export const label=(pl:string,en:string,uk:string)=>({pl,en,uk}[moduleLanguage()]);
export function RecipeEditor({recipe,save,cancel}:{recipe?:Recipe;save:(edit:RecipeEdit)=>void;cancel:()=>void}){
 const [error,setError]=useState(false);
 return <form className="hc-card" onSubmit={event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const field=(key:string)=>String(data.get(key)||'').trim();
  try{save({id:recipe?.id ?? 'user-'+crypto.randomUUID(),name:field('name'),servings:Number(field('servings')),ingredients:field('ingredients'),directions:field('directions')});}
  catch{setError(true);}
 }}>
  <label className="hc-field">{label('Nazwa','Name','Назва')}<input className="hc-input" name="name" required defaultValue={recipe?.name}/></label>
  <label className="hc-field">{label('Porcje','Servings','Порції')}<input className="hc-input" name="servings" type="number" min="1" required defaultValue={recipe?.servings ?? 1}/></label>
  <label className="hc-field">{label('Składniki (jeden na wiersz, nazwa | ilość)','Ingredients (one per line, name | quantity)','Інгредієнти (по одному, назва | кількість)')}<textarea className="hc-input" name="ingredients" rows={6} required defaultValue={recipe?.ingredients.map(i=>i.n+' | '+i.q).join('\n')}/></label>
  <label className="hc-field">{label('Kroki (jeden na wiersz, tytuł | opis)','Steps (one per line, title | instructions)','Кроки (по одному, назва | опис)')}<textarea className="hc-input" name="directions" rows={8} required defaultValue={recipe?.tasks.map(i=>i.title+' | '+i.detail).join('\n')}/></label>
  {error&&<p role="alert">{label('Nie udało się zapisać przepisu.','Could not save recipe.','Не вдалося зберегти рецепт.')}</p>}
  <button className="hc-primary">{label('Zapisz','Save','Зберегти')}</button> <button type="button" className="hc-ghost" onClick={cancel}>{label('Anuluj','Cancel','Скасувати')}</button>
 </form>;
}
