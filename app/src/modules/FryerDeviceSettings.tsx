import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { t } from './en';
import { CoffeeGearSettings } from './CoffeeGear';
import { FRYER_DEVICES, FRYER_DEVICE_EVENT, readFryerDevice, saveFryerDevice, type FryerDevice } from './fryer-device';

export function useFryerDevice(): [FryerDevice, (id: string) => void] {
  const [device, setDevice] = useState(readFryerDevice);
  useEffect(() => {
    const sync = () => setDevice(readFryerDevice());
    window.addEventListener(FRYER_DEVICE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(FRYER_DEVICE_EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  const select = (id: string) => {
    if (!saveFryerDevice(id)) return;
    setDevice(readFryerDevice());
    window.dispatchEvent(new CustomEvent(FRYER_DEVICE_EVENT, { detail: id }));
  };
  return [device, select];
}

export function FryerDevicePicker({ settings = false }: { settings?: boolean }) {
  const [device, select] = useFryerDevice();
  return <div className={settings ? 'hc-fryer-settings' : 'hc-fryer-picker hc-card'}>
    <label htmlFor={settings ? 'settingsFryerDevice' : 'fryerDevice'}>{t('Air Fryer')}</label>
    <select id={settings ? 'settingsFryerDevice' : 'fryerDevice'} value={device.id} onChange={e => select(e.target.value)} aria-label={t('Wybierz Air Fryer')}>
      {FRYER_DEVICES.map(d => <option key={d.id} value={d.id}>{d.short}</option>)}
    </select>
    <p><b>{device.kind}</b> · {device.capacity} · {device.minTemp}–{device.maxTemp} °C · {device.power}</p>
    {!settings && <><p className="subtle">{t(device.note)}</p><a href={device.source} target="_blank" rel="noreferrer">{t('Dane producenta')}</a></>}
  </div>;
}

function SettingsPanel() {
  return <fieldset className="device-settings">
    <legend>{t('Moje urządzenia')}</legend>
    <p className="subtle">{t('Wybory są wspólne z odpowiednimi zakładkami i zostają na tym urządzeniu.')}</p>
    <CoffeeGearSettings />
    <FryerDevicePicker settings />
    <div className="hc-fixed-device" aria-label={t('Robot kuchenny')}>
      <span>{t('Robot kuchenny')}</span><b>Thermomix TM6</b>
      <small>{t('Obecnie obsługiwany model')}</small>
    </div>
  </fieldset>;
}
export function FryerSettingsPanel() {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => { setSlot(document.getElementById('fryerDeviceSlot')); }, []);
  return slot ? createPortal(<SettingsPanel />, slot) : null;
}
