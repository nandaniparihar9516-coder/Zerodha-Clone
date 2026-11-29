import React from "react";
function Universe() {
  return (
    <div className="container p-5">
      <p className="text-center fs-5">
        Want to know more about our technology stack? Check out the
        <a href="#" style={{ textDecoration: "none" }}>
          Zerodha.tech
        </a>
        blog.
      </p>
      <div className="text-center p-5">
        <h1 className="fs-3">The Zerodha Universe</h1>
        <p className="fs-6 mt-4">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row p-5 ms-5 mt-4">
        <div className="col-4">
          {" "}
          <img
            style={{ width: "200px" }}
            src="media/images/zerodhaFundhouse.png"
          ></img>
          <p className="text-muted  universe">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 ">
          <img
            style={{ width: "200px" }}
            src="media/images/sensibullLogo.svg"
          ></img>
          <p className="text-muted  universe">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4">
          {" "}
          <img src="media/images/Tijori.svg" style={{ width: "180px" }}></img>
          <p className="text-muted universe">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
      </div>
      <div className="row  ms-5">
        <div className="col-4">
          {" "}
          <img
            style={{ width: "200px" }}
            src="media/images/streakLogo.png"
          ></img>
          <p className="text-muted  universe">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-4">
          <img
            style={{ width: "200px" }}
            src="media/images/smallcaseLogo.png"
          ></img>
          <p className="text-muted  universe">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4">
          {" "}
          <img
            src="media/images/dittoLogo.png"
            style={{ width: "180px" }}
          ></img>
          <p className="text-muted universe">
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
      </div>
      <div
        class="d-flex justify-content-center mt-5 "
        style={{ color: " #387ed1" }}
      >
        <button type="button" class="btn btn-primary fs-5">
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
