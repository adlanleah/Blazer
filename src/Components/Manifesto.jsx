import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Manifesto.css';

const Manifesto = () => {
  const [activeSection, setActiveSection] = useState('welfare');
  const [activeTab, setActiveTab] = useState('policies'); // 'policies', 'timeline', 'full'
  const [isVisible, setIsVisible] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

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

    const section = document.getElementById('manifesto');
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

  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      boxShadow: [
        "0 0 0 0 rgba(52, 152, 219, 0)",
        "0 0 0 10px rgba(52, 152, 219, 0.3)",
        "0 0 0 0 rgba(52, 152, 219, 0)"
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const slideVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  // Manifesto data structure
  const manifestoData = {
    welfare: {
      title: 'Student Welfare & Support',
      icon: '❤️',
      points: [
        'Establish 24/7 mental health hotline with professional counselors',
        'Increase funding for disability support services by 30%',
        'Create free breakfast program for students in need',
        'Implement peer support system across all faculties',
        'Negotiate better healthcare plan with university administration'
      ],
      color: '#E74C3C',
      description: 'Comprehensive support system for student mental health and wellbeing'
    },
    academic: {
      title: 'Academic Excellence',
      icon: '📚',
      points: [
        'Extend library hours to 24/7 during exam periods',
        'Create more quiet study spaces across campus',
        'Establish free tutoring program for struggling students',
        'Push for clearer assessment criteria and timely feedback',
        'Advocate for more practical, career-focused courses'
      ],
      color: '#3498DB',
      description: 'Enhancing learning environments and academic support systems'
    },
    campus: {
      title: 'Campus Life & Community',
      icon: '🎉',
      points: [
        'Increase club funding by 25% across all student groups',
        'Organize monthly campus-wide social events',
        'Create international student welcome program',
        'Establish campus safety patrols during late hours',
        'Develop campus sustainability initiatives'
      ],
      color: '#2ECC71',
      description: 'Building vibrant campus community and sustainable infrastructure'
    },
    career: {
      title: 'Career & Future',
      icon: '💼',
      points: [
        'Establish industry mentorship program with local businesses',
        'Create paid internship opportunities through university partnerships',
        'Organize career fairs twice per semester',
        'Provide free resume workshops and interview coaching',
        'Build alumni network for current students'
      ],
      color: '#F39C12',
      description: 'Preparing students for successful careers post-graduation'
    }
  };

  // Complete manifesto points for summary view
  const completeManifestoPoints = [
    {
      id: 1,
      title: "Academic Reform",
      icon: "🎓",
      color: "#3498DB",
      points: [
        "24/7 library access during exam periods",
        "Expansion of free tutoring programs",
        "Mental health days for students",
        "Improved academic advising system",
        "Digital submission system for all assignments"
      ]
    },
    {
      id: 2,
      title: "Campus Infrastructure",
      icon: "🏛️",
      color: "#2ECC71",
      points: [
        "Renovation of student union building",
        "Campus-wide Wi-Fi improvement project",
        "Accessibility upgrades across campus",
        "Sustainable energy initiatives",
        "Modern study pods installation"
      ]
    },
    {
      id: 3,
      title: "Student Support",
      icon: "🤝",
      color: "#9B59B6",
      points: [
        "Increased counseling services",
        "Emergency financial aid fund",
        "Career development workshops",
        "International student support program",
        "Peer mentoring network"
      ]
    },
    {
      id: 4,
      title: "Campus Life",
      icon: "🎪",
      color: "#E74C3C",
      points: [
        "More funding for student clubs (+25% budget)",
        "Regular campus events and festivals",
        "Improved sports facilities",
        "Student-run cafe initiative",
        "Cultural exchange programs"
      ]
    }
  ];

  // Implementation timeline
  const timeline = [
    { 
      period: 'First 30 Days', 
      title: 'Immediate Actions',
      actions: [
        'Establish student advisory committees',
        'Begin 24/7 library pilot program',
        'Launch campus safety survey',
        'Set up welfare hotline'
      ],
      icon: '🚀'
    },
    { 
      period: 'First Semester', 
      title: 'Short-term Goals',
      actions: [
        'Launch expanded tutoring program',
        'Begin campus Wi-Fi upgrades',
        'Start club funding review',
        'Establish industry partnerships'
      ],
      icon: '📈'
    },
    { 
      period: 'Full Academic Year', 
      title: 'Long-term Vision',
      actions: [
        'Complete infrastructure projects',
        'Establish all support programs',
        'Implement sustainability initiatives',
        'Launch career mentorship network'
      ],
      icon: '🎯'
    },
    { 
      period: 'Ongoing', 
      title: 'Continuous Improvement',
      actions: [
        'Regular town halls with student feedback',
        'Quarterly progress reports',
        'Annual policy review',
        'Student satisfaction surveys'
      ],
      icon: '🔄'
    }
  ];

  // Download manifesto PDF (simulated)
  const handleDownload = () => {
    setDownloaded(true);
    
    // Simulate download process
    setTimeout(() => {
      // In real implementation, this would trigger actual download
      // window.open('/manifesto.pdf', '_blank');
      
      // Show success message
      setTimeout(() => {
        setDownloaded(false);
      }, 3000);
    }, 1500);
  };

  // Manifesto statistics
  const manifestoStats = [
    { label: 'Pages', value: '15', icon: '📄' },
    { label: 'Policy Points', value: '48', icon: '📋' },
    { label: 'Months Research', value: '6', icon: '🔬' },
    { label: 'Student Consultations', value: '500+', icon: '👥' }
  ];

  return (
    <section id="manifesto" className="section manifesto-section">
      <div className="container">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="manifesto-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            My Manifesto
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            A comprehensive plan for a better university experience
          </motion.p>
          
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="manifesto-quote"
          >
            <div className="quote-content">
              <motion.span 
                className="quote-mark"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                "
              </motion.span>
              <p className="quote-text">
                "Every student deserves to thrive, not just survive. Let's build a campus where everyone belongs."
              </p>
              <div className="quote-author">
                <span className="author-dash">—</span>
                <span className="author-name">Katongole Billy</span>
                <span className="author-title">Candidate for Guild President</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Manifesto Tabs */}
        <motion.div 
          variants={containerVariants}
          className="manifesto-tabs"
        >
          {['policies', 'timeline', 'full'].map((tab) => (
            <motion.button
              key={tab}
              className={`manifesto-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
            >
              {tab === 'policies' && '📋 Key Policies'}
              {tab === 'timeline' && '📅 Implementation Timeline'}
              {tab === 'full' && '📄 Full Manifesto'}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Policies Tab */}
          {activeTab === 'policies' && (
            <motion.div
              key="policies"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              {/* Policy Category Tabs */}
              <motion.div 
                variants={itemVariants}
                className="policy-categories"
              >
                {Object.entries(manifestoData).map(([key, section]) => (
                  <motion.button
                    key={key}
                    className={`policy-category ${activeSection === key ? 'active' : ''}`}
                    onClick={() => setActiveSection(key)}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ 
                      borderColor: activeSection === key ? section.color : 'transparent',
                      background: activeSection === key ? `${section.color}15` : 'var(--light)'
                    }}
                  >
                    <span className="category-icon" style={{ color: section.color }}>
                      {section.icon}
                    </span>
                    <span className="category-title">
                      {section.title.split('&')[0]}
                    </span>
                  </motion.button>
                ))}
              </motion.div>

              {/* Active Policy Section */}
              <motion.div
                key={activeSection}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                className="policy-section"
              >
                <div 
                  className="section-header"
                  style={{ borderLeftColor: manifestoData[activeSection].color }}
                >
                  <div className="header-content">
                    <div className="section-icon" style={{ color: manifestoData[activeSection].color }}>
                      {manifestoData[activeSection].icon}
                    </div>
                    <div>
                      <h2 className="section-title">{manifestoData[activeSection].title}</h2>
                      <p className="section-description">
                        {manifestoData[activeSection].description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="policy-points">
                  {manifestoData[activeSection].points.map((point, index) => (
                    <motion.div
                      key={index}
                      className="policy-point"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div 
                        className="point-marker"
                        style={{ backgroundColor: manifestoData[activeSection].color }}
                      />
                      <div className="point-content">
                        <p>{point}</p>
                        <motion.div 
                          className="point-progress"
                          style={{ backgroundColor: `${manifestoData[activeSection].color}40` }}
                        >
                          <motion.div 
                            className="progress-bar"
                            style={{ backgroundColor: manifestoData[activeSection].color }}
                            initial={{ width: 0 }}
                            animate={{ width: '75%' }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div 
                variants={containerVariants}
                className="manifesto-stats"
              >
                <div className="stats-grid">
                  {manifestoStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className="stat-card"
                      variants={itemVariants}
                      custom={index}
                      whileHover={{ y: -5 }}
                    >
                      <div className="stat-icon">{stat.icon}</div>
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <motion.h2 
                variants={itemVariants}
                className="timeline-title"
              >
                Implementation Timeline
              </motion.h2>
              <motion.p 
                variants={itemVariants}
                className="timeline-subtitle"
              >
                My first 100 days in office and beyond
              </motion.p>

              <div className="timeline-container">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    className="timeline-item"
                    variants={itemVariants}
                    custom={index}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="timeline-marker">
                      <div className="marker-icon">{item.icon}</div>
                      {index < timeline.length - 1 && (
                        <motion.div 
                          className="marker-line"
                          initial={{ height: 0 }}
                          animate={{ height: '100%' }}
                          transition={{ delay: index * 0.3 + 0.5 }}
                        />
                      )}
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-period">
                        <span className="period-badge">{item.period}</span>
                        <h3>{item.title}</h3>
                      </div>
                      <div className="timeline-actions">
                        {item.actions.map((action, i) => (
                          <motion.div
                            key={i}
                            className="action-item"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 + index * 0.2 }}
                          >
                            <span className="action-bullet">•</span>
                            <span>{action}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Full Manifesto Tab */}
          {activeTab === 'full' && (
            <motion.div
              key="full"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="full-manifesto">
                {/* Download Card */}
                <motion.div 
                  className="download-card"
                  variants={pulseVariants}
                  animate="pulse"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="download-content">
                    <div className="download-header">
                      <div className="download-icon">📄</div>
                      <div>
                        <h3>Download Full Manifesto</h3>
                        <p className="file-details">
                          15-page detailed document with implementation plans, timelines, and budget proposals.
                        </p>
                      </div>
                    </div>
                    
                    <div className="file-info">
                      <span className="info-item">
                        <span className="info-icon">📅</span>
                        <span>Updated: March 2026</span>
                      </span>
                      <span className="info-divider">•</span>
                      <span className="info-item">
                        <span className="info-icon">📄</span>
                        <span>15 pages</span>
                      </span>
                      <span className="info-divider">•</span>
                      <span className="info-item">
                        <span className="info-icon">💾</span>
                        <span>2.1 MB PDF</span>
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      {!downloaded ? (
                        <motion.button
                          key="download"
                          className="btn btn-accent download-btn"
                          onClick={handleDownload}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          📥 Download Full Manifesto (PDF)
                        </motion.button>
                      ) : (
                        <motion.div
                          key="success"
                          className="download-success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                        >
                          <span className="success-icon">✅</span>
                          <span className="success-text">
                            Download started! Check your downloads folder.
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  <motion.div 
                    className="download-graphic"
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                  >
                    📚🎓✨
                  </motion.div>
                </motion.div>

                {/* Complete Manifesto Summary */}
                <motion.div 
                  variants={containerVariants}
                  className="complete-manifesto"
                >
                  <motion.h2 
                    variants={itemVariants}
                    className="summary-title"
                  >
                    Complete Policy Summary
                  </motion.h2>
                  
                  <div className="manifesto-grid">
                    {completeManifestoPoints.map((section, index) => (
                      <motion.div
                        key={section.id}
                        className="manifesto-card"
                        variants={itemVariants}
                        custom={index}
                        whileHover={{ y: -10, scale: 1.02 }}
                      >
                        <div className="card-header">
                          <div 
                            className="card-icon"
                            style={{ backgroundColor: `${section.color}20`, color: section.color }}
                          >
                            {section.icon}
                          </div>
                          <h4>{section.title}</h4>
                          <div className="card-number">{section.id}</div>
                        </div>
                        
                        <ul className="card-points">
                          {section.points.map((point, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 + index * 0.2 }}
                              whileHover={{ x: 5 }}
                            >
                              <span className="point-bullet" style={{ color: section.color }}>•</span>
                              {point}
                            </motion.li>
                          ))}
                        </ul>
                        
                        <div className="card-footer">
                          <span className="points-count">
                            {section.points.length} key points
                          </span>
                          <motion.button 
                            className="read-more-btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ color: section.color }}
                          >
                            Read More →
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Manifesto Footer Note */}
                <motion.div 
                  variants={itemVariants}
                  className="manifesto-footer"
                >
                  <div className="footer-note">
                    <div className="note-icon">💡</div>
                    <div className="note-content">
                      <p>
                        <strong>Note:</strong> This is a summary of key policies. The full manifesto includes 
                        detailed budget breakdowns, research data, implementation plans, stakeholder 
                        consultations, and measurable success metrics.
                      </p>
                      <p className="footer-cta">
                        For complete details, please download the full manifesto document above.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Manifesto CTA */}
        <motion.div 
          variants={containerVariants}
          className="manifesto-cta"
        >
          <div className="cta-card">
            <div className="cta-content">
              <h2>Ready to Make These Changes Reality?</h2>
              <p>Join the movement and help implement these policies on our campus.</p>
              <div className="cta-buttons">
                <motion.button 
                  className="btn btn-accent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🗳️ Vote for Change
                </motion.button>
                <motion.button 
                  className="btn btn-outline"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🤝 Join the Campaign
                </motion.button>
              </div>
            </div>
            <motion.div 
              className="cta-graphic"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🎓✨🌟
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Manifesto;