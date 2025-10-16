import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  const stats = [
    { number: '10,000+', label: 'Students Taught', icon: 'fas fa-graduation-cap' },
    { number: '50+', label: 'Expert Tutors', icon: 'fas fa-chalkboard-teacher' },
    { number: '200+', label: 'Courses Available', icon: 'fas fa-book' },
    { number: '95%', label: 'Success Rate', icon: 'fas fa-trophy' }
  ];

  const values = [
    {
      icon: 'fas fa-star',
      title: 'Excellence',
      description: 'We strive for the highest quality in education and teaching methods.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Integrity',
      description: 'We maintain honesty and transparency in all our interactions.'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovation',
      description: 'We continuously improve our teaching methods and course content.'
    },
    {
      icon: 'fas fa-heart',
      title: 'Care',
      description: 'We genuinely care about each student\'s success and well-being.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Founder & CEO',
      image: null,
      bio: 'Passionate educator with 15+ years of experience in transforming education.',
      initials: 'SJ'
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Head of Academics',
      image: null,
      bio: 'Mathematics expert and curriculum designer with a focus on student success.',
      initials: 'MC'
    },
    {
      name: 'Dr. Emily Davis',
      role: 'Director of Operations',
      image: null,
      bio: 'Operations specialist ensuring smooth learning experiences for all students.',
      initials: 'ED'
    },
    {
      name: 'James Wilson',
      role: 'Technology Lead',
      image: null,
      bio: 'Tech innovator building the future of online education platforms.',
      initials: 'JW'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Grado Founded',
      description: 'Started with a vision to make quality education accessible to everyone.'
    },
    {
      year: '2019',
      title: 'First 1000 Students',
      description: 'Reached our first milestone of 1000 successful student enrollments.'
    },
    {
      year: '2020',
      title: 'Online Platform Launch',
      description: 'Launched our comprehensive online learning platform during the pandemic.'
    },
    {
      year: '2021',
      title: 'International Expansion',
      description: 'Expanded our services to students across multiple countries.'
    },
    {
      year: '2022',
      title: 'AI-Powered Learning',
      description: 'Introduced AI-driven personalized learning paths for students.'
    },
    {
      year: '2023',
      title: '10,000+ Students',
      description: 'Celebrated reaching over 10,000 successful student graduates.'
    }
  ];

  return (
    <div className="about-page" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <div className="mb-4">
            <i className="fas fa-graduation-cap" style={{ fontSize: '4rem', color: 'var(--accent-primary)' }}></i>
          </div>
          <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            About Grado
          </h1>
          <p className="lead mb-4" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Empowering students worldwide with quality education and personalized learning experiences
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <Row className="g-4">
            <Col lg={6}>
              <Card 
                className="h-100 border-0 shadow-sm"
                style={{ 
                  background: 'var(--bg-primary)',
                  borderRadius: '20px',
                  border: '2px solid var(--border-color)'
                }}
              >
                <Card.Body className="p-5 text-center">
                  <div 
                    className="mb-4"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto'
                    }}
                  >
                    <i className="fas fa-bullseye text-white" style={{ fontSize: '2rem' }}></i>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Our Mission</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    To provide accessible, high-quality education that empowers students to achieve their 
                    academic and career goals through innovative teaching methods and personalized learning experiences.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Card 
                className="h-100 border-0 shadow-sm"
                style={{ 
                  background: 'var(--bg-primary)',
                  borderRadius: '20px',
                  border: '2px solid var(--border-color)'
                }}
              >
                <Card.Body className="p-5 text-center">
                  <div 
                    className="mb-4"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto'
                    }}
                  >
                    <i className="fas fa-eye text-white" style={{ fontSize: '2rem' }}></i>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Our Vision</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    To become the world's leading educational platform that transforms how students learn, 
                    making quality education accessible to everyone regardless of their background or location.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <div 
            className="rounded-4 p-5 text-center text-white position-relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
            }}
          >
            <div 
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                opacity: 0.3
              }}
            ></div>
            <div className="position-relative">
              <h2 className="fw-bold mb-4">Our Impact</h2>
              <Row className="g-4">
                {stats.map((stat, index) => (
                  <Col lg={3} md={6} key={index}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="mb-3">
                        <i className={stat.icon} style={{ fontSize: '2.5rem', opacity: 0.9 }}></i>
                      </div>
                      <div className="h2 fw-bold mb-2">{stat.number}</div>
                      <div className="h6 opacity-90">{stat.label}</div>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </div>
          </div>
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <Row className="align-items-center">
            <Col lg={6}>
              <h2 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>Our Story</h2>
              <p className="mb-3" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Grado was founded in 2018 with a simple yet powerful vision: to make quality education 
                accessible to students everywhere. What started as a small tutoring service has grown 
                into a comprehensive educational platform serving thousands of students worldwide.
              </p>
              <p className="mb-3" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Our journey began when our founder, Dr. Sarah Johnson, noticed that many students 
                struggled to find quality tutors and educational resources. She envisioned a platform 
                that would connect students with expert educators and provide structured learning paths.
              </p>
              <p className="mb-4" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Today, Grado continues to innovate in the education space, leveraging technology 
                to create personalized learning experiences that adapt to each student's unique needs 
                and learning style.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="btn btn-primary btn-lg px-4 py-3 text-decoration-none"
                  style={{ 
                    background: 'var(--accent-primary)',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: '600'
                  }}
                >
                  <i className="fas fa-users me-2"></i>
                  Join Our Community
                </Link>
              </motion.div>
            </Col>
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div 
                  className="rounded-4 position-relative overflow-hidden"
                  style={{
                    height: '400px',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                      background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M20 20c0-11.046-8.954-20-20-20v20h20z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                      opacity: 0.3
                    }}
                  ></div>
                  <div className="position-relative text-center">
                    <i className="fas fa-book-open text-white mb-3" style={{ fontSize: '4rem' }}></i>
                    <h4 className="text-white fw-bold">Education Excellence</h4>
                    <p className="text-white opacity-90">Since 2018</p>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Our Values</h2>
            <p className="lead" style={{ color: 'var(--text-secondary)' }}>The principles that guide everything we do</p>
          </div>
          <Row className="g-4">
            {values.map((value, index) => (
              <Col lg={3} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card 
                    className="h-100 text-center border-0 shadow-sm"
                    style={{ 
                      background: 'var(--bg-primary)',
                      borderRadius: '20px',
                      border: '2px solid var(--border-color)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <Card.Body className="p-4">
                      <div 
                        className="mb-3"
                        style={{
                          width: '60px',
                          height: '60px',
                          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto'
                        }}
                      >
                        <i className={value.icon} style={{ fontSize: '1.5rem', color: 'white' }}></i>
                      </div>
                      <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>{value.title}</h5>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{value.description}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Meet Our Team</h2>
            <p className="lead" style={{ color: 'var(--text-secondary)' }}>The passionate educators behind Grado</p>
          </div>
          <Row className="g-4">
            {team.map((member, index) => (
              <Col lg={3} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card 
                    className="h-100 text-center border-0 shadow-sm"
                    style={{ 
                      background: 'var(--bg-primary)',
                      borderRadius: '20px',
                      border: '2px solid var(--border-color)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <Card.Body className="p-4">
                      <div 
                        className="member-avatar mx-auto mb-3"
                        style={{
                          width: '100px',
                          height: '100px',
                          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: '1.5rem',
                          fontWeight: 'bold'
                        }}
                      >
                        {member.initials}
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>{member.name}</h5>
                      <div 
                        className="mb-3 px-3 py-1 rounded-pill d-inline-block"
                        style={{ 
                          background: 'var(--accent-primary)',
                          color: 'white',
                          fontSize: '0.9rem',
                          fontWeight: '500'
                        }}
                      >
                        {member.role}
                      </div>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', fontSize: '0.9rem' }}>{member.bio}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Our Journey</h2>
            <p className="lead" style={{ color: 'var(--text-secondary)' }}>Key milestones in our growth</p>
          </div>
          <div className="position-relative">
            <div 
              className="position-absolute start-50 translate-middle-x"
              style={{
                width: '4px',
                height: '100%',
                background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary))',
                borderRadius: '2px'
              }}
            ></div>
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`row mb-4 ${index % 2 === 0 ? 'justify-content-start' : 'justify-content-end'}`}
              >
                <Col md={5}>
                  <div 
                    className="p-4 rounded-3 position-relative"
                    style={{
                      background: 'var(--bg-primary)',
                      border: '2px solid var(--border-color)',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                    }}
                  >
                    <div 
                      className="position-absolute top-50 translate-middle-y"
                      style={{
                        width: '20px',
                        height: '20px',
                        background: 'var(--accent-primary)',
                        borderRadius: '50%',
                        border: '4px solid var(--bg-primary)',
                        [index % 2 === 0 ? 'right' : 'left']: '-10px'
                      }}
                    ></div>
                    <div 
                      className="fw-bold mb-2"
                      style={{ 
                        color: 'var(--accent-primary)',
                        fontSize: '1.1rem'
                      }}
                    >
                      {milestone.year}
                    </div>
                    <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>{milestone.title}</h5>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>{milestone.description}</p>
                  </div>
                </Col>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card 
            className="border-0 text-white position-relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              borderRadius: '20px'
            }}
          >
            <div 
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: 'url("data:image/svg+xml,%3Csvg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M40 40c0-22.091-17.909-40-40-40v40h40z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                opacity: 0.3
              }}
            ></div>
            <Card.Body className="text-center p-5 position-relative">
              <h2 className="fw-bold mb-3">Ready to Start Learning?</h2>
              <p className="lead mb-4 opacity-90">
                Join thousands of students who have already transformed their education with Grado
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/courses"
                    className="btn btn-light btn-lg px-4 py-3 text-decoration-none"
                    style={{ 
                      borderRadius: '12px',
                      fontWeight: '600'
                    }}
                  >
                    <i className="fas fa-book me-2"></i>
                    Explore Courses
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="btn btn-outline-light btn-lg px-4 py-3 text-decoration-none"
                    style={{ 
                      borderRadius: '12px',
                      fontWeight: '600'
                    }}
                  >
                    <i className="fas fa-phone me-2"></i>
                    Contact Us
                  </Link>
                </motion.div>
              </div>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default About;
