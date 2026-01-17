// import { useState } from "react";
// import API from "../services/api";
// import Navbar from "../layout/Navbar";

// const Trade = () => {
//   const [accountId, setAccountId] = useState("");
//   const [asset, setAsset] = useState("");
//   const [amount, setAmount] = useState("");

//   const buy = async () => {
//     await API.post("/trade/buy", null, {
//       params: { accountId, asset, amount }
//     });
//     alert("BUY Trade Executed");
//   };

//   const sell = async () => {
//     await API.post("/trade/sell", null, {
//       params: { accountId, asset, amount }
//     });
//     alert("SELL Trade Executed");
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-4 col-md-5">
//         <div className="card shadow p-4">
//           <h4>Trade Assets</h4>

//           <input
//             className="form-control mt-2"
//             placeholder="Account ID"
//             onChange={(e) => setAccountId(e.target.value)}
//           />

//           <input
//             className="form-control mt-2"
//             placeholder="Asset Name (eg: AAPL)"
//             onChange={(e) => setAsset(e.target.value)}
//           />

//           <input
//             className="form-control mt-2"
//             placeholder="Quantity"
//             onChange={(e) => setAmount(e.target.value)}
//           />

//           <div className="d-flex gap-3 mt-3">
//             <button className="btn btn-success w-50" onClick={buy}>
//               BUY
//             </button>
//             <button className="btn btn-danger w-50" onClick={sell}>
//               SELL
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Trade;



import { useState } from "react";
import API from "../services/api";

const Trade = () => {
  const [accountId, setAccountId] = useState("");
  const [asset, setAsset] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");

  const trade = async (type) => {
    setMsg("");
    try {
      await API.post(`/trade/${type}`, null, {
        params: { accountId, asset, amount }
      });
      setMsg(`✅ ${type.toUpperCase()} successful`);
    } catch {
      setMsg("❌ Trade failed");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4>Trade Assets</h4>
      <hr />

      {msg && <div className="alert alert-info">{msg}</div>}

      <input className="form-control mb-3"
        placeholder="Account ID"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
      />

      <input className="form-control mb-3"
        placeholder="Asset Name (GOLD, BTC, etc)"
        value={asset}
        onChange={(e) => setAsset(e.target.value)}
      />

      <input className="form-control mb-3"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className="d-flex gap-2">
        <button className="btn btn-success w-50" onClick={() => trade("buy")}>Buy</button>
        <button className="btn btn-danger w-50" onClick={() => trade("sell")}>Sell</button>
      </div>
    </div>
  );
};

export default Trade;



// import { useState } from "react";
// import API from "../services/api";

// const Trade = () => {
//   const [symbol, setSymbol] = useState("");
//   const [qty, setQty] = useState("");
//   const [type, setType] = useState("BUY");
//   const [msg, setMsg] = useState("");

//   const executeTrade = () => {
//     API.post(`/trades/${type.toLowerCase()}`, {
//       symbol,
//       quantity: qty,
//     })
//       .then(() => setMsg(`${type} order successful ✅`))
//       .catch(() => setMsg("Trade failed ❌"));
//   };

//   return (
//     <div className="card p-4">
//       <h4>Trade</h4>

//       <input
//         className="form-control mt-3"
//         placeholder="Stock Symbol (TCS)"
//         onChange={(e) => setSymbol(e.target.value)}
//       />

//       <input
//         className="form-control mt-3"
//         type="number"
//         placeholder="Quantity"
//         onChange={(e) => setQty(e.target.value)}
//       />

//       <select
//         className="form-control mt-3"
//         onChange={(e) => setType(e.target.value)}
//       >
//         <option value="BUY">BUY</option>
//         <option value="SELL">SELL</option>
//       </select>

//       <button className="btn btn-success mt-3" onClick={executeTrade}>
//         Execute
//       </button>

//       {msg && <p className="mt-3">{msg}</p>}
//     </div>
//   );
// };

// export default Trade;
