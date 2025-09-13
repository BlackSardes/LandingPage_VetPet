// Components/MentorSection.jsx
import React from "react";
import "../App.css";

const MentorSection = () => {
  const mentors = [
    { name: "Vitor Blid", specialty: "Arquitetura e Gestão", photo: "" },
    { name: "Luciano Brito", specialty: "Desenvolvimento e Tech", photo: "" },
    { name: "Ana Silva", specialty: "Marketing Veterinário", photo: "" },
    { name: "Carlos Mendes", specialty: "Vendas no Setor Pet", photo: "" },
    { name: "Marina Costa", specialty: "Expansão de Franquias", photo: "" },
    { name: "Ricardo Almeida", specialty: "Gestão Financeira", photo: "" },
    { name: "Fernanda Lima", specialty: "Customer Success", photo: "" },
    { name: "Roberto Santos", specialty: "Logística e Distribuição", photo: "" },
    { name: "Patrícia Oliveira", specialty: "Branding Pet", photo: "" },
    { name: "José Carvalho", specialty: "E-commerce Pet", photo: "" },
  ];

  return (
    <section id="mentors" className="mentors-section">
      <div className="container">
        <div className="section-header">
          <h2>
            Aprenda com os <span className="accent">maiores especialistas</span> do mercado
          </h2>
          <p className="section-subtitle">
            Mentores que estão na prática e transformando negócios no setor pet
          </p>
        </div>
        
        <div className="mentors-grid">
          {mentors.map((mentor, index) => (
            <div key={index} className="mentor-card">
              <div className="mentor-image">
                <div className="placeholder-photo">
                  <span>{mentor.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="mentor-overlay">
                  <div className="social-links">
                    <a href="#" aria-label="LinkedIn">in</a>
                    <a href="#" aria-label="Instagram">ig</a>
                  </div>
                </div>
              </div>
              <div className="mentor-info">
                <h3>{mentor.name}</h3>
                <p>{mentor.specialty}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mentors-cta">
          <p className="cta-text">
            Esses especialistas vão compartilhar estratégias que aplicaram em seus negócios 
            e que geraram resultados reais
          </p>
          <a href="#tickets" className="cta-button primary">
            Quero aprender com eles!
          </a>
        </div>
      </div>
    </section>
  );
};

export default MentorSection;