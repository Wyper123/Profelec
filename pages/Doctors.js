import { useState } from "react";
import { doctors } from "../data/mockData";
import AddDoctorModal from "../components/AddDoctorModal";
import "./Doctors.css";

function Doctors() {
  const [doctorList, setDoctorList] = useState(doctors);
  const [modalOpen, setModalOpen] = useState(false);

  const handleAddDoctor = (formData) => {
    const newDoctor = {
      id: doctorList.length + 1,
      init: formData.name.split(" ").map(n => n[0]).join(""),
      name: formData.name,
      spec: formData.specialty,
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      days: formData.days.length > 0 ? `${formData.days.length} days` : "5 days",
      time: `${formData.startTime} - ${formData.endTime}`,
      cases: 0,
      color: ["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"][Math.floor(Math.random() * 5)],
    };
    setDoctorList([...doctorList, newDoctor]);
  };

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <div className="page-title">Doctors</div>
          <div className="page-sub">{doctorList.length} active · 3 on leave</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Add Doctor</button>
      </div>

      <div className="doctor-grid">
        {doctorList.map((d) => (
          <div className="doctor-card" key={d.id}>
            <div className="doctor-avatar" style={{ background: d.color }}>
              {d.init}
            </div>
            <div className="doctor-name">{d.name}</div>
            <div className="doctor-spec">{d.spec}</div>
            <div className="doctor-meta">
              <span className="doctor-tag">📅 {d.days}</span>
              <span className="doctor-tag">🕐 {d.time}</span>
              <span className="doctor-tag">📋 {d.cases} cases</span>
            </div>
            <div className="doctor-avail">
              <div className="avail-dot" />
              Available today
            </div>
          </div>
        ))}
      </div>

      <AddDoctorModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAddDoctor} />
    </div>
  );
}

export default Doctors;
