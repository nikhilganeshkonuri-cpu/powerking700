import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Leaf,
  Microscope,
  ShieldCheck,
  Sprout,
  Upload,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';
import { DemoBadge } from '../components/DemoBadge';
import { DiseasePreset } from '../types';

const GROWTH_DATA = [
  { week: 'Wk 1', canopyCover: 22, healthScore: 87 },
  { week: 'Wk 2', canopyCover: 39, healthScore: 89 },
  { week: 'Wk 3', canopyCover: 58, healthScore: 90 },
  { week: 'Wk 4', canopyCover: 74, healthScore: 92 },
  { week: 'Wk 5', canopyCover: 86, healthScore: 93 },
];

export const CropHealthPage: React.FC = () => {
  const presets = mockData.diseasePresets as DiseasePreset[];
  const [selectedPreset, setSelectedPreset] = useState<DiseasePreset>(presets[0]);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const runSampleAnalysis = (preset: DiseasePreset) => {
    setAnalyzing(true);
    setTimeout(() => {
      setSelectedPreset(preset);
      setAnalyzing(false);
    }, 450);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedPreview(reader.result as string);
      const nameLower = file.name.toLowerCase();
      const matched =
        nameLower.includes('blight') || nameLower.includes('spot')
          ? presets[1]
          : nameLower.includes('yellow') || nameLower.includes('chlor')
          ? presets[2]
          : presets[0];
      runSampleAnalysis(matched);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {/* Disclaimer Banner */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Crop Health &amp; Leaf Disease Detection (Demo Simulation)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Upload a crop leaf photo or choose a preset sample below. Results are{' '}
            <strong className="text-amber-800">illustrative sample/demo outputs</strong>—no real computer-vision disease model is running.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload & Sample Selector */}
        <div className="lg:col-span-5 glass-card p-5 space-y-4">
          <h3 className="font-display text-base font-bold text-forest-900">
            1. Upload Crop Image or Select Demo Sample
          </h3>

          <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-500/40 bg-emerald-50/50 p-6 cursor-pointer hover:bg-emerald-50 transition text-center">
            <Upload className="h-8 w-8 text-emerald-600 mb-2" />
            <span className="text-xs sm:text-sm font-bold text-forest-900">
              Click to Upload Leaf Image
            </span>
            <span className="text-[11px] text-slate-500 mt-1">
              Preview stays strictly local in your browser
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Image Preview */}
          <div className="overflow-hidden rounded-2xl border border-emerald-900/15 bg-slate-900">
            <div className="flex items-center justify-between px-3.5 py-2 bg-forest-950 text-xs text-white">
              <span className="truncate">
                {uploadedFileName ? `Uploaded: ${uploadedFileName}` : selectedPreset.label}
              </span>
              <span className="rounded bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-solar-300">
                DEMO PREVIEW
              </span>
            </div>
            <div className="h-52 flex items-center justify-center bg-gradient-to-br from-emerald-950 to-forest-900 relative">
              {uploadedPreview ? (
                <img
                  src={uploadedPreview}
                  alt="Uploaded crop leaf preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <svg viewBox="0 0 240 160" className="h-40 w-auto">
                  <path
                    d="M40 130 C50 45, 135 20, 200 35 C185 110, 115 145, 40 130 Z"
                    fill={selectedPreset.colorTheme}
                    opacity="0.9"
                  />
                  <path
                    d="M40 130 Q120 82 195 38"
                    stroke="#ECFDF5"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  {selectedPreset.id === 'early-blight' && (
                    <>
                      <circle cx="115" cy="70" r="9" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
                      <circle cx="145" cy="92" r="7" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
                    </>
                  )}
                  {selectedPreset.id === 'nitrogen-deficiency' && (
                    <ellipse cx="95" cy="100" rx="26" ry="14" fill="#FDE047" opacity="0.55" />
                  )}
                </svg>
              )}
              {analyzing && (
                <div className="absolute inset-0 bg-forest-950/75 flex items-center justify-center text-xs font-bold text-emerald-300">
                  Running Simulated Leaf Scan...
                </div>
              )}
            </div>
          </div>

          {/* Demo Preset Buttons */}
          <div>
            <p className="text-xs font-bold text-forest-900 mb-2">Quick Demo Presets</p>
            <div className="space-y-2">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setUploadedPreview(null);
                    setUploadedFileName(null);
                    runSampleAnalysis(preset);
                  }}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition flex items-center justify-between ${
                    selectedPreset.id === preset.id && !uploadedPreview
                      ? 'border-emerald-600 bg-emerald-50 text-forest-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{preset.label}</span>
                  <span className="text-[11px] font-bold text-emerald-700">
                    Score {preset.healthScore}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Simulated Analysis Output */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-2.5 text-forest-900">
                  <Microscope className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest-900">
                    2. Simulated Diagnostic Report
                  </h3>
                  <p className="text-xs text-slate-500">
                    Crop: {selectedPreset.crop} • Sample Match Indicator: {selectedPreset.confidenceSample}% (Demo Only)
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-forest-900 px-4 py-2 text-center text-white">
                <span className="block text-[10px] uppercase tracking-wider text-emerald-300">
                  Crop Health Score
                </span>
                <span className="font-display text-2xl font-bold">
                  {selectedPreset.healthScore} / 100
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-900/10 bg-[#F7FCF9] p-4 flex items-start gap-3">
              {selectedPreset.severity === 'Healthy' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="text-sm font-bold text-forest-900">
                  {selectedPreset.suspectedIssue}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Severity Classification: <strong>{selectedPreset.severity}</strong> (Demo Simulation Result)
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-forest-900 flex items-center gap-1.5 mb-2">
                  <Leaf className="h-4 w-4 text-emerald-600" />
                  Observed Visual Cues (Sample)
                </p>
                <ul className="space-y-1.5">
                  {selectedPreset.symptoms.map((sym) => (
                    <li key={sym} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-forest-900 flex items-center gap-1.5 mb-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  General Prevention Tips
                </p>
                <ul className="space-y-1.5">
                  {selectedPreset.preventionTips.map((tip) => (
                    <li key={tip} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-solar-500 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Crop Growth Monitoring Chart */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-display text-base font-bold text-forest-900 flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-emerald-600" />
                  Crop Growth &amp; Canopy Health Monitoring
                </h3>
                <p className="text-xs text-slate-500">5-week simulated canopy coverage &amp; vigor index</p>
              </div>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="canopyCover"
                    name="Canopy Cover (%)"
                    stroke="#10B981"
                    fill="#A7F3D0"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="healthScore"
                    name="Health Score"
                    stroke="#064E3B"
                    fill="#D1FAE5"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
