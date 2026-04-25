function AppointmentModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => { if (e.target.classList.contains("modal-overlay")) onClose(); }}
    >
      <div className="modal">
        <div className="modal-title">Book Appointment</div>
        <div className="modal-sub">Fill in the details to schedule a new appointment.</div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Patient Name</label>
            <input className="form-input" placeholder="Full name" />
          </div>
          <div className="form-group">
            <label className="form-label">Patient ID</label>
            <input className="form-input" placeholder="#PT-0000" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Assign Doctor</label>
          <select className="form-select">
            <option>Dr. Maria Santos – Cardiology</option>
            <option>Dr. Kevin Lim – Neurology</option>
            <option>Dr. Rosa Villanueva – Pediatrics</option>
            <option>Dr. James Mendoza – Orthopedics</option>
            <option>Dr. Clara Tan – Internal Medicine</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Date</label>
            <input className="form-input" type="date" />
          </div>
          <div className="form-group">
            <label className="form-label">Time</label>
            <input className="form-input" type="time" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Appointment Type</label>
          <select className="form-select">
            <option>Consultation</option>
            <option>Follow-up</option>
            <option>Emergency</option>
            <option>Lab / Diagnostics</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Notes</label>
          <input className="form-input" placeholder="Optional notes..." />
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onClose}>Book Appointment</button>
        </div>
      </div>
    </div>
  );
}

export default AppointmentModal;
