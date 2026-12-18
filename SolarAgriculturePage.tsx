import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  Bot,
  Cpu,
  Droplets,
  Sliders,
  Sprout,
  Sun,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';

type FlowNodeId = 'panels' | 'controller' | 'battery' | 'robots' | 'irrigation';

export const SolarAgriculturePage: React.FC = () => {
  const {
    solarBanks,
    updateSolarBankTilt,
    solarGeneratedTodayKwh,
    batteryPercentage,
    irrigation,
    robots,
  } = useSimulation();

  const [selectedNode, setSelectedNode] = useState<FlowNodeId>('panels');

  const totalCurrentOutput = solarBanks.reduce((sum, b) => sum + b.currentOutputKw, 0);
  const totalCapacity = solarBanks.reduce((sum, b) => sum + b.capacityKw, 0);
  const avgShade = Math.round(
    solarBanks.reduce((sum, b) => sum + b.shadeCoveragePct, 0) / solarBanks.length
  );

  const flowNodes: {
    id: FlowNodeId;
    title: string;
    metric: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
    detail: string;
  }[] = [
    {
      id: 'panels',
      title: 'Solar Panels',
      metric: `${totalCurrentOutput.toFixed(1)} kW`,
      sub: `of ${totalCapacity} kW peak`,
      icon: Sun,
      detail:
        'Elevated bifacial photovoltaic panels positioned 3.2m above crop rows generate clean DC electricity while diffusing harsh midday sunlight.',
    },
    {
      id: 'controller',
      title: 'Charge Controller',
      metric: 'MPPT 98.2%',
      sub: '48V / 400V Bus',
      icon: Cpu,
      detail:
        'Maximum Power Point Tracking (MPPT) controller balances voltage from 4 canopy banks and regulates safe battery charging currents.',
    },
    {
      id: 'battery',
      title: 'Battery Storage',
      metric: `${batteryPercentage.toFixed(0)}%`,
      sub: `${((batteryPercentage / 100) * 120).toFixed(1)} / 120 kWh`,
      icon: BatteryCharging,
      detail:
        'LiFePO4 modular battery bank buffers solar energy for cloudy intervals, evening irrigation runs, and overnight robot standby.',
    },
    {
      id: 'robots',
      title: 'Farming Robots',
      metric: `${robots.filter((r) => r.solarCharging).length} Charging`,
      sub: 'DC Fast Dock',
      icon: Bot,
      detail:
        'Autonomous seeding, weeding, irrigation, and scouting robots recharge from microgrid docks plus on-board rooftop PV panels.',
    },
    {
      id: 'irrigation',
      title: 'Irrigation System',
      metric: irrigation.pumpActive ? '2.4 kW Active' : '0.1 kW Standby',
      sub: `${irrigation.waterUsedTodayLiters} L Today`,
      icon: Droplets,
      detail:
        'Variable-frequency solar water pump draws from battery storage to deliver low-pressure drip irrigation directly to root zones.',
    },
  ];

  const activeNodeInfo = flowNodes.find((n) => n.id === selectedNode) ?? flowNodes[0];
  const energyDist = mockData.analytics.today.energyDistribution;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Agrivoltaics &amp; Solar Energy Microgrid
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Dual-use solar canopy monitoring, battery storage visualization, crop shade balancing, and power distribution (simulated).
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-solar-50 border border-solar-300 px-3 py-2">
            <p className="font-display text-lg font-bold text-amber-800">
              {totalCurrentOutput.toFixed(1)} kW
            </p>
            <p className="text-[11px] text-amber-700">Live Output</p>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2">
            <p className="font-display text-lg font-bold text-forest-900">
              {solarGeneratedTodayKwh.toFixed(1)} kWh
            </p>
            <p className="text-[11px] text-emerald-700">Generated Today</p>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2">
            <p className="font-display text-lg font-bold text-emerald-700">{avgShade}%</p>
            <p className="text-[11px] text-slate-600">Avg Crop Shade</p>
          </div>
        </div>
      </div>

      {/* Interactive Power Chain Diagram */}
      <div className="glass-card p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-forest-900">
              Interactive Solar Power Flow Architecture
            </h3>
            <p className="text-xs text-slate-500">
              Click any stage in the chain to inspect its simulated role and telemetry.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-forest-900">
            <Zap className="h-3.5 w-3.5 text-solar-600" />
            DC Microgrid Flow Active
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-5 items-center">
          {flowNodes.map((node, i) => {
            const Icon = node.icon;
            const selected = node.id === selectedNode;
            return (
              <div key={node.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedNode(node.id)}
                  className={`flex-1 rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-emerald-600 bg-forest-900 text-white shadow-glow'
                      : 'border-emerald-900/15 bg-[#F7FCF9] hover:border-emerald-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`rounded-xl p-2 ${
                        selected ? 'bg-emerald-500/25 text-solar-300' : 'bg-emerald-100 text-forest-900'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        selected ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    >
                      Stage {i + 1}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold">{node.title}</p>
                  <p
                    className={`mt-0.5 font-mono text-base font-bold ${
                      selected ? 'text-solar-300' : 'text-emerald-700'
                    }`}
                  >
                    {node.metric}
                  </p>
                  <p className={`text-[11px] ${selected ? 'text-emerald-100/75' : 'text-slate-500'}`}>
                    {node.sub}
                  </p>
                </button>
                {i < flowNodes.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="hidden md:flex text-emerald-600 shrink-0"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-emerald-900/10 bg-emerald-50/60 p-4 flex items-start gap-3">
          <activeNodeInfo.icon className="h-5 w-5 text-forest-900 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-forest-900">
              {activeNodeInfo.title} — {activeNodeInfo.metric}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-700">{activeNodeInfo.detail}</p>
          </div>
        </div>
      </div>

      {/* Elevated Panels + Crops Underneath + Interactive Shade Management */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Crop Shade Management &amp; Agrivoltaic Canopy View
              </h3>
              <p className="text-xs text-slate-500">
                Adjust simulated panel tilt angles below to balance electricity yield vs crop sunlight.
              </p>
            </div>
            <Sliders className="h-5 w-5 text-emerald-600" />
          </div>

          {/* Visual Cross-section of Crops Under Solar Panels */}
          <div className="mb-5 overflow-hidden rounded-2xl border border-emerald-900/15 bg-gradient-to-b from-sky-50 via-emerald-50 to-emerald-100 p-4">
            <svg viewBox="0 0 600 210" className="w-full h-auto">
              <circle cx="540" cy="40" r="22" fill="#FACC15" />
              {/* Elevated Panels reacting to average tilt */}
              {[90, 240, 390].map((px, idx) => {
                const tilt = solarBanks[idx]?.tiltAngleDeg ?? 24;
                return (
                  <g key={px}>
                    <rect x={px + 42} y="65" width="7" height="105" fill="#94A3B8" />
                    <g transform={`translate(${px}, 52) rotate(${-tilt / 2})`}>
                      <rect
                        width="110"
                        height="20"
                        rx="4"
                        fill="#0F172A"
                        stroke="#34D399"
                        strokeWidth="2"
                      />
                    </g>
                    {/* Filtered sunlight cone */}
                    <polygon
                      points={`${px + 10},78 ${px + 100},78 ${px + 115},165 ${px - 5},165`}
                      fill="#FDE047"
                      opacity={Math.max(0.08, 0.28 - tilt / 180)}
                    />
                  </g>
                );
              })}
              {/* Soil & Crops underneath */}
              <rect x="0" y="165" width="600" height="45" fill="#064E3B" rx="6" />
              {[50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550].map((cx) => (
                <g key={cx} transform={`translate(${cx}, 158)`}>
                  <ellipse cx="0" cy="2" rx="14" ry="8" fill="#10B981" />
                  <path d="M-8 0 Q0 -14 8 0" fill="#34D399" />
                </g>
              ))}
              <text x="16" y="193" fill="#A7F3D0" fontSize="11" fontWeight="600">
                Crops Growing Beneath Elevated PV Canopies (Avg Shade: {avgShade}%)
              </text>
            </svg>
          </div>

          {/* Per-Bank Tilt Sliders */}
          <div className="space-y-3">
            {solarBanks.map((bank) => (
              <div
                key={bank.id}
                className="rounded-xl border border-emerald-900/10 bg-[#F8FCF9] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <p className="text-sm font-bold text-forest-900">
                      {bank.id} • {bank.zone}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Sprout className="h-3.5 w-3.5 text-emerald-600" />
                      Under-canopy crop: <strong className="text-slate-700">{bank.cropUnderneath}</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-bold text-emerald-700">
                      {bank.currentOutputKw} / {bank.capacityKw} kW
                    </span>
                    <p className="text-[11px] text-amber-700">
                      Tilt {bank.tiltAngleDeg}° • Shade {bank.shadeCoveragePct}%
                    </p>
                  </div>
                </div>
                <input
                  type="range"
                  min={10}
                  max={45}
                  value={bank.tiltAngleDeg}
                  onChange={(e) => updateSolarBankTilt(bank.id, Number(e.target.value))}
                  aria-label={`Adjust tilt angle for ${bank.id}`}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Battery Visualization + Energy Distribution */}
        <div className="space-y-6 lg:col-span-5">
          <div className="glass-card p-5">
            <h3 className="font-display text-base font-bold text-forest-900 mb-3">
              Battery Storage Reserve (120 kWh Bank)
            </h3>
            <div className="flex items-center gap-5">
              <div className="relative h-36 w-20 rounded-2xl border-4 border-forest-900 bg-slate-100 p-1 flex flex-col justify-end overflow-hidden shrink-0">
                <div
                  className="w-full rounded-xl bg-gradient-to-t from-emerald-600 via-emerald-400 to-solar-400 transition-all duration-500"
                  style={{ height: `${batteryPercentage}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-display text-base font-extrabold text-forest-950 drop-shadow">
                  {batteryPercentage.toFixed(0)}%
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <p className="font-semibold text-forest-900">
                  Stored Energy: {((batteryPercentage / 100) * 120).toFixed(1)} kWh
                </p>
                <p className="text-slate-600">
                  Autonomy Estimate: ~18.5 hrs for robot docks &amp; drip irrigation pumps (illustrative).
                </p>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-800">
                  <BatteryCharging className="h-3.5 w-3.5" />
                  <span>Net Charging Active</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="font-display text-base font-bold text-forest-900">
              Energy Distribution Breakdown
            </h3>
            <p className="text-xs text-slate-500 mb-2">Simulated share of solar consumption</p>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={energyDist}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                  >
                    {energyDist.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: number) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {energyDist.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-slate-700">{item.name}</span>
                  <span className="ml-auto font-bold text-forest-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Solar Production & Battery Curve */}
      <div className="glass-card p-5">
        <h3 className="font-display text-base font-bold text-forest-900 mb-1">
          Solar Generation, Load &amp; Battery State Curve
        </h3>
        <p className="text-xs text-slate-500 mb-4">Hourly simulated energy profile</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData.solarHourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="generatedKw"
                name="Solar Output (kW)"
                stroke="#EAB308"
                fill="#FEF08A"
                strokeWidth={2.5}
              />
              <Area
                type="monotone"
                dataKey="consumedKw"
                name="Farm Load (kW)"
                stroke="#064E3B"
                fill="#A7F3D0"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
