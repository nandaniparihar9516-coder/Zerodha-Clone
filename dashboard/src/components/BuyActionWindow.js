import React, { useState } from "react";
import axios from "axios";
import { GeneralContext } from "./GeneralContext";

const BuyActionWindow = ({ uid }) => {
  const { closeBuyWindow } = React.useContext(GeneralContext);

  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(0);

  const handleBuyClick = async () => {
    try {
      const response = await axios.post(
        "https://zerodha-clone-7e2t.onrender.com/newOrder",
        {
          name: uid,
          qty: Number(qty),
          price: Number(price),
          mode: "BUY",
        },
        {
          withCredentials: true,
        },
      );

      console.log("Buy order successful:", response.data);
      closeBuyWindow();
    } catch (error) {
      console.error("Buy order failed:", error);
      alert(error.response?.data?.message || "Unable to place buy order");
    }
  };

  return (
    <div className="buy-window">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              min="1"
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="0"
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹{qty * price}</span>

        <button className="btn btn-blue" onClick={handleBuyClick}>
          Buy
        </button>

        <button className="btn btn-grey" onClick={closeBuyWindow}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default BuyActionWindow;
