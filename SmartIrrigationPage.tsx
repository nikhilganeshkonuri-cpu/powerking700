import React from 'react';
import {
  CheckCircle2,
  Droplets,
  Gauge,
  Play,
  Sliders,
  Square,
  Waves,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';

const IRRIGATION_ZONES = [
  'Sector A — Spinach Canopy',
  'Sector B — Roma Tomatoes',
  'Sector C — Sweet Peppers',
  'Sector D — Genovese Basil',
];

const CROP_WATER_GUIDE = [
  { crop: 'Baby Spinach & Kale', targetVwc: '50% – 62%', pulse: '15 min morning drip', dailyRate: '3.4 L/m²' },
  { crop: 'Roma Tomatoes', targetVwc: '48% – 60%', pulse: '25 min split cycle', dailyRate: '4.8 L/m²' },
  { crop: 'Sweet Peppers', targetVwc: '52% – 64%', pulse: '20 min evening drip', dailyRate: '4.2 L/m²' },
  { crop: 'Genovese Basil', targetVwc: '46% – 58%', pulse: '12 min morning drip', dailyRate: '3.1 L/m²' },
];

export const SmartIrrigationPage: React.FC = () => {
  const {
    irrigation,
    sensors,
    settings,
    startIrrigation,
    stopIrrigation,
    setIrrigationMode,
    setActiveIrrigationZone,
  } = useSimulation();

  const soilMoisture = sensors.find((s) => s.id === 'soil-moisture')?.value ?? 54.2;
  const waterData = mockData.analytics['7d'].series;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Smart Solar Drip Irrigation Control
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Automated moisture-triggered or manual simulated pump controls. All pump actions update local frontend state only.
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold border ${
            irrigation.pumpActive
              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
              : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              irrigation.pumpActive ? 'bg-emerald-600 animate-ping' : 'bg-slate-400'
            }`}
          />
          <span>PUMP STATUS: {irrigation.pumpActive ? 'ACTIVE (SIMULATED)' : 'STANDBY'}</span>
        </div>
      </div>

      {/* Live Metrics + Controls */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 glass-card p-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Droplets className="h-3.5 w-3.5 text-teal-600" /> Soil Moisture
              </span>
              <p className="font-display text-2xl font-bold text-forest-900 mt-1">
                {soilMoisture.toFixed(1)}%
              </p>
              <span className="text-[11px] text-emerald-700">
                Auto trigger &lt; {settings.moistureAlertThreshold}%
              </span>
            </div>
            <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Waves className="h-3.5 w-3.5 text-sky-600" /> Cistern Level
              </span>
              <p className="font-display text-2xl font-bold text-forest-900 mt-1">
                {irrigation.tankLevelPct.toFixed(1)}%
              </p>
              <span className="text-[11px] text-slate-500">
                {Math.round((irrigation.tankLevelPct / 100) * 25000).toLocaleString()} L remaining
              </span>
            </div>
          </div>

          {/* Mode Selector */}
          <div>
            <label className="block text-xs font-bold text-forest-900 mb-2">
              Control Mode (Demo Simulation)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setIrrigationMode('Automatic')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  irrigation.mode === 'Automatic'
                    ? 'bg-forest-900 text-white border-forest-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                }`}
              >
                <Sliders className="h-4 w-4" />
                Automatic Mode
              </button>
              <button
                type="button"
                onClick={() => setIrrigationMode('Manual')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold border transition ${
                  irrigation.mode === 'Manual'
                    ? 'bg-forest-900 text-white border-forest-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                }`}
              >
                <Gauge className="h-4 w-4" />
                Manual Mode
              </button>
            </div>
          </div>

          {/* Zone Dropdown */}
          <div>
            <label
              htmlFor="irrigation-zone"
              className="block text-xs font-bold text-forest-900 mb-1.5"
            >
              Target Irrigation Sector
            </label>
            <select
              id="irrigation-zone"
              value={irrigation.activeZone}
              onChange={(e) => setActiveIrrigationZone(e.target.value)}
              className="w-full rounded-xl border border-emerald-900/20 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-forest-900 focus:border-emerald-500 focus:outline-none"
            >
              {IRRIGATION_ZONES.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>

          {/* Start / Stop Pump Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => startIrrigation(irrigation.activeZone)}
              disabled={irrigation.pumpActive}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 disabled:opacity-45 transition"
            >
              <Play className="h-4 w-4" />
              Start Irrigation
            </button>
            <button
              type="button"
              onClick={stopIrrigation}
              disabled={!irrigation.pumpActive}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-slate-900 disabled:opacity-45 transition"
            >
              <Square className="h-4 w-4" />
              Stop Irrigation
            </button>
          </div>
        </div>

        {/* Water Consumption Chart */}
        <div className="lg:col-span-7 glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Water Consumption &amp; Conservation Chart
              </h3>
              <p className="text-xs text-slate-500">
                Today used: {irrigation.waterUsedTodayLiters.toLocaleString()} L (Simulated)
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit=" L" />
                <Tooltip />
                <Bar dataKey="waterL" name="Smart Drip (L)" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="conventionalWaterL"
                  name="Conventional Flood Est. (L)"
                  fill="#CBD5E1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Crop-Specific Recommendations + Irrigation History */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 glass-card p-5">
          <h3 className="font-display text-base font-bold text-forest-900 mb-3">
            Crop-Specific Irrigation Recommendations
          </h3>
          <div className="space-y-2.5">
            {CROP_WATER_GUIDE.map((item) => (
              <div
                key={item.crop}
                className="rounded-xl border border-emerald-900/10 bg-[#F8FCF9] p-3 flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-forest-900">{item.crop}</p>
                  <p className="text-xs text-slate-500">
                    Target Moisture: {item.targetVwc} • {item.pulse}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  {item.dailyRate}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 glass-card p-5">
          <h3 className="font-display text-base font-bold text-forest-900 mb-3">
            Simulated Irrigation History
          </h3>
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {irrigation.logs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-emerald-900/10 bg-white p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`h-4 w-4 mt-0.5 shrink-0 ${
                      log.status === 'Active' ? 'text-emerald-500 animate-pulse' : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <p className="text-xs font-bold text-forest-900">{log.zone}</p>
                    <p className="text-[11px] text-slate-500">
                      {log.mode} • {log.timestamp} • Moisture {log.moistureBefore}% →{' '}
                      {log.moistureAfter}%
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-xs font-bold text-emerald-700">
                    {log.waterUsedLiters} L
                  </span>
                  <span className="text-[10px] text-slate-400">{log.durationMin} min</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
