# Grado - Professional Education Website

A modern, professional React-based education platform built with Vite, featuring dual themes, smooth animations, and comprehensive course management.

## 🚀 Features

- **Dual Theme System**: Light and dark modes with smooth transitions
- **Responsive Design**: Fully responsive across all devices using Bootstrap 5
- **Modern Animations**: Framer Motion, React-Tilt, and Swiper.js for engaging interactions
- **Comprehensive Course Management**: Browse, filter, and view detailed course information
- **Tutor Profiles**: Detailed tutor profiles with ratings, reviews, and booking options
- **Interactive Forms**: Contact forms with validation and submission handling
- **Professional UI**: Clean, modern design with rust-orange accent colors

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **Styling**: Bootstrap 5 + Custom CSS Variables
- **Animations**: Framer Motion, React-Tilt, Swiper.js
- **Icons**: Font Awesome
- **Fonts**: Inter & Poppins (Google Fonts)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component with theme toggle
│   ├── Footer.jsx          # Footer with links and contact info
│   ├── CourseCard.jsx      # Course display card component
│   ├── TutorCard.jsx       # Tutor profile card component
│   ├── Button.jsx          # Custom button component
│   └── ThemeToggle.jsx     # Dark/light mode toggle
├── pages/
│   ├── Home.jsx            # Landing page with hero and features
│   ├── Courses.jsx         # Course listing with filters
│   ├── CourseDetail.jsx    # Individual course details
│   ├── TutorProfile.jsx   # Individual tutor profiles
│   ├── Contact.jsx         # Contact form and information
│   ├── About.jsx           # About us page with company info
│   └── FAQ.jsx             # Frequently asked questions
├── contexts/
│   └── ThemeContext.jsx   # Theme management context
├── styles/
│   ├── variables.css       # CSS custom properties
│   └── global.css         # Global styles and utilities
├── App.jsx                 # Main app component
├── routes.jsx             # Route definitions
└── main.jsx               # App entry point
```

## 🎨 Design System

### Colors
- **Light Mode**: White background with rust-orange (#C65D21) accents
- **Dark Mode**: Black background with warm orange highlights
- **Typography**: Inter (primary) and Poppins (headings)

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Multiple variants with hover animations
- **Forms**: Bootstrap styling with custom validation
- **Navigation**: Fixed navbar with smooth scrolling

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd grado-education-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages Overview

### Home Page
- Hero section with animated background
- Course categories overview
- Featured courses showcase
- Features section
- Testimonials carousel
- Call-to-action sections

### Courses Page
- Course grid with filtering options
- Search functionality
- Category, mode, and price filters
- Sorting options
- Responsive course cards

### Course Detail Page
- Comprehensive course information
- Syllabus and features tabs
- Tutor information
- Enrollment options
- Related courses

### Tutor Profile Page
- Detailed tutor information
- Qualifications and achievements
- Course offerings
- Student reviews
- Booking options

### Contact Page
- Contact form with validation
- Contact information
- FAQ section
- Quick action buttons

### About Page
- Company mission and vision
- Team member profiles
- Company timeline
- Values and achievements

### FAQ Page
- Categorized frequently asked questions
- Search functionality
- Contact support options

## 🎭 Animations

- **Framer Motion**: Page transitions, scroll animations, hover effects
- **React-Tilt**: 3D tilt effects on cards and images
- **Swiper.js**: Smooth carousels for testimonials and galleries
- **CSS Animations**: Custom hover effects and loading states

## 🌙 Theme System

The app features a comprehensive theme system using CSS custom properties:

- Automatic theme persistence in localStorage
- Smooth transitions between themes
- Consistent color variables across components
- Dark mode optimized for readability

## 📱 Responsive Design

- Mobile-first approach
- Bootstrap 5 grid system
- Custom breakpoints for optimal viewing
- Touch-friendly interface elements
- Optimized images and content

## 🔧 Customization

### Colors
Edit `src/styles/variables.css` to customize the color scheme:

```css
:root {
  --accent-primary: #C65D21; /* Main accent color */
  --bg-primary: #ffffff;    /* Background color */
  /* ... other variables */
}
```

### Fonts
Change fonts in `index.html` and update CSS variables:

```css
--font-primary: 'Your-Font', sans-serif;
--font-secondary: 'Your-Heading-Font', sans-serif;
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on push
3. Custom domain can be configured in Vercel dashboard

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Email: support@grado.com
- Phone: +1 (555) 123-4567
- Live Chat: Available on the website

---

Built with ❤️ by the Grado team
