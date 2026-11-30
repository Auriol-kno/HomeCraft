import { useEffect, useRef, useState, type ReactNode } from 'react';
import { t } from './en';
import { actOn, clock, remaining, TOAST_EVENT, useTick, useTimers } from './timers';

export function Icon({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}
export const ICONS = {
  dishes: 'M4 11h16a8 8 0 0 1-16 0Zm3-6c0 1.5 1 1.5 1 3m4-3c0 1.5 1 1.5 1 3m4-3c0 1.5 1 1.5 1 3',
  timer: 'M9 2h6m-3 0v3m7 0 2 2M12 9v5l3 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  modes: 'M3 6h18M3 12h18M3 18h18M8 3v6m8 0v6m-8 3v3',
  egg: 'M12 3C8 3 5 10 5 14a7 7 0 0 0 14 0c0-4-3-11-7-11Z',
  pot: 'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6Zm-2 0h2m16 0h2M8 6c0-1.5 1-1.5 1-3m4 3c0-1.5 1-1.5 1-3',
  scale: 'M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0L6 7Zm12 0-3 7a3 3 0 0 0 6 0l-3-7Z',
  star: 'M12 17.3l-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z',
  close: 'M6 6l12 12M18 6 6 18',
  coffee: 'M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm12 1h2a3 3 0 0 1 0 6h-2M3 22h16M8 2v3m4-3v3',
  fryer: 'M5 9h14l-1.2 9a2 2 0 0 1-2 1.7H8.2a2 2 0 0 1-2-1.7L5 9Zm2-4h10a2 2 0 0 1 2 2v2H5V7a2 2 0 0 1 2-2Zm8 7v3',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  mixer: 'M6 3h11l-1 3H7L6 3ZM7 6l1 8a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3l1-8M17 7h2a2 2 0 0 1 0 4h-2M8 16l-3 4v1h14v-1l-3-4M10 19h4',
  book: 'M3 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-2H3V4Zm18 0h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-2h5V4ZM6 8h3m-3 4h3m6-4h3m-3 4h3',
  ingredients: 'M4 11h16l-2 9H6l-2-9ZM2 11h20M9 11 6 5m6 6V3m0 4 4-3m0 7 3-5M9 15v2m6-2v2',
  fridge: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM5 10h14M8 5v2m0 6v4',
};

/** Bottom sheet dialog used for dish details. */
export function Sheet({ overline, title, onClose, children, headExtra }: { overline?: string; title: string; onClose: () => void; children: ReactNode; headExtra?: ReactNode }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const close = useRef(onClose); close.current = onClose;
  const timers = useTimers(), alarmOpen = timers.some(timer => timer.done && !timer.ack);
  const hadAlarm = useRef(false);
  useEffect(() => { if (hadAlarm.current && !alarmOpen) closeBtn.current?.focus(); hadAlarm.current = alarmOpen; }, [alarmOpen]);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const inerted: HTMLElement[] = [];
    let branch: HTMLElement | null = sheet.current?.parentElement || null;
    while (branch?.parentElement) {
      for (const sibling of Array.from(branch.parentElement.children)) if (sibling !== branch && sibling instanceof HTMLElement && sibling.getAttribute('role') !== 'alertdialog' && !sibling.inert) { sibling.inert = true; inerted.push(sibling); }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }
    const onKey = (e: KeyboardEvent) => {
      const modal = document.querySelector<HTMLElement>('.hc-alarm[role="alertdialog"]') || sheet.current;
      if (e.key === 'Escape') { if (modal === sheet.current) { e.preventDefault(); close.current(); } return; }
      if (e.key !== 'Tab') return;
      const targets = Array.from(modal?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])') || []).filter(el => el.getClientRects().length > 0);
      const first=targets[0], last=targets[targets.length-1];
      if (!first) { e.preventDefault(); modal?.focus(); return; }
      if (!modal?.contains(document.activeElement) || (e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) { e.preventDefault(); (e.shiftKey?last:first).focus(); }
    };
    document.addEventListener('keydown',onKey);closeBtn.current?.focus();
    return () => {document.removeEventListener('keydown',onKey);inerted.forEach(el=>{el.inert=false;});if(opener?.isConnected)opener.focus();};
  }, []);
  return <div className="hc-scrim" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div ref={sheet} tabIndex={-1} className="hc-sheet" role="dialog" aria-modal="true" aria-labelledby="hc-sheet-title">
      <div className="hc-grab" />
      <div className="hc-sheet-head">
        <div>{overline && <p className="overline">{overline}</p>}<h2 id="hc-sheet-title">{title}</h2></div>
        <div className="hc-row">{headExtra}<button className="hc-icon-btn" ref={closeBtn} onClick={onClose} aria-label={t('Zamknij')}><Icon d={ICONS.close} /></button></div>
      </div>
      {children}
    </div>
  </div>;
}

/** Full-screen alarm for any finished kitchen timer, whichever module is open. */
export function KitchenAlarm() {
  const timers = useTimers();
  const ringing = timers.filter(x => x.done && !x.ack);
  useEffect(() => { const old = document.title; if (ringing.length) document.title = '⏰ ' + t('GOTOWE'); return () => { document.title = old; }; }, [ringing.length]);
  if (!ringing.length) return null;
  return <div className="hc-alarm" role="alertdialog" aria-labelledby="hc-alarm-title">
    <div className="hc-alarm-big">{t('GOTOWE')}</div>
    <h2 id="hc-alarm-title">{ringing.map(x => x.name).join(', ')}</h2>
    <p>{t('Wyjmij jedzenie. Mięso sprawdź termometrem.')}</p>
    <button className="hc-primary" autoFocus onClick={() => ringing.forEach(x => actOn(x.id, 'ack'))}>{t('Wyłącz alarm')}</button>
    <button className="hc-ghost" onClick={() => ringing.forEach(x => actOn(x.id, 'plus2'))}>{t('Jeszcze 2 min')}</button>
  </div>;
}

/** Toast for "shake it now" reminders. */
export function Toaster() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    let timer = 0;
    const on = (e: Event) => { setMsg(String((e as CustomEvent).detail)); window.clearTimeout(timer); timer = window.setTimeout(() => setMsg(''), 6000); };
    window.addEventListener(TOAST_EVENT, on);
    return () => { window.removeEventListener(TOAST_EVENT, on); window.clearTimeout(timer); };
  }, []);
  return msg ? <div className="hc-toast" role="status">{msg}</div> : null;
}

/** Compact "next timer" pill shown in the module bar when a kitchen timer is running elsewhere. */
export function TimerPill({ onOpen }: { onOpen: () => void }) {
  const timers = useTimers();
  const active = timers.filter(x => !x.ack && !x.done);
  useTick(active.some(x => !x.paused));
  if (!active.length) return null;
  const next = [...active].sort((a, b) => remaining(a) - remaining(b))[0];
  return <button className="hc-pill" onClick={onOpen} aria-label={t('Timery kuchenne') + ': ' + next.name}><Icon d={ICONS.timer} /><b>{clock(remaining(next))}</b>{active.length > 1 && <span>+{active.length - 1}</span>}</button>;
}
