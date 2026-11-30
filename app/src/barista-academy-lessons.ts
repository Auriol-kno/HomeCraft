import { baristaAcademyLessons as initial } from './barista-academy-data.ts';
import type { CoffeeText } from './modules/coffee-lab-language';

export type Category = 'latte-art' | 'milk' | 'grind' | 'espresso' | 'cold' | 'tonic' | 'dessert' | 'world' | 'seasonal';
type Ingredient = { id: string; amount: number; unit: 'g' | 'ml' };
export type Lesson = {
  id: string;
  category: Category;
  title: CoffeeText;
  ingredients: readonly Ingredient[];
  equipment: readonly string[];
  steps: readonly CoffeeText[];
  difficulty: 1 | 2 | 3;
  seconds?: number;
  temperature?: number;
  variant?: CoffeeText;
};

const grams = (id: string, amount: number): Ingredient => ({ id, amount, unit: 'g' });
const ml = (id: string, amount: number): Ingredient => ({ id, amount, unit: 'ml' });
const triple = <T,>(text: { pl: T; en: T; uk: T }): [T, T, T] => [text.pl, text.en, text.uk];
const espresso = grams('espresso', 36);
const milk = ml('milk', 150);
const grounds = grams('ground-coffee', 18);
const ice = grams('ice', 90);

