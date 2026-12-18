import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  Droplets,
  Leaf,
  Menu,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { HeroIllustration } from '../components/HeroIllustration';
import { DemoBadge } from '../components/DemoBadge';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Solar Agriculture', to: '/solar' },
  { label: 'Smart Robots', to: '/robots' },
  { label: 'AI Advisory', to: '/ai-advisory' },
  { label: 'IoT Monitoring', to: '/iot' },
  { label: 'Analytics', to: '/analytics' },
];

const CORE_TECHNOLOGIES = [
  {
    title: 'Agrivoltaic Solar Canopies',
    badge: 'Clean Energy + Crop Microclimate',
    description:
      'Elevated photovoltaic panels harvest solar electricity above active crop rows while providing calibrated partial shade that lowers midday soil heat stress.',
    highlights: ['Dual land productivity', 'Solar-to-battery microgrid', 'Adjustable shade geometry'],
    icon: Sun,
    to: '/solar',
    accent: 'from-solar-400 to-amber-500',
  },
  {
    title: 'Autonomous Solar Farming Robots',
    badge: 'Zero-Emission Field Automation',
    description:
      'Four specialized solar-charged rovers handle precision seeding, optical mechanical weeding, targeted root-zone irrigation, and multispectral crop scouting.',
    highlights: ['Precision seeding & spacing', 'Chemical-free weeding', 'On-board PV trickle charging'],
    icon: Bot,
    to: '/robots',
    accent: 'from-emerald-500 to-forest-800',
  },
  {
    title: 'AI Crop Advisory & IoT Telemetry',
    badge: 'Data-Driven Agronomy',
    description:
      'Real-time simulated soil moisture, pH, light, and weather nodes feed a conversational Agri AI assistant and automated drip irrigation engine.',
    highlights: ['8 simulated IoT sensors', 'Rule-based Agri AI advisor', 'Water-saving automation'],
    icon: Sparkles,
    to: '/ai-advisory',
    accent: 'from-teal-500 to-emerald-700',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Harvest Sunlight & Protect Crops',
    detail:
      'Elevated solar arrays capture clean energy while shielding tender crops beneath from extreme midday radiation.',
    icon: Sun,
  },
  {
    step: '02',
    title: 'Store & Distribute Clean Power',
    detail:
      'Charge controllers route solar electricity into central battery banks that power robot docks and smart water pumps.',
    icon: Zap,
  },
  {
    step: '03',
    title: 'Sense Field Microclimate',
    detail:
      'IoT probes continuously monitor root-zone moisture, soil temperature, pH, humidity, and PAR light levels.',
    icon: Cpu,
  },
  {
    step: '04',
    title: 'Act Autonomously with AI & Bots',
    detail:
      'Autonomous rovers and drip irrigation valves respond dynamically while farmers oversee insights in POWER KING.',
    icon: Bot,
  },
];

const SMART_FEATURES = [
  {
    title: 'Interactive Control Dashboard',
    desc: 'Live simulated farm KPIs, solar yields, battery reserve, and fleet activity in one view.',
    icon: BarChart3,
    to: '/dashboard',
  },
  {
    title: 'Agrivoltaics Energy Flow',
    desc: 'Interactive solar-to-irrigation power chain and crop shade tilt simulator.',
    icon: Sun,
    to: '/solar',
  },
  {
    title: '4-Module Robot Fleet',
    desc: 'Simulated START, PAUSE, and STOP controls for seeding, weeding, irrigation, and scouting bots.',
    icon: Bot,
    to: '/robots',
  },
  {
    title: 'POWER KING AGRI AI',
    desc: 'Conversational rule-based assistant with crop, soil, fertilizer, and irrigation cards.',
    icon: Sparkles,
    to: '/ai-advisory',
  },
  {
    title: 'Smart Drip Irrigation',
    desc: 'Automatic moisture-triggered or manual simulated pump control with water logs.',
    icon: Droplets,
    to: '/irrigation',
  },
  {
    title: 'Crop Health & Leaf Demo',
    desc: 'Upload leaf photos or test sample presets for simulated health & disease analysis.',
    icon: Sprout,
    to: '/crop-health',
  },
];

