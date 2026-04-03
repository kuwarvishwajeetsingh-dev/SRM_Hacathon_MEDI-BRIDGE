'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { ExternalLink, Phone } from 'lucide-react';

// Fix for default marker icons in Leaflet with Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface Facility {
  id: number;
  name: string;
  lat: number;
  lon: number;
  phone?: string;
  tags: string[];
}

// A functional component to dynamically update map view when center changes
function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 13);
  }, [lat, lng, map]);
  return null;
}

export default function MapView({ 
  location, 
  facilities,
  activeColor
}: { 
  location: { lat: number, lng: number },
  facilities: Facility[],
  activeColor: string
}) {
  const center: [number, number] = [location.lat, location.lng];

  // Custom icon based on the active tab color
  const customIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', // A fallback, we use CSS filter below
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
    className: 'custom-hue-marker' // Use CSS to adapt hue if needed
  });

  return (
    <div className="w-full rounded-xl overflow-hidden flex flex-col" style={{ border: `1px solid ${activeColor}40`, height: '100%', minHeight: '400px' }}>
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', minHeight: '400px', zIndex: 0, position: 'relative' }}
        className="leaflet-container"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap lat={location.lat} lng={location.lng} />
        
        {/* User location marker (blue) */}
        <Marker position={center} zIndexOffset={1000}>
          <Popup>
            <div className="font-600 text-sm">📍 You are here</div>
          </Popup>
        </Marker>

        {/* Facility markers */}
        {facilities.map((f) => (
          <Marker key={f.id} position={[f.lat, f.lon]}>
            <Popup>
              <div className="min-w-[150px]">
                <h3 className="font-600 text-sm mb-1">{f.name || 'Unnamed Facility'}</h3>
                {f.phone && (
                  <div className="flex items-center gap-1.5 mb-2 text-xs">
                    <Phone size={10} style={{ color: activeColor }} />
                    <a href={`tel:${f.phone}`} className="font-500" style={{ color: activeColor }}>
                      {f.phone}
                    </a>
                  </div>
                )}
                <div className="flex flex-wrap gap-1 mb-2">
                  {f.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded-sm bg-gray-100 text-gray-600 border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://www.openstreetmap.org/node/${f.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-500 hover:underline"
                  style={{ color: activeColor }}
                >
                  View on OSM <ExternalLink size={9} />
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <style jsx global>{`
        .leaflet-container {
          min-height: 400px !important;
          height: 100% !important;
          width: 100% !important;
          background-color: #f3f4f0 !important;
          border-radius: 0.75rem;
        }
        .leaflet-control-attribution {
          display: none !important;
        }
        .leaflet-pane,
        .leaflet-tile-pane,
        .leaflet-overlay-pane {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
        }
      `}</style>
    </div>
  );
}
