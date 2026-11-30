import { useEffect, useState, type FormEvent } from 'react';
import { M, ORDER, type MethodId } from '../recipes';
import { coffeeText as t, type CoffeeText } from './coffee-lab-language';
import { axes, journalCsv, LAB_KEY, localDay, monthCups, monthStats, newLabId, readLab, updateCup, updateLab, validRecipe, type BrewDetails, type Cup, type Recipe, type Sensory } from './coffee-lab-store';
import { Icon, ICONS } from './ui';
import { CoffeeAtlas, CoffeeReading } from './CoffeeLabReading';
import { useSelectedGear } from './CoffeeGear';

import { BaristaAcademy } from './BaristaAcademy';
import { nav, type LabTab } from './coffee-lab-nav';
const labIcons: Record<LabTab,string> = {
 academy:'M2 9l10-5 10 5-10 5L2 9Zm4 2v5l6 3 6-3v-5m4-2v7',
 recipes: ICONS.book, journal:'M5 3h13v18H5zM8 3v18m3-13h4m-4 4h4',
 calendar:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4', tasting: ICONS.star,
 atlas:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 reading:'M12 4a8 8 0 1 1-8 8m0-7v5h5m3-3v5l3 2',
};
const labels = {
  method: ['Metoda', 'Method', 'Метод'],
  name: ['Nazwa przepisu', 'Recipe name', 'Назва рецепта'],
  bean: ['Ziarno', 'Coffee beans', 'Кавові зерна'],
  dose: ['Dawka (g)', 'Dose (g)', 'Доза (г)'],
  water: ['Woda (g)', 'Water (g)', 'Вода (г)'],
  yield: ['Napój (g)', 'Yield (g)', 'Вихід напою (г)'],
  temp: ['Temperatura (°C)', 'Temperature (°C)', 'Температура (°C)'],
  seconds: ['Czas (s)', 'Time (s)', 'Час (с)'],
  grinder: ['Młynek i ustawienia', 'Grinder and settings', 'Млинок і налаштування'],
  machine: ['Ekspres i ustawienia', 'Machine and settings', 'Кавоварка й налаштування'],
  instructions: ['Instrukcje', 'Instructions', 'Інструкції'],
  notes: ['Notatki', 'Notes', 'Нотатки'],
  save: ['Zapisz', 'Save', 'Зберегти'],
  cancel: ['Anuluj', 'Cancel', 'Скасувати'],
  edit: ['Edytuj', 'Edit', 'Редагувати'],
  remove: ['Usuń', 'Delete', 'Видалити'],
  saved: ['Zapisano.', 'Saved.', 'Збережено.'],
  error: ['Nie udało się zapisać danych. Sprawdź pola i miejsce w pamięci.', 'Could not save. Check the fields and available storage.', 'Не вдалося зберегти. Перевірте поля та доступне місце.'],
  quality: ['Ocena ogólna (1–10)', 'Overall quality (1–10)', 'Загальна оцінка (1–10)'],
  caffeine: ['Znana lub oszacowana kofeina (mg)', 'Known or estimated caffeine (mg)', 'Відомий або приблизний кофеїн (мг)'],
  cost: ['Koszt porcji (PLN)', 'Cost per serving (PLN)', 'Вартість порції (PLN)'],
  noCups: ['Brak wpisów w dzienniku.', 'The journal is empty.', 'У щоденнику ще немає записів.'],
} satisfies Record<string, CoffeeText>;
const axisLabels = {
  aroma: ['Aromat', 'Aroma', 'Аромат'],
  aftertaste: ['Posmak', 'Aftertaste', 'Післясмак'],
  sweetness: ['Słodycz', 'Sweetness', 'Солодкість'],
  acidity: ['Kwasowość', 'Acidity', 'Кислотність'],
  body: ['Pełnia', 'Body', 'Тільність'],
  bitterness: ['Gorycz', 'Bitterness', 'Гіркота'],
  balance: ['Balans', 'Balance', 'Баланс'],
  astringency: ['Cierpkość', 'Astringency', 'Терпкість'],
} satisfies Record<typeof axes[number], CoffeeText>;
const locale = () => t(['pl-PL', 'en-GB', 'uk-UA']);
const methodName = (method: MethodId) => method === 'turkish' ? t(['Po turecku', 'Turkish coffee', 'Кава по-турецьки']) : method === 'v60' ? 'Hario V60' : M[method].name;

