import { useState } from "react";
import AppointmentModal from "../components/AppointmentModal";
import { appointments, activityFeed } from "../data/mockData";
import "./Dashboard.css";   // reusing same styles as Dashboard

const stats = [
  { label: "Total Appointments", value: 128, change: "↑ 12% from last week", up: true,  fill: "var(--accent)",   width: "72%" },
  { label: "Doctors On Duty",    value: 18,  change: "↑ 3 more than yesterday", up: true,  fill: "var(--emerald)", width: "60%" },
  { label: "Beds Occupied",      value: 84,  change: "↓ 5 from this morning",  up: false, fill: "var(--amber)",   width: "84%" },
  { label: "Schedules Today",    value: 34,  change: "↑ 8 completed",          up: true,  fill: "var(--rose)",    width: "48%" },
];

function Reports() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="page-enter">
      {/* Small "Reports" label above the greeting */}
      <div className="page-header">
        <div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>Reports</div>
          <div className="page-title">Good morning, Admin 👋</div>
          <div className="page-sub">Here's what's happening at the hospital today.</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          + New Appointment
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="stat-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.change}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill" style={{ width: s.width, background: s.fill }} />
            </div>
          </div>
        ))}
      </div>

      {/* TWO COL */}
      <div className="two-col">
        {/* RECENT APPOINTMENTS */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Appointments</div>
            <div className="card-action">View all →</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 4).map((a) => (
                <tr key={a.id}>
                  <td>
                    <div className="patient-cell">
                      <div className="p-avatar" style={{ background: a.color }}>{a.initials}</div>
                      <div>
                        <div className="p-name">{a.patient}</div>
                        <div className="p-id">{a.pid}</div>
                      </div>
                    </div>
                  </td>
                  <td>{a.doctor}</td>
                  <td>{a.time}</td>
                  <td>
                    <span className={`badge ${a.status}`}>
                      {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ACTIVITY FEED */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Activity</div>
          </div>
          {activityFeed.map((item, i) => (
            <div className="activity-item" key={i}>
              <div className="activity-icon" style={{ background: item.bg }}>{item.icon}</div>
              <div>
                <div className="activity-text">
                  {item.text} {item.bold && <strong>{item.bold}</strong>}
                </div>
                <div className="activity-time">{item.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default Reports;