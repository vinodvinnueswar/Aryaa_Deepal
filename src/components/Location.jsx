import React from "react";

const Location = () => {
  return (
    <section className="locationSection">

      <h2 className="locationTitle">Venue</h2>

      <div className="locationCard">

        <p className="inviteLine">
          With love and joy, we invite you to celebrate at
        </p>

        <h3 className="venueName">
          Sri Convention Hall
        </h3>

        <p className="venueAddress">
          MG Road, Vijayawada <br />
          Andhra Pradesh, India
        </p>

        <p className="venueNote">
          We look forward to welcoming you to a beautiful evening
          filled with love, laughter, and celebration.
        </p>

        {/* MAP */}
        <div className="mapWrapper">
          <iframe
            src="https://www.google.com/maps?q=Sri+Convention+Hall+Vijayawada&output=embed"
            title="map"
            loading="lazy"
          ></iframe>
        </div>

        {/* BUTTONS */}
        <div className="locationActions">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btnPrimary"
          >
            Open in Google Maps
          </a>

          <button className="btnSecondary">
            Get Directions
          </button>
        </div>

      </div>

    </section>
  );
};

export default Location;