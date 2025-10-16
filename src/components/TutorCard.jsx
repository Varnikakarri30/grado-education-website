import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Badge, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const TutorCard = ({ tutor, index = 0 }) => {
  const {
    id,
    name,
    subject,
    experience,
    rating,
    studentsCount,
    pricePerHour,
    availability,
    qualifications,
    bio,
    education,
    specializations,
    achievements,
    languages,
    timezone,
    responseTime,
    image,
    initials,
    courses
  } = tutor;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'Available': return 'success';
      case 'Busy': return 'warning';
      case 'Offline': return 'secondary';
      default: return 'info';
    }
  };

  const getSubjectIcon = (subject) => {
    switch (subject) {
      case 'Aptitude': return 'fas fa-brain';
      case 'Chemistry': return 'fas fa-flask';
      case 'Computer Science': return 'fas fa-laptop-code';
      case 'Physics': return 'fas fa-atom';
      case 'English': return 'fas fa-book-open';
      case 'Mathematics': return 'fas fa-calculator';
      default: return 'fas fa-graduation-cap';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card 
        className="h-100 tutor-card border-0 shadow-lg"
        style={{ 
          borderRadius: '20px',
          overflow: 'hidden',
          background: 'var(--bg-primary)',
          border: '2px solid var(--border-color)',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Header Section with Photo */}
        <div className="position-relative">
          <div 
            className="tutor-header"
            style={{
              height: '140px',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            {/* Background Pattern */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="20" cy="20" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                opacity: 0.3
              }}
            ></div>
            
            {/* Tutor Photo/Avatar */}
            <div 
              className="tutor-photo position-relative"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {image ? (
                <img 
                  src={image} 
                  alt={name}
                  className="rounded-circle"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div 
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    color: 'white'
                  }}
                >
                  {initials || getInitials(name)}
                </div>
              )}
            </div>

            {/* Availability Badge */}
            <div className="position-absolute top-0 end-0 p-3">
              <Badge 
                bg={getAvailabilityColor(availability)}
                style={{ 
                  fontSize: '0.8rem',
                  padding: '8px 12px',
                  borderRadius: '20px'
                }}
              >
                <i className="fas fa-circle me-1" style={{ fontSize: '0.6rem' }}></i>
                {availability}
              </Badge>
            </div>

            {/* Subject Icon */}
            <div className="position-absolute bottom-0 start-50 translate-middle-x">
              <div 
                style={{
                  width: '50px',
                  height: '50px',
                  background: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  border: '3px solid var(--accent-primary)'
                }}
              >
                <i 
                  className={getSubjectIcon(subject)} 
                  style={{ 
                    fontSize: '1.5rem', 
                    color: 'var(--accent-primary)' 
                  }}
                ></i>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <Card.Body className="p-4">
          {/* Basic Info */}
          <div className="text-center mb-4">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {name}
            </h5>
            <p className="text-muted mb-2" style={{ fontSize: '0.9rem' }}>
              {subject} Expert
            </p>
            
            {/* Rating */}
            <div className="d-flex justify-content-center align-items-center mb-3">
              <div className="d-flex align-items-center me-3">
                <i className="fas fa-star text-warning me-1"></i>
                <span className="fw-semibold">{rating}</span>
              </div>
              <div className="text-muted small">
                ({studentsCount.toLocaleString()} students)
              </div>
            </div>
          </div>

          {/* Experience & Education */}
          <div className="mb-4">
            <Row className="g-3">
              <Col xs={6}>
                <div 
                  className="text-center p-3 rounded-3"
                  style={{ 
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <i className="fas fa-clock text-primary mb-2" style={{ fontSize: '1.2rem' }}></i>
                  <div className="fw-bold text-primary">{experience}</div>
                  <div className="small text-muted">Experience</div>
                </div>
              </Col>
              <Col xs={6}>
                <div 
                  className="text-center p-3 rounded-3"
                  style={{ 
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <i className="fas fa-graduation-cap text-success mb-2" style={{ fontSize: '1.2rem' }}></i>
                  <div className="fw-bold text-success">
                    {education && education[0] ? education[0].split(' - ')[0] : 'PhD'}
                  </div>
                  <div className="small text-muted">Education</div>
                </div>
              </Col>
            </Row>
          </div>

          {/* Subjects Taught */}
          <div className="mb-4">
            <h6 className="fw-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              <i className="fas fa-book me-2 text-primary"></i>
              Subjects Taught
            </h6>
            <div className="d-flex flex-wrap gap-1">
              {specializations && specializations.slice(0, 3).map((spec, idx) => (
                <Badge 
                  key={idx} 
                  bg="primary" 
                  className="px-2 py-1"
                  style={{ fontSize: '0.75rem', borderRadius: '12px' }}
                >
                  {spec}
                </Badge>
              ))}
              {specializations && specializations.length > 3 && (
                <Badge 
                  bg="light" 
                  text="dark" 
                  className="px-2 py-1"
                  style={{ fontSize: '0.75rem', borderRadius: '12px' }}
                >
                  +{specializations.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* Teaching Experience */}
          <div className="mb-4">
            <h6 className="fw-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              <i className="fas fa-chalkboard-teacher me-2 text-info"></i>
              Teaching Experience
            </h6>
            <div className="small text-muted">
              {bio && bio.length > 100 ? `${bio.substring(0, 100)}...` : bio}
            </div>
          </div>

          {/* Location & Languages */}
          <div className="mb-4">
            <Row className="g-2">
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <i className="fas fa-map-marker-alt text-danger me-2"></i>
                  <div>
                    <div className="small fw-semibold">Location</div>
                    <div className="small text-muted">{timezone || 'Online'}</div>
                  </div>
                </div>
              </Col>
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <i className="fas fa-language text-warning me-2"></i>
                  <div>
                    <div className="small fw-semibold">Languages</div>
                    <div className="small text-muted">
                      {languages && languages.slice(0, 2).join(', ')}
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>

          {/* Pricing */}
          <div className="mb-4">
            <div 
              className="text-center p-3 rounded-3"
              style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: 'white'
              }}
            >
              <div className="h4 fw-bold mb-1">${pricePerHour}</div>
              <div className="small opacity-90">per hour</div>
              <div className="small opacity-75 mt-1">
                <i className="fas fa-clock me-1"></i>
                {responseTime || 'Quick response'}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-auto">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to={`/tutor/${id}`}
                className="btn btn-primary w-100 text-decoration-none"
                style={{ 
                  borderRadius: '12px',
                  padding: '12px',
                  fontWeight: '600',
                  background: 'var(--accent-primary)',
                  border: 'none'
                }}
              >
                <i className="fas fa-user me-2"></i>
                View Full Profile
              </Link>
            </motion.div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default TutorCard;
