import React, { useEffect, useRef } from 'react';
import './Projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: 'personal' | 'client';
  image: string;
}

const Projects: React.FC = () => {
  const projectsRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Thapar Room Management System",
      description: "A comprehensive room booking application built for Thapar Institute with real-time availability tracking and automated email confirmations.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Nodemailer"],
      features: [
        "Real-time room availability tracking",
        "Automated email confirmations",
        "User authentication and authorization",
        "Admin dashboard for room management",
        "Booking history and analytics",
        "Mobile-responsive design"
      ],
      githubUrl: "https://github.com/rajukumargupta/thapar-room-management",
      liveUrl: "https://thapar-rooms.herokuapp.com",
      category: "personal",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Virtual Eye - Accessibility App",
      description: "Flutter mobile application designed for visually impaired users featuring text scanning, object detection, navigation assistance, and Alan AI integration.",
      technologies: ["Flutter", "Dart", "Alan AI", "OpenCV", "Firebase", "TensorFlow Lite"],
      features: [
        "OCR text scanning and reading",
        "Object detection and recognition",
        "Voice-guided navigation",
        "Alan AI voice assistant integration",
        "Offline functionality",
        "Accessibility-first design"
      ],
      githubUrl: "https://github.com/rajukumargupta/virtual-eye",
      category: "personal",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "AI Chatbot Integration Platform",
      description: "Enterprise-level AI chatbot solution developed for MAQ Software clients, featuring natural language processing and seamless integration capabilities.",
      technologies: ["React", "TypeScript", "OpenAI API", "Node.js", "Azure", "Power BI"],
      features: [
        "Natural language processing",
        "Multi-platform integration",
        "Analytics and reporting",
        "Custom training data support",
        "Real-time conversation handling",
        "Enterprise security compliance"
      ],
      category: "client",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Power BI Custom Embedding Solution",
      description: "Custom Power BI embedding framework that enables seamless integration of interactive dashboards into client applications with advanced customization options.",
      technologies: ["React", "Power BI API", "Azure AD", "TypeScript", "REST APIs"],
      features: [
        "Seamless dashboard embedding",
        "Custom authentication flow",
        "Interactive report filtering",
        "White-label customization",
        "Multi-tenant architecture",
        "Performance optimization"
      ],
      category: "client",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "PepsiCo Training Module Platform",
      description: "Interactive training platform developed for PepsiCo featuring multimedia content delivery, progress tracking, and comprehensive assessment tools.",
      technologies: ["React", "Node.js", "MongoDB", "Video.js", "Chart.js", "AWS S3"],
      features: [
        "Interactive video-based training",
        "Progress tracking and analytics",
        "Assessment and certification system",
        "Multi-language support",
        "Offline content download",
        "Admin dashboard and reporting"
      ],
      category: "client",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "RESTful API & Call Log System",
      description: "Robust backend system developed at Sifars for call management and logging with comprehensive API endpoints and real-time monitoring capabilities.",
      technologies: ["Node.js", "Express", "PostgreSQL", "Redis", "Socket.io", "JWT"],
      features: [
        "RESTful API architecture",
        "Real-time call logging",
        "Advanced filtering and search",
        "Performance monitoring",
        "Data analytics and reporting",
        "Scalable microservices design"
      ],
      githubUrl: "https://github.com/rajukumargupta/call-log-system",
      category: "client",
      image: "/api/placeholder/400/250"
    }
  ];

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

    if (projectsRef.current) {
      const projectCards = projectsRef.current.querySelectorAll('.project-card');
      projectCards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects-section section" ref={projectsRef}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-intro">
          <p>
            A showcase of my technical expertise and problem-solving abilities through 
            personal projects and professional client work spanning web applications, 
            mobile apps, and enterprise solutions.
          </p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <div className="tech-stack-preview">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-category">
                  <span className={`category-badge ${project.category}`}>
                    {project.category === 'client' ? 'Client Work' : 'Personal Project'}
                  </span>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-actions">
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7z"/>
                      </svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="projects-footer">
          <p>Interested in collaborating on a project?</p>
          <a href="#contact" className="btn btn-primary">Get In Touch</a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
