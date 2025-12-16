import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Events.css';

const Events = () => {
  // State management
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedView, setSelectedView] = useState('calendar'); // 'calendar' or 'list'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Campaign Launch Party',
      date: `${new Date().getFullYear()}-03-15`,
      time: '3:00 PM - 6:00 PM',
      location: 'Student Union Courtyard',
      description: 'Join us for free food, music, and the official launch of our campaign!',
      category: 'social',
      rsvpCount: 120,
      emoji: '🎉',
      color: '#E74C3C',
      featured: true
    },
    {
      id: 2,
      title: 'Town Hall Meeting',
      date: `${new Date().getFullYear()}-03-18`,
      time: '1:00 PM - 3:00 PM',
      location: 'Main Auditorium',
      description: 'Open discussion about campus issues. Bring your questions and concerns!',
      category: 'academic',
      rsvpCount: 85,
      emoji: '🗣️',
      color: '#3498DB'
    },
    {
      id: 3,
      title: 'Coffee & Conversation',
      date: `${new Date().getFullYear()}-03-20`,
      time: '10:00 AM - 12:00 PM',
      location: 'Campus Cafe',
      description: 'Casual chat about your university experience.',
      category: 'social',
      rsvpCount: 45,
      emoji: '☕',
      color: '#2ECC71'
    },
    {
      id: 4,
      title: 'Study Spaces Forum',
      date: `${new Date().getFullYear()}-03-22`,
      time: '2:00 PM - 4:00 PM',
      location: 'Library Conference Room',
      description: 'Planning session for improving study areas across campus.',
      category: 'academic',
      rsvpCount: 60,
      emoji: '📚',
      color: '#9B59B6'
    },
    {
      id: 5,
      title: 'Campus Sustainability Workshop',
      date: `${new Date().getFullYear()}-04-05`,
      time: '11:00 AM - 1:00 PM',
      location: 'Green Building',
      description: 'Brainstorming eco-friendly initiatives for our campus.',
      category: 'community',
      rsvpCount: 75,
      emoji: '🌱',
      color: '#2ECC71'
    },
    {
      id: 6,
      title: 'International Students Meetup',
      date: `${new Date().getFullYear()}-04-12`,
      time: '4:00 PM - 6:00 PM',
      location: 'International House',
      description: 'Addressing specific concerns of our international student community.',
      category: 'community',
      rsvpCount: 90,
      emoji: '🌍',
      color: '#F39C12'
    },
    {
      id: 7,
      title: 'Student Council Debate',
      date: `${new Date().getFullYear()}-04-20`,
      time: '6:00 PM - 8:00 PM',
      location: 'University Hall',
      description: 'Live debate with all candidates for student council positions.',
      category: 'academic',
      rsvpCount: 200,
      emoji: '🏛️',
      color: '#3498DB',
      featured: true
    },
    {
      id: 8,
      title: 'End-of-Semester Celebration',
      date: `${new Date().getFullYear()}-05-10`,
      time: '7:00 PM - 10:00 PM',
      location: 'Student Union Ballroom',
      description: 'Celebrate the end of the semester with music, food, and games!',
      category: 'social',
      rsvpCount: 150,
      emoji: '🎊',
      color: '#E74C3C'
    }
  ]);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    category: 'social'
  });

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState({});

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

  const calendarVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 15,
        delay: 0.2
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

  // Calendar data
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const categories = [
    { id: 'all', name: 'All Categories', emoji: '📅', color: '#2C3E50' },
    { id: 'social', name: 'Social', emoji: '🎉', color: '#E74C3C' },
    { id: 'academic', name: 'Academic', emoji: '📚', color: '#3498DB' },
    { id: 'community', name: 'Community', emoji: '👥', color: '#2ECC71' },
    { id: 'special', name: 'Special', emoji: '⭐', color: '#F39C12' }
  ];

  // Calendar functions
  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const getCalendarDays = () => {
    const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
    const firstDay = getFirstDayOfMonth(selectedMonth, selectedYear);
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(selectedYear, selectedMonth, i);
      days.push({
        day: i,
        date: date,
        isToday: isToday(date),
        hasEvents: hasEventsOnDate(date)
      });
    }
    
    return days;
  };

  const isToday = (date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const hasEventsOnDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.some(event => event.date === dateStr);
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateStr);
  };

  // Filter events based on selected month and category
  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const matchesMonth = eventDate.getMonth() === selectedMonth && 
                        eventDate.getFullYear() === selectedYear;
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    
    return matchesMonth && matchesCategory;
  });

  // Navigation functions
  const prevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const nextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const goToToday = () => {
    setSelectedMonth(new Date().getMonth());
    setSelectedYear(new Date().getFullYear());
    setCurrentDate(new Date());
  };

  // Event handlers
  const handleRsvp = (eventId) => {
    setRsvpStatus(prev => ({
      ...prev,
      [eventId]: !prev[eventId]
    }));
    
    // Update RSVP count
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          rsvpCount: rsvpStatus[eventId] ? event.rsvpCount - 1 : event.rsvpCount + 1
        };
      }
      return event;
    }));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    
    if (!newEvent.title || !newEvent.date || !newEvent.time) {
      alert('Please fill in all required fields');
      return;
    }
    
    const newEventObj = {
      id: events.length + 1,
      title: newEvent.title,
      date: newEvent.date,
      time: newEvent.time,
      location: newEvent.location || 'TBA',
      description: newEvent.description || 'More details coming soon!',
      category: newEvent.category,
      rsvpCount: 0,
      emoji: getEmojiForCategory(newEvent.category),
      color: getColorForCategory(newEvent.category)
    };
    
    setEvents(prev => [...prev, newEventObj]);
    setNewEvent({
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      category: 'social'
    });
    setShowAddEvent(false);
  };

  const getEmojiForCategory = (category) => {
    const categoryObj = categories.find(c => c.id === category);
    return categoryObj ? categoryObj.emoji : '📅';
  };

  const getColorForCategory = (category) => {
    const categoryObj = categories.find(c => c.id === category);
    return categoryObj ? categoryObj.color : '#2C3E50';
  };

  const formatDateDisplay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Past events (always show last 3 events regardless of date)
  const pastEvents = [
    {
      title: 'Student Welfare Survey Launch',
      date: 'March 1, 2026',
      participants: '450+ responses',
      highlight: 'Collected valuable feedback for our welfare initiatives',
      image: '📊'
    },
    {
      title: 'Library Hours Forum',
      date: 'February 25, 2026',
      participants: '120 attendees',
      highlight: 'Secured commitment for extended exam period hours',
      image: '📚'
    },
    {
      title: 'Club Funding Workshop',
      date: 'February 20, 2026',
      participants: '45 club representatives',
      highlight: 'Developed new funding allocation framework',
      image: '💰'
    }
  ];

  // Featured events
  const featuredEvents = events.filter(event => event.featured);

  return (
    <section id="events" className="section events-section">
      <div className="container">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="events-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Campus Events
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Join us at our upcoming events to discuss campus issues and share your ideas
          </motion.p>
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="floating-calendar"
          >
            📅✨
          </motion.div>
        </motion.div>

        {/* View Toggle */}
        <motion.div 
          variants={containerVariants}
          className="view-toggle"
        >
          <div className="toggle-buttons">
            <motion.button
              className={`toggle-btn ${selectedView === 'calendar' ? 'active' : ''}`}
              onClick={() => setSelectedView('calendar')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📅 Calendar View
            </motion.button>
            <motion.button
              className={`toggle-btn ${selectedView === 'list' ? 'active' : ''}`}
              onClick={() => setSelectedView('list')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📋 List View
            </motion.button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Calendar View */}
          {selectedView === 'calendar' && (
            <motion.div
              key="calendar"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="calendar-container"
            >
              {/* Calendar Navigation */}
              <motion.div 
                variants={itemVariants}
                className="calendar-navigation"
              >
                <motion.button
                  className="nav-btn"
                  onClick={prevMonth}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ◀
                </motion.button>
                <motion.h2 
                  className="calendar-title"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {months[selectedMonth]} {selectedYear}
                </motion.h2>
                <motion.button
                  className="nav-btn"
                  onClick={nextMonth}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ▶
                </motion.button>
              </motion.div>

              {/* Calendar Grid */}
              <motion.div 
                variants={calendarVariants}
                className="calendar-grid"
              >
                {/* Days of Week Header */}
                {daysOfWeek.map((day, index) => (
                  <div key={day} className="calendar-day-header">
                    {day}
                  </div>
                ))}

                {/* Calendar Days */}
                {getCalendarDays().map((day, index) => (
                  <motion.div
                    key={index}
                    className={`calendar-day ${day ? '' : 'empty'} ${day?.isToday ? 'today' : ''} ${day?.hasEvents ? 'has-events' : ''}`}
                    whileHover={{ scale: day ? 1.1 : 1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (day && day.hasEvents) {
                        // Scroll to events for that day
                        const eventList = document.querySelector('.events-for-day');
                        if (eventList) {
                          eventList.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                  >
                    {day && (
                      <>
                        <span className="day-number">{day.day}</span>
                        {day.hasEvents && (
                          <motion.div 
                            className="event-indicator"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </>
                    )}
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Actions */}
              <motion.div 
                variants={itemVariants}
                className="calendar-actions"
              >
                <motion.button
                  className="btn btn-outline"
                  onClick={goToToday}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📍 Go to Today
                </motion.button>
                <motion.button
                  className="btn btn-accent"
                  onClick={() => setShowAddEvent(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ＋ Add Event
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* List View */}
          {selectedView === 'list' && (
            <motion.div
              key="list"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="list-container"
            >
              {/* Filters */}
              <motion.div 
                variants={itemVariants}
                className="event-filters"
              >
                <div className="filter-section">
                  <h3>Filter by Category:</h3>
                  <div className="category-tags">
                    {categories.map((category) => (
                      <motion.button
                        key={category.id}
                        className={`category-tag ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ 
                          backgroundColor: selectedCategory === category.id ? category.color : 'var(--light)',
                          color: selectedCategory === category.id ? 'white' : 'var(--dark)'
                        }}
                      >
                        <span className="category-emoji">{category.emoji}</span>
                        <span>{category.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Events Grid */}
        <motion.div 
          variants={containerVariants}
          className="events-grid-container"
        >
          <motion.h2 
            variants={itemVariants}
            className="section-subtitle"
          >
            Upcoming Events for {months[selectedMonth]} {selectedYear}
            {selectedCategory !== 'all' && ` (${categories.find(c => c.id === selectedCategory)?.name})`}
          </motion.h2>

          {filteredEvents.length === 0 ? (
            <motion.div 
              variants={itemVariants}
              className="no-events"
            >
              <div className="no-events-icon">📅</div>
              <h3>No events scheduled for this period</h3>
              <p>Check back soon or propose an event!</p>
              <motion.button
                className="btn btn-accent"
                onClick={() => setShowAddEvent(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Propose an Event
              </motion.button>
            </motion.div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  custom={index}
                  className="event-card"
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div 
                    className="event-date-badge"
                    style={{ backgroundColor: event.color }}
                  >
                    <div className="date-day">
                      {new Date(event.date).getDate()}
                    </div>
                    <div className="date-month">
                      {new Date(event.date).toLocaleString('default', { month: 'short' })}
                    </div>
                  </div>
                  
                  <div className="event-content">
                    <div className="event-header">
                      <div className="event-emoji">{event.emoji}</div>
                      <div>
                        <h3>{event.title}</h3>
                        <div className="event-meta">
                          <span className="time">🕒 {event.time}</span>
                          <span className="location">📍 {event.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="event-description">{event.description}</p>
                    
                    <div className="event-footer">
                      <div className="rsvp-count">
                        <span className="count-number">{event.rsvpCount}</span>
                        <span className="count-text">students attending</span>
                      </div>
                      
                      <div className="event-actions">
                        <motion.button 
                          className={`rsvp-btn ${rsvpStatus[event.id] ? 'rsvped' : ''}`}
                          onClick={() => handleRsvp(event.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {rsvpStatus[event.id] ? '✓ RSVPed' : 'RSVP Now'}
                        </motion.button>
                        <motion.button 
                          className="share-btn"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          📤 Share
                        </motion.button>
                      </div>
                    </div>
                    
                    <div className="event-category">
                      <span 
                        className="category-badge"
                        style={{ 
                          backgroundColor: `${event.color}20`, 
                          color: event.color 
                        }}
                      >
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </span>
                      {event.featured && (
                        <motion.span 
                          className="featured-badge"
                          variants={pulseVariants}
                          animate="pulse"
                        >
                          ⭐ Featured
                        </motion.span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Featured Events */}
        {featuredEvents.length > 0 && (
          <motion.div 
            variants={containerVariants}
            className="featured-events"
          >
            <motion.h2 variants={itemVariants} className="section-title">
              ⭐ Featured Events
            </motion.h2>
            <div className="featured-grid">
              {featuredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  custom={index}
                  className="featured-card"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="featured-glow" style={{ background: `radial-gradient(circle, ${event.color}40, transparent 70%)` }} />
                  <div className="featured-content">
                    <div className="featured-header">
                      <span className="featured-emoji">{event.emoji}</span>
                      <h3>{event.title}</h3>
                    </div>
                    <div className="featured-details">
                      <p>{formatDateDisplay(event.date)} • {event.time}</p>
                      <p className="featured-location">📍 {event.location}</p>
                    </div>
                    <p className="featured-description">{event.description}</p>
                    <div className="featured-actions">
                      <motion.button 
                        className="btn btn-accent"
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
          </motion.div>
        )}

        {/* Past Events */}
        <motion.div 
          variants={containerVariants}
          className="past-events"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Past Event Highlights
          </motion.h2>
          <div className="highlights-grid">
            {pastEvents.map((event, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                custom={index}
                className="highlight-card"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="highlight-image">{event.image}</div>
                <h3>{event.title}</h3>
                <div className="highlight-details">
                  <span className="date">📅 {event.date}</span>
                  <span className="participants">👥 {event.participants}</span>
                </div>
                <p className="highlight-text">{event.highlight}</p>
                <motion.button 
                  className="view-photos-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📸 View Photos
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Add Event Modal */}
        <AnimatePresence>
          {showAddEvent && (
            <motion.div 
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddEvent(false)}
            >
              <motion.div 
                className="modal-content"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <h2>Add New Event</h2>
                <form onSubmit={handleAddEvent}>
                  <div className="form-group">
                    <label>Event Title *</label>
                    <input
                      type="text"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter event title"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Date *</label>
                      <input
                        type="date"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Time *</label>
                      <input
                        type="time"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Enter event location"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={newEvent.description}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter event description"
                      rows="3"
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={newEvent.category}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, category: e.target.value }))}
                    >
                      <option value="social">Social 🎉</option>
                      <option value="academic">Academic 📚</option>
                      <option value="community">Community 👥</option>
                      <option value="special">Special ⭐</option>
                    </select>
                  </div>
                  <div className="modal-actions">
                    <motion.button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setShowAddEvent(false)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="btn btn-accent"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add Event
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Host Event CTA */}
        <motion.div 
          variants={containerVariants}
          className="host-event"
        >
          <motion.div 
            className="host-card"
            whileHover={{ scale: 1.01 }}
          >
            <div className="host-content">
              <h2>Want to Host Your Own Event?</h2>
              <p>
                Are you a student group or club interested in collaborating? 
                We'd love to support your campus initiatives!
              </p>
              <div className="host-buttons">
                <motion.button 
                  className="btn"
                  onClick={() => setShowAddEvent(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Propose an Event
                </motion.button>
                <motion.button 
                  className="btn btn-accent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Request Billy to Speak
                </motion.button>
              </div>
            </div>
            <div className="host-graphic">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity }
                }}
              >
                🎤🎪👥
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Event Stats */}
        <motion.div 
          variants={containerVariants}
          className="event-stats"
        >
          <div className="stats-grid">
            <motion.div 
              className="stat-card"
              whileHover={{ y: -5 }}
            >
              <div className="stat-icon">📅</div>
              <div className="stat-number">{events.length}</div>
              <div className="stat-label">Total Events</div>
            </motion.div>
            <motion.div 
              className="stat-card"
              whileHover={{ y: -5 }}
            >
              <div className="stat-icon">👥</div>
              <div className="stat-number">
                {events.reduce((total, event) => total + event.rsvpCount, 0)}
              </div>
              <div className="stat-label">Total RSVPs</div>
            </motion.div>
            <motion.div 
              className="stat-card"
              whileHover={{ y: -5 }}
            >
              <div className="stat-icon">⭐</div>
              <div className="stat-number">
                {events.filter(e => e.featured).length}
              </div>
              <div className="stat-label">Featured Events</div>
            </motion.div>
            <motion.div 
              className="stat-card"
              whileHover={{ y: -5 }}
            >
              <div className="stat-icon">🏛️</div>
              <div className="stat-number">
                {[...new Set(events.map(e => e.location))].length}
              </div>
              <div className="stat-label">Different Venues</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;