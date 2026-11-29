import { useSyncExternalStore } from 'react';
import { t } from './en';
export const ROBOT_KEY='homecraft.robot.device.v1';
const EVENT='homecraft:robot-device';
export const ROBOTS=[
 {id:'tm5',name:'Thermomix TM5',short:'TM5'},
 {id:'tm6',name:'Thermomix TM6',short:'TM6'},
 {id:'tm7',name:'Thermomix TM7',short:'TM7'},
 {id:'monsieur',name:'Monsieur Cuisine Smart',short:'Lidlomix'},
 {id:'cookit',name:'Bosch Cookit',short:'Cookit'},
 {id:'icoook',name:'MPM iCoook Pro MRK-58',short:'iCoook'},
 {id:'maxcook',name:'Zelmer MaxCook ZTR2000',short:'MaxCook'},
 {id:'cookeasy',name:'Kenwood CookEasy+',short:'CookEasy+'},
 {id:'other',name:'Inny robot kuchenny',short:'Robot'},
 {id:'none',name:'Nie posiadam',short:'Robot'}
] as const;
function read(){try{return ROBOTS.find(r=>r.id===localStorage.getItem(ROBOT_KEY))??ROBOTS[1];}catch{return ROBOTS[1];}}
function subscribe(fn:()=>void){window.addEventListener(EVENT,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener('storage',fn);};}
export function useRobot(){return useSyncExternalStore(subscribe,read,read);}
export function selectRobot(id:string){if(!ROBOTS.some(r=>r.id===id))return;try{localStorage.setItem(ROBOT_KEY,id);window.dispatchEvent(new Event(EVENT));}catch{}}
export function RobotPicker({settings=false}:{settings?:boolean}){const robot=useRobot();const id=settings?'settingsRobotDevice':'robotDevice';return <div className={settings?'hc-fryer-settings':'hc-fryer-picker hc-card'}><label htmlFor={id}>{t('Robot kuchenny')}</label><select id={id} value={robot.id} onChange={e=>selectRobot(e.target.value)}>{ROBOTS.map(r=><option key={r.id} value={r.id}>{t(r.name)}</option>)}</select></div>;}
export function RobotNotice(){return <div className="hc-card"><h3 className="hc-h3">{t('Zgodność przepisów')}</h3><p>{t('Instrukcje dla tego modelu nie są jeszcze zweryfikowane. Używaj instrukcji producenta. Ustawienia TM6 nie są automatycznie przenoszone.')}</p></div>;}
