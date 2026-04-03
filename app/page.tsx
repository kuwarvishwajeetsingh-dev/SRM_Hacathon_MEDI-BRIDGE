'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';

import Navbar          from '@/components/navbar';
import Hero            from '@/components/hero';
import EmergencyButton from '@/components/emergency-button';
import AIChatbot       from '@/components/ai-chatbot';
import HealthHub       from '@/components/health-hub';
import OTCGuide        from '@/components/otc-guide';
import AilamentsDB     from '@/components/ailments-db';
import FactsDeck       from '@/components/facts-deck';
import AqiWidget       from '@/components/aqi-widget';
import Footer          from '@/components/footer';

// Dynamically import heavy canvas component
const ParticlesBg = dynamic(() => import('@/components/particles-bg'), { ssr: false });

/* ── Section wrapper ─────────────────────────────────────────────── */
function Section({
  id,
  title,
  subtitle,
  children,
  accentColor = '#5BA3A0',
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  accentColor?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      style={{ position: 'relative', padding: 'clamp(80px, 12vw, 140px) clamp(20px, 10vw, 100px)', scrollMarginTop: '72px', marginTop: 'clamp(30px, 5vw, 80px)' }}
    >
      <div style={{ maxWidth: '100%', margin: '0 auto' }}>
        {/* Section Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(40px, 6vw, 64px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
            paddingLeft: 'clamp(16px, 6vw, 60px)',
            paddingRight: 'clamp(16px, 6vw, 60px)',
          }}
        >
          <div className="section-divider" style={{ background: `linear-gradient(90deg, ${accentColor}, #7AB5D4)`, marginBottom: '20px' }} />
          <h2
            style={{
              fontWeight: 800,
              fontSize: 'clamp(1.6rem, 4vw, 3rem)',
              color: '#1A2A1A',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
            className="dark:text-gray-100"
          >
            {title}
          </h2>
          <p style={{ color: '#7A8B7A', fontSize: 'clamp(0.9rem, 2.4vw, 1.1rem)' }} className="dark:text-gray-400">{subtitle}</p>
        </div>

        {/* Content */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
            paddingLeft: 'clamp(16px, 6vw, 60px)',
            paddingRight: 'clamp(16px, 6vw, 60px)',
          }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

/* ── Floating section divider ────────────────────────────────────── */
function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        overflow: 'hidden',
        lineHeight: 0,
        transform: flip ? 'scaleX(-1)' : 'none',
        opacity: 0.45,
      }}
    >
      <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
        <path
          d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z"
          fill="rgba(200,216,192,0.35)"
        />
      </svg>
    </div>
  );
}

/* ── Main Page ───────────────────────────────────────────────────── */
export default function MediAssistPage() {
  const [shakeReset, setShakeReset] = useState(false);

  // DeviceMotionEvent Shake Detector
  useEffect(() => {
    let lastTime = 0;
    let lastX = 0, lastY = 0, lastZ = 0;
    const THRESHOLD = 18;
    const COOLDOWN  = 2000;

    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x == null || acc.y == null || acc.z == null) return;

      const now = Date.now();
      if (now - lastTime < 200) return;

      const dx = Math.abs(acc.x - lastX);
      const dy = Math.abs(acc.y - lastY);
      const dz = Math.abs(acc.z - lastZ);

      if ((dx + dy + dz) > THRESHOLD && (now - lastTime) > COOLDOWN) {
        lastTime = now;
        // Shake detected → reset chatbot, flash UI
        setShakeReset(true);
        setTimeout(() => setShakeReset(false), 500);
      }

      lastX = acc.x; lastY = acc.y; lastZ = acc.z;
    };

    // On iOS 13+, request permission
    const req = (DeviceMotionEvent as any).requestPermission;
    if (typeof req === 'function') {
      req().then((perm: string) => {
        if (perm === 'granted') window.addEventListener('devicemotion', handleMotion);
      });
    } else {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => window.removeEventListener('devicemotion', handleMotion);
  }, []);

  // Ensure page stays at top on initial load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 3D card tilt via mouse (applied globally on hover)
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.glass-card, .tilt-target');

    const onEnter = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const onMove = (ev: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = ((ev.clientY - cy) / (rect.height / 2)) * -5;
        const ry = ((ev.clientX - cx) / (rect.width / 2)) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01,1.01,1.01)`;
        card.style.transition = 'transform 0.1s ease';
      };
      const onLeave = () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.45s ease';
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    };

    cards.forEach((c) => c.addEventListener('mouseenter', onEnter as any));
    return () => cards.forEach((c) => c.removeEventListener('mouseenter', onEnter as any));
  }, []);

  return (
    <div
      className="relative min-h-screen mesh-bg overflow-x-hidden"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      {/* Particle Background */}
      <ParticlesBg />

      {/* AQI Tracker */}
      <AqiWidget />

      {/* Emergency SOS */}
      <EmergencyButton />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main
        className="relative w-full"
        style={{ zIndex: 1, minHeight: '100vh' }}
      >
        {/* Hero */}
        <Hero />

        <WaveDivider />

        {/* AI Medical Chatbot */}
        <Section
          id="features"
          title="AI Medical Diagnosis"
          subtitle="Answer a few guided questions. Our AI will assess your symptoms and provide a preliminary triage report."
          accentColor="#5BA3A0"
        >
          <AIChatbot onReset={shakeReset} />
        </Section>

        {/* Decorative separator */}
        <div
          aria-hidden="true"
          style={{ height: '2px', background: 'linear-gradient(90deg, transparent, rgba(200,216,192,0.60), transparent)', margin: '0 10%' }}
        />

        {/* Local Health Hub */}
        <Section
          id="hub"
          title="Local Health Hub"
          subtitle="Locate hospitals, pharmacies, blood banks, ambulances, and specialists near you — all in one place."
          accentColor="#7AB5D4"
        >
          <HealthHub />
        </Section>

        <WaveDivider flip />

        {/* OTC Medication Guide */}
        <Section
          id="otc"
          title="OTC Medication Guide"
          subtitle="Comprehensive guide to common non-prescription medicines — dosages, brand names, side effects, and contraindications."
          accentColor="#C9A96E"
        >
          <OTCGuide />
        </Section>

        <div
          aria-hidden="true"
          style={{ height: '2px', background: 'linear-gradient(90deg, transparent, rgba(200,216,192,0.60), transparent)', margin: '0 10%' }}
        />

        {/* Common Ailments & Remedies */}
        <Section
          id="ailments"
          title="Common Ailments & Home Remedies"
          subtitle="Search seasonal diseases, allergies, and conditions. Discover evidence-based household cures and prevention tips."
          accentColor="#8FAF8F"
        >
          <AilamentsDB />
        </Section>

        <WaveDivider />

        {/* Health Facts Deck */}
        <Section
          id="facts"
          title='"Did You Know?" Health Facts'
          subtitle="Swipe through fascinating, science-backed facts about the human body. Tap a card to reveal more."
          accentColor="#D4927A"
        >
          <FactsDeck />
        </Section>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
