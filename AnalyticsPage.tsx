import React, { useState } from 'react';
import {
  Bot,
  Calendar,
  Download,
  Droplets,
  Fuel,
  Sprout,
  Sun,
  Wallet,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';
import { DateRangeFilter } from '../types';
import { DemoBadge } from '../components/DemoBadge';
import { downloadCsv } from '../utils/formatters';
import { useSimulation } from '../context/SimulationContext';

export const AnalyticsPage: React.FC = () => {
  const [range, setRange] = useState<DateRangeFilter>('7d');
  const { pushToast } = useSimulation();

  const dataset = mockData.analytics[range];
  const { summary, series, energyDistribution } = dataset;

  const rangeLabel =
    range === 'today' ? 'Today' : range === '7d' ? 'Last 7 Days' : 'Last 30 Days';

  const handleExportCsv = () => {
    const headers = [
      'Period',
      'Solar Generated (kWh)',
      'Smart Drip Water (L)',
      'Conventional Est Water (L)',
      'Robot Efficiency (%)',
      'Crop Health Index',
    ];
    const rows = series.map((pt) => [
      pt.label,
      pt.solarKwh,
      pt.waterL,
      pt.conventionalWaterL,
      pt.robotEff,
      pt.cropHealth,
    ]);
    downloadCsv(`powerking_analytics_${range}.csv`, headers, rows);
    pushToast({
      title: 'CSV Report Exported',
      description: `Downloaded powerking_analytics_${range}.csv (sample data).`,
      tone: 'emerald',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Date Filters + CSV Export */}
      <div className="glass-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Analytics &amp; Sustainability Reports
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            All metrics, cost estimates, and diesel savings below are{' '}
            <strong>sample data and illustrative estimates</strong> for demonstration ({rangeLabel}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-emerald-900/15 bg-white p-1">
            {(
              [
                { id: 'today', label: 'Today' },
                { id: '7d', label: 'Last 7 Days' },
                { id: '30d', label: 'Last 30 Days' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setRange(btn.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  range === btn.id
                    ? 'bg-forest-900 text-white'
                    : 'text-slate-600 hover:bg-emerald-50'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                {btn.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Estimate Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            label: 'Solar Energy Production (Sample)',
            value: `${summary.solarGeneratedKwh.toLocaleString()} kWh`,
            sub: rangeLabel,
            icon: Sun,
            color: 'bg-solar-100 text-amber-800',
          },
          {
            label: 'Water Consumption & Savings Est.',
            value: `${summary.waterUsedLiters.toLocaleString()} L`,
            sub: `~${summary.waterSavedPct}% est. water saved vs flood`,
            icon: Droplets,
            color: 'bg-teal-100 text-teal-800',
          },
          {
            label: 'Robot Fleet Efficiency (Sample)',
            value: `${summary.robotEfficiencyPct}%`,
            sub: 'Task completion vs energy draw',
            icon: Bot,
            color: 'bg-emerald-100 text-forest-900',
          },
          {
            label: 'Est. Farm Productivity Uplift',
            value: `+${summary.cropProductivityGainPct}%`,
            sub: 'Illustrative agrivoltaic yield estimate',
            icon: Sprout,
            color: 'bg-emerald-100 text-emerald-800',
          },
          {
            label: 'Operational Cost Savings Est.',
            value: `$${summary.estimatedCostSavingsUsd.toLocaleString()}`,
            sub: 'Illustrative power + water offset',
            icon: Wallet,
            color: 'bg-sky-100 text-sky-800',
          },
          {
            label: 'Diesel Usage Avoided Est.',
            value: `${summary.dieselAvoidedLiters.toLocaleString()} L`,
            sub: 'Electric robotics vs diesel tractor',
            icon: Fuel,
            color: 'bg-amber-100 text-amber-900',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="glass-card p-4 flex items-center gap-4">
              <div className={`rounded-xl p-3 ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{card.label}</p>
                <p className="font-display text-xl font-bold text-forest-900">{card.value}</p>
                <p className="text-[11px] font-medium text-emerald-700">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Line Chart: Robot Efficiency & Crop Health */}
        <div className="glass-card p-5">
          <h3 className="font-display text-base font-bold text-forest-900">
            Crop Health &amp; Robot Efficiency Trends ({rangeLabel})
          </h3>
          <p className="text-xs text-slate-500 mb-4">Illustrative performance index (0–100)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="robotEff"
                  name="Robot Efficiency (%)"
                  stroke="#064E3B"
                  strokeWidth={2.5}
                />
                <Line
                  type="monotone"
                  dataKey="cropHealth"
                  name="Crop Health Index"
                  stroke="#10B981"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison Bar Chart: Smart Drip vs Conventional Water */}
        <div className="glass-card p-5">
          <h3 className="font-display text-base font-bold text-forest-900">
            Water Comparison: Smart Drip vs Conventional ({rangeLabel})
          </h3>
          <p className="text-xs text-slate-500 mb-4">Illustrative liters comparison</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="waterL" name="Smart Drip (L)" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="conventionalWaterL"
                  name="Conventional Est. (L)"
                  fill="#94A3B8"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Pie Chart + Progress Bars */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-5">
          <h3 className="font-display text-base font-bold text-forest-900">
            Solar Power Allocation ({rangeLabel})
          </h3>
          <p className="text-xs text-slate-500 mb-2">Sample share by subsystem</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={energyDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                >
                  {energyDistribution.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {energyDistribution.map((e) => (
              <div key={e.name} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: e.color }} />
                <span className="truncate text-slate-700">{e.name}</span>
                <span className="ml-auto font-bold">{e.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-7 space-y-4">
          <h3 className="font-display text-base font-bold text-forest-900">
            Sustainability Benchmark Progress (Illustrative Estimates)
          </h3>
          {[
            { label: 'Renewable Energy Self-Sufficiency', pct: 94, note: 'Solar + Battery Microgrid' },
            { label: 'Autonomous Field Task Coverage', pct: summary.robotEfficiencyPct, note: 'Seeding, weeding & scouting' },
            { label: 'Water Conservation Target', pct: summary.waterSavedPct * 2, note: `${summary.waterSavedPct}% est. reduction achieved` },
            { label: 'Zero-Herbicide Weed Management', pct: 89, note: 'Optical mechanical tine passes' },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-forest-900">{bar.label}</span>
                <span className="font-bold text-emerald-700">{Math.min(100, bar.pct)}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-emerald-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-forest-900"
                  style={{ width: `${Math.min(100, bar.pct)}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">{bar.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
