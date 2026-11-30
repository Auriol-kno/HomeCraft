export type Theme = 'editorial' | 'pastel' | 'technical';
export type Density = 'standard' | 'compact';
export type Language = 'pl' | 'en' | 'uk';
export type Mode = 'system' | 'light' | 'dark';
export interface Preferences { theme:Theme; density:Density; language:Language; mode:Mode }
const key='cremalab.preferences.v1';
const themes:Theme[]=['editorial','pastel','technical'];
const modes:Mode[]=['system','light','dark'];
const fallback:Preferences={theme:'editorial',density:'standard',language:'pl',mode:'light'};
export const readPreferences=():Preferences=>{try{const p=JSON.parse(localStorage.getItem(key)||'{}');const theme=p.theme as Theme;return {theme:themes.includes(theme)?theme:'editorial',density:p.density==='compact'?'compact':'standard',language:p.language==='en'||p.language==='uk'?p.language:'pl',mode:modes.includes(p.mode)?p.mode:'light'};}catch{return {...fallback};}};
const darkQuery=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null;
export const isDark=(p:Preferences)=>p.mode==='dark'||(p.mode==='system'&&!!darkQuery?.matches);
const bars:Record<Theme,[string,string]>={editorial:['#FFFDF9','#242522'],pastel:['#B9C9C4','#18211F'],technical:['#F1F2F0','#181C1A']};
export function applyPreferences(p:Preferences){const root=document.documentElement;root.dataset.theme=p.theme;root.dataset.density=p.density;root.dataset.mode=p.mode;root.lang=p.language;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',bars[p.theme][isDark(p)?1:0]);}
export function savePreferences(p:Preferences){applyPreferences(p);try{localStorage.setItem(key,JSON.stringify(p));}catch{}window.dispatchEvent(new CustomEvent('crema:preferences',{detail:p}));}
// Retired styles resolve to Editorial. Preserve explicitly selected Pastel and all other data.
try {const raw=JSON.parse(localStorage.getItem(key)||'null');if(raw&&typeof raw==='object'&&!themes.includes(raw.theme))localStorage.setItem(key,JSON.stringify({...raw,theme:'editorial'}));}catch{}
applyPreferences(readPreferences());
// Follow the phone when the mode is "system" (e.g. iOS switches to dark at sunset).
darkQuery?.addEventListener?.('change',()=>applyPreferences(readPreferences()));
