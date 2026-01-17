



import { NavLink, useNavigate } from "react-router-dom";
import { removeToken } from "../utils/jwtUtils";

const Sidebar = ({ links }) => {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/");
  };

  return (
    <div className="col-2 bg-dark text-white vh-100 d-flex flex-column p-3">

      {/* 🔷 PROJECT NAME */}
      <h4 className="text-center fw-bold text-warning mb-4 border-bottom pb-2">
        VaultCore
      </h4>
      <small className="text-center text-muted mb-3">
        Secure Digital Banking
      </small>


      {/* 🔷 MENU LINKS */}
      <ul className="nav flex-column flex-grow-1">
        {links.map((link, index) => (
          <li key={index} className="nav-item mb-2">
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `nav-link text-white ${
                  isActive ? "bg-primary rounded" : ""
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* 🔷 LOGOUT */}
      <button
        className="btn btn-outline-light mt-auto"
        onClick={logout}
      >
        🚪 Logout
      </button>
    </div>
  );
};

export default Sidebar;




// import { NavLink, useNavigate } from "react-router-dom";
// import { removeToken } from "../utils/jwtUtils";
// import { useState } from "react";

// const Sidebar = ({ links, userRole = "USER" }) => {
//   const navigate = useNavigate();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const logout = () => {
//     removeToken();
//     navigate("/");
//   };

//   const toggleDropdown = (index) => {
//     setActiveDropdown(activeDropdown === index ? null : index);
//   };

//   return (
//     <div className={`sidebar-container ${isCollapsed ? "collapsed" : ""}`}>
//       {/* Sidebar */}
//       <div className="sidebar">
//         {/* Logo Section */}
//         <div className="sidebar-header">
//           <div className="logo-section">
//             <div className="logo-icon">
//               <i className="bi bi-safe2"></i>
//             </div>
//             {!isCollapsed && (
//               <div className="logo-text">
//                 <h3>VaultCore</h3>
//                 <p className="tagline">Secure Banking</p>
//               </div>
//             )}
//           </div>
//           <button 
//             className="collapse-toggle"
//             onClick={() => setIsCollapsed(!isCollapsed)}
//           >
//             <i className={`bi bi-chevron-${isCollapsed ? "right" : "left"}`}></i>
//           </button>
//         </div>

//         {/* User Profile */}
//         {!isCollapsed && (
//           <div className="user-profile">
//             <div className="avatar">
//               <i className="bi bi-person-circle"></i>
//             </div>
//             <div className="user-info">
//               <h4>Welcome Back</h4>
//               <p className="user-role">{userRole === "ADMIN" ? "Administrator" : "Customer"}</p>
//               <div className="user-status">
//                 <span className="status-dot active"></span>
//                 <span className="status-text">Online</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Navigation */}
//         <nav className="sidebar-nav">
//           <div className="nav-section">
//             <div className="section-label">MAIN MENU</div>
//             <ul className="nav-list">
//               {links.map((link, index) => {
//                 if (link.submenu) {
//                   return (
//                     <li key={index} className="nav-item">
//                       <div 
//                         className={`nav-link dropdown-toggle ${activeDropdown === index ? "active" : ""}`}
//                         onClick={() => toggleDropdown(index)}
//                       >
//                         <div className="link-content">
//                           <span className="nav-icon">
//                             <i className={`bi bi-${link.icon}`}></i>
//                           </span>
//                           {!isCollapsed && (
//                             <span className="nav-text">{link.label}</span>
//                           )}
//                         </div>
//                         {!isCollapsed && (
//                           <i className={`bi bi-chevron-${activeDropdown === index ? "up" : "down"}`}></i>
//                         )}
//                       </div>
//                       {activeDropdown === index && !isCollapsed && (
//                         <ul className="submenu">
//                           {link.submenu.map((subItem, subIndex) => (
//                             <li key={subIndex} className="submenu-item">
//                               <NavLink
//                                 to={subItem.to}
//                                 className={({ isActive }) =>
//                                   `submenu-link ${isActive ? "active" : ""}`
//                                 }
//                               >
//                                 <i className={`bi bi-${subItem.icon}`}></i>
//                                 <span>{subItem.label}</span>
//                               </NavLink>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </li>
//                   );
//                 }
                
//                 return (
//                   <li key={index} className="nav-item">
//                     <NavLink
//                       to={link.to}
//                       className={({ isActive }) =>
//                         `nav-link ${isActive ? "active" : ""}`
//                       }
//                     >
//                       <div className="link-content">
//                         <span className="nav-icon">
//                           <i className={`bi bi-${link.icon}`}></i>
//                         </span>
//                         {!isCollapsed && (
//                           <span className="nav-text">{link.label}</span>
//                         )}
//                       </div>
//                       {link.badge && !isCollapsed && (
//                         <span className="nav-badge">{link.badge}</span>
//                       )}
//                     </NavLink>
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>

//           {/* Quick Actions */}
//           {!isCollapsed && (
//             <div className="nav-section">
//               <div className="section-label">QUICK ACTIONS</div>
//               <div className="quick-actions">
//                 <button className="quick-action">
//                   <i className="bi bi-lightning"></i>
//                   <span>Fast Transfer</span>
//                 </button>
//                 <button className="quick-action">
//                   <i className="bi bi-qr-code"></i>
//                   <span>Pay with QR</span>
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Account Summary (Collapsed View) */}
//           {isCollapsed && (
//             <div className="collapsed-summary">
//               <div className="summary-item">
//                 <i className="bi bi-wallet2"></i>
//                 <div className="tooltip">Accounts</div>
//               </div>
//               <div className="summary-item">
//                 <i className="bi bi-graph-up"></i>
//                 <div className="tooltip">Analytics</div>
//               </div>
//               <div className="summary-item">
//                 <i className="bi bi-bell"></i>
//                 <div className="tooltip">Notifications</div>
//               </div>
//             </div>
//           )}
//         </nav>

//         {/* Footer */}
//         <div className="sidebar-footer">
//           {!isCollapsed && (
//             <>
//               <div className="security-status">
//                 <i className="bi bi-shield-check"></i>
//                 <span>Protected Session</span>
//               </div>
//               <div className="session-time">
//                 <i className="bi bi-clock"></i>
//                 <span>Active 5m ago</span>
//               </div>
//             </>
//           )}
          
//           <button className="logout-btn" onClick={logout}>
//             <i className="bi bi-box-arrow-right"></i>
//             {!isCollapsed && <span>Logout</span>}
//           </button>
//         </div>
//       </div>

//       {/* CSS Styles */}
//       <style jsx>{`
//         .sidebar-container {
//           position: fixed;
//           left: 0;
//           top: 0;
//           bottom: 0;
//           z-index: 1000;
//           transition: all 0.3s ease;
//         }

//         .sidebar-container.collapsed {
//           width: 70px;
//         }

//         .sidebar {
//           width: 280px;
//           height: 100vh;
//           background: linear-gradient(180deg, #0c1e3e 0%, #1a365d 100%);
//           border-right: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex;
//           flex-direction: column;
//           overflow: hidden;
//           position: relative;
//           transition: all 0.3s ease;
//           box-shadow: 2px 0 20px rgba(0, 0, 0, 0.3);
//         }

//         .sidebar-container.collapsed .sidebar {
//           width: 70px;
//         }

//         /* Header */
//         .sidebar-header {
//           padding: 25px 20px 20px;
//           border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .logo-section {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//         }

//         .logo-icon {
//           width: 40px;
//           height: 40px;
//           background: linear-gradient(135deg, #0d6efd 0%, #4dabf7 100%);
//           border-radius: 12px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.5rem;
//           color: white;
//           flex-shrink: 0;
//         }

//         .logo-text h3 {
//           margin: 0;
//           font-size: 1.4rem;
//           font-weight: 700;
//           background: linear-gradient(to right, #ffffff, #4dabf7);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .tagline {
//           margin: 0;
//           font-size: 0.75rem;
//           color: #a0b3d1;
//           letter-spacing: 0.5px;
//         }

//         .collapse-toggle {
//           background: rgba(255, 255, 255, 0.1);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 8px;
//           width: 32px;
//           height: 32px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           cursor: pointer;
//           transition: all 0.3s;
//         }

//         .collapse-toggle:hover {
//           background: rgba(255, 255, 255, 0.2);
//           transform: rotate(-90deg);
//         }

//         /* User Profile */
//         .user-profile {
//           padding: 20px;
//           border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex;
//           align-items: center;
//           gap: 15px;
//         }

//         .avatar {
//           width: 50px;
//           height: 50px;
//           background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.8rem;
//           color: white;
//           flex-shrink: 0;
//         }

//         .user-info {
//           flex: 1;
//         }

//         .user-info h4 {
//           margin: 0 0 5px 0;
//           font-size: 1rem;
//           color: white;
//           font-weight: 600;
//         }

//         .user-role {
//           margin: 0 0 8px 0;
//           font-size: 0.85rem;
//           color: #4dabf7;
//           font-weight: 500;
//         }

//         .user-status {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//         }

//         .status-dot {
//           width: 8px;
//           height: 8px;
//           border-radius: 50%;
//         }

//         .status-dot.active {
//           background: #28a745;
//           box-shadow: 0 0 10px #28a745;
//         }

//         .status-text {
//           font-size: 0.75rem;
//           color: #a0b3d1;
//         }

//         /* Navigation */
//         .sidebar-nav {
//           flex: 1;
//           overflow-y: auto;
//           padding: 20px 0;
//         }

//         .sidebar-nav::-webkit-scrollbar {
//           width: 4px;
//         }

//         .sidebar-nav::-webkit-scrollbar-track {
//           background: rgba(255, 255, 255, 0.05);
//         }

//         .sidebar-nav::-webkit-scrollbar-thumb {
//           background: #0d6efd;
//           border-radius: 10px;
//         }

//         .nav-section {
//           margin-bottom: 25px;
//         }

//         .section-label {
//           padding: 0 20px 10px;
//           font-size: 0.7rem;
//           color: #6c8bc7;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           font-weight: 600;
//         }

//         .nav-list {
//           list-style: none;
//           padding: 0;
//           margin: 0;
//         }

//         .nav-item {
//           margin-bottom: 5px;
//         }

//         .nav-link {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 12px 20px;
//           color: #c2d1e8;
//           text-decoration: none;
//           transition: all 0.3s;
//           cursor: pointer;
//         }

//         .nav-link:hover {
//           background: rgba(255, 255, 255, 0.05);
//           color: white;
//           padding-left: 25px;
//         }

//         .nav-link.active {
//           background: linear-gradient(90deg, rgba(13, 110, 253, 0.2) 0%, transparent 100%);
//           color: white;
//           border-left: 4px solid #0d6efd;
//         }

//         .link-content {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//         }

//         .nav-icon {
//           width: 20px;
//           text-align: center;
//           font-size: 1.1rem;
//         }

//         .nav-text {
//           font-size: 0.9rem;
//           font-weight: 500;
//         }

//         .nav-badge {
//           background: #dc3545;
//           color: white;
//           font-size: 0.7rem;
//           padding: 2px 8px;
//           border-radius: 10px;
//           font-weight: 600;
//         }

//         /* Submenu */
//         .submenu {
//           list-style: none;
//           padding: 0;
//           margin: 0;
//           background: rgba(0, 0, 0, 0.2);
//         }

//         .submenu-item {
//           margin: 0;
//         }

//         .submenu-link {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           padding: 10px 20px 10px 60px;
//           color: #a0b3d1;
//           text-decoration: none;
//           font-size: 0.85rem;
//           transition: all 0.3s;
//         }

//         .submenu-link:hover {
//           background: rgba(255, 255, 255, 0.05);
//           color: white;
//           padding-left: 65px;
//         }

//         .submenu-link.active {
//           color: #0d6efd;
//           font-weight: 500;
//         }

//         /* Quick Actions */
//         .quick-actions {
//           padding: 0 20px;
//           display: flex;
//           flex-direction: column;
//           gap: 10px;
//         }

//         .quick-action {
//           background: rgba(13, 110, 253, 0.1);
//           border: 1px solid rgba(13, 110, 253, 0.3);
//           border-radius: 8px;
//           padding: 12px;
//           color: #4dabf7;
//           font-size: 0.85rem;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           cursor: pointer;
//           transition: all 0.3s;
//         }

//         .quick-action:hover {
//           background: rgba(13, 110, 253, 0.2);
//           transform: translateX(5px);
//         }

//         /* Collapsed Summary */
//         .collapsed-summary {
//           padding: 20px 0;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 15px;
//         }

//         .summary-item {
//           position: relative;
//           width: 40px;
//           height: 40px;
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 10px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           font-size: 1.2rem;
//           cursor: pointer;
//           transition: all 0.3s;
//         }

//         .summary-item:hover {
//           background: rgba(13, 110, 253, 0.3);
//           transform: scale(1.1);
//         }

//         .summary-item:hover .tooltip {
//           opacity: 1;
//           visibility: visible;
//           transform: translateY(0);
//         }

//         .tooltip {
//           position: absolute;
//           left: 50px;
//           top: 50%;
//           transform: translateY(-50%);
//           background: #1a365d;
//           color: white;
//           padding: 8px 15px;
//           border-radius: 6px;
//           font-size: 0.8rem;
//           white-space: nowrap;
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s;
//           z-index: 1000;
//           box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
//         }

//         .tooltip::before {
//           content: '';
//           position: absolute;
//           left: -6px;
//           top: 50%;
//           transform: translateY(-50%);
//           border-right: 6px solid #1a365d;
//           border-top: 6px solid transparent;
//           border-bottom: 6px solid transparent;
//         }

//         /* Footer */
//         .sidebar-footer {
//           padding: 20px;
//           border-top: 1px solid rgba(255, 255, 255, 0.1);
//           display: flex;
//           flex-direction: column;
//           gap: 15px;
//         }

//         .security-status,
//         .session-time {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           font-size: 0.8rem;
//           color: #a0b3d1;
//         }

//         .security-status i {
//           color: #28a745;
//         }

//         .session-time i {
//           color: #ffc107;
//         }

//         .logout-btn {
//           background: rgba(220, 53, 69, 0.1);
//           border: 1px solid rgba(220, 53, 69, 0.3);
//           border-radius: 8px;
//           padding: 12px;
//           color: #ff6b7d;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           cursor: pointer;
//           transition: all 0.3s;
//           font-weight: 500;
//         }

//         .logout-btn:hover {
//           background: rgba(220, 53, 69, 0.2);
//           transform: translateY(-2px);
//           color: #ff4757;
//         }

//         /* Responsive */
//         @media (max-width: 768px) {
//           .sidebar-container {
//             transform: translateX(-100%);
//           }
          
//           .sidebar-container.collapsed {
//             transform: translateX(0);
//             width: 70px;
//           }
          
//           .sidebar-container:not(.collapsed) {
//             transform: translateX(0);
//             width: 280px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Sidebar;