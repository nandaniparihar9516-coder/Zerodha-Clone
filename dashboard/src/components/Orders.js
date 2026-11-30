import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [allOrders, setallOrders] = useState([]);
  useEffect(() => {
    axios
      .get("https://zerodha-clone-7e2t.onrender.com/allOrders")
      .then((res) => {
        console.log(res.data);
        setallOrders(res.data);
      });
  }, []);
  return (
    <>
      <h3 className="title">Orders({allOrders.length})</h3>

      {allOrders.length === 0 ? (
        <div className="orders">
          <div className="no-orders">
            <p>You haven't placed any orders today</p>

            <Link to={"/"} className="btn">
              Get started
            </Link>
          </div>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>

              <th>Price</th>

              <th>Mode</th>
            </tr>
            {allOrders.map((order) => {
              return (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{order.price}</td>
                  <td>{order.mode}</td>
                </tr>
              );
            })}
          </table>
        </div>
      )}
    </>
  );
};

export default Orders;
