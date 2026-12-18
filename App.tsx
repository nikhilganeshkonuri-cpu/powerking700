import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SimulationProvider } from './context/SimulationContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { SolarAgriculturePage } from './pages/SolarAgriculturePage';
import { RobotsPage } from './pages/RobotsPage';
import { AiAdvisoryPage } from './pages/AiAdvisoryPage';
import { IotMonitoringPage } from './pages/IotMonitoringPage';
import { SmartIrrigationPage } from './pages/SmartIrrigationPage';
import { CropHealthPage } from './pages/CropHealthPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  return (
    <SimulationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/solar" element={<SolarAgriculturePage />} />
            <Route path="/robots" element={<RobotsPage />} />
            <Route path="/ai-advisory" element={<AiAdvisoryPage />} />
            <Route path="/iot" element={<IotMonitoringPage />} />
            <Route path="/irrigation" element={<SmartIrrigationPage />} />
            <Route path="/crop-health" element={<CropHealthPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SimulationProvider>
  );
};

export default App;
