// Components/FaqSection.jsx
import React, { useState } from "react";
import "../App.css";

const faqs = [
  {
    question: "Porque eu deveria participar do Vet & Pet Day?",
    answer:
      "Porque é o maior evento de gestão, marketing e vendas do setor Pet no Nordeste. Você terá acesso a conteúdo prático com quem realmente faz e aplica no dia a dia. É a oportunidade perfeita para acelerar seu crescimento com estratégias testadas e aprovadas."
  },
  {
    question: "Mas eu já sei bastante sobre gestão e mercado, vale a pena?",
    answer:
      "Sim! Mesmo gestores experientes terão acesso a novas tendências, estratégias atualizadas e networking com empresários do setor. Os conteúdos são aprofundados e focados em cases reais de sucesso, trazendo insights valiosos mesmo para quem já tem experiência."
  },
  {
    question: "E se eu não conhecer ninguém no evento?",
    answer:
      "Não tem problema. O evento é especificamente desenhado para gerar conexões valiosas. Teremos dinâmicas de networking, sessões de perguntas e respostas, e espaços específicos para interação. No final do dia, você sairá com uma rede de contatos sólida no setor."
  },
  {
    question: "E se minha equipe não conseguir segurar sem mim?",
    answer:
      "Esse é justamente um sinal de que você precisa participar! Vamos mostrar como estruturar processos para sua empresa funcionar sem depender apenas de você. Além disso, o retorno do evento em forma de estratégias aplicáveis compensará qualquer ausência."
  },
  {
    question: "Há descontos para grupos ou equipes?",
    answer:
    "Sim! Oferecemos condições especiais para grupos a partir de 3 pessoas. Entre em contato com nossa equipe pelo email contato@vetpetday.com para saber mais sobre descontos progressivos para equipes."
  },
  {
    question: "O evento será gravado?",
    answer:
      "As palestras principais serão gravadas e disponibilizadas para os participantes por um período limitado. No entanto, as sessões de networking e workshops práticos são experiências presenciais exclusivas."
  }
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2>
            Perguntas <span className="accent">Frequentes</span>
          </h2>
          <p className="section-subtitle">
            Tire todas suas dúvidas sobre o Vet & Pet Day
          </p>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? "open" : ""}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                <h4>{faq.question}</h4>
                <div className="faq-icon">
                  {openIndex === index ? "−" : "+"}
                </div>
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="faq-cta">
          <h3>Ainda com dúvidas?</h3>
          <p>Entre em contato com nossa equipe pelo email:</p>
          <a href="mailto:contato@vetpetday.com" className="cta-button secondary">
            contato@vetpetday.com
          </a>
        </div>
        
        <div className="credits">
          <p>
            <strong>Arquitetura:</strong> Vitor Blid <br />
            <strong>Desenvolvimento:</strong> Luciano Brito
          </p>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;