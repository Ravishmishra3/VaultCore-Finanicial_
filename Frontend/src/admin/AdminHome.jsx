// const AdminHome = () => {
//   return (
//     <div className="container-fluid">
//       {/* Welcome Card */}
//       <div className="card shadow-sm p-4 mb-4">
//         <h2 className="mb-2">Welcome, Admin 👋</h2>
//         <p className="text-muted">
//           Manage users, approve accounts, and monitor all transactions from here.
//         </p>
//       </div>

//       {/* Quick Stats */}
//       <div className="row">
//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h5>Total Users</h5>
//             <h3 className="text-primary">—</h3>
//             <small className="text-muted">Registered users</small>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h5>Total Accounts</h5>
//             <h3 className="text-success">—</h3>
//             <small className="text-muted">Active bank accounts</small>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h5>Total Trades</h5>
//             <h3 className="text-warning">—</h3>
//             <small className="text-muted">Executed trades</small>
//           </div>
//         </div>
//       </div>

//       {/* Info Section */}
//       <div className="card shadow-sm p-4 mt-4">
//         <h5>Admin Responsibilities</h5>
//         <ul className="mt-2">
//           <li>Create and approve user accounts</li>
//           <li>Monitor all transactions and trades</li>
//           <li>Ensure system security and compliance</li>
//           <li>Resolve user issues and account requests</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default AdminHome;






import { getUsernameFromToken } from "../utils/jwtUtils";

const AdminHome = () => {
  const adminName = getUsernameFromToken();

  return (
    <div className="container-fluid">
      {/* Welcome Card */}
      <div className="card shadow-sm p-4 mb-4">
        <h2 className="mb-2">
          Welcome, <span className="text-primary">{adminName}</span> 👋
        </h2>
        <p className="text-muted">
          You are logged in as an administrator. Manage users, approve accounts,
          and monitor all financial activity from here.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="row">
        <div className="col-md-4">
          <div className="card text-center shadow-sm p-3">
            <h5>Total Users</h5>
            <h3 className="text-primary">—</h3>
            <small className="text-muted">Registered users</small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow-sm p-3">
            <h5>Total Accounts</h5>
            <h3 className="text-success">—</h3>
            <small className="text-muted">Active bank accounts</small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow-sm p-3">
            <h5>Total Trades</h5>
            <h3 className="text-warning">—</h3>
            <small className="text-muted">Executed trades</small>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="card shadow-sm p-4 mt-4">
        <h5>Admin Responsibilities</h5>
        <ul className="mt-2">
          <li>Create and approve user accounts</li>
          <li>Monitor all transactions and trades</li>
          <li>Ensure system security and compliance</li>
          <li>Resolve user issues and account requests</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminHome;
