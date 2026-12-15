
import React, { useState, useEffect } from "react";
import {
  Shield,
  LayoutDashboard,
  Activity,
  Bug,
  Bell,
  Search,
  RefreshCw,
  Eye,
  AlertTriangle,
  Clock,
  X,
  Filter,
  ChevronDown,
  Radio,
  Server,
  Globe
} from "lucide-react";

import { NavLink } from "react-router-dom";
import "./style.css";

const initialEvents = [
  {
    id: "EVT-1024",
    event: "Suspicious Login Attempt",
    source: "192.168.1.105",
    destination: "10.0.0.12",
    type: "Authentication",
    severity: "Critical",
    status: "Open",
    time: "10:42:15",
    description: "Multiple suspicious login attempts detected from an unknown IP address.",
    device: "Authentication Server",
    action: "Login attempts blocked"
  },
  {
    id: "EVT-1023",
    event: "Malware Detection",
    source: "10.0.0.45",
    destination: "10.0.0.1",
    type: "Malware",
    severity: "High",
    status: "Investigating",
    time: "10:38:22",
    description: "Potential malware activity detected on an internal workstation.",
    device: "Workstation-045",
    action: "Endpoint isolated"
  },
  {
    id: "EVT-1022",
    event: "Unauthorized Access",
    source: "172.16.0.12",
    destination: "10.0.0.25",
    type: "Access Control",
    severity: "Medium",
    status: "Open",
    time: "10:31:08",
    description: "An unauthorized access attempt was identified.",
    device: "Database Server",
    action: "Access denied"
  },
  {
    id: "EVT-1021",
    event: "Firewall Policy Violation",
    source: "192.168.1.210",
    destination: "10.0.0.5",
    type: "Network",
    severity: "Low",
    status: "Resolved",
    time: "10:25:41",
    description: "Network traffic violated a configured firewall policy.",
    device: "Network Firewall",
    action: "Traffic restricted"
  },
  {
    id: "EVT-1020",
    event: "Multiple Failed Logins",
    source: "10.0.0.89",
    destination: "10.0.0.12",
    type: "Authentication",
    severity: "High",
    status: "Investigating",
    time: "10:19:33",
    description: "Repeated authentication failures were detected.",
    device: "Login Gateway",
    action: "Account temporarily restricted"
  },
  {
    id: "EVT-1019",
    event: "Port Scanning Activity",
    source: "172.16.0.90",
    destination: "10.0.0.18",
    type: "Network",
    severity: "Medium",
    status: "Open",
    time: "10:12:09",
    description: "Unusual port scanning activity detected on the network.",
    device: "Network Gateway",
    action: "Traffic monitored"
  },
  {
    id: "EVT-1018",
    event: "Suspicious File Download",
    source: "192.168.1.65",
    destination: "10.0.0.22",
    type: "Malware",
    severity: "Critical",
    status: "Open",
    time: "10:05:44",
    description: "A suspicious executable file download was identified.",
    device: "File Server",
    action: "Download blocked"
  },
  {
    id: "EVT-1017",
    event: "Unusual Data Transfer",
    source: "10.0.0.76",
    destination: "172.16.0.4",
    type: "Network",
    severity: "Low",
    status: "Resolved",
    time: "09:58:20",
    description: "An unusual outbound data transfer was recorded.",
    device: "Data Server",
    action: "Transfer reviewed"
  }
];

