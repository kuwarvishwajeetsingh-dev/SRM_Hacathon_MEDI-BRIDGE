'use client';

import { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const NAV_LINKS = [
  { href: '#hero',       label: 'Home' },
  { href: '#chatbot',    label: 'AI Diagnosis' },
  { href: '#hub',        label: 'Health Hub' },
  { href: '#otc',        label: 'Medications' },
  { href: '#ailments',   label: 'Ailments' },
  { href: '#facts',      label: 'Health Facts' },
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [active, setActive]           = useState('#hero');
  const [menuOpen, setMenuOpen]       = useState(false);
  const [mounted, setMounted]         = useState(false);
  const menuRef                        = useRef<HTMLDivElement>(null);
  const { theme, setTheme }           = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy with IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 transition-all duration-300`}
        style={{
          zIndex: 9000,
          padding: scrolled ? '0' : '0',
          background: scrolled
            ? 'rgba(250,250,248,0.88)'
            : 'rgba(250,250,248,0.70)',
          backdropFilter: 'blur(26px) saturate(180%)',
          WebkitBackdropFilter: 'blur(26px) saturate(180%)',
          borderBottom: scrolled
            ? '1px solid rgba(200,216,192,0.45)'
            : '1px solid rgba(200,216,192,0.20)',
          boxShadow: scrolled ? '0 2px 24px rgba(90,110,90,0.09)' : 'none',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className="max-w-6xl mx-auto flex items-center justify-between"
          style={{ padding: '14px 24px' }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-2.5 outline-none"
            aria-label="MediAssist Home"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #5BA3A0, #7AB5D4)' }}
            >
              ✚
            </div>
            <span className="font-700 text-base hidden sm:block" style={{ fontWeight: 700, color: '#2C3A2C' }}>
              MediAssist
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 rounded-xl text-sm font-500 transition-all duration-200 outline-none"
                style={{
                  fontWeight: 500,
                  color: active === link.href ? '#5BA3A0' : '#5A6B5A',
                  background: active === link.href ? 'rgba(91,163,160,0.10)' : 'transparent',
                  borderBottom: active === link.href ? '2px solid #5BA3A0' : '2px solid transparent',
                  borderRadius: active === link.href ? '8px 8px 0 0' : '8px',
                }}
              >
                {link.label}
              </button>
            ))}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="ml-2 px-3 py-2 rounded-xl transition-all duration-200 outline-none"
                style={{
                  background: 'rgba(91,163,160,0.10)',
                  color: theme === 'dark' ? '#5A95B4' : '#5BA3A0',
                  fontSize: '18px',
                }}
                aria-label="Toggle theme"
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-xl outline-none transition-colors"
            style={{ background: menuOpen ? 'rgba(91,163,160,0.12)' : 'transparent' }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5.5 h-0.5 rounded-full transition-all duration-200"
              style={{
                width: '22px', height: '2px',
                background: '#2C3A2C',
                transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block rounded-full transition-all duration-200"
              style={{
                width: '22px', height: '2px',
                background: '#2C3A2C',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block rounded-full transition-all duration-200"
              style={{
                width: '22px', height: '2px',
                background: '#2C3A2C',
                transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/25 animate-fade-in"
            style={{ zIndex: 8998 }}
            onClick={() => setMenuOpen(false)}
          />
          <div
            ref={menuRef}
            className="fixed top-0 right-0 h-full glass-modal animate-slide-left"
            style={{ zIndex: 8999, width: '72vw', maxWidth: '300px', padding: '80px 24px 32px' }}
          >
            <p className="text-xs font-600 mb-5" style={{ fontWeight: 600, color: '#8FAF8F', letterSpacing: '0.1em' }}>
              NAVIGATE
            </p>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-4 py-3.5 rounded-2xl text-sm font-500 transition-all duration-200 outline-none"
                  style={{
                    fontWeight: 500,
                    color: active === link.href ? '#5BA3A0' : '#3A4A3A',
                    background: active === link.href ? 'rgba(91,163,160,0.12)' : 'transparent',
                  }}
                >
                  {link.label}
                </button>
              ))}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="text-left px-4 py-3.5 rounded-2xl text-sm font-500 transition-all duration-200 outline-none mt-3"
                  style={{
                    fontWeight: 500,
                    color: theme === 'dark' ? '#5A95B4' : '#5BA3A0',
                    background: 'rgba(91,163,160,0.12)',
                  }}
                >
                  {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
                </button>
              )}
            </nav>
          </div>
        </>
      )}
    </>
  );
}
