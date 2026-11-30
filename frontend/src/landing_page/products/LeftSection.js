import React from "react";
function LeftSection({
  imageURL,
  productName,
  productDiscription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container ">
      <div className="row p-5">
        <div className="col-4 ">
          <img src={imageURL} />
        </div>
        <div className="col-2"></div>
        <div className="col-6 p-5 mt-5">
          <h1> {productName}</h1>
          <p>{productDiscription}</p>
          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              {" "}
              try Demo →
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              learn More →
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg"></img>
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
              ></img>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
