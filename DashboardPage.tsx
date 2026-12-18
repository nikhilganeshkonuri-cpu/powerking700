import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BatteryCharging,
  Bot,
  Droplets,
  Gauge,
  MapPin,
  Sprout,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';

export const DashboardPage: React.FC = () => {
  const {
    settings,
    robots,
    sensors,
    solarGeneratedTodayKwh,
    batteryPercentage,
    cropHealthScore,
    irrigation,
    notifications,
    markNotificationRead,
  } = useSimulation();

  const soilMoisture = sensors.find((s) => s.id === 'soil-moisture');
  const airTemp = sensors.find((s) => s.id === 'air-temp');
  const humidity = sensors.find((s) => s.id === 'humidity');

  const activeRobotsCount = robots.filter((r) => r.status === 'ACTIVE').length;

  const kpis = [
    {
      label: 'Total Farm Area',
      value: `${settings.farmAreaHectares} ha`,
      sub: 'Agrivoltaic Sectors A–D',
      icon: MapPin,
      color: 'text-forest-900 bg-emerald-100',
      to: '/settings',
    },
    {
      label: 'Solar Energy Generated',
      value: `${solarGeneratedTodayKwh.toFixed(1)} kWh`,
      sub: 'Today (Simulated)',
      icon: Sun,
      color: 'text-amber-700 bg-solar-100',
      to: '/solar',
    },
    {
      label: 'Active Farming Robots',
      value: `${activeRobotsCount} / ${robots.length}`,
      sub: 'Fleet Operating Now',
      icon: Bot,
      color: 'text-emerald-700 bg-emerald-100',
      to: '/robots',
    },
    {
      label: 'Soil Moisture',
      value: `${(soilMoisture?.value ?? 54).toFixed(1)}%`,
      sub: soilMoisture?.status ?? 'Optimal',
      icon: Droplets,
      color: 'text-teal-700 bg-teal-100',
      to: '/iot',
    },
    {
      label: 'Canopy Temperature',
      value: `${(airTemp?.value ?? 28.4).toFixed(1)}°C`,
      sub: 'Air Node (1.5m)',
      icon: Thermometer,
      color: 'text-orange-700 bg-orange-100',
      to: '/iot',
    },
    {
      label: 'Relative Humidity',
      value: `${(humidity?.value ?? 61.5).toFixed(1)}%`,
      sub: 'Microclimate Mast',
      icon: Wind,
      color: 'text-sky-700 bg-sky-100',
      to: '/iot',
    },
    {
      label: 'Water Consumption',
      value: `${irrigation.waterUsedTodayLiters.toLocaleString()} L`,
      sub: `Pump: ${irrigation.pumpActive ? 'Active' : 'Standby'}`,
      icon: Gauge,
      color: 'text-cyan-700 bg-cyan-100',
      to: '/irrigation',
    },
    {
      label: 'Crop Health Index',
      value: `${cropHealthScore.toFixed(0)} / 100`,
      sub: 'Multispectral Demo',
      icon: Sprout,
      color: 'text-emerald-800 bg-emerald-100',
      to: '/crop-health',
    },
    {
      label: 'Battery Storage',
      value: `${batteryPercentage.toFixed(0)}%`,
      sub: '120 kWh Bank',
      icon: BatteryCharging,
      color: 'text-amber-700 bg-solar-100',
      to: '/solar',
    },
  ];

  const robotChartData = robots.map((r) => ({
    name: r.code,
    completion: Math.round(r.taskCompletion),
    battery: Math.round(r.battery),
  }));

  const moistureChartData = soilMoisture?.history ?? [];
  const waterAnalyticsData = mockData.analytics['7d'].series;

  return (
    <div className="space-y-6">
      {/* Top Status Banner */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <DemoBadge />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
              <Activity className="h-3.5 w-3.5" />
              {settings.liveSimulationEnabled ? 'Live Telemetry Stream Active' : 'Simulation Paused'}
            </span>
          </div>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-forest-900">
            Smart Farm Command Overview
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            All displayed telemetry, sensor values, and robot states are locally simulated frontend demo data—no physical hardware is connected.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/robots"
            className="rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-white hover:bg-forest-800 transition"
          >
            Manage Robots
          </Link>
          <Link
            to="/irrigation"
            className="rounded-xl border border-emerald-900/20 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-emerald-50 transition"
          >
            Irrigation Control
          </Link>
        </div>
      </div>

      {/* 9 KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
            >
              <Link
                to={kpi.to}
                className="glass-card group flex items-center justify-between p-4 hover:border-emerald-500/40 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`rounded-xl p-3 ${kpi.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                    <p className="font-display text-xl font-bold text-forest-900">{kpi.value}</p>
                    <p className="text-[11px] font-medium text-emerald-700">{kpi.sub}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-600 transition" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Primary Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily Solar Generation Chart */}
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Daily Solar Generation vs Consumption
              </h3>
              <p className="text-xs text-slate-500">Hourly kW curve (Simulated Demo)</p>
            </div>
            <Link to="/solar" className="text-xs font-semibold text-emerald-600 hover:underline">
              Solar Module →
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData.solarHourly}>
                <defs>
                  <linearGradient id="solarFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FACC15" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#FACC15" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="consFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="hour" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" unit=" kW" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="generatedKw"
                  name="Generated (kW)"
                  stroke="#EAB308"
                  strokeWidth={2.5}
                  fill="url(#solarFill)"
                />
                <Area
                  type="monotone"
                  dataKey="consumedKw"
                  name="Consumed (kW)"
                  stroke="#059669"
                  strokeWidth={2}
                  fill="url(#consFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Soil Moisture Live Graph */}
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Soil Moisture Trend (Root Zone 15cm)
              </h3>
              <p className="text-xs text-slate-500">Live simulated % volumetric water content</p>
            </div>
            <Link to="/iot" className="text-xs font-semibold text-emerald-600 hover:underline">
              All 8 Sensors →
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moistureChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis domain={[30, 80]} tick={{ fontSize: 11 }} stroke="#64748B" unit="%" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  name="Soil Moisture (%)"
                  stroke="#064E3B"
                  strokeWidth={3}
                  dot={{ r: 3.5, fill: '#10B981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Second Charts Row: Water Usage & Robot Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Water Usage Analytics (Smart Drip vs Conventional)
              </h3>
              <p className="text-xs text-slate-500">7-day illustrative liters comparison</p>
            </div>
            <Link to="/analytics" className="text-xs font-semibold text-emerald-600 hover:underline">
              Full Analytics →
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterAnalyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="waterL" name="Smart Drip (L)" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="conventionalWaterL"
                  name="Conventional Est. (L)"
                  fill="#CBD5E1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-forest-900">
                Autonomous Robot Activity &amp; Battery
              </h3>
              <p className="text-xs text-slate-500">Task completion % &amp; battery reserve</p>
            </div>
            <Link to="/robots" className="text-xs font-semibold text-emerald-600 hover:underline">
              Control Fleet →
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={robotChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="#64748B" unit="%" />
                <Tooltip />
                <Bar dataKey="completion" name="Task Progress (%)" fill="#064E3B" radius={[6, 6, 0, 0]} />
                <Bar dataKey="battery" name="Battery (%)" fill="#FACC15" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Farm Health Overview + Recent Notifications */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-forest-900">
              Farm Health Overview (Sectors A–D)
            </h3>
            <Link to="/crop-health" className="text-xs font-semibold text-emerald-600 hover:underline">
              Leaf Demo Analyzer →
            </Link>
          </div>
          <div className="space-y-3.5">
            {[
              { zone: 'Sector A — Baby Spinach & Kale', health: 95, shade: '42% Solar Shade', note: 'Optimal chlorophyll & moisture' },
              { zone: 'Sector B — Roma Tomatoes', health: 91, shade: '34% Solar Shade', note: 'Weeding pass 61% complete' },
              { zone: 'Sector C — Sweet Peppers', health: 87, shade: '38% Solar Shade', note: 'Moisture watch — drip ready' },
              { zone: 'Sector D — Basil & Cover Crops', health: 94, shade: '45% Solar Shade', note: 'Peak vigor, zero pest flags' },
            ].map((item) => (
              <div key={item.zone} className="rounded-xl border border-emerald-900/10 bg-[#F8FCF9] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold text-forest-900">{item.zone}</span>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-solar-100 px-2 py-0.5 font-medium text-amber-800">
                      {item.shade}
                    </span>
                    <span className="font-bold text-emerald-700">{item.health}%</span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-emerald-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-forest-800"
                    style={{ width: `${item.health}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-forest-900">
              Recent Notifications
            </h3>
            <Link to="/notifications" className="text-xs font-semibold text-emerald-600 hover:underline">
              Manage All →
            </Link>
          </div>
          <div className="space-y-2.5">
            {notifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id, true)}
                className={`cursor-pointer rounded-xl border p-3 transition ${
                  n.read
                    ? 'border-slate-100 bg-slate-50/70'
                    : 'border-emerald-300 bg-emerald-50/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-forest-900">{n.title}</span>
                  <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{n.message}</p>
              </div>
            ))}
            {notifications.length === 0 && (
              <p className="py-8 text-center text-xs text-slate-400">
                No recent notifications.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
