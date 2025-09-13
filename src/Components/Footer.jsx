// Components/Footer.jsx
import React from "react";
import "../App.css";

const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Vet & Pet Day</h3>
            <p>O maior evento para empresários do setor pet do Nordeste</p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Evento</h4>
              <a href="#about">Sobre</a>
              <a href="#experience">Experiência</a>
              <a href="#mentors">Mentores</a>
              <a href="#tickets">Ingressos</a>
            </div>
            
            <div className="link-group">
              <h4>Suporte</h4>
              <a href="#faq">FAQ</a>
              <a href="mailto:contato@vetpetday.com">Contato</a>
              <a href="#">Política de Reembolso</a>
            </div>
            
            <div className="link-group">
              <h4>Legal</h4>
              <a href="#">Termos de Uso</a>
              <a href="#">Política de Privacidade</a>
            </div>
          </div>
          
          <div className="footer-newsletter">
            <h4>Fique por dentro</h4>
            <p>Receba informações sobre próximos eventos e novidades</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Seu melhor email" />
              <button type="submit">Inscrever</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="social-links">
            <a href="#" aria-label="Instagram">📱</a>
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="YouTube">🎥</a>
            <a href="#" aria-label="Facebook">👥</a>
          </div>
          
          <div className="copyright">
            <p>
              © {new Date().getFullYear()} Vet & Pet Day - Todos os direitos reservados. <br />
              <a href="mailto:contato@vetpetday.com">contato@vetpetday.com</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;