'use client';

import { useState, useEffect } from 'react';
import { Phone, X, AlertTriangle, Save } from 'lucide-react';

const LS_KEY = 'mediassist_emergency_contact';

export default function EmergencyButton() {
  const [contact, setContact] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LS_KEY);
    if (stored) {
      setContact(stored);
    } else {
      // First launch: ask for number
      setTimeout(() => setModalOpen(true), 1800);
    }
  }, []);

  const handleSave = () => {
    if (!inputVal.trim()) return;
    localStorage.setItem(LS_KEY, inputVal.trim());
    setContact(inputVal.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setModalOpen(false);
    }, 1000);
  };

  const handleCall = () => {
    if (contact) {
      window.location.href = `tel:${contact}`;
    } else {
      setModalOpen(true);
    }
  };

  return (
    <>
      {/* SOS Button */}
      <button
        id="emergency-sos-btn"
        onClick={handleCall}
        className="sos-btn animate-pulse-emergency flex items-center gap-1.5"
        aria-label="Emergency SOS - Call emergency contact"
        title={contact ? `Call ${contact}` : 'Set emergency contact'}
        style={{ 
          position: 'fixed', 
          top: '16px', 
          right: '16px', 
          zIndex: 9999,
          background: 'linear-gradient(135deg, #ff4b4b, #d32f2f)',
          color: 'white',
          boxShadow: '0 4px 15px rgba(211, 47, 47, 0.4)',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '99px',
          fontWeight: 700
        }}
      >
        <Phone size={15} strokeWidth={2.5} />
        <span>SOS</span>
      </button>

      {/* Setup / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ zIndex: 10000 }}
          onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-fade-in" />

          {/* Modal */}
          <div
            className="glass-modal relative w-full max-w-sm mx-4 rounded-3xl p-7 animate-scale-in"
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X size={16} className="text-gray-500" />
            </button>

            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto"
              style={{ background: 'linear-gradient(135deg, #E5534B, #C0392B)' }}
            >
              <AlertTriangle size={26} className="text-white" />
            </div>

            <h2 className="text-xl font-700 text-center mb-1" style={{ fontWeight: 700 }}>
              Emergency Contact
            </h2>
            <p className="text-sm text-center mb-6" style={{ color: '#6B7B6B' }}>
              {contact
                ? 'Update your emergency contact number. It will be called instantly when you press SOS.'
                : 'Save a number to call instantly in emergencies. It stays private on your device.'}
            </p>

            <div className="space-y-3">
              <div className="relative">
                <Phone
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: '#5BA3A0' }}
                />
                <input
                  type="tel"
                  className="search-input"
                  style={{ paddingLeft: '44px', borderRadius: '14px' }}
                  placeholder={contact || '+1 (555) 000-0000'}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                  autoFocus
                />
              </div>

              <button
                onClick={handleSave}
                disabled={!inputVal.trim()}
                className="w-full py-3 rounded-2xl font-600 text-white flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  fontWeight: 600,
                  background: saved
                    ? 'linear-gradient(135deg, #27AE60, #2ECC71)'
                    : inputVal.trim()
                    ? 'linear-gradient(135deg, #5BA3A0, #7AB5D4)'
                    : '#C5D5C5',
                  cursor: inputVal.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                <Save size={15} />
                {saved ? 'Saved!' : 'Save Contact'}
              </button>

              {contact && (
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-full py-2.5 rounded-2xl font-500 text-sm transition-all duration-200"
                  style={{
                    fontWeight: 500,
                    background: 'rgba(91, 163, 160, 0.10)',
                    color: '#5BA3A0',
                  }}
                >
                  Keep current: {contact}
                </button>
              )}
            </div>

            <p className="text-xs text-center mt-4" style={{ color: '#9AA89A' }}>
              🔒 Stored locally on your device — never shared.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
