// Components/ExperienceSection.jsx
import React from "react";
import "../App.css";
import exp1 from "../assets/exp1.jpg";
import exp2 from "../assets/exp2.jpg";
import exp3 from "../assets/exp3.jpg";
import exp4 from "../assets/exp4.jpg";
import exp5 from "../assets/exp5.jpg";
import exp6 from "../assets/exp6.jpg";
import exp_total from "../assets/exp_total.png";

const ExperienceSection = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2>
            Viva a experiência <span className="accent">Vet & Pet Day</span>
          </h2>
          <p className="section-subtitle">
            Mais do que um evento, uma imersão transformadora
          </p>
        </div>
        
        <div className="experience-grid">
          <div className="experience-card large-card">
            <img src={exp_total} alt="Visão geral do evento" />
            <div className="card-content">
              <h3>Ambiente exclusivo</h3>
              <p>Um espaço projetado para conexões de alto nível e aprendizado intensivo</p>
              <div className="card-badge">Destaque</div>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp1} alt="Networking" />
            <div className="card-content">
              <h3>Networking estratégico</h3>
              <p>Conecte-se com os principais players do mercado pet nordestino</p>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp2} alt="Empresários reunidos" />
            <div className="card-content">
              <h3>+300 empresários</h3>
              <p>O maior encontro de líderes do setor pet da região</p>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp3} alt="Participantes" />
            <div className="card-content">
              <h3>Todos os estados</h3>
              <p>Representantes de todo Nordeste em um só lugar</p>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp4} alt="Auditório" />
            <div className="card-content">
              <h3>Auditório premium</h3>
              <p>Estrutura de primeira linha para sua experiência</p>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp5} alt="Palestra" />
            <div className="card-content">
              <h3>Conteúdo exclusivo</h3>
              <p>Palestras que entregam valor real e aplicável</p>
            </div>
          </div>
          
          <div className="experience-card">
            <img src={exp6} alt="Plateia" />
            <div className="card-content">
              <h3>Interação real</h3>
              <p>Momento de tirar dúvidas e aprofundar conhecimentos</p>
            </div>
          </div>
        </div>
        
        <div className="experience-cta">
          <a href="#tickets" className="cta-button">
            Quero viver essa experiência! 🚀
          </a>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;