import React from "react";
function Team() {
  return (
    <>
      <div className="container p-5">
        <h1 className="text-center  mt-5 fs-3 p-5"> People</h1>
        <div className="row ">
          <div className="col-2"></div>
          <div className="col-4 text-center ">
            <img
              className="rounded-circle ms-8"
              style={{ width: "300px" }}
              src="media/images/nithinKamath.jpg"
              alt="people"
            ></img>

            <h5 className="p-4">Nithin Kamath</h5>
            <p className="text-gray  "> Founder, CEO</p>
          </div>
          <div
            className="col-6 p-4  fs-6 text-muted"
            style={{ lineHeight: "1.8", fontSize: "1.2em" }}
          >
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>
              Connect on{" "}
              <a href="#" className="text-decoration-none">
                Homepage
              </a>{" "}
              /
              <a href="#" className="text-decoration-none">
                TradingQnA
              </a>{" "}
              /{" "}
              <a href="#" className="text-decoration-none">
                Twitter
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Team;
