import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/courses', label: 'Courses' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/faq', label: 'FAQ' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <BSNavbar expand="lg" fixed="top" className="navbar-custom">
      <Container>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BSNavbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center">
            <i className="fas fa-graduation-cap me-2" style={{ 
              fontSize: '1.5rem', 
              color: 'var(--accent-primary)' 
            }}></i>
            Grado
          </BSNavbar.Brand>
        </motion.div>

        <BSNavbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />

              <BSNavbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Nav.Link
                        as={Link}
                        to={item.path}
                        className={`nav-link-custom ${isActive(item.path) ? 'active' : ''}`}
                        onClick={() => setExpanded(false)}
                      >
                        {item.label}
                      </Nav.Link>
                    </motion.div>
                  ))}
                </Nav>

                <div className="d-flex align-items-center ms-3 flex-wrap">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="me-3 mb-2 mb-md-0"
                  >
                    <Button
                      as={Link}
                      to="/contact"
                      className="btn-primary glow-on-hover"
                      onClick={() => setExpanded(false)}
                    >
                      <span className="d-none d-sm-inline">Get Started</span>
                      <span className="d-sm-none">Start</span>
                    </Button>
                  </motion.div>
                  
                  <div className="ms-2">
                    <ThemeToggle />
                  </div>
                </div>
              </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
