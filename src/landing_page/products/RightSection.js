import React from "react";
function RightSection({
  imageURL,
  productName,
  productDiscription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row  p-5">
        <div className="col-6 p-5">
          <div className="p-5 mt-5">
            <h1>{productName}</h1>
            <p>{productDiscription}</p>

            <a href="#" style={{ textDecoration: "none" }}>
              {tryDemo} →
            </a>
          </div>
        </div>
        <div className="col-4 p-3 ">
          <img src={imageURL} />
        </div>
        <div className="col-2"></div>
      </div>
    </div>
  );
}

export default RightSection;
