
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Activity,
  Shield,
  Fingerprint,
  ArrowRight
} from "lucide-react";
import "./style.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Temporary frontend demonstration authentication.
    // Replace this with the backend authentication API.
    if (
      email.trim().toLowerCase() === "admin@threatvision.com" &&
      password === "Admin@123"
    ) {
      if (rememberMe) {
        localStorage.setItem("threatvisionAdmin", "true");
      } else {
        sessionStorage.setItem("threatvisionAdmin", "true");
      }

      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-background-glow"></div>

      <div className="login-container">

        <div className="login-brand">
          <div className="brand-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h1>ThreatVision</h1>
            <p>CYBERSECURITY OPERATIONS CENTER</p>
          </div>
        </div>

        <div className="login-content">

          <div className="login-visual">

            <div className="visual-status">
              <span className="status-dot"></span>
              SECURITY SYSTEM ACTIVE
            </div>

            <div className="visual-shield">
              <Shield size={100} strokeWidth={1.2} />
              <Fingerprint className="fingerprint-icon" size={42} />
            </div>

            <h2>Advanced Security Intelligence</h2>

            <p>
              Monitor threats, detect vulnerabilities and
              protect your organization's digital infrastructure.
            </p>

            <div className="visual-stats">

              <div>
                <Activity size={20} />
                <span>Real-time Monitoring</span>
              </div>

              <div>
                <ShieldCheck size={20} />
                <span>Threat Protection</span>
              </div>

            </div>

          </div>

          <div className="login-form-section">

            <div className="login-heading">
              <span>ADMINISTRATOR ACCESS</span>
              <h2>Welcome Back</h2>
              <p>Sign in to access your security dashboard.</p>
            </div>

            <form onSubmit={handleLogin}>

              <label>Admin Email</label>

              <div className="login-input">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="admin@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <label>Password</label>

              <div className="login-input">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <div className="login-options">

                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => setError("Please contact your security administrator to reset your password.")}
                >
                  Forgot Password?
                </button>

              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button type="submit" className="login-button">
                Sign In to Dashboard
                <ArrowRight size={19} />
              </button>

            </form>

            <div className="login-security-note">
              <ShieldCheck size={17} />
              <span>Secure Administrator Authentication</span>
            </div>

          </div>

        </div>

        <div className="login-footer">
          © 2026 ThreatVision. All rights reserved.
          <span>SECURE SOC PLATFORM</span>
        </div>

      </div>
    </div>
  );
}

export default Login;
