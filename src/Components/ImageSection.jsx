// Components/ImageSection.jsx
import React from "react";
import "../App.css";
import mentores2 from "../assets/mentores2.png";

const ImageSection = () => {
  return (
    <section className="image-section">
      <div className="container">
        <div className="image-content">
          <img
            src={mentores2}
            alt="Mentores Vet & Pet Day"
            className="image-section-img"
          />
          <div className="image-caption">
            <h3>Conheça os mentores que vão transformar seu negócio</h3>
            <p>Especialistas com anos de experiência no mercado pet</p>
            <a href="#mentors" className="cta-button secondary">
              Ver todos os mentores
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;