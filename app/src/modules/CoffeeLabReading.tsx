import { coffeeText as t, type CoffeeText } from './coffee-lab-language';

const ingredients = {
  coffee: { name: ['Espresso', 'Espresso', 'Еспресо'], color: '#492619' },
  water: { name: ['Woda', 'Water', 'Вода'], color: '#8cb8c2' },
  milk: { name: ['Mleko', 'Milk', 'Молоко'], color: '#cbb496' },
  foam: { name: ['Mleczna pianka', 'Milk foam', 'Молочна піна'], color: '#f0d9ae' },
  crema: { name: ['Crema', 'Crema', 'Крема'], color: '#b76536' },
} satisfies Record<string, { name: CoffeeText; color: string }>;
type Ingredient = keyof typeof ingredients;
type Drink = { name: string; layers: [Ingredient, number][]; recipe: CoffeeText };
const drinks: Drink[] = [
  { name: 'Ristretto', layers: [['coffee', 23], ['crema', 4]], recipe: ['Na 18 g kawy zakończ ekstrakcję przy ok. 27 g naparu (1:1,5).', 'For 18 g of coffee, stop extraction around 27 g of yield (1:1.5).', 'На 18 г кави зупиніть екстракцію приблизно на 27 г напою (1:1,5).'] },
  { name: 'Espresso', layers: [['coffee', 32], ['crema', 4]], recipe: ['Z 18 g kawy uzyskaj ok. 36 g naparu (1:2). Crema tworzy się podczas parzenia.', 'Pull about 36 g from 18 g of coffee (1:2). Crema forms during extraction.', 'З 18 г кави отримайте близько 36 г напою (1:2). Крема утворюється під час екстракції.'] },
  { name: 'Lungo', layers: [['coffee', 50], ['crema', 4]], recipe: ['Z 18 g kawy uzyskaj ok. 54 g naparu (1:3), przepuszczając więcej wody przez kawę.', 'Pull about 54 g from 18 g of coffee (1:3) by passing more water through the grounds.', 'З 18 г кави отримайте близько 54 г напою (1:3), пропускаючи більше води крізь каву.'] },
  { name: 'Americano', layers: [['coffee', 36], ['water', 100]], recipe: ['Przygotuj ok. 36 g espresso i rozcieńcz mniej więcej 100 ml gorącej wody. Dostosuj wodę do smaku.', 'Prepare about 36 g of espresso and dilute with roughly 100 ml of hot water to taste.', 'Приготуйте близько 36 г еспресо й розбавте приблизно 100 мл гарячої води за смаком.'] },
  { name: 'Macchiato', layers: [['coffee', 36], ['foam', 10]], recipe: ['Na espresso połóż niewielką porcję mlecznej pianki.', 'Top an espresso with a small spoonful of milk foam.', 'Додайте до еспресо невелику ложку молочної піни.'] },
  { name: 'Cortado', layers: [['coffee', 36], ['milk', 36], ['foam', 4]], recipe: ['Dodaj zbliżoną objętość lekko spienionego mleka do espresso.', 'Add a similar volume of lightly textured milk to an espresso.', 'Додайте до еспресо приблизно такий самий об’єм злегка спіненого молока.'] },
  { name: 'Flat white', layers: [['coffee', 36], ['milk', 110], ['foam', 8]], recipe: ['Połącz podwójne espresso ze spienionym mlekiem o gładkiej fakturze. Zachowaj cienką warstwę mikropianki.', 'Combine a double espresso with silky steamed milk and a thin cap of microfoam.', 'З’єднайте подвійне еспресо з гладким спіненим молоком і тонким шаром мікропіни.'] },
  { name: 'Cappuccino', layers: [['coffee', 36], ['milk', 85], ['foam', 32]], recipe: ['Do espresso wlej spienione mleko z wyraźniejszą warstwą mikropianki.', 'Pour steamed milk with a more pronounced microfoam cap into an espresso.', 'Влийте в еспресо спінене молоко з виразнішим шаром мікропіни.'] },
  { name: 'Caffè latte', layers: [['coffee', 36], ['milk', 180], ['foam', 16]], recipe: ['Dodaj do espresso dużą porcję spienionego mleka. Podaj z cienką warstwą pianki.', 'Add a generous portion of steamed milk to an espresso and serve with a thin layer of foam.', 'Додайте до еспресо велику порцію спіненого молока й подавайте з тонким шаром піни.'] },
];
function CupIllustration({ drink, index }: { drink: Drink; index: number }) {
  const mask = `lab-drink-${index}`;
  const total = drink.layers.reduce((sum, [, amount]) => sum + amount, 0);
  const height = Math.min(64, 24 + total * .23);
  let y = 80;
  return <svg viewBox="0 0 116 94" aria-hidden="true">
    <defs><clipPath id={mask}><path d="M15 12h74l-7 50a22 22 0 0 1-22 19H44a22 22 0 0 1-22-19Z"/></clipPath></defs>
    <path className="lab-cup-handle" d="M87 24h7a12 12 0 0 1 0 24H84"/>
    <g clipPath={`url(#${mask})`}>
      {drink.layers.map(([kind, amount]) => {
        const h = height * amount / total;
        y -= h;
        return <rect key={kind} x="14" y={y} width="76" height={h + .5} fill={ingredients[kind].color} />;
      })}
    </g>
    <path className="lab-cup-outline" d="M15 12h74l-7 50a22 22 0 0 1-22 19H44a22 22 0 0 1-22-19ZM9 87h85"/>
  </svg>;
}
export function CoffeeAtlas() {
  return <div className="lab-stack">
    <p>{t(['Przekroje pokazują orientacyjne proporcje składników. W gotowej filiżance płyny się mieszają.', 'The cross-sections show approximate ingredient proportions. Liquids mix in the finished cup.', 'Розрізи показують приблизні пропорції складників. У готовій чашці рідини змішуються.'])}</p>
    <div className="lab-atlas">{drinks.map((drink, i) => <article className="lab-entry" key={drink.name}>
      <h3>{drink.name}</h3><CupIllustration drink={drink} index={i} />
      <ul>{drink.layers.map(([kind, amount]) => <li key={kind}><i style={{ background: ingredients[kind].color }} />
        {t(ingredients[kind].name)}{kind !== 'crema' && kind !== 'foam' && ` · ≈ ${amount + (kind === 'coffee' ? drink.layers.find(([layer]) => layer === 'crema')?.[1] ?? 0 : 0)} ${kind === 'coffee' ? 'g' : 'ml'}`}</li>)}</ul>
      <p>{t(drink.recipe)}</p>
    </article>)}</div>
  </div>;
}