function exportJournal(cups: Cup[]) {
  const url = URL.createObjectURL(new Blob(['\ufeff', journalCsv(cups)], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `homecraft-coffee-${localDay(Date.now())}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Field({ name, label, value, min, max, step = 'any', required, type, placeholder }: {
  name: string; label: CoffeeText; value?: string | number | null; min?: number; max?: number; step?: string | number;
  required?: boolean; type?: 'date' | 'time' | 'text' | 'number'; placeholder?: string;
}) {
  return <label className="lab-field"><span>{t(label)}</span>
    <input name={name} type={type ?? (min === undefined ? 'text' : 'number')} defaultValue={value ?? ''} min={min} max={max}
      step={step} maxLength={type || min !== undefined ? undefined : name === 'name' ? 100 : name.startsWith('crema') ? 80 : 160} required={required} placeholder={placeholder} />
  </label>;
}
const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();
const numeric = (form: FormData, key: string) => text(form, key) ? Number(form.get(key)) : null;

function BrewForm({ recipe, item, save, cancel }: {
  recipe: boolean; item?: Recipe | Cup; save: (item: Recipe | Cup) => boolean; cancel: () => void;
}) {
  const selected = useSelectedGear();
  const cup = item && 'at' in item ? item : undefined;
  const [method, setMethod] = useState<MethodId>(item?.method ?? 'espresso');
  const [rate, setRate] = useState(!!cup?.sensory);
  const [failed, setFailed] = useState(false);
  const now = new Date(cup?.at ?? Date.now());
  const time = now.toTimeString().slice(0, 5);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const details: BrewDetails = {
      method, bean: text(f, 'bean'), dose: Number(f.get('dose')), water: numeric(f, 'water'),
      yield: numeric(f, 'yield'), temp: numeric(f, 'temp'), seconds: numeric(f, 'seconds'),
      grinder: text(f, 'grinder'), machine: text(f, 'machine'), instructions: text(f, 'instructions'), notes: text(f, 'notes'),
    };
    const id = item?.id ?? newLabId();
    if (recipe) {
      setFailed(!save({ ...details, id, name: text(f, 'name') }));
      return;
    }
    const date = text(f, 'date'), atTime = text(f, 'time');
    const hasSameTime = cup && date === localDay(cup.at) && atTime === time;
    const at = hasSameTime ? cup.at : new Date(`${date}T${atTime}:00`).getTime();
    const sensory = rate ? Object.fromEntries(axes.map(axis => [axis, Number(f.get(axis))])) as Sensory : null;
    const color = text(f, 'cremaColor'), texture = text(f, 'cremaTexture'), seconds = numeric(f, 'cremaSeconds');
    setFailed(!save({
      ...details, id, at, sensory, quality: numeric(f, 'quality'), cost: numeric(f, 'cost'), caffeine: numeric(f, 'caffeine'),
      crema: method === 'espresso' && (color || texture || seconds !== null) ? { color, texture, seconds } : null,
    }));
  }
  return <form className="lab-form" onSubmit={submit}>
    <div className="lab-fields">
      {recipe && <Field name="name" label={labels.name} value={item && 'name' in item ? item.name : ''} required />}
      <label className="lab-field"><span>{t(labels.method)}</span>
        <select name="method" value={method} onChange={e => setMethod(e.target.value as MethodId)}>
          {ORDER.map(id => <option key={id} value={id}>{methodName(id)}</option>)}
        </select>
      </label>
      {!recipe && <>
        <Field name="date" label={['Data', 'Date', 'Дата']} type="date" value={localDay(now.getTime())} required />
        <Field name="time" label={['Godzina', 'Time of day', 'Час доби']} type="time" value={time} required />
      </>}
      <Field name="bean" label={labels.bean} value={item?.bean} />
      <Field name="dose" label={labels.dose} value={item?.dose ?? M[method].presets[0].d ?? (method === 'espresso' ? 18 : 15)} min={.1} max={500} required />
      <Field name="water" label={labels.water} value={item?.water} min={.1} max={5000} />
      <Field name="yield" label={labels.yield} value={item?.yield} min={.1} max={5000} />
      <Field name="temp" label={labels.temp} value={item?.temp} min={0} max={100} />
      <Field name="seconds" label={labels.seconds} value={item?.seconds} min={recipe ? 1 : 0} max={86400} />
      <Field name="grinder" label={labels.grinder} value={item?.grinder ?? selected.grinder?.name} />
      <Field name="machine" label={labels.machine} value={item?.machine ?? (method === 'espresso' ? selected.machine?.name : '')} />
      {!recipe && <>
        <Field name="quality" label={labels.quality} value={cup?.quality} min={1} max={10} step={.5} />
        <Field name="cost" label={labels.cost} value={cup?.cost} min={0} max={100000} />
        <Field name="caffeine" label={labels.caffeine} value={cup?.caffeine} min={0} max={10000} />
      </>}
    </div>
    <label className="lab-field"><span>{t(labels.instructions)}</span><textarea name="instructions" maxLength={4000} defaultValue={item?.instructions} rows={2} /></label>
    <label className="lab-field"><span>{t(labels.notes)}</span><textarea name="notes" maxLength={4000} defaultValue={item?.notes} rows={2} /></label>
    {!recipe && <>
      <label className="lab-check"><input type="checkbox" checked={rate} onChange={e => setRate(e.target.checked)} />{t(['Dodaj profil sensoryczny (0–10)', 'Add a sensory profile (0–10)', 'Додати сенсорний профіль (0–10)'])}</label>
      {rate && <div className="lab-fields">{axes.map(axis => <Field key={axis} name={axis} label={axisLabels[axis]} value={cup?.sensory?.[axis]} min={0} max={10} step={.5} required />)}</div>}
      {method === 'espresso' && <details className="lab-crema" open={!!cup?.crema || undefined}>
        <summary>Crema</summary>
        <div className="lab-fields">
          <Field name="cremaColor" label={['Kolor cremy', 'Crema colour', 'Колір крема']} value={cup?.crema?.color} />
          <Field name="cremaTexture" label={['Tekstura cremy', 'Crema texture', 'Текстура крема']} value={cup?.crema?.texture} />
          <Field name="cremaSeconds" label={['Trwałość (s)', 'Persistence (s)', 'Стійкість (с)']} value={cup?.crema?.seconds} min={0} max={3600} />
        </div>
      </details>}
    </>}
    {failed && <p role="alert">{t(labels.error)}</p>}
    <div className="lab-buttons"><button className="lab-primary" type="submit">{t(labels.save)}</button><button type="button" onClick={cancel}>{t(labels.cancel)}</button></div>
  </form>;
}

function CupSummary({ cup }: { cup: Cup }) {
  return <div className="lab-details">
    <b>{cup.bean || methodName(cup.method)}</b>
    <small>{new Date(cup.at).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' })} · {methodName(cup.method)} · {cup.dose} g</small>
    {cup.notes && <p>{cup.notes}</p>}
    {cup.quality !== null && <small>{t(labels.quality)} · {cup.quality}</small>}
  </div>;
}

function Calendar({ cups }: { cups: Cup[] }) {
  const [month, setMonth] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1); });
  const [day, setDay] = useState<number | null>(null);
  const year = month.getFullYear(), m = month.getMonth();
  const active = monthCups(cups, year, m);
  const stats = monthStats(active);
  const offset = (month.getDay() + 6) % 7;
  const days = new Date(year, m + 1, 0).getDate();
  const counts = new Map<number, number>();
  for (const cup of active) {
    const n = new Date(cup.at).getDate();
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  const shift = (delta: number) => { setMonth(new Date(year, m + delta, 1)); setDay(null); };
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }));
  return <div className="lab-stack">
    <div className="lab-month">
      <button onClick={() => shift(-1)} aria-label={t(['Poprzedni miesiąc', 'Previous month', 'Попередній місяць'])}>‹</button>
      <h3 aria-live="polite">{month.toLocaleDateString(locale(), { month: 'long', year: 'numeric' })}</h3>
      <button onClick={() => shift(1)} aria-label={t(['Następny miesiąc', 'Next month', 'Наступний місяць'])}>›</button>
    </div>
    <div className="lab-calendar">
      {weekdays.map((name, i) => <small key={i}>{name}</small>)}
      {Array.from({ length: offset }, (_, i) => <span key={'gap' + i} />)}
      {Array.from({ length: days }, (_, i) => {
        const n = i + 1, count = counts.get(n) ?? 0;
        const label = new Date(year, m, n).toLocaleDateString(locale(), { dateStyle: 'long' });
        return <button key={n} aria-pressed={day === n} aria-label={`${label} · ${t(['Parzenia', 'Brews', 'Заварювання'])} ${count}`}
          onClick={() => setDay(day === n ? null : n)}>
          <b>{n}</b>{count > 0 && <small>{count}</small>}
        </button>;
      })}
    </div>
    {day !== null && <div className="lab-stack">{active.filter(cup => new Date(cup.at).getDate() === day).map(cup => <CupSummary key={cup.id} cup={cup} />)}
      {!counts.has(day) && <p>{t(['Brak parzeń tego dnia.', 'No brews on this date.', 'Цього дня каву не заварювали.'])}</p>}</div>}
    <section className="lab-statistics">
      <h3>{t(['Statystyki miesiąca', 'Monthly statistics', 'Статистика за місяць'])}</h3>
      <dl>
        <div><dt>{t(['Parzenia', 'Brews', 'Заварювання'])}</dt><dd>{stats.count}</dd></div>
        <div><dt>{t(['Zużyte ziarno', 'Beans used', 'Використані зерна'])}</dt><dd>{stats.grams.toLocaleString(locale())} g</dd></div>
        {stats.knownCost > 0 && <div><dt>{t(['Koszt', 'Cost', 'Вартість'])} ({stats.knownCost}/{stats.count})</dt><dd>{stats.cost.toLocaleString(locale(), { style: 'currency', currency: 'PLN' })}</dd></div>}
        {stats.knownCaffeine > 0 && <div><dt>{t(['Kofeina', 'Caffeine', 'Кофеїн'])} ({stats.knownCaffeine}/{stats.count})</dt><dd>{stats.caffeine.toLocaleString(locale())} mg</dd></div>}
      </dl>
      {stats.methods.size > 0 && <ul>{[...stats.methods.entries()].sort((a, b) => b[1] - a[1]).map(([id, count]) => <li key={id}>{methodName(id)} <b>{count}</b></li>)}</ul>}
    </section>
  </div>;
}

const point = (axis: number, r: number) => [100 + r * Math.sin(axis * Math.PI / 4), 100 - r * Math.cos(axis * Math.PI / 4)];
const polygon = (radii: number[]) => radii.map((r, axis) => point(axis, r).join(',')).join(' ');
function Tasting({ cups }: { cups: Cup[] }) {
  const rated = cups.filter(cup => cup.sensory !== null);
  const [firstId, setFirst] = useState('');
  const [secondId, setSecond] = useState('');
  const [draft, setDraft] = useState<{ axis: number; value: number; cup: string } | null>(null);
  const [editB,setEditB] = useState(false);
  const [saveError,setSaveError] = useState(false);
  if (rated.length === 0) return <p>{t(['Dodaj profil sensoryczny do wpisu w dzienniku, aby zobaczyć radar.', 'Add a sensory profile to a journal entry to see the radar.', 'Додайте сенсорний профіль до запису, щоб побачити радар.'])}</p>;
  const first = rated.find(cup => cup.id === firstId) ?? rated[0];
  const second = rated.find(cup => cup.id === secondId && cup.id !== first.id);
  const target = editB && second ? second : first;
  const write = (index: number, value: number) => {
    const ok=updateLab(data=>({...data,cups:data.cups.map(cup=>
      cup.id===target.id && cup.sensory ? {...cup,sensory:{...cup.sensory,[axes[index]]:value}} : cup)}));
    setSaveError(!ok);
  };
  const values = (cup: Cup) => axes.map((axis,i)=>draft?.cup===cup.id && draft.axis===i ? draft.value : cup.sensory![axis]);
  const readPoint = (e: React.PointerEvent<SVGSVGElement>, fixed?: number) => {
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return null;
    const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=pos.x-100,y=pos.y-100;
    const axis=fixed ?? (Math.round(Math.atan2(x,-y)*4/Math.PI)+8)%8;
    const angle=axis*Math.PI/4;
    return {axis,value:Math.max(0,Math.min(10,Math.round((x*Math.sin(angle)-y*Math.cos(angle))/8))),cup:target.id};
  };
  const options = (exclude?: string) => rated.filter(cup => cup.id !== exclude).map(cup =>
    <option key={cup.id} value={cup.id}>{cup.bean || methodName(cup.method)} · {new Date(cup.at).toLocaleString(locale(), { dateStyle: 'short', timeStyle: 'short' })}</option>);
  return <div className="lab-stack">
    <div className="lab-fields">
      <label className="lab-field">A<select aria-label={t(['Pierwsza degustacja', 'First tasting', 'Перша дегустація'])} value={first.id} onChange={e => setFirst(e.target.value)}>{options()}</select></label>
      <label className="lab-field">B<select aria-label={t(['Druga degustacja', 'Second tasting', 'Друга дегустація'])} value={second?.id ?? ''} onChange={e => setSecond(e.target.value)}>
        <option value="">{t(['Wybierz do porównania', 'Choose to compare', 'Виберіть для порівняння'])}</option>{options(first.id)}
      </select></label>
    </div>
    <p>{t(['Dotknij osi lub przeciągnij punkt, aby zmienić ocenę (0–10).','Tap an axis or drag a point to change its score (0–10).','Торкніться осі або перетягніть точку, щоб змінити оцінку (0–10).'])}</p>
    {second && <label>{t(['Edytuj profil','Edit profile','Редагувати профіль'])} <select value={editB?'B':'A'} onChange={e=>setEditB(e.target.value==='B')}><option>A</option><option>B</option></select></label>}
    {saveError && <p role="alert">{t(labels.error)}</p>}
    <svg className="lab-radar" viewBox="0 0 200 200" style={{touchAction:'none'}} role="group" aria-label={t(nav.tasting)}
      onPointerDown={e=>{if(!e.isPrimary || e.button!==0)return; e.currentTarget.setPointerCapture(e.pointerId);setDraft(readPoint(e));}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)&&draft)setDraft(readPoint(e,draft.axis));}}
      onPointerCancel={()=>setDraft(null)}
      onPointerUp={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)&&draft){const p=readPoint(e,draft.axis);if(p)write(p.axis,p.value);setDraft(null);}}}>
      {[2, 4, 6, 8, 10].map(n => <polygon key={n} className="lab-gridline" points={polygon(axes.map(() => n * 8))} />)}
      {axes.map((axis, i) => { const [x, y] = point(i, 80); const [tx, ty] = point(i, 91); return <g key={axis}><line className="lab-gridline" x1="100" y1="100" x2={x} y2={y}/><text x={tx} y={ty} textAnchor="middle" dominantBaseline="central">{i + 1}</text></g>; })}
      <polygon className="lab-radar-a" points={polygon(values(first).map(v=>v*8))} />
      {second && <polygon className="lab-radar-b" points={polygon(values(second).map(v=>v*8))} />}
      {values(target).map((v,i)=>{const [cx,cy]=point(i,v*8);return <circle key={axes[i]} cx={cx} cy={cy} r="2.8" fill="var(--ink)" stroke="var(--surface)" tabIndex={0} role="slider"
        aria-label={t(axisLabels[axes[i]])} aria-valuemin={0} aria-valuemax={10} aria-valuenow={v}
        onKeyDown={e=>{const delta={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(delta){e.preventDefault();write(i,Math.max(0,Math.min(10,v+delta)));}}}/>;})}
    </svg>
    <table className="lab-tasting-table">
      <thead><tr><th scope="col">{t(['Cecha (0–10)', 'Attribute (0–10)', 'Ознака (0–10)'])}</th><th scope="col">A</th>{second && <th scope="col">B</th>}</tr></thead>
      <tbody>
        {axes.map((axis, i) => <tr key={axis}><th scope="row">{i + 1}. {t(axisLabels[axis])}</th><td>{first.sensory?.[axis]}</td>{second && <td>{second.sensory?.[axis]}</td>}</tr>)}
        <tr><th scope="row">{t(labels.quality)}</th><td>{first.quality ?? '—'}</td>{second && <td>{second.quality ?? '—'}</td>}</tr>
        {(first.crema || second?.crema) && <tr><th scope="row">Crema</th>{[first, ...(second ? [second] : [])].map(cup => <td key={cup.id}>{[cup.crema?.color, cup.crema?.texture, cup.crema?.seconds != null ? cup.crema.seconds + ' s' : null].filter(Boolean).join(' · ') || '—'}</td>)}</tr>}
      </tbody>
    </table>
  </div>;
}

export function CoffeeLab({ onBrew, tab, onTab }: { tab: LabTab; onTab: (tab: LabTab) => void; onBrew: (recipe: Recipe) => void }) {
  useEffect(() => { setEdit(null); setNotice(null); }, [tab]);
  const [arrange,setArrange]=useState(false);
  const [picked,setPicked]=useState<LabTab|null>(null);
  const [order,setOrder]=useState<LabTab[]>(()=>{
    const defaults:LabTab[]=['tasting','journal','calendar','recipes','atlas','reading','academy'];
    try{const saved=JSON.parse(localStorage.getItem('homecraft.labMenu.v1')||'[]');
      return [...new Set([...saved.filter((id:LabTab)=>defaults.includes(id)),...defaults])] as LabTab[];
    }catch{return defaults;}
  });
  function selectTile(id:LabTab){
    if(!arrange){onTab(id);return;}
    if(!picked){setPicked(id);return;}
    const next=order.map(key=>key===id?picked:key===picked?id:key);
    setOrder(next);setPicked(null);
    try{localStorage.setItem('homecraft.labMenu.v1',JSON.stringify(next));}catch{setNotice(labels.error);}
  }
  const [data, setData] = useState(() => readLab());
  const [edit, setEdit] = useState<{ recipe: boolean; item?: Recipe | Cup } | null>(null);
  const [notice, setNotice] = useState<CoffeeText | null>(null);
  useEffect(() => {
    const refresh = () => setData(readLab());
    const storage = (event: StorageEvent) => { if (event.key === LAB_KEY || event.key === null) refresh(); };
    window.addEventListener('homecraft:coffee-lab', refresh);
    window.addEventListener('crema:data', refresh);
    window.addEventListener('storage', storage);
    return () => {
      window.removeEventListener('homecraft:coffee-lab', refresh);
      window.removeEventListener('crema:data', refresh);
      window.removeEventListener('storage', storage);
    };
  }, []);
  const cups = [...data.cups].sort((a, b) => b.at - a.at);
  const begin = (recipe: boolean, item?: Recipe | Cup) => { setEdit({ recipe, item }); setNotice(null); };
  const save = (item: Recipe | Cup) => {
    const ok = 'at' in item ? updateCup(item, true) : validRecipe(item) && updateLab(state => ({
      ...state, recipes: state.recipes.some(recipe => recipe.id === item.id) ? state.recipes.map(recipe => recipe.id === item.id ? item : recipe) : [...state.recipes, item],
    }));
    if (ok) { setEdit(null); setNotice(labels.saved); }
    return ok;
  };
  const remove = (recipe: boolean, id: string) => {
    if (!window.confirm(t(['Usunąć ten zapis z Coffee Lab?', 'Delete this Coffee Lab entry?', 'Видалити цей запис із Coffee Lab?']))) return;
    const ok = updateLab(state => recipe ? { ...state, recipes: state.recipes.filter(row => row.id !== id) } : { ...state, cups: state.cups.filter(row => row.id !== id) });
    setNotice(ok ? tRemoved : labels.error);
  };
  return <div className="lab-stack coffee-lab">
    <button className="hc-ghost" aria-pressed={arrange} onClick={()=>{setArrange(!arrange);setPicked(null);}}>{arrange?t(['Gotowe','Done','Готово']):t(['Zmień kolejność','Reorder tiles','Змінити порядок'])}</button>
    {arrange&&<p>{t(['Dotknij dwóch kafli, aby zamienić je miejscami.','Tap two tiles to swap them.','Торкніться двох плиток, щоб поміняти їх місцями.'])}</p>}
    <div className="hc-shortcut-grid coffee-lab-menu" role="group" aria-label="Coffee Lab">
      {order.map(id => <button key={id} aria-pressed={arrange?picked===id:undefined} aria-current={(arrange?picked:tab) === id ? 'page' : undefined}
        onClick={() => selectTile(id)}><Icon d={labIcons[id]}/><b>{t(nav[id])}</b></button>)}
    </div>
    {notice && <p role="status">{t(notice)}</p>}
    {edit ? <BrewForm key={edit.item?.id ?? tab} recipe={edit.recipe} item={edit.item} save={save} cancel={() => setEdit(null)} /> : <>
      {tab === 'recipes' && <>
        <button className="lab-primary" onClick={() => begin(true)}>{t(['Dodaj przepis', 'Add recipe', 'Додати рецепт'])}</button>
        {data.recipes.length === 0 && <p>{t(['Zapisz własne proporcje, ustawienia sprzętu i przebieg parzenia.', 'Save your own ratios, equipment settings and brewing instructions.', 'Зберігайте власні пропорції, налаштування обладнання й інструкції.'])}</p>}
        {data.recipes.map(recipe => <article className="lab-entry" key={recipe.id}>
          <div className="lab-details"><h3>{recipe.name}</h3><small>{methodName(recipe.method)} · {recipe.dose} g{recipe.bean && ' · ' + recipe.bean}</small>
            {recipe.instructions && <p>{recipe.instructions}</p>}</div>
          <div className="lab-buttons"><button className="lab-primary" onClick={() => onBrew(recipe)}>{t(['Parz według przepisu', 'Brew this recipe', 'Заварити за рецептом'])}</button>
            <button onClick={() => begin(true, recipe)}>{t(labels.edit)}</button><button onClick={() => remove(true, recipe.id)}>{t(labels.remove)}</button></div>
        </article>)}
      </>}
      {tab === 'journal' && <>
        <div className="lab-buttons"><button className="lab-primary" onClick={() => begin(false)}>{t(['Dodaj wpis', 'Add entry', 'Додати запис'])}</button>
          <button disabled={!cups.length} onClick={() => exportJournal(cups)}>{t(['Eksportuj CSV', 'Export CSV', 'Експорт CSV'])}</button></div>
        {cups.length === 0 && <p>{t(labels.noCups)}</p>}
        {cups.map(cup => <article className="lab-entry" key={cup.id}><CupSummary cup={cup} />
          <div className="lab-buttons"><button onClick={() => begin(false, cup)}>{t(labels.edit)}</button><button onClick={() => remove(false, cup.id)}>{t(labels.remove)}</button></div>
        </article>)}
      </>}
      {tab === 'calendar' && <Calendar cups={cups} />}
      {tab === 'tasting' && <Tasting cups={cups} />}
      {tab === 'atlas' && <CoffeeAtlas />}
      {tab === 'academy' && <BaristaAcademy />}
      {tab === 'reading' && <CoffeeReading />}
    </>}
  </div>;
}
const tRemoved: CoffeeText = ['Usunięto wpis.', 'Entry deleted.', 'Запис видалено.'];
