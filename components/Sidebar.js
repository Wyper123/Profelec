import "./Sidebar.css";

const navItems = [
  { id: "dashboard",    icon: "⊞", label: "Dashboard" },
  { id: "appointments", icon: "📅", label: "Appointments", badge: 4 },
  { id: "doctors",      icon: "👨‍⚕️", label: "Doctors" },
  { id: "schedule",     icon: "🗓",  label: "Schedule" },
  { id: "patients",     icon: "🧑‍🤝‍🧑", label: "Patients" },
  { id: "reports",      icon: "📊",  label: "Reports" },
  { id: "settings",     icon: "⚙️",  label: "Settings" },
];

const mainItems = navItems.slice(0, 4);
const moreItems = navItems.slice(4);

function Sidebar({ page, setPage, user, onLogout }) {
  const handleUserClick = () => {
    setPage("profile");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🏥</div>
        <div className="brand-text">
          <h2>MediCare</h2>
          <p>Hospital System</p>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Main</div>
        {mainItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {item.badge && (
              <span className="nav-badge">{item.badge}</span>
            )}
          </div>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">More</div>
        {moreItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      {/* Clickable user area – goes to Profile */}
      <div
        className="sidebar-user"
        onClick={handleUserClick}
        style={{ cursor: "pointer" }}
      >
        <div className="user-avatar">
          {user ? user.initials : "AD"}
        </div>
        <div className="user-info">
          <p>{user ? user.name : "Admin User"}</p>
          <p>{user ? user.role : "Administrator"}</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;