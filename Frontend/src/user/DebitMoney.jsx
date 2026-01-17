// import { useState } from "react";
// import API from "../services/api";

// const DebitMoney = ({ account }) => {
//   const [amount, setAmount] = useState("");

//   const debit = async () => {
//     if (amount <= 0) {
//       alert("Enter valid amount");
//       return;
//     }

//     try {
//       await API.post(`/account/${account.id}/debit`, null, {
//         params: { amount },
//       });
//       alert("Money debited successfully");
//       setAmount("");
//     } catch (err) {
//       alert(err.response?.data?.message || "Debit failed");
//     }
//   };

//   return (
//     <div className="container">
//       <h3>Debit Money</h3>

//       <div className="card p-4 shadow-sm mt-3" style={{ maxWidth: 400 }}>
//         <label>Amount</label>
//         <input
//           type="number"
//           className="form-control mb-3"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//         />

//         <button className="btn btn-danger w-100" onClick={debit}>
//           Debit
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DebitMoney;




import { useState } from "react";
import API from "../services/api";

const DebitMoney = ({ account }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debit = async () => {
    if (!amount || amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (amount > account.balance) {
      setError("Insufficient balance");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await API.post(`/account/${account.id}/debit`, null, {
        params: { amount },
      });
      alert("Money debited successfully");
      setAmount("");
    } catch (err) {
      setError(err.response?.data?.message || "Debit failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Page Title */}
      <div className="mb-4">
        <h3 className="fw-bold">Withdraw Money</h3>
        <p className="text-muted mb-0">
          Securely debit funds from your VaultCore account
        </p>
      </div>

      <div className="row">
        {/* Debit Card */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm"
            style={{ borderRadius: "16px" }}
          >
            <div className="card-body p-4">
              {/* Balance */}
              <div className="mb-4">
                <small className="text-muted">Available Balance</small>
                <h4 className="fw-bold text-danger">
                  ₹ {account.balance.toLocaleString()}
                </h4>
              </div>

              {/* Error */}
              {error && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              {/* Amount Input */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Enter Amount
                </label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 2000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              {/* Quick Amount */}
              <div className="d-flex gap-2 mb-4">
                {[500, 1000, 5000].map((val) => (
                  <button
                    key={val}
                    className="btn btn-outline-danger flex-fill"
                    onClick={() => setAmount(val)}
                  >
                    ₹ {val.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Action */}
              <button
                className="btn btn-danger btn-lg w-100"
                onClick={debit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Debit Money"}
              </button>

              <small className="text-muted d-block text-center mt-3">
                Please ensure sufficient balance before withdrawal
              </small>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="col-md-6 mt-4 mt-md-0">
          <div
            className="card border-0 shadow-sm h-100"
            style={{ borderRadius: "16px" }}
          >
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3">Debit Guidelines</h5>
              <ul className="text-muted">
                <li>Minimum debit amount: ₹100</li>
                <li>Ensure sufficient account balance</li>
                <li>Debited amount cannot be reversed</li>
                <li>All withdrawals are logged</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebitMoney;
