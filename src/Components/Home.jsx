import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import '../Styles/Home.css';


const Home = () => {
  const [counters, setCounters] = useState({
    students: 0,
    signatures: 0,
    events: 0,
    days: 0,
  });

  useEffect(() => {
    setCounters({
      students: 1250,
      signatures: 847,
      events: 12,
      days: 14,
    });
  }, []);

  const keyPoints = [
    { 
      id: 1, 
      title: 'Student Welfare', 
      icon: '❤️', 
      color: '#E74C3C',
      description: 'Better mental health support and affordable campus services'
    },
    { 
      id: 2, 
      title: 'Academic Support', 
      icon: '📚', 
      color: '#3498DB',
      description: 'Extended library hours and improved study spaces'
    },
    { 
      id: 3, 
      title: 'Campus Life', 
      icon: '🎉', 
      color: '#2ECC71',
      description: 'More social events and club funding'
    },
    { 
      id: 4, 
      title: 'Career Development', 
      icon: '💼', 
      color: '#F39C12',
      description: 'Industry partnerships and internship opportunities'
    },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Campaign Launch Party', date: 'Mar 15', time: '3 PM', location: 'Student Union' },
    { id: 2, title: 'Town Hall Meeting', date: 'Mar 18', time: '1 PM', location: 'Main Auditorium' },
    { id: 3, title: 'Coffee & Conversation', date: 'Mar 20', time: '10 AM', location: 'Campus Cafe' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="floating-shapes">
            <motion.div 
              className="shape shape-1"
              animate={{ 
                y: [0, -30, 0],
                x: [0, 20, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="shape shape-2"
              animate={{ 
                y: [0, 30, 0],
                x: [0, -20, 0]
              }}
              transition={{ 
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <motion.div
              className="candidate-image"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="image-placeholder">
                <span className="emoji">🎓</span>
                <div className="image-overlay">
                  <span>Your Candidate</span>
                </div>
              </div>
            </motion.div>

            <div className="hero-text">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="name">Katongole Billy</span>
                <span className="slogan">For Guild President</span>
              </motion.h1>
              
              <motion.p
                className="tagline"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="highlight">"Change Must Prevail"</span>
                <br />
                Fighting for a better student experience at every level
              </motion.p>
              
              <motion.div 
                className="hero-buttons"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link to="/manifesto" className="btn">
                  Read My Manifesto
                </Link>
                <Link to="/contact" className="btn btn-accent">
                  Join Our Team
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {Object.entries(counters).map(([key, value]) => (
              <motion.div 
                key={key}
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="stat-icon">
                  {key === 'students' && '👥'}
                  {key === 'signatures' && '✍️'}
                  {key === 'events' && '📅'}
                  {key === 'days' && '⏰'}
                </div>
                <h3>
                  <CountUp end={value} duration={2.5} separator="," />
                  {key === 'days' && '+'}
                </h3>
                <p>
                  {key === 'students' && 'Students Supporting'}
                  {key === 'signatures' && 'Petition Signatures'}
                  {key === 'events' && 'Campus Events'}
                  {key === 'days' && 'Days Until Election'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Points */}
      <section className="points-section">
        <div className="container">
          <div className="section-title">
            <h2>My Key Priorities</h2>
            <p>What I'll fight for as your Guild President</p>
          </div>
          
          <div className="points-grid">
            {keyPoints.map((point, index) => (
              <motion.div
                key={point.id}
                className="point-card"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{ borderTopColor: point.color }}
              >
                <div className="point-icon" style={{ backgroundColor: `${point.color}20`, color: point.color }}>
                  {point.icon}
                </div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
                <Link to="/manifesto" className="point-link">
                  Learn More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-preview">
        <div className="container">
          <div className="section-title">
            <h2>Upcoming Events</h2>
            <p>Come meet me and share your thoughts</p>
          </div>
          
          <div className="events-grid">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="event-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="event-date">
                  <span className="date">{event.date}</span>
                  <span className="time">{event.time}</span>
                </div>
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <p className="location">📍 {event.location}</p>
                  <motion.button 
                    className="event-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Add to Calendar
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="view-all">
            <Link to="/events" className="btn btn-accent">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="cta-content">
              <h2>Ready to Make a Difference on Campus?</h2>
              <p>Join hundreds of students who are already part of this movement for change.</p>
              <div className="cta-buttons">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/contact" className="btn">
                    Become a Volunteer
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/manifesto" className="btn btn-accent">
                    Read Full Platform
                  </Link>
                </motion.div>
              </div>
            </div>
            
            <motion.div 
              className="cta-graphic"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🎓✨
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>What Students Are Saying</h2>
          </div>
          
          <div className="testimonial-slider">
            {[
              {
                name: 'Stuart',
                role: 'Software Engineering, Year 2',
                text: "Billy actually listens to student concerns. His plan for 24/7 library access during exams is exactly what we need!",
                emoji: '💻'
              },
              {
                name: 'Adlan',
                role: 'Wildlife Club President',
                text: "Finally, a candidate who understands the importance of club funding. Billy's's platform supports all student activities.",
                emoji: '🎨'
              },
              {
                name: 'Michael',
                role: 'International Student Rep',
                text: "His international student support package shows he cares about every student's experience, not just the majority.",
                emoji: '🌍'
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="testimonial-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="testimonial-emoji">{testimonial.emoji}</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;