export const ingredientNames: Record<string, CoffeeText> = {
  'milk': ['Mleko', 'Milk', 'Молоко'],
  'espresso': ['Espresso', 'Espresso', 'Еспресо'],
  'ground-coffee': ['Kawa mielona', 'Ground coffee', 'Мелена кава'],
  'instant-coffee': ['Kawa rozpuszczalna', 'Instant coffee', 'Розчинна кава'],
  'water': ['Woda', 'Water', 'Вода'],
  'ice': ['Lód', 'Ice', 'Лід'],
  'tonic': ['Tonik', 'Tonic', 'Тонік'],
  'vanilla-ice-cream': ['Lody waniliowe', 'Vanilla ice cream', 'Ванільне морозиво'],
  'oat-milk': ['Napój owsiany', 'Oat drink', 'Вівсяний напій'],
  'soy-milk': ['Napój sojowy', 'Soy drink', 'Соєвий напій'],
  'almond-milk': ['Napój migdałowy', 'Almond drink', 'Мигдалевий напій'],
  'coconut-milk': ['Napój kokosowy', 'Coconut drink', 'Кокосовий напій'],
  'cold-brew': ['Cold brew', 'Cold brew', 'Колд-брю'],
  'filter-coffee': ['Kawa filtrowana', 'Filter coffee', 'Фільтр-кава'],
  'soda': ['Woda gazowana', 'Sparkling water', 'Газована вода'],
  'lime': ['Sok z limonki', 'Lime juice', 'Сік лайма'],
  'lemon': ['Sok z cytryny', 'Lemon juice', 'Лимонний сік'],
  'orange': ['Sok pomarańczowy', 'Orange juice', 'Апельсиновий сік'],
  'grapefruit': ['Sok grejpfrutowy', 'Grapefruit juice', 'Грейпфрутовий сік'],
  'tangerine': ['Sok mandarynkowy', 'Tangerine juice', 'Мандариновий сік'],
  'pineapple': ['Sok ananasowy', 'Pineapple juice', 'Ананасовий сік'],
  'sour-cherry': ['Syrop wiśniowy', 'Sour cherry syrup', 'Вишневий сироп'],
  'raspberry': ['Maliny', 'Raspberries', 'Малина'],
  'blackcurrant': ['Syrop porzeczkowy', 'Blackcurrant syrup', 'Смородиновий сироп'],
  'apple': ['Sok jabłkowy', 'Apple juice', 'Яблучний сік'],
  'pear': ['Sok gruszkowy', 'Pear juice', 'Грушевий сік'],
  'ginger': ['Syrop imbirowy', 'Ginger syrup', 'Імбирний сироп'],
  'vanilla': ['Syrop waniliowy', 'Vanilla syrup', 'Ванільний сироп'],
  'maple': ['Syrop klonowy', 'Maple syrup', 'Кленовий сироп'],
  'honey': ['Miód', 'Honey', 'Мед'],
  'cinnamon': ['Cynamon', 'Cinnamon', 'Кориця'],
  'cardamom': ['Kardamon', 'Cardamom', 'Кардамон'],
  'cocoa': ['Kakao', 'Cocoa powder', 'Какао'],
  'chocolate': ['Gorzka czekolada', 'Dark chocolate', 'Чорний шоколад'],
  'white-choc': ['Biała czekolada', 'White chocolate', 'Білий шоколад'],
  'cream': ['Śmietanka', 'Cream', 'Вершки'],
  'condensed': ['Słodzone mleko skondensowane', 'Sweetened condensed milk', 'Згущене молоко з цукром'],
  'pistachio': ['Pasta pistacjowa', 'Pistachio paste', 'Фісташкова паста'],
  'tahini': ['Tahini', 'Tahini', 'Тахіні'],
  'hazelnut': ['Pasta z orzechów laskowych', 'Hazelnut paste', 'Паста з фундука'],
  'pumpkin': ['Purée z dyni', 'Pumpkin purée', 'Гарбузове пюре'],
  'salt': ['Sól', 'Salt', 'Сіль'],
  'caramel': ['Sos karmelowy', 'Caramel sauce', 'Карамельний соус'],
  'sugar': ['Cukier', 'Sugar', 'Цукор'],
  'brown-sugar': ['Cukier trzcinowy', 'Brown sugar', 'Тростинний цукор'],
  'pepper': ['Czarny pieprz', 'Black pepper', 'Чорний перець'],
  'mint': ['Mięta', 'Mint', 'М’ята'],
  'rosemary': ['Rozmaryn', 'Rosemary', 'Розмарин'],
  'orange-zest': ['Skórka pomarańczowa', 'Orange zest', 'Апельсинова цедра'],
  'lavender': ['Syrop lawendowy', 'Lavender syrup', 'Лавандовий сироп'],
  'rose': ['Syrop różany', 'Rose syrup', 'Трояндовий сироп'],
  'biscuit': ['Herbatnik', 'Biscuit', 'Печиво'],
  'mascarpone': ['Mascarpone', 'Mascarpone', 'Маскарпоне'],
  'banana': ['Banan', 'Banana', 'Банан'],
  'dates': ['Daktyle bez pestek', 'Pitted dates', 'Фініки без кісточок'],
  'coconut': ['Wiórki kokosowe', 'Desiccated coconut', 'Кокосова стружка'],
  'matcha': ['Matcha', 'Matcha', 'Матча'],
  'oats': ['Płatki owsiane', 'Rolled oats', 'Вівсяні пластівці'],
  'spices': ['Przyprawa piernikowa', 'Gingerbread spice', 'Прянощі для пряників'],
};

export const equipmentNames: Record<string, CoffeeText> = {
  'steam-wand': ['Dysza pary', 'Steam wand', 'Парова трубка'],
  pitcher: ['Dzbanek', 'Pitcher', 'Пітчер'],
  thermometer: ['Termometr', 'Thermometer', 'Термометр'],
  'espresso-machine': ['Ekspres', 'Espresso machine', 'Кавоварка еспресо'],
  cup: ['Filiżanka', 'Cup', 'Чашка'],
  glass: ['Szklanka', 'Glass', 'Склянка'],
  grinder: ['Młynek', 'Grinder', 'Млинок'],
  scale: ['Waga', 'Scale', 'Ваги'],
  spoon: ['Łyżka', 'Spoon', 'Ложка'],
  jar: ['Słoik z pokrywką', 'Covered jar', 'Банка з кришкою'],
  filter: ['Filtr papierowy', 'Paper filter', 'Паперовий фільтр'],
  brewer: ['Dripper', 'Pour-over dripper', 'Пуровер'],
  pan: ['Mały rondel', 'Small saucepan', 'Невелика каструля'],
  blender: ['Blender', 'Blender', 'Блендер'],
  siphon: ['Syfon przeznaczony do nitro', 'Nitro-rated dispenser', 'Сифон для нітро-кави'],
  cezve: ['Tygielek', 'Cezve', 'Джезва'],
  phin: ['Filtr phin', 'Phin filter', 'Фільтр фін'],
};

