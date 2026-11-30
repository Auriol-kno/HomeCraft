import { useEffect, useState } from 'react';
import { academyLessons, scaleIngredient } from '../barista-academy-drinks';
import { ingredientNames, equipmentNames, type Category, type Lesson } from '../barista-academy-lessons';
import { ACADEMY_KEY, emptyProgress, readAcademy, saveAcademy, type Progress } from '../barista-academy-store';
import { coffeeText as t, type CoffeeText } from './coffee-lab-language';
import { actOn, addTimer, remaining, useTick, useTimers } from './timers';

const categories: Record<Category, CoffeeText> = {
  'latte-art': ['Latte art', 'Latte art', 'Лате-арт'],
  milk: ['Mleko i pianka', 'Milk and foam', 'Молоко й піна'],
  grind: ['Mielenie i dystrybucja', 'Grinding and distribution', 'Помел і розподіл'],
  espresso: ['Ekstrakcja espresso', 'Espresso extraction', 'Екстракція еспресо'],
  cold: ['Kawy na zimno', 'Cold coffee', 'Холодна кава'],
  tonic: ['Kawa z tonikiem', 'Coffee tonic', 'Кава з тоніком'],
  dessert: ['Kawy deserowe', 'Dessert coffee', 'Десертна кава'],
  world: ['Kawy świata', 'Coffee around the world', 'Кава світу'],
  seasonal: ['Kawy sezonowe', 'Seasonal coffee', 'Сезонна кава'],
};
const difficulty: Record<Lesson['difficulty'], CoffeeText> = {
  1: ['Łatwa', 'Easy', 'Легко'],
  2: ['Średnia', 'Intermediate', 'Середня складність'],
  3: ['Zaawansowana', 'Advanced', 'Складно'],
};
const paths: Record<string, string> = {
  heart:'M48 60C29 46 24 34 34 30q8-3 14 7 6-10 14-7c10 4 5 16-14 30Z',
  tulip:'M48 60Q24 48 34 41q9 7 14 5 5 2 14-5 10 7-14 19Zm0-17q-16-4-10-12l10 5 10-5q6 8-10 12Zm0-10q-9-3-6-9l6 3 6-3q3 6-6 9Z',
  rosetta:'M48 64c-20-6-25-15-18-18 8 6 13 4 18 10 5-6 10-4 18-10 7 3 2 12-18 18Zm0-12c-20-6-24-13-16-17 6 5 11 4 16 10 5-6 10-5 16-10 8 4 4 11-16 17Zm0-11c-14-6-16-13-8-14l8 8 8-8c8 1 6 8-8 14Z',
  swan:'M28 51q8 5 16 1c8-3 12-16 19-21 10-8 17-1 11 4-6 0-6-1-9 2-6 5-2 14-8 21-8 10-30 4-29-7Zm2-4q8-6 14-7c-4 8-10 10-14 7Zm-4-5q7-8 14-8-3 8-14 8Z',
  bear:'M30 40a8 8 0 1 1 9-8q8-3 17 0a8 8 0 1 1 10 8c8 17-3 24-18 24s-26-7-18-24Zm9 5v4h4v-4Zm14 0v4h4v-4Zm-7 8v4h5v-4Z',
  crescent:'M59 25a22 22 0 1 0 1 37C43 62 39 33 59 25Z',
};
const drinkColors: Record<string,string> = {
  milk:'#f0dbc2','oat-milk':'#e3bd93','soy-milk':'#eba98a','cold-brew':'#542d22',espresso:'#713d28',
  tonic:'#c58c42',ice:'#e7eaf0',water:'#ddd8be','vanilla-ice-cream':'#f9dfab','filter-coffee':'#77462d',
};

