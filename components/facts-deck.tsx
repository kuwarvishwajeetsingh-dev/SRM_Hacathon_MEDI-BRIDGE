'use client';

import { useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HealthFact {
  emoji: string;
  title: string;
  info: string;
  color: string;
}

const FACTS: HealthFact[] = [
  { emoji: '❤️', title: 'Your Heart', info: 'Beats ~100k times daily, pumping 2,000 gallons of blood.', color: '#D4927A' },
  { emoji: '🧠', title: 'The Brain', info: 'Uses 20% of oxygen despite being 2% of body weight.', color: '#7AB5D4' },
  { emoji: '🦠', title: 'Microbiome', info: 'You have 38 trillion bacteria — you are 50% microbial.', color: '#5BA3A0' },
  { emoji: '👁️', title: 'Super Vision', info: 'The eye can detect light at the level of a single photon.', color: '#8FAF8F' },
  { emoji: '🫁', title: 'Lung Area', info: 'Unfolded alveoli cover the area of a tennis court.', color: '#C9A96E' },
  { emoji: '🦴', title: 'Bone Strength', info: 'Bone is 5x stronger than steel by weight.', color: '#D4927A' },
  { emoji: '💤', title: 'Sleep Wash', info: 'The brain flushes toxic waste only while you sleep.', color: '#7AB5D4' },
  { emoji: '💪', title: 'Electric Muscles', info: 'Muscle contraction is triggered by electrical signals.', color: '#5BA3A0' },
  { emoji: '🧬', title: 'DNA Length', info: 'Uncoiled DNA would stretch to Pluto and back.', color: '#8FAF8F' },
  { emoji: '💊', title: 'Placebo', info: 'Open-label placebos still produce clinical improvements.', color: '#C9A96E' },
  { emoji: '🌡️', title: 'Body Temp', info: 'The real average is 36.6°C and cooling over decades.', color: '#D4927A' },
  { emoji: '🤸', title: 'Neurogenesis', info: 'Cardio physically grows new memory cells in the brain.', color: '#7AB5D4' },
  { emoji: '💧', title: 'Thirst', info: 'By feeling thirsty, you are already 1-2% dehydrated.', color: '#8FAF8F' },
  { emoji: '🫀', title: 'Gut Brain', info: 'The gut makes 95% of your serotonin, the happy hormone.', color: '#C9A96E' },
];

export default function FactsDeck() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth > 640 ? 320 : 220;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <div className="relative group w-full">
      {/* Scroll area */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-3 sm:gap-4 pb-6 pt-2 px-2 sm:px-0 snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {FACTS.map((fact, index) => (
          <div 
            key={index}
            className="snap-center flex-shrink-0 w-64 sm:w-72 h-32 sm:h-36 rounded-2xl p-4 sm:p-5 flex flex-col justify-center transition-all hover:-translate-y-2 hover:shadow-xl hover:scale-105"
            style={{
              background: 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(24px) saturate(180%)',
              border: `1px solid ${fact.color}35`,
              boxShadow: '0 8px 32px rgba(90, 110, 90, 0.05)',
              animation: `float-facts 3s ease-in-out ${index * 0.15}s infinite`,
            }}
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <span className="text-xl sm:text-2xl drop-shadow-sm flex-shrink-0 inline-block" style={{ animation: `bounce-emoji 2s ease-in-out ${0.1 + index * 0.1}s infinite` }}>{fact.emoji}</span>
              <h4 className="font-700 text-xs sm:text-sm truncate" style={{ color: '#2C3A2C' }}>{fact.title}</h4>
            </div>
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: '#5A6B5A' }}>
              {fact.info}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button 
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-3 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 shadow-md hidden sm:flex"
        style={{ background: 'white', border: '1px solid rgba(200,216,192,0.60)', color: '#3A5A44' }}
        aria-label="Scroll left"
      >
        <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
      </button>

      <button 
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-3 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 shadow-md hidden sm:flex"
        style={{ background: 'white', border: '1px solid rgba(200,216,192,0.60)', color: '#3A5A44' }}
        aria-label="Scroll right"
      >
        <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
      </button>

      <style jsx global>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
        @keyframes float-facts {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes bounce-emoji {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}
