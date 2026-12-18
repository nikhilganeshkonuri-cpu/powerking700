import React, { useState } from 'react';
import {
  Battery,
  Bot,
  Camera,
  Droplets,
  Eye,
  MapPin,
  Pause,
  Play,
  ScanLine,
  Sprout,
  Square,
  Sun,
  Upload,
} from 'lucide-react';
import mockData from '../data/mockData.json';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';
import { Modal } from '../components/Modal';
import { CropGalleryItem, RobotModuleType } from '../types';

export const RobotsPage: React.FC = () => {
  const {
    robots,
    setRobotStatus,
    updateRobotMetrics,
    triggerWeedingPass,
    sensors,
    startIrrigation,
    stopIrrigation,
    irrigation,
  } = useSimulation();

  const [activeTab, setActiveTab] = useState<RobotModuleType>('seeding');
  const [weedImagePreview, setWeedImagePreview] = useState<string | null>(null);
  const [weedSimResult, setWeedSimResult] = useState({
    detectedPct: 14.8,
    weedsFound: 19,
    confidence: 95.4,
    lastScanLabel: 'Sample Tomato Row B-1',
  });
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<CropGalleryItem | null>(null);

  const seedingBot = robots.find((r) => r.moduleType === 'seeding')!;
  const weedingBot = robots.find((r) => r.moduleType === 'weeding')!;
  const irrigationBot = robots.find((r) => r.moduleType === 'irrigation')!;
  const monitoringBot = robots.find((r) => r.moduleType === 'monitoring')!;

  const soilMoisture = sensors.find((s) => s.id === 'soil-moisture')?.value ?? 54;
  const cropGallery = mockData.cropGallery as CropGalleryItem[];

  const handleWeedImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setWeedImagePreview(reader.result as string);
      const pct = Number((8 + Math.random() * 18).toFixed(1));
      setWeedSimResult({
        detectedPct: pct,
        weedsFound: Math.round(pct * 1.4),
        confidence: Number((91 + Math.random() * 7).toFixed(1)),
        lastScanLabel: `Uploaded Image: ${file.name} (Simulated)`,
      });
    };
    reader.readAsDataURL(file);
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'PAUSED':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'STOPPED':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      default:
        return 'bg-solar-100 text-amber-900 border-solar-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Autonomous Solar Robot Fleet Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Control simulated frontend robot states (START, PAUSE, STOP) and inspect all four specialized robotic subsystems. Buttons only update local demo simulation state.
          </p>
        </div>
      </div>

      {/* Robot Fleet Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {robots.map((bot) => (
          <div key={bot.id} className="glass-card p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-forest-900 p-2.5 text-solar-300">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-forest-900">
                      {bot.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-500">ID: {bot.id}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusBadge(
                    bot.status
                  )}`}
                >
                  {bot.status}
                </span>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-700 bg-[#F7FCF9] rounded-xl p-2.5 border border-emerald-900/10">
                <strong className="text-forest-900">Activity:</strong> {bot.currentActivity}
              </p>

              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Battery className="h-3.5 w-3.5 text-emerald-600" /> Battery
                  </span>
                  <span className="mt-0.5 block font-bold text-forest-900">
                    {bot.battery.toFixed(0)}%
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Sun className="h-3.5 w-3.5 text-amber-500" /> Solar Charge
                  </span>
                  <span className="mt-0.5 block font-bold text-forest-900">
                    {bot.solarCharging ? `Active (${bot.solarChargeRateW}W)` : 'Standby'}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5 col-span-2 sm:col-span-1">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-emerald-700" /> Location
                  </span>
                  <span className="mt-0.5 block font-bold text-forest-900 truncate">
                    {bot.location}
                  </span>
                </div>
              </div>

              {/* Task Completion Progress */}
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-600">Task Completion</span>
                  <span className="font-bold text-forest-900">
                    {bot.taskCompletion.toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-emerald-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-forest-900 transition-all duration-300"
                    style={{ width: `${bot.taskCompletion}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive START / PAUSE / STOP Simulation Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setRobotStatus(bot.id, 'ACTIVE')}
                disabled={bot.status === 'ACTIVE'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-45 transition"
              >
                <Play className="h-3.5 w-3.5" />
                START
              </button>
              <button
                type="button"
                onClick={() => setRobotStatus(bot.id, 'PAUSED')}
                disabled={bot.status === 'PAUSED'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600 disabled:opacity-45 transition"
              >
                <Pause className="h-3.5 w-3.5" />
                PAUSE
              </button>
              <button
                type="button"
                onClick={() => setRobotStatus(bot.id, 'STOPPED')}
                disabled={bot.status === 'STOPPED'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-45 transition"
              >
                <Square className="h-3.5 w-3.5" />
                STOP
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(bot.moduleType)}
                className="ml-auto text-xs font-semibold text-emerald-700 hover:underline"
              >
                Open Module ↓
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 4 Dedicated Robot Modules */}
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-wrap gap-2 border-b border-emerald-900/10 pb-4 mb-5">
          {[
            { id: 'seeding' as const, label: 'A. Precision Seeding Robot', icon: Sprout },
            { id: 'weeding' as const, label: 'B. Intelligent Weeding Robot', icon: ScanLine },
            { id: 'irrigation' as const, label: 'C. Smart Irrigation Robot', icon: Droplets },
            { id: 'monitoring' as const, label: 'D. Crop Monitoring Robot', icon: Camera },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                  active
                    ? 'bg-forest-900 text-white shadow-md'
                    : 'bg-emerald-50 text-forest-900 hover:bg-emerald-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Module A: Precision Seeding Robot */}
        {activeTab === 'seeding' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-lg font-bold text-forest-900">
                Precision Seeding Module — {seedingBot.name}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
                  <p className="text-xs text-slate-500">Seeding Progress</p>
                  <p className="font-display text-2xl font-bold text-forest-900">
                    {seedingBot.taskCompletion.toFixed(0)}%
                  </p>
                  <p className="text-xs text-emerald-700 mt-1">
                    {(seedingBot.metrics.seedsPlanted ?? 0).toLocaleString()} seeds placed (sim)
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
                  <p className="text-xs text-slate-500">Seed Hopper Quantity</p>
                  <p className="font-display text-2xl font-bold text-forest-900">
                    {seedingBot.metrics.seedTankKg ?? 18.4} kg
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Task Status: {seedingBot.status}</p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-900/10 p-4 space-y-3">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Simulated Plant Spacing</span>
                  <span className="text-emerald-700">
                    {seedingBot.metrics.plantSpacingCm ?? 22} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={40}
                  value={seedingBot.metrics.plantSpacingCm ?? 22}
                  onChange={(e) =>
                    updateRobotMetrics(seedingBot.id, {
                      plantSpacingCm: Number(e.target.value),
                    })
                  }
                  className="w-full accent-emerald-600"
                />
                <div className="flex justify-between text-xs font-semibold pt-2">
                  <span>Target Seeding Density</span>
                  <span className="text-emerald-700">
                    {(seedingBot.metrics.seedingRatePerHa ?? 62000).toLocaleString()} seeds/ha
                  </span>
                </div>
                <input
                  type="range"
                  min={35000}
                  max={90000}
                  step={1000}
                  value={seedingBot.metrics.seedingRatePerHa ?? 62000}
                  onChange={(e) =>
                    updateRobotMetrics(seedingBot.id, {
                      seedingRatePerHa: Number(e.target.value),
                    })
                  }
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-forest-950 text-white p-5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-solar-400">
                  Row Spacing Preview (Simulated)
                </span>
                <p className="mt-1 text-xs text-emerald-100/75">
                  Visualizes {seedingBot.metrics.plantSpacingCm ?? 22} cm precision seed drop intervals.
                </p>
                <div className="mt-5 space-y-3 rounded-xl bg-white/5 p-4 border border-emerald-400/20">
                  {[1, 2, 3].map((row) => (
                    <div key={row} className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-emerald-300">R{row}</span>
                      <div className="flex-1 mx-3 flex items-center justify-around">
                        {[0, 1, 2, 3, 4, 5].map((dot) => (
                          <span
                            key={dot}
                            className="h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-emerald-200/30"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateRobotMetrics(
                    seedingBot.id,
                    {
                      seedTankKg: 25,
                    },
                    'Hopper refilled in simulation (25 kg)'
                  )
                }
                className="mt-4 w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition"
              >
                Simulate Hopper Refill (25 kg)
              </button>
            </div>
          </div>
        )}

        {/* Module B: Intelligent Weeding Robot */}
        {activeTab === 'weeding' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-forest-900">
                Intelligent Weeding Module — {weedingBot.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Upload a field/crop image for a simulated optical weed detection preview or trigger a mechanical weeding pass.
              </p>

              <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-500/40 bg-emerald-50/50 p-6 cursor-pointer hover:bg-emerald-50 transition">
                <Upload className="h-7 w-7 text-emerald-600 mb-2" />
                <span className="text-xs font-bold text-forest-900">
                  Upload Field Image (Demo Preview)
                </span>
                <span className="text-[11px] text-slate-500 mt-0.5">
                  PNG, JPG — processed locally in browser only
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleWeedImageUpload}
                  className="hidden"
                />
              </label>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F7FCF9] p-3 border border-emerald-900/10">
                  <p className="text-[11px] text-slate-500">Weed Coverage</p>
                  <p className="font-display text-lg font-bold text-amber-700">
                    {weedSimResult.detectedPct}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FCF9] p-3 border border-emerald-900/10">
                  <p className="text-[11px] text-slate-500">Weeds Cleared</p>
                  <p className="font-display text-lg font-bold text-forest-900">
                    {weedingBot.metrics.weedsCleared ?? 942}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FCF9] p-3 border border-emerald-900/10">
                  <p className="text-[11px] text-slate-500">Confidence (Demo)</p>
                  <p className="font-display text-lg font-bold text-emerald-700">
                    {weedSimResult.confidence}%
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => triggerWeedingPass(weedingBot.id)}
                className="w-full rounded-xl bg-forest-900 py-3 text-xs font-bold text-white hover:bg-forest-800 transition"
              >
                Run Mechanical Weeding Simulation Pass
              </button>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-emerald-900/15 bg-slate-900 p-4 text-white flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-emerald-300">
                  {weedSimResult.lastScanLabel}
                </span>
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 font-semibold">
                  DEMO VISION OVERLAY
                </span>
              </div>
              <div className="relative h-56 w-full overflow-hidden rounded-xl bg-forest-950 flex items-center justify-center">
                {weedImagePreview ? (
                  <img
                    src={weedImagePreview}
                    alt="Uploaded field preview"
                    className="h-full w-full object-cover opacity-85"
                  />
                ) : (
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    <rect width="400" height="200" fill="#064E3B" />
                    <circle cx="95" cy="95" r="24" fill="#10B981" />
                    <circle cx="205" cy="95" r="26" fill="#10B981" />
                    <circle cx="315" cy="95" r="24" fill="#10B981" />
                    {/* Highlighted simulated weed targets */}
                    <rect x="136" y="112" width="32" height="32" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="4 2" />
                    <circle cx="152" cy="128" r="8" fill="#EF4444" opacity="0.85" />
                    <rect x="248" y="48" width="30" height="30" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="4 2" />
                    <circle cx="263" cy="63" r="7" fill="#EF4444" opacity="0.85" />
                  </svg>
                )}
                <div className="absolute bottom-2 left-2 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] text-solar-300">
                  Simulated targets detected: {weedSimResult.weedsFound} (non-chemical tine removal)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Module C: Smart Irrigation Robot */}
        {activeTab === 'irrigation' && (
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-lg font-bold text-forest-900">
                Smart Irrigation Module — {irrigationBot.name}
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
                  <p className="text-xs text-slate-500">Soil Moisture</p>
                  <p className="font-display text-2xl font-bold text-forest-900">
                    {soilMoisture.toFixed(1)}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
                  <p className="text-xs text-slate-500">Water Dispensed</p>
                  <p className="font-display text-2xl font-bold text-emerald-700">
                    {irrigationBot.metrics.waterDispensedL ?? 1420} L
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FCF9] p-4 border border-emerald-900/10">
                  <p className="text-xs text-slate-500">Pump Status</p>
                  <p className="font-display text-xl font-bold text-amber-700">
                    {irrigation.pumpActive ? 'IRRIGATING' : 'STANDBY'}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-xs sm:text-sm text-forest-900">
                <strong>Recommendation (Demo):</strong>{' '}
                {soilMoisture < 48
                  ? 'Root-zone moisture is below optimal threshold. Activate a 15-minute simulated drip cycle.'
                  : 'Soil moisture is inside the optimal 48%–65% band. Keep HydroBot in standby to conserve reservoir water.'}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-emerald-900/15 bg-[#F8FCF9] p-5 space-y-3">
              <p className="text-sm font-bold text-forest-900">
                Simulated Robot Irrigation Control
              </p>
              <p className="text-xs text-slate-600">
                Changes frontend irrigation &amp; robot state only—no physical valve actuation.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setRobotStatus(irrigationBot.id, 'ACTIVE');
                    startIrrigation('Sector C — Sweet Peppers');
                  }}
                  className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                >
                  Start Simulated Irrigation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRobotStatus(irrigationBot.id, 'PAUSED');
                    stopIrrigation();
                  }}
                  className="flex-1 rounded-xl bg-slate-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
                >
                  Stop Irrigation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Module D: Crop Monitoring Robot */}
        {activeTab === 'monitoring' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-forest-900">
                  Crop Monitoring Module — {monitoringBot.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Plots scanned: {monitoringBot.metrics.plotsScanned ?? 36} • Health Index:{' '}
                  {monitoringBot.metrics.cropHealthIndex ?? 92}/100
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                Status: {monitoringBot.status}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cropGallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-emerald-900/10 bg-[#F8FCF9] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="mb-3 h-28 rounded-xl flex items-center justify-center relative overflow-hidden"
                      style={{ backgroundColor: `${item.accentColor}22` }}
                    >
                      <Sprout className="h-12 w-12" style={{ color: item.accentColor }} />
                      <span className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-forest-900">
                        {item.zone}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-forest-900">{item.crop}</h4>
                    <p className="text-[11px] text-emerald-700 font-medium">{item.stage}</p>
                    <p className="mt-1.5 text-xs text-slate-600">{item.summary}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-bold text-forest-900">Health: {item.healthScore}%</span>
                    <button
                      type="button"
                      onClick={() => setSelectedGalleryItem(item)}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" /> Inspect
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Crop Inspection Modal */}
      <Modal
        open={Boolean(selectedGalleryItem)}
        onClose={() => setSelectedGalleryItem(null)}
        title={selectedGalleryItem ? `${selectedGalleryItem.crop} — ${selectedGalleryItem.zone}` : ''}
        subtitle="Simulated AgroScout Eye S9 Canopy Capture"
      >
        {selectedGalleryItem && (
          <div className="space-y-4">
            <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-[11px] text-slate-500">Health Score</p>
                  <p className="font-display text-xl font-bold text-forest-900">
                    {selectedGalleryItem.healthScore}/100
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">NDVI (Sample)</p>
                  <p className="font-display text-xl font-bold text-emerald-700">
                    {selectedGalleryItem.ndviEstimate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Captured</p>
                  <p className="font-display text-sm font-bold text-slate-700 mt-1">
                    {selectedGalleryItem.capturedAt}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-700">
              <strong>Growth Stage:</strong> {selectedGalleryItem.stage}
            </p>
            <p className="text-sm text-slate-700">
              <strong>Field Observation:</strong> {selectedGalleryItem.summary}
            </p>
            <p className="text-xs text-amber-800 bg-amber-50 rounded-xl p-3 border border-amber-200">
              Note: Canopy imagery and NDVI numbers are simulated demonstration placeholders.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
