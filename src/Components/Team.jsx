import React from 'react';
import { motion } from 'framer-motion';
import '../Styles/Team.css';

const Team = () => {
  const coreTeam = [
    {
      id: 1,
      name: 'Alex',
      role: 'Campaign Manager',
      course: 'Political Science, Year 4',
      bio: 'Former student council VP with 3 years of campus leadership experience',
      emoji: '🎯',
      color: '#3498DB'
    },
    {
      id: 2,
      name: 'Martha',
      role: 'Outreach Coordinator',
      course: 'Communications, Year 3',
      bio: 'Led successful campaigns for campus sustainability initiatives',
      emoji: '📢',
      color: '#2ECC71'
    },
    {
      id: 3,
      name: 'David',
      role: 'Digital Director',
      course: 'Computer Science, Year 3',
      bio: 'Built multiple campus apps and manages our social media presence',
      emoji: '💻',
      color: '#9B59B6'
    },
    {
      id: 4,
      name: 'Sarah',
      role: 'Events Coordinator',
      course: 'Event Management, Year 3',
      bio: 'Organized last year\'s successful Spring Festival on campus',
      emoji: '🎪',
      color: '#F39C12'
    }
  ];

  const facultyReps = [
    { faculty: 'Arts & Humanities', rep: 'Emmanuel', emoji: '🎨' },
    { faculty: 'Science', rep: 'Ryan', emoji: '🔬' },
    { faculty: 'Business', rep: 'Olivia', emoji: '💼' },
    { faculty: 'Engineering', rep: 'Mark', emoji: '⚙️' },
    { faculty: 'Health Sciences', rep: 'Sophia', emoji: '🏥' },
    { faculty: 'Law', rep: 'Bruce', emoji: '⚖️' }
  ];

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <h1>Meet The Team</h1>
            <p className="subtitle">
              A dedicated group of students working to make our campus better
            </p>
            <motion.div 
              className="floating-emoji"
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              👥✨
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        {/* Core Team */}
        <section className="core-team">
          <div className="section-title">
            <h2>Campaign Leadership</h2>
            <p>The students leading our movement</p>
          </div>
          
          <div className="team-grid">
            {coreTeam.map((member, index) => (
              <motion.div
                key={member.id}
                className="team-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div 
                  className="member-avatar"
                  style={{ backgroundColor: `${member.color}20` }}
                >
                  <div className="avatar-emoji" style={{ color: member.color }}>
                    {member.emoji}
                  </div>
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-course">{member.course}</p>
                  <p className="member-bio">{member.bio}</p>
                </div>
                <div className="member-social">
                  <motion.button 
                    className="social-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    👋 Connect
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Faculty Representatives */}
        <section className="faculty-reps">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="section-title">
              <h2>Faculty Representatives</h2>
              <p>Your voice in every academic department</p>
            </div>
            
            <div className="reps-grid">
              {facultyReps.map((rep, index) => (
                <motion.div
                  key={rep.faculty}
                  className="rep-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="rep-emoji">{rep.emoji}</div>
                  <h3>{rep.faculty}</h3>
                  <p className="rep-name">{rep.rep}</p>
                  <motion.button 
                    className="rep-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Message {rep.rep.split(' ')[0]}
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Join Team Section */}
        <section className="join-team">
          <motion.div 
            className="join-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="join-content">
              <h2>Want to Join Our Team?</h2>
              <p>We're always looking for passionate students to help with:</p>
              
              <div className="roles-list">
                {[
                  'Campus Outreach',
                  'Social Media Management',
                  'Event Planning',
                  'Graphic Design',
                  'Data Analysis',
                  'Photography/Videography'
                ].map((role, index) => (
                  <motion.div
                    key={role}
                    className="role-tag"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {role}
                  </motion.div>
                ))}
              </div>
              
              <div className="join-buttons">
                <motion.button 
                  className="btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Up to Volunteer
                </motion.button>
                <motion.button 
                  className="btn btn-accent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Attend Team Meeting
                </motion.button>
              </div>
            </div>
            
            <div className="join-graphic">
              <motion.div
                className="floating-people"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                👫👭👬
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Team;