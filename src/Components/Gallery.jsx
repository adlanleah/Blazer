import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/Gallery.css';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});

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

  const zoomVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: {
      scale: 0.8,
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  // Gallery categories
  const categories = [
    { id: 'all', name: 'All Photos', emoji: '📸', count: 48 },
    { id: 'events', name: 'Campaign Events', emoji: '🎉', count: 18 },
    { id: 'team', name: 'Team Activities', emoji: '👥', count: 12 },
    { id: 'campus', name: 'Campus Life', emoji: '🏛️', count: 10 },
    { id: 'students', name: 'With Students', emoji: '🎓', count: 8 }
  ];

  // Gallery images
  const galleryImages = [
    {
      id: 1,
      title: 'Campaign Launch Rally',
      category: 'events',
      description: 'The official launch of our campaign at the student union',
      date: 'March 15, 2026',
      likes: 245,
      comments: 32,
      color: '#E74C3C',
      emoji: '🎤'
    },
    {
      id: 2,
      title: 'Town Hall Meeting',
      category: 'events',
      description: 'Engaging with students about campus issues',
      date: 'March 18, 2026',
      likes: 187,
      comments: 28,
      color: '#3498DB',
      emoji: '🗣️'
    },
    {
      id: 3,
      title: 'Team Strategy Session',
      category: 'team',
      description: 'Planning campaign activities with our amazing team',
      date: 'March 10, 2026',
      likes: 134,
      comments: 18,
      color: '#2ECC71',
      emoji: '📋'
    },
    {
      id: 4,
      title: 'Campus Cleanup Initiative',
      category: 'campus',
      description: 'Leading environmental sustainability efforts',
      date: 'March 22, 2026',
      likes: 312,
      comments: 45,
      color: '#F39C12',
      emoji: '🌱'
    },
    {
      id: 5,
      title: 'Student Feedback Session',
      category: 'students',
      description: 'Listening to student concerns and suggestions',
      date: 'March 25, 2026',
      likes: 198,
      comments: 31,
      color: '#9B59B6',
      emoji: '👂'
    },
    {
      id: 6,
      title: 'Media Interview',
      category: 'events',
      description: 'Sharing our vision with campus media',
      date: 'March 20, 2026',
      likes: 167,
      comments: 22,
      color: '#1ABC9C',
      emoji: '📺'
    },
    {
      id: 7,
      title: 'Volunteer Training',
      category: 'team',
      description: 'Equipping our volunteers with necessary skills',
      date: 'March 12, 2026',
      likes: 156,
      comments: 19,
      color: '#34495E',
      emoji: '🎯'
    },
    {
      id: 8,
      title: 'Library Study Session',
      category: 'campus',
      description: 'Advocating for better study spaces',
      date: 'March 28, 2026',
      likes: 223,
      comments: 36,
      color: '#E67E22',
      emoji: '📚'
    }
  ];

  // Filter images
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  // Open lightbox
  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  // Navigate images
  const navigateImage = (direction) => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryImages.length;
    } else {
      newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(galleryImages[newIndex]);
  };

  // Handle image load
  const handleImageLoad = (id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="gallery-hero"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Campaign Gallery
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Moments, memories, and milestones from our journey together
          </motion.p>
          <motion.div 
            variants={floatVariants}
            animate="float"
            className="floating-icons"
          >
            📸✨🎞️
          </motion.div>
        </motion.div>

        {/* Gallery Filters */}
        <motion.div 
          variants={containerVariants}
          className="gallery-filters"
        >
          <div className="filters-container">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
                variants={itemVariants}
                custom={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="filter-emoji">{category.emoji}</span>
                <span className="filter-name">{category.name}</span>
                <span className="filter-count">{category.count}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          variants={containerVariants}
          className="gallery-grid"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="gallery-item"
              variants={itemVariants}
              custom={index}
              whileHover={{ y: -10, scale: 1.02 }}
              layout
            >
              <div 
                className="image-container"
                onClick={() => openLightbox(image)}
                style={{ '--image-color': image.color }}
              >
                {/* Image Placeholder with Loading Animation */}
                <div className="image-placeholder">
                  <motion.div 
                    className="placeholder-emoji"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {image.emoji}
                  </motion.div>
                  <div className="placeholder-glow" />
                </div>
                
                {/* Image Overlay */}
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h3 className="image-title">{image.title}</h3>
                    <p className="image-description">{image.description}</p>
                    <div className="image-meta">
                      <span className="image-date">{image.date}</span>
                      <div className="image-stats">
                        <span className="stat-item">❤️ {image.likes}</span>
                        <span className="stat-item">💬 {image.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* View Button */}
                <motion.button 
                  className="view-image-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  👁️ View
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gallery Stats */}
        <motion.div 
          variants={containerVariants}
          className="gallery-stats"
        >
          <div className="stats-grid">
            {[
              { label: 'Total Photos', value: '48', icon: '📸', color: '#3498DB' },
              { label: 'Campaign Events', value: '18', icon: '🎉', color: '#E74C3C' },
              { label: 'Team Members', value: '32', icon: '👥', color: '#2ECC71' },
              { label: 'Days Active', value: '45', icon: '📅', color: '#F39C12' },
              { label: 'Student Interactions', value: '500+', icon: '🤝', color: '#9B59B6' },
              { label: 'Campus Locations', value: '12', icon: '📍', color: '#1ABC9C' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                variants={itemVariants}
                custom={index}
                whileHover={{ y: -5 }}
                style={{ borderColor: stat.color }}
              >
                <div className="stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Video */}
        <motion.div 
          variants={containerVariants}
          className="featured-video"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Featured Campaign Video
          </motion.h2>
          <div className="video-container">
            <div className="video-placeholder">
              <div className="play-button">
                <motion.div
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
                  ▶️
                </motion.div>
              </div>
              <div className="video-info">
                <h3>Our Campaign Journey</h3>
                <p>3-minute highlights of our campaign activities and student engagements</p>
                <div className="video-meta">
                  <span>Duration: 3:15</span>
                  <span>•</span>
                  <span>Views: 2.5K</span>
                  <span>•</span>
                  <span>Uploaded: March 2026</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social Gallery */}
        <motion.div 
          variants={containerVariants}
          className="social-gallery"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            From Social Media
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Real moments captured by students and supporters
          </motion.p>
          
          <div className="social-grid">
            {[
              { platform: 'Instagram', handle: '@billyforguild', posts: '24', emoji: '📸' },
              { platform: 'Facebook', handle: 'Billy Campaign', posts: '18', emoji: '📘' },
              { platform: 'Twitter', handle: '@billyguild2026', posts: '32', emoji: '🐦' },
              { platform: 'TikTok', handle: '@billyoncampus', posts: '15', emoji: '🎵' }
            ].map((social, index) => (
              <motion.a
                key={social.platform}
                href="#"
                className="social-card"
                variants={itemVariants}
                custom={index}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="social-header">
                  <div className="social-emoji">{social.emoji}</div>
                  <div className="social-info">
                    <h3>{social.platform}</h3>
                    <p className="social-handle">{social.handle}</p>
                  </div>
                </div>
                <div className="social-content">
                  <p className="social-posts">{social.posts} campaign posts</p>
                  <div className="social-action">
                    <span className="action-text">View Gallery</span>
                    <span className="action-arrow">→</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Upload Section */}
        <motion.div 
          variants={containerVariants}
          className="upload-section"
        >
          <div className="upload-card">
            <div className="upload-content">
              <h2>Share Your Photos!</h2>
              <p>Have photos from our campaign events? Share them with us!</p>
              <div className="upload-options">
                <motion.button 
                  className="btn btn-accent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📸 Upload Photos
                </motion.button>
                <motion.button 
                  className="btn btn-outline"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📱 Tag Us on Social Media
                </motion.button>
              </div>
              <p className="upload-note">
                Use #BillyForGuild2026 on Instagram or Twitter
              </p>
            </div>
            <motion.div 
              className="upload-graphic"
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
              📲✨🖼️
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && selectedImage && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="lightbox-content"
              variants={zoomVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                className="lightbox-close"
                onClick={closeLightbox}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>

              {/* Navigation Buttons */}
              <motion.button
                className="lightbox-nav prev"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('prev');
                }}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                ←
              </motion.button>

              <motion.button
                className="lightbox-nav next"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('next');
                }}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                →
              </motion.button>

              {/* Image Content */}
              <div className="lightbox-image">
                <div className="image-display">
                  <div 
                    className="image-placeholder-large"
                    style={{ backgroundColor: selectedImage.color }}
                  >
                    <div className="placeholder-emoji-large">
                      {selectedImage.emoji}
                    </div>
                  </div>
                </div>

                <div className="image-info">
                  <div className="info-header">
                    <h2>{selectedImage.title}</h2>
                    <div className="image-category">
                      {categories.find(c => c.id === selectedImage.category)?.emoji}
                      {categories.find(c => c.id === selectedImage.category)?.name}
                    </div>
                  </div>

                  <p className="image-description-full">
                    {selectedImage.description}
                  </p>

                  <div className="image-meta-full">
                    <div className="meta-item">
                      <span className="meta-label">📅 Date:</span>
                      <span className="meta-value">{selectedImage.date}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">❤️ Likes:</span>
                      <span className="meta-value">{selectedImage.likes}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">💬 Comments:</span>
                      <span className="meta-value">{selectedImage.comments}</span>
                    </div>
                  </div>

                  <div className="image-actions">
                    <motion.button 
                      className="action-btn like"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ❤️ Like
                    </motion.button>
                    <motion.button 
                      className="action-btn comment"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      💬 Comment
                    </motion.button>
                    <motion.button 
                      className="action-btn share"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      📤 Share
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Image Counter */}
              <div className="image-counter">
                {galleryImages.findIndex(img => img.id === selectedImage.id) + 1} / {galleryImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;