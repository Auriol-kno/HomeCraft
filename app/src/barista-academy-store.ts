import { academyLessons } from './barista-academy-drinks.ts';

export const ACADEMY_KEY = 'homecraft.baristaAcademy.v1';
const known = new Map(academyLessons.map(lesson => [lesson.id, new Set(lesson.ingredients.map(item => item.id))]));
export type Progress = { favourite: boolean; done: boolean; notes: string; amounts?: Record<string, number> };
export type AcademyState = { v: 1; entries: Record<string, Progress> };
export const emptyProgress: Progress = { favourite: false, done: false, notes: '' };

export function parseAcademy(raw: string): AcademyState | null {
  try {
    const state = JSON.parse(raw) as AcademyState;
    if (state?.v !== 1 || !state.entries || typeof state.entries !== 'object' || Array.isArray(state.entries)) return null;
    const entries = Object.entries(state.entries);
    if (!entries.every(([id, item]) => known.has(id) && item && typeof item.favourite === 'boolean' &&
      typeof item.done === 'boolean' && typeof item.notes === 'string' && item.notes.length <= 1200 &&
      (item.amounts === undefined || (item.amounts && typeof item.amounts === 'object' && !Array.isArray(item.amounts) &&
        Object.entries(item.amounts).every(([ingredient, amount]) =>
          known.get(id)?.has(ingredient) && Number.isFinite(amount) && amount > 0 && amount <= 5000))))) return null;
    return { v: 1, entries: Object.fromEntries(entries) };
  } catch {
    return null;
  }
}

export function readAcademy(): AcademyState {
  try {
    return parseAcademy(localStorage.getItem(ACADEMY_KEY) ?? '') ?? { v: 1, entries: {} };
  } catch {
    return { v: 1, entries: {} };
  }
}

export function saveAcademy(id: string, change: Partial<Progress>): AcademyState | null {
  if (!known.has(id)) return null;
  try {
    const raw = localStorage.getItem(ACADEMY_KEY);
    const state: AcademyState | null = raw === null ? { v: 1 as const, entries: {} } : parseAcademy(raw);
    if (!state) return null;
    const next = { ...state, entries: { ...state.entries, [id]: { ...emptyProgress, ...state.entries[id], ...change } } };
    const serialized = JSON.stringify(next);
    if (!parseAcademy(serialized)) return null;
    localStorage.setItem(ACADEMY_KEY, serialized);
    return next;
  } catch {
    return null;
  }
}
