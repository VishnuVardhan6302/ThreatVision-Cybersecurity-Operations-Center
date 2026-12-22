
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
  Globe,
  Plus,
  Trash2,
  LogOut,
  Pencil,
  ClipboardList,
  ShieldAlert,
  BellRing
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import "./style.css";

const STORAGE_KEY = "threatvision_security_events";

const emptyForm = {
  event: "",
  source: "",
  destination: "",
  type: "",
  severity: "Medium",
  status: "Open",
  device: "",
  description: "",
  action: ""
};

function SecurityEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem(STORAGE_KEY);
      return savedEvents ? JSON.parse(savedEvents) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Save manually entered events
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("threatvisionAdmin");
    sessionStorage.removeItem("threatvisionAdmin");
    navigate("/login", { replace: true });
  };

  // Filter events
  const filteredEvents = events.filter((event) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      event.id.toLowerCase().includes(searchText) ||
      event.event.toLowerCase().includes(searchText) ||
      event.source.toLowerCase().includes(searchText) ||
      event.type.toLowerCase().includes(searchText);

    const matchesSeverity =
      severityFilter === "All" ||
      event.severity === severityFilter;

    const matchesStatus =
      statusFilter === "All" ||
      event.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  // Statistics
  const criticalCount = events.filter(
    (event) => event.severity === "Critical"
  ).length;

  const highCount = events.filter(
    (event) => event.severity === "High"
  ).length;

  const openCount = events.filter(
    (event) => event.status === "Open"
  ).length;

  // Input handling
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Open add form
  const openAddForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = (event) => {
    setFormData({
      event: event.event,
      source: event.source,
      destination: event.destination,
      type: event.type,
      severity: event.severity,
      status: event.status,
      device: event.device,
      description: event.description,
      action: event.action
    });

    setEditingId(event.id);
    setShowForm(true);
    setSelectedEvent(null);
  };

  // Add or update event
  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      formData.event,
      formData.source,
      formData.type,
      formData.description
    ];

    if (requiredFields.some((field) => !field.trim())) {
      alert("Please fill in all required fields.");
      return;
    }

    if (editingId) {
      setEvents((previous) =>
        previous.map((event) =>
          event.id === editingId
            ? { ...event, ...formData }
            : event
        )
      );
    } else {
      const newEvent = {
        ...formData,
        id: `EVT-${Date.now()}`,
        time: new Date().toLocaleString()
      };

      setEvents((previous) => [newEvent, ...previous]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Delete event
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this security event?"
    );

    if (!confirmed) return;

    setEvents((previous) =>
      previous.filter((event) => event.id !== id)
    );

    setSelectedEvent(null);
  };

  // Clear filters only
  const refreshEvents = () => {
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

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink
            to="/security-events"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Activity size={19} />
            Security Events
          </NavLink>

          <NavLink
            to="/vulnerabilities"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Bug size={19} />
            Vulnerability Management
          </NavLink>

          <NavLink
            to="/incident-registration"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <ClipboardList size={19} />
            Incident Registration
          </NavLink>

          <NavLink
            to="/severity-classification"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <ShieldAlert size={19} />
            Severity Classification
          </NavLink>

          <NavLink
            to="/security-alerts"
            className={({ isActive }) =>
              `events-nav-link ${isActive ? "active" : ""}`
            }
          >
            <BellRing size={19} />
            Security Alert Notifications
          </NavLink>

        </nav>

        <p className="events-menu-title">SYSTEM</p>

        <div className="events-sidebar-status">
          <span className="events-online-dot"></span>
          Manual Event Monitoring
        </div>

        <div className="events-admin">
          <div className="events-admin-avatar">SA</div>

          <div>
            <h4>Security Admin</h4>
            <span>Administrator</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "none",
              color: "#aab9c8",
              cursor: "pointer",
              padding: "8px"
            }}
          >
            <LogOut size={18} />
          </button>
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
              <p>
                Track, monitor and analyze detected security events.
              </p>
            </div>

            <div className="events-live-control">
              <span className="events-online-dot"></span>
              MANUAL DATA ENTRY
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
                <p>Search and filter all recorded security events.</p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>

                <button
                  className="events-refresh-button"
                  onClick={refreshEvents}
                  type="button"
                >
                  <RefreshCw size={16} />
                  Clear Filters
                </button>

                <button
                  className="events-refresh-button"
                  onClick={openAddForm}
                  type="button"
                >
                  <Plus size={16} />
                  Add Event
                </button>

              </div>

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
                          <div style={{ display: "flex", gap: "6px" }}>

                            <button
                              className="events-view-button"
                              onClick={() => setSelectedEvent(event)}
                              type="button"
                            >
                              <Eye size={16} />
                              View
                            </button>

                            <button
                              className="events-view-button"
                              onClick={() => openEditForm(event)}
                              title="Edit Event"
                              type="button"
                            >
                              <Pencil size={15} />
                            </button>

                            <button
                              className="events-view-button"
                              onClick={() => handleDelete(event.id)}
                              title="Delete Event"
                              type="button"
                            >
                              <Trash2 size={15} />
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="8" className="events-empty">
                        {events.length === 0
                          ? "No security events available. Add an event to get started."
                          : "No security events match your filters."}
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
              <strong>Manual Entry</strong>
            </div>

            <div>
              <Globe size={20} />
              <span>Network Monitoring</span>
              <strong>Not Connected</strong>
            </div>

          </div>

          <footer className="events-footer">
            © 2026 ThreatVision | Cybersecurity Operations Center
          </footer>

        </div>

      </main>

      {/* ADD / EDIT EVENT MODAL */}
      {showForm && (

        <div
          className="events-modal-overlay"
          onClick={() => setShowForm(false)}
        >

          <div
            className="events-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="events-modal-heading">

              <div>
                <span>SECURITY EVENT MANAGEMENT</span>
                <h2>{editingId ? "Edit Event" : "Add Security Event"}</h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="events-modal-body">

                <label>
                  Event Name *
                  <input
                    name="event"
                    value={formData.event}
                    onChange={handleInputChange}
                    placeholder="Enter event name"
                    required
                  />
                </label>

                <label>
                  Source IP *
                  <input
                    name="source"
                    value={formData.source}
                    onChange={handleInputChange}
                    placeholder="Enter source IP"
                    required
                  />
                </label>

                <label>
                  Destination IP
                  <input
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    placeholder="Enter destination IP"
                  />
                </label>

                <label>
                  Event Type *
                  <input
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    placeholder="Enter event type"
                    required
                  />
                </label>

                <label>
                  Severity
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleInputChange}
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </label>

                <label>
                  Status
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Open">Open</option>
                    <option value="Investigating">Investigating</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </label>

                <label>
                  Device
                  <input
                    name="device"
                    value={formData.device}
                    onChange={handleInputChange}
                    placeholder="Enter device name"
                  />
                </label>

                <label>
                  Automated Response
                  <input
                    name="action"
                    value={formData.action}
                    onChange={handleInputChange}
                    placeholder="Enter response details"
                  />
                </label>

                <label style={{ gridColumn: "1 / -1" }}>
                  Description *
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the security event"
                    rows="3"
                    required
                  />
                </label>

              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                padding: "15px 20px"
              }}>

                <button
                  type="button"
                  className="events-modal-close"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="events-modal-close"
                >
                  {editingId ? "Update Event" : "Save Event"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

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

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
              >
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
                <strong>{selectedEvent.destination || "Not provided"}</strong>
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
                <strong>{selectedEvent.device || "Not provided"}</strong>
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
                <p>{selectedEvent.action || "Not provided"}</p>
              </div>

            </div>

            <button
              className="events-modal-close"
              onClick={() => setSelectedEvent(null)}
              type="button"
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
