export const classicRobotIds = ['tm5','tm7','monsieur','cookit','icoook','maxcook','cookeasy'] as const;
export type ClassicRobotId = typeof classicRobotIds[number];
export const classicRecipes = [
  {
    "id": "tomato",
    "title": {
      "pl": "Krem pomidorowy",
      "en": "Tomato soup",
      "uk": "Томатний крем-суп"
    },
    "ingredients": {
      "pl": "500 g pomidorów; 300 ml bulionu; 1 cebula; 15 g oliwy",
      "en": "500 g tomatoes; 300 ml stock; 1 onion; 15 g olive oil",
      "uk": "500 г помідорів; 300 мл бульйону; 1 цибулина; 15 г оливкової олії"
    },
    "instructions": {
      "pl": "Posiekaj cebulę, zeszklij na oliwie, dodaj pomidory i bulion. Gotuj w garnku do miękkości. Zdejmij z ognia, przestudź i zmiksuj blenderem zgodnie z jego instrukcją.",
      "en": "Chop onion, soften in oil, add tomatoes and stock. Simmer in a pot until tender. Remove from the heat, let cool and blend following your blender manual.",
      "uk": "Подрібніть цибулю, припустіть в олії, додайте помідори й бульйон. Варіть у каструлі до м’якості. Зніміть з вогню, дайте охолонути й подрібніть за інструкцією блендера."
    },
    "minutes": 30,
    "servings": 4
  },
  {
    "id": "pumpkin",
    "title": {
      "pl": "Krem z dyni",
      "en": "Pumpkin soup",
      "uk": "Гарбузовий крем-суп"
    },
    "ingredients": {
      "pl": "600 g dyni; 400 ml bulionu; 1 cebula; 15 g oliwy",
      "en": "600 g pumpkin; 400 ml stock; 1 onion; 15 g oil",
      "uk": "600 г гарбуза; 400 мл бульйону; 1 цибулина; 15 г олії"
    },
    "instructions": {
      "pl": "Pokrój dynię i cebulę, dodaj oliwę i bulion. Gotuj w garnku do miękkości. Zdejmij z ognia i przestudź przed zmiksowaniem.",
      "en": "Dice pumpkin and onion, add oil and stock. Simmer in a pot until tender. Remove from heat and let cool before blending.",
      "uk": "Наріжте гарбуз і цибулю, додайте олію та бульйон. Варіть у каструлі до м’якості. Зніміть з вогню та дайте охолонути перед подрібненням."
    },
    "minutes": 35,
    "servings": 4
  },
  {
    "id": "risotto",
    "title": {
      "pl": "Risotto",
      "en": "Risotto",
      "uk": "Ризото"
    },
    "ingredients": {
      "pl": "250 g ryżu arborio; 700 ml bulionu; 30 g masła; 40 g parmezanu",
      "en": "250 g arborio rice; 700 ml stock; 30 g butter; 40 g Parmesan",
      "uk": "250 г рису арборіо; 700 мл бульйону; 30 г масла; 40 г пармезану"
    },
    "instructions": {
      "pl": "Podsmaż ryż na maśle. Dodawaj bulion stopniowo, mieszając delikatnie do miękkości ryżu. Dodaj parmezan.",
      "en": "Toast rice in butter. Gradually add stock, stirring gently until tender. Add Parmesan.",
      "uk": "Обсмажте рис на маслі. Поступово додавайте бульйон, обережно помішуючи до готовності. Додайте пармезан."
    },
    "minutes": 35,
    "servings": 4
  },
  {
    "id": "bolognese",
    "title": {
      "pl": "Sos boloński",
      "en": "Bolognese sauce",
      "uk": "Соус болоньєзе"
    },
    "ingredients": {
      "pl": "400 g mielonej wołowiny; 400 g pomidorów; 1 cebula; 15 g oliwy",
      "en": "400 g ground beef; 400 g tomatoes; 1 onion; 15 g oil",
      "uk": "400 г яловичого фаршу; 400 г помідорів; 1 цибулина; 15 г олії"
    },
    "instructions": {
      "pl": "Zeszklij cebulę, dodaj mięso i rozdrobnij podczas smażenia. Dodaj pomidory, duś do pełnego ugotowania mięsa (71°C).",
      "en": "Soften onion, add beef and break it up while browning. Add tomatoes and simmer until beef is fully cooked (71°C).",
      "uk": "Припустіть цибулю, додайте фарш і розділяйте його під час обсмажування. Додайте помідори, тушкуйте до готовності м'яса (71°C)."
    },
    "minutes": 45,
    "servings": 4
  },
  {
    "id": "mash",
    "title": {
      "pl": "Purée ziemniaczane",
      "en": "Mashed potatoes",
      "uk": "Картопляне пюре"
    },
    "ingredients": {
      "pl": "600 g ziemniaków; 100 ml mleka; 30 g masła",
      "en": "600 g potatoes; 100 ml milk; 30 g butter",
      "uk": "600 г картоплі; 100 мл молока; 30 г масла"
    },
    "instructions": {
      "pl": "Ugotuj ziemniaki do miękkości, odcedź. Dodaj mleko i masło, rozgnieć bez intensywnego miksowania.",
      "en": "Cook potatoes until tender and drain. Add milk and butter; mash without high-speed blending.",
      "uk": "Зваріть картоплю до м'якості, злийте воду. Додайте молоко й масло, розімніть без інтенсивного збивання."
    },
    "minutes": 35,
    "servings": 4
  },
  {
    "id": "pizza",
    "title": {
      "pl": "Ciasto na pizzę",
      "en": "Pizza dough",
      "uk": "Тісто для піци"
    },
    "ingredients": {
      "pl": "400 g mąki; 250 ml wody; 7 g suchych drożdży; 8 g soli; 15 g oliwy",
      "en": "400 g flour; 250 ml water; 7 g dry yeast; 8 g salt; 15 g oil",
      "uk": "400 г борошна; 250 мл води; 7 г сухих дріжджів; 8 г солі; 15 г олії"
    },
    "instructions": {
      "pl": "Połącz składniki, wyrabiaj ręcznie, aż ciasto będzie gładkie i sprężyste. Odstaw na 60 min do wyrośnięcia.",
      "en": "Combine ingredients and knead by hand until smooth and elastic. Leave to rise for 60 min.",
      "uk": "З'єднайте інгредієнти, вимісіть руками до гладкості й еластичності. Залиште на 60 хв для підйому."
    },
    "minutes": 75,
    "servings": 4
  },
  {
    "id": "pancakes",
    "title": {
      "pl": "Ciasto naleśnikowe",
      "en": "Pancake batter",
      "uk": "Тісто для млинців"
    },
    "ingredients": {
      "pl": "200 g mąki; 400 ml mleka; 2 jajka; 15 g oleju",
      "en": "200 g flour; 400 ml milk; 2 eggs; 15 g oil",
      "uk": "200 г борошна; 400 мл молока; 2 яйця; 15 г олії"
    },
    "instructions": {
      "pl": "Wymieszaj składniki na gładko, odstaw na 10 min. Usmaż naleśniki na patelni.",
      "en": "Mix until smooth, rest for 10 min. Fry pancakes in a pan.",
      "uk": "Змішайте до однорідності, залиште на 10 хв. Посмажте млинці на пательні."
    },
    "minutes": 30,
    "servings": 4
  },
  {
    "id": "hummus",
    "title": {
      "pl": "Hummus",
      "en": "Hummus",
      "uk": "Хумус"
    },
    "ingredients": {
      "pl": "240 g ugotowanej ciecierzycy; 30 g tahini; 20 ml soku z cytryny; 30 ml wody",
      "en": "240 g cooked chickpeas; 30 g tahini; 20 ml lemon juice; 30 ml water",
      "uk": "240 г вареного нуту; 30 г тахіні; 20 мл лимонного соку; 30 мл води"
    },
    "instructions": {
      "pl": "Zmiksuj składniki na pastę, używając blendera zgodnie z instrukcją. Zatrzymaj ostrze przed zgarnięciem masy ze ścianek.",
      "en": "Blend into a paste; follow your blender manual and stop the blade before scraping down the sides.",
      "uk": "Збийте до пасти; дотримуйтеся інструкції блендера й зупиніть ніж перед тим, як зібрати масу зі стінок."
    },
    "minutes": 10,
    "servings": 4
  },
  {
    "id": "custard",
    "title": {
      "pl": "Budyń waniliowy",
      "en": "Vanilla pudding",
      "uk": "Ванільний пудинг"
    },
    "ingredients": {
      "pl": "500 ml mleka; 40 g skrobi ziemniaczanej; 30 g cukru; wanilia",
      "en": "500 ml milk; 40 g potato starch; 30 g sugar; vanilla",
      "uk": "500 мл молока; 40 г картопляного крохмалю; 30 г цукру; ваніль"
    },
    "instructions": {
      "pl": "Rozprowadź skrobię w części zimnego mleka. Podgrzej resztę z cukrem i wanilią, dodaj zawiesinę i mieszaj do zgęstnienia.",
      "en": "Mix starch with some cold milk. Heat the rest with sugar and vanilla, add slurry and stir until thick.",
      "uk": "Розведіть крохмаль у частині холодного молока. Нагрійте решту з цукром і ваніллю, додайте суміш і помішуйте до загустіння."
    },
    "minutes": 20,
    "servings": 4
  },
  {
    "id": "jam",
    "title": {
      "pl": "Dżem truskawkowy",
      "en": "Strawberry jam",
      "uk": "Полуничний джем"
    },
    "ingredients": {
      "pl": "500 g truskawek; 250 g cukru; 15 ml soku z cytryny",
      "en": "500 g strawberries; 250 g sugar; 15 ml lemon juice",
      "uk": "500 г полуниці; 250 г цукру; 15 мл лимонного соку"
    },
    "instructions": {
      "pl": "Gotuj składniki delikatnie, mieszając do zgęstnienia. Przestudź, przechowuj w lodówce; nie jest to przepis na trwałe wekowanie.",
      "en": "Simmer ingredients gently, stirring until thick. Cool and refrigerate; not a shelf-stable canning recipe.",
      "uk": "Варіть на слабкому нагріві, помішуючи до загустіння. Охолодіть і зберігайте в холодильнику; не для тривалого консервування."
    },
    "minutes": 40,
    "servings": 8
  }
] as const;
export const robotClassicRecipes = classicRobotIds.flatMap(robotId=>classicRecipes.map(recipe=>({...recipe,id:robotId+'-'+recipe.id,robotId,settingsVerified:false as const})));
