import React, { useEffect, useState } from 'react';
import { 
  FaBriefcase, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaLaptopCode,
  FaCheckCircle,
  FaBuilding
} from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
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

    const element = document.getElementById('experience');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const experiences = [
    {
      id: 1,
      title: "Web Developer",
      company: "Neurodek",
      location: "Johar Town, Lahore",
      type: "Onsite - Full Time",
      period: "July 2025 - Present",
      current: true,
      description: "Currently working as an Associate Web Developer specializing in MERN Stack, Next.js, Supabase, MongoDB, Firebase, and PostgreSQL.",
      achievements: [
        "Inducted as a Paid Web Developer Intern and promoted after one month",
        "Successfully built and delivered Clenova.co.uk (forms.clenova.co.uk) to UK-based client",
        "Developed full-stack React + TypeScript SaaS application with 13 business forms",
        "Implemented digital signatures, image upload/compression, PDF generation, and email system",
        "Created mobile-first design with draft auto-saving and document management",
        "Working on multiple real-time applications using modern tech stack"
      ],
      technologies: ["React", "TypeScript", "Next.js", "Supabase", "PostgreSQL", "Firebase", "MongoDB"]
    },
    {
      id: 2,
      title: "Freelance Web Developer",
      company: "Upwork",
      location: "Remote",
      type: "Freelance - Contract",
      period: "December 2024 - September 2025",
      current: false,
      description: "Specialized in WordPress and MERN Stack development for global clients. Built custom websites, e-commerce platforms, and web applications.",
      achievements: [
        "Delivered 4+ client projects with 100% satisfaction rate",
        "Built Exomerce.co - E-commerce/digital service platform (March - June 2025)",
        "Developed MedAlign Solutions healthcare consultancy website (March 2025)",
        "Created VLT Advisors financial consultancy website (January 2025)",
        "Implemented SEO optimization and performance enhancements",
        "Provided ongoing maintenance and support for client websites"
      ],
      technologies: ["WordPress", "React", "Node.js", "MongoDB", "Express.js", "PHP", "MySQL"]
    },
    {
      id: 3,
      title: "Web Developer Intern",
      company: "Digital Empowerment Network (DEN)",
      location: "Remote",
      type: "Internship",
      period: "June 2025 - July 2025",
      current: false,
      description: "Learned fundamentals of web development and built responsive websites. Gained hands-on experience with HTML, CSS, JavaScript, and modern web development practices.",
      achievements: [
        "Completed comprehensive web development training program",
        "Learned HTML, CSS, and JavaScript fundamentals",
        "Built personal portfolio website from scratch",
        "Gained experience in responsive design and best practices",
        "Successfully completed all assigned projects and tasks"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    }
  ];

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            My journey in web development - from internship to delivering live client projects
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`experience-item ${isVisible ? 'animate-fadeInUp' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>

              <div className="experience-card card">
                <div className="card-header-experience">
                  <div className="header-top">
                    <div className="title-group">
                      <h3 className="experience-title">
                        <FaBriefcase className="title-icon" />
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <span className="current-badge">Current</span>
                      )}
                    </div>
                    <div className="company-info">
                      <h4 className="company-name">
                        <FaBuilding className="company-icon" />
                        {exp.company}
                      </h4>
                    </div>
                  </div>
                  
                  <div className="header-meta">
                    <span className="meta-item">
                      <FaCalendarAlt className="meta-icon" />
                      {exp.period}
                    </span>
                    <span className="meta-item">
                      <FaMapMarkerAlt className="meta-icon" />
                      {exp.location}
                    </span>
                    <span className="meta-item type-badge">
                      <FaLaptopCode className="meta-icon" />
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="experience-content">
                  <p className="experience-description">{exp.description}</p>

                  <div className="achievements-section">
                    <h5 className="achievements-title">Key Achievements:</h5>
                    <ul className="achievements-list">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="achievement-item">
                          <FaCheckCircle className="achievement-icon" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies-section">
                    <h5 className="tech-title">Technologies:</h5>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`experience-summary ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="summary-card card">
            <h3>Career Summary</h3>
            <p>
              With over a year of professional experience in web development, I've successfully 
              delivered multiple live client projects and contributed to real-world applications. 
              My expertise spans from MERN Stack development to WordPress customization, always 
              focused on delivering high-quality, scalable solutions.
            </p>
            <div className="summary-stats">
              <div className="stat-box">
                <div className="stat-number">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">5+</div>
                <div className="stat-label">Client Projects</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">3</div>
                <div className="stat-label">Companies</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

