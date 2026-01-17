// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Navbar from "../layout/Navbar";

// const AllTrades = () => {
//   const [trades, setTrades] = useState([]);

//   useEffect(() => {
//     API.get("/trades/all")
//       .then(res => setTrades(res.data.content))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-4">
//         <h3 className="mb-3">All Trade History</h3>

//         <div className="card shadow">
//           <table className="table table-hover mb-0">
//             <thead className="table-dark">
//               <tr>
//                 <th>ID</th>
//                 <th>Username</th>
//                 <th>Account ID</th>
//                 <th>Asset</th>
//                 <th>Quantity</th>
//                 <th>Type</th>
//                 <th>Date</th>
//               </tr>
//             </thead>

//             <tbody>
//               {trades.map(trade => (
//                 <tr key={trade.id}>
//                   <td>{trade.id}</td>
//                   <td>{trade.username}</td>
//                   <td>{trade.accountId}</td>
//                   <td>{trade.asset}</td>
//                   <td>{trade.quantity}</td>
//                   <td>
//                     <span className={
//                       trade.type === "BUY"
//                         ? "badge bg-success"
//                         : "badge bg-danger"
//                     }>
//                       {trade.type}
//                     </span>
//                   </td>
//                   <td>{new Date(trade.createdAt).toLocaleString()}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {trades.length === 0 && (
//             <div className="p-3 text-center text-muted">
//               No trades available
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default AllTrades;



// import { useEffect, useState } from "react";
// import API from "../services/api";

// const AllTrades = () => {
//   const [trades, setTrades] = useState([]);

//   useEffect(() => {
//     API.get("/trades/all")
//       .then(res => setTrades(res.data.content || res.data)) // handle pagination or plain array
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h3 className="mb-3">All Trade History</h3>

//       <div className="card shadow">
//         <table className="table table-hover mb-0">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Username</th>
//               <th>Account ID</th>
//               <th>Asset</th>
//               <th>Amount</th>
//               <th>Type</th>
//               <th>Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {trades.length === 0 && (
//               <tr>
//                 <td colSpan="7" className="text-center text-muted">
//                   No trades available
//                 </td>
//               </tr>
//             )}

//             {trades.map(trade => (
//               <tr key={trade.id}>
//                 <td>{trade.id}</td>
//                 <td>{trade.account?.user?.username || "-"}</td>
//                 <td>{trade.account?.id || "-"}</td>
//                 <td>{trade.asset || "-"}</td>
//                 <td>{trade.quantity || "-"}</td>
//                 <td>
//                   <span className={
//                     trade.type === "BUY" ? "badge bg-success" : "badge bg-danger"
//                   }>
//                     {trade.type}
//                   </span>
//                 </td>
//                 <td>{trade.createdAt ? new Date(trade.createdAt).toLocaleString() : "-"}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AllTrades;



import { useEffect, useState } from "react";
import API from "../services/api";

const AllTrades = () => {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    API.get("/trades/all")
      .then(res => setTrades(res.data.content || res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">All Trade History</h3>

      <div className="card shadow">
        <table className="table table-hover mb-0">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Account ID</th>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {trades.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center text-muted">
                  No trades available
                </td>
              </tr>
            )}

            {trades.map(trade => (
              <tr key={trade.id}>
                <td>{trade.id}</td>
                <td>{trade.account?.user?.username || "-"}</td>
                <td>{trade.account?.id || "-"}</td>
                <td>{trade.transactionId || "-"}</td>
                <td>₹ {trade.amount?.toFixed(2) || "-"}</td>
                <td>
                  <span className={
                    trade.type === "BUY" || trade.type === "CREDIT"
                      ? "badge bg-success"
                      : "badge bg-danger"
                  }>
                    {trade.type}
                  </span>
                </td>
                <td>{trade.timestamp ? new Date(trade.timestamp).toLocaleString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTrades;
