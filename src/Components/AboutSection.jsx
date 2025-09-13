// Components/AboutSection.jsx
import React from "react";
import "../App.css";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2>
            Por que o <span className="accent">Vet & Pet Day</span> é diferente 
            dos outros eventos do mercado pet?
          </h2>
          <p className="section-subtitle">
            Um evento exclusivo para líderes que buscam resultados reais
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-images">
            <div className="image-stack">
              <div className="image-wrapper main-image">
                <img src={img1} alt="Palestra Vet & Pet Day" />
                <div className="image-overlay">
                  <span>Conteúdo de alto nível</span>
                </div>
              </div>
              <div className="image-wrapper secondary-image">
                <img src={img2} alt="Plateia Vet & Pet Day" />
              </div>
              <div className="image-wrapper tertiary-image">
                <img src={img3} alt="Networking Vet & Pet Day" />
                <div className="image-overlay">
                  <span>Networking estratégico</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-text">
            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">🚀</div>
                <div className="feature-content">
                  <h3>Foco em resultados</h3>
                  <p>
                    O Vet & Pet Day não é um evento convencional porque não foi criado
                    para encher auditório com conteúdo raso. Ele é um encontro exclusivo,
                    estratégico e de alto nível, feito para empresários que já estão no
                    jogo e querem acelerar crescimento, lucratividade e inovação.
                  </p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">💡</div>
                <div className="feature-content">
                  <h3>Conteúdo aplicável</h3>
                  <p>
                    Aqui você não perde tempo com teorias ou discursos motivacionais: sai
                    com estratégias aplicáveis, conexões valiosas e oportunidades de
                    negócios reais.
                  </p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">👑</div>
                <div className="feature-content">
                  <h3>Liderança e inovação</h3>
                  <p>
                    É o evento onde os líderes do setor pet se encontram para ditar
                    tendências, não para segui-las.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-number">300+</span>
                <span className="stat-label">Empresários</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Mentores</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Foco Nordeste</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;