import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const UserRequests = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(() => alert("Failed to load users"));
  }, []);

  return (
    <div className="card shadow-sm p-4">
      <h4>Registered Users</h4>
      <hr />

      <table className="table table-bordered">
        <thead className="table-secondary">
          <tr>
            <th>User ID</th>
            <th>Username</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.userId}>
              <td>{u.userId}</td>
              <td>{u.username}</td>
              <td>
                {u.hasAccount ? (
                  <span className="badge bg-success">Active</span>
                ) : (
                  <span className="badge bg-warning text-dark">
                    Pending
                  </span>
                )}
              </td>
              <td>
                {!u.hasAccount && (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => navigate(`/admin/create-account?userId=${u.userId}`)}
                  >
                    Create Account
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserRequests;
