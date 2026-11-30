import type { CoffeeText } from './coffee-lab-language';
export const nav = {
  recipes: ['Przepisy kawowe', 'Coffee recipes', 'Рецепти кави'],
  journal: ['Dziennik', 'Journal', 'Щоденник'],
  calendar: ['Kalendarz', 'Calendar', 'Календар'],
  tasting: ['Degustacja', 'Tasting', 'Дегустація'],
  atlas: ['Atlas napojów', 'Drink atlas', 'Атлас напоїв'],
  reading: ['Ciekawostki i historia', 'History and curiosities', 'Історія та цікавинки'],
} satisfies Record<string, CoffeeText>;
export type LabTab = keyof typeof nav;
