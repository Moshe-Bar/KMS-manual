import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AnalyticsTab } from "./components/tabs/AnalyticsTab";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { OverviewTab } from "./components/tabs/OverviewTab";
import { SettingsTab } from "./components/tabs/SettingsTab";
import { theme } from "./themes";
import { DashboardLayout } from "./pages/DasboardLayout";
import { JobsTab } from "./components/tabs/JobsTab";

export const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Dashboard Route with Nested Layout */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
              {/* Child routes will render in DashboardLayout's <Outlet /> */}
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<OverviewTab />} />
              <Route path="jobs" element={<JobsTab />} />
              <Route path="analytics" element={<AnalyticsTab />} />
              <Route path="settings" element={<SettingsTab />} />
            </Route>

            {/* Redirects */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
