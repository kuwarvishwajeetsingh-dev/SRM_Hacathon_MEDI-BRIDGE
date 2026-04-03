'use client';

import { useState, useEffect } from 'react';
import { Wind, AlertCircle } from 'lucide-react';

interface AqiData {
  aqi: number;
  category: string;
  color: string;
  precautions: string;
}

function getAqiInfo(aqi: number): AqiData {
  if (aqi <= 50) return { aqi, category: 'Good', color: '#10B981', precautions: 'Air quality is satisfactory. No risk.' };
  if (aqi <= 100) return { aqi, category: 'Moderate', color: '#F59E0B', precautions: 'Acceptable. Sensitive groups should limit prolonged outdoor exertion.' };
  if (aqi <= 150) return { aqi, category: 'Unhealthy for Sensitive Groups', color: '#F97316', precautions: 'People with lung/heart disease, older adults, and children should reduce outdoor exertion.' };
  if (aqi <= 200) return { aqi, category: 'Unhealthy', color: '#EF4444', precautions: 'Everyone may begin to experience health effects. Limit outdoor exertion.' };
  if (aqi <= 300) return { aqi, category: 'Very Unhealthy', color: '#8B5CF6', precautions: 'Health warnings of emergency conditions. Avoid all outdoor activities.' };
  return { aqi, category: 'Hazardous', color: '#7F1D1D', precautions: 'Health alert: serious risk. Remain indoors and keep windows closed.' };
}

export default function AqiWidget() {
  const [aqiData, setAqiData] = useState<AqiData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!('geolocation' in navigator)) return;

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const url = `https://api.waqi.info/feed/geo:${lat};${lon}/?token=demo`;
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          const data = await res.json();
          if (data && data.data && data.data.aqi !== undefined) {
            const aqi = typeof data.data.aqi === 'number' ? data.data.aqi : parseInt(data.data.aqi);
            setAqiData(getAqiInfo(aqi));
          }
        } catch (e) {
          console.error('AQI Error:', e);
          setError(true);
        }
      },
      () => setError(true),
      { timeout: 10000 }
    );
  }, []);

  if (error || !aqiData) return null; // Hide silently if unavailable

  return (
    <div className="fixed bottom-6 left-6 z-50 group">
      {/* Mini Widget */}
      <div 
        className="flex items-center gap-2.5 px-3 py-2 rounded-2xl cursor-default transition-all shadow-lg hover:shadow-xl"
        style={{ 
          background: 'rgba(255, 255, 255, 0.75)', 
          backdropFilter: 'blur(16px)',
          border: `1px solid ${aqiData.color}30` 
        }}
      >
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center font-800 text-xs text-white" 
          style={{ background: aqiData.color }}
        >
          <span>{Math.round(aqiData.aqi)}</span>
        </div>
        <div className="flex flex-col pr-1">
          <span className="text-[10px] font-800 uppercase tracking-widest leading-none text-gray-500 mb-0.5 mt-0.5">Local AQI</span>
          <span className="text-xs font-600 leading-none" style={{ color: aqiData.color }}>
            {aqiData.category}
          </span>
        </div>
      </div>

      {/* Hover Panel */}
      <div 
        className="absolute bottom-full left-0 mb-3 w-64 p-4 rounded-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl border"
        style={{
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(20px)',
          borderColor: `${aqiData.color}20`
        }}
      >
        <div className="flex items-start gap-3 mb-2">
          <AlertCircle size={18} style={{ color: aqiData.color }} className="flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-700 text-sm mb-1" style={{ color: '#1A2A1A' }}>Precautions</h4>
            <p className="text-xs leading-relaxed" style={{ color: '#6B7B6B' }}>
              {aqiData.precautions}
            </p>
          </div>
        </div>
        
        {/* Decorative arrow pointing down to the badge */}
        <div 
          className="absolute -bottom-2 left-6 w-4 h-4 rotate-45 border-r border-b"
          style={{ 
            background: 'rgba(255, 255, 255, 0.96)',
            borderColor: `${aqiData.color}20` 
          }} 
        />
      </div>
    </div>
  );
}
