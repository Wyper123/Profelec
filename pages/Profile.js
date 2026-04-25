import { useState } from "react";

function Profile({ user, setUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email || "");
  const [employeeId, setEmployeeId] = useState(user.employeeId || "ADM-001");
  const [department, setDepartment] = useState(user.department || "Administration");
  const [phone, setPhone] = useState(user.phone || "");
  const [address, setAddress] = useState(user.address || "");
  const [emergencyContact, setEmergencyContact] = useState(user.emergencyContact || "");

  const [saved, setSaved] = useState(false);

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
      employeeId,
      department,
      phone,
      address,
      emergencyContact,
      initials,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-enter">
      <div className="page-header" style={{ maxWidth: 640, margin: "0 auto 24px auto" }}>
        <div>
          <div className="page-title">Profile Configuration</div>
          <div className="page-sub">Manage your administrator account</div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Admin Profile</div>
          </div>
          <form onSubmit={handleSave}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Employee ID</label>
                <input
                  className="form-input"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="EMP-001"
                />
              </div>
            </div>

            <div className="form-row">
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
                <label className="form-label">Department</label>
                <input
                  className="form-input"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Administration"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+63 9XX XXX XXXX"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Emergency Contact</label>
                <input
                  className="form-input"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  placeholder="Name / Relationship / Phone"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <input
                className="form-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Full address"
              />
            </div>

            {/* Account type – read only */}
            <div className="form-group">
              <label className="form-label">Account Type</label>
              <input
                className="form-input"
                value="Administrator"
                disabled
                style={{ background: "#f8fafc", color: "var(--muted)" }}
              />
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