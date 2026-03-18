import React, { useState } from "react";

import img1 from "../assets/gallery/Img1.png";
import img2 from "../assets/gallery/Img2.png";
import img3 from "../assets/gallery/Img3.png";
import img4 from "../assets/gallery/Img4.png";
import img5 from "../assets/gallery/Img5.png";
import img6 from "../assets/gallery/Img6.png";

const Gallery = () => {

  const images = [img1, img2, img3, img4, img5, img6]; // ✅ FIX

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="gallerySection">

      <h2 className="galleryTitle">Memories</h2>

      <div className="galleryContainer">

        {/* SIDE THUMBNAILS */}
        <div className="thumbnailColumn">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`gallery-${index}`}
              className={`thumb ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* MAIN IMAGE */}
        <div className="mainPreview">
          <img src={images[activeIndex]} alt="preview" />
        </div>

      </div>

    </section>
  );
};

export default Gallery;