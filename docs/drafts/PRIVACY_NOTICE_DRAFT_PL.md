# PROJEKT — Informacja o przetwarzaniu danych (formularz kontaktowy) i polityka prywatności

**Status:** PROJEKT do weryfikacji przez właściciela i prawnika. To nie jest porada prawna. Nie publikować bez akceptacji (decyzja właściciela z 2026-11-28: zapisy prawne wymagają zgody właściciela).
**Przygotował:** Claude, 2026-11-28, tor Website Stage 1.
**Zakres:** strona avitus-materia.com oraz formularz zapytań (`/kontakt`, strona główna). Formularz zbiera: imię i nazwisko, e-mail, telefon (opcjonalnie), rodzaj projektu i treść wiadomości.

Pola w nawiasach kwadratowych to fakty, których nie da się wyprowadzić z repozytorium. Nie wolno ich zgadywać.

---

## 1. Administrator danych
Administratorem danych osobowych jest Stolarnia Drakkar Spółka z ograniczoną odpowiedzialnością, adres: Krzesimów 56A, 21-007 Mełgiew [siedziba wg KRS do potwierdzenia], wpisana do rejestru przedsiębiorców KRS pod numerem 0001071931, NIP 7123465786, REGON 527053184, właściciel marki Avitus Materia. Dane spółki pochodzą z `apps/web/src/lib/legal-entity.ts` (zweryfikowane 2026-11-28).
Kontakt w sprawach danych osobowych: [adres e-mail; docelowo biuro@avitus-materia.com po weryfikacji skrzynki], tel. +48 724 042 596.

## 2. Cele i podstawy przetwarzania
| Cel | Podstawa prawna (RODO) |
|---|---|
| Odpowiedź na zapytanie i przygotowanie propozycji lub wyceny na Twoje żądanie | art. 6 ust. 1 lit. b (działania przed zawarciem umowy) |
| Kontakt w sprawie złożonego zapytania (follow-up) | art. 6 ust. 1 lit. f (prawnie uzasadniony interes: obsługa zapytań) |
| Ustalenie, dochodzenie lub obrona roszczeń | art. 6 ust. 1 lit. f |
| Ochrona formularza przed nadużyciami (limit zgłoszeń) | art. 6 ust. 1 lit. f. Obecny mechanizm nie zapisuje adresu IP (DD-030) |

[DO DECYZJI: czy dane z zapytań będą używane do marketingu, np. newslettera? Jeśli tak, potrzebna jest osobna, dobrowolna zgoda. Obecny formularz o nią nie prosi.]

## 3. Odbiorcy danych
- Dostawca infrastruktury hostingowej aplikacji i bazy danych: Fly.io (region obliczeniowy Frankfurt). [DO WERYFIKACJI: umowa powierzenia (DPA) i mechanizm transferu danych do USA, np. EU-US Data Privacy Framework lub standardowe klauzule umowne.]
- Dostawca poczty e-mail: [np. home.pl, do potwierdzenia].
- Podmioty świadczące obsługę prawną lub księgową, jeśli dojdzie do współpracy.
[DO WERYFIKACJI: przyszłe narzędzia analityczne i AI. Każde nowe narzędzie przetwarzające dane wymaga aktualizacji tej informacji.]

## 4. Okres przechowywania
- Zapytania bez dalszej współpracy: [PROPOZYCJA: 12 miesięcy od ostatniego kontaktu].
- Po zawarciu umowy: przez czas jej realizacji oraz okres przedawnienia roszczeń i obowiązki podatkowe [do potwierdzenia przez prawnika lub księgowego].
Uwaga techniczna: w systemie nie ma jeszcze mechanizmu automatycznego usuwania lub anonimizacji (ryzyko R06 w PROJECT_STATE). Obietnica okresu przechowywania musi być wykonalna przed publikacją.

## 5. Twoje prawa
Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przenoszenia oraz prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).

## 6. Dobrowolność
Podanie danych jest dobrowolne, ale bez imienia, adresu e-mail i opisu projektu nie odpowiemy na zapytanie.

## 7. Zautomatyzowane decyzje
Nie podejmujemy decyzji wywołujących wobec Ciebie skutki prawne wyłącznie w sposób zautomatyzowany, w tym przez profilowanie.
[UWAGA: zgodnie z polityką AI projektu (CLAUDE.md) ceny i wiążące terminy wymagają akceptacji człowieka. Przy wdrożeniu AI w etapie 2 ten punkt trzeba ponownie zweryfikować.]

## 8. Pliki cookies
[DO WERYFIKACJI technicznej przed publikacją: obecna strona nie ustawia własnych cookies marketingowych ani analitycznych. Zdjęcia są jednak ładowane z domeny stolarnia-drakkar.pl, czyli od strony trzeciej, do czasu migracji. Wdrożenie analityki zmieni ten punkt i może wymagać banera zgody.]

---

## Krótka informacja pod formularzem (propozycja)
> Administratorem Twoich danych jest Stolarnia Drakkar sp. z o.o. (marka Avitus Materia). Dane z formularza wykorzystujemy wyłącznie do odpowiedzi na zapytanie i przygotowania propozycji. Szczegóły, w tym Twoje prawa, znajdziesz w [Polityce prywatności](/polityka-prywatnosci).

## Lista do akceptacji przez właściciela
1. ~~Pełna nazwa podmiotu, adres siedziby, NIP~~: uzupełnione 2026-11-28.
2. Adres e-mail do spraw danych.
3. Okres przechowywania zapytań.
4. Marketing: tak lub nie (osobna zgoda).
5. Potwierdzenie DPA z Fly.io i z dostawcą poczty.
6. Akceptacja prawnika: tak lub nie.

Po akceptacji Claude publikuje stronę `/polityka-prywatnosci` oraz krótką informację pod formularzem w osobnym PR.
