// file: ProfileModal.js
import { useState } from "react";

function ProfileModal({ isOpen, onClose, user, onSave }) {
  const [name, setName] = useState(user ? user.name : "");
  const [role, setRole] = useState(user ? user.role : "Admin");
  const [email, setEmail] = useState(user ? user.email || "" : "");

  if (!isOpen) return null;

  const roles = ["Admin", "Doctor", "Nurse", "Reception"];

  const handleSave = (e) => {
    e.preventDefault();
    const initials = name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2) || "AD";
    onSave({
      ...user,
      name,
      role,
      email,
      initials,
    });
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains("modal-overlay")) onClose();
      }}
    >
      <div className="modal">
        <div className="modal-title">Profile & Settings</div>
        <div className="modal-sub">Edit your account details and preferences.</div>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Display Name</label>
            <input
              className="form-input"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              placeholder="admin@medicare.ph"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Account Type</label>
            <input
              className="form-input"
              value="Administrator"
              disabled
              style={{ background: "#f8fafc", color: "var(--muted)" }}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileModal;