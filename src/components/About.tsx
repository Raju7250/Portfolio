import React, { useEffect, useRef } from 'react';
import './About.css';

const About: React.FC = () => {
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section section" ref={aboutRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <div className="intro">
              <h3>Software Engineer & Full-Stack Developer</h3>
              <p className="lead">
                Passionate about creating innovative digital solutions with <strong>2+ years</strong> of 
                professional experience in modern web technologies and software development.
              </p>
            </div>
            
            <div className="bio">
              <p>
                I'm a dedicated software engineer specializing in <strong>React</strong>, <strong>TypeScript</strong>, 
                and full-stack development. My journey in tech has been driven by a passion for solving 
                complex problems and creating user-centric applications that make a real impact.
              </p>
              
              <p>
                Currently, I work at <strong>MAQ Software</strong>, where I've had the opportunity to work on 
                cutting-edge projects including AI chatbot integration, Power BI custom embedding solutions, 
                and comprehensive training modules for major clients like <strong>PepsiCo</strong>. My experience 
                also includes developing robust RESTful APIs and call log systems during my time at <strong>Sifars</strong>.
              </p>
              
              <p>
                I graduated from <strong>Thapar Institute of Engineering & Technology</strong> with a degree in 
                Computer Science Engineering, maintaining a <strong>CGPA of 7.82</strong>. My academic foundation, 
                combined with hands-on industry experience, has equipped me with strong problem-solving skills 
                and a deep understanding of software development principles.
              </p>
            </div>
          </div>
          
          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🏢</div>
              <h4>Professional Experience</h4>
              <div className="experience-item">
                <h5>MAQ Software</h5>
                <span className="role">Software Engineer</span>
                <ul>
                  <li>AI chatbot integration and optimization</li>
                  <li>Power BI custom embedding solutions</li>
                  <li>Training module development for PepsiCo</li>
                  <li>Full-stack application development</li>
                </ul>
              </div>
              
              <div className="experience-item">
                <h5>Sifars</h5>
                <span className="role">Software Developer</span>
                <ul>
                  <li>RESTful API development and optimization</li>
                  <li>Call log system implementation</li>
                  <li>Database design and management</li>
                  <li>Backend system architecture</li>
                </ul>
              </div>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">🎓</div>
              <h4>Education</h4>
              <div className="education-item">
                <h5>Thapar Institute of Engineering & Technology</h5>
                <span className="degree">Bachelor of Engineering - Computer Science</span>
                <span className="cgpa">CGPA: 7.82</span>
                <p>
                  Strong foundation in computer science fundamentals, algorithms, 
                  data structures, database management systems, and operating systems.
                </p>
              </div>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">🚀</div>
              <h4>What Drives Me</h4>
              <ul className="drives-list">
                <li>Creating intuitive and accessible user experiences</li>
                <li>Solving complex technical challenges</li>
                <li>Continuous learning and skill development</li>
                <li>Contributing to innovative software solutions</li>
                <li>Collaborating with cross-functional teams</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">2+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10+</span>
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Problems Solved</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
