import { useState } from "react";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Doctors from "./pages/Doctors";
import Schedule from "./pages/Schedule";
import Patients from "./pages/Patients";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";          // new
import "./styles/global.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  const handleLogin = ({ role, email }) => {
    setUser({
      name: email ? email.split("@")[0] : "Admin User",
      role,
      email: email || "admin@medicare.ph",
      initials: role.slice(0, 2).toUpperCase(),
    });
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUser(null);
    setPage("dashboard");
  };

  const renderPage = () => {
    switch (page) {
      case "appointments": return <Appointments />;
      case "doctors":      return <Doctors />;
      case "schedule":     return <Schedule />;
      case "patients":     return <Patients />;
      case "reports":      return <Reports />;
      case "settings":     return <Settings />;
      case "profile":      return <Profile user={user} setUser={setUser} />;
      default:             return <Dashboard />;
    }
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar page={page} setPage={setPage} user={user} onLogout={handleLogout} />
      <div style={{ flex: 1, background: "var(--surface)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Navbar page={page} onLogout={handleLogout} />
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;