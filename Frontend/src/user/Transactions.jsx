

import { useEffect, useState } from "react";
import API from "../services/api";

const Transactions = () => {
  const [txns, setTxns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/ledger/my")
      .then((res) => {
        setTxns(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load transactions");
        setLoading(false);
      });
  }, []);

  const filteredTxns = txns.filter(
    (t) =>
      t.transactionId.toLowerCase().includes(search.toLowerCase()) ||
      t.account.accountNumber.includes(search)
  );

  if (loading)
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" />
          <h5>Loading transactions...</h5>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
        <h5 className="text-danger text-center">{error}</h5>
      </div>
    );

  return (
    <div className="d-flex" style={{ height: "calc(100vh - 0px)" }}>
      {/* Sidebar placeholder: keep sidebar fixed in Dashboard */}
      {/* Content Area */}
      <div
        className="flex-grow-1 p-4"
        style={{ overflowY: "auto", background: "#f2f5f7" }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3 sticky-top bg-f2f5f7 pt-2 pb-2">
          <h3 className="fw-bold mb-0">My Transactions</h3>
          <input
            type="text"
            className="form-control w-auto"
            placeholder="Search by account or txn ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table Card */}
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <table className="table mb-0 table-hover align-middle table-striped">
              <thead className="table-light">
                <tr>
                  <th>Account</th>
                  <th>Transaction ID</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {filteredTxns.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-3">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredTxns.map((t) => (
                    <tr key={t.id}>
                      <td>{t.account.accountNumber}</td>
                      <td>{t.transactionId}</td>
                      <td>
                        <span
                          className={`badge ${
                            t.type === "CREDIT"
                              ? "bg-success"
                              : t.type === "DEBIT"
                              ? "bg-danger"
                              : "bg-primary"
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td>
                        {t.type === "DEBIT" ? "-" : "+"} ₹{" "}
                        {t.amount.toLocaleString()}
                      </td>
                      <td>{new Date(t.timestamp).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer / Summary */}
        <div className="mt-3 text-end text-muted">
          Total Transactions: {filteredTxns.length}
        </div>
      </div>
    </div>
  );
};

export default Transactions;


