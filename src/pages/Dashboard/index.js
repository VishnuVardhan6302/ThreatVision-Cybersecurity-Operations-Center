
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
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  CircleCheck,
  Clock,
  Server,
  Globe,
  LockKeyhole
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

import { NavLink } from "react-router-dom";
import "./style.css";

const threatActivity = [
  { time: "09:00", threats: 12, events: 35 },
  { time: "10:00", threats: 19, events: 48 },
  { time: "11:00", threats: 15, events: 42 },
  { time: "12:00", threats: 28, events: 65 },
  { time: "13:00", threats: 22, events: 55 },
  { time: "14:00", threats: 38, events: 78 },
  { time: "15:00", threats: 30, events: 68 },
  { time: "16:00", threats: 45, events: 90 }
];

const severityData = [
  { name: "Critical", value: 15, color: "#ff4d5e" },
  { name: "High", value: 25, color: "#ff9f43" },
  { name: "Medium", value: 35, color: "#f5c542" },
  { name: "Low", value: 25, color: "#00c99a" }
];

const recentEvents = [
  {
    id: "EVT-1024",
    event: "Suspicious Login Attempt",
    source: "192.168.1.105",
    type: "Authentication",
    severity: "Critical",
    time: "10:42:15"
  },
  {
    id: "EVT-1023",
    event: "Malware Detection",
    source: "10.0.0.45",
    type: "Malware",
    severity: "High",
    time: "10:38:22"
  },
  {
    id: "EVT-1022",
    event: "Unauthorized Access",
    source: "172.16.0.12",
    type: "Access Control",
    severity: "Medium",
    time: "10:31:08"
  },
  {
    id: "EVT-1021",
    event: "Firewall Policy Violation",
    source: "192.168.1.210",
    type: "Network",
    severity: "Low",
    time: "10:25:41"
  },
  {
    id: "EVT-1020",
    event: "Multiple Failed Logins",
    source: "10.0.0.89",
    type: "Authentication",
    severity: "High",
    time: "10:19:33"
  }
];

const stats = [
  {
    title: "Total Security Events",
    value: "12,845",
    change: "+12.5%",
    description: "Compared to last week",
    icon: Activity,
    color: "blue"
  },
  {
    title: "Active Threats",
    value: "24",
    change: "+8.2%",
    description: "Threats detected today",
    icon: ShieldAlert,
    color: "red"
  },
  {
    title: "Critical Vulnerabilities",
    value: "18",
    change: "-5.4%",
    description: "Compared to last week",
    icon: Bug,
    color: "orange"
  },
  {
    title: "Open Incidents",
    value: "32",
    change: "+3.1%",
    description: "Awaiting investigation",
    icon: AlertTriangle,
    color: "purple"
  }
];

function Dashboard() {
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
          All Systems Operational
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-admin-avatar">SA</div>
          <div>
            <h4>Security Admin</h4>
            <span>Administrator</span>
          </div>
          <ChevronDown size={16} />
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
              <span></span>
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
              <p>Real-time cybersecurity monitoring and threat intelligence.</p>
            </div>

            <div className="soc-live-status">
              <span className="online-indicator"></span>
              LIVE MONITORING
            </div>
          </div>

          {/* STATISTICS */}
          <div className="soc-stats-grid">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div className="soc-stat-card" key={item.title}>

                  <div className={`soc-stat-icon ${item.color}`}>
                    <Icon size={22} />
                  </div>

                  <p>{item.title}</p>

                  <div className="soc-stat-value">
                    <h2>{item.value}</h2>
                    <span className={item.color === "red" || item.color === "orange" ? "negative" : "positive"}>
                      {item.change}
                    </span>
                  </div>

                  <span className="soc-stat-description">
                    {item.description}
                  </span>

                </div>
              );
            })}

          </div>

          {/* CHARTS */}
          <div className="soc-charts-grid">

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
                <span><i className="legend-threat"></i> Threats</span>
                <span><i className="legend-events"></i> Security Events</span>
              </div>

              <div className="soc-line-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={threatActivity}>
                    <defs>
                      <linearGradient id="threatGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00c99a" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00c99a" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient id="eventGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#568bff" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#568bff" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#26384b" strokeDasharray="3 3" />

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
              </div>

            </section>

            <section className="soc-panel severity-panel">

              <div className="soc-panel-heading">
                <div>
                  <h3>Threat Severity</h3>
                  <p>Distribution of detected threats</p>
                </div>
              </div>

              <div className="soc-pie-chart">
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
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background: "#132337",
                        border: "1px solid #30455b",
                        borderRadius: "8px",
                        color: "#fff"
                      }}
                    />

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
              </div>

            </section>

          </div>

          {/* BOTTOM SECTION */}
          <section className="soc-panel events-panel">

            <div className="soc-panel-heading">

              <div>
                <h3>Recent Security Events</h3>
                <p>Latest security activities detected across your network</p>
              </div>

              <NavLink to="/security-events" className="soc-view-all">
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
                  {recentEvents.map((event) => (
                    <tr key={event.id}>
                      <td className="event-id">{event.id}</td>
                      <td>{event.event}</td>
                      <td className="source-ip">{event.source}</td>
                      <td>{event.type}</td>
                      <td>
                        <span className={`severity-badge ${event.severity.toLowerCase()}`}>
                          {event.severity}
                        </span>
                      </td>
                      <td className="event-time">{event.time}</td>
                    </tr>
                  ))}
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
                <span><CircleCheck size={13} /> Operational</span>
              </div>
            </div>

            <div className="soc-system-card">
              <Globe size={20} />
              <div>
                <h4>Network Security</h4>
                <span><CircleCheck size={13} /> Protected</span>
              </div>
            </div>

            <div className="soc-system-card">
              <LockKeyhole size={20} />
              <div>
                <h4>Firewall Status</h4>
                <span><CircleCheck size={13} /> Active</span>
              </div>
            </div>

            <div className="soc-system-card">
              <Clock size={20} />
              <div>
                <h4>Last Security Scan</h4>
                <span>Today, 10:30 AM</span>
              </div>
            </div>

          </div>

          <footer className="soc-footer">
            © 2026 ThreatVision | Cybersecurity Operations Center
            <span>SECURE MONITORING PLATFORM</span>
          </footer>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
