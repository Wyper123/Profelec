import { useState } from "react";

function Profile({ user, setUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email || "");
  const [role, setRole] = useState(user.role);
  const [saved, setSaved] = useState(false);

  const roles = ["Admin", "Doctor", "Nurse", "Reception"];

  const handleSave = (e) => {
    e.preventDefault();
    const initials = name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2) || "AD";

    setUser({
      ...user,
      name,
      email,
      role,
      initials,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-enter">
      <div className="page-header" style={{ maxWidth: 600, margin: "0 auto 24px auto" }}>
        <div>
          <div className="page-title">Profile Configuration</div>
          <div className="page-sub">Edit your account details</div>
        </div>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Profile Information</div>
          </div>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@medicare.ph"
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

            {saved && (
              <div style={{ color: "var(--emerald)", fontSize: 13, marginBottom: 12, textAlign: "center" }}>
                ✓ Profile updated successfully
              </div>
            )}

            <div className="modal-actions" style={{ marginTop: 12 }}>
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;