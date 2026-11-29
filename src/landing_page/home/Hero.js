import React from "react";
import { useCookies } from "react-cookie";
import { Link } from "react-router-dom";
function Hero() {
  const [cookies] = useCookies([]);
  const isLoggedIn = !!cookies.token;
  return (
    <div>
      <div className="container p-5 mb-5">
        <div className="row  text-center ">
          <img
            className="mb-5"
            src="media/images/homeHero.png"
            alt="Hero Image"
          />
          <h1 className="mt-5">Invest in everything</h1>
          <p>
            Online platform to invest in stockes, derivatives, mutual funds, and
            more
          </p>
          {!isLoggedIn && (
            <Link to="/signup">
              <button
                className="p-2 btn btn-primary fs-5"
                mb-5
                style={{
                  width: "20%",
                  margin: "0 auto",
                  backgroundColor: "#387ed1",
                }}
              >
                Signup now
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Hero;
