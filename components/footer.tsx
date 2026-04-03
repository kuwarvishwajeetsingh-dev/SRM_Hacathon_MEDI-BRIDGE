'use client';

export default function Footer() {
  return (
    <footer className="w-full border-t" style={{ borderColor: 'rgba(200,216,192,0.40)', background: 'linear-gradient(135deg, rgba(91,163,160,0.03) 0%, rgba(122,181,212,0.02) 100%)' }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-700 text-sm mb-4" style={{ color: '#2C3A2C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              About MediAssist
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#7A8B7A' }}>
              Your all-in-one AI-powered medical companion providing symptom assessment, healthcare locator, medication guides, and emergency support.
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-700 text-sm mb-4" style={{ color: '#2C3A2C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Key Features
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: '#7A8B7A' }}>
              <li>✨ AI Symptom Checker</li>
              <li>📍 Healthcare Locator</li>
              <li>💊 OTC Medicine Guide</li>
              <li>🏥 Emergency SOS</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-700 text-sm mb-4" style={{ color: '#2C3A2C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Disclaimer
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: '#8FAF8F' }}>
              This tool provides general health information. Always consult qualified healthcare professionals for medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(91,163,160,0.20), transparent)', margin: '32px 0' }} />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: '#8FAF8F' }}>
          <p>
            © 2026 MediAssist. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-teal-600 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-teal-600 transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Educational Notice */}
        <div 
          className="mt-8 p-4 sm:p-6 rounded-2xl text-center" 
          style={{ 
            background: 'linear-gradient(135deg, rgba(91,163,160,0.08) 0%, rgba(122,181,212,0.06) 100%)',
            border: '1px solid rgba(91,163,160,0.15)'
          }}
        >
          <p className="text-xs sm:text-sm font-600 mb-2" style={{ color: '#5BA3A0' }}>
            🎓 Built for Educational Purposes
          </p>
          <p className="text-xs leading-relaxed" style={{ color: '#7A8B7A' }}>
            Developed by <span style={{ fontWeight: 700, color: '#5BA3A0' }}>Aryabytes</span> as an educational initiative. This application is designed to provide general health information and promote health literacy. For medical emergencies, please call emergency services immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}