const setup: CoffeeText = ['Przygotuj espresso i spień mleko na gładką mikropiankę. Przetrzyj dyszę po użyciu.', 'Pull espresso and steam the milk to glossy microfoam. Wipe the wand after use.', 'Приготуйте еспресо й збийте молоко до глянсової мікропіни. Протріть парову трубку після роботи.'];
const hotLiquid: CoffeeText = ['Trzymaj dłonie z dala od pary i sprawdź temperaturę przed piciem.', 'Keep hands clear of steam and check the temperature before drinking.', 'Тримайте руки подалі від пари та перевірте температуру перед питтям.'];
const keepCold: CoffeeText = ['Użyj schłodzonych składników i podaj od razu.', 'Use chilled ingredients and serve immediately.', 'Використовуйте охолоджені інгредієнти й подавайте одразу.'];
const compareShot: CoffeeText = ['Oceń smak po krótkim przestudzeniu. Zapisz wynik i zmieniaj jeden parametr naraz.', 'Taste after a short cooling period. Record the result and change one variable at a time.', 'Скуштуйте після короткого охолодження. Запишіть результат і змінюйте по одному параметру.'];
const dripperGear = ['brewer','filter','scale'];
const shotGear = ['espresso-machine','grinder','scale','cup'];
const milkGear = ['steam-wand','pitcher','thermometer','espresso-machine','cup'];

const existing: Lesson[] = initial
  .filter(lesson => !['cortado','flat-white','espresso-macchiato','americano'].includes(lesson.id))
  .map(lesson => ({
    id: lesson.id,
    title: triple(lesson.title),
    category: lesson.category,
    ingredients: lesson.ingredients,
    equipment: lesson.equipment,
    steps: [
      ...(lesson.category === 'latte-art' ? [setup] : []),
      ...lesson.instructions.pl.map((pl, index): CoffeeText => [pl, lesson.instructions.en[index], lesson.instructions.uk[index]]),
      lesson.category === 'latte-art' || lesson.category === 'milk' ? hotLiquid : keepCold,
    ],
    difficulty: lesson.id === 'swan' ? 3 : lesson.category === 'latte-art' ? 2 : 1,
    ...(lesson.category === 'latte-art' || lesson.category === 'milk' ? { temperature: 60 } : {}),
    variant: lesson.category === 'latte-art' || lesson.category === 'milk'
      ? ['Wypróbuj napój owsiany barista.', 'Try barista-style oat drink.', 'Спробуйте вівсяний напій для бариста.']
      : ['Porównaj to samo z łagodniejszą kawą.', 'Compare with a milder coffee.', 'Порівняйте з м’якшою кавою.'],
  }));