const ROADMAP = [
  {
    phase: 'Phase 1 • Concept & Simulation',
    status: 'Completed in Demo',
    title: 'Digital Twin & Unified Control Platform',
    points: [
      'Full interactive frontend dashboard & agrivoltaic visualizations',
      'Simulated IoT sensor feeds, robot state machine, and AI rule engine',
    ],
  },
  {
    phase: 'Phase 2 • Prototype Integration',
    status: 'Next Engineering Milestone',
    title: 'ESP32 Sensor Nodes & Solar Rover Chassis',
    points: [
      'Connect physical soil moisture, DHT22, and pH probes over MQTT',
      'Test single-row solar-charged seeding and mechanical weeding rover',
    ],
  },
  {
    phase: 'Phase 3 • Vision & Edge AI',
    status: 'Planned Research',
    title: 'On-Device Weed & Leaf Disease Models',
    points: [
      'Deploy lightweight computer vision models for real-time weed targeting',
      'Integrate weather forecast APIs for predictive irrigation scheduling',
    ],
  },
  {
    phase: 'Phase 4 • Multi-Farm Scaling',
    status: 'Future Vision',
    title: 'Commercial AgriTech Cooperative Grid',
    points: [
      'Shared solar microgrid energy balancing across smallholder farms',
      'Fleet orchestration and automated seasonal yield analytics',
    ],
  },
];

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-slate-800">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap rounded-xl px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-forest-900 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <DemoBadge />
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-forest-900 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-white shadow-md hover:bg-forest-800 transition"
            >
              <span>Launch App</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden rounded-xl border border-emerald-900/15 p-2 text-forest-900"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-emerald-900/10 bg-white px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-forest-900"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex items-center justify-between gap-2">
              <DemoBadge />
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-forest-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Explore Dashboard
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden ag-grid-bg pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-forest-900 shadow-sm">
                <Sun className="h-4 w-4 text-solar-500" />
                <span>Smart Farming. Clean Energy. Intelligent Automation.</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900 leading-[1.12]">
                Transforming Agriculture Through{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-forest-900 bg-clip-text text-transparent">
                  Solar Energy
                </span>{' '}
                &amp;{' '}
                <span className="underline decoration-solar-400 decoration-4 underline-offset-4">
                  Artificial Intelligence
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                An intelligent agricultural ecosystem combining renewable solar power,
                autonomous robotics and AI-driven crop advisory for sustainable farming.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-forest-900 to-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 hover:brightness-110 transition"
                >
                  <span>Explore Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#technologies"
                  className="inline-flex items-center gap-2 rounded-2xl border border-emerald-900/20 bg-white px-6 py-3.5 text-sm font-bold text-forest-900 shadow-sm hover:bg-emerald-50 transition"
                >
                  <span>Discover Technology</span>
                </a>
              </div>

              {/* Hero Quick Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-emerald-900/10">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-forest-900">48 kW</p>
                  <p className="text-xs text-slate-500">Solar Canopy (Demo)</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-emerald-600">4 Bots</p>
                  <p className="text-xs text-slate-500">Autonomous Fleet</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-amber-600">~41%</p>
                  <p className="text-xs text-slate-500">Est. Water Saved</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <HeroIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About the Project */}
      <section className="py-16 bg-white border-y border-emerald-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                About The Project
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-forest-900">
                One Unified Ecosystem for Food, Clean Power &amp; Precision Robotics
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                POWER KING demonstrates how modern farms can generate clean electricity and grow
                high-value crops on the exact same acreage. By pairing elevated agrivoltaic canopies
                with solar-powered field robots, IoT sensors, automated drip irrigation, and rule-based
                crop advisory, farmers reduce fossil fuel dependence, conserve water, and monitor
                field health effortlessly.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Dual-Use Land Efficiency',
                  desc: 'Produce clean solar electricity above while cultivating leafy greens and fruiting crops below.',
                  icon: Sun,
                },
                {
                  title: 'Zero-Diesel Field Operations',
                  desc: 'Battery-electric rovers recharge directly from the farm’s solar microgrid.',
                  icon: Zap,
                },
                {
                  title: 'Precision Resource Stewardship',
                  desc: 'Simulated soil probes trigger drip irrigation only when root moisture dips below target.',
                  icon: Droplets,
                },
                {
                  title: 'Interactive Academic & Startup Demo',
                  desc: 'Built as a transparent frontend simulation ready for live technical exhibitions.',
                  icon: ShieldCheck,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-emerald-900/10 bg-[#F7FCF9] p-5 hover:shadow-md transition"
                  >
                    <div className="mb-3 inline-flex rounded-xl bg-emerald-100 p-2.5 text-forest-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-forest-900">{card.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Three Core Technologies */}
      <section id="technologies" className="py-16 sm:py-20 bg-[#F4FBF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Our Three Core Technologies
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-forest-900">
              Three Pillars Powering Sustainable Smart Farming
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CORE_TECHNOLOGIES.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.title}
                  className="glass-card flex flex-col justify-between p-6 hover:-translate-y-1 transition duration-300"
                >
                  <div>
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tech.accent} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      {tech.badge}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-forest-900">
                      {tech.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {tech.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {tech.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={tech.to}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-forest-900 hover:text-emerald-600 transition"
                  >
                    <span>Open Module</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-forest-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-solar-400">
                How It Works
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                From Sunlight to Autonomous Field Action
              </h2>
            </div>
            <Link
              to="/solar"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-white/20 transition w-fit"
            >
              <span>Inspect Interactive Energy Flow</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-emerald-400/20 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm font-bold text-solar-400">{item.step}</span>
                    <div className="rounded-xl bg-emerald-500/20 p-2 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Agriculture Features */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Smart Agriculture Features
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-forest-900">
              Every Subsystem Connected in One Interactive Suite
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SMART_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Link
                  key={feat.title}
                  to={feat.to}
                  className="group rounded-2xl border border-emerald-900/10 bg-[#F8FCF9] p-6 hover:border-emerald-500/40 hover:bg-white hover:shadow-glass transition"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-emerald-100 p-3 text-forest-900 group-hover:bg-forest-900 group-hover:text-white transition">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-forest-900">{feat.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{feat.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                    Explore module <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Environmental Benefits */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 via-[#F4FBF7] to-solar-50 border-y border-emerald-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Environmental Benefits (Illustrative Estimates)
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest-900">
                Measurable Sustainability by Design
              </h2>
            </div>
            <DemoBadge />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Water Conservation', value: '38–43%', note: 'Via shaded soil + targeted drip pulses', icon: Droplets },
              { label: 'Diesel Avoided', value: '~1,340 L/mo', note: 'Solar-electric robotic field passes', icon: Wind },
              { label: 'Herbicide Reduction', value: 'Up to 90%', note: 'Optical & mechanical weed removal', icon: Leaf },
              { label: 'Clean Solar Yield', value: '7,140 kWh/mo', note: 'Illustrative 48 kW canopy estimate', icon: Sun },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-card p-6">
                  <Icon className="h-6 w-6 text-emerald-600 mb-3" />
                  <p className="font-display text-2xl font-bold text-forest-900">{stat.value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{stat.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Roadmap */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Project Roadmap
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-forest-900">
              From Simulation Demo to Field Deployment
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((stage) => (
              <div
                key={stage.phase}
                className="rounded-2xl border border-emerald-900/10 bg-[#F7FCF9] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-forest-900">
                    {stage.phase}
                  </span>
                  <p className="mt-2 text-xs font-semibold text-emerald-600">{stage.status}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-forest-900">
                    {stage.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {stage.points.map((pt) => (
                      <li key={pt} className="text-xs text-slate-600 flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest-950 text-emerald-100/80 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <Logo dark />
            <p className="text-xs leading-relaxed text-emerald-100/70">
              POWER KING — Solar Agriculture &amp; Autonomous Robotic Systems. Frontend-only
              demonstration ecosystem simulating agrivoltaics, autonomous field robotics, IoT
              telemetry, smart irrigation, and rule-based crop advisory.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-solar-300 transition">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-8 pt-6 border-t border-emerald-400/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-emerald-200/60">
          <span>POWER KING Demonstration Platform • All sensor &amp; robot values are simulated.</span>
          <span>Smart Farming. Clean Energy. Intelligent Automation.</span>
        </div>
      </footer>
    </div>
  );
};
