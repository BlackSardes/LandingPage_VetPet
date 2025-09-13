// Components/Hero.jsx
import React from "react";
import logo from "../assets/logo.png";
import "./../App.css";

const Hero = () => {
  return (
    <section className="hero hero-dark">
      <div className="hero-content">
        <div className="hero-badge">
          <span>2ª EDIÇÃO | RECIFE 2025</span>
        </div>
        
        <div className="hero-main-content">
          <div className="hero-text-content">
            <h1>
              O MAIOR EVENTO PARA <span className="highlight">EMPRESÁRIOS</span>
              <br />
              DO SETOR PET DO <span className="highlight">NORDESTE</span>
            </h1>
            <p className="event-description">
              Um dia inteiro de <span>imersão</span> em gestão, marketing e vendas
              para construir uma empresa <span>sólida e lucrativa</span>
            </p>
            
            <div className="hero-info-grid">
              <div className="info-item">
                <div className="info-icon">📅</div>
                <div className="info-text">
                  <h4>26 de outubro</h4>
                  <p>8h às 18h</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-text">
                  <h4>Recife Expo Center</h4>
                  <p>Recife, PE</p>
                </div>
              </div>
            </div>
            
            <div className="hero-cta">
              <a href="#tickets" className="cta-button primary">
                GARANTIR MEU INGRESSO ✅
              </a>
              <a href="#about" className="cta-button secondary">
                SAIBA MAIS ↓
              </a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-header">
                <span>1º LOTE</span>
                <div className="discount-badge">-30%</div>
              </div>
              <div className="card-price">
                <div className="old-price">R$ 197,00</div>
                <div className="new-price">R$ 97,00</div>
              </div>
              <div className="card-footer">
                <span>Vagas limitadas!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span>Scroll para explorar</span>
        <div className="indicator-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;