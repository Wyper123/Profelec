import { useState } from "react";

function AddDoctorModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    department: "",
    licenseNumber: "",
    yearsExperience: "",
    availability: "full-time",
    days: [],
    startTime: "09:00",
    endTime: "17:00",
    bio: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDaysChange = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  const handleSubmit = () => {
    if (formData.name && formData.specialty && formData.email) {
      onAdd(formData);
      setFormData({
        name: "",
        email: "",
        phone: "",
        specialty: "",
        department: "",
        licenseNumber: "",
        yearsExperience: "",
        availability: "full-time",
        days: [],
        startTime: "09:00",
        endTime: "17:00",
        bio: "",
      });
      onClose();
    } else {
      alert("Please fill in required fields");
    }
  };

  if (!isOpen) return null;

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => { if (e.target.classList.contains("modal-overlay")) onClose(); }}
    >
      <div className="modal">
        <div className="modal-title">Add New Doctor</div>
        <div className="modal-sub">Fill in the details to add a new doctor to the system.</div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input 
              className="form-input" 
              placeholder="Dr. John Doe"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">License Number</label>
            <input 
              className="form-input" 
              placeholder="#LN-00000"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input 
              className="form-input" 
              type="email"
              placeholder="john@hospital.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input 
              className="form-input" 
              type="tel"
              placeholder="+1 (555) 000-0000"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Specialty *</label>
            <select 
              className="form-select"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
            >
              <option value="">Select specialty</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
              <option>Orthopedics</option>
              <option>Internal Medicine</option>
              <option>General Practice</option>
              <option>Surgery</option>
              <option>Psychiatry</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <input 
              className="form-input" 
              placeholder="e.g., ICU, Ward A"
              name="department"
              value={formData.department}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Years of Experience</label>
            <input 
              className="form-input" 
              type="number"
              placeholder="10"
              name="yearsExperience"
              value={formData.yearsExperience}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Availability</label>
            <select 
              className="form-select"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
            >
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="on-call">On-call</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Working Days</label>
          <div className="days-selector">
            {days.map(day => (
              <label key={day} className="day-checkbox">
                <input
                  type="checkbox"
                  checked={formData.days.includes(day)}
                  onChange={() => handleDaysChange(day)}
                />
                {day.slice(0, 3)}
              </label>
            ))}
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

        <div className="form-group">
          <label className="form-label">Bio</label>
          <input 
            className="form-input" 
            placeholder="Brief professional background..."
            name="bio"
            value={formData.bio}
            onChange={handleChange}
          />
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Add Doctor</button>
        </div>
      </div>
    </div>
  );
}

export default AddDoctorModal;
