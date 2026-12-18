import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BatteryLow,
  Bell,
  Bot,
  CheckCheck,
  Droplets,
  Info,
  Sprout,
  Sun,
  Thermometer,
  Trash2,
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';
import { NotificationItem } from '../types';

const CATEGORIES: ('All' | NotificationItem['category'])[] = [
  'All',
  'Soil Moisture',
  'Battery',
  'Temperature',
  'Irrigation',
  'Robot',
  'Solar',
  'Crop Health',
];

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    addNotification,
  } = useSimulation();

  const [categoryFilter, setCategoryFilter] = useState<'All' | NotificationItem['category']>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      if (categoryFilter !== 'All' && n.category !== categoryFilter) return false;
      if (statusFilter === 'unread' && n.read) return false;
      if (statusFilter === 'read' && !n.read) return false;
      return true;
    });
  }, [notifications, categoryFilter, statusFilter]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getCategoryIcon = (cat: NotificationItem['category']) => {
    switch (cat) {
      case 'Soil Moisture':
      case 'Irrigation':
        return Droplets;
      case 'Battery':
        return BatteryLow;
      case 'Temperature':
        return Thermometer;
      case 'Robot':
        return Bot;
      case 'Solar':
        return Sun;
      case 'Crop Health':
        return Sprout;
      default:
        return Info;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            Notifications &amp; Alert Feed
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {unreadCount} unread alerts across soil moisture, battery, temperature, irrigation, robots, solar output, and crop health (simulated).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              addNotification({
                title: 'Simulated Low Soil Moisture Alert',
                message: 'Demo test alert: Sector C moisture dipped below threshold.',
                category: 'Soil Moisture',
                severity: 'warning',
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-900/15 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-emerald-50"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            Trigger Test Alert
          </button>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <CheckCheck className="h-4 w-4" />
            Mark All Read
          </button>
          <button
            type="button"
            onClick={clearNotifications}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-900"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? 'bg-forest-900 text-white'
                  : 'bg-emerald-50 text-forest-900 hover:bg-emerald-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 w-fit">
          {(['all', 'unread', 'read'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1 text-xs font-bold capitalize transition ${
                statusFilter === st
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const Icon = getCategoryIcon(item.category);
          return (
            <div
              key={item.id}
              className={`glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                item.read ? 'opacity-85' : 'border-l-4 border-l-emerald-500 bg-white'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`rounded-xl p-2.5 shrink-0 ${
                    item.severity === 'warning'
                      ? 'bg-amber-100 text-amber-800'
                      : item.severity === 'success'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-forest-900">{item.title}</h3>
                    {!item.read && (
                      <span className="rounded-full bg-solar-400 px-2 py-0.5 text-[10px] font-bold text-forest-950">
                        NEW
                      </span>
                    )}
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">{item.message}</p>
                  <span className="mt-1 block text-[11px] text-slate-400">{item.timestamp}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => markNotificationRead(item.id, !item.read)}
                className="rounded-xl border border-emerald-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-emerald-50 shrink-0 self-start sm:self-center"
              >
                {item.read ? 'Mark Unread' : 'Mark Read'}
              </button>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="glass-card p-10 text-center">
            <Bell className="mx-auto h-8 w-8 text-slate-300 mb-2" />
            <p className="text-sm font-semibold text-slate-600">
              No notifications match your current filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
