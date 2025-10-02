import React, { useEffect, useState } from 'react';
import { 
  FaGithub, 
  FaExternalLinkAlt, 
  FaCode, 
  FaDatabase, 
  FaMobile, 
  FaDesktop,
  FaAward,
  FaCalendarAlt,
  FaUser,
  FaCogs
} from 'react-icons/fa';
import { SiPython, SiJavascript, SiReact, SiNodedotjs, SiDjango, SiMysql, SiMongodb } from 'react-icons/si';
import './Projects.css';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('projects');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "Final Year Project - [Your Project Name]",
      subtitle: "4.0 GPA Achievement",
      description: "A comprehensive software solution that addresses real-world problems through innovative technology implementation. This project demonstrates advanced programming skills, system design capabilities, and practical problem-solving approaches.",
      longDescription: "This final year project represents the culmination of my computer science education, showcasing my ability to design, develop, and implement a complete software solution. The project involved extensive research, planning, and execution, resulting in a fully functional system that meets all specified requirements and exceeds expectations.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "Python", icon: <SiPython /> },
        { name: "Django", icon: <SiDjango /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "HTML/CSS", icon: <FaCode /> }
      ],
      features: [
        "User authentication and authorization",
        "Real-time data processing",
        "Responsive web interface",
        "Database optimization",
        "API integration",
        "Error handling and logging"
      ],
      github: "https://github.com/hanzlashakeel/final-year-project",
      demo: "https://your-project-demo.com",
      status: "Completed",
      gpa: "4.0",
      date: "2024",
      category: "Web Application",
      achievements: [
        "Perfect 4.0 GPA score",
        "Exceeded all project requirements",
        "Implemented advanced features",
        "Received positive feedback from evaluators"
      ]
    },
    {
      id: 2,
      title: "E-Commerce Web Application",
      subtitle: "Full-Stack Development",
      description: "A complete e-commerce platform with user management, product catalog, shopping cart, and payment integration.",
      longDescription: "Developed a full-stack e-commerce application using modern web technologies. The project includes user authentication, product management, shopping cart functionality, and secure payment processing.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "React", icon: <SiReact /> },
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "JavaScript", icon: <SiJavascript /> }
      ],
      features: [
        "User registration and login",
        "Product catalog with search",
        "Shopping cart functionality",
        "Payment gateway integration",
        "Order management system",
        "Admin dashboard"
      ],
      github: "https://github.com/hanzlashakeel/ecommerce-app",
      demo: "https://your-ecommerce-demo.com",
      status: "Completed",
      date: "2023",
      category: "Web Application"
    },
    {
      id: 3,
      title: "Task Management System",
      subtitle: "Productivity Application",
      description: "A collaborative task management system with real-time updates, team collaboration features, and project tracking capabilities.",
      longDescription: "Built a comprehensive task management system that enables teams to collaborate effectively on projects. Features include real-time updates, file sharing, deadline tracking, and progress monitoring.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "Java", icon: <FaCode /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "JavaScript", icon: <SiJavascript /> }
      ],
      features: [
        "Task creation and assignment",
        "Real-time collaboration",
        "File upload and sharing",
        "Progress tracking",
        "Team management",
        "Notification system"
      ],
      github: "https://github.com/hanzlashakeel/task-manager",
      demo: "https://your-taskmanager-demo.com",
      status: "Completed",
      date: "2023",
      category: "Desktop Application"
    }
  ];

  const getTechnologyIcon = (techName) => {
    const tech = projects[selectedProject].technologies.find(t => t.name === techName);
    return tech ? tech.icon : <FaCode />;
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing my technical skills and problem-solving abilities through real-world projects
          </p>
        </div>

        <div className="projects-content">
          <div className="project-showcase">
            <div className={`project-main ${isVisible ? 'animate-fadeInLeft' : ''}`}>
              <div className="project-image">
                <div className="image-placeholder">
                  <FaCode className="placeholder-icon" />
                </div>
                <div className="project-badge">
                  <FaAward className="badge-icon" />
                  <span>{projects[selectedProject].gpa} GPA</span>
                </div>
              </div>
              
              <div className="project-info">
                <div className="project-header">
                  <h3 className="project-title">{projects[selectedProject].title}</h3>
                  <div className="project-meta">
                    <span className="project-category">{projects[selectedProject].category}</span>
                    <span className="project-date">
                      <FaCalendarAlt className="meta-icon" />
                      {projects[selectedProject].date}
                    </span>
                  </div>
                </div>
                
                <p className="project-description">{projects[selectedProject].description}</p>
                
                <div className="project-technologies">
                  <h4>Technologies Used:</h4>
                  <div className="tech-list">
                    {projects[selectedProject].technologies.map((tech, index) => (
                      <div key={index} className="tech-item">
                        <span className="tech-icon">{tech.icon}</span>
                        <span className="tech-name">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul className="features-list">
                    {projects[selectedProject].features.map((feature, index) => (
                      <li key={index} className="feature-item">
                        <FaCogs className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-links">
                  <a 
                    href={projects[selectedProject].github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <FaGithub className="btn-icon" />
                    View Code
                  </a>
                  <a 
                    href={projects[selectedProject].demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <FaExternalLinkAlt className="btn-icon" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={`project-gallery ${isVisible ? 'animate-fadeInRight' : ''}`}>
            <h3>All Projects</h3>
            <div className="project-grid">
              {projects.map((project, index) => (
                <div 
                  key={project.id}
                  className={`project-card ${selectedProject === index ? 'active' : ''}`}
                  onClick={() => setSelectedProject(index)}
                >
                  <div className="card-image">
                    <div className="image-placeholder">
                      <FaCode className="placeholder-icon" />
                    </div>
                    {project.gpa && (
                      <div className="gpa-badge">
                        <FaAward className="badge-icon" />
                        {project.gpa} GPA
                      </div>
                    )}
                  </div>
                  
                  <div className="card-content">
                    <h4 className="card-title">{project.title}</h4>
                    <p className="card-subtitle">{project.subtitle}</p>
                    <p className="card-description">{project.description}</p>
                    
                    <div className="card-technologies">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech.icon}
                          {tech.name}
                        </span>
                      ))}
                    </div>
                    
                    <div className="card-meta">
                      <span className="card-category">{project.category}</span>
                      <span className="card-date">{project.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`project-achievements ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="achievements-card card">
            <div className="card-header">
              <FaAward className="card-icon" />
              <h3>Project Achievements</h3>
            </div>
            <div className="achievements-grid">
              {projects[selectedProject].achievements && projects[selectedProject].achievements.map((achievement, index) => (
                <div key={index} className="achievement-item">
                  <FaAward className="achievement-icon" />
                  <span>{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
