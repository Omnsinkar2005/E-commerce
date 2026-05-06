import React, { useState, useEffect, useCallback } from 'react';

const SLIDES = [
  {
    id: 1,
    image: 'https://placehold.co/1400x400/131921/febd69?text=🔥+Today%27s+Deals+-+Up+to+60%25+Off',
    title: "Today's Deals",
    subtitle: 'Up to 60% off on top products',
    cta: 'Shop Now',
    bg: 'from-amazon-dark to-amazon-nav',
  },
  {
    id: 2,
    image: 'https://placehold.co/1400x400/232f3e/ffffff?text=⚡+Flash+Sale+-+Electronics',
    title: 'Flash Sale — Electronics',
    subtitle: 'Limited time offers on gadgets & accessories',
    cta: 'Explore Deals',
    bg: 'from-[#1a3a5c] to-[#0d2137]',
  },
  {
    id: 3,
    image: 'https://placehold.co/1400x400/f90/131921?text=🚚+Free+Prime+Shipping+on+Orders+%2435%2B',
    title: 'Free Prime Shipping',
    subtitle: 'On all orders over $35',
    cta: 'Learn More',
    bg: 'from-[#b86e00] to-[#7a4800]',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % SLIDES.length), []);
  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);

  // Auto-advance every 4 s
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = SLIDES[current];

  return (
    <div className="relative w-full overflow-hidden select-none">
      {/* Slide */}
      <div className={`relative bg-gradient-to-r ${slide.bg} transition-all duration-500`}>
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-[220px] sm:h-[300px] md:h-[360px] object-cover opacity-30"
        />
        {/* Overlay text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h2 className="text-2xl sm:text-4xl font-bold drop-shadow mb-2">{slide.title}</h2>
          <p className="text-sm sm:text-lg text-gray-200 mb-5 drop-shadow">{slide.subtitle}</p>
          <button className="bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark font-bold px-6 py-2 rounded transition-colors text-sm sm:text-base">
            {slide.cta}
          </button>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors z-10"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors z-10"
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-amazon-yellow' : 'bg-white/50'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
