import React from 'react';
import './Team.css';

const teamData = [
  {
    name: 'Dr. Carlos Santos',
    specialty: 'Cardiologia Clínica',
    desc: 'Especialista em prevenção cardiovascular e hipertensão arterial com mais de 20 anos de atuação.',
    photo: '/doctor1.png'
  },
  {
    name: 'Dra. Ana Oliveira',
    specialty: 'Ecocardiografia',
    desc: 'Doutora em Cardiologia, especialista em exames de imagem e diagnóstico de valvulopatias.',
    photo: '/doctor2.png'
  },
  {
    name: 'Dr. Ricardo Lima',
    specialty: 'Arritmologia',
    desc: 'Especialista em distúrbios do ritmo cardíaco, com foco em implante de marcapassos e ablação.',
    photo: null // Placeholder for now
  }
];

const Team = () => {
  return (
    <section id="team" className="section team">
      <div className="container">
        <h2 className="section-title">Nossos Especialistas</h2>
        <div className="team-grid">
          {teamData.map((member, index) => (
            <div key={index} className="team-card">
              <div className="member-photo">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} className="doctor-img" />
                ) : (
                  <span className="photo-placeholder">👤</span>
                )}
              </div>
              <div className="member-info">
                <h4 className="member-name">{member.name}</h4>
                <p className="member-specialty">{member.specialty}</p>
                <p className="member-desc">{member.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
