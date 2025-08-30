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
                and comprehensive training modules. My experience 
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
                <span className="role">Software Engineer 1</span>
                <div className="achievements">
                  <div className="achievement-item">
                    <h6>Full-Stack Development & Deployment</h6>
                    <ul>
                      <li>Led end-to-end development (frontend, backend, APIs, deployment) of client projects.</li>
                      <li>Delivered production-ready solutions under strict deadlines for critical business demos.</li>
                    </ul>
                  </div>
                  <div className="achievement-item">
                    <h6>AI Chatbot Integration & Optimization</h6>
                    <ul>
                      <li>Built a custom AI chatbot interface that processes user queries, extracts intent, and dynamically triggers APIs.</li>
                      <li>Enhanced contextual data delivery and improved user engagement through personalized recommendations.</li>
                    </ul>
                  </div>
                  
                  <div className="achievement-item">
                    <h6>Power BI Embedding & Customization</h6>
                    <ul>
                      <li>Developed React + TypeScript solutions to embed and customize Power BI reports within web apps.</li>
                      <li>Added interactive features that improved user experience and presentation readiness.</li>
                    </ul>
                  </div>
                  
                  <div className="achievement-item">
                    <h6>Training Module Development (PepsiCo)</h6>
                    <ul>
                      <li>Designed a responsive training section in React + TypeScript.</li>
                      <li>Reduced user support queries by 40% and ensured seamless multi-device learning.</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="experience-item">
                <h5>Sifars</h5>
                <span className="role">Associate Software Developer</span>
                <div className="achievements">
                  <div className="achievement-item">
                    <h6>RESTful API Development & Optimization</h6>
                    <ul>
                      <li>Built secure, scalable APIs with authentication, role-based access, and profile management.</li>
                      <li>Ensured seamless frontend–backend communication in Agile delivery cycles.</li>
                    </ul>
                  </div>
                  
                  <div className="achievement-item">
                    <h6>Call Log & Tracking System</h6>
                    <ul>
                      <li>Implemented a logging and attachment tracking system that improved reporting accuracy.</li>
                      <li>Focused on reliability and user-centric data workflows.</li>
                    </ul>
                  </div>
                  
                  <div className="achievement-item">
                    <h6>Database Design & Management</h6>
                    <ul>
                      <li>Designed normalized schemas and optimized queries to support high-volume applications.</li>
                      <li>Applied indexing and performance tuning for faster data retrieval.</li>
                    </ul>
                  </div>
                  
                  <div className="achievement-item">
                    <h6>Backend System Architecture</h6>
                    <ul>
                      <li>Developed modular and maintainable backend architecture for scalable deployments.</li>
                      <li>Ensured security, efficiency, and integration readiness with third-party services.</li>
                    </ul>
                  </div>
                </div>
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
            <span className="stat-label">DSA Problems Solved</span>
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