function LessonArt({ lesson }: { lesson: Lesson }) {
  if (lesson.category === 'latte-art') return <svg className="academy-art" viewBox="0 0 96 82" aria-hidden="true">
    <circle cx="48" cy="41" r="35" fill="#e7ceac"/><circle cx="48" cy="41" r="29" fill="#965b3b"/>
    <path d={paths[lesson.id] ?? paths[lesson.id.includes('rosetta') ? 'rosetta' : lesson.id.includes('tulip') ? 'tulip' : 'heart']} fill="#fff0d4" fillRule="evenodd"/>
  </svg>;
  const ingredients = lesson.ingredients.filter(item => item.id in drinkColors);
  const total = ingredients.reduce((sum, item) => sum + item.amount, 0);
  let y = 68;
  return <svg className="academy-art" viewBox="0 0 96 82" aria-hidden="true">
    <rect x="24" y="10" width="48" height="62" rx="7" fill="#dfba94"/>
    {ingredients.map(item => {
      const height = 47 * item.amount / total;
      y -= height;
      return <rect key={item.id} x="28" y={y} width="40" height={height} fill={drinkColors[item.id]}/>;
    })}
    {ingredients.length===0&&<path d="M28 57q20-43 40 0v11H28Z" fill="#734229"/>}
    <path d="M20 75h56" stroke="currentColor" opacity=".5"/>
  </svg>;
}

function LessonDetail({ lesson, progress, update, back }: {
  lesson: Lesson; progress: Progress; update: (change: Partial<Progress>) => boolean; back: () => void;
}) {
  const [servings, setServings] = useState(1);
  const [notes, setNotes] = useState(progress.notes);
  const [amounts, setAmounts] = useState(progress.amounts ?? {});
  const timer = useTimers().find(item => item.meta === 'academy/' + lesson.id);
  useTick(!!timer && !timer.paused && !timer.done);
  const time = timer ? Math.max(0, Math.ceil(remaining(timer))) : lesson.seconds;
  const clock = time === undefined ? '' : Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
  return <article className="lab-entry academy-detail">
    <button className="hc-ghost" onClick={back}>← {t(['Wróć do lekcji','Back to lessons','Назад до уроків'])}</button>
    <div className="academy-head"><LessonArt lesson={lesson}/><div>
      <h3>{t(lesson.title)}</h3><p>{t(categories[lesson.category])} · {t(difficulty[lesson.difficulty])}</p>
    </div></div>
    <div className="lab-buttons">
      <button aria-pressed={progress.favourite} onClick={() => update({ favourite: !progress.favourite })}>★ {t(['Ulubione','Favourite','Обране'])}</button>
      <button aria-pressed={progress.done} onClick={() => update({ done: !progress.done })}>✓ {t(['Ukończono','Completed','Завершено'])}</button>
    </div>
    <label className="hc-field">{t(['Mnożnik porcji','Serving multiplier','Множник порцій'])}
      <select className="hc-input" value={servings} onChange={event => setServings(Number(event.target.value))}>
        {[1,2,3,4].map(n => <option key={n} value={n}>×{n}</option>)}
      </select>
    </label>
    <h4>{t(['Składniki','Ingredients','Інгредієнти'])}</h4>
    <ul>{lesson.ingredients.map(item => <li key={item.id}>{scaleIngredient(progress.amounts?.[item.id] ?? item.amount, servings).toLocaleString(document.documentElement.lang)} {item.unit==='g'?t(['g','g','г']):t(['ml','ml','мл'])} · {t(ingredientNames[item.id])}</li>)}</ul>
    <p className="subtle">{t(['Sprzęt','Equipment','Обладнання'])} · {lesson.equipment.map(item => t(equipmentNames[item])).join(', ')}</p>
    {lesson.temperature && <p>{t(['Temperatura orientacyjna','Suggested temperature','Орієнтовна температура'])} · {lesson.temperature} °C</p>}
    <h4>{t(['Przygotowanie','Preparation','Приготування'])}</h4>
    <ol>{lesson.steps.map((step, index) => <li key={index}>{t(step)}</li>)}</ol>
    {lesson.variant && <p className="subtle">{t(lesson.variant)}</p>}
    {lesson.seconds !== undefined && <div className="lab-buttons">
      <output aria-label={t(['Czas','Time','Час'])}>{clock}</output>
      {!timer && <button onClick={() => addTimer(t(lesson.title), lesson.seconds!, { meta: 'academy/' + lesson.id })}>{t(['Uruchom timer','Start timer','Запустити таймер'])}</button>}
      {timer && <>
        {!timer.done && <button onClick={() => actOn(timer.id, 'pause')}>{timer.paused?t(['Wznów','Resume','Продовжити']):t(['Pauza','Pause','Пауза'])}</button>}
        <button onClick={() => actOn(timer.id, 'del')}>{t(['Zakończ timer','End timer','Завершити таймер'])}</button>
      </>}
    </div>}
    {servings>1 && <p className="subtle">{t(['Podziel na pojedyncze partie. Opis kroków dotyczy jednej partii.', 'Prepare in individual batches. The steps describe one batch.', 'Розділіть на окремі партії. Кроки описують одну партію.'])}</p>}
    <form onSubmit={event => { event.preventDefault(); update({ notes, amounts }); }}>
      <details className="details-card">
        <summary>{t(['Zmień ilości dla jednej partii','Edit amounts for one batch','Змінити кількості для однієї партії'])}</summary>
        {lesson.ingredients.map(item => <label className="hc-field" key={item.id}>
          {t(ingredientNames[item.id])} ({item.unit})
          <input className="hc-input" type="number" min="0.01" max="5000" step="0.01" value={Number.isNaN(amounts[item.id]) ? '' : amounts[item.id] ?? item.amount}
            onChange={event => setAmounts({ ...amounts, [item.id]: event.currentTarget.valueAsNumber })} required/>
        </label>)}
      </details>
      <label className="hc-field">{t(['Moje proporcje i notatki','My ratios and notes','Мої пропорції й нотатки'])}
        <textarea className="hc-input" value={notes} onChange={event => setNotes(event.target.value)} maxLength={1200} rows={3}/>
      </label>
      <button className="hc-ghost" type="submit" disabled={notes === progress.notes && Object.entries(amounts).every(([id, amount]) => amount === progress.amounts?.[id])}>{t(['Zapisz mój wariant','Save my variation','Зберегти мій варіант'])}</button>
    </form>
  </article>;
}

