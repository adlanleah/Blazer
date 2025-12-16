import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Volunteer.css';

const Volunteer = () => {
  const [activeTab, setActiveTab] = useState('signup');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    studentId: '',
    faculty: '',
    skills: '',
    availability: [],
    interests: [],
    experience: '',
    motivation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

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
        "0 0 0 0 rgba(231, 76, 60, 0)",
        "0 0 0 10px rgba(231, 76, 60, 0.3)",
        "0 0 0 0 rgba(231, 76, 60, 0)"
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Volunteer roles
  const volunteerRoles = [
    {
      id: 1,
      title: 'Canvassing Team',
      icon: '🚪',
      description: 'Door-to-door outreach and student engagement',
      requirements: ['Communication skills', 'Friendly personality', '2-4 hours/week'],
      color: '#3498DB',
      spots: '12/20 filled'
    },
    {
      id: 2,
      title: 'Social Media Squad',
      icon: '📱',
      description: 'Manage campaign social media and digital presence',
      requirements: ['Social media savvy', 'Content creation', '3-5 hours/week'],
      color: '#2ECC71',
      spots: '8/15 filled'
    },
    {
      id: 3,
      title: 'Event Crew',
      icon: '🎪',
      description: 'Help organize and run campaign events',
      requirements: ['Event planning', 'Team player', 'Flexible schedule'],
      color: '#9B59B6',
      spots: '15/25 filled'
    },
    {
      id: 4,
      title: 'Design Team',
      icon: '🎨',
      description: 'Create campaign materials and visual content',
      requirements: ['Design skills', 'Creativity', 'Portfolio preferred'],
      color: '#F39C12',
      spots: '6/10 filled'
    },
    {
      id: 5,
      title: 'Data & Research',
      icon: '📊',
      description: 'Analyze data and conduct research for strategy',
      requirements: ['Analytical skills', 'Attention to detail', 'Excel/Sheets'],
      color: '#1ABC9C',
      spots: '5/8 filled'
    },
    {
      id: 6,
      title: 'Photography/Videography',
      icon: '📸',
      description: 'Capture campaign moments and create videos',
      requirements: ['Equipment', 'Editing skills', 'Portfolio'],
      color: '#E74C3C',
      spots: '4/6 filled'
    }
  ];

  // Skills options
  const skillsOptions = [
    'Communication', 'Social Media', 'Event Planning', 'Design', 'Writing',
    'Data Analysis', 'Photography', 'Videography', 'Public Speaking',
    'Organization', 'Team Leadership', 'Research', 'Graphic Design',
    'Video Editing', 'Web Development', 'Marketing'
  ];

  // Availability options
  const availabilityOptions = [
    { id: 'weekdays', label: 'Weekdays', emoji: '📅' },
    { id: 'weekends', label: 'Weekends', emoji: '🎉' },
    { id: 'evenings', label: 'Evenings', emoji: '🌙' },
    { id: 'mornings', label: 'Mornings', emoji: '🌅' },
    { id: 'flexible', label: 'Flexible', emoji: '🔄' },
    { id: 'fulltime', label: 'Full-time', emoji: '⏰' }
  ];

  // Interest areas
  const interestAreas = [
    { id: 'outreach', label: 'Student Outreach', emoji: '🎯' },
    { id: 'events', label: 'Event Management', emoji: '🎪' },
    { id: 'digital', label: 'Digital Campaign', emoji: '💻' },
    { id: 'creative', label: 'Creative Content', emoji: '🎨' },
    { id: 'research', label: 'Policy Research', emoji: '🔬' },
    { id: 'logistics', label: 'Campaign Logistics', emoji: '🚚' }
  ];

  // Volunteer benefits
  const volunteerBenefits = [
    {
      icon: '🎓',
      title: 'Leadership Experience',
      description: 'Develop practical leadership and management skills'
    },
    {
      icon: '🤝',
      title: 'Networking Opportunities',
      description: 'Connect with students, faculty, and campus leaders'
    },
    {
      icon: '📜',
      title: 'Certificate & Reference',
      description: 'Receive official recognition and recommendation letters'
    },
    {
      icon: '💼',
      title: 'Career Development',
      description: 'Gain experience valuable for future employment'
    },
    {
      icon: '🎁',
      title: 'Campaign Merchandise',
      description: 'Get exclusive campaign t-shirts, stickers, and swag'
    },
    {
      icon: '🏆',
      title: 'Recognition Events',
      description: 'Attend special appreciation events and celebrations'
    }
  ];

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'availability' || name === 'interests') {
        setFormData(prev => ({
          ...prev,
          [name]: checked 
            ? [...prev[name], value]
            : prev[name].filter(item => item !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        studentId: '',
        faculty: '',
        skills: '',
        availability: [],
        interests: [],
        experience: '',
        motivation: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 2000);
  };

  // Volunteer testimonials
  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Social Media Volunteer',
      text: 'Volunteering helped me develop digital marketing skills I now use in my internship!',
      avatar: '👩‍🎓'
    },
    {
      name: 'David K.',
      role: 'Canvassing Team Lead',
      text: 'The teamwork and leadership experience was invaluable for my personal growth.',
      avatar: '👨‍🎓'
    },
    {
      name: 'Priya T.',
      role: 'Event Coordinator',
      text: 'I made amazing friends and gained practical event management experience.',
      avatar: '👩‍🎓'
    }
  ];

  // Upcoming volunteer events
  const volunteerEvents = [
    {
      title: 'Volunteer Orientation',
      date: 'April 5, 2026',
      time: '3:00 PM',
      location: 'Student Union Room 201',
      spots: '15/30 available'
    },
    {
      title: 'Canvassing Training',
      date: 'April 8, 2026',
      time: '5:00 PM',
      location: 'Campus Center',
      spots: '8/20 available'
    },
    {
      title: 'Social Media Workshop',
      date: 'April 12, 2026',
      time: '2:00 PM',
      location: 'Library Media Lab',
      spots: '5/15 available'
    }
  ];

  return (
    <section id="volunteer" className="section volunteer-section">
      <div className="container">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="volunteer-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Join Our Volunteer Team
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Be part of the movement! Help us create positive change on campus.
          </motion.p>
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="floating-icons"
          >
            🤝✨🌟
          </motion.div>
        </motion.div>

        {/* Volunteer Tabs */}
        <motion.div 
          variants={containerVariants}
          className="volunteer-tabs"
        >
          {['signup', 'roles', 'benefits'].map((tab) => (
            <motion.button
              key={tab}
              className={`volunteer-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
            >
              {tab === 'signup' && '📝 Sign Up'}
              {tab === 'roles' && '🎯 Volunteer Roles'}
              {tab === 'benefits' && '🎁 Benefits'}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Sign Up Tab */}
          {activeTab === 'signup' && (
            <motion.div
              key="signup"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="signup-container">
                {/* Form Section */}
                <motion.div 
                  variants={itemVariants}
                  className="signup-form-section"
                >
                  <div className="form-card">
                    <div className="form-header">
                      <h2>Volunteer Application</h2>
                      <p>Fill out the form below to join our campaign team</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="volunteer-form">
                      {/* Personal Information */}
                      <div className="form-section">
                        <h3 className="section-title">Personal Information</h3>
                        <div className="form-row">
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
                            />
                          </div>
                          
                          <div className="form-group">
                            <label htmlFor="email">Email Address *</label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              placeholder="student@university.edu"
                            />
                          </div>
                        </div>
                        
                        <div className="form-row">
                          <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="+256 XXX XXX XXX"
                            />
                          </div>
                          
                          <div className="form-group">
                            <label htmlFor="studentId">Student ID *</label>
                            <input
                              type="text"
                              id="studentId"
                              name="studentId"
                              value={formData.studentId}
                              onChange={handleInputChange}
                              required
                              placeholder="S12345678"
                            />
                          </div>
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="faculty">Faculty/Department *</label>
                          <select
                            id="faculty"
                            name="faculty"
                            value={formData.faculty}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select your faculty</option>
                            <option value="Arts & Humanities">Arts & Humanities</option>
                            <option value="Science">Science</option>
                            <option value="Business">Business</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Health Sciences">Health Sciences</option>
                            <option value="Law">Law</option>
                            <option value="Education">Education</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      {/* Skills & Interests */}
                      <div className="form-section">
                        <h3 className="section-title">Skills & Interests</h3>
                        
                        <div className="form-group">
                          <label>Select Your Skills</label>
                          <div className="skills-grid">
                            {skillsOptions.map((skill, index) => (
                              <motion.label
                                key={skill}
                                className="skill-tag"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <input
                                  type="checkbox"
                                  name="skills"
                                  value={skill}
                                  checked={formData.skills.includes(skill)}
                                  onChange={(e) => {
                                    setFormData(prev => ({
                                      ...prev,
                                      skills: e.target.checked
                                        ? [...prev.skills, skill]
                                        : prev.skills.filter(s => s !== skill)
                                    }));
                                  }}
                                />
                                <span>{skill}</span>
                              </motion.label>
                            ))}
                          </div>
                        </div>

                        <div className="form-group">
                          <label>Interest Areas</label>
                          <div className="interests-grid">
                            {interestAreas.map((interest) => (
                              <motion.label
                                key={interest.id}
                                className={`interest-option ${formData.interests.includes(interest.id) ? 'selected' : ''}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <input
                                  type="checkbox"
                                  name="interests"
                                  value={interest.id}
                                  checked={formData.interests.includes(interest.id)}
                                  onChange={handleInputChange}
                                />
                                <span className="interest-emoji">{interest.emoji}</span>
                                <span className="interest-label">{interest.label}</span>
                              </motion.label>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Availability */}
                      <div className="form-section">
                        <h3 className="section-title">Availability</h3>
                        <div className="availability-grid">
                          {availabilityOptions.map((option) => (
                            <motion.label
                              key={option.id}
                              className={`availability-option ${formData.availability.includes(option.id) ? 'selected' : ''}`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <input
                                type="checkbox"
                                name="availability"
                                value={option.id}
                                checked={formData.availability.includes(option.id)}
                                onChange={handleInputChange}
                              />
                              <span className="option-emoji">{option.emoji}</span>
                              <span className="option-label">{option.label}</span>
                            </motion.label>
                          ))}
                        </div>
                      </div>

                      {/* Additional Information */}
                      <div className="form-section">
                        <h3 className="section-title">Additional Information</h3>
                        
                        <div className="form-group">
                          <label htmlFor="experience">Previous Experience</label>
                          <textarea
                            id="experience"
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            placeholder="Tell us about any previous volunteer or leadership experience..."
                            rows="3"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="motivation">Why do you want to volunteer? *</label>
                          <textarea
                            id="motivation"
                            name="motivation"
                            value={formData.motivation}
                            onChange={handleInputChange}
                            required
                            placeholder="Share your motivation for joining our campaign..."
                            rows="4"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        className="btn btn-accent submit-btn"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner"></span>
                            Submitting...
                          </>
                        ) : (
                          'Submit Application'
                        )}
                      </motion.button>

                      {/* Status Messages */}
                      <AnimatePresence>
                        {submitStatus === 'success' && (
                          <motion.div
                            className="status-message success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <span className="success-icon">✅</span>
                            <div className="success-content">
                              <h4>Application Submitted!</h4>
                              <p>Thank you for your interest. We'll contact you within 48 hours.</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </div>
                </motion.div>

                {/* Quick Info Sidebar */}
                <motion.div 
                  variants={itemVariants}
                  className="info-sidebar"
                >
                  {/* Upcoming Events */}
                  <div className="info-card">
                    <h3>📅 Upcoming Volunteer Events</h3>
                    <div className="events-list">
                      {volunteerEvents.map((event, index) => (
                        <motion.div
                          key={index}
                          className="event-item"
                          whileHover={{ x: 5 }}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="event-header">
                            <h4>{event.title}</h4>
                            <span className="event-spots">{event.spots}</span>
                          </div>
                          <div className="event-details">
                            <span>📅 {event.date}</span>
                            <span>🕒 {event.time}</span>
                            <span>📍 {event.location}</span>
                          </div>
                          <motion.button 
                            className="event-btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            RSVP Now
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonials */}
                  <div className="info-card">
                    <h3>💬 Volunteer Testimonials</h3>
                    <div className="testimonials-list">
                      {testimonials.map((testimonial, index) => (
                        <motion.div
                          key={index}
                          className="testimonial-item"
                          whileHover={{ y: -5 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="testimonial-avatar">
                            {testimonial.avatar}
                          </div>
                          <div className="testimonial-content">
                            <p className="testimonial-text">"{testimonial.text}"</p>
                            <div className="testimonial-author">
                              <strong>{testimonial.name}</strong>
                              <span>{testimonial.role}</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Roles Tab */}
          {activeTab === 'roles' && (
            <motion.div
              key="roles"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="roles-container">
                <motion.h2 
                  variants={itemVariants}
                  className="section-title"
                >
                  Volunteer Roles
                </motion.h2>
                <motion.p 
                  variants={itemVariants}
                  className="section-subtitle"
                >
                  Find the perfect role that matches your skills and interests
                </motion.p>

                <div className="roles-grid">
                  {volunteerRoles.map((role, index) => (
                    <motion.div
                      key={role.id}
                      className="role-card"
                      variants={itemVariants}
                      custom={index}
                      whileHover={{ y: -10, scale: 1.02 }}
                    >
                      <div 
                        className="role-header"
                        style={{ backgroundColor: role.color }}
                      >
                        <div className="role-icon">{role.icon}</div>
                        <div className="role-spots">{role.spots}</div>
                      </div>
                      
                      <div className="role-content">
                        <h3>{role.title}</h3>
                        <p className="role-description">{role.description}</p>
                        
                        <div className="role-requirements">
                          <h4>Requirements:</h4>
                          <ul>
                            {role.requirements.map((req, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 + index * 0.2 }}
                              >
                                • {req}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="role-actions">
                          <motion.button 
                            className="btn role-apply-btn"
                            style={{ backgroundColor: role.color }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveTab('signup')}
                          >
                            Apply Now
                          </motion.button>
                          <motion.button 
                            className="btn role-details-btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Learn More
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Benefits Tab */}
          {activeTab === 'benefits' && (
            <motion.div
              key="benefits"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="tab-content"
            >
              <div className="benefits-container">
                <motion.h2 
                  variants={itemVariants}
                  className="section-title"
                >
                  Volunteer Benefits
                </motion.h2>
                <motion.p 
                  variants={itemVariants}
                  className="section-subtitle"
                >
                  What you gain by joining our campaign team
                </motion.p>

                <div className="benefits-grid">
                  {volunteerBenefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      className="benefit-card"
                      variants={itemVariants}
                      custom={index}
                      whileHover={{ y: -10, scale: 1.02 }}
                    >
                      <div className="benefit-icon">{benefit.icon}</div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Perks Section */}
                <motion.div 
                  variants={itemVariants}
                  className="perks-section"
                >
                  <h3>Additional Perks</h3>
                  <div className="perks-list">
                    {[
                      'Flexible volunteering hours',
                      'Weekly team meetings and updates',
                      'Professional development workshops',
                      'Campaign merchandise package',
                      'End-of-campaign celebration party',
                      'Priority access to campaign events',
                      'Networking with campus leaders',
                      'Personalized recommendation letters'
                    ].map((perk, index) => (
                      <motion.div
                        key={index}
                        className="perk-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <span className="perk-bullet">✨</span>
                        <span>{perk}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Volunteer Stats */}
        <motion.div 
          variants={containerVariants}
          className="volunteer-stats"
        >
          <div className="stats-card">
            <motion.div 
              className="stats-content"
              variants={pulseVariants}
              animate="pulse"
            >
              <h2>Join Our Growing Team</h2>
              <div className="stats-grid">
                {[
                  { label: 'Active Volunteers', value: '85', emoji: '👥' },
                  { label: 'Campaign Events', value: '24', emoji: '🎪' },
                  { label: 'Hours Contributed', value: '1,250+', emoji: '⏰' },
                  { label: 'Campus Reach', value: '2,500+', emoji: '🎯' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="stat-item"
                    variants={itemVariants}
                    custom={index}
                    while Hover={{ scale: 1.05 }}
>
<span className="stat-emoji">{stat.emoji}</span>
<span className="stat-value">{stat.value}</span>
<span className="stat-label">{stat.label}</span>
</motion.div>
))}
</div>
          <motion.button 
            className="btn btn-accent stats-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('signup')}
          >
            Join Us Today!
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  </div>
</section>
);
};

export default Volunteer