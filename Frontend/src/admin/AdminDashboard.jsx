// import { Routes, Route } from "react-router-dom";
// import Sidebar from "../layout/Sidebar";

// import CreateAccount from "./CreateAccount";
// import AllAccounts from "./AllAccounts";
// import AllTrades from "./AllTrades";

// const AdminDashboard = () => {
//   return (
//     <div className="container-fluid">
//       <div className="row">
//         <Sidebar
//           links={[
//             { to: "/admin", label: "Dashboard" },
//             { to: "/admin/create-account", label: "Create Account" },
//             { to: "/admin/accounts", label: "All Accounts" },
//             { to: "/admin/trades", label: "All Trades" },
//           ]}
//         />

//         <div className="col-10 p-4">
//           <Routes>
//             <Route
//               path="/"
//               element={<h3>Admin Dashboard</h3>}
//             />
//             <Route path="create-account" element={<CreateAccount />} />
//             <Route path="accounts" element={<AllAccounts />} />
//             <Route path="trades" element={<AllTrades />} />
//           </Routes>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;



// src/admin/AdminDashboard.jsx
import { Routes, Route } from "react-router-dom";
import Sidebar from "../layout/Sidebar";

import AdminHome from "./AdminHome";
import CreateAccount from "./CreateAccount";
import AllAccounts from "./AllAccounts";
import AllTrades from "./AllTrades";
import UserRequests from "./UserRequests";

const AdminDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <Sidebar
          projectName="VaultCore Admin"
          showLogout={true}
          links={[
            { to: "/admin", label: "Dashboard" },
            { to: "/admin/user-requests", label: "User Requests" },
            { to: "/admin/create-account", label: "Create Account" },
            { to: "/admin/accounts", label: "All Accounts" },
            { to: "/admin/trades", label: "All Trades" },
          ]}
        />

        <div className="col-10 p-4 bg-light min-vh-100">
          <Routes>
            <Route path="/" element={<AdminHome />} />
            <Route path="create-account" element={<CreateAccount />} />
            <Route path="accounts" element={<AllAccounts />} />
            <Route path="trades" element={<AllTrades />} />
            <Route path="user-requests" element={<UserRequests />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
