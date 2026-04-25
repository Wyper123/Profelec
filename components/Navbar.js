import { useState, useEffect, useRef } from "react";
import { activityFeed } from "../data/mockData";
import "./Navbar.css";

const pageTitles = {
  dashboard:    { title: "Dashboard",              sub: "Saturday, April 25, 2026" },
  appointments: { title: "Appointments",           sub: "Manage all patient appointments" },
  doctors:      { title: "Doctors",                sub: "View and manage hospital doctors" },
  schedule:     { title: "Schedule",               sub: "Weekly doctor schedules" },
  patients:     { title: "Patients",               sub: "Registered patient directory" },
  reports:      { title: "Reports",                sub: "Analytics and summaries" },
  settings:     { title: "Settings",               sub: "System configuration" },
};

function Navbar({ page, onLogout }) {
  const info = pageTitles[page] || { title: page, sub: "" };
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifRead, setNotifRead] = useState(false);
  const notifRef = useRef(null);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    if (notifOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifOpen]);

  const handleBellClick = () => {
    setNotifOpen((prev) => !prev);
    if (!notifOpen) {
      setNotifRead(true);
    }
  };

  const handleClearAll = () => {
    setNotifRead(true);
    setNotifOpen(false);
  };

  return (
    <div className="navbar">
      <div className="navbar-heading">
        <div className="navbar-title">{info.title}</div>
        <div className="navbar-subtitle">{info.sub}</div>
      </div>

      <div className="navbar-search">
        <span className="search-icon">🔍</span>
        <input placeholder="Search patients, doctors..." />
      </div>

      <div className="navbar-actions">
        {/* Notification Bell */}
        <div className="notif-wrapper" ref={notifRef}>
          <div className="nav-action-btn" onClick={handleBellClick} title="Notifications">
            🔔
            {!notifRead && <div className="notif-dot"></div>}
          </div>

          {notifOpen && (
            <div className="notif-dropdown">
              <div className="notif-dropdown-header">
                <span className="notif-dropdown-title">Notifications</span>
                <button className="notif-dropdown-clear" onClick={handleClearAll}>
                  Mark all read
                </button>
              </div>
              <div className="notif-dropdown-list">
                {activityFeed.length > 0 ? (
                  activityFeed.map((item, i) => (
                    <div className="notif-dropdown-item" key={i}>
                      <div className="notif-item-icon" style={{ background: item.bg }}>
                        {item.icon}
                      </div>
                      <div className="notif-item-content">
                        <div className="notif-item-text">
                          {item.text} {item.bold && <strong>{item.bold}</strong>}
                        </div>
                        <div className="notif-item-time">{item.time}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="notif-dropdown-empty">No new notifications</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <div
          className="nav-action-btn logout-btn"
          onClick={onLogout}
          title="Log out"
        >
          ⏻
        </div>
      </div>
    </div>
  );
}

export default Navbar;