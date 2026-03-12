import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text animate-fade-in">
          <h1 className="hero-title">Cuide do seu Coração com quem é Especialista</h1>
          <p className="hero-subtitle">
            Tecnologia de ponta e humanismo para o diagnóstico e tratamento das doenças cardiovasculares. Agende sua consulta hoje mesmo.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">Agendar Consulta</a>
            <a href="#services" className="btn btn-secondary">Nossos Serviços</a>
          </div>
        </div>
        <div className="hero-image animate-fade-in">
          {/* Fictional image placeholder or generated image */}
          <div className="hero-image-placeholder">
             <span className="heart-icon">❤️</span>
             <div className="pulse-circle"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
