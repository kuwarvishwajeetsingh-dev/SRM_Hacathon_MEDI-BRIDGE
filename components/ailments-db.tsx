'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

interface Ailment {
  name: string;
  icon: string;
  season: string;
  category: string;
  symptoms: string[];
  remedies: { title: string; detail: string }[];
  prevention: string[];
  seeDoctor: string;
  color: string;
}

const AILMENTS: Ailment[] = [
  {
    name: 'Common Cold',
    icon: '🤧',
    season: 'Winter / Monsoon',
    category: 'Viral',
    color: '#7AB5D4',
    symptoms: ['Runny or stuffy nose', 'Sore throat', 'Mild cough', 'Sneezing', 'Low-grade fever', 'Fatigue'],
    remedies: [
      { title: 'Honey & Ginger Tea', detail: 'Mix 1 tsp raw honey + fresh ginger slices in hot water. Drink 2–3 times daily.' },
      { title: 'Steam Inhalation', detail: 'Inhale steam from hot water for 10 min. Clears nasal congestion.' },
    ],
    prevention: ['Wash hands frequently', 'Avoid touching face', 'Vitamin C and Zinc'],
    seeDoctor: 'Fever exceeds 39°C, persists >10 days, or breathing difficulty develops.',
  },
  {
    name: 'Seasonal Flu (Influenza)',
    icon: '🤒',
    season: 'Winter',
    category: 'Viral',
    color: '#D4927A',
    symptoms: ['High fever (38–40°C)', 'Severe body aches', 'Chills', 'Extreme fatigue', 'Dry cough', 'Headache'],
    remedies: [
      { title: 'Warm Broth & Soups', detail: 'Chicken broth provides electrolytes and anti-inflammatory compounds.' },
      { title: 'Elderberry Extract', detail: 'May reduce flu duration. Available as syrup or lozenges.' },
    ],
    prevention: ['Annual flu vaccination', 'Frequent handwashing', 'Avoid crowded spaces'],
    seeDoctor: 'Difficulty breathing, chest pain, confusion, or fever above 39.5°C lasting >3 days.',
  },
  {
    name: 'Food Poisoning',
    icon: '🤢',
    season: 'Summer / Monsoon',
    category: 'Bacterial / Parasitic',
    color: '#C9A96E',
    symptoms: ['Nausea and vomiting', 'Watery or bloody diarrhoea', 'Stomach cramps', 'Fever', 'Weakness'],
    remedies: [
      { title: 'ORS (Oral Rehydration Solution)', detail: 'Mix 6 tsp sugar + ½ tsp salt in 1 litre boiled water. Sip frequently.' },
      { title: 'BRAT Diet', detail: 'Bananas, Rice, Applesauce, Toast — bland foods easy on the stomach.' },
    ],
    prevention: ['Cook food to safe temperatures', 'Refrigerate perishables', 'Wash fruits thoroughly'],
    seeDoctor: 'Blood in stool, high fever, signs of severe dehydration, or symptoms >72 hours.',
  },
  {
    name: 'Acid Reflux / GERD',
    icon: '🔥',
    season: 'Year-round',
    category: 'Digestive',
    color: '#5BA3A0',
    symptoms: ['Burning sensation in chest', 'Regurgitation of acid', 'Difficulty swallowing', 'Sore throat'],
    remedies: [
      { title: 'Aloe Vera Juice', detail: '30ml of pure aloe vera juice before meals reduces inflammation.' },
      { title: 'Elevate Head During Sleep', detail: 'Raise head of bed 15–20 cm using a wedge pillow.' },
    ],
    prevention: ['Eat smaller meals', 'Avoid lying down within 3hrs of eating', 'Limit spicy/fatty foods'],
    seeDoctor: 'Symptoms >2x/week, difficulty swallowing, unexplained weight loss.',
  },
  {
    name: 'Migraine',
    icon: '🧠',
    season: 'Year-round',
    category: 'Neurological',
    color: '#8FAF8F',
    symptoms: ['Intense throbbing head pain', 'Sensitivity to light/sound', 'Nausea', 'Visual aura'],
    remedies: [
      { title: 'Dark, Quiet Room REST', detail: 'Lie down in a dark, quiet room with eyes closed.' },
      { title: 'Ice Pack on Head/Neck', detail: 'Apply ice pack wrapped in cloth to forehead for 15 min.' },
    ],
    prevention: ['Identify triggers (stress, sleep, diet)', 'Stay hydrated', 'Magnesium supplements'],
    seeDoctor: 'Sudden worst headache of life, neurological symptoms, or migraines >3x/week.',
  },
  {
    name: 'Conjunctivitis (Pink Eye)',
    icon: '👁️',
    season: 'Monsoon / Year-round',
    category: 'Bacterial / Viral',
    color: '#7AB5D4',
    symptoms: ['Red, pink eyes', 'Discharge (watery or yellow)', 'Itching or burning', 'Crusting of eyelids'],
    remedies: [
      { title: 'Warm Compresses', detail: 'Apply clean warm cloth to each eye for 5–10 min to loosen crusting.' },
      { title: 'Saline Eye Wash', detail: 'Gently rinse eye with sterile saline solution to remove discharge.' },
    ],
    prevention: ['Do not share towels or pillows', 'Wash hands before touching face', 'Replace contact lenses'],
    seeDoctor: 'Pain in the eye, vision changes, intense redness, or worsening after 3 days.',
  },
  {
    name: 'Dengue Fever',
    icon: '🦟',
    season: 'Monsoon',
    category: 'Viral (Vector-borne)',
    color: '#D4927A',
    symptoms: ['Sudden high fever', 'Severe eye/joint/muscle pain', 'Skin rash', 'Mild bleeding', 'Nausea'],
    remedies: [
      { title: 'High Fluid Intake', detail: 'Drink 2–3 litres of fluids daily (ORS, coconut water) to prevent dehydration.' },
      { title: 'Paracetamol Only', detail: 'NEVER use aspirin or ibuprofen as they increase bleeding risk.' },
    ],
    prevention: ['Use mosquito repellent', 'Eliminate stagnant water', 'Use bed nets'],
    seeDoctor: 'MANDATORY: Severe abdominal pain, persistent vomiting, or any bleeding requires emergency care.',
  },
];

