import React from "react";

function Hero() {
  return (
    <div>
      <div className="text-center mt-5 p-5">
        <h1 className="fs-2">Pricing</h1>
        <p>Free equity investments and ₹20 trady and F&O trades</p>
      </div>
      <div className="container mt-5">
        <div className="row  text-center ">
          <div className="col-4">
            <img
              className="mb-5"
              src="media/images/pricing0.svg"
              alt="Hero Image"
              style={{ width: "350px" }}
            />
            <h1 className="fs-3">Free equity delivery delivery</h1>
            <p>
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>
          <div className="col-4">
            <img
              className="mb-5"
              src="media/images/intradayTrades.svg"
              alt="Hero Image"
              style={{ width: "350px" }}
            />
            <h1 className="fs-3">Intrady and F&O trades</h1>
            <p>
              Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
            </p>
          </div>
          <div className="col-4">
            <img
              className="mb-5"
              src="media/images/pricing0.svg"
              alt="Hero Image"
              style={{ width: "350px" }}
            />
            <h1 className=" fs-3">Free equity delivery delivery</h1>
            <p>
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
