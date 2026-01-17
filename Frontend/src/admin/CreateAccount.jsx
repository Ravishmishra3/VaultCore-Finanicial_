


// import { useState } from "react";
// import API from "../services/api";

// const CreateAccount = () => {
//   const [username, setUsername] = useState("");
//   const [msg, setMsg] = useState("");

//   const create = async (e) => {
//     e.preventDefault();
//     setMsg("");

//     try {
//       await API.post("/account", { username });
//       setMsg("✅ Account created successfully");
//       setUsername("");
//     } catch {
//       setMsg("❌ Failed to create account");
//     }
//   };

//   return (
//     <div className="card p-4 shadow-sm">
//       <h4>Create User Account</h4>
//       <hr />

//       {msg && <div className="alert alert-info">{msg}</div>}

//       <form onSubmit={create}>
//         <input className="form-control mb-3"
//           placeholder="Registered Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <button className="btn btn-primary w-100">
//           Create Account
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateAccount;






// import { useState } from "react";
// import API from "../services/api";

// const CreateAccount = () => {
//   const [userId, setUserId] = useState("");
//   const [accountNumber, setAccountNumber] = useState("");
//   const [balance, setBalance] = useState("");
//   const [msg, setMsg] = useState("");

//   const create = async (e) => {
//     e.preventDefault();
//     setMsg("");

//     try {
//       await API.post("/account", {
//         userId: Number(userId),
//         accountNumber,
//         balance: Number(balance),
//       });

//       setMsg("✅ Account created successfully");
//       setUserId("");
//       setAccountNumber("");
//       setBalance("");
//     } catch (err) {
//       console.error(err);
//       setMsg("❌ Failed to create account");
//     }
//   };

//   return (
//     <div className="card p-4 shadow-sm">
//       <h4>Create User Account</h4>
//       <hr />

//       {msg && <div className="alert alert-info">{msg}</div>}

//       <form onSubmit={create}>
//         <input
//           className="form-control mb-3"
//           placeholder="User ID (Registered User)"
//           value={userId}
//           onChange={(e) => setUserId(e.target.value)}
//           required
//         />

//         <input
//           className="form-control mb-3"
//           placeholder="Account Number"
//           value={accountNumber}
//           onChange={(e) => setAccountNumber(e.target.value)}
//           required
//         />

//         <input
//           type="number"
//           className="form-control mb-3"
//           placeholder="Initial Balance"
//           value={balance}
//           onChange={(e) => setBalance(e.target.value)}
//           required
//         />

//         <button className="btn btn-primary w-100">
//           Create Account
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateAccount;



import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";

const CreateAccount = () => {
  const [userId, setUserId] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [balance, setBalance] = useState("");
  const [msg, setMsg] = useState("");

  // ✅ Get userId from URL query param
  const [params] = useSearchParams();
  const userIdFromUrl = params.get("userId");

  // Auto-fill userId if coming from "User Requests" table
  useEffect(() => {
    if (userIdFromUrl) {
      setUserId(userIdFromUrl);
    }
  }, [userIdFromUrl]);

  const create = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await API.post("/account", {
        userId: Number(userId),
        accountNumber,
        balance: Number(balance),
      });

      setMsg("✅ Account created successfully");
      setUserId("");
      setAccountNumber("");
      setBalance("");
    } catch (err) {
      console.error(err);
      setMsg("❌ Failed to create account");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4>Create User Account</h4>
      <hr />

      {msg && <div className="alert alert-info">{msg}</div>}

      <form onSubmit={create}>
        <input
          className="form-control mb-3"
          placeholder="User ID (Registered User)"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
          disabled={!!userIdFromUrl} // 🔹 Disable if pre-filled
        />

        <input
          className="form-control mb-3"
          placeholder="Account Number"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Initial Balance"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;
