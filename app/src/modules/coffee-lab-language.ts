export type CoffeeText = readonly [pl: string, en: string, uk: string];
export const coffeeText = (text: CoffeeText) =>
  document.documentElement.lang === 'uk' ? text[2] : document.documentElement.lang === 'en' ? text[1] : text[0];
