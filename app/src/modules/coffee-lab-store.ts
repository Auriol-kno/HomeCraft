import { isMethod, type MethodId } from '../recipes.ts';

export const ACTIVE_BREW_KEY = 'homecraft.activeBrew.v1';
export const LAB_KEY = 'homecraft.coffeeLab.v1';
export const LEGACY_KEY = 'cremalab.iphone.v3';
export const axes = ['aroma', 'aftertaste', 'sweetness', 'acidity', 'body', 'bitterness', 'balance', 'astringency'] as const;
export type Axis = typeof axes[number];
export type Sensory = Record<Axis, number>;
export interface BrewDetails {
  method: MethodId;
  bean: string;
  dose: number;
  water: number | null;
  yield: number | null;
  temp: number | null;
  seconds: number | null;
  grinder: string;
  machine: string;
  instructions: string;
  notes: string;
}
export interface Recipe extends BrewDetails { id: string; name: string }
export interface Cup extends BrewDetails {
  id: string;
  at: number;
  quality: number | null;
  sensory: Sensory | null;
  crema: { color: string; texture: string; seconds: number | null } | null;
  cost: number | null;
  caffeine: number | null;
}
export interface CoffeeLabData { v: 1; recipes: Recipe[]; cups: Cup[] }
const empty = (): CoffeeLabData => ({ v: 1, recipes: [], cups: [] });
const number = (v: unknown, min: number, max: number) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
const nullable = (v: unknown, min: number, max: number) => v === null || number(v, min, max);
const line = (v: unknown, max: number) => typeof v === 'string' && v.length <= max;
export const validBrewDetails = (d: BrewDetails) => d && isMethod(d.method) && line(d.bean, 160) && number(d.dose, .1, 500)
  && nullable(d.water, .1, 5000) && nullable(d.yield, .1, 5000) && nullable(d.temp, 0, 100)
  && nullable(d.seconds, 0, 86400) && line(d.grinder, 160) && line(d.machine, 160)
  && line(d.instructions, 4000) && line(d.notes, 4000);
export const validRecipe = (r: Recipe) => validBrewDetails(r) && line(r.id, 150) && !!r.id && line(r.name, 100) && !!r.name.trim() && (r.seconds === null || r.seconds >= 1);
export const validCup = (c: Cup) => validBrewDetails(c) && line(c.id, 150) && !!c.id && number(c.at, 0, 253402214399999)
  && nullable(c.quality, 1, 10) && nullable(c.cost, 0, 100000) && nullable(c.caffeine, 0, 10000)
  && (c.sensory === null || !!c.sensory && axes.every(axis => number(c.sensory?.[axis], 0, 10)))
  && (c.crema === null || c.method === 'espresso' && !!c.crema && line(c.crema.color, 80)
    && line(c.crema.texture, 80) && nullable(c.crema.seconds, 0, 3600));
function unique<T extends { id: string }>(rows: T[]) {
  return [...new Map(rows.map(row => [row.id, row])).values()];
}
export function parseLab(raw: string | null): CoffeeLabData | null {
  try {
    const d = JSON.parse(raw ?? 'null');
    if (d?.v !== 1 || !Array.isArray(d.recipes) || !Array.isArray(d.cups)) return null;
    if (!d.recipes.every(validRecipe) || !d.cups.every(validCup)) return null;
    if (unique<Recipe>(d.recipes).length !== d.recipes.length || unique<Cup>(d.cups).length !== d.cups.length) return null;
    return d;
  } catch { return null; }
}

