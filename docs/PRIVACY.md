# Polityka prywatności — informacje do utrzymania strony

Podstrona: `app/polityka-prywatnosci/page.tsx`. Style: `privacy.module.css` w tym samym katalogu. Odnośnik dodany w komponencie wspólnej stopki.

## Dane potwierdzone przez właścicielkę

- Impact Lab Patrycja Zwierzchowska.
- ul. Sarmacka 22a/88, 02-972 Warszawa, NIP 7712407782.
- Kontakt: patrycja@impact-lab.pl, +48 606 721 789.
- Docelowy hosting i poczta: JDM.pl.

## Warianty wdrożenia

Przy `GITHUB_PAGES=true` polityka opisuje hosting tej wersji w GitHub Pages i pocztę w JDM.pl. Uwzględnia dane techniczne i transfery opisane przez GitHub. Domyślny wariant opisuje hosting i pocztę w JDM.pl. Zmienna jest odczytywana przez komponent serwerowy podczas budowania strony; nie jest to wykrywanie dostawcy w przeglądarce.

Projekt ma obecnie skrypt eksportu z prefiksem `/impact-lab-web/` przeznaczony dla GitHub Pages. Wdrożenie na JDM wymaga przygotowania właściwego wariantu eksportu i konfiguracji domeny. Nie publikować wariantu opisującego JDM na GitHub Pages ani wariantu GitHub na JDM.

## Zakres

Strona ma odnośniki mailto i tel. Nie ma formularzy, kont, newslettera, analityki, reklamowych pikseli, osadzonych map ani filmów. Zdjęcia i fonty są lokalne. Nie dodano banera zgód ani regulaminu sklepu.

Po dodaniu zewnętrznych usług trzeba ponownie sprawdzić cookies, żądania sieciowe, podstawy przetwarzania i aktualność polityki. Po przeniesieniu na docelowy hosting należy sprawdzić również ewentualne mechanizmy dodawane przez infrastrukturę.

## Źródła i praktyki poza kodem

Sprawdzono 1 grudnia 2026 r.:

- Dane rejestrowe dostawcy: https://jdm.pl/kontakt/
- Wykaz podwykonawców i lokalizacji JDM: https://jdm.pl/podwykonawcy-rodo/
- Dokumentacja umowy powierzenia JDM: https://jdm.pl/pomoc/baza-wiedzy/umowa-rodo/
- Rejestrowanie IP w Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection
- Transfery i retencja GitHub: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- RODO: https://eur-lex.europa.eu/eli/reg/2016/679/oj/pol
- Prawo komunikacji elektronicznej, art. 399: https://eli.gov.pl/api/acts/DU/2024/1221/text.html
- Wyjaśnienie kryteriów retencji: https://uodo.gov.pl/pl/676/4260

Nie uzyskiwano dostępu do panelu JDM i nie zawierano żadnych umów w imieniu właścicielki. Polityka nie deklaruje zawarcia konkretnej umowy powierzenia. Jej status trzeba sprawdzić w panelu JDM, zgodnie z instrukcją dostawcy.

Retencję korespondencji opisano przez kryteria (obsługa sprawy, niezbędność ochrony roszczeń), a danych technicznych przez rotację logów i wyjaśnianie incydentów. Nie wpisywano niepotwierdzonego limitu dni logowania lub przechowywania kopii zapasowych. Gdy warunki usługi określają konkretny okres, warto doprecyzować go w polityce. Działania organizacyjne firmy i ustawienia dostawcy powinny odpowiadać tym zasadom.
