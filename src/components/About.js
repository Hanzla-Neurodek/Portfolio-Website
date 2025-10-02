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
                A passionate computer science graduate with a strong foundation in software development 
                and a deep love for creating innovative solutions. My journey in technology began with 
                curiosity and has evolved into a comprehensive understanding of how code can solve 
                real-world problems.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <FaAward className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Academic Excellence</h4>
                  <p>
                    While my overall CGPA of 2.88 reflects my academic journey, my final year project 
                    stands as a testament to my capabilities when fully engaged with a project.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <FaRocket className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Perfect Project Score</h4>
                  <p>
                    Achieving a perfect 4.0 GPA in my final year project demonstrated my ability to 
                    plan, execute, and deliver high-quality technical solutions.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <FaCode className="highlight-icon" />
                <div className="highlight-content">
                  <h4>Technical Passion</h4>
                  <p>
                    My passion for technology extends beyond the classroom. I enjoy building web 
                    applications, learning new frameworks, and contributing to meaningful projects.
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
                  <p className="university">[Your University Name]</p>
                  <div className="education-stats">
                    <div className="stat">
                      <span className="stat-label">Overall CGPA:</span>
                      <span className="stat-value">2.88</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Final Year Project GPA:</span>
                      <span className="stat-value success">4.0</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Graduation Year:</span>
                      <span className="stat-value">[Your Graduation Year]</span>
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
                  <h4>Programming Languages</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">Python</span>
                    <span className="skill-tag">Java</span>
                    <span className="skill-tag">JavaScript</span>
                    <span className="skill-tag">C++</span>
                    <span className="skill-tag">HTML/CSS</span>
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Frameworks & Tools</h4>
                  <div className="skill-tags">
                    <span className="skill-tag">React</span>
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">Django</span>
                    <span className="skill-tag">Git</span>
                    <span className="skill-tag">MySQL</span>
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
              I'm seeking opportunities in software development, web development, or related technical 
              roles where I can apply my skills to meaningful projects, learn from experienced developers, 
              and contribute to innovative solutions in the tech industry.
            </p>
            <div className="goals-list">
              <div className="goal-item">
                <FaRocket className="goal-icon" />
                <span>Apply technical skills to real-world problems</span>
              </div>
              <div className="goal-item">
                <FaUser className="goal-icon" />
                <span>Learn from experienced professionals</span>
              </div>
              <div className="goal-item">
                <FaCode className="goal-icon" />
                <span>Contribute to innovative tech solutions</span>
              </div>
              <div className="goal-item">
                <FaGraduationCap className="goal-icon" />
                <span>Continue growing as a developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
