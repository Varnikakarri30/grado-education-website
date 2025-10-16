import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Tab, Tabs, ListGroup, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import TutorCard from '../components/TutorCard';
import CustomButton from '../components/Button';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Comprehensive course data for all subjects
  const coursesData = {
    1: {
      id: 1,
      name: "Aptitude & Logical Reasoning",
      level: "Competitive Exams",
      mode: "Online / Offline",
      price: 349,
      originalPrice: 449,
      description: "Prepare for placement tests, bank exams, and competitive assessments with comprehensive aptitude training.",
      longDescription: "Master quantitative aptitude, logical reasoning, verbal ability, and data interpretation. This course covers all major competitive exam patterns including CAT, GMAT, GRE, Bank PO, SSC, and more.",
      category: "Aptitude",
      duration: "4 months",
      rating: 4.9,
      studentsCount: 2150,
      difficulty: "Intermediate",
      language: "English",
      prerequisites: "Basic mathematics knowledge",
      instructor: "Prof. Rajesh Kumar",
      lastUpdated: "2024-01-20",
      syllabus: [
        "Quantitative Aptitude Fundamentals",
        "Number System and Arithmetic",
        "Algebra and Geometry",
        "Data Interpretation",
        "Logical Reasoning",
        "Verbal Ability",
        "Non-Verbal Reasoning",
        "Time and Work Problems",
        "Profit and Loss",
        "Percentage and Ratio",
        "Speed, Distance and Time",
        "Permutation and Combination",
        "Probability",
        "Mock Tests and Analysis"
      ],
      features: [
        "Comprehensive study material",
        "Live doubt clearing sessions",
        "Mock test series",
        "Performance analytics",
        "Previous year papers",
        "Shortcut techniques",
        "Time management strategies",
        "Personalized study plan"
      ],
      tutors: [
        {
          id: 1,
          name: "Prof. Rajesh Kumar",
          subject: "Aptitude",
          experience: "15 years",
          rating: 4.9,
          studentsCount: 3200,
          pricePerHour: 80,
          availability: "Available",
          qualifications: ["MSc Mathematics", "MBA", "15+ years in competitive exams"],
          bio: "Expert in quantitative aptitude and logical reasoning with 15+ years of experience in competitive exam preparation.",
          education: ["MSc Mathematics - IIT Delhi (2008)", "MBA - IIM Ahmedabad (2010)", "B.Ed - Delhi University (2006)"],
          specializations: ["Quantitative Aptitude", "Logical Reasoning", "Data Interpretation", "Verbal Ability", "Competitive Exam Preparation"],
          achievements: ["Best Aptitude Teacher Award 2023", "Mentored 5000+ students for competitive exams", "98% success rate in CAT preparation"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 1 hour",
          image: null,
          initials: "RK"
        },
        {
          id: 2,
          name: "Dr. Priya Sharma",
          subject: "Aptitude",
          experience: "12 years",
          rating: 4.8,
          studentsCount: 2800,
          pricePerHour: 75,
          availability: "Available",
          qualifications: ["PhD Mathematics", "M.Ed", "12+ years teaching"],
          bio: "Specialized in data interpretation and verbal ability with proven track record in competitive exams.",
          education: ["PhD Mathematics - Delhi University (2012)", "M.Ed - Jamia Millia Islamia (2010)", "MSc Mathematics - Delhi University (2008)"],
          specializations: ["Data Interpretation", "Verbal Ability", "Reading Comprehension", "Non-Verbal Reasoning", "Competitive Exam Strategies"],
          achievements: ["Excellence in Teaching Award 2022", "Student Success Rate: 95%", "Mentored 3000+ students"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "PS"
        }
      ]
    },
    2: {
      id: 2,
      name: "Chemistry Complete",
      level: "Class 11-12",
      mode: "Online",
      price: 449,
      originalPrice: 599,
      description: "Comprehensive chemistry course covering all topics for high school students.",
      longDescription: "Complete chemistry curriculum for Class 11-12 students covering Physical, Organic, and Inorganic Chemistry. Includes practical sessions, numerical problems, and exam preparation.",
      category: "Chemistry",
      duration: "6 months",
      rating: 4.8,
      studentsCount: 1850,
      difficulty: "Intermediate",
      language: "English",
      prerequisites: "Class 10 science knowledge",
      instructor: "Dr. Priya Sharma",
      lastUpdated: "2024-01-18",
      syllabus: [
        "Atomic Structure and Bonding",
        "Periodic Table and Properties",
        "Chemical Kinetics",
        "Thermodynamics",
        "Electrochemistry",
        "Organic Chemistry Basics",
        "Hydrocarbons",
        "Functional Groups",
        "Biomolecules",
        "Polymers",
        "Chemistry in Everyday Life",
        "Practical Chemistry",
        "Numerical Problems",
        "Board Exam Preparation"
      ],
      features: [
        "Animated video lessons",
        "Interactive simulations",
        "Virtual lab experiments",
        "Practice question bank",
        "Previous year papers",
        "Doubt clearing sessions",
        "Progress tracking",
        "Mobile app access"
      ],
      tutors: [
        {
          id: 3,
          name: "Dr. Priya Sharma",
          subject: "Chemistry",
          experience: "12 years",
          rating: 4.8,
          studentsCount: 2800,
          pricePerHour: 70,
          availability: "Available",
          qualifications: ["PhD Chemistry", "M.Ed", "12+ years teaching"],
          bio: "Expert in organic and inorganic chemistry with extensive experience in board exam preparation.",
          education: ["PhD Chemistry - IIT Bombay (2012)", "M.Ed - Mumbai University (2010)", "MSc Chemistry - IIT Bombay (2008)"],
          specializations: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Board Exam Preparation", "Laboratory Techniques"],
          achievements: ["Best Chemistry Teacher Award 2023", "Student Success Rate: 96%", "Mentored 4000+ students"],
          languages: ["English", "Hindi", "Marathi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "PS"
        },
        {
          id: 4,
          name: "Prof. Amit Verma",
          subject: "Chemistry",
          experience: "10 years",
          rating: 4.7,
          studentsCount: 2100,
          pricePerHour: 65,
          availability: "Available",
          qualifications: ["MSc Chemistry", "B.Ed", "10+ years teaching"],
          bio: "Specialized in physical chemistry and numerical problem solving with excellent student success rate.",
          education: ["MSc Chemistry - Delhi University (2012)", "B.Ed - Delhi University (2010)", "BSc Chemistry - Delhi University (2008)"],
          specializations: ["Physical Chemistry", "Numerical Problem Solving", "Thermodynamics", "Electrochemistry", "Chemical Kinetics"],
          achievements: ["Excellence in Teaching Award 2022", "Student Success Rate: 94%", "Mentored 2500+ students"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 3 hours",
          image: null,
          initials: "AV"
        }
      ]
    },
    3: {
      id: 3,
      name: "Data Structures & Algorithms",
      level: "Engineering",
      mode: "Online",
      price: 599,
      originalPrice: 799,
      description: "Master essential data structures and algorithms for coding interviews.",
      longDescription: "Comprehensive course covering fundamental data structures, algorithms, and problem-solving techniques. Perfect for engineering students and professionals preparing for technical interviews.",
      category: "Computer Science",
      duration: "8 months",
      rating: 4.9,
      studentsCount: 1650,
      difficulty: "Advanced",
      language: "English",
      prerequisites: "Basic programming knowledge",
      instructor: "Prof. Amit Singh",
      lastUpdated: "2024-01-15",
      syllabus: [
        "Arrays and Strings",
        "Linked Lists",
        "Stacks and Queues",
        "Trees and Binary Trees",
        "Graphs and Graph Algorithms",
        "Sorting Algorithms",
        "Searching Algorithms",
        "Dynamic Programming",
        "Greedy Algorithms",
        "Backtracking",
        "Hash Tables",
        "Heaps and Priority Queues",
        "Time and Space Complexity",
        "Coding Interview Preparation"
      ],
      features: [
        "Live coding sessions",
        "Interactive coding challenges",
        "Code review sessions",
        "Mock interviews",
        "Industry projects",
        "GitHub portfolio building",
        "Resume preparation",
        "Job placement assistance"
      ],
      tutors: [
        {
          id: 5,
          name: "Prof. Amit Singh",
          subject: "Computer Science",
          experience: "10 years",
          rating: 4.9,
          studentsCount: 2400,
          pricePerHour: 90,
          availability: "Available",
          qualifications: ["M.Tech CSE", "Ex-Google Engineer", "10+ years industry experience"],
          bio: "Former Google engineer with extensive experience in data structures and algorithms. Expert in coding interview preparation.",
          education: ["M.Tech CSE - IIT Delhi (2012)", "B.Tech CSE - IIT Delhi (2010)", "Certified Google Cloud Professional (2020)"],
          specializations: ["Data Structures & Algorithms", "System Design", "Coding Interviews", "Software Development", "Machine Learning"],
          achievements: ["Ex-Google Software Engineer", "Student Placement Rate: 98%", "Mentored 3000+ students"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 1 hour",
          image: null,
          initials: "AS"
        },
        {
          id: 6,
          name: "Dr. Sarah Wilson",
          subject: "Computer Science",
          experience: "8 years",
          rating: 4.8,
          studentsCount: 1800,
          pricePerHour: 85,
          availability: "Available",
          qualifications: ["PhD Computer Science", "M.Tech", "8+ years teaching"],
          bio: "Specialized in algorithm design and analysis with focus on competitive programming and technical interviews.",
          education: ["PhD Computer Science - Stanford University (2016)", "M.Tech CSE - IIT Bombay (2012)", "B.Tech CSE - IIT Bombay (2010)"],
          specializations: ["Algorithm Design", "Competitive Programming", "Data Structures", "Complexity Analysis", "Technical Interviews"],
          achievements: ["ACM Programming Contest Winner 2015", "Student Success Rate: 95%", "Mentored 2000+ students"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "SW"
        }
      ]
    },
    4: {
      id: 4,
      name: "Physics Fundamentals",
      level: "Class 9-10",
      mode: "Online / Offline",
      price: 299,
      originalPrice: 399,
      description: "Build a strong foundation in physics with clear explanations and examples.",
      longDescription: "Fundamental physics concepts for Class 9-10 students. Covers mechanics, thermodynamics, waves, light, and electricity with practical examples and numerical problems.",
      category: "Physics",
      duration: "5 months",
      rating: 4.7,
      studentsCount: 2200,
      difficulty: "Beginner",
      language: "English",
      prerequisites: "Basic mathematics knowledge",
      instructor: "Dr. Neha Gupta",
      lastUpdated: "2024-01-12",
      syllabus: [
        "Motion and Forces",
        "Work, Energy and Power",
        "Gravitation",
        "Sound and Waves",
        "Light and Optics",
        "Electricity and Magnetism",
        "Heat and Temperature",
        "Simple Machines",
        "Measurement and Units",
        "Practical Physics",
        "Numerical Problems",
        "Board Exam Preparation"
      ],
      features: [
        "Visual demonstrations",
        "Interactive experiments",
        "Step-by-step solutions",
        "Practice worksheets",
        "Video explanations",
        "Doubt clearing sessions",
        "Progress tracking",
        "Certificate of completion"
      ],
      tutors: [
        {
          id: 7,
          name: "Dr. Neha Gupta",
          subject: "Physics",
          experience: "8 years",
          rating: 4.7,
          studentsCount: 1900,
          pricePerHour: 60,
          availability: "Available",
          qualifications: ["MSc Physics", "B.Ed", "8+ years teaching"],
          bio: "Expert in fundamental physics concepts with focus on making complex topics easy to understand for students.",
          education: ["MSc Physics - Delhi University (2014)", "B.Ed - Delhi University (2012)", "BSc Physics - Delhi University (2010)"],
          specializations: ["Mechanics", "Thermodynamics", "Waves & Sound", "Light & Optics", "Electricity & Magnetism"],
          achievements: ["Best Physics Teacher Award 2022", "Student Success Rate: 94%", "Mentored 2000+ students"],
          languages: ["English", "Hindi"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "NG"
        },
        {
          id: 8,
          name: "Prof. Rajesh Patel",
          subject: "Physics",
          experience: "12 years",
          rating: 4.8,
          studentsCount: 2200,
          pricePerHour: 70,
          availability: "Available",
          qualifications: ["PhD Physics", "M.Ed", "12+ years teaching"],
          bio: "Specialized in mechanics and thermodynamics with excellent track record in board exam preparation.",
          education: ["PhD Physics - IIT Bombay (2012)", "M.Ed - Mumbai University (2010)", "MSc Physics - IIT Bombay (2008)"],
          specializations: ["Advanced Mechanics", "Thermodynamics", "Quantum Physics", "Electromagnetism", "Board Exam Preparation"],
          achievements: ["Physics Excellence Award 2023", "Student Success Rate: 96%", "Mentored 3000+ students"],
          languages: ["English", "Hindi", "Gujarati"],
          timezone: "IST (UTC+5:30)",
          responseTime: "Within 1 hour",
          image: null,
          initials: "RP"
        }
      ]
    },
    5: {
      id: 5,
      name: "English Literature",
      level: "Intermediate",
      mode: "Online",
      price: 399,
      originalPrice: 499,
      description: "Explore classic and modern literature with in-depth analysis.",
      longDescription: "Comprehensive English literature course covering poetry, prose, drama, and novels. Includes literary analysis, critical thinking, and creative writing skills.",
      category: "English",
      duration: "6 months",
      rating: 4.6,
      studentsCount: 1450,
      difficulty: "Intermediate",
      language: "English",
      prerequisites: "Basic English proficiency",
      instructor: "Prof. Sarah Williams",
      lastUpdated: "2024-01-10",
      syllabus: [
        "Poetry Analysis",
        "Prose and Short Stories",
        "Drama and Theatre",
        "Novel Studies",
        "Literary Criticism",
        "Creative Writing",
        "Grammar and Composition",
        "Communication Skills",
        "Critical Thinking",
        "Research Methods",
        "Presentation Skills",
        "Academic Writing"
      ],
      features: [
        "Interactive discussions",
        "Writing workshops",
        "Peer review sessions",
        "Literary analysis tools",
        "Creative writing exercises",
        "Presentation practice",
        "Research guidance",
        "Portfolio development"
      ],
      tutors: [
        {
          id: 9,
          name: "Prof. Sarah Williams",
          subject: "English",
          experience: "12 years",
          rating: 4.6,
          studentsCount: 1800,
          pricePerHour: 65,
          availability: "Available",
          qualifications: ["MA English Literature", "PhD", "12+ years teaching"],
          bio: "Expert in English literature and language with focus on creative writing and communication skills.",
          education: ["PhD English Literature - Oxford University (2012)", "MA English - Cambridge University (2010)", "BA English - University of London (2008)"],
          specializations: ["Literature Analysis", "Creative Writing", "Grammar & Composition", "Communication Skills", "Academic Writing"],
          achievements: ["Best English Teacher Award 2023", "Student Success Rate: 93%", "Mentored 2500+ students"],
          languages: ["English", "French", "Spanish"],
          timezone: "GMT (UTC+0)",
          responseTime: "Within 3 hours",
          image: null,
          initials: "SW"
        },
        {
          id: 10,
          name: "Dr. James Brown",
          subject: "English",
          experience: "10 years",
          rating: 4.7,
          studentsCount: 1600,
          pricePerHour: 60,
          availability: "Available",
          qualifications: ["PhD English", "M.Ed", "10+ years teaching"],
          bio: "Specialized in grammar, composition, and literature analysis with excellent student success rate.",
          education: ["PhD English - Harvard University (2014)", "M.Ed - Stanford University (2012)", "MA English - Yale University (2010)"],
          specializations: ["Grammar & Syntax", "Essay Writing", "Poetry Analysis", "Drama Studies", "Language Teaching"],
          achievements: ["Excellence in Teaching Award 2022", "Student Success Rate: 95%", "Mentored 2000+ students"],
          languages: ["English", "German"],
          timezone: "EST (UTC-5)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "JB"
        }
      ]
    },
    6: {
      id: 6,
      name: "Calculus I",
      level: "B.Tech",
      mode: "Online",
      price: 499,
      originalPrice: 649,
      description: "First course in calculus covering limits, derivatives, and integrals.",
      longDescription: "Comprehensive calculus course for engineering students. Covers differential calculus, integral calculus, and their applications in engineering problems.",
      category: "Mathematics",
      duration: "4 months",
      rating: 4.8,
      studentsCount: 1950,
      difficulty: "Advanced",
      language: "English",
      prerequisites: "Pre-calculus knowledge",
      instructor: "Dr. Michael Chen",
      lastUpdated: "2024-01-08",
      syllabus: [
        "Limits and Continuity",
        "Derivatives and Applications",
        "Integration Techniques",
        "Applications of Integrals",
        "Differential Equations",
        "Partial Derivatives",
        "Multiple Integrals",
        "Vector Calculus",
        "Series and Sequences",
        "Taylor Series",
        "Engineering Applications",
        "Problem Solving Strategies"
      ],
      features: [
        "Step-by-step solutions",
        "Engineering applications",
        "Practice problem sets",
        "Video explanations",
        "Interactive graphs",
        "Doubt clearing sessions",
        "Mock tests",
        "Progress tracking"
      ],
      tutors: [
        {
          id: 11,
          name: "Dr. Michael Chen",
          subject: "Mathematics",
          experience: "15 years",
          rating: 4.8,
          studentsCount: 2600,
          pricePerHour: 85,
          availability: "Available",
          qualifications: ["PhD Mathematics", "M.Tech", "15+ years teaching"],
          bio: "Expert in calculus and advanced mathematics with extensive experience in engineering mathematics.",
          education: ["PhD Mathematics - MIT (2009)", "M.Tech - Stanford University (2007)", "B.Tech - UC Berkeley (2005)"],
          specializations: ["Calculus", "Linear Algebra", "Differential Equations", "Statistics", "Engineering Mathematics"],
          achievements: ["Mathematics Excellence Award 2023", "Student Success Rate: 97%", "Mentored 4000+ students"],
          languages: ["English", "Mandarin", "Spanish"],
          timezone: "PST (UTC-8)",
          responseTime: "Within 1 hour",
          image: null,
          initials: "MC"
        },
        {
          id: 12,
          name: "Prof. Lisa Johnson",
          subject: "Mathematics",
          experience: "13 years",
          rating: 4.9,
          studentsCount: 2400,
          pricePerHour: 80,
          availability: "Available",
          qualifications: ["MSc Mathematics", "PhD", "13+ years teaching"],
          bio: "Specialized in differential equations and linear algebra with focus on problem-solving techniques.",
          education: ["PhD Mathematics - Princeton University (2011)", "MSc Mathematics - MIT (2009)", "BSc Mathematics - Harvard University (2007)"],
          specializations: ["Advanced Calculus", "Differential Equations", "Linear Algebra", "Mathematical Analysis", "Problem Solving"],
          achievements: ["Best Mathematics Teacher Award 2022", "Student Success Rate: 96%", "Mentored 3500+ students"],
          languages: ["English", "French"],
          timezone: "EST (UTC-5)",
          responseTime: "Within 2 hours",
          image: null,
          initials: "LJ"
        }
      ]
    }
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const courseData = coursesData[id];
      if (courseData) {
        setCourse(courseData);
      }
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="course-detail-page" style={{ paddingTop: '100px' }}>
        <Container>
          <div className="text-center py-5">
            <div className="spinner-border text-accent" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading course details...</p>
          </div>
        </Container>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="course-detail-page" style={{ paddingTop: '100px' }}>
        <Container>
          <Alert variant="danger" className="text-center">
            <h4>Course Not Found</h4>
            <p>The course you're looking for doesn't exist.</p>
            <CustomButton as={Link} to="/courses" variant="primary">
              Browse All Courses
            </CustomButton>
          </Alert>
        </Container>
      </div>
    );
  }

  const discountPercentage = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  return (
    <div className="course-detail-page" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Course Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="mb-3">
                <Badge bg="primary" className="me-2">{course.level}</Badge>
                <Badge bg="success" className="me-2">{course.mode}</Badge>
                <Badge bg="warning" className="me-2">{course.difficulty}</Badge>
                <Badge bg="info">{course.category}</Badge>
              </div>
              <h1 className="display-5 fw-bold mb-3">{course.name}</h1>
              <p className="lead text-muted mb-4">{course.description}</p>
              
              <div className="d-flex align-items-center gap-4 mb-4">
                <div className="d-flex align-items-center">
                  <i className="fas fa-star text-warning me-1"></i>
                  <span className="fw-semibold">{course.rating}</span>
                  <span className="text-muted ms-2">({course.studentsCount} students)</span>
                </div>
                <div className="text-muted">
                  <i className="fas fa-clock me-1"></i>
                  {course.duration}
                </div>
                <div className="text-muted">
                  <i className="fas fa-globe me-1"></i>
                  {course.language}
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div>
                  <span className="h3 fw-bold text-accent">${course.price}</span>
                  {course.originalPrice && (
                    <>
                      <span className="text-muted text-decoration-line-through ms-2">${course.originalPrice}</span>
                      <Badge bg="danger" className="ms-2">{discountPercentage}% OFF</Badge>
                    </>
                  )}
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
                    <div 
                      className="course-image mb-3"
                      style={{
                        height: '200px',
                        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                        borderRadius: 'var(--radius-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '4rem',
                        color: 'white'
                      }}
                    >
                      <i className={`fas ${
                        course.category === 'Aptitude' ? 'fa-brain' :
                        course.category === 'Chemistry' ? 'fa-flask' :
                        course.category === 'Computer Science' ? 'fa-code' :
                        course.category === 'Physics' ? 'fa-atom' :
                        course.category === 'English' ? 'fa-book-open' :
                        course.category === 'Mathematics' ? 'fa-calculator' :
                        'fa-graduation-cap'
                      }`}></i>
                    </div>
                    <CustomButton
                      variant="primary"
                      size="lg"
                      className="w-100 mb-3 glow-on-hover"
                    >
                      Enroll Now
                    </CustomButton>
                    <CustomButton
                      variant="outline"
                      className="w-100"
                    >
                      Add to Wishlist
                    </CustomButton>
                    <div className="mt-3">
                      <small className="text-muted">
                        <i className="fas fa-shield-alt me-1"></i>
                        30-day money-back guarantee
                      </small>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>

        {/* Course Tabs */}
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
            <Tab eventKey="overview" title="Overview">
        <Row className="g-4">
          <Col xl={8} lg={12}>
                  <Card>
                    <Card.Body>
                      <h4 className="mb-3">About This Course</h4>
                      <p className="mb-4">{course.longDescription}</p>
                      
                      <h5 className="mb-3">What You'll Learn</h5>
                      <ListGroup variant="flush">
                        {course.syllabus.map((item, index) => (
                          <ListGroup.Item key={index} className="d-flex align-items-center">
                            <i className="fas fa-check text-success me-3"></i>
                            {item}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xl={4} lg={12}>
                  <Card>
                    <Card.Body>
                      <h5 className="mb-3">Course Details</h5>
                      <div className="mb-3">
                        <strong>Duration:</strong> {course.duration}
                      </div>
                      <div className="mb-3">
                        <strong>Difficulty:</strong> {course.difficulty}
                      </div>
                      <div className="mb-3">
                        <strong>Language:</strong> {course.language}
                      </div>
                      <div className="mb-3">
                        <strong>Prerequisites:</strong> {course.prerequisites}
                      </div>
                      <div className="mb-3">
                        <strong>Last Updated:</strong> {new Date(course.lastUpdated).toLocaleDateString()}
                      </div>
                      <div className="mb-3">
                        <strong>Instructor:</strong> {course.instructor}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Tab>

            <Tab eventKey="syllabus" title="Syllabus">
              <Card>
                <Card.Body>
                  <h4 className="mb-4">Course Syllabus</h4>
                  <div className="row">
                    {course.syllabus.map((item, index) => (
                      <div key={index} className="col-md-6 mb-3">
                        <div className="d-flex align-items-center p-3 border rounded">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '30px', height: '30px', fontSize: '0.8rem' }}>
                            {index + 1}
                          </div>
                          <span>{item}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Tab>

            <Tab eventKey="features" title="Features">
              <Card>
                <Card.Body>
                  <h4 className="mb-4">Course Features</h4>
                  <div className="row">
                    {course.features.map((feature, index) => (
                      <div key={index} className="col-md-6 mb-3">
                        <div className="d-flex align-items-center">
                          <i className="fas fa-check-circle text-success me-3"></i>
                          <span>{feature}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Tab>

            <Tab eventKey="tutors" title="Tutors">
              <div>
                <h4 className="mb-4">Meet Your Instructors</h4>
                <Row className="g-4">
                  {course.tutors.map((tutor, index) => (
                    <Col lg={6} key={tutor.id}>
                      <TutorCard tutor={tutor} index={index} />
                    </Col>
                  ))}
                </Row>
              </div>
            </Tab>
          </Tabs>
        </motion.div>

        {/* Related Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-5"
        >
          <h4 className="mb-4">Related Courses</h4>
          <Row className="g-4">
            {Object.values(coursesData)
              .filter(c => c.id !== course.id && c.category === course.category)
              .slice(0, 3)
              .map((relatedCourse) => (
                <Col lg={4} key={relatedCourse.id}>
                  <Card className="h-100">
                    <Card.Body className="text-center">
                      <div 
                        className="mb-3"
                        style={{
                          height: '60px',
                          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                          borderRadius: 'var(--radius-md)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '2rem',
                          color: 'white'
                        }}
                      >
                        <i className={`fas ${
                          relatedCourse.category === 'Aptitude' ? 'fa-brain' :
                          relatedCourse.category === 'Chemistry' ? 'fa-flask' :
                          relatedCourse.category === 'Computer Science' ? 'fa-code' :
                          relatedCourse.category === 'Physics' ? 'fa-atom' :
                          relatedCourse.category === 'English' ? 'fa-book-open' :
                          relatedCourse.category === 'Mathematics' ? 'fa-calculator' :
                          'fa-graduation-cap'
                        }`}></i>
                      </div>
                      <h5>{relatedCourse.name}</h5>
                      <p className="text-muted">{relatedCourse.description}</p>
                      <div className="mb-3">
                        <span className="h5 text-accent">${relatedCourse.price}</span>
                        {relatedCourse.originalPrice && (
                          <span className="text-muted text-decoration-line-through ms-2">${relatedCourse.originalPrice}</span>
                        )}
                      </div>
                      <CustomButton 
                        as={Link} 
                        to={`/course/${relatedCourse.id}`} 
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
        </motion.div>
      </Container>
    </div>
  );
};

export default CourseDetail;
