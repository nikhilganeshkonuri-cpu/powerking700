# POWER KING — Solar Agriculture & Autonomous Robotic Systems

**Tagline:** Smart Farming. Clean Energy. Intelligent Automation.

POWER KING is a frontend-only, interactive AgriTech demonstration platform built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, and React Router.

> **Important Simulation Notice:** All sensor readings, robot states, irrigation triggers, AI advisory responses, disease analyses, and analytics metrics are simulated locally in the browser using mock data and JavaScript intervals. No backend, database, external API, or physical hardware is connected.

## Features Implemented

1. **Landing Page (`/`)**: Hero illustration, project vision, three core technologies, how-it-works workflow, feature overview, illustrative environmental benefits, and project roadmap.
2. **Overview Dashboard (`/dashboard`)**: 9 live simulated KPIs, daily solar generation chart, soil moisture trend, water analytics, robot activity chart, farm health overview, and notifications.
3. **Solar Agriculture (`/solar`)**: Interactive 5-stage power flow diagram (`Solar Panels → Charge Controller → Battery Storage → Farming Robots → Irrigation System`), crops-under-panels visualization, tilt/shade sliders, battery gauge, and energy distribution.
4. **Autonomous Robot Management (`/robots`)**: Fleet cards with simulated `START`, `PAUSE`, and `STOP` controls plus 4 dedicated modules (Precision Seeding, Intelligent Weeding with image upload preview, Smart Irrigation, and Crop Monitoring gallery).
5. **AI Crop Advisory (`/ai-advisory`)**: Conversational rule-based assistant (`POWER KING AGRI AI`) with suggested questions and structured recommendation cards.
6. **IoT Monitoring (`/iot`)**: 8 live simulated environmental & soil sensor cards with historical trend charts and modal specification panels.
7. **Smart Irrigation (`/irrigation`)**: Automatic and Manual simulated pump controls, zone selector, water tank monitoring, and irrigation logs.
8. **Crop Health (`/crop-health`)**: Leaf image upload preview, sample disease presets, simulated health score, prevention guidance, and growth chart.
9. **Analytics & Reports (`/analytics`)**: Today / 7 Days / 30 Days filters, line/bar/pie charts, sustainability progress bars, and CSV report export.
10. **Notifications & Settings (`/notifications`, `/settings`)**: Filterable alert feed and `localStorage`-persisted simulation settings with reset support.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
