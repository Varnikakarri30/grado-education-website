import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';

const CourseCard = ({ course, index = 0 }) => {
  const {
    id,
    name,
    level,
    mode,
    price,
    description,
    category,
    duration,
    rating,
    studentsCount
  } = course;

  const getCategoryIcon = (category) => {
    const icons = {
      'Mathematics': 'fas fa-calculator',
      'Physics': 'fas fa-atom',
      'Chemistry': 'fas fa-flask',
      'Computer Science': 'fas fa-code',
      'Engineering': 'fas fa-cogs',
      'Biology': 'fas fa-dna',
      'English': 'fas fa-book-open',
      'Aptitude': 'fas fa-brain',
      'General Knowledge': 'fas fa-globe'
    };
    return icons[category] || 'fas fa-book';
  };

  const getModeIcon = (mode) => {
    if (mode === 'Online') return 'fas fa-laptop';
    if (mode === 'Offline') return 'fas fa-map-marker-alt';
    if (mode === 'Hybrid') return 'fas fa-exchange-alt';
    if (mode === 'Online / Offline') return 'fas fa-laptop';
    return 'fas fa-laptop';
  };

  const getCategoryGradient = (category) => {
    const gradients = {
      'Mathematics': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'Physics': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'Chemistry': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'Computer Science': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'Aptitude': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'English': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'Biology': 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
      'Engineering': 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
    };
    return gradients[category] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-100"
    >
      <div 
        className="course-card-clean h-100 position-relative"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.08)';
          e.currentTarget.style.borderColor = 'var(--accent-primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
          e.currentTarget.style.borderColor = 'var(--border-color)';
        }}
      >
                 {/* Header Section */}
                 <div
                   className="position-relative"
                   style={{
                     height: '80px',
                     backgroundColor: 'var(--bg-secondary)',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'space-between',
                     padding: '0 16px',
                     borderBottom: '1px solid var(--border-color)'
                   }}
                 >
          {/* Category Icon */}
          <div 
            className="d-flex align-items-center justify-content-center"
            style={{
              width: '48px',
              height: '48px',
              backgroundColor: 'var(--accent-primary)',
              borderRadius: '12px',
              color: 'white'
            }}
          >
            <i className={`${getCategoryIcon(category)}`} style={{ fontSize: '1.5rem' }}></i>
          </div>

          {/* Price */}
          <div className="text-end">
            <div 
              className="fw-bold"
              style={{ 
                color: 'var(--accent-primary)', 
                fontSize: '1.5rem',
                lineHeight: '1'
              }}
            >
              ${price}
            </div>
            <div className="small text-muted">per month</div>
          </div>
        </div>

                 {/* Content Section */}
                 <div className="p-3 p-md-4">
          {/* Title and Level */}
          <div className="mb-3">
            <h5 className="fw-bold mb-2" style={{ 
              fontSize: '1.1rem', 
              color: 'var(--text-primary)',
              lineHeight: '1.3',
              minHeight: '2.2rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {name}
            </h5>
            
            <div className="d-flex align-items-center gap-2">
              <span 
                className="badge"
                style={{ 
                  backgroundColor: 'var(--accent-primary)', 
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  padding: '4px 8px',
                  borderRadius: '6px'
                }}
              >
                {level}
              </span>
              <span className="small text-muted">
                <i className="fas fa-clock me-1"></i>
                {duration}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="small mb-4" style={{ 
            color: 'var(--text-secondary)',
            lineHeight: '1.5',
            minHeight: '2.25rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {description}
          </p>

          {/* Stats */}
          <div className="d-flex align-items-center justify-content-between mb-4">
            {/* Rating */}
            <div className="d-flex align-items-center">
              <div className="d-flex me-2">
                {[...Array(5)].map((_, i) => (
                  <i 
                    key={i} 
                    className={`fas fa-star ${i < Math.floor(rating) ? 'text-warning' : 'text-muted'}`}
                    style={{ fontSize: '0.8rem' }}
                  ></i>
                ))}
              </div>
              <span className="small fw-semibold" style={{ color: 'var(--text-primary)' }}>
                {rating}
              </span>
            </div>
            
            {/* Students */}
            <div className="d-flex align-items-center">
              <i className="fas fa-users me-1 text-muted" style={{ fontSize: '0.8rem' }}></i>
              <span className="small text-muted">{studentsCount}</span>
            </div>

            {/* Mode */}
            <div className="d-flex align-items-center">
              <i className={`${getModeIcon(mode)} text-muted me-1`} style={{ fontSize: '0.8rem' }}></i>
              <span className="small text-muted">{mode}</span>
            </div>
          </div>

          {/* Action Button */}
          <Link
            to={`/course/${id}`}
            className="btn w-100 fw-semibold text-decoration-none"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'white',
              border: 'none',
              fontSize: '0.9rem',
              fontWeight: '600',
              padding: '12px 16px',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'var(--accent-secondary)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'var(--accent-primary)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            View Details <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
