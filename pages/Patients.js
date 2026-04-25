import { useState } from "react";
import { patients as initialPatients } from "../data/mockData";
import PatientModal from "../components/PatientModal";

function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [modalOpen, setModalOpen] = useState(false);

  const handleRegister = (newPatient) => {
    setPatients((prev) => [newPatient, ...prev]);
  };

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <div className="page-title">Patients</div>
          <div className="page-sub">
            {patients.length} registered · {patients.filter(p => p.statusLabel === "Active").length} active
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          + Register Patient
        </button>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Age</th>
              <th>Blood Type</th>
              <th>Last Visit</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="patient-cell">
                    <div className="p-avatar" style={{ background: p.color }}>{p.initials}</div>
                    <div>
                      <div className="p-name">{p.name}</div>
                      <div className="p-id">{p.id}</div>
                    </div>
                  </div>
                </td>
                <td>{p.age}</td>
                <td>{p.blood}</td>
                <td>{p.lastVisit}</td>
                <td>{p.doctor}</td>
                <td>
                  <span className={`badge ${p.status}`}>{p.statusLabel}</span>
                </td>
              </tr>
            ))}
            {patients.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                  No patients registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PatientModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onRegister={handleRegister}
      />
    </div>
  );
}

export default Patients;
