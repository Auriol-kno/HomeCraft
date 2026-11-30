import { normalizeBook } from './cookbook-data';
import { coffeeText } from './coffee-lab-language';
import { robotClassicRecipes, classicRobotIds, type ClassicRobotId } from './robot-classic-recipes';
import { ROBOTS } from './robot-device';

export const classicRobotOptions = ROBOTS.filter(robot => isClassicRobot(robot.id));
export function isClassicRobot(value: string): value is ClassicRobotId {
  return classicRobotIds.some(id => id === value);
}

const manuals: Record<ClassicRobotId, string> = {
  tm5: 'https://www.vorwerk.com/pl/pl/c/dam-home/downloads/user-manuals/thermomix/instrukcja-obslugi_thermomix-tm5_20698-4914-pl-v2_vorwerk-polska.pdf',
  tm7: 'https://www.vorwerk.com/pl/pl/c/dam-home/downloads/instrukcja-obslugi-thermomix-tm7-vorwerk.pdf',
  monsieur: 'https://www.lidl.pl/assets/gcp4605c05a22c64e0d8b448307faffe46f.pdf',
  cookit: 'https://www.bosch-home.pl/pl/productservice/MCC9555DWC-01',
  icoook: 'https://www.instrukcjaobslugipdf.pl/mpm/icoook-pro-mrk-58/instrukcja?file=4740646',
  maxcook: 'https://www.mediaexpert.pl/products/files/96/9671316/Instrukcja-obslugi-ZELMER-ZTR2000-MaxCook-WiFi-z-waga-i-funkcja-gotowania.pdf',
  cookeasy: 'https://www.kenwoodworld.com/en/s/CCL50.A0CP',
};

export function ClassicRobotRecipes({ robotId, query = '' }: { robotId: ClassicRobotId; query?: string }) {
  const lang = document.documentElement.lang === 'uk' ? 'uk' : document.documentElement.lang === 'en' ? 'en' : 'pl';
  const words = normalizeBook(query).trim().split(/\s+/).filter(Boolean);
  const recipes = robotClassicRecipes.filter(recipe => recipe.robotId === robotId &&
    words.every(word => normalizeBook(recipe.title[lang] + ' ' + recipe.ingredients[lang]).includes(word)));

  return <section aria-label={coffeeText(['Klasyczne przepisy na robota', 'Classic kitchen robot recipes', 'Класичні рецепти для кухонного комбайна'])}>
    <p className="subtle">{coffeeText([
      'Nastawy tego modelu są niezweryfikowane. Poniżej znajdziesz wersję do przygotowania ręcznie. Jeśli używasz robota, przestrzegaj instrukcji dla swojego modelu, limitu napełnienia i zasad pracy z gorącą zawartością.',
      'Settings for this model are unverified. Follow the manual preparation steps below. If using the robot, follow the manual for your model, fill limits and hot-food precautions.',
      'Налаштування цієї моделі не перевірено. Нижче наведено спосіб ручного приготування. Якщо користуєтеся комбайном, дотримуйтеся інструкції своєї моделі, меж наповнення й правил роботи з гарячими продуктами.',
    ])}</p>
    <p><a href={manuals[robotId]} target="_blank" rel="noreferrer">{coffeeText(['Instrukcja modelu', 'Model manual', 'Інструкція моделі'])}</a></p>
    <p role="status">{coffeeText(['Wyniki', 'Results', 'Результати'])}: {recipes.length} / 10</p>
    {recipes.map(recipe => <details className="hc-card" key={recipe.id} data-robot-recipe={recipe.id}>
      <summary><strong>{recipe.title[lang]}</strong> · {recipe.minutes} {coffeeText(['min', 'min', 'хв'])} · {recipe.servings} {coffeeText(['porcji', 'servings', 'порцій'])}</summary>
      <h3 className="hc-h3">{coffeeText(['Składniki', 'Ingredients', 'Інгредієнти'])}</h3>
      <ul>{recipe.ingredients[lang].split('; ').map(item => <li key={item}>{item}</li>)}</ul>
      <h3 className="hc-h3">{coffeeText(['Przygotowanie', 'Preparation', 'Приготування'])}</h3>
      <p>{recipe.instructions[lang]}</p>
    </details>)}
  </section>;
}
