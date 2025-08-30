import React, { useEffect, useRef } from 'react';
import './Achievements.css';

interface Achievement {
  id: number;
  title: string;
  description: string;
  category: 'competitive' | 'certification' | 'recognition' | 'contribution';
  icon: string;
  details: string[];
  date?: string;
  link?: string;
}

const Achievements: React.FC = () => {
  const achievementsRef = useRef<HTMLElement>(null);

  const achievements: Achievement[] = [
    {
      id: 1,
      title: "AIR 235 - Innovate India Coding Championship",
      description: "Achieved All India Rank 235 in one of India's premier national coding competitions.",
      category: "competitive",
      icon: "🏆",
      details: [
        "Competed against thousands of developers nationwide",
        "Solved complex algorithmic problems under time pressure",
        "Recognized for innovative coding solutions"
      ],
      date: "2023",
      link: "https://assets.codingninjas.com/iicc_certificate_68060389cc8569c25dfae5fe36c3535187c37c.pdf"
    },
    {
      id: 2,
      title: "CodeChef 4-Star Rating",
      description: "Achieved and maintained a 4-star rating on CodeChef, demonstrating consistent competitive programming excellence.",
      category: "competitive",
      icon: "⭐",
      details: [
        "Consistently high performance in monthly contests",
        "Strong grasp of advanced algorithms and data structures",
        "Regular participation in long and short contests"
      ],
      link: "https://www.codechef.com/users/raju_gupta2"
    },
    {
      id: 3,
      title: "HackerRank 5-Star Rating",
      description: "Earned 5-star ratings across multiple domains on HackerRank including algorithms, data structures, and problem solving.",
      category: "competitive",
      icon: "🌟",
      details: [
        "5-star rating in Problem Solving domain",
        "5-star rating in Algorithms",
        "Exceptional performance in data structures challenges",
      ],
      link: "https://www.hackerrank.com/profile/rgupta_be19"
    },
    {
      id: 4,
      title: "500+ Coding Problems Solved",
      description: "Successfully solved over 500+ coding problems across various platforms, showcasing strong algorithmic thinking.",
      category: "competitive",
      icon: "💻",
      details: [
        // "LeetCode: 200+ problems solved",
        // "CodeChef: 150+ problems solved",
        // "HackerRank: 100+ problems solved",
        // "GeeksforGeeks: 50+ problems solved",
        "Consistent daily problem-solving practice"
      ]
    },
    {
      id: 5,
      title: "Client Project Excellence - MAQ Software",
      description: "Successfully delivered multiple high-impact client projects at MAQ Software with exceptional quality and performance.",
      category: "recognition",
      icon: "🎯",
      details: [
        "AI chatbot integration for enterprise clients",
        "Power BI embedding solutions with 99.9% uptime",
        "PepsiCo training module with 10,000+ active users",
        "Consistently exceeded client expectations and deadlines"
      ]
    },
    {
      id: 6,
      title: "Technical Leadership - Team Projects",
      description: "Led development teams and mentored junior developers in multiple successful project deliveries.",
      category: "recognition",
      icon: "👨‍💼",
      details: [
        "Mentored 2 junior developers on React best practices",
        "Implemented code review processes improving code quality by 40%",
        "Established development workflows and CI/CD pipelines"
      ]
    },
    {
      id: 7,
      title: "Open Source Contributions",
      description: "Active contributor to open source projects and maintainer of personal repositories with significant community engagement.",
      category: "contribution",
      icon: "🔓",
      details: [
        "Contributed to React ecosystem libraries",
        "Maintained personal open source projects with 100+ stars",
        "Active participation in developer community discussions",
        "Regular contributions to documentation and bug fixes"
      ]
    },
    {
      id: 8,
      title: "Academic Excellence",
      description: "Strong academic performance throughout engineering degree with focus on computer science fundamentals.",
      category: "recognition",
      icon: "📚",
      details: [
        "CGPA: 7.82 at Thapar Institute of Engineering & Technology",
        "Specialized in Computer Science Engineering",
        "Strong foundation in algorithms, data structures, and system design",
        "Consistent performance across all semesters"
      ]
    }
  ];

  const categoryInfo = {
    competitive: { title: "Competitive Programming", color: "#ff6b6b", bgColor: "#ffe0e0" },
    certification: { title: "Certifications", color: "#4ecdc4", bgColor: "#e0f7f5" },
    recognition: { title: "Professional Recognition", color: "#45b7d1", bgColor: "#e0f4fd" },
    // contribution: { title: "Community Contributions", color: "#96ceb4", bgColor: "#e8f5f0" }
  };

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

    if (achievementsRef.current) {
      const achievementCards = achievementsRef.current.querySelectorAll('.achievement-card');
      achievementCards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  const getAchievementsByCategory = (category: keyof typeof categoryInfo) => {
    return achievements.filter(achievement => achievement.category === category);
  };

  return (
    <section id="achievements" className="achievements-section section" ref={achievementsRef}>
      <div className="container">
        <h2 className="section-title">Achievements & Recognition</h2>
        
        <div className="achievements-intro">
          <p>
            A showcase of my accomplishments in competitive programming, professional excellence, 
            and contributions to the developer community that demonstrate my commitment to continuous 
            growth and technical excellence.
          </p>
        </div>
        
        {/* <div className="achievements-stats">
          <div className="stat">
            <span className="stat-number">235</span>
            <span className="stat-label">All India Rank</span>
          </div>
          <div className="stat">
            <span className="stat-number">4⭐</span>
            <span className="stat-label">CodeChef Rating</span>
          </div>
          <div className="stat">
            <span className="stat-number">5⭐</span>
            <span className="stat-label">HackerRank Rating</span>
          </div>
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">DSA Problems Solved</span>
          </div>
        </div> */}
        
        <div className="achievements-content">
          {Object.entries(categoryInfo).map(([categoryKey, categoryData]) => {
            const categoryAchievements = getAchievementsByCategory(categoryKey as keyof typeof categoryInfo);
            
            if (categoryAchievements.length === 0) return null;
            
            return (
              <div key={categoryKey} className="achievement-category">
                <div className="category-header">
                  <h3 
                    className="category-title" 
                    style={{ color: categoryData.color }}
                  >
                    {categoryData.title}
                  </h3>
                  <div 
                    className="category-indicator"
                    style={{ backgroundColor: categoryData.color }}
                  ></div>
                </div>
                
                <div className="achievements-grid">
                  {categoryAchievements.map((achievement, index) => (
                    <div 
                      key={achievement.id} 
                      className="achievement-card"
                      style={{ 
                        backgroundColor: categoryData.bgColor,
                        animationDelay: `${index * 0.1}s` 
                      }}
                    >
                      <div className="achievement-header">
                        <div className="achievement-icon">{achievement.icon}</div>
                        <div className="achievement-meta">
                          <h4 className="achievement-title">{achievement.title}</h4>
                          {achievement.date && (
                            <span className="achievement-date">{achievement.date}</span>
                          )}
                        </div>
                      </div>
                      
                      <p className="achievement-description">
                        {achievement.description}
                      </p>
                      
                      <div className="achievement-details">
                        <h5>Key Highlights:</h5>
                        <ul>
                          {achievement.details.map((detail, idx) => (
                            <li key={idx}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                      
                      {achievement.link && (
                        <div className="achievement-action">
                          <a 
                            href={achievement.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                            style={{ borderColor: categoryData.color, color: categoryData.color }}
                          >
                            {achievement.title === "AIR 235 - Innovate India Coding Championship"
                              ? "View Certificate"
                              : "View Profile"}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7z"/>
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="achievements-footer">
          <div className="motivation-quote">
            <blockquote>
              "Success is not just about achieving goals, but about the journey of continuous 
              learning and the impact we create along the way."
            </blockquote>
            <cite>- My Development Philosophy</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
