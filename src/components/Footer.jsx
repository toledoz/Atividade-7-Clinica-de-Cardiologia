import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <span className="logo-icon">❤️</span>
            <span className="logo-text">CardioVida</span>
          </a>
          <p>Cuidando do seu coração com excelência e dedicação desde 2010.</p>
        </div>
        
        <div className="footer-links">
          <h4>Links Úteis</h4>
          <ul>
            <li><a href="#about">Sobre Nós</a></li>
            <li><a href="#services">Serviços</a></li>
            <li><a href="#team">Especialistas</a></li>
            <li><a href="#contact">Contato</a></li>
          </ul>
        </div>
        
        <div className="footer-social">
          <h4>Siga-nos</h4>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">IN</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} CardioVida Clínica de Cardiologia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
