import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h5>Endereço</h5>
                <p>SGAS 610, Conjunto F - Asa Sul, Brasília - DF, 70200-700</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h5>Telefone</h5>
                <p>(61) 3344-5050</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h5>E-mail</h5>
                <p>contato@cardiovida.com.br</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">⏰</span>
              <div>
                <h5>Horário de Atendimento</h5>
                <p>Segunda à Sexta: 08:00 - 18:00<br/>Sábado: 08:00 - 12:00</p>
              </div>
            </div>
          </div>
          
          <div className="contact-cta">
            <div className="cta-card">
              <h3>Agende sua Consulta</h3>
              <p>Envie uma mensagem diretamente para nosso WhatsApp e receba um atendimento prioritário.</p>
              <a href="https://wa.me/556133445050" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <span className="whatsapp-icon">📱</span> Agendar via WhatsApp
              </a>
              <p className="cta-note">Ou se preferir, ligue para nós!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
