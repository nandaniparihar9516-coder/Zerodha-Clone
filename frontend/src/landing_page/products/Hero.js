import React from "react";
function Hero() {
  return (
    <>
      <div className="container text-center p-5 mb-5 border-bottom">
        <h1>Technology</h1>
        <p className="fs-5  p-2 ">
          Sleek, modern, and intuitive trading platforms
        </p>
        <p className="fs-6 mb-5">
          Check out our{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            investment offerings →
          </a>{" "}
        </p>
      </div>
    </>
  );
}

export default Hero;
