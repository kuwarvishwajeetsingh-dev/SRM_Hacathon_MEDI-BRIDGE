'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Phone, MapPinIcon, Stethoscope, Heart, Pill, Loader } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const facilities = {
  hospitals: [
    {
      name: 'Central Medical Hospital',
      phone: '(555) 123-4567',
      distance: '0.8 miles',
      specialties: ['Emergency', 'Cardiology', 'Neurology'],
    },
    {
      name: 'St. Grace Healthcare Center',
      phone: '(555) 234-5678',
      distance: '1.2 miles',
      specialties: ['Pediatrics', 'Orthopedics', 'Surgery'],
    },
    {
      name: 'Metropolitan Clinical Institute',
      phone: '(555) 345-6789',
      distance: '2.1 miles',
      specialties: ['Oncology', 'Radiology', 'Gastroenterology'],
    },
  ],
  chemists: [
    {
      name: 'Premier Pharmacy Plus',
      phone: '(555) 456-7890',
      distance: '0.3 miles',
      specialties: ['24/7 Service', 'Vaccination', 'Consulting'],
    },
    {
      name: 'HealthCare Chemists',
      phone: '(555) 567-8901',
      distance: '0.6 miles',
      specialties: ['Compound Medications', 'Home Delivery'],
    },
    {
      name: 'MediPharma Solutions',
      phone: '(555) 678-9012',
      distance: '1.4 miles',
      specialties: ['Insurance Billing', 'Medical Equipment'],
    },
  ],
  specialists: [
    {
      name: 'Dr. Sarah Chen - Cardiologist',
      phone: '(555) 789-0123',
      distance: '0.9 miles',
      specialties: ['Cardiology', 'Hypertension', 'Heart Disease'],
    },
    {
      name: 'Dr. James Wilson - Gastroenterologist',
      phone: '(555) 890-1234',
      distance: '1.5 miles',
      specialties: ['Gastroenterology', 'Digestive Health'],
    },
    {
      name: 'Dr. Lisa Martinez - Psychiatrist',
      phone: '(555) 901-2345',
      distance: '2.0 miles',
      specialties: ['Mental Health', 'Anxiety', 'Depression'],
    },
    {
      name: 'Dr. Michael Kim - Pediatrician',
      phone: '(555) 012-3456',
      distance: '1.1 miles',
      specialties: ['Pediatrics', 'Child Health'],
    },
  ],
};

function FacilityCard({ facility }: { facility: typeof facilities.hospitals[0] }) {
  return (
    <div className="group animate-in fade-in duration-500 p-4 rounded-lg border border-green-200 bg-white/60 hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 transition-all duration-300 hover:shadow-md hover:border-green-400 cursor-pointer">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-gray-900 group-hover:text-green-900 transition-colors">{facility.name}</h3>
        <div className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full whitespace-nowrap">
          <MapPinIcon className="h-3 w-3" />
          {facility.distance}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Phone className="h-3.5 w-3.5 text-blue-600" />
          {facility.phone}
        </div>
        <div className="flex flex-wrap gap-1">
          {facility.specialties.map((specialty) => (
            <span key={specialty} className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
              {specialty}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HealthcareLocator() {
  const [activeTab, setActiveTab] = useState('hospitals');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(true);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocLoading(false);
          console.log('[v0] Location acquired:', position.coords);
        },
        (error) => {
          setLocError('Location access denied. Showing default results.');
          setLocLoading(false);
          console.log('[v0] Geolocation error:', error.message);
        },
        { timeout: 5000 }
      );
    } else {
      setLocError('Geolocation not supported');
      setLocLoading(false);
    }
  }, []);

  return (
    <div className="w-full animate-float" style={{ animationDelay: '0.2s' }}>
      <div className="acrylic-green shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-102 animate-in fade-in duration-500 delay-100 overflow-hidden rounded-2xl p-8 h-full flex flex-col">
        <div className="mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-green-700 animate-pulse" />
          <h2 className="text-xl font-semibold text-green-900">Healthcare Locator</h2>
          {locLoading && <Loader className="h-4 w-4 animate-spin text-green-600" />}
          {location && <span className="text-xs text-green-700 font-medium">(Location enabled)</span>}
        </div>

        {locError && (
          <div className="mb-4 p-2 rounded-lg bg-amber-100/70 border border-amber-300 text-xs text-amber-800">
            {locError}
          </div>
        )}

        <div className="hidden md:flex mb-4 h-32 w-full bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-lg border border-green-300/50 items-center justify-center acrylic-green">
          <div className="text-center">
            <MapPinIcon className="h-8 w-8 text-green-600 opacity-60 mx-auto mb-2" />
            <p className="text-xs text-green-800">{location ? `Lat: ${location.lat.toFixed(3)}° | Lng: ${location.lng.toFixed(3)}°` : 'Enable location to see nearby facilities'}</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-3 bg-white/50 border border-green-200">
            <TabsTrigger value="hospitals" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
              Hospitals
            </TabsTrigger>
            <TabsTrigger value="chemists" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
              Pharmacies
            </TabsTrigger>
            <TabsTrigger value="specialists" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
              Specialists
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="hospitals" className="space-y-3 pr-4">
              {facilities.hospitals.map((facility, i) => (
                <FacilityCard key={i} facility={facility} />
              ))}
            </TabsContent>

            <TabsContent value="chemists" className="space-y-3 pr-4">
              {facilities.chemists.map((facility, i) => (
                <FacilityCard key={i} facility={facility} />
              ))}
            </TabsContent>

            <TabsContent value="specialists" className="space-y-3 pr-4">
              {facilities.specialists.map((facility, i) => (
                <FacilityCard key={i} facility={facility} />
              ))}
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>
    </div>
  );
}
