import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">Sobre a Clínica</h2>
        <div className="about-grid">
          <div className="about-content">
            <h3>Nossa História</h3>
            <p>
              Fundada em 2010, a CardioVida nasceu com o propósito de oferecer um atendimento cardiológico de excelência, unindo tecnologia avançada e um olhar humanizado. Somos referência em diagnósticos precisos e tratamentos personalizados.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Anos de Experiência</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10k+</span>
                <span className="stat-label">Pacientes Atendidos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20+</span>
                <span className="stat-label">Especialistas</span>
              </div>
            </div>
          </div>
          <div className="about-mission">
            <div className="mission-card">
              <h4>Missão</h4>
              <p>Promover a saúde cardiovascular com ética, qualidade e compaixão.</p>
            </div>
            <div className="mission-card">
              <h4>Visão</h4>
              <p>Ser a clínica cardiológica de referência em inovação e cuidado ao paciente.</p>
            </div>
            <div className="mission-card">
              <h4>Valores</h4>
              <p>Ética, Transparência, Humanismo e Excelência Médica.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
