import React from 'react';
import { FaHeart, FaLinkedin, FaGithub, FaTwitter, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/hanzla-bin-shakeel-746545269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "#0077B5"
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      url: "https://github.com/hanzlashakeel",
      color: "#333"
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
      url: "https://twitter.com/hanzlashakeel",
      color: "#1DA1F2"
    },
    {
      icon: <FaEnvelope />,
      name: "Email",
      url: "mailto:hanzlabinshakiil@gmail.com",
      color: "#EA4335"
    }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <h3 className="brand-name">Hanzla Bin Shakeel</h3>
              <p className="brand-description">
                MERN Stack Web Developer | Full-Stack Developer | WordPress Expert. 
                Currently working at Neurodek. Passionate about clean code and scalable solutions.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color }}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-links">
              <h4 className="links-title">Quick Links</h4>
              <ul className="links-list">
                {quickLinks.map((link, index) => (
                  <li key={index} className="links-item">
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="footer-link"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-contact">
              <h4 className="contact-title">Get In Touch</h4>
              <div className="contact-info">
                <p className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <a href="mailto:hanzlabinshakiil@gmail.com">hanzlabinshakiil@gmail.com</a>
                </p>
                <p className="contact-item">
                  <FaLinkedin className="contact-icon" />
                  <a 
                    href="https://www.linkedin.com/in/hanzla-bin-shakeel-746545269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    LinkedIn Profile
                  </a>
                </p>
                <p className="contact-item">
                  <FaGithub className="contact-icon" />
                  <a 
                    href="https://github.com/hanzlashakeel" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    GitHub Profile
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>
                © {currentYear} Hanzla Bin Shakeel. Made with{' '}
                <FaHeart className="heart-icon" /> and React.
              </p>
            </div>
            <div className="footer-stats">
              <span className="stat-item">
                <strong>5+</strong> Client Projects
              </span>
              <span className="stat-item">
                <strong>MERN</strong> Stack Developer
              </span>
            </div>
          </div>
        </div>
      </div>

      <button 
        className="scroll-to-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;
