import { useState } from "react";
import AppointmentModal from "../components/AppointmentModal";
import { appointments } from "../data/mockData";

const filters = ["all", "pending", "confirmed", "completed"];

function Appointments() {
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered =
    filter === "all" ? appointments : appointments.filter((a) => a.status === filter);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <div className="page-title">Appointments</div>
          <div className="page-sub">128 total · 4 pending today</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          + New Appointment
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {filters.map((f) => (
              <button
                key={f}
                className={`btn ${filter === f ? "btn-primary" : "btn-outline"}`}
                style={{ padding: "6px 14px", fontSize: 12 }}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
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
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td style={{ fontSize: 12, color: "var(--muted)" }}>{a.type}</td>
                <td>
                  <span className={`badge ${a.status}`}>
                    {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: "4px 10px", fontSize: 11 }}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default Appointments;
