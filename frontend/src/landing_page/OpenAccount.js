import React from "react";
import { useCookies } from "react-cookie";
import { Link } from "react-router-dom";
function OpenAccount() {
  const [cookies] = useCookies([]);
  const isLoggedIn = !!cookies.token;
  return (
    <div>
      <div className="container p-5 mb-5">
        <div className="row  text-center ">
          <h1 className="mt-5 mb-4 fs-3">Open a Zerodha account</h1>
          <p className="mb-4 fs-7 text-muted">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </p>
          {!isLoggedIn && (
            <Link to="/signup">
              <button
                className="p-2 btn btn-primary fs-5 mb-5"
                style={{
                  width: "20%",
                  margin: "0 auto",
                  backgroundColor: "#387ed1",
                }}
              >
                Sign up for free
              </button>
            </Link>
          )}{" "}
        </div>
      </div>
    </div>
  );
}
export default OpenAccount;
