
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
  ArrowRight,
  UserPlus
} from "lucide-react";
import "./style.css";

const ADMIN_KEY = "threatvision_admin_account";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(
    !localStorage.getItem(ADMIN_KEY)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const savedAccount = localStorage.getItem(ADMIN_KEY);

    if (isRegister) {
      if (savedAccount) {
        setError("An administrator account already exists.");
        setIsRegister(false);
        return;
      }

      if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      const account = {
        email: cleanEmail,
        password: password
      };

      localStorage.setItem(ADMIN_KEY, JSON.stringify(account));

      setError("Account created successfully. Please sign in.");
      setPassword("");
      setIsRegister(false);
      return;
    }

    if (!savedAccount) {
      setError("No administrator account found. Please create an account.");
      setIsRegister(true);
      return;
    }

    try {
      const account = JSON.parse(savedAccount);

      if (
        account.email === cleanEmail &&
        account.password === password
      ) {
        const storage = rememberMe ? localStorage : sessionStorage;

        storage.setItem("threatvisionAdmin", "true");
        navigate("/dashboard");
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError("Unable to verify account. Please create a new account.");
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
                <span>Security Monitoring</span>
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

              <h2>
                {isRegister ? "Create Admin Account" : "Welcome Back"}
              </h2>

              <p>
                {isRegister
                  ? "Register your administrator account to continue."
                  : "Sign in to access your security dashboard."}
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Admin Email</label>

              <div className="login-input">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="admin@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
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
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>

              {!isRegister && (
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
                    onClick={() =>
                      setError("Account recovery is not available without a backend.")
                    }
                  >
                    Forgot Password?
                  </button>

                </div>
              )}

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button type="submit" className="login-button">
                {isRegister ? "Create Account" : "Sign In to Dashboard"}
                {isRegister
                  ? <UserPlus size={19} />
                  : <ArrowRight size={19} />}
              </button>

            </form>

            <div className="login-security-note">
              <ShieldCheck size={17} />
              <span>Frontend Local Authentication</span>
            </div>

            {!localStorage.getItem(ADMIN_KEY) && !isRegister && (
              <p>
                No account yet?{" "}
                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => {
                    setIsRegister(true);
                    setError("");
                  }}
                >
                  Create Account
                </button>
              </p>
            )}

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
