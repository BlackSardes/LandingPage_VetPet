// Components/Header.jsx
import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import "./../App.css";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="top-alert">
        <div className="alert-content">
          <span className="pulse-alert">⚠️ ATENÇÃO</span> 
          <span>Os ingressos do 1º LOTE estão acabando!</span>
          <div className="countdown">Últimas 12 horas!</div>
        </div>
      </div>

      <header className={`header ${isScrolled ? "scrolled" : ""}`}>
        <div className="logo">
          <img src={logo} alt="Vet & Pet Day Logo" />
        </div>
        <nav className="nav">
          <a href="#about">Sobre</a>
          <a href="#experience">Experiência</a>
          <a href="#mentors">Mentores</a>
          <a href="#tickets">Ingressos</a>
          <a href="#faq">FAQ</a>
          <a href="#footer">Contato</a>
        </nav>
        <button className="mobile-menu-btn">☰</button>
      </header>
    </>
  );
};

export default Header;