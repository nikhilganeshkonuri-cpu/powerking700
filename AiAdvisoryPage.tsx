import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Droplets,
  Leaf,
  Send,
  Sparkles,
  Sprout,
  Trash2,
  User,
} from 'lucide-react';
import mockData from '../data/mockData.json';
import { useSimulation } from '../context/SimulationContext';
import { DemoBadge } from '../components/DemoBadge';

export const AiAdvisoryPage: React.FC = () => {
  const { chatHistory, sendAiMessage, clearChatHistory, sensors } = useSimulation();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const soilMoisture = sensors.find((s) => s.id === 'soil-moisture')?.value ?? 54.2;
  const soilPh = sensors.find((s) => s.id === 'soil-ph')?.value ?? 6.6;
  const airTemp = sensors.find((s) => s.id === 'air-temp')?.value ?? 28.4;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendAiMessage(input);
    setInput('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <DemoBadge className="mb-2" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-emerald-600" />
            <span>POWER KING AGRI AI</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Conversational agricultural advisory assistant powered by frontend rule-based simulation and mock telemetry (no external AI API connected).
          </p>
        </div>
        <button
          type="button"
          onClick={clearChatHistory}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 w-fit"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Reset Chat
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Advisory Summary Cards */}
        <div className="space-y-4 lg:col-span-4">
          <div className="glass-card p-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-forest-900 flex items-center gap-2">
              <Sprout className="h-4 w-4 text-emerald-600" />
              Crop Recommendation Card (Demo)
            </h3>
            <div className="rounded-xl bg-[#F7FCF9] p-3 border border-emerald-900/10 text-xs space-y-1.5">
              <p className="font-bold text-forest-900">Best Under-Panel Crops</p>
              <p className="text-slate-600">
                Spinach, Kale, Roma Tomatoes, and Sweet Peppers match your simulated 35–42% solar shade and {soilPh.toFixed(1)} soil pH.
              </p>
            </div>
          </div>

          <div className="glass-card p-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-forest-900 flex items-center gap-2">
              <Droplets className="h-4 w-4 text-teal-600" />
              Soil &amp; Irrigation Snapshot
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-emerald-50 p-2">
                <p className="text-[10px] text-slate-500">Moisture</p>
                <p className="font-bold text-forest-900">{soilMoisture.toFixed(1)}%</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2">
                <p className="text-[10px] text-slate-500">Soil pH</p>
                <p className="font-bold text-forest-900">{soilPh.toFixed(1)}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2">
                <p className="text-[10px] text-slate-500">Temp</p>
                <p className="font-bold text-forest-900">{airTemp.toFixed(1)}°C</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-forest-900 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-emerald-600" />
              Fertilizer &amp; Health Guidance
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Split organic nitrogen fertigation during early vegetative growth; avoid overhead watering at dusk to keep fungal risk low.
            </p>
          </div>
        </div>

        {/* Main Chat Interface */}
        <div className="glass-card lg:col-span-8 flex flex-col h-[620px] overflow-hidden">
          {/* Suggested Questions Bar */}
          <div className="border-b border-emerald-900/10 bg-[#F8FCF9] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
              Suggested Questions (Click to Ask)
            </p>
            <div className="flex flex-wrap gap-2">
              {mockData.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendAiMessage(q)}
                  className="rounded-full border border-emerald-600/25 bg-white px-3 py-1 text-xs font-medium text-forest-900 hover:bg-emerald-600 hover:text-white transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {chatHistory.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      isUser
                        ? 'bg-forest-900 text-white'
                        : 'bg-gradient-to-br from-emerald-500 to-forest-800 text-solar-300'
                    }`}
                  >
                    {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>

                  <div className={`max-w-[85%] space-y-2.5 ${isUser ? 'items-end flex flex-col' : ''}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-forest-900 text-white rounded-tr-sm'
                          : 'bg-[#F3FAF6] text-slate-800 border border-emerald-900/10 rounded-tl-sm'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span
                        className={`mt-1.5 block text-[10px] ${
                          isUser ? 'text-emerald-200/70' : 'text-slate-400'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.cards && msg.cards.length > 0 && (
                      <div className="grid gap-2.5 sm:grid-cols-2 w-full">
                        {msg.cards.map((card, i) => (
                          <div
                            key={i}
                            className="rounded-xl border border-emerald-500/25 bg-white p-3.5 shadow-sm"
                          >
                            <p className="text-xs font-bold text-forest-900">{card.title}</p>
                            <p className="text-[11px] text-emerald-700 mb-2">{card.subtitle}</p>
                            <div className="grid grid-cols-3 gap-1.5 mb-2">
                              {card.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-lg bg-emerald-50/70 p-1.5 text-center"
                                >
                                  <span className="block text-[10px] text-slate-500">
                                    {m.label}
                                  </span>
                                  <span className="text-[11px] font-bold text-forest-900">
                                    {m.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed">
                              {card.advice}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-emerald-900/10 bg-white p-3.5 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask POWER KING AGRI AI about crops, soil moisture, water, or diseases..."
              className="flex-1 rounded-xl border border-emerald-900/15 bg-[#F7FCF9] px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-forest-800 transition"
            >
              <span>Send</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
