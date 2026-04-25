// file: PatientModal.js
import { useState } from "react";
import { doctors } from "../data/mockData";

function PatientModal({ isOpen, onClose, onRegister }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bloodType, setBloodType] = useState("O+");
  const [doctor, setDoctor] = useState(doctors[0]?.name || "");
  const [date, setDate] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const bloodTypes = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

  const colorPalette = [
    "#6366f1", "#0ea5e9", "#10b981", "#f59e0b",
    "#f43f5e", "#8b5cf6", "#ec4899", "#14b8a6",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age || !date) return;

    const initials = name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);

    const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    const newId = `#PT-${String(Math.floor(Math.random() * 9000) + 1000)}`;

    const newPatient = {
      id: newId,
      initials,
      color: randomColor,
      name: name.trim(),
      age: parseInt(age, 10),
      blood: bloodType,
      lastVisit: date,
      doctor,
      contact: contact.trim(),
      notes: notes.trim(),
      status: "confirmed",
      statusLabel: "Active",
    };

    onRegister(newPatient);

    // Reset form
    setName("");
    setAge("");
    setBloodType("O+");
    setDoctor(doctors[0]?.name || "");
    setDate("");
    setContact("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains("modal-overlay")) onClose();
      }}
    >
      <div className="modal">
        <div className="modal-title">Register Patient</div>
        <div className="modal-sub">Fill in the details to register a new patient.</div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Patient Name</label>
              <input
                className="form-input"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input
                className="form-input"
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                min="0"
                max="150"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Blood Type</label>
              <select
                className="form-select"
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
              >
                {bloodTypes.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Registration Date</label>
              <input
                className="form-input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Assign Doctor</label>
            <select
              className="form-select"
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} – {d.spec}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Contact Number</label>
            <input
              className="form-input"
              placeholder="+63 9XX XXX XXXX"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <input
              className="form-input"
              placeholder="Optional notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Register Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PatientModal;