// src/layout/Navbar.jsx
import { useNavigate } from "react-router-dom";
import { removeToken, isLoggedIn } from "../utils/jwtUtils";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <span className="navbar-brand">VaultCore Financial</span>

      {isLoggedIn() && (
        <button className="btn btn-outline-light ml-auto" onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;



// import { useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("jwt_token");
//     navigate("/");
//   };

//   return (
//     <nav className="navbar navbar-light bg-light px-4 shadow-sm">
//       <span className="navbar-brand fw-bold">VaultCore</span>

//       <button className="btn btn-outline-danger" onClick={logout}>
//         Logout
//       </button>
//     </nav>
//   );
// };

// export default Navbar;
