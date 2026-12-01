import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { assetPath } from '@/lib/asset-path';
import styles from './privacy.module.css';

export const metadata: Metadata = {
  title: 'Polityka prywatności | Impact Lab',
  description: 'Informacje o przetwarzaniu danych osobowych, kontakcie, hostingu, cookies i prawach użytkowników strony Impact Lab.',
};

const githubPages = process.env.GITHUB_PAGES === 'true';
const contents = [
  ['administrator', 'Administrator i kontakt'],
  ['kontakt', 'Kontakt i zapytania o współpracę'],
  ['dane-techniczne', 'Dane techniczne i hosting'],
  ['cookies', 'Cookies i podobne technologie'],
  ['odbiorcy', 'Odbiorcy danych'],
  ['transfery', 'Przekazywanie danych poza EOG'],
  ['przechowywanie', 'Czas przechowywania danych'],
  ['prawa', 'Twoje prawa'],
  ['profilowanie', 'Profilowanie i zautomatyzowane decyzje'],
  ['aktualizacje', 'Aktualizacje polityki'],
] as const;

export default function PrivacyPage() {
  return <>
    <a href="#main" className="skip-link">Przejdź do treści</a>
    <Header onHomePage={false} contactHref={assetPath('/#kontakt')}/>
    <main id="main" tabIndex={-1} className={`container ${styles.page}`}>
      <a className={styles.back} href={assetPath('/')}><ArrowLeft size={17} aria-hidden="true"/>Powrót do strony głównej</a>
      <header className={styles.intro}>
        <p className="eyebrow">Impact Lab</p>
        <h1>Polityka prywatności</h1>
        <p>Wyjaśniamy, jak przetwarzamy dane osobowe podczas korzystania ze strony oraz kontaktu z nami przez e-mail lub telefon.</p>
        <p className={styles.updated}>Ostatnia aktualizacja: <time dateTime="2026-12-01">1 grudnia 2026 r.</time></p>
      </header>
      <nav className={styles.contents} aria-labelledby="privacy-contents-title">
        <h2 id="privacy-contents-title">Spis treści</h2>
        <ol>{contents.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
      </nav>
      <article className={styles.body} aria-label="Informacje o przetwarzaniu danych osobowych">
        <section id="administrator" aria-labelledby="administrator-title">
          <h2 id="administrator-title">1. Administrator i kontakt</h2>
          <p>Administratorem Twoich danych osobowych jest <strong>Patrycja Zwierzchowska, prowadząca działalność gospodarczą pod firmą Impact Lab Patrycja Zwierzchowska</strong>, ul. Sarmacka 22a/88, 02-972 Warszawa, NIP: 7712407782.</p>
          <p>W sprawach dotyczących danych osobowych możesz skontaktować się z nami:</p>
          <ul>
            <li>e-mail: <a href="mailto:patrycja@impact-lab.pl">patrycja@impact-lab.pl</a>;</li>
            <li>telefon: <a href="tel:+48606721789">+48 606 721 789</a>;</li>
            <li>listownie na wskazany wyżej adres.</li>
          </ul>
        </section>
        <section id="kontakt" aria-labelledby="privacy-contact-title">
          <h2 id="privacy-contact-title">2. Kontakt i zapytania o współpracę</h2>
          <p>Gdy piszesz do nas lub dzwonisz, przetwarzamy dane, które przekazujesz w związku z kontaktem, np. imię i nazwisko, adres e-mail, numer telefonu, nazwę organizacji oraz treść wiadomości. Wykorzystujemy je do udzielenia odpowiedzi i obsługi Twojej sprawy.</p>
          <p>Jeżeli kontaktujesz się we własnym imieniu w celu zawarcia umowy, podstawą przetwarzania danych niezbędnych do podjęcia działań na Twoje żądanie jest <strong>art. 6 ust. 1 lit. b RODO</strong>. Przy pozostałej korespondencji, w tym kontakcie z osobami reprezentującymi organizacje, podstawą jest <strong>art. 6 ust. 1 lit. f RODO</strong>. Naszym prawnie uzasadnionym interesem jest prowadzenie korespondencji i obsługa zapytań dotyczących działalności Impact Lab.</p>
          <p>Podanie danych jest dobrowolne, ale bez danych umożliwiających kontakt nie będziemy mogli odpowiedzieć. Nie musisz przekazywać informacji, które nie są potrzebne do obsługi sprawy. Samo zapytanie nie oznacza zapisu na newsletter ani zgody na marketing.</p>
          <p>Strona nie zawiera formularza kontaktowego ani kont użytkowników. Odnośniki do e-maila i telefonu umożliwiają rozpoczęcie kontaktu w wybranej przez Ciebie aplikacji.</p>
        </section>
        <section id="dane-techniczne" aria-labelledby="technical-title">
          <h2 id="technical-title">3. Dane techniczne i hosting</h2>
          <p>Przeglądanie strony wiąże się z przesyłaniem do serwera danych niezbędnych do jej wyświetlenia. W logach mogą być zapisywane m.in. adres IP, czas żądania, adres wyświetlanej podstrony, informacje o przeglądarce i błędach połączenia. Służy to zapewnieniu działania serwisu, diagnozowaniu problemów i ochronie przed nadużyciami.</p>
          <p>Podstawą przetwarzania danych technicznych przez administratora jest <strong>art. 6 ust. 1 lit. f RODO</strong> — prawnie uzasadniony interes polegający na udostępnianiu i zapewnieniu bezpieczeństwa strony.</p>
          {githubPages
            ? <p>Ta wersja serwisu jest udostępniana przez <strong>GitHub Pages</strong>. GitHub informuje, że zapisuje adresy IP odwiedzających w celach bezpieczeństwa, także gdy nie są zalogowani do GitHub. Więcej informacji znajduje się w <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">dokumentacji GitHub Pages</a> i <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">polityce prywatności GitHub</a>. Obsługę poczty elektronicznej Impact Lab zapewnia JDM.pl.</p>
            : <p>Hosting strony i obsługę poczty elektronicznej zapewnia <strong>JDM.pl Sp. z o.o.</strong> z siedzibą w Murowanej Goślinie, NIP: 7773309401. Informacje o dostawcy i jego dokumentach są dostępne na stronie <a href="https://jdm.pl/regulaminy/">JDM.pl</a>.</p>}
        </section>
        <section id="cookies" aria-labelledby="cookies-title">
          <h2 id="cookies-title">4. Cookies i podobne technologie</h2>
          <p>Nie wykorzystujemy cookies analitycznych ani reklamowych, pikseli śledzących ani podobnych technologii do obserwowania Twojej aktywności. Nie zapisujemy identyfikatorów odwiedzających w pamięci localStorage lub sessionStorage.</p>
          <p>Nie osadzamy filmów, map ani wtyczek społecznościowych zewnętrznych usług. Zdjęcia i czcionki są dostarczane razem ze stroną. Zewnętrzny serwis otwierasz dopiero po wybraniu prowadzącego do niego odnośnika; zasady przetwarzania danych w takim serwisie określa jego operator.</p>
          <p>Jeżeli w przyszłości wdrożymy technologie wymagające uprzedniej zgody, odpowiednio zaktualizujemy tę informację i umożliwimy podjęcie decyzji przed ich uruchomieniem.</p>
        </section>
        <section id="odbiorcy" aria-labelledby="recipients-title">
          <h2 id="recipients-title">5. Odbiorcy danych</h2>
          <p>Odbiorcami danych mogą być podmioty świadczące usługi potrzebne do działania strony i obsługi korespondencji:</p>
          <ul>
            <li><strong>JDM.pl Sp. z o.o.</strong> — dostawca poczty elektronicznej{githubPages ? ';' : ' i hostingu strony;'} dane są przetwarzane w zakresie potrzebnym do świadczenia tych usług;</li>
            <li>podwykonawcy dostawcy hostingu i poczty odpowiedzialni za infrastrukturę, przechowywanie danych i kopie zapasowe — według <a href="https://jdm.pl/podwykonawcy-rodo/">wykazu podwykonawców JDM.pl</a>;</li>
            {githubPages && <li><strong>GitHub</strong> — dostawca hostingu tej wersji strony, w zakresie danych technicznych związanych z jej odwiedzaniem.</li>}
          </ul>
          <p>Dane mogą zostać udostępnione także podmiotom uprawnionym do ich otrzymania na podstawie przepisów prawa.</p>
        </section>
        <section id="transfery" aria-labelledby="transfers-title">
          <h2 id="transfers-title">6. Przekazywanie danych poza EOG</h2>
          <p>Według wykazu podwykonawców JDM.pl dane i kopie zapasowe są przechowywane w centrach danych na terenie Europejskiego Obszaru Gospodarczego. Dostawca wskazuje możliwość dostępu spoza EOG w związku ze wsparciem technicznym grupy OVHcloud, przy zastosowaniu decyzji Komisji Europejskiej o odpowiednim stopniu ochrony albo standardowych klauzul umownych. Szczegóły lokalizacji i zabezpieczeń znajdują się w <a href="https://jdm.pl/podwykonawcy-rodo/">wykazie podwykonawców JDM.pl</a>.</p>
          {githubPages && <p>W związku z korzystaniem z GitHub Pages dane techniczne mogą być przetwarzane również poza EOG, w tym w USA. GitHub opisuje stosowanie standardowych klauzul umownych i uczestnictwo w EU–US Data Privacy Framework. Informacje o podstawach transferu i zabezpieczeniach są dostępne w części „International data transfers” oraz „Data Privacy Framework” <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">polityki prywatności GitHub</a>.</p>}
          <p>Informacje o zabezpieczeniach dotyczących Twoich danych i sposobie uzyskania ich kopii możesz otrzymać, kontaktując się z nami na <a href="mailto:patrycja@impact-lab.pl">patrycja@impact-lab.pl</a>.</p>
        </section>
        <section id="przechowywanie" aria-labelledby="retention-title">
          <h2 id="retention-title">7. Czas przechowywania danych</h2>
          <p>Dane z korespondencji przechowujemy przez czas potrzebny do udzielenia odpowiedzi i zakończenia sprawy. Jeżeli zachowanie określonych danych jest niezbędne do ustalenia, dochodzenia lub obrony roszczeń, przechowujemy je w niezbędnym zakresie do upływu właściwego terminu przedawnienia lub prawomocnego zakończenia postępowania. Podstawą takiego przetwarzania jest art. 6 ust. 1 lit. f RODO, a naszym uzasadnionym interesem jest ochrona praw.</p>
          <p>Dane techniczne są przechowywane w ramach bieżącej obsługi i cyklu rotacji logów dostawcy hostingu. Jeżeli logi są potrzebne do zbadania konkretnego błędu lub incydentu bezpieczeństwa, odpowiedni fragment może zostać zachowany do jego wyjaśnienia, a gdy jest to niezbędne do ochrony roszczeń — na zasadach opisanych wyżej. Logów nie wykorzystujemy do długotrwałego śledzenia odwiedzających.</p>
          {githubPages && <p>Okres przechowywania danych technicznych przetwarzanych przez GitHub do własnych celów bezpieczeństwa określa GitHub zgodnie ze swoją <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">polityką prywatności</a>.</p>}
          <p>Jeżeli korespondencja prowadzi do zawarcia umowy, przechowywanie dokumentacji umownej i rozliczeniowej podlega właściwym przepisom oraz zasadom dotyczącym tej współpracy. Informacje odnoszące się do tego przetwarzania przekazujemy przy zawieraniu umowy.</p>
        </section>
        <section id="prawa" aria-labelledby="rights-title">
          <h2 id="rights-title">8. Twoje prawa</h2>
          <p>Na zasadach określonych w RODO przysługuje Ci prawo:</p>
          <ul>
            <li>dostępu do danych i otrzymania ich kopii;</li>
            <li>sprostowania nieprawidłowych lub uzupełnienia niekompletnych danych;</li>
            <li>usunięcia danych lub ograniczenia przetwarzania — w przypadkach przewidzianych prawem;</li>
            <li>przenoszenia danych, gdy przetwarzanie odbywa się w sposób zautomatyzowany na podstawie zgody lub umowy;</li>
            <li>wniesienia sprzeciwu z przyczyn związanych z Twoją szczególną sytuacją, gdy przetwarzanie opiera się na prawnie uzasadnionym interesie.</li>
          </ul>
          <p>Jeżeli określone przetwarzanie odbywa się na podstawie zgody, możesz ją wycofać w dowolnym momencie, bez wpływu na zgodność z prawem wcześniejszego przetwarzania.</p>
          <p>Aby skorzystać ze swoich praw, napisz na <a href="mailto:patrycja@impact-lab.pl">patrycja@impact-lab.pl</a>. Możesz również złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych. Informacje o składaniu skarg znajdują się na stronie <a href="https://uodo.gov.pl/">UODO</a>.</p>
        </section>
        <section id="profilowanie" aria-labelledby="profiling-title">
          <h2 id="profiling-title">9. Profilowanie i zautomatyzowane decyzje</h2>
          <p>W ramach tej strony nie wykorzystujemy Twoich danych do podejmowania w sposób wyłącznie zautomatyzowany decyzji wywołujących skutki prawne lub podobnie istotnie na Ciebie wpływających, w tym poprzez profilowanie.</p>
        </section>
        <section id="aktualizacje" aria-labelledby="updates-title">
          <h2 id="updates-title">10. Aktualizacje polityki</h2>
          <p>Politykę aktualizujemy, gdy zmienia się sposób działania strony lub przetwarzania danych. Datę aktualnej wersji podajemy na początku dokumentu.</p>
        </section>
      </article>
    </main>
    <Footer onHomePage={false}/>
  </>;
}