type Exercise = [id: string, title: CoffeeText, instruction: CoffeeText, difficulty: Lesson['difficulty']];
const patterns: Exercise[] = [
  ['winged-tulip',['Skrzydlaty tulipan','Winged tulip','Крилатий тюльпан'],['Zbuduj szeroką podstawę krótkim kołysaniem. Popchnij w nią dwie nieruchome plamy i przetnij środek.','Wiggle a wide base. Push two still dots into it and pull through the middle.','Створіть широку основу погойдуванням. Втисніть дві нерухомі плями й проведіть лінію крізь центр.'],3],
  ['inverted-tulip',['Odwrócony tulipan','Inverted tulip','Перевернутий тюльпан'],['Wylej mały tulipan blisko brzegu, obróć filiżankę o pół obrotu i dodaj naprzeciw niego pojedynczy płatek.','Pour a small tulip near the rim, rotate the cup halfway and add one opposing petal.','Налийте малий тюльпан біля краю, поверніть чашку на півоберта й додайте пелюстку навпроти.'],3],
  ['stacked-heart',['Podwójne serce','Double heart','Подвійне серце'],['Zrób duże koło, podnieś dzbanek i przerwij nalewanie. Wlej drugie, mniejsze koło za pierwszym i przetnij oba.','Pour a large circle, lift and stop. Pour a smaller circle behind it and cut through both.','Налийте велике коло, підніміть пітчер і зупиніться. Позаду налийте менше коло та перетніть обидва.'],2],
  ['slowsetta',['Rozeta z szerokimi liśćmi','Slowsetta','Розета з широким листям'],['Kołysz wolno, robiąc wyraźne poprzeczne pasma. Odsuwaj dzbanek dopiero po uformowaniu pierwszej pary liści.','Wiggle slowly to make distinct broad bands. Move back only after forming the first pair of leaves.','Гойдайте повільно, щоб утворити широкі смуги. Відводьте пітчер після першої пари листків.'],3],
  ['four-leaf',['Koniczyna','Four-leaf clover','Чотирилиста конюшина'],['Wylej cztery małe plamy przy wspólnym środku. Patyczkiem przeciągnij każdą plamę od środka na zewnątrz.','Pour four small dots around one centre. Use a clean pick to draw each one outwards from the centre.','Налийте чотири крапки довкола центру. Чистою паличкою проведіть від центру назовні крізь кожну.'],2],
  ['etched-flower',['Kwiat rysowany','Etched flower','Квітка, намальована піною'],['Zrób białe koło i patyczkiem narysuj na nim punkty z cremy. Przeciągnij każdy punkt ku środkowi.','Pour a white circle and dot it with crema using a clean pick. Pull each dot towards the middle.','Налийте біле коло й чистою паличкою поставте крапки крема. Проведіть кожну крапку до центру.'],2],
  ['crescent',['Półksiężyc','Crescent','Півмісяць'],['Rozlej mleko tuż przy brzegu. Prowadź dzióbek łukiem wzdłuż krawędzi, kończąc cienkim strumieniem.','Start the white shape near the rim. Trace an arc with the spout, finishing with a thin stream.','Почніть біля краю. Ведіть носик дугою вздовж бортика й завершіть тонкою цівкою.'],2],
  ['bear',['Miś','Bear','Ведмедик'],['Nalej jedno duże koło i dwie małe plamy po bokach u góry. Umocz patyczek w kawie i narysuj oczy oraz nos.','Pour one large circle and two small dots above its sides. Dip a clean pick in coffee to draw eyes and a nose.','Налийте велике коло й дві малі крапки вгорі з боків. Чистою паличкою з кавою намалюйте очі й ніс.'],2],
  ['wave',['Fala','Wave','Хвиля'],['Prowadź dzbanek w poprzek filiżanki jednym płynnym ruchem S. Zwolnij nad jaśniejszą częścią, aby poszerzyć grzbiet fali.','Trace one smooth S across the cup. Slow down over the white field to widen the crest.','Ведіть пітчер плавним рухом літерою S. Сповільніться над білим полем, щоб розширити гребінь.'],3],
  ['double-rosetta',['Dwie rozety','Double rosetta','Дві розети'],['Nalej krótką rozetę przy jednym brzegu. Przerwij strumień i wylej drugą, zostawiając ciemny pas pośrodku.','Pour a short rosetta near one edge. Stop and pour another, leaving a dark band between them.','Налийте коротку розету біля одного краю. Зупиніться й налийте другу, залишивши між ними темну смугу.'],3],
  ['pour-height',['Wysokość nalewania','Pour height','Висота наливання'],['Na tej samej filiżance porównaj cienki strumień z wysokości z nalewaniem tuż nad powierzchnią. Poszukaj chwili, w której mleko zostaje na wierzchu.','In one cup, compare a thin high stream with a pour just above the surface. Notice when the milk begins to stay on top.','В одній чашці порівняйте тонку високу цівку з наливанням над поверхнею. Помітьте, коли молоко лишається зверху.'],1],
  ['cup-tilt',['Pochylenie filiżanki','Cup tilt','Нахил чашки'],['Na początku pochyl filiżankę do dzbanka. Wyrównuj ją w miarę napełniania i obserwuj, jak ruch wpływa na położenie wzoru.','Tilt the cup towards the pitcher first. Level it as it fills and watch how the movement shifts the design.','Спочатку нахиліть чашку до пітчера. Вирівнюйте її під час наповнення й спостерігайте, як рух зміщує візерунок.'],1],
];

