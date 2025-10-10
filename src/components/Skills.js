import React, { useEffect, useState } from 'react';
import { 
  FaCode, 
  FaDatabase, 
  FaTools, 
  FaUsers, 
  FaPython, 
  FaJava, 
  FaJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt, 
  FaGithub,
  FaDocker,
  FaAws
} from 'react-icons/fa';
import { SiDjango, SiMysql, SiMongodb, SiVisualstudiocode } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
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

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode />,
      skills: [
        { name: "Next.js", icon: <FaReact />, level: 90 },
        { name: "React.js", icon: <FaReact />, level: 95 },
        { name: "TypeScript", icon: <FaJs />, level: 85 },
        { name: "JavaScript", icon: <FaJs />, level: 90 },
        { name: "HTML5", icon: <FaHtml5 />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt />, level: 90 },
        { name: "WordPress", icon: <FaCode />, level: 90 },
        { name: "Elementor", icon: <FaCode />, level: 85 },
        { name: "WooCommerce", icon: <FaCode />, level: 85 }
      ]
    },
    {
      title: "Backend Development",
      icon: <FaCode />,
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, level: 90 },
        { name: "Express.js", icon: <FaNodeJs />, level: 85 },
        { name: "Supabase", icon: <FaDatabase />, level: 80 },
        { name: "Firebase", icon: <FaDatabase />, level: 75 },
        { name: "WordPress Plugins", icon: <FaTools />, level: 80 }
      ]
    },
    {
      title: "Databases & CMS",
      icon: <FaDatabase />,
      skills: [
        { name: "MongoDB", icon: <SiMongodb />, level: 90 },
        { name: "PostgreSQL", icon: <SiMysql />, level: 85 },
        { name: "WordPress Themes", icon: <FaCode />, level: 90 },
        { name: "WordPress CMS", icon: <FaDatabase />, level: 90 }
      ]
    },
    {
      title: "Stacks & Tools",
      icon: <FaTools />,
      skills: [
        { name: "MERN Stack", icon: <FaReact />, level: 95 },
        { name: "PERN Stack", icon: <FaReact />, level: 85 },
        { name: "Git/GitHub", icon: <FaGithub />, level: 90 },
        { name: "VS Code", icon: <SiVisualstudiocode />, level: 95 }
      ]
    }
  ];

  const softSkills = [
    { name: "Problem Solving", description: "Analytical thinking and creative technical solutions" },
    { name: "Clean Code", description: "Writing maintainable and scalable code" },
    { name: "Client Communication", description: "Delivering projects based on client requirements" },
    { name: "Full-Stack Development", description: "End-to-end application development" },
    { name: "SEO Optimization", description: "Building SEO-friendly websites" },
    { name: "Responsive Design", description: "Mobile-first and cross-device compatibility" }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical abilities and expertise
          </p>
        </div>

        <div className="skills-content">
          <div className="technical-skills">
            {skillCategories.map((category, index) => (
              <div 
                key={index} 
                className={`skill-category card ${isVisible ? 'animate-fadeInUp' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3 className="category-title">{category.title}</h3>
                </div>
                
                <div className="skills-grid">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="skill-item">
                      <div className="skill-info">
                        <div className="skill-icon">
                          {skill.icon}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${(index * 0.1) + (skillIndex * 0.05)}s`
                          }}
                        ></div>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`soft-skills ${isVisible ? 'animate-fadeInUp' : ''}`}>
            <div className="soft-skills-card card">
              <div className="card-header">
                <FaUsers className="card-icon" />
                <h3>Soft Skills</h3>
              </div>
              <p className="soft-skills-description">
                Beyond technical expertise, I bring valuable soft skills that enhance 
                collaboration and project success.
              </p>
              <div className="soft-skills-grid">
                {softSkills.map((skill, index) => (
                  <div key={index} className="soft-skill-item">
                    <h4 className="soft-skill-name">{skill.name}</h4>
                    <p className="soft-skill-description">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`skills-summary ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="summary-card card">
            <h3>Skills Summary</h3>
            <p>
              With expertise in MERN/PERN stack development, WordPress, WooCommerce, Elementor, 
              and custom themes/plugins development, I'm equipped to deliver scalable, modern 
              web solutions. Successfully delivered multiple live client projects including 
              Clenova.co.uk, MedAlign Solutions, and VLT Advisers, demonstrating proficiency 
              in both modern development and WordPress ecosystem.
            </p>
            <div className="summary-highlights">
              <div className="highlight">
                <span className="highlight-number">MERN</span>
                <span className="highlight-text">Stack Expert</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">5+</span>
                <span className="highlight-text">Client Projects</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">WordPress</span>
                <span className="highlight-text">Expert</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">1+</span>
                <span className="highlight-text">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
