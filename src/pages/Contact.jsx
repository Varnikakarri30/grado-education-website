import React, { useState } from 'react';
import { Container, Row, Col, Form, Card, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import CustomButton from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    mode: '',
    message: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const courses = [
    'Mathematics Fundamentals',
    'Advanced Mathematics',
    'Physics Advanced',
    'Chemistry Basics',
    'Computer Science B.Tech',
    'Data Structures & Algorithms',
    'Aptitude & Reasoning',
    'Quantitative Aptitude',
    'English Literature',
    'Biology Advanced',
    'Mechanical Engineering',
    'General Knowledge'
  ];

  const modes = ['Online', 'Offline', 'Hybrid'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        course: '',
        mode: '',
        message: '',
        phone: ''
      });
    }, 2000);
  };

  return (
    <div className="contact-page" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold mb-3">Contact Us</h1>
          <p className="lead text-muted">
            Get in touch with us to start your learning journey or ask any questions
          </p>
        </motion.div>

        <Row className="g-5">
          {/* Contact Form */}
          <Col lg={8}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="shadow-custom">
                <Card.Body className="p-4">
                  <h3 className="mb-4">Send us a Message</h3>
                  
                  {submitStatus === 'success' && (
                    <Alert variant="success" className="mb-4">
                      <i className="fas fa-check-circle me-2"></i>
                      Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Full Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your full name"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Email Address *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Course Interested In</Form.Label>
                          <Form.Select
                            name="course"
                            value={formData.course}
                            onChange={handleInputChange}
                          >
                            <option value="">Select a course</option>
                            {courses.map(course => (
                              <option key={course} value={course}>{course}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Preferred Learning Mode</Form.Label>
                          <Form.Select
                            name="mode"
                            value={formData.mode}
                            onChange={handleInputChange}
                          >
                            <option value="">Select mode</option>
                            {modes.map(mode => (
                              <option key={mode} value={mode}>{mode}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Best Time to Contact</Form.Label>
                          <Form.Select>
                            <option value="">Select time</option>
                            <option value="morning">Morning (9 AM - 12 PM)</option>
                            <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                            <option value="evening">Evening (5 PM - 8 PM)</option>
                            <option value="anytime">Anytime</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label>Message *</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={5}
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                            placeholder="Tell us about your learning goals or any questions you have..."
                          />
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <CustomButton
                          type="submit"
                          variant="primary"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-100 glow-on-hover"
                        >
                          {isSubmitting ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Sending...
                            </>
                          ) : (
                            'Send Message'
                          )}
                        </CustomButton>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Contact Information */}
          <Col lg={4}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="sticky-top" style={{ top: '120px' }}>
                <Card className="mb-4">
                  <Card.Body className="p-4">
                    <h4 className="mb-4">Get in Touch</h4>
                    <div className="mb-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-accent text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                          <i className="fas fa-phone"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Phone</h6>
                          <p className="text-muted mb-0">+1 (555) 123-4567</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-accent text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                          <i className="fas fa-envelope"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Email</h6>
                          <p className="text-muted mb-0">info@grado.com</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-accent text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                          <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Address</h6>
                          <p className="text-muted mb-0">123 Education St<br />Learning City, LC 12345</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        <div className="bg-accent text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                          <i className="fas fa-clock"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Business Hours</h6>
                          <p className="text-muted mb-0">Mon - Fri: 9 AM - 6 PM<br />Sat: 10 AM - 4 PM</p>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card>
                  <Card.Body className="p-4">
                    <h4 className="mb-4">Quick Actions</h4>
                    <div className="d-grid gap-2">
                      <CustomButton variant="outline" className="text-start">
                        <i className="fas fa-calendar me-2"></i>
                        Book a Demo Session
                      </CustomButton>
                      <CustomButton variant="outline" className="text-start">
                        <i className="fas fa-question-circle me-2"></i>
                        Schedule Consultation
                      </CustomButton>
                      <CustomButton variant="outline" className="text-start">
                        <i className="fas fa-phone me-2"></i>
                        Call Now
                      </CustomButton>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </motion.div>
          </Col>
        </Row>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-5"
        >
          <Row>
            <Col lg={8} className="mx-auto">
              <div className="text-center mb-5">
                <h2 className="fw-bold mb-3">Frequently Asked Questions</h2>
                <p className="text-muted">Quick answers to common questions</p>
              </div>
              
              <div className="accordion" id="contactFAQ">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                      How quickly can I start my course?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      You can start your course immediately after enrollment. Most courses have instant access to materials and can begin within 24 hours.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                      What payment methods do you accept?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      We accept all major credit cards, PayPal, bank transfers, and offer flexible payment plans for longer courses.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                      Can I get a refund if I'm not satisfied?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      Yes, we offer a 30-day money-back guarantee. If you're not satisfied with your course, you can request a full refund within 30 days.
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default Contact;
