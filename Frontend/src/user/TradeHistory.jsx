import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../layout/Navbar";

const TradeHistory = () => {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    API.get("/trades/my")
      .then((res) => setTrades(res.data.content))
      .catch(() => alert("Unable to load trade history"));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3>Trade History</h3>

        <table className="table table-striped mt-3">
          <thead className="table-dark">
            <tr>
              <th>Asset</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t) => (
              <tr key={t.id}>
                <td>{t.asset}</td>
                <td>{t.type}</td>
                {/* <td>{t.quantity}</td> */}
                <td>₹ {t.amount}</td>
                {/* <td>{new Date(t.createdAt).toLocaleString()}</td> */}
                <td>
                  {t.timestamp
                    ? new Date(t.timestamp).toLocaleString()
                    : "-"}
                </td>   
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TradeHistory;




// import { useEffect, useState } from "react";
// import API from "../services/api";

// const AllTrades = () => {
//   const [trades, setTrades] = useState([]);

//   useEffect(() => {
//     API.get("/trades/my")
//       .then((res) => setTrades(res.data.content))
//       .catch(() => alert("Unable to load trades"));
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h3>All Trades (Admin)</h3>

//       <table className="table table-striped mt-3">
//         <thead className="table-dark">
//           <tr>
//             <th>User</th>
//             <th>Asset</th>
//             <th>Type</th>
//             <th>Quantity</th>
//             <th>Price</th>
//             <th>Date</th>
//           </tr>
//         </thead>

//         <tbody>
//           {trades.map((t) => (
//             <tr key={t.id}>
//               <td>{t.account.user.username}</td>
//               <td>{t.asset}</td>
//               <td>
//                 <span
//                   className={
//                     t.type === "BUY"
//                       ? "badge bg-success"
//                       : "badge bg-danger"
//                   }
//                 >
//                   {t.type}
//                 </span>
//               </td>
//               <td>{t.quantity}</td>
//               <td>₹ {t.price}</td>
//               <td>{new Date(t.createdAt).toLocaleString()}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AllTrades;








// import { useEffect, useState } from "react";
// import API from "../services/api";

// const TradeHistory = () => {
//   const [trades, setTrades] = useState([]);

//   useEffect(() => {
//     API.get("/trades/my")
//       .then((res) => setTrades(res.data.content))
//       .catch(() => alert("Unable to load trade history"));
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h3>My Trades</h3>

//       <table className="table table-striped mt-3">
//         <thead className="table-dark">
//           <tr>
//             <th>Asset</th>
//             <th>Type</th>
//             <th>Quantity</th>
//             <th>Price</th>
//             <th>Amount</th>
//             <th>Date</th>
//           </tr>
//         </thead>

//         <tbody>
//           {trades.length === 0 && (
//             <tr>
//               <td colSpan="6" className="text-center">
//                 No trades found
//               </td>
//             </tr>
//           )}

//           {trades.map((t) => (
//             <tr key={t.id}>
//               <td>{t.asset}</td>
//               <td>
//                 <span
//                   className={
//                     t.type === "BUY"
//                       ? "badge bg-success"
//                       : "badge bg-danger"
//                   }
//                 >
//                   {t.type}
//                 </span>
//               </td>
//               <td>{t.quantity}</td>
//               <td>₹ {t.price}</td>
//               <td>₹ {t.amount}</td>
//               <td>
//                 {new Date(t.createdAt).toLocaleString()}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default TradeHistory;
