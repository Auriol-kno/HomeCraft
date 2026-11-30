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

## Using Coffee Lab

Open Napoje → Kawa to select a method. Drag a method by its grip, use the arrows below the methods, or focus a method and use Alt + Arrow. Follow the existing guide or open Parzenie. Finishing a timed brew adds one journal entry. To annotate it, open Coffee Lab → Journal and edit the entry. A legacy star rating stays available in History.

Create a recipe under Coffee Lab → Coffee recipes. Brew this recipe opens its configuration in the timer. The recipe’s duration, when set, is the total timer duration. Record cost or caffeine only when you have an amount to enter. Statistics display coverage alongside those totals.

Coffee Lab data and ordering are included in the existing History → Backup JSON. The journal can also export CSV. The references below are optional reading. The app ships the atlas and articles locally.

- [World Coffee Research varieties catalog](https://varieties.worldcoffeeresearch.org/)
- [World Coffee Research on Bourbon](https://varieties.worldcoffeeresearch.org/varieties/bourbon)
- [IARC background on coffee](https://publications.iarc.who.int/_publications/media/download/1795/80ed75b6fa7c08b03eb98d71809a4cb253b362f9.pdf)
- [Melitta company history](https://www.melitta-group.com/en/unternehmen/unsere-geschichte)
- [Przegląd badań nad zawartością kofeiny w kawie](https://doi.org/10.3390/beverages5020037)
