import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: '',
    mode: '',
    sortBy: 'name'
  });

  // Sample course data with new categories
  const courses = [
    // School Level Courses
    {
      id: 1,
      name: "Mathematics Fundamentals",
      level: "School",
      mode: "Online",
      price: 99,
      description: "Master the basics of mathematics with interactive lessons",
      category: "School",
      duration: "3 months",
      rating: 4.8,
      studentsCount: 1250
    },
    {
      id: 2,
      name: "Physics Fundamentals",
      level: "School",
      mode: "Online / Offline",
      price: 149,
      description: "Build a strong foundation in physics with clear explanations and examples",
      category: "School",
      duration: "5 months",
      rating: 4.7,
      studentsCount: 2200
    },
    {
      id: 3,
      name: "Chemistry Basics",
      level: "School",
      mode: "Online",
      price: 129,
      description: "Learn fundamental chemistry concepts and laboratory techniques",
      category: "School",
      duration: "4 months",
      rating: 4.6,
      studentsCount: 1800
    },
    {
      id: 4,
      name: "English Literature",
      level: "School",
      mode: "Online / Offline",
      price: 89,
      description: "Explore classic and modern literature with in-depth analysis",
      category: "School",
      duration: "3 months",
      rating: 4.5,
      studentsCount: 1450
    },
    {
      id: 5,
      name: "Biology Essentials",
      level: "School",
      mode: "Online",
      price: 119,
      description: "Understand life sciences and biological processes",
      category: "School",
      duration: "4 months",
      rating: 4.7,
      studentsCount: 1600
    },
    
    // Intermediate Level Courses
    {
      id: 6,
      name: "Physics Advanced",
      level: "Intermediate",
      mode: "Offline",
      price: 199,
      description: "Advanced physics concepts for competitive exams",
      category: "Intermediate",
      duration: "6 months",
      rating: 4.9,
      studentsCount: 890
    },
    {
      id: 7,
      name: "Mathematics Advanced",
      level: "Intermediate",
      mode: "Online",
      price: 179,
      description: "Advanced mathematical concepts and problem-solving techniques",
      category: "Intermediate",
      duration: "5 months",
      rating: 4.8,
      studentsCount: 1200
    },
    {
      id: 8,
      name: "Chemistry Advanced",
      level: "Intermediate",
      mode: "Online / Offline",
      price: 189,
      description: "Advanced chemistry concepts and laboratory work",
      category: "Intermediate",
      duration: "6 months",
      rating: 4.7,
      studentsCount: 950
    },
    {
      id: 9,
      name: "Aptitude & Reasoning",
      level: "Intermediate",
      mode: "Online",
      price: 149,
      description: "Comprehensive aptitude training for competitive exams",
      category: "Intermediate",
      duration: "4 months",
      rating: 4.6,
      studentsCount: 2100
    },
    {
      id: 10,
      name: "Computer Programming",
      level: "Intermediate",
      mode: "Online",
      price: 169,
      description: "Learn programming fundamentals and problem-solving",
      category: "Intermediate",
      duration: "5 months",
      rating: 4.8,
      studentsCount: 1800
    },
    
    // Degree Level Courses
    {
      id: 11,
      name: "Computer Science B.Tech",
      level: "Degree",
      mode: "Hybrid",
      price: 399,
      description: "Complete computer science curriculum for engineering",
      category: "Degree",
      duration: "12 months",
      rating: 4.7,
      studentsCount: 2100
    },
    {
      id: 12,
      name: "Calculus I",
      level: "Degree",
      mode: "Online",
      price: 299,
      description: "First course in calculus covering limits, derivatives, and integrals",
      category: "Degree",
      duration: "4 months",
      rating: 4.8,
      studentsCount: 1950
    },
    {
      id: 13,
      name: "Data Structures & Algorithms",
      level: "Degree",
      mode: "Online",
      price: 349,
      description: "Master essential data structures and algorithms for coding interviews",
      category: "Degree",
      duration: "8 months",
      rating: 4.9,
      studentsCount: 1650
    },
    {
      id: 14,
      name: "Engineering Mathematics",
      level: "Degree",
      mode: "Online / Offline",
      price: 279,
      description: "Advanced mathematics for engineering students",
      category: "Degree",
      duration: "6 months",
      rating: 4.6,
      studentsCount: 1400
    },
    {
      id: 15,
      name: "Machine Learning",
      level: "Degree",
      mode: "Online",
      price: 449,
      description: "Introduction to machine learning and artificial intelligence",
      category: "Degree",
      duration: "10 months",
      rating: 4.9,
      studentsCount: 1200
    },
    
    // Skills Level Courses
    {
      id: 16,
      name: "Aptitude & Logical Reasoning",
      level: "Skills",
      mode: "Online / Offline",
      price: 199,
      description: "Prepare for placement tests, bank exams, and competitive assessments",
      category: "Skills",
      duration: "4 months",
      rating: 4.9,
      studentsCount: 2150
    },
    {
      id: 17,
      name: "Communication Skills",
      level: "Skills",
      mode: "Online",
      price: 149,
      description: "Improve your communication and presentation skills",
      category: "Skills",
      duration: "3 months",
      rating: 4.7,
      studentsCount: 1800
    },
    {
      id: 18,
      name: "Digital Marketing",
      level: "Skills",
      mode: "Online",
      price: 229,
      description: "Learn digital marketing strategies and tools",
      category: "Skills",
      duration: "5 months",
      rating: 4.8,
      studentsCount: 1650
    },
    {
      id: 19,
      name: "Web Development",
      level: "Skills",
      mode: "Online",
      price: 279,
      description: "Full-stack web development from beginner to advanced",
      category: "Skills",
      duration: "8 months",
      rating: 4.9,
      studentsCount: 2000
    },
    {
      id: 20,
      name: "Data Analysis",
      level: "Skills",
      mode: "Online / Offline",
      price: 249,
      description: "Learn data analysis and visualization techniques",
      category: "Skills",
      duration: "6 months",
      rating: 4.8,
      studentsCount: 1350
    }
  ];

  const [filteredCourses, setFilteredCourses] = useState(courses);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setFilters(prev => ({ ...prev, category: category.charAt(0).toUpperCase() + category.slice(1) }));
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = [...courses];

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(course => course.category === filters.category);
    }

    // Mode filter
    if (filters.mode) {
      filtered = filtered.filter(course => course.mode === filters.mode);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    setFilteredCourses(filtered);
  }, [filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  return (
    <div className="courses-page" style={{ paddingTop: '100px', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Container className="py-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Our Courses</h1>
          <p className="lead mb-4" style={{ color: 'var(--text-secondary)' }}>Discover comprehensive learning programs designed for your success</p>
        </motion.div>

        {/* Filters - Eduverse Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-5"
        >
          <Row className="g-3">
            <Col md={4}>
              <Form.Group>
                <Form.Label className="fw-semibold" style={{ color: 'var(--text-primary)' }}>Category</Form.Label>
                <Form.Select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  style={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                        <option value="">All</option>
                        <option value="School">School</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Degree">Degree</option>
                        <option value="Skills">Skills</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label className="fw-semibold" style={{ color: 'var(--text-primary)' }}>Mode</Form.Label>
                <Form.Select
                  value={filters.mode}
                  onChange={(e) => handleFilterChange('mode', e.target.value)}
                  style={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <option value="">All Modes</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Hybrid">Online / Offline</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label className="fw-semibold" style={{ color: 'var(--text-primary)' }}>Sort By</Form.Label>
                <Form.Select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  style={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="rating">Rating</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </motion.div>

        {/* Course Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Row className="g-4">
            {filteredCourses.map((course, index) => (
              <Col xl={4} lg={6} md={6} sm={12} key={course.id}>
                <CourseCard course={course} index={index} />
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-5"
          >
            <i className="fas fa-search text-muted mb-3" style={{ fontSize: '3rem' }}></i>
            <h4 className="text-muted">No courses found</h4>
            <p className="text-muted">Try adjusting your filters to find more courses.</p>
          </motion.div>
        )}
      </Container>
    </div>
  );
};

export default Courses;