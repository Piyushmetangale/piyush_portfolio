// All website text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Piyush Dnyaneshwar Metangale',
  displayName: 'Piyush Metangale',
  title: 'Full Stack Developer | MERN Stack Developer',
  location: 'Nagpur, Maharashtra, India',
  email: 'piyushmetagale@gemail.com', // CHECK THIS before publishing
  phone: '9021728753', // set to '' to hide it from the website
  github: 'https://github.com/Piyushmetangale',
  linkedin: 'https://linkedin.com/in/piyush-metangale',
  photo: '', // put photo.jpg in /public, then write '/photo.jpg'
  resume: '/resume.pdf', // put your resume at public/resume.pdf
  introduction:
    'Hello! I am Piyush Metangale, an Information Technology engineering student passionate about web development and building practical software solutions. I have a background in Computer Science Engineering and experience with frontend and backend development. I enjoy learning new technologies, solving problems and developing user-friendly web applications.',
}

export const education = [
  {
    title: 'B.Tech - Information Technology',
    place: 'Govindrao Wanjari College of Engineering and Technology',
    duration: 'September 2024 - Present',
    location: 'Nagpur, Maharashtra',
    badge: 'Pursuing',
  },
  {
    title: 'Diploma - Computer Science and Engineering',
    place: 'Tulsiramji Gaikwad-Patil College of Engineering and Technology',
    duration: 'September 2022 - June 2024',
    location: 'Nagpur, Maharashtra',
  },
]

export const experience = [
  {
    title: 'MERN Stack Development Intern',
    place: 'PSK Technology',
    duration: '2026 - Present',
    description:
      'Currently gaining practical experience in MERN Stack Development, working on web development concepts, frontend interfaces, backend integration and full-stack application development.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Python Django Intern',
    place: 'Anishree Technology Pvt. Ltd.',
    duration: 'March 2023 - May 2023',
    location: 'Nagpur',
    description:
      'Worked with Python and Django concepts, database-driven applications, Django ORM and backend development.',
    tags: ['Python', 'Django'],
  },
]

export const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'],
  Backend: ['Java', 'Python', 'Django', 'Spring Boot', 'Node.js', 'Express.js'],
  Database: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL'],
  Tools: ['GitHub', 'Postman', 'VS Code', 'Figma'],
}

// Leave github / demo empty to hide that button.
export const projects = [
  {
    name: 'PlaceConnect',
    category: 'Full Stack College Career Portal',
    status: 'Academic Full Stack Project',
    description:
      'A full-stack college student career and placement portal designed to connect students with job opportunities, internships, startup opportunities, seed funding, MNC opportunities and career resources.',
    features: ['Student Registration and Login', 'JWT Authentication', 'Student Dashboard', 'Admin Dashboard', 'Job and Internship Listings', 'Startup and Seed Funding Opportunities', 'Events and Notifications', 'CGPA Calculator', 'Admin CRUD Operations', 'Role-Based Authorization'],
    tech: ['React.js', 'JavaScript', 'Bootstrap', 'Java', 'Spring Boot', 'Spring Security', 'MySQL', 'REST API'],
    github: '',
    demo: '',
  },
  {
    name: 'Mediclaim Insurance Web Application',
    category: 'React.js Project',
    description: 'A React-based insurance management application with customer and policy management functionality.',
    features: ['CRUD Operations', 'Customer Management', 'Insurance Policy Management', 'Responsive Dashboard', 'Claim Forms'],
    tech: ['React.js', 'Vite', 'JavaScript', 'CSS'],
    github: '',
    demo: '',
  },
  {
    name: 'Rapido Database Management System',
    category: 'Database Project',
    description: 'Designed relational and NoSQL database structures for a ride-booking application, including users, drivers, rides, payments and bookings.',
    tech: ['MySQL', 'MongoDB', 'SQL'],
    github: '',
    demo: '',
  },
  {
    name: 'Villa Éscape',
    category: 'Frontend Web Development',
    description: 'Developed a responsive villa booking and showcase website with modern layouts and reusable Bootstrap components.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    github: '',
    demo: 'https://piyushmetangale.github.io/VILLA-SCAPE/',
  },
]

export const certifications = [
  { name: 'Masters in Java - Full Stack', organization: 'IT Vedant Education Pvt. Ltd.', duration: 'April 2026 - November 2026' },
  { name: 'Campus Ambassador', organization: 'TRYST IIT Delhi', duration: 'February 2026 - March 2026' },
]