export function BaristaAcademy() {
  const [state,setState] = useState(readAcademy);
  const [selected,setSelected] = useState<Lesson|null>(null);
  const [category,setCategory] = useState('');
  const [query,setQuery] = useState('');
  const [favourites,setFavourites] = useState(false);
  const [error,setError] = useState(false);
  useEffect(() => {
    const sync = (event: StorageEvent) => { if (event.key === ACADEMY_KEY || event.key === null) setState(readAcademy()); };
    window.addEventListener('storage',sync);
    return () => window.removeEventListener('storage',sync);
  },[]);
  const filtered = academyLessons.filter(lesson => (!category || lesson.category===category) &&
    (!favourites || state.entries[lesson.id]?.favourite) &&
    t(lesson.title).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const update = (change: Partial<Progress>) => {
    if (!selected) return false;
    const next = saveAcademy(selected.id,change);
    setError(!next);
    if (next) setState(next);
    return !!next;
  };
  return <section className="lab-stack barista-academy" aria-label={t(['Akademia Baristy','Barista Academy','Академія бариста'])}>
    {error && <p role="alert">{t(['Nie udało się zapisać postępu.','Could not save progress.','Не вдалося зберегти прогрес.'])}</p>}
    {selected ? <LessonDetail key={selected.id} lesson={selected} progress={state.entries[selected.id]??emptyProgress} update={update} back={() => {setSelected(null);setError(false);}}/> : <>
      <p role="status">{t(['Ukończono','Completed','Завершено'])} · {Object.values(state.entries).filter(item=>item.done).length}/{academyLessons.length}</p>
      <div className="lab-entry academy-filters">
        <label className="hc-field">{t(['Szukaj lekcji','Find lessons','Пошук уроків'])}<input className="hc-input" type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>
        <label className="hc-field">{t(['Kategoria','Category','Категорія'])}<select className="hc-input" value={category} onChange={event=>setCategory(event.target.value)}>
          <option value="">{t(['Wszystkie','All','Усі'])}</option>
          {Object.entries(categories).map(([id,title])=><option value={id} key={id}>{t(title)}</option>)}
        </select></label>
        <button className="hc-ghost" aria-pressed={favourites} onClick={()=>setFavourites(!favourites)}>★ {t(['Ulubione','Favourites','Обране'])}</button>
      </div>
      {filtered.length===0&&<p>{t(['Brak lekcji.','No lessons found.','Уроків не знайдено.'])}</p>}
      <div className="academy-list">{filtered.map(lesson => <button className="hc-ghost" type="button" key={lesson.id} onClick={()=>setSelected(lesson)}>
        <span>{t(lesson.title)}</span>{state.entries[lesson.id]?.done && <span aria-label={t(['Ukończono','Completed','Завершено'])}>✓</span>}
      </button>)}</div>
    </>}
  </section>;
}
