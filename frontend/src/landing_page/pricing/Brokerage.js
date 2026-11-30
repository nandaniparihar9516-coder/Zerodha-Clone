import React from "react";
function Brokerage() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-6">
          <h1 className="text-center fs-3 mb-5">
            <a href="#" style={{ textDecoration: "none" }}>
              Brokerage calculator
            </a>
          </h1>
          <ul>
            <li className="mt-4">
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li className="mt-4">
              Digital contract notes will be sent via e-mail.
            </li>
            <li className="mt-4">
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li className="mt-4">
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li className="mt-4">
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>
        <div className="col-6">
          <h1 className=" fs-3 text-center">
            <a href="#" style={{ textDecoration: "none" }}>
              List of changes
            </a>
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
