import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// Removed Tilt import
import CourseCard from '../components/CourseCard';
import CustomButton from '../components/Button';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Sample data
  const courses = [
    {
      id: 1,
      name: "Aptitude & Logical Reasoning",
      level: "Competitive Exams",
      mode: "Online / Offline",
      price: 349,
      description: "Prepare for placement tests, bank exams, and competitive assessments with comprehensive aptitude training.",
      category: "Aptitude",
      duration: "4 months",
      rating: 4.9,
      studentsCount: 2150
    },
    {
      id: 2,
      name: "Chemistry Complete",
      level: "Class 11-12",
      mode: "Online",
      price: 449,
      description: "Comprehensive chemistry course covering all topics for high school students.",
      category: "Chemistry",
      duration: "6 months",
      rating: 4.8,
      studentsCount: 1850
    },
    {
      id: 3,
      name: "Data Structures & Algorithms",
      level: "Engineering",
      mode: "Online",
      price: 599,
      description: "Master essential data structures and algorithms for coding interviews.",
      category: "Computer Science",
      duration: "8 months",
      rating: 4.9,
      studentsCount: 1650
    },
    {
      id: 4,
      name: "Physics Fundamentals",
      level: "Class 9-10",
      mode: "Online / Offline",
      price: 299,
      description: "Build a strong foundation in physics with clear explanations and examples.",
      category: "Physics",
      duration: "5 months",
      rating: 4.7,
      studentsCount: 2200
    },
    {
      id: 5,
      name: "English Literature",
      level: "Intermediate",
      mode: "Online",
      price: 399,
      description: "Explore classic and modern literature with in-depth analysis and critical thinking.",
      category: "English",
      duration: "6 months",
      rating: 4.6,
      studentsCount: 1200
    },
    {
      id: 6,
      name: "Calculus I",
      level: "B.Tech",
      mode: "Online",
      price: 499,
      description: "First course in calculus covering limits, derivatives, and integrals for engineering students.",
      category: "Mathematics",
      duration: "4 months",
      rating: 4.8,
      studentsCount: 1800
    }
  ];

  const features = [
    {
      icon: "fas fa-chalkboard-teacher",
      title: "Experienced Tutors",
      description: "Learn from industry experts with years of teaching experience"
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Flexible Learning",
      description: "Study at your own pace with online and offline options"
    },
    {
      icon: "fas fa-book",
      title: "Structured Syllabus",
      description: "Well-organized curriculum designed for maximum learning"
    },
    {
      icon: "fas fa-dollar-sign",
      title: "Affordable Pricing",
      description: "Quality education at prices that won't break the bank"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      course: "Mathematics Fundamentals",
      rating: 5,
      text: "Grado helped me improve my math skills significantly. The tutors are amazing and the course structure is perfect for self-paced learning."
    },
    {
      name: "Michael Chen",
      course: "Physics Advanced",
      rating: 5,
      text: "The physics course was exactly what I needed for my competitive exam preparation. Highly recommended!"
    },
    {
      name: "Emily Davis",
      course: "Computer Science B.Tech",
      rating: 5,
      text: "The B.Tech program is comprehensive and well-structured. The hybrid learning approach works perfectly for me."
    },
    {
      name: "David Wilson",
      course: "Aptitude & Reasoning",
      rating: 5,
      text: "Great course for aptitude preparation. The practice tests and mock exams were very helpful."
    }
  ];

  const courseCategories = [
    { 
      name: "School", 
      icon: "fas fa-graduation-cap", 
      count: "5 courses available", 
      price: "Starting from $49",
      online: true,
      offline: true,
      color: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))"
    },
    { 
      name: "Intermediate", 
      icon: "fas fa-book-open", 
      count: "8 courses available", 
      price: "Starting from $79",
      online: true,
      offline: true,
      color: "linear-gradient(135deg, var(--accent-secondary), var(--accent-light))"
    },
    { 
      name: "Degree", 
      icon: "fas fa-university", 
      count: "12 courses available", 
      price: "Starting from $199",
      online: true,
      offline: false,
      color: "linear-gradient(135deg, var(--accent-light), var(--accent-muted))"
    },
    { 
      name: "Skills", 
      icon: "fas fa-tools", 
      count: "15 courses available", 
      price: "Starting from $99",
      online: true,
      offline: true,
      color: "linear-gradient(135deg, var(--accent-muted), var(--accent-primary))"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden" style={{ paddingTop: '100px', minHeight: '100vh', background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)' }}>
        {/* Elegant Futuristic Background */}
        <div className="hero-background position-absolute w-100 h-100" style={{ top: 0, left: 0, zIndex: 1, overflow: 'hidden' }}>
          {/* Massive Dynamic Orbs */}
          <div className="position-absolute w-100 h-100">
            <motion.div
              className="position-absolute rounded-circle"
              style={{
                width: '800px',
                height: '800px',
                background: 'radial-gradient(circle, rgba(230, 126, 34, 0.12), rgba(211, 84, 0, 0.08), rgba(243, 156, 18, 0.04), transparent 60%)',
                left: '-10%',
                top: '-20%',
                filter: 'blur(4px)',
              }}
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.05, 0.8, 0.05],
                x: [0, 200, 0],
                y: [0, -150, 0],
                rotate: [0, 360, 720],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{
                width: '700px',
                height: '700px',
                background: 'radial-gradient(circle, rgba(211, 84, 0, 0.1), rgba(230, 126, 34, 0.06), rgba(243, 156, 18, 0.03), transparent 65%)',
                right: '-15%',
                top: '20%',
                filter: 'blur(5px)',
              }}
              animate={{
                scale: [1, 1.6, 1],
                opacity: [0.03, 0.7, 0.03],
                x: [0, -180, 0],
                y: [0, 200, 0],
                rotate: [0, -360, -720],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0
              }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(243, 156, 18, 0.08), rgba(230, 126, 34, 0.05), rgba(211, 84, 0, 0.03), transparent 70%)',
                left: '30%',
                top: '-10%',
                filter: 'blur(3px)',
              }}
              animate={{
                scale: [1, 2.2, 1],
                opacity: [0.02, 0.6, 0.02],
                x: [0, 100, 0],
                y: [0, 180, 0],
                rotate: [0, 720, 1440],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0
              }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(230, 126, 34, 0.1), rgba(243, 156, 18, 0.06), transparent 60%)',
                left: '60%',
                top: '50%',
                filter: 'blur(2px)',
              }}
              animate={{
                scale: [1, 2.5, 1],
                opacity: [0.04, 0.8, 0.04],
                x: [0, -120, 0],
                y: [0, -100, 0],
                rotate: [0, -720, -1440],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0
              }}
            />
          </div>

          {/* Massive Floating Geometric Shapes */}
          <div className="position-absolute w-100 h-100">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`shape-${i}`}
                className="position-absolute"
                style={{
                  width: i % 3 === 0 ? '120px' : i % 3 === 1 ? '80px' : '150px',
                  height: i % 3 === 0 ? '120px' : i % 3 === 1 ? '80px' : '150px',
                  background: `linear-gradient(135deg, rgba(230, 126, 34, 0.15), rgba(211, 84, 0, 0.08), rgba(243, 156, 18, 0.05))`,
                  borderRadius: i % 4 === 0 ? '50%' : i % 4 === 1 ? '30%' : i % 4 === 2 ? '0%' : '20%',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  backdropFilter: 'blur(3px)',
                  border: '2px solid rgba(230, 126, 34, 0.2)',
                  boxShadow: '0 0 40px rgba(230, 126, 34, 0.15)',
                }}
                animate={{
                  y: [0, -120, 0],
                  x: [0, (Math.random() - 0.5) * 150, 0],
                  rotate: [0, 360, 720],
                  scale: [1, 1.8, 1],
                  opacity: [0.05, 0.8, 0.05],
                }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0
                }}
              />
            ))}
          </div>

          {/* Large Floating Hexagons */}
          <div className="position-absolute w-100 h-100">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`hex-${i}`}
                className="position-absolute"
                style={{
                  width: '100px',
                  height: '100px',
                  background: `linear-gradient(45deg, rgba(230, 126, 34, 0.12), rgba(211, 84, 0, 0.08))`,
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  filter: 'blur(1px)',
                  boxShadow: '0 0 30px rgba(230, 126, 34, 0.2)',
                }}
                animate={{
                  y: [0, -100, 0],
                  x: [0, (Math.random() - 0.5) * 120, 0],
                  rotate: [0, 180, 360],
                  scale: [1, 1.6, 1],
                  opacity: [0.1, 0.9, 0.1],
                }}
                transition={{
                  duration: 5 + Math.random() * 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0
                }}
              />
            ))}
          </div>

          {/* Subtle Particle System */}
          <div className="position-absolute w-100 h-100">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="position-absolute rounded-circle"
                style={{
                  width: `${4 + Math.random() * 3}px`,
                  height: `${4 + Math.random() * 3}px`,
                  background: `rgba(230, 126, 34, ${0.2 + Math.random() * 0.3})`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  boxShadow: `0 0 ${8 + Math.random() * 12}px rgba(230, 126, 34, 0.4)`,
                }}
                animate={{
                  y: [0, -150, 0],
                  x: [0, (Math.random() - 0.5) * 100, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.8, 1.5, 0.8],
                }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0
                }}
              />
            ))}
          </div>

          {/* Smooth Floating Elements */}
          <div className="position-absolute w-100 h-100">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`smooth-${i}`}
                className="position-absolute rounded-circle"
                style={{
                  width: `${80 + Math.random() * 60}px`,
                  height: `${80 + Math.random() * 60}px`,
                  background: `radial-gradient(circle, rgba(230, 126, 34, 0.08), rgba(211, 84, 0, 0.04), transparent 70%)`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  filter: 'blur(3px)',
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 100, 0],
                  y: [0, (Math.random() - 0.5) * 100, 0],
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 8 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0
                }}
              />
            ))}
          </div>

          {/* Enhanced Grid Overlay */}
          <div
            className="position-absolute w-100 h-100"
            style={{
              backgroundImage: `
                linear-gradient(rgba(230, 126, 34, 0.02) 1px, transparent 1px),
                linear-gradient(90deg, rgba(230, 126, 34, 0.02) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              opacity: 0.6,
            }}
          />
        </div>

        <Container className="position-relative d-flex align-items-center" style={{ zIndex: 2, minHeight: 'calc(100vh - 100px)' }}>
          <Row className="justify-content-center w-100">
            <Col xl={8} lg={10} md={12} className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0 }}
                  className="mb-4"
                >
                  <span className="badge gradient-accent text-white px-4 py-2 rounded-pill shadow-sm">
                    <i className="fas fa-star me-2"></i>
                    Trusted by 10,000+ Students
                  </span>
                </motion.div>
                
                <h1 className="display-3 fw-bold mb-4" style={{ lineHeight: '1.2' }}>
                  Transform Your Future with 
                  <span className="text-accent d-block">Expert Education</span>
                </h1>
                
                <p className="lead mb-5 text-muted" style={{ fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto' }}>
                  Join thousands of successful students who have achieved their academic goals 
                  through our comprehensive courses, expert tutors, and personalized learning approach.
                </p>
                
                <div className="d-flex gap-3 flex-wrap justify-content-center mb-5">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Link
                      to="/courses"
                      className="btn btn-primary btn-lg glow-on-hover px-4 py-3 text-decoration-none"
                      style={{ fontSize: '1.1rem', fontWeight: '600', minWidth: '200px' }}
                    >
                      <i className="fas fa-rocket me-2"></i>
                      <span className="d-none d-sm-inline">Start Learning Today</span>
                      <span className="d-sm-none">Start Learning</span>
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Link
                      to="/contact"
                      className="btn btn-outline-primary btn-lg px-4 py-3 text-decoration-none"
                      style={{ fontSize: '1.1rem', fontWeight: '600', minWidth: '200px' }}
                    >
                      <i className="fas fa-phone me-2"></i>
                      <span className="d-none d-sm-inline">Free Consultation</span>
                      <span className="d-sm-none">Consultation</span>
                    </Link>
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0 }}
                  className="d-flex align-items-center justify-content-center gap-4 gap-md-5 flex-wrap"
                >
                  {/* Rating */}
                  <motion.div 
                    className="d-flex align-items-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <div className="d-flex me-3">
                      {[...Array(5)].map((_, i) => (
                        <motion.i 
                          key={i} 
                          className="fas fa-star text-warning"
                          style={{ fontSize: '1.2rem' }}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                        ></motion.i>
                      ))}
                    </div>
                    <div>
                      <motion.span 
                        className="fw-bold h4 mb-0"
                        style={{ 
                          color: 'var(--accent-primary)',
                          fontSize: '1.5rem'
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                      >
                        4.9
                      </motion.span>
                      <div className="small text-muted">/5 Rating</div>
                    </div>
                  </motion.div>

                  {/* Students Counter */}
                  <motion.div 
                    className="text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <motion.div 
                      className="fw-bold h4 mb-0"
                      style={{ 
                        color: 'var(--accent-primary)',
                        fontSize: '1.8rem'
                      }}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 1.5 }}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 1.5 }}
                      >
                        10,000+
                      </motion.span>
                    </motion.div>
                    <div className="text-muted d-flex align-items-center justify-content-center">
                      <i className="fas fa-users me-2 text-accent"></i>
                      Happy Students
                    </div>
                  </motion.div>

                  {/* Tutors Counter */}
                  <motion.div 
                    className="text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                  >
                    <motion.div 
                      className="fw-bold h4 mb-0"
                      style={{ 
                        color: 'var(--accent-primary)',
                        fontSize: '1.8rem'
                      }}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 1.8 }}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 1.8 }}
                      >
                        50+
                      </motion.span>
                    </motion.div>
                    <div className="text-muted d-flex align-items-center justify-content-center">
                      <i className="fas fa-award me-2 text-accent"></i>
                      Expert Tutors
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Course Categories */}
      <section className="py-5" style={{ backgroundColor: 'var(--bg-secondary)', marginTop: '-50px', paddingTop: '100px' }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <div className="d-flex align-items-center justify-content-center mb-3">
              <i className="fas fa-building me-3 text-accent" style={{ fontSize: '1.5rem' }}></i>
              <h2 className="fw-bold mb-0">Explore Our Courses</h2>
            </div>
            <p className="lead text-muted">Comprehensive learning programs across multiple subjects and levels</p>
          </motion.div>

          <Row className="g-4">
            {courseCategories.map((category, index) => (
              <Col xl={3} lg={6} md={6} sm={12} key={category.name}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  className="h-100"
                >
                  <div 
                    className="category-card-perfect h-100 position-relative"
                    style={{
                      background: 'white',
                      borderRadius: '24px',
                      border: '1px solid rgba(230, 126, 34, 0.1)',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      minHeight: '320px',
                      backdropFilter: 'blur(10px)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 12px 40px rgba(230, 126, 34, 0.15)';
                      e.currentTarget.style.borderColor = 'rgba(230, 126, 34, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0) scale(1)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
                      e.currentTarget.style.borderColor = 'rgba(230, 126, 34, 0.1)';
                    }}
                  >
                    {/* Icon in top right */}
                    <div 
                      className="position-absolute"
                      style={{
                        top: '24px',
                        right: '24px',
                        width: '56px',
                        height: '56px',
                        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(230, 126, 34, 0.2)',
                        zIndex: 10,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'rotate(5deg) scale(1.05)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(230, 126, 34, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(230, 126, 34, 0.2)';
                      }}
                    >
                      <i className={`${category.icon} text-white`} style={{ fontSize: '1.4rem' }}></i>
                    </div>

                    {/* Content */}
                    <div className="p-5 d-flex flex-column h-100" style={{ paddingTop: '110px' }}>
                      {/* Title */}
                      <motion.h4 
                        className="fw-bold mb-3"
                        style={{ 
                          fontSize: '1.8rem',
                          color: '#374151',
                          letterSpacing: '0.5px',
                          lineHeight: '1.2'
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.2 + index * 0.05,
                          ease: "easeOut"
                        }}
                      >
                        {category.name}
                      </motion.h4>
                      
                      {/* Course Count */}
                      <motion.p 
                        className="mb-4"
                        style={{ 
                          fontSize: '1rem',
                          color: '#6b7280',
                          lineHeight: '1.4'
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.25 + index * 0.05,
                          ease: "easeOut"
                        }}
                      >
                        {category.count}
                      </motion.p>
                      
                      {/* Price */}
                      <motion.div 
                        className="fw-bold mb-5"
                        style={{ 
                          fontSize: '1.6rem',
                          color: 'var(--accent-primary)',
                          lineHeight: '1.2'
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.3 + index * 0.05,
                          ease: "easeOut"
                        }}
                      >
                        {category.price}
                      </motion.div>
                      
                      {/* Mode Tags */}
                      <motion.div 
                        className="d-flex gap-3 mb-5"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.35 + index * 0.05,
                          ease: "easeOut"
                        }}
                      >
                        <motion.span 
                          className={`badge ${category.online ? 'bg-success' : 'bg-secondary'}`}
                          style={{ 
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            color: 'white',
                            transition: 'all 0.2s ease'
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            transition: { duration: 0.2 }
                          }}
                        >
                          <i className="fas fa-laptop me-2"></i>
                          Online
                        </motion.span>
                        <motion.span 
                          className={`badge ${category.offline ? 'bg-primary' : 'bg-secondary'}`}
                          style={{ 
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            color: 'white',
                            transition: 'all 0.2s ease'
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            transition: { duration: 0.2 }
                          }}
                        >
                          <i className="fas fa-map-marker-alt me-2"></i>
                          Offline
                        </motion.span>
                      </motion.div>
                      
                      {/* Button */}
                      <div className="mt-auto">
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: 0.4 + index * 0.05,
                            ease: "easeOut"
                          }}
                          whileHover={{ 
                            scale: 1.02,
                            transition: { duration: 0.2 }
                          }}
                          whileTap={{ 
                            scale: 0.98,
                            transition: { duration: 0.1 }
                          }}
                        >
                          <Link
                            to={`/courses?category=${category.name.toLowerCase()}`}
                            className="btn w-100 fw-semibold text-decoration-none position-relative overflow-hidden"
                            style={{
                              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                              color: 'white',
                              border: 'none',
                              fontSize: '1rem',
                              padding: '14px 24px',
                              borderRadius: '12px',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                              boxShadow: '0 4px 16px rgba(230, 126, 34, 0.2)',
                              position: 'relative',
                              fontWeight: '600',
                              letterSpacing: '0.5px'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'translateY(-2px)';
                              e.target.style.boxShadow = '0 8px 24px rgba(230, 126, 34, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'translateY(0)';
                              e.target.style.boxShadow = '0 4px 16px rgba(230, 126, 34, 0.2)';
                            }}
                          >
                            <span className="position-relative z-1 d-flex align-items-center justify-content-center">
                              Explore {category.name} 
                              <i className="fas fa-arrow-right ms-2" style={{ fontSize: '0.9rem' }}></i>
                            </span>
                            
                            {/* Subtle Shimmer Effect */}
                            <div 
                              className="position-absolute top-0 start-0 w-100 h-100"
                              style={{
                                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
                                transform: 'translateX(-100%)',
                                transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                                zIndex: 1,
                                pointerEvents: 'none'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'translateX(100%)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'translateX(-100%)';
                              }}
                            ></div>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Courses */}
      <section className="py-5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="fw-bold mb-3">Featured Courses</h2>
            <p className="lead text-muted">Discover our most popular courses</p>
          </motion.div>

        <Row className="g-4 justify-content-center">
          {courses.map((course, index) => (
            <Col xl={4} lg={6} md={6} sm={12} key={course.id} className="mb-4">
                <CourseCard course={course} index={index} />
              </Col>
            ))}
          </Row>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-5"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/courses"
                className="btn btn-primary btn-lg px-5 py-3 fw-bold text-decoration-none position-relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  boxShadow: '0 6px 20px rgba(230, 126, 34, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 10px 30px rgba(230, 126, 34, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 6px 20px rgba(230, 126, 34, 0.3)';
                }}
              >
                <span className="position-relative z-1">
                  <i className="fas fa-graduation-cap me-2"></i>
                  View All Courses
                  <i className="fas fa-arrow-right ms-2"></i>
                </span>
                {/* Button Hover Effect */}
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.opacity = '0';
                  }}
                />
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="fw-bold mb-3">Why Choose Grado?</h2>
            <p className="lead text-muted">We provide the best learning experience</p>
          </motion.div>

          <Row className="g-4">
            {features.map((feature, index) => (
              <Col lg={3} md={6} key={feature.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center p-4">
                    <div className="mb-3">
                      <i className={`${feature.icon} text-accent`} style={{ fontSize: '2.5rem' }}></i>
                    </div>
                    <h5 className="fw-bold mb-3">{feature.title}</h5>
                    <p className="text-muted">{feature.description}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <div className="d-flex align-items-center justify-content-center mb-3">
              <i className="fas fa-quote-left text-accent me-3" style={{ fontSize: '1.5rem' }}></i>
              <h2 className="fw-bold mb-0">What Our Students Say</h2>
              <i className="fas fa-quote-right text-accent ms-3" style={{ fontSize: '1.5rem' }}></i>
            </div>
            <p className="lead text-muted">Real feedback from real students who achieved their goals</p>
          </motion.div>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              576: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              992: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="testimonial-card h-100 p-4 position-relative">
                    {/* Quote Icon */}
                    <div className="position-absolute top-0 start-0 p-3">
                      <i className="fas fa-quote-left text-accent" style={{ fontSize: '2rem', opacity: 0.1 }}></i>
                    </div>
                    
                    {/* Rating */}
                    <div className="d-flex mb-3 justify-content-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="fas fa-star text-warning me-1"></i>
                      ))}
                    </div>
                    
                    {/* Testimonial Text */}
                    <p className="mb-4 text-center fst-italic" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                      "{testimonial.text}"
                    </p>
                    
                    {/* Student Info */}
                    <div className="text-center">
                      <div className="d-flex align-items-center justify-content-center mb-2">
                        <div 
                          className="rounded-circle me-3 d-flex align-items-center justify-content-center"
                          style={{ 
                            width: '50px', 
                            height: '50px', 
                            backgroundColor: 'var(--accent-primary)', 
                            color: 'white',
                            fontSize: '1.2rem'
                          }}
                        >
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <h6 className="fw-bold mb-1">{testimonial.name}</h6>
                          <small className="text-muted">{testimonial.course}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Navigation Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button className="swiper-button-prev-custom btn btn-outline-accent rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="swiper-button-next-custom btn btn-outline-accent rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div 
              className="rounded-4 p-5 gradient-accent"
              style={{
                color: 'white'
              }}
            >
              
              <div className="position-relative" style={{ zIndex: 2 }}>
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h2 className="fw-bold mb-3 display-5">Ready to Transform Your Future?</h2>
                  <p className="lead mb-4 fs-4">
                    Join thousands of students who have already achieved their dreams with Grado
                  </p>
                  
                  <div className="d-flex gap-3 justify-content-center flex-wrap mb-4">
                    <motion.div
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Link
                        to="/contact"
                        className="btn btn-light btn-lg glow-on-hover px-5 py-3 text-decoration-none"
                        style={{ fontSize: '1.2rem', fontWeight: '600' }}
                      >
                        <i className="fas fa-rocket me-2"></i>
                        Get Started Today
                      </Link>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Link
                        to="/courses"
                        className="btn btn-outline-light btn-lg px-5 py-3 text-decoration-none"
                        style={{ fontSize: '1.2rem', fontWeight: '600' }}
                      >
                        <i className="fas fa-book me-2"></i>
                        Browse Courses
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
