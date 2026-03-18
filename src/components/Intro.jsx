import React from "react";
import Floral from "../assets/bg-floral.png";

const Intro = () => {
  return (
    <div className="introContainer">

      {/* Background sparkles */}
      <div className="sparkles">
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* FULL PAGE FLORAL FRAME */}
      <div className="floralFrameFull">
        <img src={Floral} alt="floral frame" />
      </div>

      {/* CENTER CONTENT */}
      <div className="contentWrapper">

        <div className="imageWrapper">
          <img src="/couples.png" alt="couple" />
        </div>

        <p className="saveDate">Save the Date</p>

        <h1 className="coupleNames">Aryaa & Deepal </h1>

        <div className="divider"></div>

        <p className="weddingDate">12 December 2026</p>

        <p className="tagline">
          Together with their families invite you to celebrate their wedding
        </p>

      </div>

    </div>
  );
};

export default Intro;