import { useSyncExternalStore } from 'react';
import { t } from './en';
import { ROBOT_KEY, ROBOTS, isRobotId } from './robot-device';
const EVENT='homecraft:robot-device';
function read(){try{return ROBOTS.find(r=>r.id===localStorage.getItem(ROBOT_KEY))??ROBOTS[1];}catch{return ROBOTS[1];}}
function subscribe(fn:()=>void){window.addEventListener(EVENT,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener('storage',fn);};}
export function useRobot(){return useSyncExternalStore(subscribe,read,read);}
export function selectRobot(id:string){if(!isRobotId(id))return;try{localStorage.setItem(ROBOT_KEY,id);window.dispatchEvent(new Event(EVENT));}catch{}}
export function RobotPicker({settings=false}:{settings?:boolean}){const robot=useRobot();const id=settings?'settingsRobotDevice':'robotDevice';return <div className={settings?'hc-fryer-settings':'hc-fryer-picker hc-card'}><label htmlFor={id}>{t('Robot kuchenny')}</label><select id={id} value={robot.id} onChange={e=>selectRobot(e.target.value)}>{ROBOTS.map(r=><option key={r.id} value={r.id}>{t(r.name)}</option>)}</select></div>;}
export function RobotNotice(){return <div className="hc-card"><h3 className="hc-h3">{t('Zgodność przepisów')}</h3><p>{t('Instrukcje dla tego modelu nie są jeszcze zweryfikowane. Używaj instrukcji producenta. Ustawienia TM6 nie są automatycznie przenoszone.')}</p></div>;}
