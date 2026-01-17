import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../layout/Navbar";

const AllAccounts = () => {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    API.get("/account")
      .then(res => setAccounts(res.data.content))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h3 className="mb-3">All Bank Accounts</h3>

        <div className="card shadow">
          <table className="table table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Account Number</th>
                <th>Balance</th>
                <th>Username</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map(acc => (
                <tr key={acc.id}>
                  <td>{acc.id}</td>
                  <td>{acc.accountNumber}</td>
                  <td>₹ {acc.balance}</td>
                  <td>{acc.user?.username}</td>
                  <td>{acc.user?.role}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {accounts.length === 0 && (
            <div className="p-3 text-center text-muted">
              No accounts found
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AllAccounts;