const milkDrills: [string, string, CoffeeText, CoffeeText][] = [
  ['oat-foam','oat-milk',['Mikropianka owsiana','Oat microfoam','Вівсяна мікропіна'],['Potrząśnij napojem barista. Napowietrz krótko, wprowadź wirowanie i wlej bez odkładania dzbanka.','Shake the barista oat drink. Aerate briefly, create a whirlpool and pour without setting the pitcher down.','Струсіть вівсяний напій для бариста. Коротко додайте повітря, створіть вихор і наливайте одразу.']],
  ['soy-foam','soy-milk',['Mikropianka sojowa','Soy microfoam','Соєва мікропіна'],['Spień krótko. Dodaj łyżkę napoju do lekko przestudzonego espresso i sprawdź, czy się nie rozwarstwia, zanim wlejesz resztę.','Steam briefly. Test a spoonful in slightly cooled espresso for separation before pouring the rest.','Коротко збийте. Додайте ложку до трохи охолодженого еспресо й перевірте, чи не розшаровується, перш ніж влити решту.']],
  ['almond-foam','almond-milk',['Mikropianka migdałowa','Almond microfoam','Мигдалева мікропіна'],['Wybierz napój do spieniania. Wprowadź niewiele powietrza i przetocz płyn w dzbanku, żeby ograniczyć duże pęcherze.','Choose a frothable drink. Add a little air and swirl the pitcher to limit large bubbles.','Виберіть напій для збивання. Додайте трохи повітря й покрутіть пітчер, щоб зменшити великі бульбашки.']],
  ['coconut-foam','coconut-milk',['Mikropianka kokosowa','Coconut microfoam','Кокосова мікропіна'],['Użyj napoju barista z kartonu. Zatrzymaj napowietrzanie, gdy objętość nieco wzrośnie, i od razu wlej do kawy.','Use a carton barista drink. Stop adding air once the volume grows slightly and pour straight into the coffee.','Використайте кокосовий напій для бариста. Коли об’єм трохи зросте, припиніть додавати повітря й одразу влийте в каву.']],
  ['thin-foam','milk',['Cienka mikropianka','Thin microfoam','Тонка мікропіна'],['Dodawaj powietrze tylko na początku, potem zanurz końcówkę i utrzymuj wir. Obserwuj cienką warstwę na boku dzbanka.','Add air only at the start, then submerge the tip and keep the vortex. Check for a thin film on the pitcher wall.','Додавайте повітря лише спочатку, потім занурте наконечник і підтримуйте вихор. Оцініть тонкий шар на стінці пітчера.']],
  ['glossy-foam','milk',['Ratowanie dużych bąbelków','Smoothing large bubbles','Вирівнювання великих бульбашок'],['Lekko stuknij dzbankiem o blat i zakręć mlekiem. Jeśli piana wciąż jest sztywna i oddzielona, użyj jej do napoju nakładanego łyżką.','Tap the pitcher gently and swirl. If foam is still rigid and separated, spoon it onto a drink instead.','Легко постукайте пітчером об стіл і покрутіть молоко. Якщо піна лишається твердою й відділеною, викладіть її на напій ложкою.']],
];

