'use client';

import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Droplets, Wind, Leaf } from 'lucide-react';

const conditions = [
  {
    title: 'Seasonal Flu',
    icon: AlertTriangle,
    color: 'text-red-600',
    bgColor: 'from-red-50 to-orange-50',
    borderColor: 'border-red-200',
    remedies: [
      { remedy: 'Warm salt water gargle', frequency: '3-4 times daily' },
      { remedy: 'Get 7-9 hours sleep nightly', frequency: 'Daily' },
      { remedy: 'Ibuprofen for fever (400-600mg)', frequency: 'Every 6-8 hours' },
    ],
  },
  {
    title: 'Spring Pollen Allergies',
    icon: Leaf,
    color: 'text-green-600',
    bgColor: 'from-green-50 to-emerald-50',
    borderColor: 'border-green-200',
    remedies: [
      { remedy: 'Keep windows closed during high pollen counts', frequency: 'April-May' },
      { remedy: 'Take Cetirizine antihistamine', frequency: 'Once daily' },
      { remedy: 'Shower to remove pollen before bed', frequency: 'Evenings' },
    ],
  },
  {
    title: 'Dry Skin & Chapped Lips',
    icon: Droplets,
    color: 'text-blue-600',
    bgColor: 'from-blue-50 to-cyan-50',
    borderColor: 'border-blue-200',
    remedies: [
      { remedy: 'Increase water intake to 8+ glasses', frequency: 'Daily' },
      { remedy: 'Use humidifier in bedroom', frequency: 'Evenings' },
      { remedy: 'Apply moisturizer within 3 minutes of bathing', frequency: 'Twice daily' },
    ],
  },
  {
    title: 'Air Quality Concerns',
    icon: Wind,
    color: 'text-amber-600',
    bgColor: 'from-amber-50 to-yellow-50',
    borderColor: 'border-amber-200',
    remedies: [
      { remedy: 'Use N95/KN95 masks when outdoors', frequency: 'High AQI days' },
      { remedy: 'Run HEPA air purifier indoors', frequency: 'Continuously' },
      { remedy: 'Monitor local AQI index', frequency: 'Daily' },
    ],
  },
];

function ConditionCard({
  condition,
}: {
  condition: typeof conditions[0];
}) {
  const IconComponent = condition.icon;

  return (
    <div className={`group animate-in fade-in duration-500 rounded-xl border ${condition.borderColor} bg-gradient-to-br ${condition.bgColor} p-3 sm:p-4 transition-all duration-300 hover:shadow-lg hover:scale-102 overflow-hidden relative`}>
      {/* Animated background on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
          <IconComponent className={`h-4 w-4 sm:h-5 sm:w-5 ${condition.color} flex-shrink-0 mt-0.5`} />
          <h3 className="font-semibold text-xs sm:text-sm text-gray-900">{condition.title}</h3>
        </div>

        <div className="space-y-2">
          {condition.remedies.map((item, i) => (
            <div key={i} className="text-xs sm:text-sm bg-white/40 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/60 hover:bg-white/60 transition-colors">
              <div className="font-medium text-gray-900">{item.remedy}</div>
              <div className="text-xs text-gray-600 mt-0.5">
                <span className="inline-block bg-gradient-to-r from-gray-500 to-gray-600 bg-clip-text text-transparent font-semibold">
                  {item.frequency}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SeasonalHealthBoard() {
  return (
    <div className="w-full animate-float" style={{ animationDelay: '0.6s' }}>
      <div className="acrylic-amber shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-102 animate-in fade-in duration-500 delay-300 overflow-hidden rounded-2xl p-4 sm:p-6 lg:p-8">
        <div className="mb-4 sm:mb-6 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 animate-pulse" />
          <h2 className="text-lg sm:text-xl font-semibold text-amber-900">Current Health Trends & Remedies</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {conditions.map((condition, i) => (
            <ConditionCard key={i} condition={condition} />
          ))}
        </div>

        <div className="mt-4 sm:mt-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 p-3 sm:p-4">
          <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2 text-xs sm:text-sm">
            <AlertTriangle className="h-4 w-4" />
            Important Notice
          </h3>
          <p className="text-xs text-blue-800 leading-relaxed">
            These are general wellness recommendations. For persistent symptoms lasting more than 5-7 days or severe conditions, please consult a licensed healthcare professional. Always check medication interactions and contraindications.
          </p>
        </div>
      </div>
    </div>
  );
}
