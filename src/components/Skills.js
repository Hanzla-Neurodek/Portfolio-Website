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
      title: "Programming Languages",
      icon: <FaCode />,
      skills: [
        { name: "Python", icon: <FaPython />, level: 85 },
        { name: "Java", icon: <FaCode />, level: 80 },
        { name: "JavaScript", icon: <FaJs />, level: 90 },
        { name: "C++", icon: <FaCode />, level: 75 },
        { name: "HTML5", icon: <FaHtml5 />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt />, level: 90 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: <FaCode />,
      skills: [
        { name: "React", icon: <FaReact />, level: 85 },
        { name: "Node.js", icon: <FaNodeJs />, level: 80 },
        { name: "Django", icon: <SiDjango />, level: 75 },
        { name: "Bootstrap", icon: <FaCss3Alt />, level: 85 },
        { name: "jQuery", icon: <FaJs />, level: 70 }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: <FaTools />,
      skills: [
        { name: "Git", icon: <FaGitAlt />, level: 90 },
        { name: "GitHub", icon: <FaGithub />, level: 85 },
        { name: "VS Code", icon: <SiVisualstudiocode />, level: 95 },
        { name: "Docker", icon: <FaDocker />, level: 60 },
        { name: "AWS", icon: <FaAws />, level: 55 }
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase />,
      skills: [
        { name: "MySQL", icon: <SiMysql />, level: 80 },
        { name: "MongoDB", icon: <SiMongodb />, level: 70 },
        { name: "SQLite", icon: <FaDatabase />, level: 75 }
      ]
    }
  ];

  const softSkills = [
    { name: "Problem Solving", description: "Analytical thinking and creative solutions" },
    { name: "Team Collaboration", description: "Working effectively in team environments" },
    { name: "Project Management", description: "Planning and executing technical projects" },
    { name: "Communication", description: "Clear technical and non-technical communication" },
    { name: "Time Management", description: "Meeting deadlines and prioritizing tasks" },
    { name: "Continuous Learning", description: "Adapting to new technologies and trends" }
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
              With a strong foundation in multiple programming languages and frameworks, 
              I'm equipped to tackle diverse technical challenges. My 4.0 GPA final year 
              project demonstrates my ability to apply these skills effectively in 
              real-world scenarios.
            </p>
            <div className="summary-highlights">
              <div className="highlight">
                <span className="highlight-number">6+</span>
                <span className="highlight-text">Programming Languages</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">5+</span>
                <span className="highlight-text">Frameworks & Libraries</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">3+</span>
                <span className="highlight-text">Database Technologies</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">4.0</span>
                <span className="highlight-text">Final Year Project GPA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
