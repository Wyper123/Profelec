import { useState } from "react";

function AddScheduleModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    doctorName: "",
    specialty: "",
    day: "Monday",
    date: "",
    startTime: "09:00",
    endTime: "17:00",
    maxPatients: "10",
    location: "Main Hospital",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (formData.doctorName && formData.day && formData.date) {
      onAdd(formData);
      setFormData({
        doctorName: "",
        specialty: "",
        day: "Monday",
        date: "",
        startTime: "09:00",
        endTime: "17:00",
        maxPatients: "10",
        location: "Main Hospital",
        notes: "",
      });
      onClose();
    } else {
      alert("Please fill in required fields");
    }
  };

  if (!isOpen) return null;

  const doctorList = [
    "Dr. Maria Santos – Cardiology",
    "Dr. Kevin Lim – Neurology",
    "Dr. Rosa Villanueva – Pediatrics",
    "Dr. James Mendoza – Orthopedics",
    "Dr. Clara Tan – Internal Medicine",
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => { if (e.target.classList.contains("modal-overlay")) onClose(); }}
    >
      <div className="modal">
        <div className="modal-title">Add Schedule</div>
        <div className="modal-sub">Create a new doctor schedule slot.</div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Doctor *</label>
            <select 
              className="form-select"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
            >
              <option value="">Select doctor</option>
              {doctorList.map(doc => (
                <option key={doc} value={doc}>{doc}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Specialty</label>
            <input 
              className="form-input" 
              placeholder="Auto-filled based on doctor"
              name="specialty"
              value={formData.specialty}
              disabled
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Day *</label>
            <select 
              className="form-select"
              name="day"
              value={formData.day}
              onChange={handleChange}
            >
              {days.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date *</label>
            <input 
              className="form-input" 
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Start Time</label>
            <input 
              className="form-input" 
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">End Time</label>
            <input 
              className="form-input" 
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Max Patients</label>
            <input 
              className="form-input" 
              type="number"
              placeholder="10"
              name="maxPatients"
              value={formData.maxPatients}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <select 
              className="form-select"
              name="location"
              value={formData.location}
              onChange={handleChange}
            >
              <option>Main Hospital</option>
              <option>Clinic A</option>
              <option>Clinic B</option>
              <option>Emergency Wing</option>
              <option>Outpatient Center</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Notes</label>
          <input 
            className="form-input" 
            placeholder="Special instructions or notes..."
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Add Schedule</button>
        </div>
      </div>
    </div>
  );
}

export default AddScheduleModal;
