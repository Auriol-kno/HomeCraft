# Coffee Lab

Branch from main; separate from localization PR #40 and iOS PR #29. No TestFlight.

## Implementation scope
- Preserve existing espresso, aeropress, v60, french, turkish, moka IDs and engine behavior. Append only Chemex, Clever Dripper, Kalita Wave, Origami Dripper, Batch Brew, Hario Switch, Wilfa Svart Pour Over and Cupping. Cupping is a tasting method. Use one canonical method registry, dedicated SVG icons, responsive buttons and persistent reorder with accessible keyboard controls.
- Integrate new methods with actual brewing engine, presets, timers, guide, history and selected gear; no dead buttons. Custom recipes store name, method, bean, dose, water, yield, temperature, duration, grinder and machine settings, instructions and notes.
- Journal records completed brews without duplicates, supports manual entries and editing. Monthly calendar and method statistics use actual entries; costs and caffeine only when inputs support estimates. Export CSV.
- Sensory radar: aroma, aftertaste, sweetness, acidity, body, bitterness, balance, astringency; separate overall quality and optional espresso crema color, texture and persistence. Compare two saved tastings.
- Coffee atlas: vector cup cross-sections, ingredients, indicative proportions, recipes; distinguish lungo from americano. History and curiosities: origins, brewing inventions, species/cultivars, regions, processing, roasting, extraction, culture. Local content and images, no runtime network dependency.
- PL/EN/UK (UA UI), preserve existing fonts, photos, gradients, Editorial/Pastel and other themes. Local storage migration and backup compatibility; never overwrite existing history.

## Acceptance gates
Inspect existing brewing implementation before modifying; test all original and new methods, custom recipe persistence, reorder persistence, history deduplication, calendar month boundaries, radar, CSV, language switching, offline and mobile layouts. Run npm test and npm run build. Do not merge or claim completion until verified.

Status: scope documented; implementation and tests pending.
