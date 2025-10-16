import React, { useState } from 'react';
import { Container, Row, Col, Card, Accordion, Form, InputGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import CustomButton from '../components/Button';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      title: 'General Questions',
      icon: '❓',
      faqs: [
        {
          question: 'What is Grado?',
          answer: 'Grado is a comprehensive educational platform that connects students with expert tutors for personalized learning experiences. We offer courses in various subjects including mathematics, science, computer science, and aptitude training.'
        },
        {
          question: 'How do I get started?',
          answer: 'Getting started is easy! Simply browse our courses, select the one that interests you, and enroll. You can also contact us for a free consultation to help you choose the right course for your needs.'
        },
        {
          question: 'Do you offer free trials?',
          answer: 'Yes! We offer a 7-day free trial for most of our courses. This allows you to experience our teaching methods and course content before making a commitment.'
        },
        {
          question: 'What age groups do you serve?',
          answer: 'We serve students of all ages, from school level to university and professional development. Our courses are designed for different age groups and skill levels.'
        }
      ]
    },
    {
      title: 'Courses & Learning',
      icon: '📚',
      faqs: [
        {
          question: 'What courses do you offer?',
          answer: 'We offer courses in Mathematics, Physics, Chemistry, Computer Science, Biology, English, Aptitude & Reasoning, and General Knowledge. Each subject has multiple levels from beginner to advanced.'
        },
        {
          question: 'How long are the courses?',
          answer: 'Course duration varies depending on the subject and level. Short courses can be 2-3 months, while comprehensive programs like B.Tech courses can be 10-12 months long.'
        },
        {
          question: 'Can I learn at my own pace?',
          answer: 'Absolutely! Our courses are designed to be flexible. You can learn at your own pace with access to recorded lessons, and you can also schedule live sessions with tutors when needed.'
        },
        {
          question: 'What learning modes are available?',
          answer: 'We offer three learning modes: Online (virtual classes), Offline (in-person classes), and Hybrid (combination of both). You can choose based on your preference and location.'
        },
        {
          question: 'Do you provide study materials?',
          answer: 'Yes! All courses include comprehensive study materials including video lessons, practice problems, assignments, and reference materials. Some courses also include physical textbooks.'
        }
      ]
    },
    {
      title: 'Tutors & Teaching',
      icon: '👨‍🏫',
      faqs: [
        {
          question: 'How qualified are your tutors?',
          answer: 'All our tutors are highly qualified with advanced degrees in their respective subjects and extensive teaching experience. They undergo rigorous screening and continuous training.'
        },
        {
          question: 'Can I choose my tutor?',
          answer: 'Yes! You can view tutor profiles, read reviews, and select the tutor that best fits your learning style and schedule. We also offer tutor matching based on your preferences.'
        },
        {
          question: 'What if I\'m not satisfied with my tutor?',
          answer: 'We want you to have the best learning experience. If you\'re not satisfied with your tutor, you can request a change or we\'ll help you find a better match at no extra cost.'
        },
        {
          question: 'How do I communicate with my tutor?',
          answer: 'You can communicate with your tutor through our platform\'s messaging system, during live sessions, or through scheduled consultation calls. Tutors typically respond within 2-4 hours.'
        },
        {
          question: 'Do tutors provide homework help?',
          answer: 'Yes! Our tutors are available to help with homework, assignments, and exam preparation. You can schedule additional sessions for extra help when needed.'
        }
      ]
    },
    {
      title: 'Pricing & Payments',
      icon: '💰',
      faqs: [
        {
          question: 'How much do courses cost?',
          answer: 'Course prices vary depending on the subject, level, and duration. Prices typically range from $59 for short courses to $299 for comprehensive programs. We also offer payment plans for longer courses.'
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards, PayPal, bank transfers, and digital wallets. We also offer flexible payment plans for courses longer than 3 months.'
        },
        {
          question: 'Do you offer discounts?',
          answer: 'Yes! We offer early bird discounts, student discounts, and seasonal promotions. We also have referral programs and family discounts for multiple enrollments.'
        },
        {
          question: 'What is your refund policy?',
          answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with your course within the first 30 days, you can request a full refund with no questions asked.'
        },
        {
          question: 'Are there any hidden fees?',
          answer: 'No hidden fees! The price you see is the price you pay. All course materials, tutor sessions, and platform access are included in the course fee.'
        }
      ]
    },
    {
      title: 'Technical Support',
      icon: '💻',
      faqs: [
        {
          question: 'What devices can I use?',
          answer: 'You can access our platform on any device - desktop, laptop, tablet, or smartphone. We have apps for iOS and Android, and our website works on all modern browsers.'
        },
        {
          question: 'What if I have technical issues?',
          answer: 'Our technical support team is available 24/7 to help with any technical issues. You can contact them through live chat, email, or phone support.'
        },
        {
          question: 'Do I need special software?',
          answer: 'No special software required! Our platform works through your web browser. For the best experience, we recommend using the latest version of Chrome, Firefox, Safari, or Edge.'
        },
        {
          question: 'Can I download lessons for offline viewing?',
          answer: 'Yes! Many of our video lessons can be downloaded for offline viewing through our mobile app. This is especially useful for students with limited internet access.'
        },
        {
          question: 'How do I access my course materials?',
          answer: 'Once enrolled, you can access all course materials through your student dashboard. This includes video lessons, assignments, progress tracking, and communication with tutors.'
        }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  const popularQuestions = [
    'How do I get started with Grado?',
    'What courses do you offer?',
    'How much do courses cost?',
    'Can I learn at my own pace?',
    'What is your refund policy?',
    'How qualified are your tutors?'
  ];

  return (
    <div className="faq-page" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold mb-3">Frequently Asked Questions</h1>
          <p className="lead text-muted mb-4">
            Find answers to common questions about our courses, tutors, and platform
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-5"
        >
          <Row className="justify-content-center">
            <Col lg={8}>
              <InputGroup className="mb-4">
                <Form.Control
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-control-lg"
                />
                <InputGroup.Text>
                  <i className="fas fa-search"></i>
                </InputGroup.Text>
              </InputGroup>
            </Col>
          </Row>
        </motion.div>

        {/* Popular Questions */}
        {!searchTerm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-5"
          >
            <h4 className="fw-bold mb-3">Popular Questions</h4>
            <Row className="g-3">
              {popularQuestions.map((question, index) => (
                <Col lg={4} md={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-100">
                      <Card.Body className="p-3">
                        <h6 className="mb-0">{question}</h6>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        )}

        {/* FAQ Categories */}
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-5"
            >
              <div className="d-flex align-items-center mb-4">
                <div className="fs-1 me-3">{category.icon}</div>
                <h3 className="fw-bold mb-0">{category.title}</h3>
              </div>
              
              <Accordion defaultActiveKey="0" className="mb-4">
                {category.faqs.map((faq, faqIndex) => (
                  <Accordion.Item 
                    key={faqIndex} 
                    eventKey={faqIndex.toString()}
                    className="mb-3"
                  >
                    <Accordion.Header>
                      <h6 className="mb-0">{faq.question}</h6>
                    </Accordion.Header>
                    <Accordion.Body>
                      <p className="mb-0">{faq.answer}</p>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-5"
          >
            <div className="fs-1 mb-3">🔍</div>
            <h4>No FAQs found</h4>
            <p className="text-muted mb-4">
              Try adjusting your search terms or browse our categories below
            </p>
            <CustomButton
              variant="primary"
              onClick={() => setSearchTerm('')}
            >
              Clear Search
            </CustomButton>
          </motion.div>
        )}

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-accent text-white">
            <Card.Body className="text-center p-5">
              <h3 className="fw-bold mb-3">Still Have Questions?</h3>
              <p className="lead mb-4">
                Can't find what you're looking for? Our support team is here to help!
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <CustomButton
                  variant="light"
                  size="lg"
                  className="glow-on-hover"
                >
                  Contact Support
                </CustomButton>
                <CustomButton
                  variant="outline-light"
                  size="lg"
                >
                  Live Chat
                </CustomButton>
              </div>
              <div className="mt-4">
                <small>
                  <i className="fas fa-clock me-1"></i>
                  Support available 24/7 | 
                  <i className="fas fa-envelope ms-2 me-1"></i>
                  support@grado.com
                </small>
              </div>
            </Card.Body>
          </Card>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-5"
        >
          <Row className="g-4">
            <Col lg={4}>
              <Card className="text-center h-100">
                <Card.Body className="p-4">
                  <div className="fs-1 mb-3">📞</div>
                  <h5 className="fw-bold mb-3">Phone Support</h5>
                  <p className="text-muted mb-3">Call us for immediate assistance</p>
                  <CustomButton variant="outline" size="sm">
                    +1 (555) 123-4567
                  </CustomButton>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="text-center h-100">
                <Card.Body className="p-4">
                  <div className="fs-1 mb-3">💬</div>
                  <h5 className="fw-bold mb-3">Live Chat</h5>
                  <p className="text-muted mb-3">Chat with our support team</p>
                  <CustomButton variant="outline" size="sm">
                    Start Chat
                  </CustomButton>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="text-center h-100">
                <Card.Body className="p-4">
                  <div className="fs-1 mb-3">📧</div>
                  <h5 className="fw-bold mb-3">Email Support</h5>
                  <p className="text-muted mb-3">Send us your questions</p>
                  <CustomButton variant="outline" size="sm">
                    support@grado.com
                  </CustomButton>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default FAQ;
