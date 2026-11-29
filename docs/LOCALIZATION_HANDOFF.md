# HomeCraft — punkt wznowienia lokalizacji

Stan: 2026-11-29, PR #36 scalony do main, commit `208164f075a2d2a2017719c70025a67b7a4daa16`. App checks i iOS build dla głowy PR #36 `58b2ca97f9dd6173fe1106375a3ecef9ffd1b466` zakończone sukcesem. Nie jest to potwierdzenie kompletności lokalizacji.

## Wykonane
- Polski pozostaje źródłem, angielski `en`, ukraiński `uk` (przycisk UA). Kompaktowe kontrolki po prawej w ustawieniach.
- `app/src/locales.ts`: 692 dodane w sesjach pozycje (liczba wpisów, nie zweryfikowana liczba unikatowych kluczy); nazwy 100 ciast i 150 sałatek/sosów/dipów, wspólne metody tych 250 receptur, część składników, wariantów i komunikatów bezpieczeństwa.
- Integracja `app/src/modules/en.ts`, `app/src/i18n.ts`, `Cookbook.tsx`, `CookingTimeline.tsx`, części Thermomix. Zachowane źródłowe dane liczbowe i identyfikatory.
- Pełna lokalizacja nieukończona. Nie oznaczać jako gotowej na podstawie zielonego builda.

## Wznowienie
1. Audyt braków EN i UK na poziomie rzeczywistych pól wszystkich 600 receptur; uwzględnić składane instrukcje i fallback do polskiego. Zacząć od pozostałych ok. 350 receptur: `cookbook-recipes.ts`, `cookbook-world.ts`, `cookbook-bakery.ts`, pozostałe źródła katalogu. Zweryfikować również kompletność 250 wcześniej opracowanych receptur.
2. Audyt i tłumaczenie UI oraz treści: kawa, sprzęt, herbata, fermentacja, Air Fryer, Thermomix, minutniki, plan gotowania, lodówka, zakupy, alerty i komunikaty głosowe, ustawienia, nagłówki i podpisy Editorial. Ujednolicić oba mechanizmy lokalizacji. Wyszukiwanie w języku aktywnym. Nie tłumaczyć danych wpisanych przez użytkownika.
3. Wprowadzić automatyczny raport pokrycia i testy EN/UK, z listą uzasadnionych wyjątków dla nazw własnych, marek, tradycyjnych nazw dań i jednostek. Testować offline i przełączanie języka bez zmiany danych. Zweryfikować liczby i temperatury oraz kompletność i naturalność tłumaczeń. Unikać automatycznej zamiany pojedynczych słów w nieprzetłumaczonych instrukcjach.
4. Zachować zaakceptowany design, oryginalne fonty, zdjęcia, gradienty, Editorial i Pastel. Żadnego płatnego API ani zależności internetowej w runtime. Pracować z main jako gałęzią docelową, nie publikować TestFlight bez polecenia.

Użytkownik zdecydował o scaleniu częściowej lokalizacji i odłożeniu dalszych prac. Automatyczny monitoring lokalizacji został wstrzymany.
