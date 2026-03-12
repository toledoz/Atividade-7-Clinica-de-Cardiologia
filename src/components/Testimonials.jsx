import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    text: "O atendimento na CardioVida superou todas as minhas expectativas. O Dr. Carlos é extremamente atencioso e a clínica é muito moderna.",
    author: "Maria Silva",
    location: "Brasília, DF"
  },
  {
    text: "Fiz meus exames de rotina e fui muito bem orientada. A equipe é pontual e os equipamentos são de última geração.",
    author: "João Pereira",
    location: "Águas Claras, DF"
  },
  {
    text: "Excelente clínica! Consegui agendar meu Holter rapidamente e o laudo saiu em tempo recorde. Recomendo muito.",
    author: "Lucia Santos",
    location: "Taguatinga, DF"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <h2 className="section-title">Depoimentos dos Pacientes</h2>
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <strong>{testimonial.author}</strong>
                <span>{testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
