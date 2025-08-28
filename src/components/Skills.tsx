import React, { useEffect, useRef } from 'react';
import './Skills.css';

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'concepts';
  icon: string;
}

const Skills: React.FC = () => {
  const skillsRef = useRef<HTMLElement>(null);

  const skills: Skill[] = [
    // Frontend
    { name: 'React', level: 90, category: 'frontend', icon: '⚛️' },
    { name: 'TypeScript', level: 85, category: 'frontend', icon: '🔷' },
    { name: 'JavaScript', level: 90, category: 'frontend', icon: '🟨' },
    { name: 'HTML5', level: 95, category: 'frontend', icon: '🌐' },
    { name: 'CSS3', level: 90, category: 'frontend', icon: '🎨' },
    { name: 'Responsive Design', level: 88, category: 'frontend', icon: '📱' },
    
    // Backend
    { name: 'Node.js', level: 85, category: 'backend', icon: '🟢' },
    { name: 'Express.js', level: 80, category: 'backend', icon: '🚀' },
    { name: 'REST APIs', level: 88, category: 'backend', icon: '🔗' },
    { name: 'GraphQL', level: 70, category: 'backend', icon: '📊' },
    
    // Database
    { name: 'MongoDB', level: 82, category: 'database', icon: '🍃' },
    { name: 'PostgreSQL', level: 75, category: 'database', icon: '🐘' },
    { name: 'Redis', level: 70, category: 'database', icon: '🔴' },
    
    // Tools & Technologies
    { name: 'Git', level: 90, category: 'tools', icon: '📝' },
    { name: 'Linux', level: 80, category: 'tools', icon: '🐧' },
    { name: 'Docker', level: 75, category: 'tools', icon: '🐳' },
    { name: 'AWS', level: 70, category: 'tools', icon: '☁️' },
    { name: 'Power BI', level: 85, category: 'tools', icon: '📈' },
    { name: 'OpenAI API', level: 80, category: 'tools', icon: '🤖' },
    
    // Concepts
    { name: 'Data Structures', level: 88, category: 'concepts', icon: '🔧' },
    { name: 'Algorithms', level: 85, category: 'concepts', icon: '🧮' },
    { name: 'Operating Systems', level: 80, category: 'concepts', icon: '💻' },
    { name: 'DBMS', level: 82, category: 'concepts', icon: '🗄️' },
    { name: 'System Design', level: 75, category: 'concepts', icon: '🏗️' }
  ];

  const skillCategories = {
    frontend: { title: 'Frontend Development', color: '#61dafb' },
    backend: { title: 'Backend Development', color: '#68d391' },
    database: { title: 'Database & Storage', color: '#f687b3' },
    tools: { title: 'Tools & Technologies', color: '#fbb6ce' },
    concepts: { title: 'Computer Science', color: '#9f7aea' }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            
            // Animate skill bars
            const skillBars = entry.target.querySelectorAll('.skill-progress-fill');
            skillBars.forEach((bar, index) => {
              setTimeout(() => {
                bar.classList.add('animate');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getSkillsByCategory = (category: keyof typeof skillCategories) => {
    return skills.filter(skill => skill.category === category);
  };

  return (
    <section id="skills" className="skills-section section" ref={skillsRef}>
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        
        <div className="skills-intro">
          <p>
            A comprehensive overview of my technical expertise spanning frontend and backend development, 
            database management, modern tools, and fundamental computer science concepts.
          </p>
        </div>
        
        <div className="skills-overview">
          <div className="overview-stats">
            <div className="overview-stat">
              <span className="stat-number">8+</span>
              <span className="stat-label">Frontend Technologies</span>
            </div>
            <div className="overview-stat">
              <span className="stat-number">6+</span>
              <span className="stat-label">Backend Technologies</span>
            </div>
            <div className="overview-stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Tools & Platforms</span>
            </div>
            <div className="overview-stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Problems Solved</span>
            </div>
          </div>
        </div>
        
        <div className="skills-content">
          {Object.entries(skillCategories).map(([categoryKey, categoryInfo]) => (
            <div key={categoryKey} className="skill-category">
              <div className="category-header">
                <h3 className="category-title" style={{ color: categoryInfo.color }}>
                  {categoryInfo.title}
                </h3>
                <div 
                  className="category-line" 
                  style={{ backgroundColor: categoryInfo.color }}
                ></div>
              </div>
              
              <div className="skills-grid">
                {getSkillsByCategory(categoryKey as keyof typeof skillCategories).map((skill, index) => (
                  <div key={skill.name} className="skill-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="skill-header">
                      <div className="skill-info">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-progress">
                      <div 
                        className="skill-progress-fill"
                        style={{ 
                          '--target-width': `${skill.level}%`,
                          backgroundColor: categoryInfo.color 
                        } as React.CSSProperties}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="skills-footer">
          <div className="learning-mindset">
            <h3>Continuous Learning</h3>
            <p>
              Technology evolves rapidly, and I'm committed to staying current with the latest 
              trends and best practices. I regularly explore new technologies, contribute to 
              open-source projects, and engage with the developer community.
            </p>
            
            <div className="learning-areas">
              <span className="learning-tag">Cloud Architecture</span>
              <span className="learning-tag">Machine Learning</span>
              <span className="learning-tag">DevOps</span>
              <span className="learning-tag">Web3</span>
              <span className="learning-tag">Mobile Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
