import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Footer.css';

const Footer = ({ activeSection }) => {
  const currentYear = new Date().getFullYear();
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  // Show back to top button on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      y: [0, -5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.1, 1],
      boxShadow: [
        "0 0 0 0 rgba(52, 152, 219, 0)",
        "0 0 0 10px rgba(52, 152, 219, 0.3)",
        "0 0 0 0 rgba(52, 152, 219, 0)"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Navigation links
  const navLinks = [
    { path: '/', label: 'Home', id: 'home' },
    { path: '/manifesto', label: 'Manifesto', id: 'manifesto' },
    { path: '/team', label: 'Our Team', id: 'team' },
    { path: '/events', label: 'Events', id: 'events' },
    { path: '/contact', label: 'Contact', id: 'contact' },
  ];

  // Quick links
  const quickLinks = [
    { path: '/manifesto#policies', label: 'Our Policies' },
    { path: '/manifesto#vision', label: 'Our Vision' },
    { path: '/events#upcoming', label: 'Upcoming Events' },
    { path: '/Volunteer#volunteer', label: 'Volunteer' }
  ];

  // Important pages
  const importantLinks = [
    { path: '/vote', label: 'Voting Guide', icon: '🗳️' },
    { path: '/candidates', label: 'Meet Candidates', icon: '👥' },
    { path: '/faq', label: 'FAQ', icon: '❓' },
    { path: '/resources', label: 'Resources', icon: '📚' },
    { path: '/news', label: 'Campaign News', icon: '📰' },
  ];

  // Contact information
  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'billy1katongole@gmail.com', link: 'mailto:billy1katongole@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+256 700 000 000', link: 'tel:+256700000000' },
    { icon: '📍', label: 'Office', value: 'Student Lounge, Level 3' },
    { icon: '🕐', label: 'Hours', value: 'Mon-Fri: 10AM-6PM, Sat: 12PM-4PM' },
  ];

  // Social media links with Remix Icons
