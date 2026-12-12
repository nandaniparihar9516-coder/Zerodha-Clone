import React, { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {
  const [allPositions, setAllPositons] = useState([]);

  useEffect(() => {
    axios
      .get("https://zerodha-clone-7e2t.onrender.com/allpositions", {
        withCredentials: true,
      })
      .then((res) => {
        console.log(res.data);
        setAllPositons(res.data);
      })
      .catch((error) => {
        console.error("Positions fetch failed:", error);
      });
  }, []);

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tbody>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>

            {allPositions.map((stock, index) => {
              const currValue = stock.price * stock.qty;
              const isProfile = currValue - stock.avg * stock.qty >= 0;
              const profitClass = isProfile ? "profit" : "loss";

              return (
                <tr key={index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={profitClass}>
                    {(currValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={stock.isLoss ? "loss" : "profit"}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
