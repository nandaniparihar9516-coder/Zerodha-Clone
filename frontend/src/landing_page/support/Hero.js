import React from "react";
function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-3 mt-5 mb-3" id="supportWraper">
        <h4>Support Portal</h4>
        <a style={{ color: "white", marginRight: "200px" }} href="#">
          Track Tickets
        </a>
      </div>

      <div className="  row  mt-3 mb-5  ">
        <div className="col-6 p-5 mt-3 mb-5">
          <h4>
            Search for an answer or browse help topics
            <br></br> to create a ticket
          </h4>
          <input
            className="mt-2 mb-2"
            style={{ height: "45px", width: "400px", fontSize: "14px" }}
            placeholder="Eg. how do i activative F&O ,why is my order getting rejected.."
          />
          <br></br>
          <a style={{ color: "white" }} href="#">
            Track account opening{" "}
          </a>

          <a style={{ color: "white" }} href="#">
            Track segment activation{" "}
          </a>

          <a style={{ color: "white" }} href="#">
            intraday{" "}
          </a>
          <br></br>
          <a style={{ color: "white" }} href="#">
            margins{" "}
          </a>

          <a style={{ color: "white" }} href="#">
            Kite user manual{" "}
          </a>
        </div>

        <div className="  col-6 p-5 mt-3 mb-5">
          <h2>Featured </h2>
          <ol type="1">
            <li>
              <a style={{ color: "white" }} href="#">
                Current Takeovers and Delisting - january 2024{" "}
              </a>
            </li>
            <li>
              <a style={{ color: "white" }} href="#">
                Latest Intrady levenges - MIS & CO{" "}
              </a>
            </li>
          </ol>{" "}
        </div>
      </div>
    </section>
  );
}

export default Hero;
