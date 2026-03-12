import React from 'react';
import './Services.css';

const servicesData = [
  {
    icon: '🫀',
    title: 'Consulta Cardiológica',
    description: 'Avaliação completa da saúde cardiovascular, com foco em prevenção e tratamento.'
  },
  {
    icon: '📊',
    title: 'Eletrocardiograma (ECG)',
    description: 'Exame rápido e indolor para monitorar a atividade elétrica do coração.'
  },
  {
    icon: '🎞️',
    title: 'Ecocardiograma',
    description: 'Ultrassom do coração para verificar a estrutura e o funcionamento das válvulas.'
  },
  {
    icon: '⏱️',
    title: 'Holter 24h',
    description: 'Monitoramento contínuo do ritmo cardíaco durante as atividades diárias.'
  },
  {
    icon: '🏃',
    title: 'Teste Ergométrico',
    description: 'Avaliação da resposta cardiovascular sob esforço físico controlado.'
  },
  {
    icon: '🩺',
    title: 'MAPA 24h',
    description: 'Monitoramento ambulatorial da pressão arterial por um período de 24 horas.'
  }
];

const Services = () => {
  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h4 className="service-title">{service.title}</h4>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
