import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const roles = ["Admin", "Doctor", "Nurse", "Reception"];

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin({ role, email });
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-icon">🏥</div>
          <div>
            <h1 className="login-brand-name">MediCare</h1>
            <p className="login-brand-sub">Hospital Management System</p>
          </div>
        </div>

        <h2 className="login-title">Welcome back</h2>
        <p className="login-sub">Sign in to your account to continue</p>

        <div className="login-role-row">
          {roles.map((r) => (
            <button
              key={r}
              className={`role-btn ${role === r ? "active" : ""}`}
              onClick={() => setRole(r)}
              type="button"
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleLogin}>
          <div className="field-wrap">
            <div className="field-label">Email Address</div>
            <input
              className="field-input"
              type="email"
              placeholder="admin@medicare.ph"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field-wrap">
            <div className="field-label">Password</div>
            <input
              className="field-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="login-btn" type="submit">
            Sign in to Dashboard
          </button>
        </form>

        <p className="login-footer">
          MediCare Hospital System v2.0 &nbsp;·&nbsp; Philippine General
        </p>
      </div>
    </div>
  );
}

export default Login;
