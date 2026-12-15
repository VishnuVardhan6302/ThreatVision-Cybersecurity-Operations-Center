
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/security-events" element={<SecurityEvents />} />
        <Route
          path="/vulnerabilities"
          element={<VulnerabilityManagement />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
