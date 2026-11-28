# HomeCraft — plan wydania iOS

## Produkt
- HomeCraft, jednorazowa cena docelowa 10 PLN (najbliższy dostępny próg w App Store Connect, zatwierdza właściciel).
- TestFlight bezpłatny. Bez subskrypcji, reklam i opłat w aplikacji w zakresie tego wydania.
- Editorial domyślny, Pastel alternatywny. Jasny, ciemny i systemowy wariant, PL/EN.
- Jeden kod React/Capacitor, lokalne dane. Nie obiecywać synchronizacji z PWA.

## Bramka wydania
1. Zielone App checks po ograniczeniu motywów; oba buildy web i testy migracji.
2. Zaktualizować PR #29 na aktualny main, skompilować na macOS z aktualnym Xcode i SDK wymaganym przez Apple. Weryfikacja simulatora i podpisanego archiwum.
3. Zarejestrować Bundle ID i rekord aplikacji w App Store Connect; umowy płatnych aplikacji, podatki i bank właściciel uzupełnia bezpośrednio.
4. Zweryfikować manifest prywatności, wszystkie API wymagające deklaracji, rzeczywiste przepływy danych, politykę prywatności i URL wsparcia. Nie deklarować braku zbierania danych bez audytu.
5. Testy na fizycznym iPhonie: offline, safe areas, motywy, klawiatura, dostępność, zdjęcia, kopia danych, timery z blokadą i powrotem z tła, parzenie, urządzenia, fermentacja, zakupy. Zweryfikować bezpieczeństwo instrukcji żywności i sprzętu.
6. Przygotować ikony, zrzuty rzeczywistych ekranów, opis PL/EN, kategorię Food & Drink, klasyfikację wiekową i kontakt wsparcia. Przegląd zgodności z zasadami minimalnej funkcjonalności Apple.
7. TestFlight wewnętrzny, poprawki; następnie opcjonalne testy zewnętrzne po Beta App Review. Brak publikacji w App Store bez osobnego zatwierdzenia właściciela.

## Ryzyka przed betą
Obecna kopia Crema Lab nie obejmuje wszystkich modułów. Potrzebna pełna migracja/eksport danych oraz obsługa natywnego udostępniania; timery i powiadomienia w tle wymagają testów i ewentualnych pluginów natywnych. Nie usuwać PWA użytkowników.