const articles: { title: CoffeeText; body: CoffeeText }[] = [
  { title: ['Etiopia i Jemen', 'Ethiopia and Yemen', 'Ефіопія та Ємен'], body: [
    'Arabika pochodzi z Etiopii. W XV wieku w Jemenie parzono już napar z palonych, mielonych ziaren, a port Mokka pomógł rozprowadzić kawę po świecie.',
    'Arabica is native to Ethiopia. In fifteenth-century Yemen people were already brewing roasted, ground coffee, and the port of Mocha helped carry it abroad.',
    'Батьківщина арабіки — Ефіопія. У XV столітті в Ємені вже заварювали обсмажені мелені зерна, а порт Моха сприяв поширенню кави світом.',
  ] },
  { title: ['Papierowy filtr z Drezna', 'A paper filter from Dresden', 'Паперовий фільтр із Дрездена'], body: [
    'W 1908 roku Melitta Bentz opracowała filtr z papieru. Jej prototyp łączył metalowe naczynie z papierem, który zatrzymywał fusy.',
    'In 1908 Melitta Bentz developed a paper filter using a metal vessel and paper to catch the grounds.',
    'У 1908 році Мелітта Бенц розробила паперовий фільтр, використавши металеву посудину й папір, який затримував гущу.',
  ] },
  { title: ['Region i plantacja', 'Region and farm', 'Регіон і ферма'], body: [
    'Kraj jest pierwszą wskazówką. Wpływ na smak mają też odmiana, wysokość uprawy, zbiór, obróbka i palenie. Porównaj dwie kawy z tego samego regionu w identycznej recepturze.',
    'Country is a starting point. Variety, elevation, harvest, processing and roast also shape flavour. Compare two coffees from the same region with the same recipe.',
    'Країна — перша підказка. На смак також впливають різновид, висота вирощування, збір, обробка й обсмаження. Порівняйте дві кави з одного регіону за однаковим рецептом.',
  ] },
  { title: ['Obróbka po zbiorze', 'Post-harvest processing', 'Обробка після збору'], body: [
    'W obróbce naturalnej suszy się całe owoce. W metodzie mytej usuwa się miąższ i śluz przed suszeniem. W obróbce honey część śluzu pozostaje podczas suszenia.',
    'Natural processing dries the whole cherries. Washed processing removes pulp and mucilage before drying. Honey processing leaves some mucilage for drying.',
    'За натуральної обробки сушать цілі ягоди. За митої м’якоть і слиз видаляють перед сушінням. За обробки honey частина слизу лишається під час сушіння.',
  ] },
  { title: ['Palenie i aromat', 'Roast and aroma', 'Обсмаження й аромат'], body: [
    'Podczas palenia zmienia się skład ziarna i rozwija się aromat. Spróbuj tej samej kawy wypalonej jaśniej i ciemniej, zachowując proporcje i sprzęt.',
    'Roasting changes the bean’s composition and develops aroma. Try light and dark roasts of the same coffee with the same ratio and equipment.',
    'Обсмаження змінює склад зерна й розвиває аромат. Спробуйте ту саму каву світлого й темного обсмаження за однакових пропорцій і з тим самим обладнанням.',
  ] },
  { title: ['Ekstrakcja i moc naparu', 'Extraction and strength', 'Екстракція й міцність'], body: [
    'Ekstrakcja to udział masy kawy, która rozpuściła się w wodzie. Moc naparu opisuje stężenie rozpuszczonych substancji. Dolewając wodę do gotowego espresso, zmieniasz moc.',
    'Extraction is the share of the coffee dose dissolved by water. Strength is the concentration of dissolved material in the cup. Adding water to finished espresso changes its strength.',
    'Екстракція — частка маси кави, що розчинилася у воді. Міцність — концентрація розчинених речовин у напої. Додавання води до готового еспресо змінює міцність.',
  ] },
  { title: ['Kawa jako rytuał', 'Coffee as a ritual', 'Кава як ритуал'], body: [
    'Parzenie w cezve, spotkanie przy espresso i wspólna degustacja to różne rytuały wokół kawy. Na degustacji spróbuj naparu kilka razy podczas stygnięcia i zapisz zmiany w profilu.',
    'Brewing in a cezve, meeting for espresso and cupping together are different coffee rituals. At a tasting, sample the coffee as it cools and record how it changes.',
    'Заварювання в джезві, зустріч за еспресо та спільна дегустація — різні кавові ритуали. На дегустації куштуйте каву в міру охолодження й записуйте зміни.',
  ] },
];
const species: { title: CoffeeText; body: CoffeeText }[] = [
  { title: ['Arabika', 'Arabica', 'Арабіка'], body: [
    'Coffea arabica pochodzi z Etiopii. Typica i Bourbon to historyczne grupy odmian tego gatunku. Arabikę często uprawia się na wyżej położonych, chłodniejszych stanowiskach. Szukasz owocowych lub kwiatowych nut w przelewie? Zacznij od jasno palonej arabiki i sprawdź opis konkretnej partii.',
    'Coffea arabica is native to Ethiopia. Typica and Bourbon are historic groups of Arabica varieties. Arabica is often grown at cooler, higher sites. For fruit or floral notes in filter coffee, try a light-roasted Arabica and read the tasting notes for the specific lot.',
    'Батьківщина Coffea arabica — Ефіопія. Типіка й Бурбон — історичні групи різновидів арабіки. Її часто вирощують у прохолодніших високогірних районах. Якщо шукаєте фруктові або квіткові ноти у фільтр-каві, спробуйте арабіку світлого обсмаження та прочитайте опис конкретної партії.',
  ] },
  { title: ['Robusta', 'Robusta', 'Робуста'], body: [
    'Robusta należy do gatunku Coffea canephora, pochodzącego z tropikalnej Afryki. Dobrze znosi cieplejsze warunki i w przeliczeniu na gram ziarna zwykle zawiera więcej kofeiny niż arabika. W espresso często daje pełniejsze odczucie w ustach i wyraźniejszą gorycz. Spróbuj jej samodzielnie lub w mieszance, także z mlekiem.',
    'Robusta belongs to Coffea canephora, a species native to tropical Africa. It tolerates warmer conditions and typically contains more caffeine per gram of bean than Arabica. In espresso it can give fuller body and stronger bitterness. Try it on its own or in a blend, including with milk.',
    'Робуста належить до виду Coffea canephora, що походить із тропічної Африки. Вона добре переносить тепліші умови й зазвичай містить більше кофеїну на грам зерна, ніж арабіка. В еспресо вона може дати відчутніше тіло й виразнішу гіркоту. Спробуйте її окремо або в суміші, зокрема з молоком.',
  ] },
  { title: ['Jak porównać oba ziarna?', 'How to compare the two?', 'Як порівняти обидва види?'], body: [
    'Wybierz dwie kawy o zbliżonym stopniu palenia. Użyj tej samej metody, dawki i wody, a po ostygnięciu porównaj słodycz, gorycz, aromat i pełnię. Zanotuj także obróbkę i pochodzenie. Zawartość kofeiny w filiżance zależy również od dawki i parzenia.',
    'Choose two coffees roasted to a similar level. Use the same method, dose and water, then compare sweetness, bitterness, aroma and body as they cool. Record processing and origin too. Caffeine per cup also depends on dose and brewing.',
    'Виберіть дві кави подібного ступеня обсмаження. Використайте однаковий метод, дозу й воду, а після охолодження порівняйте солодкість, гіркоту, аромат і тіло. Запишіть також обробку та походження. Кількість кофеїну в чашці також залежить від дози й заварювання.',
  ] },
];
function ReadingCards({ entries }: { entries: typeof articles }) {
  return <div className="lab-stack">
    {entries.map(article => <article className="lab-entry" key={article.title[0]}><h3>{t(article.title)}</h3><p>{t(article.body)}</p></article>)}
  </div>;
}
export function CoffeeSpecies() {
  return <ReadingCards entries={species} />;
}
export function CoffeeReading() {
  return <ReadingCards entries={[...species, ...articles]} />;
}
