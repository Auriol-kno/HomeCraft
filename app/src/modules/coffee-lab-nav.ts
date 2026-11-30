import type { CoffeeText } from './coffee-lab-language';
export const nav = {
  recipes: ['Przepisy kawowe', 'Coffee recipes', 'Рецепти кави'],
  journal: ['Dziennik kawy', 'Coffee journal', 'Кавовий щоденник'],
  calendar: ['Kalendarz', 'Calendar', 'Календар'],
  tasting: ['Ocena i degustacja', 'Rating and tasting', 'Оцінка й дегустація'],
  atlas: ['Atlas napojów', 'Drink atlas', 'Атлас напоїв'],
  academy: ['Akademia Baristy', 'Barista Academy', 'Академія бариста'],
  reading: ['Ciekawostki i historia', 'History and curiosities', 'Історія та цікавинки'],
} satisfies Record<string, CoffeeText>;
export type LabTab = keyof typeof nav;
