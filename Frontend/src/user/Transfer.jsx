// import { useState } from "react";
// import API from "../services/api";
// import Navbar from "../layout/Navbar";

// const Transfer = () => {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [amount, setAmount] = useState("");

//   const transfer = async () => {
//     await API.post("/transactions/transfer", {
//       fromAccountId: from,
//       toAccountId: to,
//       amount
//     });
//     alert("Transfer Successful");
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-4 col-md-5">
//         <div className="card p-4 shadow">
//           <h4>Transfer Money</h4>

//           <input className="form-control mt-2" placeholder="From Account"
//             onChange={e => setFrom(e.target.value)} />

//           <input className="form-control mt-2" placeholder="To Account"
//             onChange={e => setTo(e.target.value)} />

//           <input className="form-control mt-2" placeholder="Amount"
//             onChange={e => setAmount(e.target.value)} />

//           <button className="btn btn-primary mt-3" onClick={transfer}>
//             Transfer
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Transfer;



import { useState } from "react";
import API from "../services/api";

const Transfer = () => {
  const [fromAccountId, setFromAccountId] = useState("");
  const [toAccountId, setToAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      await API.post("/transactions/transfer", {
        fromAccountId,
        toAccountId,
        amount,
      });

      setMsg("✅ Transfer successful");
      setFromAccountId("");
      setToAccountId("");
      setAmount("");
    } catch (err) {
      setMsg("❌ Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4>Money Transfer</h4>
      <hr />

      {msg && <div className="alert alert-info">{msg}</div>}

      <form onSubmit={handleTransfer}>
        <input className="form-control mb-3"
          placeholder="From Account ID"
          value={fromAccountId}
          onChange={(e) => setFromAccountId(e.target.value)}
          required
        />

        <input className="form-control mb-3"
          placeholder="To Account ID"
          value={toAccountId}
          onChange={(e) => setToAccountId(e.target.value)}
          required
        />

        <input className="form-control mb-3"
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Processing..." : "Transfer"}
        </button>
      </form>
    </div>
  );
};

export default Transfer;


