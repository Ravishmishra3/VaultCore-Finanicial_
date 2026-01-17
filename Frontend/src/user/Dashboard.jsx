



// // src/user/Dashboard.jsx
// import { useEffect, useState } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import API from "../services/api";
// import Sidebar from "../layout/Sidebar";

// // USER PAGES
// import MyAccount from "./MyAccount";
// import Transfer from "./Transfer";
// import Transactions from "./Transactions";
// import Portfolio from "./Portfolio";
// import Trade from "./Trade";
// import CreditMoney from "./CreditMoney";
// import DebitMoney from "./DebitMoney";

// const Dashboard = () => {
//   const [account, setAccount] = useState(null);
//   const [waiting, setWaiting] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     API.get("/account/my")
//       .then((res) => {
//         setAccount(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setWaiting(true);
//         setLoading(false);
//       });
//   }, []);

//   /* 🔄 Loading Screen */
//   if (loading) {
//     return (
//       <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
//         <div className="text-center">
//           <div className="spinner-border text-primary mb-3" />
//           <h5 className="fw-semibold">Loading your dashboard...</h5>
//         </div>
//       </div>
//     );
//   }

//   /* ⏳ Waiting for Admin Approval */
//   if (waiting) {
//     return (
//       <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
//         <div
//           className="card shadow border-0 p-4 text-center"
//           style={{ maxWidth: "420px", borderRadius: "14px" }}
//         >
//           <h4 className="fw-bold text-warning mb-2">
//             Account Pending Approval
//           </h4>
//           <p className="text-muted mb-1">
//             Your account has not been created yet.
//           </p>
//           <p className="text-muted">
//             Please wait for admin approval (24–36 hours).
//           </p>
//         </div>
//       </div>
//     );
//   }

//   /* ✅ USER DASHBOARD */
//   return (
//     <div className="container-fluid vh-100 bg-light">
//       <div className="row h-100">
//         {/* Sidebar */}
//         <Sidebar
//           links={[
//             { to: "/user/account", label: "My Account" },
//             { to: "/user/transfer", label: "Transfer" },
//             { to: "/user/credit", label: "Credit Money" },
//             { to: "/user/debit", label: "Debit Money" },
//             { to: "/user/transactions", label: "Transactions" },
//             { to: "/user/portfolio", label: "Portfolio" },
//             { to: "/user/trade", label: "Trade" },
//           ]}
//           projectName="VaultCore"
//           showLogout={true}
//         />

//         {/* Main Content */}
//         <div className="col p-4 overflow-auto">
//           {/* Page Container */}
//           <div
//             className="card shadow-sm border-0"
//             style={{ borderRadius: "16px", minHeight: "100%" }}
//           >
//             <div className="card-body p-4">
//               <Routes>
//                 <Route path="/" element={<Navigate to="account" />} />
//                 <Route
//                   path="account"
//                   element={<MyAccount account={account} />}
//                 />
//                 <Route path="transfer" element={<Transfer />} />
//                 <Route
//                   path="credit"
//                   element={<CreditMoney account={account} />}
//                 />
//                 <Route
//                   path="debit"
//                   element={<DebitMoney account={account} />}
//                 />
//                 <Route path="transactions" element={<Transactions />} />
//                 <Route
//                   path="portfolio"
//                   element={<Portfolio account={account} />}
//                 />
//                 <Route path="trade" element={<Trade />} />
//               </Routes>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;






import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../layout/Sidebar";

// USER PAGES
import MyAccount from "./MyAccount";
import Transfer from "./Transfer";
import Transactions from "./Transactions";
import Portfolio from "./Portfolio";
import Trade from "./Trade";
import CreditMoney from "./CreditMoney";
import DebitMoney from "./DebitMoney";

const Dashboard = () => {
  const [account, setAccount] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/account/my")
      .then((res) => {
        setAccount(res.data);
        setLoading(false);
      })
      .catch(() => {
        setWaiting(true);
        setLoading(false);
      });
  }, []);

  /* 🔄 Loading Screen */
  if (loading) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center" style={{ background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)" }}>
        <div className="text-center text-white">
          <div className="spinner-border text-light mb-3" />
          <h5 className="fw-semibold">Loading your dashboard...</h5>
        </div>
      </div>
    );
  }

  /* ⏳ Waiting for Admin Approval */
  if (waiting) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center" style={{ background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)" }}>
        <div className="card shadow border-0 p-4 text-center" style={{ maxWidth: "420px", borderRadius: "14px" }}>
          <h4 className="fw-bold text-warning mb-2">Account Pending Approval</h4>
          <p className="text-muted mb-1">Your account has not been created yet.</p>
          <p className="text-muted">Please wait for admin approval (24–36 hours).</p>
        </div>
      </div>
    );
  }

  /* ✅ USER DASHBOARD */
  return (
    <div className="container-fluid vh-100 p-0" style={{ background: "#f2f5f7" }}>
      <div className="row g-0 h-100">
        {/* Sidebar */}
        <Sidebar
          links={[
            { to: "/user/account", label: "My Account" },
            { to: "/user/transfer", label: "Transfer" },
            { to: "/user/credit", label: "Credit Money" },
            { to: "/user/debit", label: "Debit Money" },
            { to: "/user/transactions", label: "Transactions" },
            { to: "/user/portfolio", label: "Portfolio" },
            { to: "/user/trade", label: "Trade" },
          ]}
          projectName="VaultCore"
          showLogout={true}
        />

        {/* Main Content */}
        <div className="col d-flex flex-column overflow-auto">
          {/* Dashboard Header */}
          <div className="p-4 border-bottom bg-white shadow-sm d-flex justify-content-between align-items-center">
            <h5 className="fw-bold mb-0">Welcome, {account.username}</h5>
            <div>
              <span className="text-muted me-2">Balance:</span>
              <span className="fw-semibold text-primary">₹ {account.balance.toLocaleString()}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 flex-grow-1" style={{ background: "#f2f5f7" }}>
            <div className="card shadow-sm border-0 p-3" style={{ borderRadius: "16px", minHeight: "calc(100% - 32px)" }}>
              <Routes>
                <Route path="/" element={<Navigate to="account" />} />
                <Route path="account" element={<MyAccount account={account} />} />
                <Route path="transfer" element={<Transfer />} />
                <Route path="credit" element={<CreditMoney account={account} />} />
                <Route path="debit" element={<DebitMoney account={account} />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="portfolio" element={<Portfolio account={account} />} />
                <Route path="trade" element={<Trade />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
