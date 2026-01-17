// src/auth/Help.jsx
import { Link } from "react-router-dom";

const Help = () => {
  return (
    <div className="help-container">
      {/* Reuse the same background pattern from Login */}
      <div className="bank-background">
        <div className="pattern pattern-1"></div>
        <div className="pattern pattern-2"></div>
        <div className="pattern pattern-3"></div>
        
        <div className="bank-brand">
          <div className="bank-name">
            <h1>VaultCore</h1>
            <p className="bank-tagline">Customer Support</p>
          </div>
          <div className="bank-slogan">
            <i className="bi bi-headset"></i>
            <span>24/7 Customer Assistance</span>
          </div>
        </div>
      </div>

      {/* Help Card */}
      <div className="help-card-wrapper">
        <div className="help-card">
          {/* Card Header */}
          <div className="card-header">
            <div className="header-icon">
              <i className="bi bi-question-circle"></i>
            </div>
            <div className="header-text">
              <h2>Need Help?</h2>
              <p>We're here to assist you</p>
            </div>
            <div className="security-indicator">
              <span className="secure-badge">
                <i className="bi bi-shield-check"></i>
                SUPPORT
              </span>
            </div>
          </div>

          {/* Help Content */}
          <div className="help-content">
            <div className="help-message">
              <div className="message-icon">
                <i className="bi bi-info-circle"></i>
              </div>
              <div className="message-text">
                <h3>Welcome to VaultCore Financial</h3>
                <p className="main-message">
                  If you are new to our platform, please proceed to create an account 
                  by registering. For existing users, kindly login with your credentials 
                  to access your accounts. We're committed to providing you with secure 
                  and seamless banking experience.
                </p>
              </div>
            </div>

            <div className="help-steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>New Users</h4>
                  <p>Register to create your account and access all banking features</p>
                  <Link to="/register" className="step-button">
                    <i className="bi bi-person-plus"></i>
                    Register Now
                  </Link>
                </div>
              </div>

              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Existing Users</h4>
                  <p>Login with your username and password to manage your accounts</p>
                  <Link to="/" className="step-button primary">
                    <i className="bi bi-box-arrow-in-right"></i>
                    Login to Account
                  </Link>
                </div>
              </div>
            </div>

            <div className="additional-help">
              <h4>Still Need Assistance?</h4>
              <div className="contact-options">
                <div className="contact-option">
                  <i className="bi bi-telephone"></i>
                  <div>
                    <strong>Call Us</strong>
                    <p>1-800-VAULT-CORE</p>
                  </div>
                </div>
                <div className="contact-option">
                  <i className="bi bi-chat"></i>
                  <div>
                    <strong>Live Chat</strong>
                    <p>Available 24/7</p>
                  </div>
                </div>
                <div className="contact-option">
                  <i className="bi bi-envelope"></i>
                  <div>
                    <strong>Email</strong>
                    <p>ravishmishra333@Gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="quick-links">
              <h4>Quick Links</h4>
              <div className="links-grid">
                <Link to="/faq" className="quick-link">
                  <i className="bi bi-journal-text"></i>
                  <span>FAQs</span>
                </Link>
                <Link to="/security" className="quick-link">
                  <i className="bi bi-shield-lock"></i>
                  <span>Security Tips</span>
                </Link>
                <Link to="/tutorials" className="quick-link">
                  <i className="bi bi-play-circle"></i>
                  <span>Video Tutorials</span>
                </Link>
                <Link to="#" className="quick-link">
                  <i className="bi bi-geo-alt"></i>
                  <span>Branch Locator</span>
                </Link>
              </div>
            </div> */}
          </div>

          {/* Card Footer */}
          <div className="card-footer">
            <div className="footer-content">
              <div className="trust-badges">
                <span className="badge">
                  <i className="bi bi-clock-history"></i>
                  24/7 Support
                </span>
                <span className="badge">
                  <i className="bi bi-chat-heart"></i>
                  Customer Care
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

      {/* Add CSS */}
      <style jsx>{`
        .help-container {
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

        /* Banking Background - Same as Login */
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

        /* Help Card */
        .help-card-wrapper {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 600px;
          z-index: 10;
          padding: 0;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .help-card {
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
          background: linear-gradient(135deg, #4dabf7 0%, #0d6efd 100%);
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

        /* Help Content */
        .help-content {
          padding: 40px;
          flex: 1;
          overflow-y: auto;
        }

        .help-content::-webkit-scrollbar {
          width: 4px;
        }

        .help-content::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .help-content::-webkit-scrollbar-thumb {
          background: #0d6efd;
          border-radius: 10px;
        }

        /* Help Message */
        .help-message {
          background: #f0f8ff;
          border-radius: 15px;
          padding: 30px;
          margin-bottom: 40px;
          border-left: 5px solid #0d6efd;
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }

        .message-icon {
          background: #0d6efd;
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .message-text h3 {
          margin: 0 0 15px 0;
          color: #1a365d;
          font-size: 1.4rem;
        }

        .main-message {
          color: #4a5568;
          line-height: 1.6;
          font-size: 1.05rem;
          margin: 0;
        }

        /* Help Steps */
        .help-steps {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
          margin-bottom: 40px;
        }

        .step {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 15px;
          padding: 25px;
          transition: all 0.3s;
        }

        .step:hover {
          border-color: #0d6efd;
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(13, 110, 253, 0.1);
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: #0d6efd;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.2rem;
          margin-bottom: 15px;
        }

        .step-content h4 {
          margin: 0 0 10px 0;
          color: #2d3748;
          font-size: 1.2rem;
        }

        .step-content p {
          color: #718096;
          margin-bottom: 20px;
          line-height: 1.5;
          font-size: 0.95rem;
        }

        .step-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: #e2e8f0;
          color: #4a5568;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          font-size: 0.9rem;
        }

        .step-button.primary {
          background: #0d6efd;
          color: white;
        }

        .step-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .step-button.primary:hover {
          background: #084298;
        }

        /* Additional Help */
        .additional-help {
          background: #f8f9fa;
          border-radius: 15px;
          padding: 30px;
          margin-bottom: 40px;
        }

        .additional-help h4 {
          margin: 0 0 25px 0;
          color: #2d3748;
          font-size: 1.3rem;
          text-align: center;
        }

        .contact-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .contact-option {
          text-align: center;
          padding: 20px;
          background: white;
          border-radius: 10px;
          transition: transform 0.3s;
        }

        .contact-option:hover {
          transform: translateY(-5px);
        }

        .contact-option i {
          font-size: 2rem;
          color: #0d6efd;
          margin-bottom: 10px;
        }

        .contact-option strong {
          display: block;
          color: #2d3748;
          margin-bottom: 5px;
          font-size: 0.95rem;
        }

        .contact-option p {
          color: #718096;
          margin: 0;
          font-size: 0.85rem;
        }

        /* Quick Links */
        .quick-links {
          margin-bottom: 30px;
        }

        .quick-links h4 {
          margin: 0 0 20px 0;
          color: #2d3748;
          font-size: 1.3rem;
        }

        .links-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .quick-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
          text-decoration: none;
          color: #4a5568;
          transition: all 0.3s;
        }

        .quick-link:hover {
          background: #0d6efd;
          color: white;
          transform: translateX(5px);
        }

        .quick-link i {
          font-size: 1.2rem;
        }

        .quick-link span {
          font-weight: 500;
          font-size: 0.9rem;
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
          .help-card-wrapper {
            position: fixed;
            width: 100%;
            right: 0;
          }
          
          .bank-brand {
            display: none;
          }
          
          .help-steps {
            grid-template-columns: 1fr;
          }
          
          .contact-options {
            grid-template-columns: 1fr;
          }
          
          .links-grid {
            grid-template-columns: 1fr;
          }
          
          .card-header {
            padding: 30px 20px 15px;
          }
          
          .help-content {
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
          
          .help-message {
            flex-direction: column;
            align-items: center;
            text-align: center;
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

export default Help;