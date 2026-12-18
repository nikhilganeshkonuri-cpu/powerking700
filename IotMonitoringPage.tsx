import React, { useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  Cpu,
  Droplets,
  FlaskConical,
  Info,
  Pause,
  Play,
  Sun,
  Thermometer,
  Waves,
  Wind,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';
import { Modal } from '../components/Modal';
import { SensorReading } from '../types';

const SENSOR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'soil-moisture': Droplets,
  'soil-temp': Thermometer,
  'air-temp': Thermometer,
  humidity: Wind,
  'soil-ph': FlaskConical,
  'light-intensity': Sun,
  'rain-detection': CloudRain,
  'water-level': Waves,
};

export const IotMonitoringPage: React.FC = () => {
  const { sensors, settings, updateSettings } = useSimulation();
  const [selectedSensorId, setSelectedSensorId] = useState<string>('soil-moisture');
  const [infoSensor, setInfoSensor] = useState<SensorReading | null>(null);

  const selectedSensor =
    sensors.find((s) => s.id === selectedSensorId) ?? sensors[0];

  const alertSensors = sensors.filter((s) => s.status !== 'Optimal');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            IoT Environmental &amp; Soil Sensor Grid
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            All 8 field sensor readings below are updated locally via JavaScript simulation intervals to demonstrate live telemetry.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            updateSettings({ liveSimulationEnabled: !settings.liveSimulationEnabled })
          }
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition ${
            settings.liveSimulationEnabled
              ? 'bg-forest-900 text-white hover:bg-forest-800'
              : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
          }`}
        >
          {settings.liveSimulationEnabled ? (
            <>
              <Pause className="h-4 w-4" />
              Pause Live Updates
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Resume Live Updates
            </>
          )}
        </button>
      </div>

      {/* Threshold Alerts Banner */}
      {alertSensors.length > 0 && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-amber-900">
              Simulated Threshold Watch ({alertSensors.length})
            </p>
            <p className="text-xs text-amber-800 mt-0.5">
              {alertSensors
                .map((s) => `${s.name}: ${s.value}${s.unit} (${s.status})`)
                .join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* 8 Sensor Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sensors.map((sensor) => {
          const Icon = SENSOR_ICONS[sensor.id] ?? Cpu;
          const isSelected = sensor.id === selectedSensor.id;
          const statusStyle =
            sensor.status === 'Optimal'
              ? 'bg-emerald-100 text-emerald-800'
              : sensor.status === 'Warning'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-rose-100 text-rose-800';

          const pct = Math.max(
            4,
            Math.min(
              100,
              ((sensor.value - sensor.absoluteMin) /
                (sensor.absoluteMax - sensor.absoluteMin)) *
                100
            )
          );

          return (
            <div
              key={sensor.id}
              onClick={() => setSelectedSensorId(sensor.id)}
              className={`glass-card cursor-pointer p-4 transition ${
                isSelected
                  ? 'ring-2 ring-emerald-500 shadow-lg'
                  : 'hover:border-emerald-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-xl bg-emerald-100 p-2 text-forest-900">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-forest-900">{sensor.name}</h3>
                    <span className="text-[10px] text-slate-400">{sensor.location}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfoSensor(sensor);
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-emerald-50 hover:text-forest-900"
                  aria-label={`Sensor details for ${sensor.name}`}
                >
                  <Info className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <p className="font-display text-2xl font-bold text-forest-900">
                  {sensor.id === 'light-intensity'
                    ? sensor.value.toLocaleString()
                    : sensor.value}{' '}
                  <span className="text-xs font-medium text-slate-500">{sensor.unit}</span>
                </p>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusStyle}`}>
                  {sensor.status}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-forest-800 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      settings.liveSimulationEnabled
                        ? 'bg-emerald-500 animate-ping'
                        : 'bg-slate-400'
                    }`}
                  />
                  Simulated
                </span>
                <span>{sensor.lastUpdated}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Historical Chart for Selected Sensor */}
      <div className="glass-card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-forest-900">
              Historical Trend (Simulated): {selectedSensor.name}
            </h3>
            <p className="text-xs text-slate-500">
              Safe Band: {selectedSensor.minSafe}–{selectedSensor.maxSafe} {selectedSensor.unit} • Click any sensor card above to inspect its curve.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInfoSensor(selectedSensor)}
            className="rounded-xl border border-emerald-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-emerald-50"
          >
            Sensor Info Panel
          </button>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={selectedSensor.history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                name={`${selectedSensor.name} (${selectedSensor.unit})`}
                stroke="#064E3B"
                strokeWidth={3}
                dot={{ r: 3.5, fill: '#10B981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sensor Information Panel Modal */}
      <Modal
        open={Boolean(infoSensor)}
        onClose={() => setInfoSensor(null)}
        title={infoSensor ? `${infoSensor.name} — Telemetry Specification` : ''}
        subtitle="Simulated IoT Sensor Node Details"
      >
        {infoSensor && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50 p-3">
                <span className="text-xs text-slate-500">Current Reading (Simulated)</span>
                <p className="font-display text-xl font-bold text-forest-900">
                  {infoSensor.value} {infoSensor.unit}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <span className="text-xs text-slate-500">Optimal Operating Range</span>
                <p className="font-display text-xl font-bold text-emerald-700">
                  {infoSensor.minSafe} – {infoSensor.maxSafe} {infoSensor.unit}
                </p>
              </div>
            </div>
            <div>
              <p className="font-semibold text-forest-900">Description</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{infoSensor.description}</p>
            </div>
            <div>
              <p className="font-semibold text-forest-900">Calibration &amp; Simulation Note</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{infoSensor.calibrationNote}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
