import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import '../Styles/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    faculty: '',
    subject: '',
    message: '',
    phone: '',
    subscribe: true,
    contactMethod: 'email'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeTab, setActiveTab] = useState('form');
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    }
  };

  const floatVariants = {
    float: {
      y: [0, -10, 0],
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const glowVariants = {
    glow: {
      boxShadow: [
        "0 0 20px rgba(52, 152, 219, 0.3)",
        "0 0 30px rgba(52, 152, 219, 0.5)",
        "0 0 20px rgba(52, 152, 219, 0.3)"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const faculties = [
    'Arts & Humanities',
    'Science',
    'Business',
    'Engineering',
    'Health Sciences',
    'Law',
    'Education',
    'Other'
  ];

  const subjects = [
    'General Inquiry',
    'Volunteer Opportunity',
    'Event Invitation',
    'Policy Suggestion',
    'Campus Issue',
    'Endorsement Request',
    'Other'
  ];

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      details: 'billy1katongole@gmail.com',
      action: 'mailto:billy1katongole@gmail.com',
      color: '#3498DB'
    },
    {
      icon: '📱',
      title: 'Call Us',
      details: '+256 752 123 456',
      action: 'tel:+256752123456',
      color: '#2ECC71'
    },
    {
      icon: '📍',
      title: 'Visit Our Office',
      details: 'Student Union, Room 205',
      action: 'https://maps.google.com',
      color: '#9B59B6'
    },
    {
      icon: '🕐',
      title: 'Office Hours',
      details: 'Mon-Fri: 10AM-6PM, Sat: 12PM-4PM',
      action: '#',
      color: '#F39C12'
    }
  ];

  const socialPlatforms = [
    {
      platform: 'Instagram',
      handle: '@billyforguild',
      icon: '📸',
      followers: '1.2K',
      color: '#E1306C'
    },
    {
      platform: 'Facebook',
      handle: 'Billy for Guild President',
      icon: '📘',
      followers: '850',
      color: '#1877F2'
    },
    {
      platform: 'Twitter',
      handle: '@billyguild2026',
      icon: '🐦',
      followers: '650',
      color: '#1DA1F2'
    },
    {
      platform: 'TikTok',
      handle: '@billyoncampus',
      icon: '🎵',
      followers: '2.1K',
      color: '#000000'
    },
    {
      platform: 'LinkedIn',
      handle: 'Katongole Billy',
      icon: '💼',
      followers: '450',
      color: '#0077B5'
    },
    {
      platform: 'YouTube',
      handle: 'Campus Change Makers',
      icon: '▶️',
      followers: '1K',
      color: '#FF0000'
    }
  ];

  const faqs = [
    {
      question: 'How can I volunteer for the campaign?',
      answer: 'Fill out our volunteer form above, or come visit us during office hours in the Student Union! We have opportunities in canvassing, events, social media, and more.'
    },
    {
      question: 'Can Billy speak at my club event?',
      answer: 'Absolutely! Billy would love to engage with student groups. Use the form to request a speaking engagement, and we\'ll get back to you within 48 hours.'
    },
    {
      question: 'How do I endorse the campaign?',
      answer: 'Send us an email with your endorsement, and we\'ll feature you on our social media! You can also fill out our endorsement form for official recognition.'
    },
    {
      question: 'Where can I get campaign materials?',
      answer: 'Stop by our office in the Student Union (Room 205) for stickers, posters, flyers, and other campaign materials. We also have digital assets available.'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call with timeout
    setTimeout(() => {
      try {
        // In a real app, you would use EmailJS here
        // await emailjs.send(...)
        
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          studentId: '',
          faculty: '',
          subject: '',
          message: '',
          phone: '',
          subscribe: true,
          contactMethod: 'email'
        });
      } catch (error) {
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="contact-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Get In Touch
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Your voice matters! Reach out with questions, ideas, or to join our movement for campus change.
          </motion.p>
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="floating-icons"
          >
            <span className="icon">📨</span>
            <span className="icon">📱</span>
            <span className="icon">📍</span>
          </motion.div>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div 
          variants={containerVariants}
          className="contact-tabs"
        >
          {['form', 'info', 'social'].map((tab, index) => (
            <motion.button
              key={tab}
              variants={itemVariants}
              custom={index}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab === 'form' && '📝 Contact Form'}
              {tab === 'info' && '📍 Contact Info'}
              {tab === 'social' && '🌐 Social Media'}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Contact Form Tab */}
          {activeTab === 'form' && (
            <motion.div
              key="form"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="contact-content">
                <div className="contact-form-section">
                  <motion.div 
                    variants={glowVariants}
                    animate="glow"
                    className="form-card"
                  >
                    <div className="form-header">
                      <motion.h2 variants={itemVariants}>
                        Send Us a Message
                      </motion.h2>
                      <motion.p variants={itemVariants}>
                        Fill out the form below and we'll get back to you within 24 hours!
                      </motion.p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="contact-form">
                      <motion.div variants={itemVariants} className="form-row">
                        <div className="form-group">
                          <label htmlFor="name">Full Name *</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your full name"
                            className="input-field"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="email">Email *</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="student@university.edu"
                            className="input-field"
                          />
                        </div>
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="form-row">
                        <div className="form-group">
                          <label htmlFor="phone">Phone Number</label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+256 XXX XXX XXX"
                            className="input-field"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="studentId">Student ID</label>
                          <input
                            type="text"
                            id="studentId"
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleInputChange}
                            placeholder="S12345678"
                            className="input-field"
                          />
                        </div>
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="form-row">
                        <div className="form-group">
                          <label htmlFor="faculty">Faculty/Department</label>
                          <select
                            id="faculty"
                            name="faculty"
                            value={formData.faculty}
                            onChange={handleInputChange}
                            className="input-field"
                          >
                            <option value="">Select your faculty</option>
                            {faculties.map((faculty) => (
                              <option key={faculty} value={faculty}>{faculty}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="subject">Subject *</label>
                          <select
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            className="input-field"
                          >
                            <option value="">Select a subject</option>
                            {subjects.map((subject) => (
                              <option key={subject} value={subject}>{subject}</option>
                            ))}
                          </select>
                        </div>
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="form-group">
                        <label htmlFor="message">Your Message *</label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          placeholder="Tell us what's on your mind..."
                          rows="5"
                          className="textarea-field"
                        />
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="form-options">
                        <div className="form-checkbox">
                          <label>
                            <input
                              type="checkbox"
                              name="subscribe"
                              checked={formData.subscribe}
                              onChange={handleInputChange}
                            />
                            <span>Subscribe to campaign updates and event notifications</span>
                          </label>
                        </div>
                        
                        <div className="contact-method-selector">
                          <label>Preferred contact method:</label>
                          <div className="method-buttons">
                            {['email', 'phone', 'whatsapp'].map((method) => (
                              <button
                                key={method}
                                type="button"
                                className={`method-btn ${formData.contactMethod === method ? 'active' : ''}`}
                                onClick={() => setFormData(prev => ({ ...prev, contactMethod: method }))}
                              >
                                {method === 'email' && '📧 Email'}
                                {method === 'phone' && '📱 Call'}
                                {method === 'whatsapp' && '💬 WhatsApp'}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                      
                      <motion.button
                        variants={itemVariants}
                        type="submit"
                        className="btn btn-accent submit-btn"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner"></span>
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </motion.button>
                      
                      <AnimatePresence>
                        {submitStatus === 'success' && (
                          <motion.div
                            className="status-message success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <span className="success-icon">✅</span>
                            Thank you for your message! We'll get back to you soon.
                          </motion.div>
                        )}
                        
                        {submitStatus === 'error' && (
                          <motion.div
                            className="status-message error"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <span className="error-icon">❌</span>
                            There was an error sending your message. Please try again.
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Contact Info Tab */}
          {activeTab === 'info' && (
            <motion.div
              key="info"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="contact-info-grid">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={index}
                    href={method.action}
                    className="contact-method-card"
                    style={{ '--card-color': method.color }}
                    variants={itemVariants}
                    custom={index}
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="method-icon" style={{ color: method.color }}>
                      {method.icon}
                    </div>
                    <div className="method-content">
                      <h3>{method.title}</h3>
                      <p>{method.details}</p>
                    </div>
                    <div className="method-action">
                      <span className="action-arrow">→</span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* FAQ Section */}
              <motion.div 
                variants={itemVariants}
                className="faq-section"
              >
                <h2 className="faq-title">Frequently Asked Questions</h2>
                <div className="faq-grid">
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      className="faq-card"
                      variants={itemVariants}
                      custom={index}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="faq-question">
                        <span className="question-icon">❓</span>
                        <h3>{faq.question}</h3>
                      </div>
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Campus Map */}
              <motion.div 
                variants={itemVariants}
                className="campus-map-section"
              >
                <h2>Find Our Office</h2>
                <div className="map-container">
                  <div className="map-visual">
                    <div className="map-building">
                      <span className="building-icon">🏛️</span>
                      <span className="building-label">Student Union</span>
                    </div>
                    <div className="map-path">
                      <div className="path-line"></div>
                      <div className="path-dots">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="path-dot"></div>
                        ))}
                      </div>
                    </div>
                    <div className="map-office">
                      <span className="office-icon">🚪</span>
                      <span className="office-label">Room 205</span>
                    </div>
                  </div>
                  <div className="map-info">
                    <p className="map-instructions">
                      <strong>Directions:</strong> Enter the Student Union building, take the stairs or elevator to the 2nd floor, and look for Room 205. You'll see our campaign posters outside!
                    </p>
                    <motion.button
                      className="btn btn-outline"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      📍 Get Directions
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'social' && (
            <motion.div
              key="social"
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <motion.h2 variants={itemVariants} className="social-title">
                Follow Our Campaign
              </motion.h2>
              <motion.p variants={itemVariants} className="social-subtitle">
                Stay updated with the latest news, events, and campus initiatives
              </motion.p>
              
              <div className="social-grid">
                {socialPlatforms.map((social, index) => (
                  <motion.a
                    key={social.platform}
                    href="#"
                    className="social-card"
                    style={{ '--social-color': social.color }}
                    variants={itemVariants}
                    custom={index}
                    whileHover={{ 
                      y: -15,
                      rotate: index % 2 === 0 ? 1 : -1,
                      scale: 1.05
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="social-icon-container">
                      <span className="social-icon">{social.icon}</span>
                      <motion.div 
                        className="social-glow"
                        animate={{
                          opacity: [0.3, 0.6, 0.3],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </div>
                    <div className="social-info">
                      <h3>{social.platform}</h3>
                      <p className="social-handle">{social.handle}</p>
                      <div className="social-stats">
                        <span className="followers-count">{social.followers}</span>
                        <span className="followers-label">followers</span>
                      </div>
                    </div>
                    <div className="social-action">
                      <span className="follow-text">Follow</span>
                      <span className="action-arrow">→</span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Newsletter Signup */}
              <motion.div 
                variants={itemVariants}
                className="newsletter-section"
              >
                <div className="newsletter-card">
                  <div className="newsletter-content">
                    <h3>📬 Join Our Newsletter</h3>
                    <p>Get exclusive updates, event invites, and campaign news directly in your inbox</p>
                    <div className="newsletter-form">
                      <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="newsletter-input"
                      />
                      <motion.button 
                        className="btn btn-accent"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Subscribe
                      </motion.button>
                    </div>
                    <p className="newsletter-note">No spam, unsubscribe anytime</p>
                  </div>
                  <motion.div 
                    className="newsletter-graphic"
                    animate={{
                      y: [0, -5, 0],
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    ✉️📱💌
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;