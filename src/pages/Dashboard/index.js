
import React from "react";
import {
  Shield,
  LayoutDashboard,
  Activity,
  Bug,
  Bell,
  Search,
  Menu,
  ChevronDown,
  AlertTriangle,
  ShieldAlert,
  CircleCheck,
  Clock,
  Server,
  Globe,
  LockKeyhole,
  LogOut
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import { NavLink, useNavigate } from "react-router-dom";
import "./style.css";

const statCards = [
  {
    title: "Total Security Events",
    icon: Activity,
    color: "blue"
  },
  {
    title: "Active Threats",
    icon: ShieldAlert,
    color: "red"
  },
  {
    title: "Critical Vulnerabilities",
    icon: Bug,
    color: "orange"
  },
  {
    title: "Open Incidents",
    icon: AlertTriangle,
    color: "purple"
  }
];

function Dashboard() {
  const navigate = useNavigate();

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("threatvisionAdmin");
    sessionStorage.removeItem("threatvisionAdmin");

    navigate("/login", { replace: true });
  };

  // No mock data
  // Connect the API here when backend endpoints are available.

  const threatActivity = [];
  const severityData = [];
  const recentEvents = [];

  const getEmptyMessage = () => (
    <div
      style={{
        textAlign: "center",
        padding: "30px 15px",
        color: "#8295a9"
      }}
    >
      <p>No security data available.</p>
      <span>Connect the backend API to display real-time data.</span>
    </div>
  );

  return (
    <div className="soc-layout">

      {/* SIDEBAR */}
      <aside className="soc-sidebar">

        <div className="soc-logo">
          <div className="soc-logo-icon">
            <Shield size={25} />
          </div>

          <div>
            <h2>ThreatVision</h2>
            <span>SECURITY OPERATIONS</span>
          </div>
        </div>

        <div className="sidebar-section-title">
          MAIN MENU
        </div>

        <nav className="soc-navigation">

          <NavLink to="/dashboard" className="soc-nav-link">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/security-events" className="soc-nav-link">
            <Activity size={19} />
            <span>Security Events</span>
          </NavLink>

          <NavLink to="/vulnerabilities" className="soc-nav-link">
            <Bug size={19} />
            <span>Vulnerability Management</span>
          </NavLink>

        </nav>

        <div className="sidebar-section-title">
          SYSTEM
        </div>

        <div className="soc-system-status">
          <span className="online-indicator"></span>
          Awaiting System Data
        </div>

        {/* ADMIN PROFILE AND LOGOUT */}
        <div className="sidebar-bottom">

          <div className="sidebar-admin-avatar">SA</div>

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
              background: "transparent",
              border: "none",
              color: "#aab9c8",
              cursor: "pointer",
              marginLeft: "auto",
              padding: "8px"
            }}
          >
            <LogOut size={18} />
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="soc-main">

        {/* HEADER */}
        <header className="soc-header">

          <div className="soc-header-left">

            <button className="soc-menu-button">
              <Menu size={21} />
            </button>

            <div>
              <h2>Security Overview</h2>
              <p>Monitor and manage your security operations</p>
            </div>

          </div>

          <div className="soc-header-right">

            <div className="soc-search">
              <Search size={17} />
              <input placeholder="Search security events..." />
            </div>

            <button className="soc-notification">
              <Bell size={20} />
            </button>

            <div className="soc-profile">

              <div className="soc-profile-avatar">SA</div>

              <div>
                <h4>Security Admin</h4>
                <span>Super Admin</span>
              </div>

              <ChevronDown size={16} />

            </div>

          </div>

        </header>

        {/* DASHBOARD CONTENT */}
        <div className="soc-content">

          <div className="soc-page-heading">

            <div>
              <h1>Security Dashboard</h1>
              <p>
                Real-time cybersecurity monitoring and threat intelligence.
              </p>
            </div>

            <div className="soc-live-status">
              <span className="online-indicator"></span>
              WAITING FOR SECURITY DATA
            </div>

          </div>

          {/* STATISTICS */}
          <div className="soc-stats-grid">

            {statCards.map((item) => {

              const Icon = item.icon;

              return (
                <div className="soc-stat-card" key={item.title}>

                  <div className={`soc-stat-icon ${item.color}`}>
                    <Icon size={22} />
                  </div>

                  <p>{item.title}</p>

                  <div className="soc-stat-value">
                    <h2>—</h2>
                  </div>

                  <span className="soc-stat-description">
                    Data not available
                  </span>

                </div>
              );

            })}

          </div>

          {/* CHARTS */}
          <div className="soc-charts-grid">

            {/* THREAT ACTIVITY CHART */}
            <section className="soc-panel threat-chart-panel">

              <div className="soc-panel-heading">

                <div>
                  <h3>Threat Activity Overview</h3>
                  <p>Security events and detected threats</p>
                </div>

                <select defaultValue="today">
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>

              </div>

              <div className="soc-chart-legend">

                <span>
                  <i className="legend-threat"></i> Threats
                </span>

                <span>
                  <i className="legend-events"></i> Security Events
                </span>

              </div>

              <div className="soc-line-chart">

                {threatActivity.length > 0 ? (

                  <ResponsiveContainer width="100%" height="100%">

                    <AreaChart data={threatActivity}>

                      <defs>

                        <linearGradient
                          id="threatGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#00c99a"
                            stopOpacity={0.3}
                          />

                          <stop
                            offset="95%"
                            stopColor="#00c99a"
                            stopOpacity={0}
                          />

                        </linearGradient>

                        <linearGradient
                          id="eventGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#568bff"
                            stopOpacity={0.2}
                          />

                          <stop
                            offset="95%"
                            stopColor="#568bff"
                            stopOpacity={0}
                          />

                        </linearGradient>

                      </defs>

                      <CartesianGrid
                        stroke="#26384b"
                        strokeDasharray="3 3"
                      />

                      <XAxis
                        dataKey="time"
                        stroke="#8295a9"
                        tick={{ fontSize: 11 }}
                      />

                      <YAxis
                        stroke="#8295a9"
                        tick={{ fontSize: 11 }}
                      />

                      <Tooltip
                        contentStyle={{
                          background: "#132337",
                          border: "1px solid #30455b",
                          borderRadius: "8px",
                          color: "#fff"
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="events"
                        stroke="#568bff"
                        fill="url(#eventGradient)"
                        strokeWidth={2}
                      />

                      <Area
                        type="monotone"
                        dataKey="threats"
                        stroke="#00c99a"
                        fill="url(#threatGradient)"
                        strokeWidth={2}
                      />

                    </AreaChart>

                  </ResponsiveContainer>

                ) : (

                  getEmptyMessage()

                )}

              </div>

            </section>

            {/* THREAT SEVERITY */}
            <section className="soc-panel severity-panel">

              <div className="soc-panel-heading">

                <div>
                  <h3>Threat Severity</h3>
                  <p>Distribution of detected threats</p>
                </div>

              </div>

              <div className="soc-pie-chart">

                {severityData.length > 0 ? (

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={severityData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius={58}
                        outerRadius={88}
                        paddingAngle={4}
                      >

                        {severityData.map((item) => (
                          <Cell
                            key={item.name}
                            fill={item.color}
                          />
                        ))}

                      </Pie>

                      <Tooltip />

                      <Legend
                        verticalAlign="bottom"
                        iconType="circle"
                        wrapperStyle={{
                          fontSize: "11px",
                          color: "#aab9c8"
                        }}
                      />

                    </PieChart>

                  </ResponsiveContainer>

                ) : (

                  getEmptyMessage()

                )}

              </div>

            </section>

          </div>

          {/* RECENT SECURITY EVENTS */}
          <section className="soc-panel events-panel">

            <div className="soc-panel-heading">

              <div>
                <h3>Recent Security Events</h3>
                <p>
                  Latest security activities detected across your network
                </p>
              </div>

              <NavLink
                to="/security-events"
                className="soc-view-all"
              >
                View All
              </NavLink>

            </div>

            <div className="soc-table-wrapper">

              <table className="soc-table">

                <thead>
                  <tr>
                    <th>EVENT ID</th>
                    <th>EVENT DESCRIPTION</th>
                    <th>SOURCE IP</th>
                    <th>EVENT TYPE</th>
                    <th>SEVERITY</th>
                    <th>TIME</th>
                  </tr>
                </thead>

                <tbody>

                  {recentEvents.length > 0 ? (

                    recentEvents.map((event) => (

                      <tr key={event.id}>

                        <td className="event-id">
                          {event.id}
                        </td>

                        <td>{event.event}</td>

                        <td className="source-ip">
                          {event.source}
                        </td>

                        <td>{event.type}</td>

                        <td>
                          <span
                            className={`severity-badge ${event.severity.toLowerCase()}`}
                          >
                            {event.severity}
                          </span>
                        </td>

                        <td className="event-time">
                          {event.time}
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="6"
                        style={{
                          textAlign: "center",
                          padding: "25px"
                        }}
                      >
                        No security events available.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>

          {/* SYSTEM STATUS */}
          <div className="soc-system-grid">

            <div className="soc-system-card">
              <Server size={20} />

              <div>
                <h4>Server Status</h4>
                <span>Data unavailable</span>
              </div>
            </div>

            <div className="soc-system-card">
              <Globe size={20} />

              <div>
                <h4>Network Security</h4>
                <span>Data unavailable</span>
              </div>
            </div>

            <div className="soc-system-card">
              <LockKeyhole size={20} />

              <div>
                <h4>Firewall Status</h4>
                <span>Data unavailable</span>
              </div>
            </div>

            <div className="soc-system-card">
              <Clock size={20} />

              <div>
                <h4>Last Security Scan</h4>
                <span>Not available</span>
              </div>
            </div>

          </div>

          {/* FOOTER */}
          <footer className="soc-footer">
            © 2026 ThreatVision | Cybersecurity Operations Center

            <span>
              SECURE MONITORING PLATFORM
            </span>
          </footer>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
