'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEFAULT_HERO_SLIDES, isHeroSlide, type HeroSlide } from '@/lib/hero-slides-data';

export default function HeroSlider() {
  const [slides, setSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch('/api/hero-slides')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: unknown) => {
        if (Array.isArray(d) && d.length > 0 && d.every(isHeroSlide)) {
          setSlides(d as HeroSlide[]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setCurrent((c) => (slides.length ? Math.min(c, slides.length - 1) : 0));
  }, [slides.length]);

  useEffect(() => {
    if (slides.length === 0) return;
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      5000,
    );
    return () => clearInterval(t);
  }, [slides]);

  const prev = () =>
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  if (slides.length === 0) {
    return (
      <div className="h-[420px] md:h-[560px] bg-gray-900 flex items-center justify-center text-white/50 text-sm">
        Nema definisanih slajdova
      </div>
    );
  }

  return (
    <div className="relative h-[420px] md:h-[560px] overflow-hidden bg-gray-900 select-none">
      {slides.map((slide, i) => (
        <div
          key={i}
          aria-hidden={i !== current}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            key={`${slide.image}-${i}`}
            src={slide.image}
            alt={`${slide.line1} ${slide.accent}`}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
              <div className="max-w-xl">
                <span className="inline-block text-xs text-white/75 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-3 py-1 mb-5 tracking-wide">
                  {slide.tag}
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-3">
                  {slide.line1}{' '}
                  <span className="text-[#ff5555]">{slide.accent}</span>
                </h1>
                <p className="text-gray-300 text-sm md:text-base mb-7 leading-relaxed max-w-md">
                  {slide.sub}
                </p>
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 bg-[#cc0000] hover:bg-[#a80000] text-white font-bold px-7 py-3.5 rounded-xl transition-colors text-sm shadow-xl"
                >
                  {slide.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Prethodna"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/25 hover:bg-black/50 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all border border-white/10 hover:border-white/30"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Sljedeća"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/25 hover:bg-black/50 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all border border-white/10 hover:border-white/30"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slajd ${i + 1}`}
            className={`rounded-full transition-all duration-400 ${
              i === current
                ? 'w-7 h-2.5 bg-white'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-5 right-6 z-20 text-white/50 text-xs font-medium tabular-nums">
        {current + 1} / {slides.length}
      </div>
    </div>
  );
}
