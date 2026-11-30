'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { hero } from '@/lib/content';

const slides = [
  {
    title: ['Ambitni ludzie.', 'Mądrzejsze organizacje.'],
    lead: hero.lead,
    description: hero.description,
    duration: 8000,
  },
  {
    title: ['Wiedzieć więcej to za mało.', 'Rozwijaj to, co robi różnicę.'],
    lead: '',
    description: 'Projektujemy rozwój wokół realnych wyzwań biznesu. Wzmacniamy kompetencje, które pomagają ludziom działać skuteczniej — indywidualnie, w zespołach i w całej organizacji.',
    duration: 12000,
  },
  {
    title: ['Najpierw fakty. Potem decyzje.', 'Bez założeń i zbędnych działań.'],
    lead: '',
    description: 'Nie wszystko, co wygląda na problem, jest jego przyczyną. Nie wszystko, co głośne w organizacji, jest najważniejsze. Pomagamy zrozumieć organizację, zespoły i ludzi. Łączymy dane, obserwacje i perspektywy pracowników. Dostarczamy obiektywnych podstaw co warto zmienić, a czego nie trzeba zmieniać wcale.',
    duration: 20000,
  },
  {
    title: ['Nie kopiuj rynku.', 'Stwórz to, czego jeszcze na nim nie ma.'],
    lead: '',
    description: 'Facylitujemy pracę zespołów, pomagając im przełamywać schematy i tworzyć odważne rozwiązania — od standardów i procesów po nowe modele współpracy i systemy oceny. Tak powstają pomysły, które pomagają biznesowi wyprzedzać konkurencję.',
    duration: 15000,
  },
];

const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const rotating = autoPlay && !reducedMotion;

  useEffect(() => {
    if (!rotating || hovered) return;

    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      clearTimeout(timer);
      if (!document.hidden) {
        timer = setTimeout(() => setActiveSlide(current => (current + 1) % slides.length), slides[activeSlide].duration);
      }
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [activeSlide, hovered, rotating]);

  function selectSlide(index: number) {
    setAutoPlay(false);
    setActiveSlide((index + slides.length) % slides.length);
  }

  return <section
    className="hero hero-centered hero-carousel container"
    aria-label="Poznaj Impact Lab"
    aria-roledescription="karuzela"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    onFocusCapture={event => {
      if (!(event.target instanceof Element) || !event.target.closest('[data-rotation-control]')) {
        setAutoPlay(false);
      }
    }}
  >
    <div className="hero-copy">
      <div id="hero-slides" className="hero-slides" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
        {slides.map((slide, index) => <div
          key={slide.title[0]}
          className="hero-slide"
          data-active={index === activeSlide}
          role="group"
          aria-roledescription="slajd"
          aria-label={`${index + 1} z ${slides.length}`}
          aria-hidden={index !== activeSlide}
          inert={index !== activeSlide}
        >
          <h1 id={`hero-heading-${index}`} className={index === 0 ? undefined : 'hero-slide-heading'}>
            {slide.title.map((line, lineIndex) => <span className="hero-heading-line" key={line}>
              {index === 0 && lineIndex === 1 ? <>{line.slice(0, -1)}<span className="period">.</span></> : line}
            </span>)}
          </h1>
          <p className="hero-description">{slide.lead && <><strong>{slide.lead}</strong><br/></>}{slide.description}</p>
        </div>)}
      </div>
      <div className="hero-actions"><a className="button button-primary" href="#oferta">Poznaj naszą ofertę <ArrowRight size={17}/></a><a className="button button-outline" href="#kontakt">Porozmawiajmy <ArrowRight size={17}/></a></div>
      <div className="hero-carousel-controls" role="group" aria-label="Sterowanie karuzelą">
        <button className="hero-carousel-button" type="button" aria-label="Poprzedni slajd" aria-controls="hero-slides" onClick={() => selectSlide(activeSlide - 1)}><ChevronLeft size={18} aria-hidden="true"/></button>
        <div className="hero-carousel-dots">
          {slides.map((slide, index) => <button
            key={slide.title[0]}
            className="hero-carousel-dot"
            type="button"
            aria-label={`Slajd ${index + 1}: ${slide.title.join(' ')}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            aria-controls="hero-slides"
            onClick={() => selectSlide(index)}
          ><span/></button>)}
        </div>
        <button className="hero-carousel-button" type="button" aria-label="Następny slajd" aria-controls="hero-slides" onClick={() => selectSlide(activeSlide + 1)}><ChevronRight size={18} aria-hidden="true"/></button>
        {!reducedMotion && <button className="hero-carousel-button hero-carousel-rotation" type="button" data-rotation-control aria-label={rotating ? 'Wstrzymaj automatyczne przewijanie' : 'Wznów automatyczne przewijanie'} onClick={() => setAutoPlay(current => !current)}>{rotating ? <Pause size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}</button>}
      </div>
    </div>
  </section>;
}

