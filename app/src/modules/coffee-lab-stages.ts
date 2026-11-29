import { additionalMethods } from './coffee-lab-methods.ts';
import type { CoffeeText } from './coffee-lab-language.ts';

export const stageNames = {
  bloom: ['Blooming', 'Bloom', 'Передзмочування'],
  pour: ['Zalewanie', 'Pour', 'Вливання'],
  drain: ['Spływanie', 'Drawdown', 'Стікання'],
  steep: ['Zaparzanie', 'Steep', 'Настоювання'],
  release: ['Zwolnij zawór', 'Release the valve', 'Відкрийте клапан'],
  start: ['Uruchom przelew', 'Start the brewer', 'Запустіть кавоварку'],
  brew: ['Parzenie', 'Brewing', 'Заварювання'],
  break: ['Rozbij skorupę', 'Break the crust', 'Розбийте кірку'],
  cool: ['Studzenie', 'Cooling', 'Охолодження'],
  taste: ['Degustacja', 'Tasting', 'Дегустація'],
  finish: ['Gotowe', 'Done', 'Готово'],
  pre: ['Preinfuzja', 'Pre-infusion', 'Попереднє змочування'],
  extract: ['Ekstrakcja', 'Extraction', 'Екстракція'],
  stop: ['Okno docelowe', 'Target window', 'Цільовий час'],
  stir: ['Mieszanie', 'Stir', 'Перемішування'],
  press: ['Prasowanie', 'Press', 'Пресування'],
  wait: ['Pauza', 'Wait', 'Пауза'],
  heat: ['Podgrzewanie', 'Heating', 'Нагрівання'],
  flow: ['Przepływ', 'Flow', 'Потік'],
  foam: ['Pianka', 'Foam', 'Пінка'],
  serve: ['Przelewanie', 'Serve', 'Подача'],
} satisfies Record<string, CoffeeText>;
export type StageName = keyof typeof stageNames;
export type LabMethod = typeof additionalMethods[number];
export const labMethod = (id: string) => additionalMethods.find(method => method.id === id);

const guidance = {
  bloom: ['Zwilż równomiernie całą kawę.', 'Wet the entire bed evenly.', 'Рівномірно змочіть усю каву.'],
  pour: ['Dolewaj wodę spokojnie, od środka po okręgu.', 'Pour steadily in circles from the centre.', 'Повільно вливайте воду по колу від центру.'],
  drain: ['Pozwól wodzie spłynąć do serwera.', 'Let the water drain into the carafe.', 'Дайте воді стекти в сервер.'],
  steep: ['Pozostaw kawę do zaparzenia.', 'Let the coffee steep.', 'Дайте каві настоятися.'],
  release: ['Ustaw zaparzacz na serwerze lub otwórz zawór zgodnie z instrukcją modelu.', 'Seat the brewer on the carafe or open the valve as directed by its manual.', 'Поставте заварник на сервер або відкрийте клапан за інструкцією.'],
  start: ['Włącz cykl zgodnie z instrukcją urządzenia.', 'Start the cycle following the brewer manual.', 'Запустіть цикл за інструкцією кавоварки.'],
  brew: ['Poczekaj na koniec cyklu urządzenia.', 'Wait for the brewer to finish its cycle.', 'Дочекайтеся завершення циклу кавоварки.'],
  break: ['Rozbij skorupę łyżką i oceń aromat.', 'Break the crust with a spoon and assess the aroma.', 'Розбийте кірку ложкою та оцініть аромат.'],
  cool: ['Zbierz pianę i poczekaj, aż kawa ostygnie.', 'Skim the foam and let the coffee cool.', 'Зніміть піну й дайте каві охолонути.'],
} satisfies Partial<Record<StageName, CoffeeText>>;

export const preparation = {
  pour: ['Włóż filtr odpowiedni do drippera, przepłucz i opróżnij serwer.', 'Fit and rinse the correct filter, then empty the carafe.', 'Встановіть і промийте відповідний фільтр, потім спорожніть сервер.'],
  hybrid: ['Przepłucz filtr i ustaw zaparzacz tak, by zawór był zamknięty.', 'Rinse the filter and set up the brewer with the valve closed.', 'Промийте фільтр і встановіть заварник із закритим клапаном.'],
  automatic: ['Włóż filtr i napełnij zbiornik w granicach pojemności ekspresu.', 'Fit the filter and fill the tank within the brewer’s capacity.', 'Встановіть фільтр і наповніть бак у межах місткості кавоварки.'],
  tasting: ['Przygotuj kubek degustacyjny, wagę, wodę i łyżkę.', 'Prepare a tasting cup, scales, water and a spoon.', 'Підготуйте чашку для дегустації, ваги, воду й ложку.'],
} satisfies Record<LabMethod['kind'], CoffeeText>;

export const labTip: CoffeeText = ['Zmieniaj jeden parametr na raz i porównuj wyniki w dzienniku.', 'Change one variable at a time and compare results in the journal.', 'Змінюйте по одному параметру й порівнюйте результати в журналі.'];

const pourStarts = {
  chemex: [45, 165],
  kalita: [30, 135],
  origami: [30, 115],
  wilfa: [35, 140],
} as const;

/** Stages use the recipe's nominal end time, with a separate tasting step after cupping. */
export function labStages(method: LabMethod, total: number, bloomWater: number, water: number) {
  const starts: [number, keyof typeof guidance, number?][] = [];
  const scale = total / method.seconds;
  if (method.kind === 'pour') {
    const [bloom, drain] = pourStarts[method.id];
    starts.push([0, 'bloom', bloomWater], [bloom * scale, 'pour', water], [drain * scale, 'drain']);
  } else if (method.kind === 'hybrid') {
    starts.push([0, 'pour', water], [15 * scale, 'steep'], [total * .72, 'release']);
  } else if (method.kind === 'automatic') {
    starts.push([0, 'start'], [12 * scale, 'brew']);
  } else {
    starts.push([0, 'pour', water], [15 * scale, 'steep'], [total, 'break'], [total + 15, 'cool']);
    total += 240;
  }
  return starts.map(([start, name, grams], index) => ({
    a: Math.round(start), b: Math.round(starts[index + 1]?.[0] ?? total),
    name, instruction: guidance[name], grams,
  }));
}
