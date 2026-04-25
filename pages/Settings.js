import { useState } from "react";

function Settings() {
  // General
  const [hospitalName, setHospitalName] = useState("MediCare Hospital");
  const [hospitalCode, setHospitalCode] = useState("MCPH");
  const [timezone, setTimezone] = useState("UTC+8 (PHT)");
  const [language, setLanguage] = useState("English");
  const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");

  // Appointment defaults
  const [defaultDuration, setDefaultDuration] = useState(30);
  const [autoConfirm, setAutoConfirm] = useState(false);
  const [slotInterval, setSlotInterval] = useState(15);

  // Working hours
  const [workStart, setWorkStart] = useState("08:00");
  const [workEnd, setWorkEnd] = useState("17:00");
  const [workDays, setWorkDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri"]);

  // Notifications
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  // Security
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(30);

  // Backup
  const [autoBackup, setAutoBackup] = useState(true);
  const [backupFrequency, setBackupFrequency] = useState("daily");

  const [saved, setSaved] = useState(false);

  const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const toggleDay = (day) => {
    setWorkDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-enter">
      <div className="page-header" style={{ maxWidth: 720, margin: "0 auto 24px auto" }}>
        <div>
          <div className="page-title">System Settings</div>
          <div className="page-sub">Manage hospital-wide configuration</div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <form onSubmit={handleSave}>
          {/* General Information */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">General Information</div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Hospital Name</label>
                <input
                  className="form-input"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hospital Code</label>
                <input
                  className="form-input"
                  value={hospitalCode}
                  onChange={(e) => setHospitalCode(e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Timezone</label>
                <select className="form-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                  <option>UTC+8 (PHT)</option>
                  <option>UTC-5 (EST)</option>
                  <option>UTC+0 (GMT)</option>
                  <option>UTC+7 (ICT)</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Language</label>
                <select className="form-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option>English</option>
                  <option>Filipino</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Date Format</label>
              <select className="form-select" value={dateFormat} onChange={(e) => setDateFormat(e.target.value)}>
                <option>MM/DD/YYYY</option>
                <option>DD/MM/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>
          </div>

          {/* Appointment Settings */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Appointment Defaults</div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Default Duration (minutes)</label>
                <input
                  className="form-input"
                  type="number"
                  value={defaultDuration}
                  onChange={(e) => setDefaultDuration(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Slot Interval (minutes)</label>
                <input
                  className="form-input"
                  type="number"
                  value={slotInterval}
                  onChange={(e) => setSlotInterval(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={autoConfirm}
                  onChange={(e) => setAutoConfirm(e.target.checked)}
                />{" "}
                Auto-confirm appointments when booked
              </label>
            </div>
          </div>

          {/* Working Hours */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Working Hours</div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Start Time</label>
                <input
                  className="form-input"
                  type="time"
                  value={workStart}
                  onChange={(e) => setWorkStart(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">End Time</label>
                <input
                  className="form-input"
                  type="time"
                  value={workEnd}
                  onChange={(e) => setWorkEnd(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Working Days</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                {allDays.map((day) => (
                  <button
                    type="button"
                    key={day}
                    className={`btn ${workDays.includes(day) ? "btn-primary" : "btn-outline"}`}
                    style={{ padding: "4px 12px", fontSize: 12 }}
                    onClick={() => toggleDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Notifications</div>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                />{" "}
                Send email notifications for appointments
              </label>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={smsNotif}
                  onChange={(e) => setSmsNotif(e.target.checked)}
                />{" "}
                Send SMS reminders (additional charges may apply)
              </label>
            </div>
          </div>

          {/* Security */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Security</div>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={(e) => setTwoFactor(e.target.checked)}
                />{" "}
                Enforce two-factor authentication for all staff
              </label>
            </div>
            <div className="form-group">
              <label className="form-label">Session Timeout (minutes)</label>
              <input
                className="form-input"
                type="number"
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
              />
            </div>
          </div>

          {/* Data Backup */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Data Backup</div>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={autoBackup}
                  onChange={(e) => setAutoBackup(e.target.checked)}
                />{" "}
                Enable automatic backups
              </label>
            </div>
            {autoBackup && (
              <div className="form-group">
                <label className="form-label">Backup Frequency</label>
                <select className="form-select" value={backupFrequency} onChange={(e) => setBackupFrequency(e.target.value)}>
                  <option>hourly</option>
                  <option>daily</option>
                  <option>weekly</option>
                </select>
              </div>
            )}
          </div>

          {saved && (
            <div style={{ color: "var(--emerald)", fontSize: 13, marginBottom: 12, textAlign: "center" }}>
              ✓ Settings saved successfully
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
            <button type="submit" className="btn btn-primary">
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Settings;