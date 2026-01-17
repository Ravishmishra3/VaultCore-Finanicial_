// // src/user/MyAccount.jsx
// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Navbar from "../layout/Navbar";

// const MyAccount = () => {
//   const [account, setAccount] = useState(null);

//   useEffect(() => {
//     API.get("/account/my")
//       .then((res) => setAccount(res.data))
//       .catch(() => setAccount(null));
//   }, []);

//   if (!account) {
//     return (
//       <>
//         <Navbar />
//         <div className="container mt-5">
//           <div className="alert alert-warning">
//             Your account is not yet created. Please wait for admin approval.
//           </div>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-5 col-md-6">
//         <div className="card p-4 shadow">
//           <h4>My Account</h4>
//           <p><strong>Account Number:</strong> {account.accountNumber}</p>
//           <p><strong>Balance:</strong> ₹ {account.balance}</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default MyAccount;



// src/user/MyAccount.jsx
const MyAccount = ({ account }) => {
  return (
    <div className="card p-4 shadow-sm">
      <h4>My Account</h4>
      <hr />
      <p><strong>Account Number:</strong> {account.accountNumber}</p>
      <p><strong>Balance:</strong> ₹ {account.balance}</p>
      <p><strong>Username:</strong> {account.user.username}</p>
      <p><strong>Account ID:</strong> {account.id}</p>
    </div>
  );
};

export default MyAccount;
