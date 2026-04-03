'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pill, AlertCircle } from 'lucide-react';

const medicines = [
  { name: 'Ibuprofen', use: 'Pain Relief & Fever', icon: '💊' },
  { name: 'Cetirizine', use: 'Antihistamine', icon: '🤧' },
  { name: 'Acetaminophen', use: 'Fever & Pain', icon: '💊' },
  { name: 'Diphenhydramine', use: 'Allergy & Sleep', icon: '😴' },
  { name: 'Omeprazole', use: 'Acid Reflux', icon: '🫔' },
  { name: 'Loperamide', use: 'Diarrhea Relief', icon: '💧' },
  { name: 'Guaifenesin', use: 'Cough Expectorant', icon: '🫁' },
  { name: 'Loratadine', use: 'Allergy Relief', icon: '🌼' },
];

function MedicineCard({ medicine }: { medicine: typeof medicines[0] }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-4 transition-all duration-300 hover:shadow-lg hover:border-blue-400 hover:scale-105 animate-in fade-in duration-500">
      {/* Animated gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-100 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

      <div className="relative z-10 space-y-3">
        <div className="text-3xl">{medicine.icon}</div>
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-900 transition-colors">{medicine.name}</h3>
          <p className="text-sm text-gray-600 group-hover:text-gray-700">{medicine.use}</p>
        </div>
        <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 hover:from-green-700 hover:to-emerald-700 w-fit">
          <AlertCircle className="h-3 w-3 mr-1" />
          No Prescription
        </Badge>
      </div>

      {/* Decorative animated border */}
      <div className="absolute inset-0 rounded-xl border border-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}

export default function OTCMedicineGuide() {
  return (
    <div className="w-full animate-float" style={{ animationDelay: '0.4s' }}>
      <div className="acrylic-cyan shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-102 animate-in fade-in duration-500 delay-200 overflow-hidden rounded-2xl p-8">
        <div className="mb-6 flex items-center gap-2">
          <Pill className="h-5 w-5 text-blue-600 animate-bounce" />
          <h2 className="text-xl font-semibold text-blue-900">OTC Medicine Guide</h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {medicines.map((medicine, i) => (
            <MedicineCard key={i} medicine={medicine} />
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-3">
          <p className="text-xs text-amber-800">
            <span className="font-semibold">Disclaimer:</span> Information provided is for educational purposes. Always read labels and consult healthcare professionals before use.
          </p>
        </div>
      </div>
    </div>
  );
}
