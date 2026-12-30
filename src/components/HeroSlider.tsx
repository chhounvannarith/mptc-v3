import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/portalData';
import { Language, PageRoute } from '../data/types';
import { SmartImage } from './SmartImage';

interface HeroSliderProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onJumpToServices: () => void;
}

export function HeroSlider({
  lang,
  onNavigate,
  onJumpToServices,
}: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleSecondary = () => {
    if (current.secondaryCta.action === 'services') {
      onJumpToServices();
    } else if (current.secondaryCta.action === 'about') {
      onNavigate('about');
    } else {
      onNavigate('publications');
    }
  };

  return (
    <section
      aria-label="Featured Ministry Highlights"
      className="relative w-full h-[520px] sm:h-[560px] lg:h-[600px] overflow-hidden bg-[#002854]"
    >
      {/* Layered slide backgrounds */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === index ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={idx !== index}
        >
          <SmartImage
            src={slide.image}
            alt={slide.alt[lang]}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
              idx === index ? 'scale-[1.03]' : 'scale-100'
            }`}
          />
          {/* Measured institutional blue-to-orange gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#002854]/92 via-[#004282]/72 to-[#002854]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001d3d]/85 via-transparent to-[#002854]/30" />
          <div className="absolute bottom-0 right-0 w-1/2 h-40 bg-gradient-to-tl from-[#F58220]/22 to-transparent pointer-events-none" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pb-16">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#7fd6f5] tracking-wide mb-4">
            {current.kicker[lang]}
          </p>
          <h1 className="font-display font-bold text-white text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-tight text-balance">
            {current.title[lang]}
          </h1>
          <p className="mt-5 text-[15px] sm:text-[17px] text-white/88 leading-relaxed max-w-xl">
            {current.subtitle[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate(current.primaryCta.route)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F58220] hover:bg-[#e07213] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{current.primaryCta.label[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleSecondary}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/12 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {current.secondaryCta.label[lang]}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Slide ${idx + 1}: ${slide.title[lang]}`}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === index ? 'w-10 bg-[#F58220]' : 'w-4 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-black/25 hover:bg-black/45 border border-white/20 text-white transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-black/25 hover:bg-black/45 border border-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-black/25 hover:bg-black/45 border border-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
