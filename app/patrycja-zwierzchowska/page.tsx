import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ExperienceDetails } from '@/components/experience-details';
import { assetPath } from '@/lib/asset-path';

export const metadata: Metadata = {
  title: 'Patrycja Zwierzchowska — projekty, klienci i certyfikaty | Impact Lab',
  description: 'Poznaj Patrycję Zwierzchowską, założycielkę Impact Lab. Doświadczenie w rozwoju ludzi, zespołów i organizacji, projekty, klienci i certyfikaty.',
};

export default function PatrycjaPage() {
  return <>
    <a href="#main" className="skip-link">Przejdź do treści</a>
    <Header onHomePage={false} contactHref={assetPath('/#kontakt')}/>
    <main id="main" tabIndex={-1} className="profile-page">
      <section className="profile-hero container" aria-labelledby="profile-title">
        <a className="profile-back" href={assetPath('/#o-nas')}><ArrowLeft size={17} aria-hidden="true"/>Powrót do strony głównej</a>
        <div className="profile-hero-grid">
          <div className="profile-portrait"><Image src={assetPath('/patrycja-zwierzchowska.jpg')} alt="Patrycja Zwierzchowska" width={1024} height={1024} sizes="(max-width: 600px) 100vw, (max-width: 900px) 40vw, 360px" preload/></div>
          <div className="profile-introduction">
            <p className="eyebrow">Założycielka Impact Lab</p>
            <h1 id="profile-title">Patrycja Zwierzchowska</h1>
            <p className="profile-roles">Trenerka · Konsultantka · Facylitatorka</p>
            <h2>Znam biznes od środka. Rozumiem ludzi. Łączę jedno z drugim.</h2>
            <p>Moje doświadczenie zawodowe zaczęło się od pracy w sprzedaży i obsłudze klienta, a następnie objęło HR w firmach finansowych i usługowych. Znam rzeczywistość, w której trzeba realizować cele, mierzyć się z presją i szukać rozwiązań mimo ograniczeń.</p>
          </div>
        </div>
      </section>
      <section className="profile-story container" aria-labelledby="profile-story-title">
        <h2 id="profile-story-title">Doświadczenie i sposób pracy</h2>
        <p>Od 2008 roku pracuję jako ekspert rozwoju, rozwijając ludzi, zespoły i organizacje. Projektuję i realizuję działania rozwojowe oraz diagnostyczne, wspieram menedżerów i pomagam zespołom wypracowywać rozwiązania odpowiadające na rzeczywiste wyzwania biznesowe.</p>
        <p>Dziś łączę te doświadczenia w pracy z obszarami, w których sposób działania ludzi bezpośrednio wpływa na wyniki: sprzedażą, obsługą klienta, przywództwem i współpracą.</p>
        <p>Nie zaczynam od gotowego programu. Najpierw sprawdzam, co naprawdę stoi za wyzwaniem. Potem dobieram metody i projektuję proces — od diagnozy, przez rozwój kompetencji, po warsztaty, w których zespoły tworzą własne rozwiązania.</p>
        <p>Facylituję, zamiast tylko przekazywać wiedzę. Angażuję, zamiast narzucać odpowiedzi. Stawiam na szczerość, prostotę i konkret. Wierzę, że najlepsze efekty pojawiają się wtedy, gdy odważnie kwestionujemy to, co przestało działać, wykorzystujemy potencjał ludzi i przekładamy dobre pomysły na działanie.</p>
      </section>
      <section className="profile-experience container" aria-labelledby="profile-experience-title">
        <h2 id="profile-experience-title">Projekty, klienci i certyfikaty</h2>
        <ExperienceDetails/>
      </section>
    </main>
    <Footer onHomePage={false}/>
  </>;
}
