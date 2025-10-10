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
      title: "FORMS.CLENOVA.CO.UK",
      subtitle: "Client Project at Neurodek",
      description: "Full-stack React + TypeScript SaaS application for business form management, featuring 13 forms of services with Supabase backend, digital signatures, image upload/compression, PDF generation, and email sending.",
      longDescription: "A comprehensive business forms management system built for a UK-based client. The application implements mobile-first design, draft auto-saving, document management, audit logging, and secure cloud storage with comprehensive state management using React Hook Form, TanStack Query, and Zod validation.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "React", icon: <SiReact /> },
        { name: "TypeScript", icon: <SiJavascript /> },
        { name: "Supabase", icon: <FaDatabase /> },
        { name: "PostgreSQL", icon: <SiMysql /> },
        { name: "Node.js", icon: <SiNodedotjs /> }
      ],
      features: [
        "13 business service forms with validation",
        "Digital signature capture and storage",
        "Image upload with compression",
        "PDF generation from form data",
        "Email notification system",
        "Draft auto-saving functionality",
        "Document management system",
        "Audit logging and tracking",
        "Mobile-first responsive design",
        "Secure cloud storage integration"
      ],
      github: "https://github.com/hanzlashakeel",
      demo: "https://forms.clenova.co.uk",
      status: "Completed & Live",
      date: "Aug 2025 - Sept 2025",
      category: "SaaS Web Application",
      achievements: [
        "Successfully delivered to UK client on time",
        "Built complete full-stack solution independently",
        "Implemented complex form management system",
        "Currently live and serving real users"
      ]
    },
    {
      id: 2,
      title: "MEDCONNECT (Virtual Clinic)",
      subtitle: "Final Year Project",
      description: "A web-based telemedicine platform with user-friendly design. Built with Next.js, React.js, Tailwind CSS, Node.js, TypeScript, and MongoDB for comprehensive healthcare delivery.",
      longDescription: "MEDCONNECT is a complete telemedicine platform developed as my final year project. The platform enables virtual consultations, appointment scheduling, and patient management with a modern, accessible interface.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "Next.js", icon: <SiReact /> },
        { name: "React", icon: <SiReact /> },
        { name: "TypeScript", icon: <SiJavascript /> },
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "MongoDB", icon: <SiMongodb /> }
      ],
      features: [
        "Virtual consultation system",
        "Appointment scheduling and management",
        "Patient record management",
        "Doctor-patient messaging",
        "Prescription management",
        "User authentication and authorization",
        "Responsive design with Tailwind CSS",
        "Custom database management scripts"
      ],
      github: "https://github.com/hanzlashakeel/medconnect",
      demo: "https://medconnect-demo.com",
      status: "Completed",
      date: "March 2025 - June 2025",
      category: "Telemedicine Platform",
      achievements: [
        "Comprehensive healthcare solution",
        "Full-stack implementation",
        "Modern tech stack utilization",
        "Complete telemedicine platform"
      ]
    },
    {
      id: 3,
      title: "EXOMERCE.CO",
      subtitle: "WordPress Freelance Project",
      description: "E-commerce/digital service platform built with WordPress. Developed custom features for product/catalog management, improved UX/UI, and ensured cross-device responsiveness.",
      longDescription: "Created and managed the complete WordPress site for Exomerce, an e-commerce and digital service platform. Implemented custom features, optimized page load speed, applied SEO best practices, and ensured site security to support high traffic and conversion goals.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "WordPress", icon: <FaCode /> },
        { name: "PHP", icon: <FaCode /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "MySQL", icon: <SiMysql /> }
      ],
      features: [
        "Custom WordPress theme development",
        "Product/catalog management system",
        "Enhanced UX/UI design",
        "Cross-device responsive design",
        "Page load speed optimization",
        "SEO best practices implementation",
        "Site security hardening",
        "Payment gateway integration"
      ],
      github: "https://github.com/hanzlashakeel",
      demo: "https://exomerce.co",
      status: "Completed",
      date: "March 2025 - June 2025",
      category: "E-commerce Platform",
      achievements: [
        "Delivered complete e-commerce solution",
        "Optimized for high traffic",
        "SEO and security compliant",
        "Client satisfaction achieved"
      ]
    },
    {
      id: 4,
      title: "MEDALIGN SOLUTIONS",
      subtitle: "WordPress Healthcare Project",
      description: "Responsive WordPress site for MedAlign Solutions, a healthcare tech consultancy. Integrated custom plugins, optimized for load speed, and ensured HTTPS/security compliance.",
      longDescription: "Designed and implemented a professional WordPress site for MedAlign Solutions. Collaborated with content and design teams to deliver a user-friendly interface that supports patient-centric services with focus on performance and security.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "WordPress", icon: <FaCode /> },
        { name: "PHP", icon: <FaCode /> },
        { name: "JavaScript", icon: <SiJavascript /> }
      ],
      features: [
        "Custom WordPress theme",
        "Healthcare-focused design",
        "Custom plugin integration",
        "Load speed optimization",
        "HTTPS/security compliance",
        "Responsive design",
        "Patient-centric interface",
        "Content management system"
      ],
      github: "https://github.com/hanzlashakeel",
      demo: "https://medalignsolutions.com",
      status: "Completed",
      date: "March 2025",
      category: "Healthcare Website"
    },
    {
      id: 5,
      title: "VLT ADVISORS",
      subtitle: "WordPress Financial Consultancy",
      description: "Client-based WordPress website for VLT Advisers, a faith-focused financial consultancy. Optimized site performance, content layout, and user experience for better client engagement and SEO.",
      longDescription: "Developed and maintained the WordPress website for VLT Advisers with focus on performance optimization, responsive design, plugin integration, and secure hosting for reliable digital presence.",
      image: "/api/placeholder/600/400",
      technologies: [
        { name: "WordPress", icon: <FaCode /> },
        { name: "PHP", icon: <FaCode /> },
        { name: "JavaScript", icon: <SiJavascript /> }
      ],
      features: [
        "WordPress site development",
        "Performance optimization",
        "Content layout optimization",
        "Enhanced user experience",
        "SEO optimization",
        "Responsive design",
        "Plugin integration",
        "Secure hosting setup"
      ],
      github: "https://github.com/hanzlashakeel",
      demo: "https://vltadvisers.com",
      status: "Completed",
      date: "January 2025",
      category: "Financial Services Website"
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
