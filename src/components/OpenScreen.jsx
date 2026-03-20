import React, { useState, useEffect } from "react";

const OpenScreen = ({ onEnter }) => {
  const [closing, setClosing] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 300);
  }, []);

  const handleEnter = () => {
    setClosing(true);
    setTimeout(() => {
      if (onEnter) onEnter();
    }, 900);
  };

  return (
    <div className={`openScreen ${closing ? "close" : ""}`}>

      {/* Sparkles */}
      <div className="sparkles">
        {[...Array(25)].map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* Content */}
      <div className={`contentWrapper premiumGlass ${show ? "fadeIn" : ""}`}>

        <p className="saveDate">Wedding Invitation</p>

        <h1 className="coupleNames goldText">
          Aryaa <span>&</span> Deepal
        </h1>

        <div className="divider fancyDivider"></div>

        <p className="tagline">
          Together with their families invite you to celebrate love
        </p>

        <button className="enterBtn premiumBtn" onClick={handleEnter}>
          <span>Open Invitation</span>
        </button>

      </div>
    </div>
  );
};

export default OpenScreen;