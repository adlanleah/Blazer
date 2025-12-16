import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Navbar.css';

const Navbar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation items with routing and section IDs
  const navItems = [
    { id: "home", label: "Home", path: "/", type: "route" },
    { id: "events", label: "Events", path: "/events", type: "route" },
    { id: "team", label: "Team", path: "/team", type: "route" },
    { id: "gallery", label: "Gallery", path: "/gallery", type: "route" },
    { id: "contact", label: "Contact", path: "/contact", type: "route",highlight: true },
    { id: "voting", label: "Vote Now", path: "/voting", type: "route", cta: true },
  ];

  // Handle navigation click
  const handleNavClick = (item) => {
    if (item.type === "route") {
      setActiveSection(item.id);
      setIsOpen(false);
    } else if (item.type === "section") {
      const sectionId = item.path.split('#')[1];
      setActiveSection(sectionId);
      setIsOpen(false);
      
      // If we're already on the page, scroll to section
      if (location.pathname === item.path.split('#')[0]) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  // Logo variants for animation
  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  // Nav link variants
  const navLinkVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }),
    hover: {
      scale: 1.1,
      color: "var(--accent)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  // Mobile menu variants
  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  // Mobile link variants
  const mobileLinkVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  // Hamburger menu variants
  const hamburgerVariants = {
    closed: {
      rotate: 0,
      transition: { duration: 0.3 }
    },
    open: {
      rotate: 90,
      transition: { duration: 0.3 }
    }
  };

  // Line variants for hamburger
  const lineVariants = {
    closed: {
      opacity: 1,
      transition: { duration: 0.3 }
    },
    open: (custom) => ({
      opacity: custom === 2 ? 0 : 1,
      rotate: custom === 1 ? 45 : custom === 3 ? -45 : 0,
      y: custom === 1 ? 8 : custom === 3 ? -8 : 0,
      transition: { duration: 0.3 }
    })
  };

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: 0.1
      }}
      style={{
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.98)',
        boxShadow: scrolled ? '0 5px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
      }}
    >
      <div className="container">
        <div className="nav-content">
          {/* Logo */}
          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            className="logo-container"
          >
            <Link to="/" className="logo" onClick={() => setActiveSection('home')}>
              <motion.div 
                className="logo-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6, type: "spring" }}
              >
                <span className="icon-text">🎓</span>
              </motion.div>
              <div className="logo-text">
                <motion.span 
                  className="logo-name"
                  animate={{ color: scrolled ? 'var(--primary)' : 'var(--primary)' }}
                >
                  Katongole Billy
                </motion.span>
                <motion.span 
                  className="logo-title"
                  animate={{ color: scrolled ? 'var(--secondary)' : 'var(--accent)' }}
                >
                  FOR GUILD PRESIDENT
                </motion.span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {navItems.map((item, index) => (
              <div key={item.id} className="nav-item-wrapper">
                {item.type === 'dropdown' ? (
                  <motion.div 
                    className="dropdown-container"
                    onHoverStart={() => setIsDropdownOpen(true)}
                    onHoverEnd={() => setIsDropdownOpen(false)}
                  >
                    <motion.button
                      className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                      variants={navLinkVariants}
                      initial="hidden"
                      animate="visible"
                      custom={index}
                      whileHover="hover"
                      onClick={() => handleNavClick(item)}
                    >
                      {item.label}
                      <motion.span 
                        className="dropdown-arrow"
                        animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                      >
                        ▼
                      </motion.span>
                      <motion.div 
                        className="underline"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div 
                          className="dropdown-menu"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.items.map((subItem) => (
                            <motion.div
                              key={subItem.id}
                              whileHover={{ x: 5 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              {subItem.type === 'route' ? (
                                <Link
                                  to={subItem.path}
                                  className="dropdown-link"
                                  onClick={() => {
                                    setActiveSection(subItem.id);
                                    setIsDropdownOpen(false);
                                  }}
                                >
                                  {subItem.label}
                                </Link>
                              ) : (
                                <a
                                  href={subItem.path}
                                  className="dropdown-link"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(subItem);
                                    setIsDropdownOpen(false);
                                  }}
                                >
                                  {subItem.label}
                                </a>
                              )}
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={navLinkVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                  >
                    {item.type === 'route' ? (
                      <Link
                        to={item.path}
                        className={`nav-link ${activeSection === item.id ? 'active' : ''} ${item.cta ? 'nav-cta' : ''} ${item.highlight ? 'nav-highlight' : ''}`}
                        onClick={() => handleNavClick(item)}
                        whileHover="hover"
                      >
                        {item.label}
                        <motion.div 
                          className="underline"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        {item.cta && (
                          <motion.div 
                            className="pulse-dot"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.7, 1, 0.7]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        )}
                      </Link>
                    ) : (
                      <a
                        href={`#${item.id}`}
                        className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item);
                        }}
                      >
                        {item.label}
                        <motion.div 
                          className="underline"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </a>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger Menu */}
          <motion.button 
            className="hamburger"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            variants={hamburgerVariants}
            animate={isOpen ? "open" : "closed"}
          >
            {[1, 2, 3].map((i) => (
              <motion.span
                key={i}
                custom={i}
                variants={lineVariants}
                animate={isOpen ? "open" : "closed"}
              />
            ))}
          </motion.button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="mobile-menu"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="mobile-nav-links">
                {navItems.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={mobileLinkVariants}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.type === 'dropdown' ? (
                      <div className="mobile-dropdown">
                        <button 
                          className="mobile-nav-link"
                          onClick={() => {
                            const firstSubItem = item.items[0];
                            handleNavClick(firstSubItem);
                          }}
                        >
                          {item.label}
                        </button>
                        <div className="mobile-submenu">
                          {item.items.map((subItem) => (
                            <motion.div
                              key={subItem.id}
                              variants={mobileLinkVariants}
                              whileHover={{ x: 5 }}
                            >
                              {subItem.type === 'route' ? (
                                <Link
                                  to={subItem.path}
                                  className="mobile-sub-link"
                                  onClick={() => {
                                    setActiveSection(subItem.id);
                                    setIsOpen(false);
                                  }}
                                >
                                  {subItem.label}
                                </Link>
                              ) : (
                                <a
                                  href={subItem.path}
                                  className="mobile-sub-link"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(subItem);
                                    setIsOpen(false);
                                  }}
                                >
                                  {subItem.label}
                                </a>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    ) : item.type === 'route' ? (
                      <Link
                        to={item.path}
                        className={`mobile-nav-link ${item.cta ? 'mobile-cta' : ''}`}
                        onClick={() => {
                          setActiveSection(item.id);
                          setIsOpen(false);
                        }}
                      >
                        {item.label}
                        {item.cta && (
                          <motion.span 
                            className="mobile-pulse"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.7, 1, 0.7]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            🔥
                          </motion.span>
                        )}
                      </Link>
                    ) : (
                      <a
                        href={`#${item.id}`}
                        className="mobile-nav-link"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item);
                          setIsOpen(false);
                        }}
                      >
                        {item.label}
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div 
        className="scroll-progress"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrolled ? (window.scrollY / (document.body.scrollHeight - window.innerHeight)) : 0 }}
        style={{ 
          originX: 0,
          transformOrigin: 'left center'
        }}
      />
    </motion.nav>
  );
};

export default Navbar;