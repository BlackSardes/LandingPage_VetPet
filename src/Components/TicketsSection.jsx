// Components/TicketsSection.jsx
import React, { useState, useEffect } from "react";
import "../App.css";

const TicketsSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const tickets = [
    {
      type: "bronze",
      name: "Ingresso BRONZE",
      description: "A porta de entrada para o maior encontro de empresários do mercado pet.",
      price: 97,
      installments: 10.03,
      features: [
        "Acesso a todas as palestras",
        "Certificado online com a contabilidade autenticada de horas",
        "Acesso ao Food Park"
      ],
      highlight: false
    },
    {
      type: "silver",
      name: "Ingresso PRATA",
      description: "Acesso à área VIP exclusiva dos mentores e convidados. Networking garantido.",
      price: 297,
      installments: 30.72,
      features: [
        "Todos os benefícios do ingresso Bronze",
        "Acesso à área VIP exclusiva",
        "Coffee break diferenciado",
        "Material exclusivo"
      ],
      highlight: false
    },
    {
      type: "experience",
      name: "Ingresso EXPERIENCE",
      description: "Imersão ainda mais intensa com mentores. Networking exclusivo e benefícios premium.",
      price: 397,
      installments: 41.06,
      features: [
        "Todos os benefícios do ingresso Prata",
        "Acesso ao camarote exclusivo",
        "Foto profissional com os mentores",
        "Acesso aos bastidores no dia do evento",
        "Jantar exclusivo com os palestrantes"
      ],
      highlight: true
    }
  ];

  return (
    <section id="tickets" className="tickets-section">
      <div className="container">
        <div className="section-header">
          <h2>
            Garanta seu ingresso com <span className="accent">preço de lançamento</span>
          </h2>
          <p className="section-subtitle">
            Valor especial por tempo limitado - Menor preço do mercado!
          </p>
        </div>

        <div className="offer-timer">
          <div className="timer-header">
            <h3>OFERTA POR TEMPO LIMITADO</h3>
            <div className="discount-badge">-30% OFF</div>
          </div>
          <div className="timer-content">
            <p>Esta oferta especial termina em:</p>
            <div className="countdown">
              <div className="time-block">
                <span className="time-value">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="time-label">Horas</span>
              </div>
              <div className="time-separator">:</div>
              <div className="time-block">
                <span className="time-value">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="time-label">Minutos</span>
              </div>
              <div className="time-separator">:</div>
              <div className="time-block">
                <span className="time-value">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="time-label">Segundos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="tickets-grid">
          {tickets.map((ticket, index) => (
            <div key={index} className={`ticket-card ${ticket.type} ${ticket.highlight ? 'highlight' : ''}`}>
              {ticket.highlight && <div className="popular-badge">MAIS POPULAR</div>}
              <div className="ticket-header">
                <h3>{ticket.name}</h3>
                <p>{ticket.description}</p>
              </div>
              
              <div className="ticket-features">
                <ul>
                  {ticket.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="ticket-price">
                <div className="price-installments">
                  <span className="installments">12x de</span>
                  <span className="value">R$ {ticket.installments.toFixed(2)}</span>
                </div>
                <div className="price-cash">
                  <span>ou R$ {ticket.price},00 à vista</span>
                </div>
              </div>
              
              <div className="ticket-cta">
                <a href={`/comprar/${ticket.type}`} className="cta-button primary">
                  GARANTIR INGRESSO ✅
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="payment-info">
          <div className="payment-methods">
            <h4>Formas de pagamento:</h4>
            <div className="methods-list">
              <span>💳 Cartão de Crédito</span>
              <span>📄 Pix</span>
              <span>🧾 Boleto</span>
            </div>
          </div>
          <div className="guarantee">
            <div className="guarantee-icon">🔒</div>
            <div className="guarantee-text">
              <h4>Garantia de 7 dias</h4>
              <p>Se você não gostar do evento, devolvemos seu dinheiro!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TicketsSection;