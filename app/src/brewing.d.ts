import type { Recipe } from './modules/coffee-lab-store';
/** Contract between React navigation and the retained, imperative brewing engine. */
export interface BrewStatus { running: boolean; method: string; seconds: number }
export type Screen = 'home' | 'timer' | 'equipment' | 'history' | 'rating' | 'tea';
export interface BrewingController { finish(): void; useRecipe(recipe: Recipe): void }
export function initBrewing(navigate:(screen: Screen)=>void, notify:(status:BrewStatus)=>void): BrewingController;
