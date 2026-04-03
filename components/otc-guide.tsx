'use client';

import { useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';

interface Drug {
  name: string;
  icon: string;
  tagline: string;
  brands: string[];
  targets: string[];
  dosage: { group: string; dose: string; frequency: string }[];
  sideEffects: string[];
  contraindications: string[];
  color: string;
}

const DRUGS: Drug[] = [
  {
    name: 'Ibuprofen',
    icon: '💊',
    tagline: 'Pain Relief & Anti-inflammatory',
    brands: ['Advil', 'Motrin', 'Nurofen', 'Brufen'],
    targets: ['Headache', 'Fever', 'Arthritis pain', 'Menstrual cramps', 'Muscle aches', 'Dental pain'],
    dosage: [
      { group: 'Children (6–11)', dose: '100–200mg', frequency: 'Every 6–8 hrs' },
      { group: 'Adults (12–64)',  dose: '200–400mg', frequency: 'Every 4–6 hrs (max 1200 mg/day)' },
      { group: 'Elderly (65+)',   dose: '200mg',     frequency: 'Every 6–8 hrs — cautiously' },
    ],
    sideEffects: ['Stomach upset or ulcers', 'Nausea', 'Dizziness', 'Heartburn', 'Fluid retention', 'Increased BP (long-term)'],
    contraindications: ['Peptic ulcer disease', 'Kidney/liver disease', 'Pregnancy (3rd trimester)', 'Known NSAID allergy', 'Blood thinners (warfarin)'],
    color: '#5BA3A0',
  },
  {
    name: 'Paracetamol',
    icon: '🌡️',
    tagline: 'Fever Reducer & Mild Pain Relief',
    brands: ['Tylenol', 'Calpol', 'Panadol', 'Dolo 650'],
    targets: ['Fever', 'Headache', 'Cold & flu symptoms', 'Mild-to-moderate pain'],
    dosage: [
      { group: 'Infants (0–2 yrs)',  dose: '10–15mg/kg', frequency: 'Every 4–6 hrs' },
      { group: 'Children (2–12)',    dose: '250–500mg',  frequency: 'Every 4–6 hrs (max 5 doses/day)' },
      { group: 'Adults',             dose: '500–1000mg', frequency: 'Every 4–6 hrs (max 4g/day)' },
    ],
    sideEffects: ['Well tolerated', 'Overdose: liver damage', 'Rare skin reactions'],
    contraindications: ['Liver disease', 'Alcohol dependency', 'Exceeding 4g/day'],
    color: '#7AB5D4',
  },
  {
    name: 'Cetirizine',
    icon: '🤧',
    tagline: 'Antihistamine — Allergy Relief',
    brands: ['Zyrtec', 'Reactine', 'Cetzine', 'Okacet'],
    targets: ['Seasonal allergies', 'Watery/itchy eyes', 'Runny nose', 'Hives', 'Insect bites'],
    dosage: [
      { group: 'Children (2–5)', dose: '2.5mg', frequency: 'Once or twice daily' },
      { group: 'Children (6–11)',dose: '5–10mg',frequency: 'Once daily' },
      { group: 'Adults',         dose: '10mg',  frequency: 'Once daily' },
    ],
    sideEffects: ['Drowsiness (mild)', 'Dry mouth', 'Dizziness', 'Headache'],
    contraindications: ['Severe kidney disease', 'Antihistamine allergy', 'Avoid alcohol'],
    color: '#8FAF8F',
  },
  {
    name: 'Omeprazole',
    icon: '🫔',
    tagline: 'Proton Pump Inhibitor — Acid Suppressor',
    brands: ['Prilosec', 'Losec', 'Omez', 'Ocid'],
    targets: ['Acid reflux / GERD', 'Peptic ulcers', 'Heartburn'],
    dosage: [
      { group: 'Children (1–11)', dose: '10–20 mg', frequency: 'Once daily before meals' },
      { group: 'Adults',          dose: '20–40 mg', frequency: 'Once daily (4–8 weeks)' },
    ],
    sideEffects: ['Headache', 'Diarrhoea or constipation', 'Long-term: low magnesium'],
    contraindications: ['Hypersensitivity to PPIs', 'Avoid long-term OTC use'],
    color: '#D4927A',
  },
  {
    name: 'Loperamide',
    icon: '💧',
    tagline: 'Anti-Diarrhoeal Agent',
    brands: ['Imodium', 'Lopex', 'Eldoper'],
    targets: ['Acute diarrhoea', 'Traveller\'s diarrhoea', 'IBS-related loose stools'],
    dosage: [
      { group: 'Children 6–8',  dose: '2mg',   frequency: 'After each loose stool (max 4)' },
      { group: 'Children 9–11', dose: '2mg',   frequency: 'Max 6 mg/day' },
      { group: 'Adults',        dose: '4mg -> 2mg', frequency: 'After each stool (max 16mg/day)' },
    ],
    sideEffects: ['Constipation', 'Bloating', 'Nausea', 'Abdominal cramps'],
    contraindications: ['Bloody diarrhoea', 'Fever >38.5°C', 'Children under 6', 'Bacterial enteritis'],
    color: '#C9A96E',
  },
];

export default function OTCGuide() {
  const [hoveredDrug, setHoveredDrug] = useState<Drug | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 p-4 rounded-2xl mb-6 bg-yellow-50/50 border border-yellow-200/50">
        <AlertTriangle size={16} className="text-yellow-600 mt-0.5" />
        <p className="text-[13px] leading-relaxed text-yellow-800">
          <strong>Educational only.</strong> Always read the full label and consult a pharmacist or physician before use.
        </p>
      </div>

      <p className="text-xs text-gray-500 mb-2">Hover over a medication to view dosage, side effects, and warnings.</p>

      {/* Main Grid + Panel */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 relative">
        {/* Left List */}
        <div className="w-full lg:w-5/12 space-y-2 min-w-0">
          {DRUGS.map((drug) => (
            <div 
              key={drug.name} 
              onMouseEnter={() => setHoveredDrug(drug)}
              onMouseLeave={() => setHoveredDrug(null)}
              className="group flex items-center justify-between p-3 sm:p-4 rounded-xl cursor-default transition-all duration-300 min-w-0"
              style={{
                background: hoveredDrug?.name === drug.name ? `${drug.color}15` : 'rgba(255,255,255,0.7)',
                border: `1px solid ${hoveredDrug?.name === drug.name ? drug.color : 'rgba(200,216,192,0.4)'}`,
              }}
            >
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="text-xl sm:text-2xl drop-shadow-sm flex-shrink-0">{drug.icon}</span>
                <div className="min-w-0 truncate">
                  <h3 className="font-600 text-xs sm:text-sm text-gray-800 truncate">{drug.name}</h3>
                  <p className="text-[10px] sm:text-[11px] text-gray-500 max-w-[150px] sm:max-w-[200px] truncate pr-2">{drug.tagline}</p>
                </div>
              </div>
              <Info size={14} className={hoveredDrug?.name === drug.name ? `opacity-100 flex-shrink-0` : `opacity-0 group-hover:opacity-50 flex-shrink-0`} strokeWidth={2} color={drug.color} />
            </div>
          ))}
        </div>

        {/* Right Hover Panel */}
        <div className="w-full lg:w-7/12 flex-shrink-0 relative min-w-0">
          {hoveredDrug ? (
            <div 
              className="sticky top-24 w-full min-h-[400px] rounded-2xl p-6 transition-all duration-300 shadow-xl border animate-fade-in"
              style={{ 
                background: 'rgba(255,255,255,0.95)', 
                backdropFilter: 'blur(20px)',
                borderColor: `${hoveredDrug.color}40`,
              }}
            >
              <div className="flex items-end gap-3 mb-5 border-b pb-4" style={{ borderColor: `${hoveredDrug.color}20` }}>
                <span className="text-4xl leading-none">{hoveredDrug.icon}</span>
                <div>
                  <h2 className="text-xl font-800 text-gray-900 leading-tight">{hoveredDrug.name}</h2>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {hoveredDrug.brands.map(b => (
                      <span key={b} className="text-[10px] uppercase font-600 px-1.5 py-0.5 rounded-sm" style={{ background: `${hoveredDrug.color}20`, color: hoveredDrug.color }}>
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Targets */}
              <div className="mb-4">
                <p className="text-[10px] font-800 uppercase tracking-widest text-gray-500 mb-2">Used For / Targets</p>
                <div className="flex flex-wrap gap-1.5">
                  {hoveredDrug.targets.map(t => (
                    <span key={t} className="text-[11px] font-500 px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dosage Table Compact */}
              <div className="mb-5">
                <p className="text-[10px] font-800 uppercase tracking-widest mb-2" style={{ color: hoveredDrug.color }}>Dosage Guide</p>
                <div className="rounded-xl overflow-hidden border border-gray-200 text-xs shadow-sm">
                  <table className="w-full text-left bg-white">
                    <thead className="bg-gray-50/80">
                      <tr>
                        <th className="px-3 py-2 font-700 text-gray-600 border-b border-gray-100">Group</th>
                        <th className="px-3 py-2 font-700 text-gray-600 border-b border-gray-100">Dose</th>
                        <th className="px-3 py-2 font-700 text-gray-600 border-b border-gray-100">Freq.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {hoveredDrug.dosage.map((d, i) => (
                        <tr key={i} className="hover:bg-gray-50/50">
                          <td className="px-3 py-2 font-500 text-gray-700">{d.group}</td>
                          <td className="px-3 py-2 font-700 text-gray-900">{d.dose}</td>
                          <td className="px-3 py-2 text-gray-500">{d.frequency}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Grid for Warnings */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 bg-orange-50/50 border border-orange-200/50 rounded-xl">
                  <p className="text-[10px] font-800 uppercase text-orange-800 mb-2">Side Effects</p>
                  <ul className="text-xs text-orange-950/80 space-y-1 pl-3 list-disc">
                    {hoveredDrug.sideEffects.slice(0, 4).map(s => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="p-3 bg-red-50/50 border border-red-200/50 rounded-xl">
                  <p className="text-[10px] font-800 uppercase text-red-800 mb-2">Warnings</p>
                  <ul className="text-xs text-red-950/80 space-y-1 pl-3 list-disc">
                    {hoveredDrug.contraindications.map(c => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              </div>

            </div>
          ) : (
            <div className="sticky top-24 w-full h-[400px] border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400">
              <Info size={36} className="mb-3 opacity-30" />
              <p className="text-sm font-500">Hover over a medication</p>
              <p className="text-xs text-gray-400 max-w-[200px] text-center mt-1">Select a drug from the left to view comprehensive warnings and dosage charts.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
