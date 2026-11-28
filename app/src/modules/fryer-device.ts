// Supported Air Fryer profiles. Technical ranges are sourced from manufacturer pages/manuals.
// The selected profile never rewrites recipes; it only adapts displayed settings to the appliance limit.
export const FRYER_DEVICE_KEY = 'homecraft.fryer.device.v1';
export const FRYER_DEVICE_EVENT = 'homecraft:fryer-device';
export const DEFAULT_FRYER_DEVICE_ID = 'cosori-turboblaze-6';

export interface FryerDevice {
  id: string;
  brand: string;
  model: string;
  short: string;
  kind: string;
  capacity: string;
  baskets: number;
  minTemp: number;
  maxTemp: number;
  power: string;
  smart: boolean;
  note: string;
  source: string;
}

export const FRYER_DEVICES: FryerDevice[] = [
  {
    id: 'cosori-turboblaze-6', brand: 'COSORI', model: 'TurboBlaze 6 l', short: 'COSORI TurboBlaze 6 l',
    kind: 'jeden kosz', capacity: '6 l', baskets: 1, minTemp: 30, maxTemp: 230, power: '1725 W', smart: false,
    note: 'Profil bazowy HomeCraft: szeroki zakres temperatur i tryby suszenia oraz wyrastania.',
    source: 'https://cosori.pl/products/cosori-turboblaze-chef-edition',
  },
  {
    id: 'philips-na332', brand: 'Philips', model: 'Ovi 3000 NA332/00', short: 'Philips Ovi NA332/00',
    kind: 'jeden kosz z okienkiem', capacity: '6,2 l', baskets: 1, minTemp: 40, maxTemp: 200, power: '1700 W', smart: false,
    note: 'Jednokomorowy model RapidAir Plus; ustawienia powyżej 200 °C są ograniczane do maksimum urządzenia.',
    source: 'https://www.philips.pl/c-p/NA332_00/3000-series-airfryer-6.2l',
  },
  {
    id: 'ninja-af400', brand: 'Ninja', model: 'Foodi MAX Dual Zone AF400EU', short: 'Ninja AF400EU',
    kind: 'dwa niezależne kosze', capacity: '9,5 l (2 × 4,75 l)', baskets: 2, minTemp: 40, maxTemp: 240, power: '2470 W', smart: false,
    note: 'Dwie strefy z synchronizacją zakończenia; porcję z przepisu rozdzielaj między kosze tylko wtedy, gdy produkt leży luźno.',
    source: 'https://ninjakitchen.pl/product/ninja-foodi-max-dual-zone-air-fryer-af400eu-zidAF400EU',
  },
  {
    id: 'ninja-af500', brand: 'Ninja', model: 'Foodi FlexDrawer AF500EU', short: 'Ninja FlexDrawer AF500EU',
    kind: 'duża komora z wyjmowaną przegrodą', capacity: '10,4 l', baskets: 2, minTemp: 40, maxTemp: 240, power: '2470 W', smart: false,
    note: 'MegaZone na większe produkty albo dwie strefy po włożeniu przegrody.',
    source: 'https://ninjakitchen.pl/produkt/ninja-foodi-flexdrawer-air-fryer-10-4l-af500eu/',
  },
  {
    id: 'tefal-ey905d', brand: 'Tefal', model: 'Dual Easy Fry & Grill EY905D', short: 'Tefal EY905D',
    kind: 'dwa kosze + grill', capacity: '8,3 l (5,2 + 3,1 l)', baskets: 2, minTemp: 40, maxTemp: 200, power: '2700 W', smart: false,
    note: 'Dwie niezależne szuflady i synchronizacja; większy kosz przyjmuj jako kosz główny przepisu.',
    source: 'https://www.tefal.pl/frytkownica-beztluszczowa-tefal-dual-easy-fry-grill-ey905d',
  },
  {
    id: 'xiaomi-smart-65', brand: 'Xiaomi', model: 'Smart Air Fryer 6.5L', short: 'Xiaomi Smart 6,5 l',
    kind: 'jeden kosz smart', capacity: '6,5 l', baskets: 1, minTemp: 40, maxTemp: 220, power: '1800 W', smart: true,
    note: 'Sterowanie pokrętłem i funkcje smart; zakres pozwala także na pracę w niższej temperaturze.',
    source: 'https://www.mi.com/pl/product/xiaomi-smart-air-fryer-6-5-liter/',
  },
  {
    id: 'bosch-maf671b1', brand: 'Bosch', model: 'Serie 6 MAF671B1', short: 'Bosch Serie 6 MAF671B1',
    kind: 'duży pojedynczy kosz z okienkiem', capacity: '7,2 l', baskets: 1, minTemp: 40, maxTemp: 200, power: '1800 W', smart: false,
    note: 'Duży kosz z okienkiem; ustawienia powyżej 200 °C są ograniczane do maksimum urządzenia.',
    source: 'https://www.bosch-home.pl/pl/product/drobny-sprzet-kuchenny/air-fryer/airfryer-z-jednym-koszem/MAF671B1',
  },
];

export type FryerDeviceId = typeof DEFAULT_FRYER_DEVICE_ID | string;
export interface FryerDeviceState { v: 1; id: string }
type ReadStore = Pick<Storage, 'getItem'>;
type WriteStore = Pick<Storage, 'setItem'>;
const known = (id: unknown): id is string => typeof id === 'string' && FRYER_DEVICES.some(d => d.id === id);

export function parseFryerDevice(raw: string | null): FryerDeviceState | null {
  try {
    const value = JSON.parse(raw || 'null');
    return value && value.v === 1 && known(value.id) ? { v: 1, id: value.id } : null;
  } catch { return null; }
}
export function readFryerDevice(store: ReadStore = localStorage): FryerDevice {
  const id = parseFryerDevice(store.getItem(FRYER_DEVICE_KEY))?.id ?? DEFAULT_FRYER_DEVICE_ID;
  return FRYER_DEVICES.find(d => d.id === id) ?? FRYER_DEVICES[0];
}
export function saveFryerDevice(id: string, store: WriteStore = localStorage): boolean {
  if (!known(id)) return false;
  try { store.setItem(FRYER_DEVICE_KEY, JSON.stringify({ v: 1, id })); return true; } catch { return false; }
}
export function settingForDevice(temp: number, device: FryerDevice) {
  const adjusted = temp < device.minTemp || temp > device.maxTemp;
  return { temp: Math.min(device.maxTemp, Math.max(device.minTemp, temp)), adjusted };
}