const socialLinks = [
  { 
    platform: 'Instagram',  
    icon: '<i class="ri-instagram-line"></i>', 
    color: '#E1306C', 
    url: '#' 
  },
  { 
    platform: 'Twitter',  
    icon: '<i class="ri-twitter-x-fill"></i>', 
    color: '#1DA1F2', 
    url: '#' 
  },
  { 
    platform: 'TikTok', 
    icon: '<i class="ri-tiktok-line"></i>', 
    color: '#000000', 
    url: '#' 
  },
  { 
    platform: 'LinkedIn', 
    icon: '<i class="ri-linkedin-fill"></i>', 
    color: '#0077B5', 
    url: '#' 
  },
  { 
    platform: 'YouTube',  
    icon: '<i class="ri-youtube-line"></i>', 
    color: '#FF0000', 
    url: '#' 
  },
];


  // Voting information
  const votingInfo = {
    dates: 'May 1-3, 2026',
    location: 'Student Portal & Campus Polling Stations',
    slogan: 'Your Voice Matters!',
    reminder: 'Don\'t forget to bring your student ID'
  };


  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      {/* Animated Background */}
      <div className="footer-background">
        <div className="background-shapes">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="shape"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      <div className="container">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="footer-content"
        >
          {/* Brand Section */}
          <motion.div 
            variants={itemVariants}
            className="footer-brand"
          >
            <motion.div 
              className="footer-logo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                className="logo-icon"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                🎓
              </motion.div>
              <div className="logo-text">
                <motion.span 
                  className="name"
                  animate={{ color: ['#2C3E50', '#3498DB', '#2C3E50'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  KATONGOLE BILLY
                </motion.span>
                <motion.span 
                  className="title"
                  animate={{ color: ['#E74C3C', '#F39C12', '#E74C3C'] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  FOR GUILD PRESIDENT
                </motion.span>
              </div>
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="mission"
            >
              Building a better campus experience for every student. 
              Your voice matters, and together we can make a difference.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="campus-tag"
              whileHover={{ scale: 1.02 }}
            >
              <motion.span 
                className="uni-icon"
                variants={floatVariants}
                animate="float"
              >
                🏛️
              </motion.span>
              University Student Guild Election 2026
            </motion.div>
          </motion.div>

          {/* Navigation Section */}
          <motion.div 
            variants={itemVariants}
            className="footer-nav"
          >
            <h3>Navigation</h3>
            <ul>
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link 
                    to={link.path}
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(link.id)}
                  >
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      → {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div 
            variants={itemVariants}
            className="footer-links"
          >
            <h3>Quick Links</h3>
            <ul>
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={link.path}>
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      • {link.label}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Important Links */}
            <div className="important-links">
              <h4>Important Pages</h4>
              <div className="important-grid">
                {importantLinks.map((link, index) => (
                  <motion.a
                    key={link.path}
                    href={link.path}
                    className="important-link"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -3 }}
                  >
                    <span className="link-icon">{link.icon}</span>
                    <span>{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div 
            variants={itemVariants}
            className="footer-contact"
          >
            <h3>Contact Us</h3>
            <ul>
              {contactInfo.map((info, index) => (
                <motion.li
                  key={info.label}
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="contact-icon">{info.icon}</span>
                  <div className="contact-details">
                    <span className="contact-label">{info.label}:</span>
                    {info.link ? (
                      <a href={info.link} className="contact-value">{info.value}</a>
                    ) : (
                      <span className="contact-value">{info.value}</span>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Voting Information */}
            <motion.div 
              className="voting-info"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h4>
                <motion.span 
                  className="vote-icon"
                  variants={pulseVariants}
                  animate="pulse"
                >
                  🗳️
                </motion.span>
                Voting Information
              </h4>
              <div className="voting-details">
                <p><strong>Dates:</strong> {votingInfo.dates}</p>
                <p><strong>Where:</strong> {votingInfo.location}</p>
                <p className="voting-slogan">🎯 {votingInfo.slogan}</p>
                <p className="voting-reminder">📝 {votingInfo.reminder}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Social & Newsletter Section */}
          <motion.div 
            variants={itemVariants}
            className="footer-social"
          >
            <h3>Connect With Us</h3>
            
                          {/* Social Media Links */}
                  <div className="social-grid">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.platform}
                      href={social.url}
                      className="social-card"
                      style={{ '--social-color': social.color }}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        y: -5,
                        scale: 1.05,
                        backgroundColor: `${social.color}20`
                      }}
                    >
                      <div className="social-icon" style={{ color: social.color }}>
                        <i className={social.icon}></i>
                      </div>

                      <div className="social-info">
                        <span className="social-platform">{social.platform}</span>
                        <span className="social-handle">{social.handle}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>

            </motion.div>
          </motion.div>
      

        {/* Centered Bottom Bar */}
        <motion.div 
          className="footer-bottom"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="bottom-content">
            {/* Copyright Section */}
            <motion.div 
              className="copyright-section"
              whileHover={{ scale: 1.02 }}
            >
              <div className="copyright">
                <span className="copyright-text">
                  © {currentYear} Katongole Billy for Guild President.
                </span>
                <span className="rights-text">
                  All rights reserved.
                </span>
              </div>
              <div className="disclaimer">
                This website is for the University Student Guild Election 2026 campaign.
              </div>
            </motion.div>

            {/* Center Actions */}
            <motion.div 
              className="center-actions"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="action-buttons">
                <motion.a 
                  href="#"
                  className="policy-link"
                  whileHover={{ scale: 1.05, color: "var(--secondary)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Privacy Policy
                </motion.a>
                <span className="separator">•</span>
                <motion.a 
                  href="#"
                  className="terms-link"
                  whileHover={{ scale: 1.05, color: "var(--secondary)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Terms of Service
                </motion.a>
                <span className="separator">•</span>
                <motion.a 
                  href="#"
                  className="accessibility-link"
                  whileHover={{ scale: 1.05, color: "var(--secondary)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Accessibility
                </motion.a>
              </div>
              
              <div className="campaign-tagline">
                <motion.span
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎓 Building a Better Campus Together
                </motion.span>
              </div>
            </motion.div>

            {/* Back to Top */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.div
                  className="back-to-top-container"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                >
                  <motion.button 
                    className="back-to-top"
                    onClick={scrollToTop}
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: "var(--secondary)",
                      color: "white"
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <motion.span
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      ↑
                    </motion.span>
                    <span>Back to Top</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;