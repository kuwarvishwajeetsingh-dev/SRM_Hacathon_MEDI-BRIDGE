'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { MapPin, Phone, ExternalLink, Loader, Navigation, AlertTriangle } from 'lucide-react';

// Dynamically import the Leaflet map to avoid server-side window errors
const MapView = dynamic(() => import('@/components/map-view'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-white/50 animate-pulse rounded-xl border border-gray-200">
      <Loader className="animate-spin text-gray-400" size={24} />
    </div>
  )
});

const TABS = [
  { id: 'hospitals',   label: 'Hospitals',   icon: '🏥', color: '#5BA3A0', osmQuery: '"amenity"~"hospital|clinic"' },
  { id: 'pharmacies',  label: 'Pharmacies',  icon: '💊', color: '#7AB5D4', osmQuery: '"amenity"="pharmacy"' },
  { id: 'bloodbanks',  label: 'Blood Banks', icon: '🩸', color: '#D4927A', osmQuery: '"healthcare"="blood_donation"' },
  { id: 'ambulance',   label: 'Ambulance',   icon: '🚑', color: '#C9A96E', osmQuery: '"emergency"="ambulance_station"' },
  { id: 'specialists', label: 'Specialists', icon: '👨‍⚕️', color: '#8FAF8F', osmQuery: '"amenity"="doctors"' },
] as const;

type TabId = typeof TABS[number]['id'];

interface FacilityData {
  id: number;
  name: string;
  lat: number;
  lon: number;
  tags: Record<string, string>;
}

