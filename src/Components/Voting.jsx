import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Countdown from 'react-countdown';
import '../Styles/Voting.css';

const Voting = () => {
  const [votingStatus, setVotingStatus] = useState('upcoming'); // 'upcoming', 'live', 'ended'
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [results, setResults] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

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
        "0 0 0 0 rgba(46, 204, 113, 0)",
        "0 0 0 10px rgba(46, 204, 113, 0.3)",
        "0 0 0 0 rgba(46, 204, 113, 0)"
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Voting dates
  const votingDates = {
    start: '2026-05-01T08:00:00',
    end: '2026-05-03T20:00:00',
    timezone: 'EAT'
  };

  // Candidates list
  const candidates = [
    {
      id: 1,
      name: 'Katongole Billy',
      position: 'Guild President',
      slogan: 'Your Voice, Our Campus',
      color: '#3498DB',
      avatar: '👨‍🎓',
      votes: 1250,
      percentage: 42,
      policies: ['Student Welfare', 'Academic Support', 'Campus Development']
    },
    {
      id: 2,
      name: 'Sarah Chen',
      position: 'Guild President',
      slogan: 'Progress & Unity',
      color: '#2ECC71',
      avatar: '👩‍🎓',
      votes: 980,
      percentage: 33,
      policies: ['Sustainability', 'Technology', 'Diversity']
    },
    {
      id: 3,
      name: 'Alex Johnson',
      position: 'Guild President',
      slogan: 'Traditional Values',
      color: '#E74C3C',
      avatar: '👨‍🎓',
      votes: 720,
      percentage: 25,
      policies: ['Heritage', 'Discipline', 'Tradition']
    }
  ];

  // Voting locations
  const votingLocations = [
    { name: 'Main Campus Hall', hours: '8AM - 8PM', capacity: 'High', emoji: '🏛️' },
    { name: 'Student Union', hours: '9AM - 9PM', capacity: 'Medium', emoji: '🏢' },
    { name: 'Library Complex', hours: '8AM - 6PM', capacity: 'Low', emoji: '📚' },
    { name: 'Online Portal', hours: '24/7', capacity: 'Unlimited', emoji: '💻' }
  ];

  // Voting requirements
  const requirements = [
    { item: 'Valid Student ID', emoji: '🆔', mandatory: true },
    { item: 'Active Enrollment Status', emoji: '📚', mandatory: true },
    { item: 'No Outstanding Dues', emoji: '💳', mandatory: false },
    { item: 'Completed Voter Registration', emoji: '📝', mandatory: true }
  ];

  // Handle voting
  const handleVote = (candidateId) => {
    if (votingStatus !== 'live' || hasVoted) return;
    
    setSelectedCandidate(candidateId);
    
    // Simulate API call
    setTimeout(() => {
      setHasVoted(true);
      setShowConfetti(true);
      
      // Update results
      const updatedCandidates = candidates.map(candidate => ({
        ...candidate,
        votes: candidate.id === candidateId ? candidate.votes + 1 : candidate.votes,
        percentage: candidate.id === candidateId ? 
          Math.round(((candidate.votes + 1) / (candidates.reduce((sum, c) => sum + c.votes, 0) + 1)) * 100) :
          Math.round((candidate.votes / (candidates.reduce((sum, c) => sum + c.votes, 0) + 1)) * 100)
      }));
      
      setResults(updatedCandidates);
      
      // Hide confetti after 3 seconds
      setTimeout(() => setShowConfetti(false), 3000);
    }, 1000);
  };

  // Countdown renderer
  const countdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="countdown-complete">Voting has started! 🎉</span>;
    }
    
    return (
      <div className="countdown-timer">
        <div className="countdown-item">
          <span className="countdown-value">{days}</span>
          <span className="countdown-label">Days</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-value">{hours}</span>
          <span className="countdown-label">Hours</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-value">{minutes}</span>
          <span className="countdown-label">Minutes</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-value">{seconds}</span>
          <span className="countdown-label">Seconds</span>
        </div>
      </div>
    );
  };

  // Check voting status based on current time
  useEffect(() => {
    const now = new Date();
    const start = new Date(votingDates.start);
    const end = new Date(votingDates.end);
    
    if (now < start) setVotingStatus('upcoming');
    else if (now >= start && now <= end) setVotingStatus('live');
    else setVotingStatus('ended');
  }, []);

  return (
    <section id="voting" className="section voting-section">
      {/* Confetti Effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            className="confetti-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#3498DB', '#2ECC71', '#E74C3C', '#F39C12', '#9B59B6'][Math.floor(Math.random() * 5)]
                }}
                initial={{ y: -100, x: Math.random() * 100 - 50, rotate: 0 }}
                animate={{
                  y: window.innerHeight,
                  x: Math.random() * 200 - 100,
                  rotate: 360
                }}
                transition={{
                  duration: 3,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="voting-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Cast Your Vote
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Your voice matters! Participate in shaping the future of our campus.
          </motion.p>
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="floating-icons"
          >
            🗳️✨🎯
          </motion.div>
        </motion.div>

        {/* Voting Status Banner */}
        <motion.div 
          variants={itemVariants}
          className={`voting-status-banner ${votingStatus}`}
        >
          <div className="status-content">
            <div className="status-icon">
              {votingStatus === 'upcoming' && '⏰'}
              {votingStatus === 'live' && '🔥'}
              {votingStatus === 'ended' && '🏁'}
            </div>
            <div className="status-text">
              <h3>
                {votingStatus === 'upcoming' && 'Voting Starts Soon'}
                {votingStatus === 'live' && 'Voting is LIVE!'}
                {votingStatus === 'ended' && 'Voting Has Ended'}
              </h3>
              <p>
                {votingStatus === 'upcoming' && 'Get ready to make your choice'}
                {votingStatus === 'live' && 'Cast your vote now!'}
                {votingStatus === 'ended' && 'Thank you for participating'}
              </p>
            </div>
          </div>
          
          {votingStatus === 'upcoming' && (
            <motion.div 
              className="countdown-container"
              variants={pulseVariants}
              animate="pulse"
            >
              <Countdown 
                date={votingDates.start} 
                renderer={countdownRenderer}
              />
            </motion.div>
          )}
          
          {votingStatus === 'live' && (
            <motion.button
              className="btn btn-accent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🗳️ Vote Now
            </motion.button>
          )}
        </motion.div>

        <div className="voting-content">
          {/* Voting Information */}
          <motion.div 
            variants={containerVariants}
            className="voting-info-grid"
          >
            {/* Dates & Times */}
            <motion.div 
              variants={itemVariants}
              className="info-card"
            >
              <div className="card-header">
                <div className="card-icon">📅</div>
                <h3>Voting Schedule</h3>
              </div>
              <div className="card-content">
                <div className="schedule-item">
                  <span className="schedule-label">Starts:</span>
                  <span className="schedule-value">
                    {new Date(votingDates.start).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-label">Ends:</span>
                  <span className="schedule-value">
                    {new Date(votingDates.end).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-label">Time Zone:</span>
                  <span className="schedule-value">EAT (UTC+3)</span>
                </div>
              </div>
            </motion.div>

            {/* Voting Locations */}
            <motion.div 
              variants={itemVariants}
              className="info-card"
            >
              <div className="card-header">
                <div className="card-icon">📍</div>
                <h3>Voting Locations</h3>
              </div>
              <div className="card-content">
                <div className="locations-grid">
                  {votingLocations.map((location, index) => (
                    <motion.div
                      key={index}
                      className="location-item"
                      whileHover={{ x: 5 }}
                    >
                      <span className="location-emoji">{location.emoji}</span>
                      <div className="location-details">
                        <span className="location-name">{location.name}</span>
                        <span className="location-hours">{location.hours}</span>
                        <span className={`location-capacity ${location.capacity.toLowerCase()}`}>
                          {location.capacity} Traffic
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Requirements */}
            <motion.div 
              variants={itemVariants}
              className="info-card"
            >
              <div className="card-header">
                <div className="card-icon">✅</div>
                <h3>Voting Requirements</h3>
              </div>
              <div className="card-content">
                <div className="requirements-list">
                  {requirements.map((req, index) => (
                    <motion.div
                      key={index}
                      className="requirement-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="requirement-emoji">{req.emoji}</span>
                      <span className="requirement-text">{req.item}</span>
                      {req.mandatory && (
                        <span className="requirement-mandatory">Required</span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* How to Vote */}
            <motion.div 
              variants={itemVariants}
              className="info-card"
            >
              <div className="card-header">
                <div className="card-icon">📝</div>
                <h3>How to Vote</h3>
              </div>
              <div className="card-content">
                <ol className="steps-list">
                  {[
                    'Visit any voting location or the online portal',
                    'Present your student ID for verification',
                    'Receive your unique ballot paper',
                    'Mark your preferred candidate',
                    'Submit your vote securely',
                    'Get your "I Voted" sticker!'
                  ].map((step, index) => (
                    <motion.li
                      key={index}
                      className="step-item"
                      whileHover={{ x: 5 }}
                    >
                      <span className="step-number">{index + 1}</span>
                      <span className="step-text">{step}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </motion.div>

          {/* Candidates Section */}
          <motion.div 
            variants={containerVariants}
            className="candidates-section"
          >
            <motion.h2 variants={itemVariants} className="section-title">
              Meet the Candidates
            </motion.h2>
            <motion.p variants={itemVariants} className="section-subtitle">
              Review each candidate's platform before making your decision
            </motion.p>

            <div className="candidates-grid">
              {candidates.map((candidate, index) => (
                <motion.div
                  key={candidate.id}
                  className="candidate-card"
                  variants={itemVariants}
                  custom={index}
                  whileHover={{ y: -10, scale: 1.02 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div 
                    className="candidate-avatar"
                    style={{ backgroundColor: candidate.color }}
                  >
                    <span className="avatar-icon">{candidate.avatar}</span>
                    {votingStatus === 'live' && !hasVoted && (
                      <motion.button
                        className="vote-action-btn"
                        onClick={() => handleVote(candidate.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        Vote Now
                      </motion.button>
                    )}
                    {selectedCandidate === candidate.id && (
                      <motion.div 
                        className="selected-indicator"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </div>
                  
                  <div className="candidate-content">
                    <div className="candidate-header">
                      <h3>{candidate.name}</h3>
                      <span className="candidate-position">{candidate.position}</span>
                    </div>
                    
                    <div className="candidate-slogan">
                      "{candidate.slogan}"
                    </div>
                    
                    <div className="candidate-policies">
                      <h4>Key Policies:</h4>
                      <div className="policy-tags">
                        {candidate.policies.map((policy, i) => (
                          <span key={i} className="policy-tag">
                            {policy}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Results Display */}
                    {(votingStatus === 'ended' || hasVoted) && results && (
                      <motion.div 
                        className="candidate-results"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <div className="results-bar">
                          <motion.div 
                            className="results-fill"
                            style={{ backgroundColor: candidate.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${candidate.percentage}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                          />
                        </div>
                        <div className="results-numbers">
                          <span className="votes-count">{candidate.votes.toLocaleString()} votes</span>
                          <span className="votes-percentage">{candidate.percentage}%</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Voting Results */}
          {(votingStatus === 'ended' || hasVoted) && (
            <motion.div 
              variants={containerVariants}
              className="results-section"
              initial="hidden"
              animate="visible"
            >
              <motion.h2 variants={itemVariants} className="section-title">
                {hasVoted ? 'Your Vote Has Been Cast!' : 'Voting Results'}
              </motion.h2>
              
              {hasVoted ? (
                <motion.div 
                  className="vote-confirmation"
                  variants={itemVariants}
                >
                  <div className="confirmation-icon">✅</div>
                  <h3>Thank You for Voting!</h3>
                  <p>Your vote has been securely recorded. Results will be announced after voting ends.</p>
                  <div className="confirmation-details">
                    <span>Vote ID: <strong>UGU2026-{Math.random().toString(36).substr(2, 9).toUpperCase()}</strong></span>
                    <span>Time: <strong>{new Date().toLocaleTimeString()}</strong></span>
                  </div>
                </motion.div>
              ) : (
                <div className="results-chart">
                  {results && results.map((candidate, index) => (
                    <motion.div
                      key={candidate.id}
                      className="result-row"
                      variants={itemVariants}
                      custom={index}
                    >
                      <div className="result-candidate">
                        <span 
                          className="result-color"
                          style={{ backgroundColor: candidate.color }}
                        />
                        <span className="result-name">{candidate.name}</span>
                      </div>
                      <div className="result-bar-container">
                        <motion.div 
                          className="result-bar"
                          style={{ backgroundColor: candidate.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${candidate.percentage}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </div>
                      <div className="result-numbers">
                        <span className="result-votes">{candidate.votes.toLocaleString()}</span>
                        <span className="result-percentage">{candidate.percentage}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* FAQ Section */}
          <motion.div 
            variants={containerVariants}
            className="faq-section"
          >
            <motion.h2 variants={itemVariants} className="section-title">
              Voting FAQ
            </motion.h2>
            <div className="faq-grid">
              {[
                {
                  q: 'Can I vote online?',
                  a: 'Yes! You can vote through the university student portal or visit any physical voting location.'
                },
                {
                  q: 'What if I lose my student ID?',
                  a: 'Visit the student affairs office for a temporary voting pass. You\'ll need to verify your identity.'
                },
                {
                  q: 'Can I change my vote after submitting?',
                  a: 'No, votes are final once submitted. Make sure to review your choice before submission.'
                },
                {
                  q: 'When will results be announced?',
                  a: 'Official results will be announced within 24 hours after voting closes.'
                },
                {
                  q: 'Is voting mandatory?',
                  a: 'Voting is not mandatory but highly encouraged. Your participation shapes campus leadership.'
                },
                {
                  q: 'Who can I contact for voting issues?',
                  a: 'Contact the election committee at elections@university.edu or visit the student union office.'
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  className="faq-card"
                  variants={itemVariants}
                  custom={index}
                  whileHover={{ y: -5 }}
                >
                  <div className="faq-question">
                    <span className="faq-icon">❓</span>
                    <h4>{faq.q}</h4>
                  </div>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Voting CTA */}
        <motion.div 
          variants={containerVariants}
          className="voting-cta"
        >
          <div className="cta-card">
            <div className="cta-content">
              <h2>Ready to Make Your Voice Heard?</h2>
              <p>Every vote counts in shaping the future of our campus community.</p>
              
              {votingStatus === 'upcoming' && (
                <div className="cta-buttons">
                  <motion.button 
                    className="btn btn-accent"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ⏰ Set Reminder
                  </motion.button>
                  <motion.button 
                    className="btn btn-outline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📚 Review Manifestos
                  </motion.button>
                </div>
              )}
              
              {votingStatus === 'live' && !hasVoted && (
                <div className="cta-buttons">
                  <motion.button 
                    className="btn btn-accent"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🗳️ Vote Now
                  </motion.button>
                  <motion.button 
                    className="btn btn-outline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📍 Find Voting Station
                  </motion.button>
                </div>
              )}
              
              {(votingStatus === 'ended' || hasVoted) && (
                <div className="cta-buttons">
                  <motion.button 
                    className="btn btn-accent"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📊 View Results
                  </motion.button>
                  <motion.button 
                    className="btn btn-outline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🎉 Celebrate Democracy
                  </motion.button>
                </div>
              )}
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
              🗳️✨🇺🇬
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Voting;