const extraction: Exercise[] = [
  ['fine-coarse',['Drobniej czy grubiej?','Finer or coarser?','Дрібніше чи грубіше?'],['Zaparz dwie porcje o tej samej masie naparu. Do drugiej ustaw młynek o mały krok drobniej i porównaj czas oraz smak.','Pull two shots to the same yield. Grind the second a small step finer and compare time and taste.','Заваріть дві порції з однаковим виходом. Другу змеліть на малий крок дрібніше й порівняйте час і смак.'],1],
  ['clump-distribution',['Rozbijanie grudek','Breaking up clumps','Розбивання грудочок'],['Przed ubiciem rozprowadź zmieloną kawę cienkimi igłami narzędzia WDT. Zacznij przy dnie, stopniowo przejdź ku powierzchni.','Before tamping, distribute grounds with a thin-needle WDT tool. Start near the bottom and work towards the surface.','Перед темперуванням розподіліть каву тонкими голками WDT. Почніть біля дна й поступово піднімайтеся до поверхні.'],2],
  ['level-tamp',['Równe ubicie','Level tamp','Рівне темперування'],['Oprzyj kolbę na stabilnej macie. Dociśnij tamper pionowo i sprawdź, czy obwód ciastka jest równo pod rantem.','Rest the portafilter on a stable mat. Tamp vertically and check the puck edge sits evenly below the rim.','Спирайте ріжок на стійкий килимок. Натисніть темпером вертикально й перевірте рівність краю таблетки.'],1],
  ['yield-compare',['Dwa uzyski','Two espresso yields','Два виходи еспресо'],['Na tej samej dawce porównaj 32 g i 42 g naparu. Dolej odrobinę wody do krótszej próbki przy drugiej degustacji.','With the same dose, compare 32 g and 42 g yields. Add a little water to the shorter shot for a second tasting.','За однакової дози порівняйте виходи 32 і 42 г. Для другого куштування додайте трохи води до коротшої порції.'],2],
  ['split-shot',['Podzielona ekstrakcja','Split-shot tasting','Дегустація частин екстракції'],['Zmieniaj filiżankę co 10 s podczas ekstrakcji. Spróbuj porcji osobno, następnie wymieszaj część każdej i spróbuj ponownie.','Switch cups every 10 s during extraction. Taste separately, then mix part of each and taste again.','Змінюйте чашку кожні 10 с під час екстракції. Скуштуйте окремо, потім змішайте частину кожної порції та спробуйте знову.'],3],
  ['shot-temperature',['Temperatura w dwóch próbach','Two-temperature comparison','Порівняння двох температур'],['Jeśli ekspres ma regulację, zacznij od zalecenia dla ziaren. W drugiej próbie przestaw temperaturę o 2 °C; zachowaj mielenie i uzysk.','If the machine is adjustable, start at the bean recommendation. Change by 2 °C on the second shot, keeping grind and yield.','Якщо кавоварка має регулювання, почніть із рекомендації для зерна. У другій пробі змініть температуру на 2 °C, зберігши помел і вихід.'],3],
  ['preinfusion',['Preinfuzja','Pre-infusion','Попереднє змочування'],['Jeśli ekspres pozwala, porównaj jego ustawienie fabryczne z dłuższą preinfuzją. Zapisz czas od początku i od pierwszej kropli.','If supported, compare the machine default with a longer pre-infusion. Record time from start and from first drip.','Якщо кавоварка це підтримує, порівняйте заводське налаштування з довшим змочуванням. Запишіть час від старту й від першої краплі.'],3],
  ['channeling',['Ślady kanałowania','Signs of channeling','Ознаки каналів у каві'],['Obserwuj strumień z bezdennej kolby z bezpiecznej odległości. W kolejnej próbie staranniej rozprowadź kawę, zachowując dawkę.','Watch a bottomless portafilter from a safe distance. Distribute the grounds more evenly on the second shot at the same dose.','Спостерігайте за бездонним ріжком із безпечної відстані. У другій пробі рівномірніше розподіліть каву за тієї ж дози.'],3],
  ['decaf-shot',['Kalibracja bezkofeinowej','Dial in a decaf shot','Налаштування кави без кофеїну'],['Zważ porcję ziaren bezkofeinowych i zaparz w proporcji 1:2. Następną próbę skoryguj według smaku i czasu, niezależnie od ustawienia dla innych ziaren.','Weigh a dose of decaf and brew at 1:2. Adjust the next shot by taste and time, independently of the setting for other beans.','Зважте порцію кави без кофеїну й заваріть у співвідношенні 1:2. Наступну пробу налаштуйте за смаком і часом незалежно від інших зерен.'],2],
  ['stirred-crema',['Wymieszaj espresso','Stirring espresso','Перемішування еспресо'],['Podziel świeże espresso na dwie filiżanki. Jedną porcję wymieszaj przed spróbowaniem; porównaj gorycz pierwszego łyku.','Split a fresh shot between two cups. Stir one before tasting and compare first-sip bitterness.','Розділіть свіже еспресо на дві чашки. Одну перемішайте перед куштуванням і порівняйте гіркоту першого ковтка.'],1],
  ['basket-dose',['Dawka a koszyk','Dose and basket fit','Доза й кошик'],['Sprawdź nominalną dawkę swojego koszyka. Zważ suchą porcję, wyrównaj ją i wykorzystaj procedurę kontroli luzu zalecaną przez producenta.','Check your basket’s rated dose. Weigh and level dry grounds, then check headspace with the procedure your manufacturer recommends.','Перевірте номінальну дозу кошика. Зважте й вирівняйте суху каву, перевірте зазор за інструкцією виробника.'],2],
  ['light-v-dark',['Jasne i ciemne palenie','Light and dark roasts','Світле й темне обсмаження'],['Ustaw każde ziarno osobno na taki sam uzysk. Zapisz różnicę mielenia i porównaj aromat przy podobnej temperaturze podania.','Dial each bean in separately for the same yield. Record grind differences and compare aroma at similar serving temperatures.','Налаштуйте кожне зерно окремо для однакового виходу. Запишіть різницю помелу й порівняйте аромат за схожої температури подавання.'],2],
];

