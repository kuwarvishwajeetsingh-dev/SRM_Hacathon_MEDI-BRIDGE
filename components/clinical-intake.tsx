'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { AlertCircle, CheckCircle2, Zap } from 'lucide-react';

export default function ClinicalIntake() {
  const [symptoms, setSymptoms] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="w-full animate-float">
      <div className="acrylic-blue shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-102 animate-in fade-in duration-500 overflow-hidden rounded-2xl p-8">
        <div className="relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-100 to-transparent opacity-0 hover:opacity-30 transition-opacity duration-1000" />

        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-600 animate-pulse" />
            <h2 className="text-xl font-semibold text-blue-900">Clinical Intake Assessment</h2>
          </div>

          {!submitted ? (
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-blue-800">Describe your symptoms or health concerns</label>
                <Textarea
                  placeholder="e.g., Persistent headache for 3 days, fever of 101°F, mild body aches..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-blue-500 min-h-28"
                />
              </div>

              {symptoms && (
                <div className="animate-in slide-in-from-bottom-2 duration-300 space-y-3 rounded-lg bg-white/50 p-4 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    Preliminary Assessment
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 font-semibold min-w-24">Severity:</span>
                      <span className="text-gray-700">Moderate - Monitor closely</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 font-semibold min-w-24">Possible Causes:</span>
                      <span className="text-gray-700">Common viral infection, seasonal influenza, or mild bacterial infection</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 font-semibold min-w-24">Recommended:</span>
                      <span className="text-gray-700">Rest, fluids, over-the-counter pain relief. Contact physician if symptoms persist beyond 5 days.</span>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-blue-800">Follow-up context (optional)</label>
                <Input
                  placeholder="e.g., Recent travel, medication history, allergies..."
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!symptoms.trim() || loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium transition-all duration-300 hover:shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Analyzing...
                  </div>
                ) : (
                  'Generate Assessment'
                )}
              </Button>
            </div>
          ) : (
            <div className="animate-in fade-in duration-300 space-y-4">
              <div className="rounded-lg bg-green-50 border border-green-300 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <h3 className="font-semibold text-green-900">Assessment Complete</h3>
                </div>
                <p className="text-sm text-green-800">Your clinical intake has been recorded. Healthcare providers may request additional information during consultation.</p>
              </div>

              <Button
                onClick={() => {
                  setSubmitted(false);
                  setSymptoms('');
                  setFollowUp('');
                }}
                variant="outline"
                className="w-full border-blue-300 hover:bg-blue-50"
              >
                Start New Assessment
              </Button>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
