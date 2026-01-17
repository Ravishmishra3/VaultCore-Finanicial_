
// src/auth/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { setToken } from "../utils/jwtUtils";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await API.post("/auth/login", { username, password });
      setToken(res.data);

      let role = "";

      try {
        await API.get("/account/my");
        role = "USER";
      } catch {
        const debug = await API.get("/account/debug");
        role = debug.data.includes("ADMIN") ? "ADMIN" : "USER";
      }

      navigate(role === "ADMIN" ? "/admin" : "/user");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Simplified Banking Background */}
      <div className="bank-background">
        {/* Abstract Pattern */}
        <div className="pattern pattern-1"></div>
        <div className="pattern pattern-2"></div>
        <div className="pattern pattern-3"></div>
        
        {/* Bank Name Overlay */}
        <div className="bank-brand">
          <div className="bank-name">
            <h1>VaultCore</h1>
            <p className="bank-tagline">Secure Digital Banking</p>
          </div>
          <div className="bank-slogan">
            <i className="bi bi-shield-lock"></i>
            <span>Trusted by millions worldwide</span>
          </div>
        </div>
      </div>

      {/* Fixed Position Login Card */}
      <div className="login-card-wrapper">
        <div className="login-card">
          {/* Card Header */}
          <div className="card-header">
            <div className="header-icon">
              <i className="bi bi-bank2"></i>
            </div>
            <div className="header-text">
              <h2>Welcome Back</h2>
              <p>Sign in to your account</p>
            </div>
            <div className="security-indicator">
              <span className="secure-badge">
                <i className="bi bi-lock-fill"></i>
                SECURE
              </span>
            </div>
          </div>

          {/* Login Form */}
          <div className="card-body">
            {error && (
              <div className="error-message">
                <i className="bi bi-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="login-form">
              <div className="input-field">
                <label htmlFor="username">
                  <i className="bi bi-person-fill"></i>
                  Username
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    required
                    disabled={isLoading}
                  />
                  <div className="input-icon">
                    <i className="bi bi-person"></i>
                  </div>
                </div>
              </div>

              <div className="input-field">
                <label htmlFor="password">
                  <i className="bi bi-key-fill"></i>
                  Password
                </label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    disabled={isLoading}
                  />
                  <div className="input-icon">
                    <i className="bi bi-lock"></i>
                  </div>
                  <button 
                    type="button" 
                    className="toggle-password"
                    onClick={(e) => {
                      const input = e.target.closest('.input-wrapper').querySelector('input');
                      input.type = input.type === 'password' ? 'text' : 'password';
                      e.target.classList.toggle('bi-eye');
                      e.target.classList.toggle('bi-eye-slash');
                    }}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
              </div>

              <div className="form-actions">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                {/* <Link to="/forgot-password" className="forgot-password">
                  Forgot Password?
                </Link> */}
                <Link to="/help" className="forgot-password">
                  <i className="bi bi-question-circle"></i>
                  Help
                </Link>
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    <i className="bi bi-arrow-right-short"></i>
                    Sign In
                  </>
                )}
              </button>

              <div className="divider">
                <span>or</span>
              </div>

              <div className="alternative-auth">
                <button type="button" className="auth-method">
                  <i className="bi bi-fingerprint"></i>
                  <span>Use Biometrics</span>
                </button>
                <button type="button" className="auth-method">
                  <i className="bi bi-qr-code"></i>
                  <span>QR Code Login</span>
                </button>
              </div>

              <div className="register-link">
                <span>Don't have an account?</span>
                <Link to="/register" className="register-button">
                  <i className="bi bi-plus-circle"></i>
                  Register For Account
                </Link>
              </div>
            </form>

            {/* Quick Features */}
            <div className="features-grid">
              <div className="feature">
                <i className="bi bi-shield-check"></i>
                <span>Bank-Grade Security</span>
              </div>
              <div className="feature">
                <i className="bi bi-lightning-charge"></i>
                <span>Instant Access</span>
              </div>
              <div className="feature">
                <i className="bi bi-headset"></i>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="card-footer">
            <div className="footer-content">
              <div className="trust-badges">
                <span className="badge">
                  <i className="bi bi-patch-check"></i>
                  FDIC Insured
                </span>
                <span className="badge">
                  <i className="bi bi-encryption"></i>
                  Encrypted
                </span>
                <span className="badge">
                  <i className="bi bi-shield-shaded"></i>
                  Protected
                </span>
              </div>
              <p className="copyright">
                © 2024 VaultCore Financial. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS */}
      <style jsx>{`
        .login-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          margin: 0;
          padding: 0;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Banking Background - No Scroll */
        .bank-background {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, 
            #0c1e3e 0%, 
            #1a3b6d 25%, 
            #0d6efd 50%, 
            #1a3b6d 75%, 
            #0c1e3e 100%
          );
          z-index: 1;
        }

        .pattern {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
        }

        .pattern-1 {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, #ffffff 0%, transparent 70%);
          top: -200px;
          right: -200px;
        }

        .pattern-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, #0d6efd 0%, transparent 70%);
          bottom: -150px;
          left: -150px;
        }

        .pattern-3 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #4dabf7 0%, transparent 70%);
          top: 40%;
          left: 20%;
        }

        .bank-brand {
          position: absolute;
          bottom: 40px;
          left: 40px;
          color: white;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .bank-name h1 {
          font-size: 3rem;
          font-weight: 800;
          margin: 0 0 10px 0;
          background: linear-gradient(to right, #ffffff, #4dabf7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .bank-tagline {
          font-size: 1.2rem;
          opacity: 0.9;
          margin: 0;
          font-weight: 300;
          letter-spacing: 1px;
        }

        .bank-slogan {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 20px;
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .bank-slogan i {
          font-size: 1.2rem;
          color: #4dabf7;
        }

        /* Login Card - Fixed Position */
        .login-card-wrapper {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 500px;
          z-index: 10;
          padding: 0;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          box-shadow: -20px 0 40px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* Card Header */
        .card-header {
          padding: 40px 40px 20px;
          background: linear-gradient(135deg, #0d6efd 0%, #084298 100%);
          color: white;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .header-icon {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
        }

        .header-text {
          flex: 1;
        }

        .header-text h2 {
          margin: 0 0 5px 0;
          font-size: 1.8rem;
          font-weight: 700;
        }

        .header-text p {
          margin: 0;
          opacity: 0.9;
          font-size: 0.95rem;
        }

        .secure-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Card Body */
        .card-body {
          padding: 40px;
          flex: 1;
          overflow-y: auto;
        }

        .card-body::-webkit-scrollbar {
          width: 4px;
        }

        .card-body::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .card-body::-webkit-scrollbar-thumb {
          background: #0d6efd;
          border-radius: 10px;
        }

        .error-message {
          background: #fee;
          color: #c00;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          border-left: 4px solid #c00;
        }

        .error-message i {
          font-size: 1.2rem;
        }

        /* Login Form */
        .login-form {
          margin-bottom: 40px;
        }

        .input-field {
          margin-bottom: 25px;
        }

        .input-field label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          font-weight: 600;
          color: #333;
          font-size: 0.9rem;
        }

        .input-field label i {
          color: #0d6efd;
        }

        .input-wrapper {
          position: relative;
        }

        .input-wrapper input {
          width: 100%;
          padding: 16px 50px 16px 50px;
          border: 2px solid #e1e5eb;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s;
          background: #f8f9fa;
        }

        .input-wrapper input:focus {
          outline: none;
          border-color: #0d6efd;
          background: white;
          box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.1);
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #6c757d;
          font-size: 1.1rem;
        }

        .toggle-password {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #6c757d;
          cursor: pointer;
          font-size: 1.1rem;
          padding: 0;
        }

        /* Form Actions */
        .form-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: #666;
          cursor: pointer;
        }

        .remember-me input {
          width: 16px;
          height: 16px;
          accent-color: #0d6efd;
        }

        .forgot-password {
          color: #0d6efd;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .forgot-password:hover {
          text-decoration: underline;
        }

        /* Submit Button */
        .submit-button {
          width: 100%;
          padding: 18px;
          background: linear-gradient(135deg, #0d6efd 0%, #084298 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s;
          margin-bottom: 25px;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(13, 110, 253, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Divider */
        .divider {
          text-align: center;
          position: relative;
          margin: 25px 0;
          color: #999;
          font-size: 0.9rem;
        }

        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #e1e5eb;
        }

        .divider span {
          background: white;
          padding: 0 15px;
          position: relative;
        }

        /* Alternative Authentication */
        .alternative-auth {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 30px;
        }

        .auth-method {
          padding: 14px;
          background: #f8f9fa;
          border: 2px solid #e1e5eb;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 500;
          color: #495057;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .auth-method:hover {
          border-color: #0d6efd;
          background: white;
          color: #0d6efd;
        }

        .auth-method i {
          font-size: 1.1rem;
        }

        /* Register Link */
        .register-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          border-top: 1px solid #e1e5eb;
        }

        .register-link span {
          color: #666;
          font-size: 0.9rem;
        }

        .register-button {
          background: #28a745;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .register-button:hover {
          background: #218838;
          transform: translateY(-2px);
        }

        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 30px;
        }

        .feature {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #495057;
        }

        .feature i {
          font-size: 1.2rem;
          color: #0d6efd;
        }

        /* Card Footer */
        .card-footer {
          background: #f8f9fa;
          padding: 25px 40px;
          border-top: 1px solid #e1e5eb;
        }

        .trust-badges {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }

        .badge {
          background: white;
          padding: 8px 15px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 500;
          color: #495057;
          display: flex;
          align-items: center;
          gap: 6px;
          border: 1px solid #e1e5eb;
        }

        .badge i {
          color: #28a745;
        }

        .copyright {
          text-align: center;
          color: #6c757d;
          font-size: 0.75rem;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .login-card-wrapper {
            position: fixed;
            width: 100%;
            right: 0;
          }
          
          .bank-brand {
            display: none;
          }
          
          .alternative-auth {
            grid-template-columns: 1fr;
          }
          
          .card-header {
            padding: 30px 20px 15px;
          }
          
          .card-body {
            padding: 30px 20px;
          }
          
          .card-footer {
            padding: 20px;
          }
        }

        @media (max-width: 480px) {
          .header-icon {
            display: none;
          }
          
          .secure-badge {
            display: none;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .trust-badges {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Login; 