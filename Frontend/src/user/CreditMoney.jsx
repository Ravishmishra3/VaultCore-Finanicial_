

import { useState } from "react";
import API from "../services/api";

const CreditMoney = ({ account }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const credit = async () => {
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);
    try {
      await API.post(`/account/${account.id}/credit`, null, {
        params: { amount },
      });
      alert("Money credited successfully");
      setAmount("");
    } catch {
      alert("Credit failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Page Title */}
      <div className="mb-4">
        <h3 className="fw-bold">Add Money</h3>
        <p className="text-muted mb-0">
          Securely credit funds to your VaultCore account
        </p>
      </div>

      <div className="row">
        {/* Left Card */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm"
            style={{ borderRadius: "16px" }}
          >
            <div className="card-body p-4">
              {/* Balance */}
              <div className="mb-4">
                <small className="text-muted">Current Balance</small>
                <h4 className="fw-bold text-primary">
                  ₹ {account.balance.toLocaleString()}
                </h4>
              </div>

              {/* Amount Input */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Enter Amount
                </label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="d-flex gap-2 mb-4">
                {[1000, 5000, 10000].map((val) => (
                  <button
                    key={val}
                    className="btn btn-outline-primary flex-fill"
                    onClick={() => setAmount(val)}
                  >
                    ₹ {val.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Action Button */}
              <button
                className="btn btn-success btn-lg w-100"
                onClick={credit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Credit Money"}
              </button>

              <small className="text-muted d-block text-center mt-3">
                Transactions are secured and encrypted
              </small>
            </div>
          </div>
        </div>

        {/* Right Info Card */}
        <div className="col-md-6 mt-4 mt-md-0">
          <div
            className="card border-0 shadow-sm h-100"
            style={{ borderRadius: "16px" }}
          >
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3">Important Information</h5>
              <ul className="text-muted">
                <li>Minimum credit amount: ₹100</li>
                <li>No charges for adding money</li>
                <li>Funds are available instantly</li>
                <li>All transactions are audited</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditMoney;
