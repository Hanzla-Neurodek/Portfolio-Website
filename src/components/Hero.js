import React, { useEffect, useState } from 'react';
import { FaDownload, FaGithub, FaLinkedin, FaEnvelope, FaCode, FaGraduationCap } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    // This would typically link to your actual resume PDF
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Replace with actual resume path
    link.download = 'Hanzla_Bin_Shakeel_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-pattern"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'animate-fadeInLeft' : ''}`}>
            <div className="hero-badge">
              <FaGraduationCap className="badge-icon" />
              <span>BS Computer Science Graduate</span>
            </div>
            
            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient">Hanzla Bin Shakeel</span>
            </h1>
            
            <h2 className="hero-subtitle">
              MERN Stack Web Developer | Full-Stack Developer | WordPress Expert
            </h2>
            
            <p className="hero-description">
              Motivated MERN Stack Web Developer with skills in Next.js, React.js, Node.js, TypeScript, and MongoDB. 
              Currently working as an Associate Web Developer at Neurodek, successfully delivered live client project 
              Clenova.co.uk. Passionate about clean code, problem-solving, and scalable web solutions.
            </p>
            
            <div className="hero-buttons">
              <button 
                className="btn btn-primary hero-btn"
                onClick={() => scrollToSection('projects')}
              >
                <FaCode className="btn-icon" />
                View My Work
              </button>
              
              <button 
                className="btn btn-secondary hero-btn"
                onClick={downloadResume}
              >
                <FaDownload className="btn-icon" />
                Download Resume
              </button>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Client Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">MERN</div>
                <div className="stat-label">Stack Developer</div>
              </div>
            </div>
          </div>
          
          <div className={`hero-image ${isVisible ? 'animate-fadeInRight' : ''}`}>
            <div className="image-container">
              <div className="profile-image">
                <img 
                  src="/IMG-20250910-WA0011.jpg" 
                  alt="Hanzla Bin Shakeel" 
                  className="profile-photo"
                />
                <div className="image-border"></div>
              </div>
              <div className="floating-elements">
                <div className="floating-element element-1">
                  <FaCode />
                </div>
                <div className="floating-element element-2">
                  <FaGraduationCap />
                </div>
                <div className="floating-element element-3">
                  <FaGithub />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-social">
          <a 
            href="https://www.linkedin.com/in/hanzla-bin-shakeel-746545269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://github.com/hanzlashakeel" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a 
            href="mailto:hanzlabinshakiil@gmail.com" 
            className="social-link"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;