export default function AilamentsDB() {
  const [query, setQuery] = useState('');
  const [hoveredAilment, setHoveredAilment] = useState<Ailment | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return AILMENTS;
    return AILMENTS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.symptoms.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative animate-fade-up">
        <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
        <input
          type="search"
          className="search-input bg-white/50 backdrop-blur-md rounded-2xl px-12 py-3 w-full border border-gray-200 focus:outline-none focus:border-teal-400 transition-colors"
          placeholder="Search ailments, symptoms (e.g., headache)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="text-xs text-gray-500">{filtered.length} results. Hover over a disease to view details.</p>

      {/* Main layout: Grid of ailments + Hover Panel (side-by-side on desktop) */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 relative">
        {/* List of items */}
        <div className="w-full lg:w-5/12 space-y-2 min-w-0">
          {filtered.length > 0 ? (
            filtered.map((a, i) => (
              <div 
                key={a.name} 
                onMouseEnter={() => setHoveredAilment(a)}
                onMouseLeave={() => setHoveredAilment(null)}
                className="group flex items-center justify-between p-3 sm:p-4 rounded-xl cursor-default transition-all duration-300 transform min-w-0"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  border: `1px solid ${hoveredAilment?.name === a.name ? a.color : 'rgba(200,216,192,0.5)'}`,
                  boxShadow: hoveredAilment?.name === a.name ? `0 4px 12px ${a.color}20` : 'none',
                }}
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <span className="text-xl sm:text-2xl flex-shrink-0">{a.icon}</span>
                  <div className="min-w-0">
                    <h3 className="font-600 text-xs sm:text-sm text-gray-800 truncate">{a.name}</h3>
                    <p className="text-[10px] sm:text-[11px] text-gray-500 truncate">{a.category}</p>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <span className="text-xs font-600 whitespace-nowrap" style={{ color: a.color }}>→</span>
                </div>
              </div>
            ))
          ) : (
             <div className="text-center py-10 text-gray-500">No ailments found.</div>
          )}
        </div>

        {/* Hover Information Panel (Sidebar) */}
        <div className="w-full lg:w-7/12 flex-shrink-0 relative min-w-0">
          {hoveredAilment ? (
             <div 
               className="sticky top-24 w-full h-auto min-h-[400px] rounded-2xl p-6 transition-all duration-300 shadow-xl border animate-fade-in"
               style={{ 
                 background: 'rgba(255,255,255,0.95)', 
                 backdropFilter: 'blur(20px)',
                 borderColor: `${hoveredAilment.color}40`,
               }}
             >
               <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <span className="text-4xl">{hoveredAilment.icon}</span>
                  <div>
                    <h2 className="text-xl font-800 text-gray-800">{hoveredAilment.name}</h2>
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-md font-600 text-gray-600 mt-1 inline-block">
                      Season: {hoveredAilment.season}
                    </span>
                  </div>
               </div>

               <div className="space-y-5">
                 {/* Symptoms */}
                 <div>
                   <h4 className="text-[11px] font-800 uppercase tracking-widest mb-2" style={{ color: hoveredAilment.color }}>Symptoms</h4>
                   <div className="flex flex-wrap gap-1.5">
                     {hoveredAilment.symptoms.map(s => (
                       <span key={s} className="text-xs px-2 py-1 rounded-full border bg-white shadow-sm" style={{ borderColor: `${hoveredAilment.color}30`, color: '#4a5568' }}>{s}</span>
                     ))}
                   </div>
                 </div>

                 {/* Remedies */}
                 <div>
                   <h4 className="text-[11px] font-800 uppercase tracking-widest mb-2 text-gray-500">Remedies</h4>
                   <div className="space-y-2">
                     {hoveredAilment.remedies.map(r => (
                       <div key={r.title} className="p-2 rounded-lg bg-gray-50/80 border border-gray-100">
                         <span className="text-xs font-700 text-gray-700 block mb-0.5">{r.title}</span>
                         <span className="text-[11px] text-gray-600 block leading-tight">{r.detail}</span>
                       </div>
                     ))}
                   </div>
                 </div>

                 {/* Prevention */}
                 <div>
                   <h4 className="text-[11px] font-800 uppercase tracking-widest mb-2 text-gray-500">Prevention</h4>
                   <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
                     {hoveredAilment.prevention.map(p => <li key={p}>{p}</li>)}
                   </ul>
                 </div>

                 {/* Doctor warning */}
                 <div className="p-3 bg-red-50 border border-red-100 rounded-xl mt-4">
                    <p className="text-[11px] text-red-800">
                      <strong className="text-red-600">⚕️ See a doctor if:</strong> {hoveredAilment.seeDoctor}
                    </p>
                 </div>
               </div>
             </div>
          ) : (
            <div className="sticky top-24 w-full h-[400px] border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400">
              <span className="text-4xl mb-3 opacity-50">🔍</span>
              <p className="text-sm font-500">Hover over an ailment to see details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
