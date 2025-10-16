import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Tab, Tabs, ListGroup, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import CustomButton from '../components/Button';

const TutorProfile = () => {
  const { id } = useParams();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  // Comprehensive tutor data
  const tutorsData = {
    1: {
      id: 1,
      name: "Prof. Rajesh Kumar",
      subject: "Aptitude",
      experience: "15 years",
      rating: 4.9,
      studentsCount: 3200,
      pricePerHour: 80,
      availability: "Available",
      qualifications: ["MSc Mathematics", "MBA", "15+ years in competitive exams"],
      bio: "Expert in quantitative aptitude and logical reasoning with 15+ years of experience in competitive exam preparation. Specialized in CAT, GMAT, GRE, Bank PO, and SSC exams.",
      education: [
        "MSc Mathematics - IIT Delhi (2008)",
        "MBA - IIM Ahmedabad (2010)",
        "B.Ed - Delhi University (2006)"
      ],
      specializations: [
        "Quantitative Aptitude",
        "Logical Reasoning",
        "Data Interpretation",
        "Verbal Ability",
        "Competitive Exam Preparation"
      ],
      teachingMethods: [
        "Shortcut techniques and tricks",
        "Mock test analysis",
        "Time management strategies",
        "Previous year paper solving",
        "Personalized study plans"
      ],
      achievements: [
        "Best Aptitude Teacher Award 2023",
        "Mentored 5000+ students for competitive exams",
        "98% success rate in CAT preparation",
        "Published 20 papers on aptitude techniques"
      ],
      languages: ["English", "Hindi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 1 hour",
      image: null,
      initials: "RK",
      courses: [
        { id: 1, name: "Aptitude & Logical Reasoning", students: 3200, rating: 4.9 },
        { id: 2, name: "CAT Preparation", students: 2500, rating: 4.8 },
        { id: 3, name: "Bank PO Preparation", students: 1800, rating: 4.7 }
      ],
      reviews: [
        {
          id: 1,
          studentName: "Amit Sharma",
          rating: 5,
          comment: "Prof. Kumar's teaching methods are exceptional! He made quantitative aptitude so easy to understand. Got 99.5 percentile in CAT!",
          date: "2024-01-15"
        },
        {
          id: 2,
          studentName: "Priya Singh",
          rating: 5,
          comment: "Best aptitude teacher ever! His shortcut techniques saved me so much time during exams. Highly recommended!",
          date: "2024-01-10"
        },
        {
          id: 3,
          studentName: "Rahul Verma",
          rating: 4,
          comment: "Excellent teacher with clear explanations. Helped me improve my logical reasoning skills significantly.",
          date: "2024-01-05"
        }
      ]
    },
    2: {
      id: 2,
      name: "Dr. Priya Sharma",
      subject: "Aptitude",
      experience: "12 years",
      rating: 4.8,
      studentsCount: 2800,
      pricePerHour: 75,
      availability: "Available",
      qualifications: ["PhD Mathematics", "M.Ed", "12+ years teaching"],
      bio: "Specialized in data interpretation and verbal ability with proven track record in competitive exams. Expert in making complex concepts simple.",
      education: [
        "PhD Mathematics - Delhi University (2012)",
        "M.Ed - Jamia Millia Islamia (2010)",
        "MSc Mathematics - Delhi University (2008)"
      ],
      specializations: [
        "Data Interpretation",
        "Verbal Ability",
        "Reading Comprehension",
        "Non-Verbal Reasoning",
        "Competitive Exam Strategies"
      ],
      teachingMethods: [
        "Visual learning techniques",
        "Step-by-step problem solving",
        "Regular practice sessions",
        "Mock test analysis",
        "Individual attention"
      ],
      achievements: [
        "Excellence in Teaching Award 2022",
        "Student Success Rate: 95%",
        "Mentored 3000+ students",
        "Published 15 research papers"
      ],
      languages: ["English", "Hindi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 2 hours",
      image: null,
      initials: "PS",
      courses: [
        { id: 1, name: "Aptitude & Logical Reasoning", students: 2800, rating: 4.8 },
        { id: 2, name: "Data Interpretation Mastery", students: 2000, rating: 4.7 },
        { id: 3, name: "Verbal Ability Enhancement", students: 1500, rating: 4.6 }
      ],
      reviews: [
        {
          id: 4,
          studentName: "Sneha Patel",
          rating: 5,
          comment: "Dr. Sharma's teaching style is amazing! She made data interpretation so much easier. Got selected in SBI PO!",
          date: "2024-01-12"
        },
        {
          id: 5,
          studentName: "Vikram Singh",
          rating: 5,
          comment: "Excellent teacher! Her verbal ability techniques are very effective. Highly recommended!",
          date: "2024-01-08"
        }
      ]
    },
    3: {
      id: 3,
      name: "Dr. Priya Sharma",
      subject: "Chemistry",
      experience: "12 years",
      rating: 4.8,
      studentsCount: 2800,
      pricePerHour: 70,
      availability: "Available",
      qualifications: ["PhD Chemistry", "M.Ed", "12+ years teaching"],
      bio: "Expert in organic and inorganic chemistry with extensive experience in board exam preparation. Specialized in making chemistry concepts crystal clear.",
      education: [
        "PhD Chemistry - IIT Bombay (2012)",
        "M.Ed - Mumbai University (2010)",
        "MSc Chemistry - IIT Bombay (2008)"
      ],
      specializations: [
        "Organic Chemistry",
        "Inorganic Chemistry",
        "Physical Chemistry",
        "Board Exam Preparation",
        "Laboratory Techniques"
      ],
      teachingMethods: [
        "Visual demonstrations",
        "Interactive experiments",
        "Concept mapping",
        "Regular assessments",
        "Doubt clearing sessions"
      ],
      achievements: [
        "Best Chemistry Teacher Award 2023",
        "Student Success Rate: 96%",
        "Mentored 4000+ students",
        "Published 25 research papers"
      ],
      languages: ["English", "Hindi", "Marathi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 2 hours",
      image: null,
      initials: "PS",
      courses: [
        { id: 2, name: "Chemistry Complete", students: 2800, rating: 4.8 },
        { id: 3, name: "Organic Chemistry Mastery", students: 2000, rating: 4.7 },
        { id: 4, name: "Board Exam Preparation", students: 1800, rating: 4.6 }
      ],
      reviews: [
        {
          id: 6,
          studentName: "Anjali Gupta",
          rating: 5,
          comment: "Dr. Sharma is an amazing chemistry teacher! She made organic chemistry so easy to understand. Got 95% in board exams!",
          date: "2024-01-15"
        },
        {
          id: 7,
          studentName: "Rohit Kumar",
          rating: 5,
          comment: "Best chemistry tutor ever! Her teaching methods are excellent and she's very patient with students.",
          date: "2024-01-10"
        }
      ]
    },
    4: {
      id: 4,
      name: "Prof. Amit Verma",
      subject: "Chemistry",
      experience: "10 years",
      rating: 4.7,
      studentsCount: 2100,
      pricePerHour: 65,
      availability: "Available",
      qualifications: ["MSc Chemistry", "B.Ed", "10+ years teaching"],
      bio: "Specialized in physical chemistry and numerical problem solving with excellent student success rate. Expert in making complex calculations simple.",
      education: [
        "MSc Chemistry - Delhi University (2012)",
        "B.Ed - Delhi University (2010)",
        "BSc Chemistry - Delhi University (2008)"
      ],
      specializations: [
        "Physical Chemistry",
        "Numerical Problem Solving",
        "Thermodynamics",
        "Electrochemistry",
        "Chemical Kinetics"
      ],
      teachingMethods: [
        "Step-by-step problem solving",
        "Visual demonstrations",
        "Practice sessions",
        "Regular tests",
        "Individual attention"
      ],
      achievements: [
        "Excellence in Teaching Award 2022",
        "Student Success Rate: 94%",
        "Mentored 2500+ students",
        "Published 12 research papers"
      ],
      languages: ["English", "Hindi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 3 hours",
      image: null,
      initials: "AV",
      courses: [
        { id: 2, name: "Chemistry Complete", students: 2100, rating: 4.7 },
        { id: 3, name: "Physical Chemistry", students: 1500, rating: 4.6 },
        { id: 4, name: "Numerical Chemistry", students: 1200, rating: 4.5 }
      ],
      reviews: [
        {
          id: 8,
          studentName: "Kavya Sharma",
          rating: 5,
          comment: "Prof. Verma's teaching is outstanding! He made physical chemistry calculations so easy. Highly recommended!",
          date: "2024-01-12"
        },
        {
          id: 9,
          studentName: "Arjun Singh",
          rating: 4,
          comment: "Great teacher with clear explanations. Helped me improve my chemistry grades significantly.",
          date: "2024-01-08"
        }
      ]
    },
    5: {
      id: 5,
      name: "Prof. Amit Singh",
      subject: "Computer Science",
      experience: "10 years",
      rating: 4.9,
      studentsCount: 2400,
      pricePerHour: 90,
      availability: "Available",
      qualifications: ["M.Tech CSE", "Ex-Google Engineer", "10+ years industry experience"],
      bio: "Former Google engineer with extensive experience in data structures and algorithms. Expert in coding interview preparation and software development.",
      education: [
        "M.Tech CSE - IIT Delhi (2012)",
        "B.Tech CSE - IIT Delhi (2010)",
        "Certified Google Cloud Professional (2020)"
      ],
      specializations: [
        "Data Structures & Algorithms",
        "System Design",
        "Coding Interviews",
        "Software Development",
        "Machine Learning"
      ],
      teachingMethods: [
        "Live coding sessions",
        "Interactive problem solving",
        "Code review sessions",
        "Mock interviews",
        "Project-based learning"
      ],
      achievements: [
        "Ex-Google Software Engineer",
        "Student Placement Rate: 98%",
        "Mentored 3000+ students",
        "Published 30 technical papers"
      ],
      languages: ["English", "Hindi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 1 hour",
      image: null,
      initials: "AS",
      courses: [
        { id: 3, name: "Data Structures & Algorithms", students: 2400, rating: 4.9 },
        { id: 4, name: "System Design", students: 1800, rating: 4.8 },
        { id: 5, name: "Coding Interview Prep", students: 2000, rating: 4.7 }
      ],
      reviews: [
        {
          id: 10,
          studentName: "Rajesh Kumar",
          rating: 5,
          comment: "Prof. Singh is an amazing teacher! His industry experience really shows in his teaching. Got placed at Microsoft!",
          date: "2024-01-15"
        },
        {
          id: 11,
          studentName: "Priya Patel",
          rating: 5,
          comment: "Best coding teacher ever! His algorithms explanations are crystal clear. Highly recommended!",
          date: "2024-01-10"
        }
      ]
    },
    6: {
      id: 6,
      name: "Dr. Sarah Wilson",
      subject: "Computer Science",
      experience: "8 years",
      rating: 4.8,
      studentsCount: 1800,
      pricePerHour: 85,
      availability: "Available",
      qualifications: ["PhD Computer Science", "M.Tech", "8+ years teaching"],
      bio: "Specialized in algorithm design and analysis with focus on competitive programming and technical interviews. Expert in making complex algorithms understandable.",
      education: [
        "PhD Computer Science - Stanford University (2016)",
        "M.Tech CSE - IIT Bombay (2012)",
        "B.Tech CSE - IIT Bombay (2010)"
      ],
      specializations: [
        "Algorithm Design",
        "Competitive Programming",
        "Data Structures",
        "Complexity Analysis",
        "Technical Interviews"
      ],
      teachingMethods: [
        "Visual algorithm demonstrations",
        "Step-by-step problem solving",
        "Competitive programming practice",
        "Mock interview sessions",
        "Code optimization techniques"
      ],
      achievements: [
        "ACM Programming Contest Winner 2015",
        "Student Success Rate: 95%",
        "Mentored 2000+ students",
        "Published 20 research papers"
      ],
      languages: ["English", "Hindi"],
      timezone: "IST (UTC+5:30)",
      responseTime: "Within 2 hours",
      image: null,
      initials: "SW",
      courses: [
        { id: 3, name: "Data Structures & Algorithms", students: 1800, rating: 4.8 },
        { id: 4, name: "Competitive Programming", students: 1200, rating: 4.7 },
        { id: 5, name: "Algorithm Design", students: 1000, rating: 4.6 }
      ],
      reviews: [
        {
          id: 12,
          studentName: "Vikram Singh",
          rating: 5,
          comment: "Dr. Wilson's teaching is exceptional! She made complex algorithms so easy to understand. Got placed at Amazon!",
          date: "2024-01-12"
        },
        {
          id: 13,
          studentName: "Neha Sharma",
          rating: 5,
          comment: "Amazing teacher! Her competitive programming techniques are very effective. Highly recommended!",
          date: "2024-01-08"
        }
      ]
    }
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const tutorData = tutorsData[id];
      if (tutorData) {
        setTutor(tutorData);
      }
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="tutor-profile-page" style={{ paddingTop: '100px' }}>
        <Container>
          <div className="text-center py-5">
            <div className="spinner-border text-accent" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading tutor profile...</p>
          </div>
        </Container>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="tutor-profile-page" style={{ paddingTop: '100px' }}>
        <Container>
          <Alert variant="danger" className="text-center">
            <h4>Tutor Not Found</h4>
            <p>The tutor profile you're looking for doesn't exist.</p>
            <CustomButton as={Link} to="/courses" variant="primary">
              Browse All Courses
            </CustomButton>
          </Alert>
        </Container>
      </div>
    );
  }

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

  return (
    <div className="tutor-profile-page" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Tutor Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="d-flex align-items-center mb-3">
                <div 
                  className="tutor-avatar-large me-4"
                  style={{
                    width: '120px',
                    height: '120px',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '3rem',
                    fontWeight: 'bold'
                  }}
                >
                  {tutor.image ? (
                    <img 
                      src={tutor.image} 
                      alt={tutor.name}
                      className="rounded-circle"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    getInitials(tutor.name)
                  )}
                </div>
                <div>
                  <h1 className="display-5 fw-bold mb-2">{tutor.name}</h1>
                  <h4 className="text-accent mb-2">{tutor.subject} Expert</h4>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="d-flex align-items-center">
                      <span className="text-warning me-1">★</span>
                      <span className="fw-semibold">{tutor.rating}</span>
                      <span className="text-muted ms-2">({tutor.studentsCount} students)</span>
                    </div>
                    <Badge bg={getAvailabilityColor(tutor.availability)}>
                      {tutor.availability}
                    </Badge>
                  </div>
                  <div className="d-flex align-items-center gap-4">
                    <div>
                      <strong>${tutor.pricePerHour}</strong>
                      <span className="text-muted">/hour</span>
                    </div>
                    <div>
                      <strong>{tutor.experience}</strong>
                      <span className="text-muted"> experience</span>
                    </div>
                    <div>
                      <strong>{tutor.responseTime}</strong>
                      <span className="text-muted"> response time</span>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={4}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="shadow-custom">
                  <Card.Body className="text-center p-4">
                    <h5 className="mb-3">Book a Session</h5>
                    <div className="mb-3">
                      <span className="h4 fw-bold text-accent">${tutor.pricePerHour}</span>
                      <span className="text-muted">/hour</span>
                    </div>
                    <CustomButton
                      variant="primary"
                      size="lg"
                      className="w-100 mb-3 glow-on-hover"
                    >
                      Book Now
                    </CustomButton>
                    <CustomButton
                      variant="outline"
                      className="w-100 mb-3"
                    >
                      Send Message
                    </CustomButton>
                    <div className="mt-3">
                      <small className="text-muted">
                        <i className="fas fa-clock me-1"></i>
                        {tutor.responseTime} response time
                      </small>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>

        {/* Tutor Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            className="mb-4"
          >
            <Tab eventKey="about" title="About">
              <Row className="g-4">
                <Col lg={8}>
                  <Card>
                    <Card.Body>
                      <h4 className="mb-3">About {tutor.name}</h4>
                      <p className="mb-4">{tutor.bio}</p>
                      
                      <h5 className="mb-3">Teaching Methods</h5>
                      <ListGroup variant="flush">
                        {tutor.teachingMethods.map((method, index) => (
                          <ListGroup.Item key={index} className="d-flex align-items-center">
                            <i className="fas fa-check text-success me-3"></i>
                            {method}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
                <Col lg={4}>
                  <Card>
                    <Card.Body>
                      <h5 className="mb-3">Quick Info</h5>
                      <div className="mb-3">
                        <strong>Subject:</strong> {tutor.subject}
                      </div>
                      <div className="mb-3">
                        <strong>Experience:</strong> {tutor.experience}
                      </div>
                      <div className="mb-3">
                        <strong>Languages:</strong> {tutor.languages.join(', ')}
                      </div>
                      <div className="mb-3">
                        <strong>Timezone:</strong> {tutor.timezone}
                      </div>
                      <div className="mb-3">
                        <strong>Response Time:</strong> {tutor.responseTime}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Tab>

            <Tab eventKey="qualifications" title="Qualifications">
              <Row className="g-4">
                <Col lg={6}>
                  <Card>
                    <Card.Body>
                      <h4 className="mb-3">Education</h4>
                      <ListGroup variant="flush">
                        {tutor.education.map((edu, index) => (
                          <ListGroup.Item key={index} className="d-flex align-items-start">
                            <i className="fas fa-graduation-cap text-primary me-3 mt-1"></i>
                            <span>{edu}</span>
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
                <Col lg={6}>
                  <Card>
                    <Card.Body>
                      <h4 className="mb-3">Specializations</h4>
                      <div className="d-flex flex-wrap gap-2">
                        {tutor.specializations.map((spec, index) => (
                          <Badge key={index} bg="primary" className="mb-2">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
                <Col lg={12}>
                  <Card>
                    <Card.Body>
                      <h4 className="mb-3">Achievements</h4>
                      <ListGroup variant="flush">
                        {tutor.achievements.map((achievement, index) => (
                          <ListGroup.Item key={index} className="d-flex align-items-center">
                            <i className="fas fa-trophy text-warning me-3"></i>
                            {achievement}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Tab>

            <Tab eventKey="courses" title="Courses">
              <div>
                <h4 className="mb-4">Courses by {tutor.name}</h4>
                <Row className="g-4">
                  {tutor.courses.map((course, index) => (
                    <Col lg={4} key={course.id}>
                      <Card>
                        <Card.Body>
                          <h5 className="card-title">{course.name}</h5>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted">{course.students} students</span>
                            <div className="d-flex align-items-center">
                              <span className="text-warning me-1">★</span>
                              <span>{course.rating}</span>
                            </div>
                          </div>
                          <CustomButton
                            as={Link}
                            to={`/course/${course.id}`}
                            variant="outline"
                            size="sm"
                            className="w-100"
                          >
                            View Course
                          </CustomButton>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            </Tab>

            <Tab eventKey="reviews" title="Reviews">
              <div>
                <h4 className="mb-4">Student Reviews</h4>
                <Row className="g-4">
                  {tutor.reviews.map((review, index) => (
                    <Col lg={6} key={review.id}>
                      <Card>
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h6 className="mb-1">{review.studentName}</h6>
                              <small className="text-muted">{new Date(review.date).toLocaleDateString()}</small>
                            </div>
                            <div className="d-flex">
                              {[...Array(review.rating)].map((_, i) => (
                                <span key={i} className="text-warning">★</span>
                              ))}
                            </div>
                          </div>
                          <p className="mb-0">"{review.comment}"</p>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            </Tab>
          </Tabs>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-5"
        >
          <Card className="bg-accent text-white">
            <Card.Body className="text-center p-5">
              <h3 className="mb-3">Ready to Start Learning?</h3>
              <p className="lead mb-4">
                Book a session with {tutor.name} and take your {tutor.subject} skills to the next level
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <CustomButton
                  variant="light"
                  size="lg"
                  className="glow-on-hover"
                >
                  Book Session Now
                </CustomButton>
                <CustomButton
                  variant="outline-light"
                  size="lg"
                >
                  Send Message
                </CustomButton>
              </div>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default TutorProfile;