export default function HealthHub() {
  const [activeTab, setActiveTab] = useState<TabId>('hospitals');
  const [location, setLocation]   = useState<{ lat: number; lng: number } | null>(null);
  const [locError, setLocError]   = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  
  const [facilities, setFacilities] = useState<FacilityData[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  const requestLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocError('Geolocation is not supported on this device.');
      return;
    }
    setLocLoading(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocLoading(false);
      },
      (err) => {
        setLocError('Location access denied. Please enable location to use the map.');
        setLocLoading(false);
      },
      { timeout: 6000 }
    );
  };

  const activeTabData = TABS.find((t) => t.id === activeTab)!;

  // Fetch OpenStreetMap data via Overpass API when location/tab changes
  useEffect(() => {
    if (!location) return;

    const fetchOSMData = async () => {
      setIsFetching(true);
      try {
        const radius = 5000; // 5km
        const query = `
          [out:json][timeout:25];
          node(${activeTabData.osmQuery})(around:${radius},${location.lat},${location.lng});
          out body;
        `;
        
        const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        
        if (!res.ok) throw new Error("Failed to fetch location data");
        const data = await res.json();
        
        const parsed = (data.elements || []).map((el: any) => ({
          id: el.id,
          lat: el.lat,
          lon: el.lon,
          name: el.tags?.name || 'Unnamed Facility',
          tags: el.tags || {}
        }));
        
        setFacilities(parsed);
      } catch (err) {
        console.error("Overpass API Error:", err);
      } finally {
        setIsFetching(false);
      }
    };

    fetchOSMData();
  }, [location, activeTabData]);

  // Transform raw OSM data to display format
  const getMappedFacilities = () => {
    return facilities.map(f => {
      const displayTags = [];
      if (f.tags.emergency === 'yes') displayTags.push('Emergency');
      if (f.tags.dispensing === 'yes') displayTags.push('Dispensing');
      if (f.tags.wheelchair === 'yes') displayTags.push('♿ Acc.');
      if (f.tags.opening_hours) displayTags.push(f.tags.opening_hours.length > 15 ? 'Has Hours' : f.tags.opening_hours);
      
      return {
        id: f.id,
        name: f.name,
        lat: f.lat,
        lon: f.lon,
        phone: f.tags.phone || f.tags['contact:phone'] || '',
        tags: displayTags.length ? displayTags : ['Verified Location']
      };
    });
  };

  const mappedData = getMappedFacilities();

  return (
    <div className="glass-card overflow-hidden" style={{ minHeight: '640px', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(200,216,192,0.40)' }}>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-700 text-lg" style={{ fontWeight: 700, color: '#2C2E2B' }}>
              Local Health Hub
            </h2>
            <p className="text-sm mt-0.5" style={{ color: '#8FAF8F' }}>
              Find live healthcare services within 5km (Source: OpenStreetMap)
            </p>
          </div>
          <button
            onClick={requestLocation}
            disabled={locLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-500 transition-all"
            style={{
              fontWeight: 500,
              background: location
                ? 'rgba(91,163,160,0.12)'
                : 'linear-gradient(135deg, #5BA3A0, #7AB5D4)',
              color: location ? '#3A7A78' : 'white',
              border: location ? '1px solid rgba(91,163,160,0.30)' : 'none',
            }}
            aria-label="Share your location"
          >
            {locLoading ? <Loader size={14} className="animate-spin" /> : <Navigation size={14} />}
            {location ? `${location.lat.toFixed(3)}°, ${location.lng.toFixed(3)}°` : 'Enable Location'}
          </button>
        </div>

        {locError && (
          <div className="mt-3 px-4 py-2.5 rounded-xl text-xs animate-fade-up" style={{ background: 'rgba(201,169,110,0.14)', border: '1px solid rgba(201,169,110,0.35)', color: '#7A5A2A' }}>
            ⚠️ {locError}
          </div>
        )}
      </div>

      {/* Tab Pills */}
      <div className="px-6 py-4 border-b overflow-x-auto" style={{ borderColor: 'rgba(200,216,192,0.40)', scrollbarWidth: 'none' }}>
        <div className="flex gap-2" style={{ minWidth: 'max-content' }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-pill ${activeTab === tab.id ? 'active' : ''}`}
            >
              <span className="mr-1.5">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '0', height: '500px', position: 'relative' }} className="max-md:grid-cols-1 max-md:h-[400px] max-md:gap-4">
        
        {/* Map View */}
        <div style={{ padding: '16px', borderRight: '1px solid rgba(200,216,192,0.40)', height: '100%', display: 'flex', flexDirection: 'column' }} className="max-md:border-r-0 max-md:border-b-0 max-md:h-[350px]">
          {location ? (
            <div className="w-full h-full relative">
              <MapView 
                location={location} 
                facilities={mappedData}
                activeColor={activeTabData.color} 
              />
              {isFetching && (
                <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-500 text-gray-700 shadow flex items-center gap-2" style={{ zIndex: 1000 }}>
                  <Loader size={12} className="animate-spin" /> Fetching real-time data...
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-full rounded-xl flex flex-col items-center justify-center text-center p-4 sm:p-6 border-2 border-dashed" style={{ borderColor: 'rgba(200,216,192,0.60)', background: 'rgba(91,163,160,0.02)' }}>
              <MapPin size={32} className="mb-3" style={{ color: '#9AA89A' }} />
              <p className="font-600 text-sm mb-1" style={{ color: '#3A5A44' }}>Location Required</p>
              <p className="text-xs max-w-xs" style={{ color: '#7A8B7A' }}>Allow location access to view live interactive maps showing free, open-source real healthcare data directly from OpenStreetMap.</p>
            </div>
          )}
        </div>

        {/* List View */}
        <div style={{ height: '100%', overflowY: 'auto', padding: '16px', background: 'rgba(255,255,255,0.20)', borderLeft: '1px solid rgba(200,216,192,0.40)' }} className="max-md:border-l-0 max-md:h-auto">
          {!location ? (
             <div className="text-center py-8 text-xs font-500" style={{ color: '#9AA89A' }}>
               Awaiting location...
             </div>
          ) : isFetching && facilities.length === 0 ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-white/40 h-24 rounded-xl" />
              ))}
            </div>
          ) : facilities.length === 0 ? (
            <div className="text-center py-12 px-4">
               <AlertTriangle size={24} className="mx-auto mb-2 opacity-50" style={{ color: activeTabData.color }} />
               <p className="text-sm font-500" style={{ color: '#3A5A44' }}>No results returned</p>
               <p className="text-xs mt-1" style={{ color: '#7A8B7A' }}>There are no {activeTabData.label.toLowerCase()} tagged on OpenStreetMap within 5km of your location.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-600 mb-2" style={{ color: '#8FAF8F' }}>
                FOUND {facilities.length} FACILITIES
              </p>
              {mappedData.map((f, i) => (
                <div 
                  key={f.id} 
                  className="facility-card animate-fade-up" 
                  style={{ animationDelay: `${Math.min(i * 0.05, 0.5)}s` }}
                >
                  <h3 className="font-600 text-sm leading-snug mb-2" style={{ fontWeight: 600, color: '#2C2E2B' }}>
                    {f.name}
                  </h3>
                  
                  {f.phone && (
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <Phone size={12} style={{ color: '#8FAF8F', flexShrink: 0 }} />
                      <a
                        href={`tel:${f.phone}`}
                        className="text-xs font-500 transition-colors"
                        style={{ fontWeight: 500, color: '#5A6B5A' }}
                      >
                        {f.phone}
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {f.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase font-600 px-1.5 py-0.5 rounded-sm"
                        style={{ background: 'rgba(200,216,192,0.35)', color: '#3A5A44' }}
                      >
                         {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
