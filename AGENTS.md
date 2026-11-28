# Instrukcje dla agentów AI

Przed pracą przeczytaj `docs/AGENT_PROMPT.md` i `docs/HANDOFF.md`.

**Domyślnie tryb oszczędny (minimalne zużycie zasobów AI):** bez subagentów i niezależnych recenzentów, lokalnie tylko testy celowane, pełne testy wykonuje CI (GitHub Actions), krótkie raporty. Pełna analiza, przeglądarka i agenci tylko na wyraźne polecenie właściciela („pełna analiza”, „wyższe parametry”).

`main` jest jedyną gałęzią docelową i źródłem prawdy. Zwykła praca: gałąź robocza od aktualnego `main` → PR bezpośrednio do `main` → zielone CI → scalanie na polecenie właściciela. Gałęzi `demo-homecraft` nie używaj.
