import React from 'react';
import { RotateCcw, Save, Sliders } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetAllDemoData, pushToast } = useSimulation();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast({
      title: 'Simulation Settings Saved',
      description: 'Preferences persisted locally in browser storage.',
      tone: 'emerald',
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Demo Simulation &amp; Farm Settings
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Preferences and simulated thresholds are saved locally in your browser via localStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={resetAllDemoData}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 w-fit"
        >
          <RotateCcw className="h-4 w-4" />
          Reset All Demo Data
        </button>
      </div>

      <form onSubmit={handleSave} className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sliders className="h-5 w-5 text-emerald-600" />
          <h3 className="font-display text-base font-bold text-forest-900">
            Farm Profile &amp; Simulation Controls
          </h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Demonstration Farm Name
            </label>
            <input
              type="text"
              value={settings.farmName}
              onChange={(e) => updateSettings({ farmName: e.target.value })}
              className="w-full rounded-xl border border-emerald-900/20 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Simulated Farm Area (Hectares)
            </label>
            <input
              type="number"
              min={1}
              max={500}
              step={0.5}
              value={settings.farmAreaHectares}
              onChange={(e) =>
                updateSettings({ farmAreaHectares: Number(e.target.value) || 1 })
              }
              className="w-full rounded-xl border border-emerald-900/20 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-900/10 bg-[#F8FCF9] p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-forest-900">Live Simulation Stream</p>
              <p className="text-xs text-slate-500">Auto-update sensors, solar &amp; robots</p>
            </div>
            <input
              type="checkbox"
              checked={settings.liveSimulationEnabled}
              onChange={(e) => updateSettings({ liveSimulationEnabled: e.target.checked })}
              className="h-5 w-5 accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="rounded-xl border border-emerald-900/10 bg-[#F8FCF9] p-4">
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Update Interval (ms): {settings.simulationIntervalMs} ms
            </label>
            <input
              type="range"
              min={1500}
              max={8000}
              step={500}
              value={settings.simulationIntervalMs}
              onChange={(e) =>
                updateSettings({ simulationIntervalMs: Number(e.target.value) })
              }
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Moisture Alert Threshold ({settings.moistureAlertThreshold}%)
            </label>
            <input
              type="range"
              min={25}
              max={60}
              value={settings.moistureAlertThreshold}
              onChange={(e) =>
                updateSettings({ moistureAlertThreshold: Number(e.target.value) })
              }
              className="w-full accent-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Auto-Irrigation Target ({settings.autoIrrigationTarget}%)
            </label>
            <input
              type="range"
              min={45}
              max={75}
              value={settings.autoIrrigationTarget}
              onChange={(e) =>
                updateSettings({ autoIrrigationTarget: Number(e.target.value) })
              }
              className="w-full accent-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-900 mb-1.5">
              Temp Alert Threshold ({settings.tempAlertThreshold}°C)
            </label>
            <input
              type="range"
              min={26}
              max={42}
              value={settings.tempAlertThreshold}
              onChange={(e) =>
                updateSettings({ tempAlertThreshold: Number(e.target.value) })
              }
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-800 transition"
          >
            <Save className="h-4 w-4" />
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
};