export function migrateLab(legacy: string | null): CoffeeLabData {
  const data = empty();
  try {
    const history = JSON.parse(legacy ?? 'null')?.hist;
    if (!Array.isArray(history)) return data;
    const cups: Cup[] = history.flatMap(h => {
      if (!h || !isMethod(h.method)) return [];
      const id = typeof h.brewId === 'string' && h.brewId ? h.brewId : 'legacy:' + [h.ts, h.method, h.dose, h.ratio, h.time, h.stars].join(':');
      const amount = Math.round(h.dose * h.ratio * 10) / 10;
      const cup: Cup = {
        id, at: h.ts, method: h.method, bean: typeof h.cn === 'string' ? h.cn.slice(0, 160) : '',
        dose: h.dose, water: h.method === 'espresso' ? null : amount, yield: h.method === 'espresso' ? amount : null,
        temp: h.temp ?? null, seconds: h.time ?? null,
        grinder: h.grinder === 'lelit' ? 'LELIT William' : h.grinder === 'kpro' ? '1Zpresso K-Pro' : '',
        machine: '', instructions: '', notes: '', quality: number(h.stars, 1, 5) ? h.stars * 2 : null,
        sensory: null, crema: null, cost: null, caffeine: null,
      };
      return validCup(cup) ? [cup] : [];
    });
    data.cups = unique(cups);
  } catch { /* Leave unreadable legacy data untouched. */ }
  return data;
}
export function readLab(storage: Pick<Storage, 'getItem'> = localStorage) {
  try {
    const raw = storage.getItem(LAB_KEY);
    return raw === null ? migrateLab(storage.getItem(LEGACY_KEY)) : parseLab(raw) ?? empty();
  } catch { return empty(); }
}
export function updateLab(update: (data: CoffeeLabData) => CoffeeLabData) {
  try {
    const raw = localStorage.getItem(LAB_KEY);
    const current = raw === null ? migrateLab(localStorage.getItem(LEGACY_KEY)) : parseLab(raw);
    if (!current) return false;
    const next = update(current);
    if (next === current && raw !== null) return true;
    localStorage.setItem(LAB_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('homecraft:coffee-lab'));
    return true;
  } catch { return false; }
}
export const newLabId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export function updateCup(cup: Cup, replace = false) {
  return validCup(cup) && updateLab(data => {
    const exists = data.cups.some(previous => previous.id === cup.id);
    if (exists && !replace) return data;
    const cups = exists ? data.cups.map(previous => previous.id === cup.id ? cup : previous) : [cup, ...data.cups];
    return { ...data, cups };
  });
}
export function localDay(at: number) {
  const date = new Date(at);
  return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
export const monthCups = (cups: Cup[], year: number, month: number) => {
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 1).getTime();
  return cups.filter(cup => cup.at >= start && cup.at < end);
};
export function monthStats(cups: Cup[]) {
  const methods = new Map<MethodId, number>();
  for (const cup of cups) methods.set(cup.method, (methods.get(cup.method) ?? 0) + 1);
  const sum = (key: 'dose' | 'cost' | 'caffeine') => cups.reduce((total, cup) => total + (cup[key] ?? 0), 0);
  const knownCost = cups.filter(cup => cup.cost !== null).length;
  const knownCaffeine = cups.filter(cup => cup.caffeine !== null).length;
  return { count: cups.length, methods, grams: sum('dose'), cost: sum('cost'), caffeine: sum('caffeine'), knownCost, knownCaffeine };
}

const csvCell = (cell: unknown) => {
  const str = String(cell ?? '');
  const sanitized = typeof cell === 'string' && (/^[\t\r\n]/.test(str) || /^\s*[=+\-@]/.test(str)) ? "'" + str : str;
  return '"' + sanitized.replaceAll('"', '""') + '"';
};
export function journalCsv(cups: Cup[]) {
  const header = ['date', 'method', 'bean', 'dose_g', 'water_g', 'yield_g', 'temperature_c', 'seconds', 'grinder', 'machine', 'instructions', 'notes', 'quality', 'cost_pln', 'caffeine_mg', ...axes, 'crema_color', 'crema_texture', 'crema_seconds'];
  return [header, ...cups.map(c => [
    new Date(c.at).toISOString(), c.method, c.bean, c.dose, c.water, c.yield, c.temp, c.seconds, c.grinder, c.machine,
    c.instructions, c.notes, c.quality, c.cost, c.caffeine, ...axes.map(axis => c.sensory?.[axis]), c.crema?.color, c.crema?.texture, c.crema?.seconds,
  ])].map(row => row.map(csvCell).join(',')).join('\r\n');
}
