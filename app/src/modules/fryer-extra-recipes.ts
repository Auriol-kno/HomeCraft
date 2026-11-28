// Twenty additional popular Air Fryer recipes. Times are editorial starting points;
// check doneness early and use the internal-temperature targets for meat and fish.
import type { Dish, ModeId } from './fryer-data';

const dish = (id: string, n: string, c: string, m: ModeId, t: number, min: number, pre: boolean, s: number[], act: string, a: string, f: string, core: number | null, st: string[], tip = ''): Dish =>
  ({ id, n, c, m, t, min, pre, s, act, a, f, core, st, tip });

export const EXTRA_DISHES: Dish[] = [
  dish('udka-bez-kosci', 'Udka z kurczaka bez kości', 'Drób', 'AIRFRY', 195, 16, true, [.5], 'Obróć mięso', '4–6 kawałków', '1 łyżeczka oleju', 75,
    ['Osusz mięso i usuń luźne kawałki tłuszczu.', 'Natrzyj olejem, papryką, czosnkiem i solą.', 'Ułóż jedną warstwą i obróć w połowie.', 'Sprawdź termometrem najgrubszy kawałek.'], 'Po wyjęciu odstaw na 3 min.'),
  dish('stripsy-panko', 'Stripsy z kurczaka w panko', 'Drób', 'AIRFRY', 200, 12, true, [.5], 'Obróć stripsy', 'ok. 500 g', 'spray z oleju', 75,
    ['Pokrój pierś w równe paski.', 'Obtocz w mące, jajku i panko.', 'Spryskaj z obu stron olejem i ułóż luźno.', 'Obróć po 6 min i sprawdź temperaturę przed podaniem.'], 'Nie układaj warstwami — w razie potrzeby zrób dwie partie.'),
  dish('klopsiki', 'Klopsiki wołowo-wieprzowe', 'Mięso', 'AIRFRY', 190, 13, true, [.5], 'Potrząśnij kosz', '16 małych sztuk', 'spray z oleju', 71,
    ['Wymieszaj mięso z jajkiem, bułką tartą i przyprawami.', 'Uformuj kulki podobnej wielkości.', 'Ułóż z odstępami i potrząśnij w połowie.', 'Sprawdź temperaturę w środku największej sztuki.']),
  dish('poledwiczka', 'Polędwiczka wieprzowa', 'Mięso', 'ROAST', 190, 22, true, [.5], 'Obróć polędwiczkę', '1 szt. 450–550 g', '1 łyżeczka oleju', 63,
    ['Usuń błony, natrzyj olejem i przyprawami.', 'Podwiń cienki koniec, by kawałek miał równą grubość.', 'Obróć w połowie.', 'Wyjmij po osiągnięciu 63 °C i odpocznij 3 min.'], 'Temperatura może wzrosnąć podczas odpoczynku.'),
  dish('losos-kostki', 'Kawałki łososia', 'Ryby', 'AIRFRY', 190, 8, true, [.5], 'Delikatnie potrząśnij', 'ok. 450 g', '1 łyżeczka oleju', 63,
    ['Pokrój filet w kostki ok. 3 cm i osusz.', 'Wymieszaj z olejem, cytryną i przyprawami.', 'Rozłóż jedną warstwą.', 'Sprawdź gotowość po 7 min; środek powinien osiągnąć 63 °C.']),
  dish('tofu', 'Chrupiące tofu', 'Warzywa', 'AIRFRY', 195, 14, false, [.35, .7], 'Potrząśnij kosz', '400 g', '1 łyżeczka oleju + skrobia', null,
    ['Odciśnij tofu przez 15 min i pokrój w kostkę.', 'Wymieszaj z sosem sojowym, olejem i łyżeczką skrobi.', 'Rozłóż luźno i potrząśnij dwa razy.'], 'Sos dodaj po pieczeniu, aby tofu zostało chrupiące.'),
  dish('falafel', 'Falafel', 'Warzywa', 'AIRFRY', 190, 14, true, [.5], 'Obróć falafele', '12–14 sztuk', 'spray z oleju', null,
    ['Uformuj niewielkie, lekko spłaszczone kulki.', 'Schłodź 20 min, żeby masa się związała.', 'Spryskaj olejem i ułóż z odstępami.', 'Obróć w połowie.'], 'Masa z suchej, namoczonej ciecierzycy jest stabilniejsza niż z konserwowej.'),
  dish('halloumi', 'Halloumi z warzywami', 'Warzywa', 'AIRFRY', 190, 10, false, [.5], 'Potrząśnij kosz', '225 g sera + warzywa', '1 łyżeczka oliwy', null,
    ['Pokrój halloumi i warzywa w podobne kawałki.', 'Warzywa wymieszaj z oliwą, sera nie sól.', 'Ułóż jedną warstwą i potrząśnij w połowie.'], 'Podawaj od razu — halloumi twardnieje podczas stygnięcia.'),
  dish('cukinia-frytki', 'Frytki z cukinii', 'Warzywa', 'AIRFRY', 200, 11, true, [.5], 'Obróć frytki', '2 małe cukinie', 'spray z oleju', null,
    ['Pokrój cukinię w grube słupki i osusz.', 'Obtocz w jajku oraz panko z parmezanem.', 'Spryskaj olejem i ułóż bez stykania.', 'Obróć w połowie.']),
  dish('kukurydza-kolby', 'Kukurydza w kolbach', 'Warzywa', 'ROAST', 200, 13, true, [.5], 'Obróć kolby', '2–3 małe kolby', 'masło lub 1 łyżeczka oleju', null,
    ['Oczyść kolby; większe przekrój na pół.', 'Posmaruj cienko olejem lub masłem.', 'Obróć w połowie.', 'Po wyjęciu dopraw solą, limonką i ziołami.']),
  dish('ziemniak-pieczony', 'Ziemniak pieczony w całości', 'Ziemniaki', 'ROAST', 200, 40, true, [.5], 'Obróć ziemniaki', '3–4 średnie sztuki', '1 łyżeczka oleju', null,
    ['Wyszoruj i dokładnie osusz ziemniaki.', 'Nakłuj widelcem, natrzyj olejem i solą.', 'Obróć po 20 min.', 'Sprawdź szpikulcem; środek ma być całkiem miękki.'], 'Duże sztuki mogą potrzebować dodatkowych 8–12 min.'),
  dish('placki-ziemniaczane', 'Placki ziemniaczane', 'Ziemniaki', 'AIRFRY', 200, 15, true, [.5], 'Obróć placki', '8 małych placków', 'olej pędzlem z obu stron', null,
    ['Odsącz starte ziemniaki i połącz z cebulą, jajkiem oraz mąką.', 'Uformuj cienkie placki na perforowanym papierze.', 'Posmaruj olejem z obu stron.', 'Obróć w połowie i zdejmij papier, jeśli placki są już zwarte.']),
  dish('quesadilla', 'Quesadilla z serem', 'Przekąski', 'AIRFRY', 190, 7, false, [.55], 'Obróć quesadillę', '2 tortille', 'bez oleju', null,
    ['Połóż ser i dodatki na połowie tortilli, złóż.', 'Zepnij wykałaczkami, aby nawiew jej nie otworzył.', 'Obróć ostrożnie po 4 min.', 'Odczekaj minutę przed krojeniem.']),
  dish('mozzarella-sticks', 'Paluszki mozzarella', 'Mrożonki', 'FROZEN', 200, 7, false, [.5], 'Obróć paluszki', '10–12 sztuk', 'spray z oleju', null,
    ['Piecz paluszki bez rozmrażania.', 'Rozłóż jedną warstwą i lekko spryskaj olejem.', 'Obróć w połowie.', 'Wyjmij, gdy panierka jest złota, zanim ser zacznie wypływać.']),
  dish('krazki-cebulowe', 'Krążki cebulowe', 'Mrożonki', 'FROZEN', 200, 9, false, [.5], 'Potrząśnij kosz', 'ok. 400 g', 'bez oleju', null,
    ['Wsyp zamrożone krążki luźną warstwą.', 'Potrząśnij w połowie.', 'Dopiekaj po 1 min do oczekiwanej chrupkości.']),
  dish('chipsy-tortilla', 'Chipsy z tortilli', 'Przekąski', 'AIRFRY', 180, 6, false, [.5], 'Potrząśnij kosz', '4 tortille', '1 łyżeczka oleju', null,
    ['Pokrój tortille w trójkąty.', 'Wymieszaj z minimalną ilością oleju i przyprawami.', 'Dociśnij kratką, jeśli urządzenie ją ma, bo lekkie kawałki może podnosić nawiew.', 'Potrząśnij w połowie i obserwuj ostatnią minutę.']),
  dish('chleb-czosnkowy', 'Chleb czosnkowy', 'Przekąski', 'BAKE', 180, 6, false, [], '', '1 mała bagietka', 'masło czosnkowe', null,
    ['Przekrój bagietkę wzdłuż lub na grube kromki.', 'Posmaruj masłem z czosnkiem i pietruszką.', 'Piecz do chrupiących brzegów.', 'Ser dodaj na ostatnie 2 min.']),
  dish('papryka-faszerowana', 'Papryka faszerowana mięsem', 'Mięso', 'ROAST', 180, 20, true, [], '', '4 połówki papryki', '1 łyżeczka oleju', 71,
    ['Mięso mielone podsmaż wcześniej z cebulą i przyprawami.', 'Wymieszaj z ugotowanym ryżem i napełnij połówki papryki.', 'Piecz w małej foremce lub bezpośrednio w koszu.', 'Posyp serem na ostatnie 3 min; farsz powinien osiągnąć 71 °C.']),
  dish('buleczki-cynamonowe', 'Bułeczki cynamonowe', 'Desery i wypieki', 'BAKE', 160, 13, true, [], '', '6 małych sztuk', '—', null,
    ['Ułóż bułeczki w foremce z odstępami.', 'Piecz na niższej temperaturze, aby środek zdążył się dopiec.', 'Sprawdź po 11 min; w razie potrzeby dodaj 2 min.', 'Lukier dodaj po lekkim przestudzeniu.']),
  dish('ciastka-banan-owies', 'Ciasteczka bananowo-owsiane', 'Desery i wypieki', 'BAKE', 160, 12, true, [], '', '8 małych ciastek', 'bez oleju', null,
    ['Rozgnieć dojrzałego banana i wymieszaj z płatkami oraz cynamonem.', 'Uformuj płaskie ciastka na perforowanym papierze.', 'Piecz do ściętego środka i rumianych brzegów.', 'Ostudź 5 min — wtedy stwardnieją.']),
];
