

// import { useEffect, useState } from "react";
// import API from "../services/api";

// const Portfolio = ({ account }) => {
//   const [portfolio, setPortfolio] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!account) return;

//     const loadPortfolio = async () => {
//       try {
//         const res = await API.get(`/portfolio/${account.id}`);
//         setPortfolio(res.data);
//         setError("");
//       } catch {
//         setError("Portfolio not found or no holdings available");
//         setPortfolio(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadPortfolio();
//   }, [account]);

//   if (loading) {
//     return (
//       <div className="container mt-5 text-center">
//         <h5>Loading portfolio...</h5>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container mt-5 text-center text-danger">
//         <h5>{error}</h5>
//       </div>
//     );
//   }

//   // Calculate total portfolio value
//   const totalValue = portfolio.holdings.reduce(
//     (sum, h) => sum + h.quantity * h.price,
//     0
//   );

//   return (
//     <div className="container mt-4">

//       {/* Welcome Card */}
//       <div className="card shadow-sm p-4 mb-4">
//         <h4>📊 My Portfolio</h4>
//         <p className="text-muted mb-0">
//           Account Number: <b>{account.accountNumber}</b>
//         </p>
//       </div>

//       {/* Summary Cards */}
//       <div className="row mb-4">
//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h6>Total Balance</h6>
//             <h4 className="text-primary">₹ {account.balance.toLocaleString()}</h4>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h6>Total Assets</h6>
//             <h4 className="text-success">{portfolio.holdings.length}</h4>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card text-center shadow-sm p-3">
//             <h6>Portfolio Value</h6>
//             <h4 className="text-dark">₹ {totalValue.toLocaleString()}</h4>
//           </div>
//         </div>
//       </div>

//       {/* Holdings Table */}
//       <div className="card shadow">
//         <div className="card-header bg-dark text-white">
//           Holdings
//         </div>

//         {portfolio.holdings.length === 0 ? (
//           <div className="p-3 text-muted text-center">
//             No assets found
//           </div>
//         ) : (
//           <table className="table table-hover mb-0">
//             <thead className="table-light">
//               <tr>
//                 <th>Asset</th>
//                 <th>Quantity</th>
//                 <th>Price</th>
//                 <th>Value</th>
//               </tr>
//             </thead>
//             <tbody>
//               {portfolio.holdings.map((h) => (
//                 <tr key={h.id}>
//                   <td>{h.assetName}</td>
//                   <td>{h.quantity}</td>
//                   <td>₹ {h.price}</td>
//                   <td>₹ {(h.quantity * h.price).toLocaleString()}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Portfolio;




import { useEffect, useState } from "react";
import API from "../services/api";

const Portfolio = ({ account }) => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!account) return;

    const loadPortfolio = async () => {
      try {
        const res = await API.get(`/portfolio/${account.id}`);
        setPortfolio(res.data);
        setError("");
      } catch {
        setError("No portfolio data available");
        setPortfolio(null);
      } finally {
        setLoading(false);
      }
    };

    loadPortfolio();
  }, [account]);

  /* 🔄 Loading */
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" />
          <h6 className="fw-semibold">Loading portfolio...</h6>
        </div>
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="text-center mt-5 text-danger fw-semibold">
        {error}
      </div>
    );
  }

  /* ✅ Safe total calculation */
  const totalValue = portfolio.holdings.reduce((sum, h) => {
    const qty = Number(h.quantity) || 0;
    const price = Number(h.price) || 0;
    return sum + qty * price;
  }, 0);

  return (
    <div className="h-100">

      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Investment Portfolio</h3>
        <small className="text-muted">
          Account No: <b>{account.accountNumber}</b>
        </small>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Available Balance</small>
              <h4 className="fw-bold text-primary mt-2">
                ₹ {(Number(account.balance) || 0).toLocaleString()}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Total Assets</small>
              <h4 className="fw-bold text-success mt-2">
                {portfolio.holdings.length}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <small className="text-muted">Portfolio Value</small>
              <h4 className="fw-bold mt-2">
                ₹ {totalValue.toLocaleString()}
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white fw-semibold">
          Holdings Overview
        </div>

        {portfolio.holdings.length === 0 ? (
          <div className="p-4 text-center text-muted">
            No assets found in your portfolio
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Asset</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Market Value</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.holdings.map((h) => {
                  const quantity = Number(h.quantity) || 0;
                  const price = Number(h.price) || 0;
                  const value = quantity * quantity;

                  return (
                    <tr key={h.id}>
                      <td className="fw-semibold">{h.assetName}</td>

                      <td>{quantity}</td>

                      <td>
                        {price > 0 ? (
                          `₹ ${price.toLocaleString()}`
                        ) : (
                          <span className="text-muted">N/A</span>
                        )}
                      </td>

                      <td className="fw-semibold">
                        ₹ {value.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;

