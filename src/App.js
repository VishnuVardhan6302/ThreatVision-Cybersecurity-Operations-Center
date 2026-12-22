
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
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/security-events"
          element={
            <ProtectedRoute>
              <SecurityEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vulnerabilities"
          element={
            <ProtectedRoute>
              <VulnerabilityManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
