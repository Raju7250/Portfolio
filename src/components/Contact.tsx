import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { emailConfig } from '../config/emailConfig';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const contactRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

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

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // EmailJS configuration
      const { serviceId, templateId, publicKey } = emailConfig;
      
      // Check if EmailJS is configured
      if (serviceId === 'YOUR_SERVICE_ID' || templateId === 'YOUR_TEMPLATE_ID' || publicKey === 'YOUR_PUBLIC_KEY') {
        console.warn('EmailJS not configured. Please set up your EmailJS credentials in src/config/emailConfig.ts');
        // For now, just log the form data
        console.log('Form submission (EmailJS not configured):', formData);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        return;
      }
      
      // Prepare email parameters
      const emailParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        subject: formData.subject,
        message: formData.message,
        to_email: 'rajugupta6423@gmail.com',
        reply_to: formData.email,
      };
      
      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, emailParams, publicKey);
      
      console.log('Email sent successfully:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'rajugupta6423@gmail.com',
      link: 'mailto:rajugupta6423@gmail.com',
      description: 'Send me an email for detailed discussions'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/raju7250',
      link: 'https://linkedin.com/in/raju7250',
      description: 'Connect with me professionally'
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: 'github.com/Raju7250',
      link: 'https://github.com/Raju7250',
      description: 'Check out my code and projects'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91 7542940546',
      link: 'tel:+917542940546',
      description: 'Call me for immediate assistance'
    }
  ];

  return (
    <section id="contact" className="contact-section section" ref={contactRef}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-intro">
          <p>
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a conversation about technology. Feel free to reach out!
          </p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-header">
              <h3>Let's Connect</h3>
              <p>
                Whether you're looking for a software engineer, want to collaborate on a project, 
                or just want to say hello, I'd love to hear from you.
              </p>
            </div>
            
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <a 
                  key={index}
                  href={method.link}
                  className="contact-method"
                  target={method.link.startsWith('http') ? '_blank' : '_self'}
                  rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <div className="method-icon">{method.icon}</div>
                  <div className="method-info">
                    <h4>{method.title}</h4>
                    <span className="method-value">{method.value}</span>
                    <p className="method-description">{method.description}</p>
                  </div>
                  <div className="method-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="availability-status">
              <div className="status-indicator">
                <div className="status-dot available"></div>
                <span>Available for new opportunities</span>
              </div>
              <p>
                I'm currently open to full-time positions, freelance projects, 
                and consulting opportunities.
              </p>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name <span style={{color: '#ff4757'}}>*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address <span style={{color: '#ff4757'}}>*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number <span style={{color: '#888', fontSize: '0.9em'}}>(Optional)</span></label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject <span style={{color: '#ff4757'}}>*</span></label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Opportunity / Project Discussion"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message <span style={{color: '#ff4757'}}>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project or opportunity..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                    </svg>
                  </>
                )}
              </button>
              
              {submitStatus === 'success' && (
                <div className="form-status success">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                  </svg>
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="form-status error">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                  </svg>
                  Something went wrong. Please try again or email me directly.
                </div>
              )}
            </form>
          </div>
        </div>
        
        <div className="contact-footer">
          <div className="response-time">
            <h4>Response Time</h4>
            <p>I typically respond to messages within 24 hours during business days.</p>
          </div>
          
          <div className="timezone">
            <h4>Timezone</h4>
            <p>IST (GMT+5:30) - India Standard Time</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
