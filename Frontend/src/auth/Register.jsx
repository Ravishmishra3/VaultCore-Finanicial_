// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/api";

// const Register = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault(); // 🔥 REQUIRED

//     try {
//       await API.post("/auth/register", {
//         username,
//         password,
//         role: "USER",
//       });

//       setMsg("Registration successful. Please login.");
//       setTimeout(() => navigate("/"), 1500);
//     } catch (err) {
//       console.error("Register error:", err.response?.data);
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card p-4 shadow" style={{ width: "380px" }}>
//         <h3 className="text-center mb-3">User Registration</h3>

//         {msg && <div className="alert alert-success">{msg}</div>}

//         <form onSubmit={handleRegister}>
//           <input
//             className="form-control mb-3"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             className="form-control mb-3"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <button type="submit" className="btn btn-success w-100">
//             Register
//           </button>
//         </form>

//         <div className="text-center mt-3">
//           <Link to="/">Back to Login</Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;



import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      await API.post("/auth/register", {
        username,
        password,
        role: "USER",
      });

      setMsg("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      {/* Banking Background */}
      <div className="bank-background">
        <div className="pattern pattern-1"></div>
        <div className="pattern pattern-2"></div>
        <div className="pattern pattern-3"></div>
        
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

      {/* Fixed Position Register Card */}
      <div className="register-card-wrapper">
        <div className="register-card">
          {/* Card Header */}
          <div className="card-header">
            <div className="header-icon">
              <i className="bi bi-person-plus"></i>
            </div>
            <div className="header-text">
              <h2>Create Account</h2>
              <p>Join VaultCore Financial</p>
            </div>
            <div className="security-indicator">
              <span className="secure-badge">
                <i className="bi bi-shield-check"></i>
                SECURE
              </span>
            </div>
          </div>

          {/* Register Form */}
          <div className="card-body">
            {error && (
              <div className="error-message">
                <i className="bi bi-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            {msg && (
              <div className="success-message">
                <i className="bi bi-check-circle"></i>
                <span>{msg}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="register-form">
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
                    placeholder="Choose a username"
                    required
                    disabled={isLoading}
                    minLength={3}
                  />
                  <div className="input-icon">
                    <i className="bi bi-at"></i>
                  </div>
                  <div className="input-hint">
                    Minimum 3 characters
                  </div>
                </div>
              </div>

              <div className="password-fields">
                <div className="input-field">
                  <label htmlFor="password">
                    <i className="bi bi-key-fill"></i>
                    Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      required
                      disabled={isLoading}
                      minLength={6}
                    />
                    <div className="input-icon">
                      <i className="bi bi-lock"></i>
                    </div>
                    <button 
                      type="button" 
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="input-field">
                  <label htmlFor="confirmPassword">
                    <i className="bi bi-key"></i>
                    Confirm Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      required
                      disabled={isLoading}
                    />
                    <div className="input-icon">
                      <i className="bi bi-lock-fill"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className={`strength-fill ${
                      password.length === 0 ? 'empty' :
                      password.length < 6 ? 'weak' :
                      password.length < 10 ? 'medium' : 'strong'
                    }`}
                    style={{ width: `${Math.min(password.length * 10, 100)}%` }}
                  ></div>
                </div>
                <span className="strength-text">
                  {password.length === 0 ? 'Enter password' :
                   password.length < 6 ? 'Weak' :
                   password.length < 10 ? 'Medium' : 'Strong'}
                </span>
              </div>

              <div className="terms-agreement">
                <label className="terms-checkbox">
                  <input type="checkbox" required />
                  <span>I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link></span>
                </label>
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <i className="bi bi-person-plus-fill"></i>
                    Create Account
                  </>
                )}
              </button>

              <div className="divider">
                <span>Already have an account?</span>
              </div>

              <div className="login-link">
                <Link to="/" className="login-button">
                  <i className="bi bi-box-arrow-in-right"></i>
                  Sign In to Existing Account
                </Link>
              </div>

              <div className="help-section">
                <Link to="/help" className="help-button">
                  <i className="bi bi-question-circle"></i>
                  Need Help? Visit Support
                </Link>
              </div>
            </form>

            {/* Benefits Grid */}
            <div className="benefits-grid">
              <div className="benefit">
                <i className="bi bi-shield-check"></i>
                <h4>Secure Banking</h4>
                <p>Bank-grade encryption</p>
              </div>
              <div className="benefit">
                <i className="bi bi-lightning-charge"></i>
                <h4>Instant Setup</h4>
                <p>Get started in minutes</p>
              </div>
              <div className="benefit">
                <i className="bi bi-phone"></i>
                <h4>Mobile Access</h4>
                <p>Bank anywhere, anytime</p>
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
                  256-bit SSL
                </span>
                <span className="badge">
                  <i className="bi bi-award"></i>
                  Award Winning
                </span>
              </div>
              <p className="copyright">
                © 2024 VaultCore Financial. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Styles */}
      <style jsx>{`
        .register-container {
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

        /* Banking Background */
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

        /* Register Card */
        .register-card-wrapper {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 550px;
          z-index: 10;
          padding: 0;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .register-card {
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
          background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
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
          background: #28a745;
          border-radius: 10px;
        }

        /* Messages */
        .error-message {
          background: #fee;
          color: #dc3545;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          border-left: 4px solid #dc3545;
        }

        .success-message {
          background: #d4edda;
          color: #155724;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          border-left: 4px solid #28a745;
        }

        .error-message i {
          font-size: 1.2rem;
          color: #dc3545;
        }

        .success-message i {
          font-size: 1.2rem;
          color: #28a745;
        }

        /* Register Form */
        .register-form {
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
          color: #28a745;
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
          border-color: #28a745;
          background: white;
          box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1);
        }

        .input-hint {
          font-size: 0.8rem;
          color: #6c757d;
          margin-top: 5px;
          margin-left: 10px;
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

        /* Password Fields Grid */
        .password-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        /* Password Strength */
        .password-strength {
          margin: 15px 0 25px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .strength-bar {
          flex: 1;
          height: 6px;
          background: #e1e5eb;
          border-radius: 3px;
          overflow: hidden;
        }

        .strength-fill {
          height: 100%;
          transition: all 0.3s;
        }

        .strength-fill.empty {
          background: #e1e5eb;
          width: 0% !important;
        }

        .strength-fill.weak {
          background: #dc3545;
        }

        .strength-fill.medium {
          background: #ffc107;
        }

        .strength-fill.strong {
          background: #28a745;
        }

        .strength-text {
          font-size: 0.85rem;
          font-weight: 500;
          min-width: 70px;
        }

        /* Terms Agreement */
        .terms-agreement {
          margin: 25px 0 30px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 10px;
          border: 1px solid #e1e5eb;
        }

        .terms-checkbox {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.9rem;
          color: #495057;
          line-height: 1.5;
          cursor: pointer;
        }

        .terms-checkbox input {
          margin-top: 3px;
          width: 18px;
          height: 18px;
          accent-color: #28a745;
        }

        .terms-checkbox a {
          color: #28a745;
          text-decoration: none;
          font-weight: 500;
        }

        .terms-checkbox a:hover {
          text-decoration: underline;
        }

        /* Submit Button */
        .submit-button {
          width: 100%;
          padding: 18px;
          background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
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
          box-shadow: 0 10px 20px rgba(40, 167, 69, 0.3);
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

        /* Login Link */
        .login-link {
          margin-bottom: 20px;
        }

        .login-button {
          display: block;
          width: 100%;
          padding: 16px;
          background: #0d6efd;
          color: white;
          border-radius: 10px;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s;
        }

        .login-button:hover {
          background: #084298;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(13, 110, 253, 0.2);
        }

        /* Help Section */
        .help-section {
          text-align: center;
          margin-top: 20px;
        }

        .help-button {
          color: #6c757d;
          text-decoration: none;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 20px;
          transition: all 0.3s;
        }

        .help-button:hover {
          color: #28a745;
          background: #f8f9fa;
        }

        /* Benefits Grid */
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 40px;
          padding-top: 30px;
          border-top: 1px solid #e1e5eb;
        }

        .benefit {
          text-align: center;
          padding: 20px 15px;
          background: #f8f9fa;
          border-radius: 10px;
          transition: all 0.3s;
        }

        .benefit:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }

        .benefit i {
          font-size: 2rem;
          color: #28a745;
          margin-bottom: 15px;
        }

        .benefit h4 {
          margin: 0 0 8px 0;
          font-size: 0.9rem;
          color: #333;
        }

        .benefit p {
          margin: 0;
          font-size: 0.8rem;
          color: #6c757d;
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
          .register-card-wrapper {
            position: fixed;
            width: 100%;
            right: 0;
          }
          
          .bank-brand {
            display: none;
          }
          
          .password-fields {
            grid-template-columns: 1fr;
            gap: 15px;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 15px;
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
          
          .trust-badges {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;