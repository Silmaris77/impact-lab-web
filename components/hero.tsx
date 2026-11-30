'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDE_DURATION = 9000;

const slides = [
  {
    title: ['Wiedzieć więcej to za mało.', 'Rozwijaj to, co robi różnicę.'],
    description: 'Projektujemy rozwój wokół realnych wyzwań biznesu. Wzmacniamy kompetencje, które pomagają ludziom działać skuteczniej — indywidualnie, w zespołach i w całej organizacji.',
  },
  {
    title: ['Najpierw fakty. Potem decyzje.', 'Bez założeń i zbędnych działań.'],
    description: 'Nie wszystko, co wygląda na problem, jest jego przyczyną. Nie wszystko, co głośne w organizacji, jest najważniejsze. Pomagamy zrozumieć organizację, zespoły i ludzi. Łączymy dane, obserwacje i perspektywy pracowników.',
  },
  {
    title: ['Nie kopiuj rynku.', 'Stwórz to, czego jeszcze na nim nie ma.'],
    description: 'Facylitujemy pracę zespołów, pomagając im przełamywać schematy i tworzyć odważne rozwiązania — od standardów i procesów po nowe modele współpracy i systemy oceny. Tak powstają pomysły, które pomagają biznesowi wyprzedzać konkurencję.',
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
  const elapsed = useRef(0);
  const progress = useRef<HTMLSpanElement>(null);
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const rotating = autoPlay && !reducedMotion;

  useEffect(() => {
    const paint = (value: number) => {
      if (progress.current) progress.current.style.transform = `scaleX(${value})`;
    };
    paint(rotating ? elapsed.current / SLIDE_DURATION : 1);
    if (!rotating || hovered) return;

    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      elapsed.current = Math.min(SLIDE_DURATION, elapsed.current + now - previous);
      previous = now;
      paint(elapsed.current / SLIDE_DURATION);
      if (elapsed.current >= SLIDE_DURATION) {
        elapsed.current = 0;
        setActiveSlide(current => (current + 1) % slides.length);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      previous = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };
    resume();
    document.addEventListener('visibilitychange', resume);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [activeSlide, hovered, rotating]);

  function selectSlide(index: number) {
    elapsed.current = 0;
    setAutoPlay(false);
    setActiveSlide((index + slides.length) % slides.length);
  }

  return <section
    className="hero hero-centered hero-carousel container"
    aria-label="Poznaj Impact Lab"
    aria-roledescription="karuzela"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setAutoPlay(false)}
  >
    <div className="hero-copy">
      <div
        id="hero-slides"
        className="hero-slides"
        aria-live={rotating ? 'off' : 'polite'}
        aria-atomic="true"
        onTouchStart={event => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY, time: performance.now() } : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || event.touches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && performance.now() - start.time < 900) {
            selectSlide(activeSlide + (dx < 0 ? 1 : -1));
          }
        }}
      >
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
          <h1 id={`hero-heading-${index}`} className="hero-slide-heading">
            {slide.title.map((line, lineIndex) => <span className="hero-heading-line" key={line}>
              <span className="hero-heading-line-text">{lineIndex === slide.title.length - 1 ? <>{line.slice(0, -1)}<span className="period">.</span></> : line}</span>
            </span>)}
          </h1>
          <p className="hero-description">{slide.description}</p>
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
          ><span className="hero-dot-track">{index === activeSlide && <span key={index} ref={progress} className="hero-dot-progress" aria-hidden="true"/>}</span></button>)}
        </div>
        <button className="hero-carousel-button" type="button" aria-label="Następny slajd" aria-controls="hero-slides" onClick={() => selectSlide(activeSlide + 1)}><ChevronRight size={18} aria-hidden="true"/></button>
      </div>
    </div>
  </section>;
}