function SecurityEvents() {
  const [events, setEvents] = useState(initialEvents);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [liveMode, setLiveMode] = useState(true);

  // Frontend-only live event simulation
  useEffect(() => {
    if (!liveMode) return;

    const timer = setInterval(() => {
      setEvents((previous) => {
        const newEvent = {
          id: `EVT-${1025 + previous.length}`,
          event: "Unusual Network Activity",
          source: "192.168.1.150",
          destination: "10.0.0.15",
          type: "Network",
          severity: "Medium",
          status: "Open",
          time: new Date().toLocaleTimeString("en-GB"),
          description: "A simulated network activity event was generated.",
          device: "Network Monitoring System",
          action: "Activity flagged for review"
        };

        return [newEvent, ...previous].slice(0, 50);
      });
    }, 15000);

    return () => clearInterval(timer);
  }, [liveMode]);

  const filteredEvents = events.filter((event) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      event.id.toLowerCase().includes(searchText) ||
      event.event.toLowerCase().includes(searchText) ||
      event.source.toLowerCase().includes(searchText) ||
      event.type.toLowerCase().includes(searchText);

    const matchesSeverity =
      severityFilter === "All" || event.severity === severityFilter;

    const matchesStatus =
      statusFilter === "All" || event.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const criticalCount = events.filter(
    (event) => event.severity === "Critical"
  ).length;

  const highCount = events.filter(
    (event) => event.severity === "High"
  ).length;

  const openCount = events.filter(
    (event) => event.status === "Open"
  ).length;

  const refreshEvents = () => {
    setEvents([...initialEvents]);
    setSearch("");
    setSeverityFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="events-layout">

      {/* SIDEBAR */}
      <aside className="events-sidebar">

        <div className="events-logo">
          <div className="events-logo-icon">
            <Shield size={25} />
          </div>

          <div>
            <h2>ThreatVision</h2>
            <span>SECURITY OPERATIONS</span>
          </div>
        </div>

        <p className="events-menu-title">MAIN MENU</p>

        <nav className="events-navigation">

          <NavLink to="/dashboard" className="events-nav-link">
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/security-events" className="events-nav-link">
            <Activity size={19} />
            Security Events
          </NavLink>

          <NavLink to="/vulnerabilities" className="events-nav-link">
            <Bug size={19} />
            Vulnerability Management
          </NavLink>

        </nav>

        <p className="events-menu-title">SYSTEM</p>

        <div className="events-sidebar-status">
          <span className="events-online-dot"></span>
          All Systems Operational
        </div>

        <div className="events-admin">
          <div className="events-admin-avatar">SA</div>
          <div>
            <h4>Security Admin</h4>
            <span>Administrator</span>
          </div>
        </div>

      </aside>

      {/* MAIN */}
      <main className="events-main">

        <header className="events-header">

          <div>
            <h2>Security Events</h2>
            <p>Monitor and investigate security activities</p>
          </div>

          <div className="events-header-actions">
            <button className="events-bell">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="events-header-profile">
              <div className="events-admin-avatar">SA</div>
              <span>Security Admin</span>
              <ChevronDown size={15} />
            </div>
          </div>

        </header>

        <div className="events-content">

          {/* PAGE TITLE */}
          <div className="events-page-heading">

            <div>
              <h1>Security Event Monitoring</h1>
              <p>Track, monitor and analyze detected security events.</p>
            </div>

            <div className="events-live-control">
              <span className="events-online-dot"></span>
              {liveMode ? "LIVE FEED ACTIVE" : "LIVE FEED PAUSED"}
            </div>

          </div>

          {/* STAT CARDS */}
          <div className="events-stats-grid">

            <div className="events-stat-card">
              <div className="events-stat-icon blue">
                <Activity size={22} />
              </div>
              <p>Total Events</p>
              <h2>{events.length.toLocaleString()}</h2>
              <span>Recorded security events</span>
            </div>

            <div className="events-stat-card">
              <div className="events-stat-icon red">
                <AlertTriangle size={22} />
              </div>
              <p>Critical Events</p>
              <h2>{criticalCount}</h2>
              <span>Require immediate attention</span>
            </div>

            <div className="events-stat-card">
              <div className="events-stat-icon orange">
                <Shield size={22} />
              </div>
              <p>High Severity</p>
              <h2>{highCount}</h2>
              <span>High-risk security events</span>
            </div>

            <div className="events-stat-card">
              <div className="events-stat-icon purple">
                <Clock size={22} />
              </div>
              <p>Open Events</p>
              <h2>{openCount}</h2>
              <span>Awaiting investigation</span>
            </div>

          </div>

          {/* FILTER SECTION */}
          <section className="events-panel">

            <div className="events-filter-heading">

              <div>
                <h3>Event Activity</h3>
                <p>Search and filter all detected security events.</p>
              </div>

              <button
                className="events-refresh-button"
                onClick={refreshEvents}
              >
                <RefreshCw size={16} />
                Reset Data
              </button>

            </div>

            <div className="events-filters">

              <div className="events-search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by event, ID or IP address..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="events-select-box">
                <Filter size={16} />
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                >
                  <option value="All">All Severities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="events-select-box">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Open">Open</option>
                  <option value="Investigating">Investigating</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <button
                className={`events-live-button ${liveMode ? "active" : ""}`}
                onClick={() => setLiveMode(!liveMode)}
              >
                <Radio size={16} />
                {liveMode ? "Pause Feed" : "Resume Feed"}
              </button>

            </div>

            {/* EVENT TABLE */}
            <div className="events-table-container">

              <table className="events-table">

                <thead>
                  <tr>
                    <th>EVENT ID</th>
                    <th>EVENT DESCRIPTION</th>
                    <th>SOURCE IP</th>
                    <th>EVENT TYPE</th>
                    <th>SEVERITY</th>
                    <th>STATUS</th>
                    <th>TIME</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (

                      <tr key={event.id}>

                        <td className="events-id">{event.id}</td>

                        <td className="events-description">
                          {event.event}
                        </td>

                        <td className="events-ip">{event.source}</td>

                        <td>{event.type}</td>

                        <td>
                          <span className={`events-severity ${event.severity.toLowerCase()}`}>
                            {event.severity}
                          </span>
                        </td>

                        <td>
                          <span className={`events-status ${event.status.toLowerCase()}`}>
                            {event.status}
                          </span>
                        </td>

                        <td className="events-time">{event.time}</td>

                        <td>
                          <button
                            className="events-view-button"
                            onClick={() => setSelectedEvent(event)}
                          >
                            <Eye size={16} />
                            View
                          </button>
                        </td>

                      </tr>

                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="events-empty">
                        No security events found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            <div className="events-table-footer">
              Showing {filteredEvents.length} of {events.length} events
            </div>

          </section>

          {/* SYSTEM STATUS */}
          <div className="events-system-status">

            <div>
              <Server size={20} />
              <span>Event Monitoring System</span>
              <strong>Operational</strong>
            </div>

            <div>
              <Globe size={20} />
              <span>Network Monitoring</span>
              <strong>Active</strong>
            </div>

          </div>

          <footer className="events-footer">
            © 2026 ThreatVision | Cybersecurity Operations Center
          </footer>

        </div>

      </main>

      {/* EVENT DETAILS MODAL */}
      {selectedEvent && (

        <div
          className="events-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >

          <div
            className="events-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="events-modal-heading">

              <div>
                <span>SECURITY EVENT DETAILS</span>
                <h2>{selectedEvent.id}</h2>
              </div>

              <button onClick={() => setSelectedEvent(null)}>
                <X size={21} />
              </button>

            </div>

            <div className="events-modal-body">

              <div className="events-detail-item">
                <span>Event Name</span>
                <strong>{selectedEvent.event}</strong>
              </div>

              <div className="events-detail-item">
                <span>Source IP</span>
                <strong>{selectedEvent.source}</strong>
              </div>

              <div className="events-detail-item">
                <span>Destination IP</span>
                <strong>{selectedEvent.destination}</strong>
              </div>

              <div className="events-detail-item">
                <span>Event Type</span>
                <strong>{selectedEvent.type}</strong>
              </div>

              <div className="events-detail-item">
                <span>Severity</span>
                <span className={`events-severity ${selectedEvent.severity.toLowerCase()}`}>
                  {selectedEvent.severity}
                </span>
              </div>

              <div className="events-detail-item">
                <span>Status</span>
                <strong>{selectedEvent.status}</strong>
              </div>

              <div className="events-detail-item">
                <span>Device</span>
                <strong>{selectedEvent.device}</strong>
              </div>

              <div className="events-detail-item">
                <span>Detection Time</span>
                <strong>{selectedEvent.time}</strong>
              </div>

              <div className="events-detail-description">
                <span>Description</span>
                <p>{selectedEvent.description}</p>
              </div>

              <div className="events-detail-description">
                <span>Automated Response</span>
                <p>{selectedEvent.action}</p>
              </div>

            </div>

            <button
              className="events-modal-close"
              onClick={() => setSelectedEvent(null)}
            >
              Close Details
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default SecurityEvents;
