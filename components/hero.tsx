'use client';

import { useEffect, useRef, useState } from 'react';

const FEATURES = [
  { icon: '🤖', label: 'AI Diagnosis' },
  { icon: '📍', label: 'Health Hub' },
  { icon: '💊', label: 'OTC Guide' },
  { icon: '🌿', label: 'Home Remedies' },
  { icon: '🚨', label: 'SOS Ready' },
];

const STATS = [
  { value: '98%', label: 'Accuracy' },
  { value: '50K+', label: 'Remedies' },
  { value: '24/7', label: 'Available' },
];

export default function Hero() {
  const floatRef = useRef<HTMLDivElement>(null);
  const [displayedStats, setDisplayedStats] = useState({ value: 0, shown: false });

  useEffect(() => {
    const el = floatRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / cy) * -8;
      const ry = ((e.clientX - cx) / cx) * 8;
      el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    const onLeave = () => { el.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)'; };
    window.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Animated gradient blobs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', top: '-10%', left: '-10%',
          width: '60vw', height: '60vw', maxWidth: '600px', maxHeight: '600px',
          background: 'radial-gradient(circle, rgba(91,163,160,0.35) 0%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'floatSlow 9s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: '-5%', right: '-8%',
          width: '50vw', height: '50vw', maxWidth: '500px', maxHeight: '500px',
          background: 'radial-gradient(circle, rgba(122,181,212,0.35) 0%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          animation: 'floatSlow 12s ease-in-out infinite reverse',
          pointerEvents: 'none',
        }}
      />

      {/* Animated accent line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: '2px',
          height: '200px',
          background: 'linear-gradient(180deg, rgba(91,163,160,0.5) 0%, transparent 100%)',
          animation: 'slideDown 3s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Main content wrapper */}
      <div className="relative z-10 w-full max-w-full lg:max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left content area */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Badge with animation */}
            <div
              className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-xs mb-8 sm:mb-10 dark:bg-slate-800 dark:border-slate-700"
              style={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, rgba(91,163,160,0.12) 0%, rgba(122,181,212,0.08) 100%)',
                border: '1.5px solid rgba(91,163,160,0.45)',
                color: '#2A7A78',
                letterSpacing: '0.10em',
                animation: 'fadeInDown 0.9s ease-out',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-teal-500 via-sky-500 to-teal-500 inline-block flex-shrink-0 animate-pulse" style={{ boxShadow: '0 0 8px rgba(91,163,160,0.6)' }} />
              <span className="whitespace-nowrap">✨ Premium AI Medical Assistant</span>
            </div>

            {/* Main Headline with gradient */}
            <h1
              className="leading-tight mb-6 sm:mb-10 dark:text-gray-100 text-balance"
              style={{
                fontWeight: 950,
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                lineHeight: 1.05,
                color: '#050D0B',
                animation: 'fadeInDown 1.1s ease-out 0.15s both',
                letterSpacing: '-0.02em',
              }}
            >
              Your Health{' '}
              <span 
                className="headline-gradient"
                style={{
                  background: 'linear-gradient(120deg, #5BA3A0 0%, #7AB5D4 40%, #5BA3A0 80%, #3A9995 100%)',
                  backgroundSize: '200% auto',
                  animation: 'slideGradient 4s ease infinite',
                  display: 'inline-block',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Reimagined
              </span>{' '}
              <br className="hidden sm:block" />
              with AI Intelligence
            </h1>

            {/* Subheadline */}
            <p
              className="max-w-2xl mb-12 sm:mb-14 dark:text-gray-300 text-pretty"
              style={{ 
                color: '#4A6B5A', 
                lineHeight: 1.9, 
                fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
                animation: 'fadeInUp 1s ease-out 0.3s both',
                fontWeight: 500,
              }}
            >
              Experience cutting-edge AI-powered diagnosis combined with expert medical knowledge. Access local healthcare facilities, comprehensive OTC guides, and emergency support — all in one beautifully designed platform.
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 mb-14 sm:mb-16 w-full sm:w-auto"
              style={{ animation: 'fadeInUp 1s ease-out 0.4s both' }}
            >
              <button
                onClick={() => scrollTo('#chatbot')}
                className="w-full sm:w-auto px-10 sm:px-12 py-4.5 sm:py-5 rounded-2xl text-white text-base transition-all duration-300 font-bold group relative overflow-hidden shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #5BA3A0 0%, #3A9995 50%, #7AB5D4 100%)',
                  boxShadow: '0 12px 40px rgba(91,163,160,0.35)',
                }}
                onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 18px 50px rgba(91,163,160,0.5)'; }}
                onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = ''; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 40px rgba(91,163,160,0.35)'; }}
              >
                <span style={{ fontSize: '1.15em', marginRight: '10px' }}>🚀</span>
                Start Diagnosis Now
              </button>
              <button
                onClick={() => scrollTo('#hub')}
                className="w-full sm:w-auto px-10 sm:px-12 py-4.5 sm:py-5 rounded-2xl text-base transition-all duration-300 font-bold"
                style={{
                  fontWeight: 700,
                  background: 'rgba(255,255,255,0.88)',
                  border: '2.5px solid rgba(91,163,160,0.50)',
                  color: '#2A7A78',
                  backdropFilter: 'blur(15px)',
                  boxShadow: '0 8px 28px rgba(90,110,90,0.12)',
                }}
                onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 14px 40px rgba(90,110,90,0.18)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(91,163,160,0.70)'; }}
                onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = ''; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 28px rgba(90,110,90,0.12)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(91,163,160,0.50)'; }}
              >
                <span style={{ fontSize: '1.15em', marginRight: '10px' }}>📍</span>
                Find Healthcare
              </button>
            </div>

            {/* Feature Chips with stagger animation */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full max-w-2xl lg:max-w-none mb-10">
              {FEATURES.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 px-4.5 sm:px-5.5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-gray-200 flex-shrink-0 hover:scale-115 transition-all duration-300 cursor-pointer font-600"
                  style={{
                    background: 'rgba(255,255,255,0.78)',
                    border: '1.5px solid rgba(91,163,160,0.60)',
                    backdropFilter: 'blur(14px)',
                    color: '#2A7A78',
                    animation: `fadeInUp 1s ease-out ${0.45 + i * 0.1}s both`,
                  }}
                  onMouseOver={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(91,163,160,0.15)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(91,163,160,0.70)'; (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)'; }}
                  onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.78)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(91,163,160,0.60)'; (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
                >
                  <span className="flex-shrink-0" style={{ fontSize: '1.3em' }}>{f.icon}</span>
                  <span className="whitespace-nowrap">{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Enhanced floating card */}
          <div className="hidden lg:col-span-4 xl:col-span-3 lg:flex items-center justify-center" style={{ animation: 'fadeInRight 1.2s ease-out 0.4s both' }}>
            <div
              ref={floatRef}
              className="glass-card p-8 sm:p-9 text-left w-full max-w-[320px] relative"
              style={{
                transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                animation: 'float 5s ease-in-out infinite',
                boxShadow: '0 35px 100px rgba(91,163,160,0.25), inset 0 1px 0 rgba(255,255,255,0.5)',
                border: '2px solid rgba(91,163,160,0.40)',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(235,248,245,0.6) 100%)',
              }}
              onMouseOver={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = '0 45px 120px rgba(91,163,160,0.35), inset 0 1px 0 rgba(255,255,255,0.8)';
                el.style.borderColor = 'rgba(91,163,160,0.60)';
                el.style.transform = 'translateY(-5px)';
              }}
              onMouseOut={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = '0 35px 100px rgba(91,163,160,0.25), inset 0 1px 0 rgba(255,255,255,0.5)';
                el.style.borderColor = 'rgba(91,163,160,0.40)';
                el.style.transform = 'translateY(0)';
              }}
            >
              {/* Decorative top accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '10%',
                  right: '10%',
                  height: '3px',
                  background: 'linear-gradient(90deg, transparent, #5BA3A0, #7AB5D4, #5BA3A0, transparent)',
                  borderRadius: '99px',
                  boxShadow: '0 0 15px rgba(91,163,160,0.5)',
                }}
              />
              
              <p className="text-xs mb-6 font-bold tracking-widest" style={{ color: '#5BA3A0', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.2em' }}>🔄</span> Smart Assessment
              </p>
              {['Symptom Input', 'AI Analysis', 'Smart Triage', 'Doctor Ready'].map((t, i) => (
                <div 
                  key={i} 
                  className="py-3.5 pl-4 border-l-3 dark:text-gray-200 dark:border-slate-600 hover:translate-x-2 hover:border-l-4 transition-all duration-300 font-600 group" 
                  style={{ 
                    color: '#1F5A58', 
                    borderColor: `rgba(91,163,160,${0.4 + i * 0.15})`,
                    fontSize: '0.95rem',
                  }}
                >
                  <span style={{ color: '#5BA3A0', marginRight: '10px', fontWeight: 'bold', fontSize: '1.1em' }}>{i + 1}.</span> 
                  <span className="group-hover:text-teal-700 transition-colors">{t}</span>
                </div>
              ))}
              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(91,163,160,0.15)' }}>
                <p style={{ fontSize: '0.8rem', color: '#7A8B7A', fontStyle: 'italic' }}>✓ Takes ~2 minutes • Highly Accurate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-18 sm:mt-24 grid grid-cols-3 gap-6 sm:gap-12 max-w-3xl mx-auto lg:mx-0 lg:justify-start">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="text-center lg:text-left p-4 sm:p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300"
              style={{ 
                animation: `fadeInUp 1s ease-out ${0.55 + i * 0.15}s both`,
                background: 'rgba(91,163,160,0.05)',
                border: '1.5px solid rgba(91,163,160,0.20)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <p
                className="font-black mb-2 sm:mb-3"
                style={{
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                  color: '#5BA3A0',
                }}
              >
                {stat.value}
              </p>
              <p style={{ fontSize: 'clamp(0.8rem, 1.3vw, 1rem)', color: '#5A6B5A', fontWeight: 600, letterSpacing: '0.05em' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Enhanced scroll indicator */}
        <div 
          className="flex flex-col items-center gap-3 mt-12 sm:mt-16"
          style={{ animation: 'fadeIn 1.5s ease-out 1.2s both' }}
        >
          <span className="text-xs dark:text-gray-400 font-bold tracking-[0.15em]" style={{ color: '#5A9D9A', textTransform: 'uppercase' }}>↓ Scroll to Discover</span>
          <div
            className="w-7 h-12 rounded-full flex items-start justify-center pt-3 dark:border-slate-600"
            style={{ 
              border: '2.5px solid rgba(91,163,160,0.50)',
              animation: 'pulse 2.5s ease-in-out infinite',
            }}
          >
            <div
              className="w-1.5 h-3 rounded-full"
              style={{ background: '#5BA3A0', animation: 'bounce 2.5s ease-in-out infinite' }}
            />
          </div>
        </div>
      </div>

      {/* Enhanced animations and effects */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(91,163,160,0.3), inset 0 0 20px rgba(91,163,160,0.05); }
          50% { box-shadow: 0 0 40px rgba(91,163,160,0.6), inset 0 0 30px rgba(91,163,160,0.1); }
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
        }
        .dark .glass-card {
          background: rgba(15, 23, 42, 0.60);
        }
      `}</style>
    </section>
  );
}
