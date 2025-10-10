import React, { useEffect, useState } from 'react';
import { FaGraduationCap, FaCode, FaLightbulb, FaRocket, FaUser, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about my journey, education, and passion for technology
          </p>
        </div>

        <div className="about-content">
          <div className={`about-text ${isVisible ? 'animate-fadeInLeft' : ''}`}>
            <div className="about-intro">
              <h3>Hello! I'm Hanzla Bin Shakeel</h3>
              <p>
                Motivated MERN Stack Web Developer with expertise in Next.js, React.js, Node.js, TypeScript, and MongoDB. 
                Currently working as an Associate Web Developer at Neurodek, where I successfully delivered the live client 
                project Clenova.co.uk. I specialize in developing websites using WordPress (themes & custom) and building 
                scalable web solutions using modern technologies including Supabase, Firebase, and PostgreSQL.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <FaAward className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Professional Experience</h4>
                  <p>
                    Currently working at Neurodek as an Associate Web Developer. Successfully delivered 
                    Clenova.co.uk, a full-stack React + TypeScript SaaS application with 13 business forms, 
                    digital signatures, and comprehensive document management.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <FaRocket className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Freelance Success</h4>
                  <p>
                    Experienced freelancer on Upwork (Dec 2024 - Sept 2025) specializing in WordPress and 
                    MERN Stack development. Delivered multiple client projects including e-commerce platforms 
                    and healthcare consultancy websites with modern designs and SEO optimization.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <FaCode className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Technical Excellence</h4>
                  <p>
                    Passionate about clean code, problem-solving, and scalable web solutions. Skilled in 
                    full-stack development with MERN/PERN stacks, creating responsive, user-friendly 
                    applications tailored to client needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`about-details ${isVisible ? 'animate-fadeInRight' : ''}`}>
            <div className="education-card card">
              <div className="card-header">
                <FaGraduationCap className="card-icon" />
                <h3>Education</h3>
              </div>
              <div className="education-details">
                <div className="education-item">
                  <h4>Bachelor of Science in Computer Science</h4>
                  <p className="university">University of Mianwali, Pakistan</p>
                  <div className="education-stats">
                    <div className="stat">
                      <span className="stat-label">Duration:</span>
                      <span className="stat-value">July 2021 - June 2025</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Final Year Project:</span>
                      <span className="stat-value success">4.0 GPA (MEDCONNECT)</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Focus Areas:</span>
                      <span className="stat-value">Web Dev, AI, ML, DSA</span>
                    </div>
                  </div>
                  <p style={{marginTop: '10px', fontSize: '14px'}}>
                    Completed coursework in Web Development, Artificial Intelligence, Machine Learning, 
                    App Development, Automata Theory, Data Structures & Algorithms, and Databases.
                  </p>
                </div>
                <div className="education-item" style={{marginTop: '20px'}}>
                  <h4>FSC Pre-Engineering</h4>
                  <p className="university">PAEC Model College for Boys, Chashma Mianwali</p>
                  <div className="education-stats">
                    <div className="stat">
                      <span className="stat-label">Duration:</span>
                      <span className="stat-value">March 2018 - March 2020</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Major Subjects:</span>
                      <span className="stat-value">Math, Chemistry, Physics</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="skills-preview card">
              <div className="card-header">
                <FaCode className="card-icon" />
                <h3>Technical Skills</h3>
              </div>
              <div className="skills-grid">
                <div className="skill-category">
                  <h4>Frontend & Backend</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">Next.js</span>
                    <span className="skill-tag">React.js</span>
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">TypeScript</span>
                    <span className="skill-tag">Express.js</span>
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Databases & CMS</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">MongoDB</span>
                    <span className="skill-tag">PostgreSQL</span>
                    <span className="skill-tag">Supabase</span>
                    <span className="skill-tag">Firebase</span>
                    <span className="skill-tag">WordPress</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`about-goals ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="goals-card card">
            <div className="card-header">
              <FaLightbulb className="card-icon" />
              <h3>Career Goals & Aspirations</h3>
            </div>
            <p>
              To obtain a challenging position as a Full-Stack / MERN Stack / WordPress Web Developer in a 
              growth-oriented organization where I can utilize my technical skills in Next.js, React.js, Node.js, 
              WordPress and database management, contribute to innovative projects, and continuously expand my 
              knowledge in emerging web technologies while delivering high-quality, scalable software solutions.
            </p>
            <div className="goals-list">
              <div className="goal-item">
                <FaRocket className="goal-icon" />
                <span>Deliver high-quality, scalable web solutions</span>
              </div>
              <div className="goal-item">
                <FaUser className="goal-icon" />
                <span>Contribute to innovative projects</span>
              </div>
              <div className="goal-item">
                <FaCode className="goal-icon" />
                <span>Expand knowledge in emerging technologies</span>
              </div>
              <div className="goal-item">
                <FaGraduationCap className="goal-icon" />
                <span>Grow as a Full-Stack Developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