const techniques: Lesson[] = [
  ...patterns.map(([id,title,instruction,difficulty]): Lesson => ({id,title,category:'latte-art',ingredients:[espresso,milk],equipment:milkGear,steps:[setup,instruction,hotLiquid],difficulty,temperature:60,variant:['Najpierw przećwicz ruch wodą nad pustą filiżanką.', 'Practise the motion with water over an empty cup first.', 'Спочатку відпрацюйте рух із водою над порожньою чашкою.']})),
  ...milkDrills.map(([id,ingredient,title,instruction]): Lesson => ({id,title,category:'milk',ingredients:[espresso,ml(ingredient,150)],equipment:milkGear,steps:[instruction,hotLiquid],difficulty:2,temperature:55,variant:['Porównaj samą piankę w białej filiżance.' , 'Compare the foam on its own in a white cup.', 'Порівняйте піну окремо в білій чашці.']})),
  ...extraction.map(([id,title,instruction,difficulty], index): Lesson => ({id,title,category:index<3?'grind':'espresso',ingredients:[{...grounds,amount:['fine-coarse','yield-compare','shot-temperature','preinfusion','channeling','light-v-dark'].includes(id)?36:18}],equipment:shotGear,steps:[instruction,compareShot],difficulty,seconds:30,variant:['Powtórz z ziarnami z innej palarni i porównaj zapiski.', 'Repeat with beans from another roaster and compare notes.', 'Повторіть із зерном іншого обсмажувача й порівняйте записи.']})),
];

export const techniqueLessons: readonly Lesson[] = [...existing, ...techniques];
export const baseIngredients = { espresso, ice, milk, grams, ml };
export const baristaGear = { dripperGear, shotGear };
