import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { to: '/', label: 'Home' },
        { to: '/courses', label: 'Courses' },
        { to: '/about', label: 'About Us' },
        { to: '/contact', label: 'Contact' }
      ]
    },
    {
      title: 'Courses',
      links: [
        { to: '/courses?category=school', label: 'School Level' },
        { to: '/courses?category=intermediate', label: 'Intermediate' },
        { to: '/courses?category=btech', label: 'B.Tech' },
        { to: '/courses?category=aptitude', label: 'Aptitude' }
      ]
    },
    {
      title: 'Support',
      links: [
        { to: '/faq', label: 'FAQ' },
        { to: '/contact', label: 'Help Center' },
        { to: '/contact', label: 'Book Session' },
        { to: '/contact', label: 'Tutor Support' }
      ]
    }
  ];

  return (
    <footer className="footer">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h5 className="fw-bold text-accent mb-3">Grado</h5>
              <p className="mb-3">
                Empowering students with quality education through experienced tutors 
                and flexible learning options. Your success is our mission.
              </p>
              <div className="d-flex gap-3">
                <a href="#" className="text-decoration-none">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-decoration-none">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-decoration-none">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="text-decoration-none">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </motion.div>
          </Col>

          {footerSections.map((section, index) => (
            <Col lg={2} md={6} key={section.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h6 className="fw-semibold mb-3">{section.title}</h6>
                <ul className="list-unstyled">
                  {section.links.map((link) => (
                    <li key={link.label} className="mb-2">
                      <Link
                        to={link.to}
                        className="text-decoration-none text-secondary"
                        style={{ transition: 'color 0.3s ease' }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Col>
          ))}

          <Col lg={4} md={12}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h6 className="fw-semibold mb-3">Contact Info</h6>
              <div className="mb-2">
                <i className="fas fa-phone me-2 text-accent"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="mb-2">
                <i className="fas fa-envelope me-2 text-accent"></i>
                <span>info@grado.com</span>
              </div>
              <div className="mb-3">
                <i className="fas fa-map-marker-alt me-2 text-accent"></i>
                <span>123 Education St, Learning City, LC 12345</span>
              </div>
            </motion.div>
          </Col>
        </Row>

        <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

        <Row>
          <Col>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="mb-0 text-muted">
                © {currentYear} Grado. All rights reserved. | 
                <Link to="/privacy" className="text-decoration-none ms-1">Privacy Policy</Link> | 
                <Link to="/terms" className="text-decoration-none ms-1">Terms of Service</Link>
              </p>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
