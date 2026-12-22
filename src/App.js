
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SecurityEvents from "./pages/SecurityEvents";
import VulnerabilityManagement from "./pages/VulnerabilityManagement";
import IncidentRegistration from "./components/IncidentRegistration";

import "./App.css";

// Check whether the admin is logged in
function ProtectedRoute({ children }) {
  const isAuthenticated =
    localStorage.getItem("threatvisionAdmin") === "true" ||
    sessionStorage.getItem("threatvisionAdmin") === "true";

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Security Events */}
        <Route
          path="/security-events"
          element={
            <ProtectedRoute>
              <SecurityEvents />
            </ProtectedRoute>
          }
        />

        {/* Vulnerability Management */}
        <Route
          path="/vulnerabilities"
          element={
            <ProtectedRoute>
              <VulnerabilityManagement />
            </ProtectedRoute>
          }
        />

        {/* Incident Registration */}
        <Route
          path="/incident-registration"
          element={
            <ProtectedRoute>
              <IncidentRegistration />
            </ProtectedRoute>
          }
        />

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
