/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Personalized for Mynadevi M — MERN Stack Developer.
 */

export const portfolioData = {
  profile: {
    brandName: "MYNADEVI.DEV",
    fullName: "Mynadevi M",
    tagline: "MERN Stack Developer",
    greeting: "Hi, I'm a Developer.",
    headline: "Building Modern Digital Experiences.",
    intro:
      "MERN Stack Developer passionate about crafting responsive web applications, intuitive user interfaces, and reliable RESTful backends with MongoDB, Express.js, React, and Node.js.",
    location: "Mettur, Tamil Nadu, India",
    availability: "MERN Stack Developer • Open to Opportunities",
    image: "/profile.jpg",
    imageAlt: "Mynadevi M profile portrait",
    workspaceImage:
      "https://images.unsplash.com/photo-1754039985001-ccafee437736?auto=format&fit=crop&w=1200&q=80",
    resumeUrl: "#resume",
    email: "mynadevi2007@gmail.com",
    mobile: "9080152500",
    linkedin: "https://www.linkedin.com/in/mynadevi-m-640799338",
    github: "https://github.com/Myna-431",
    stats: [
      { value: "MERN", label: "Full-Stack Specialization" },
      { value: "8.2 CGPA", label: "Muthayammal Engg. College" },
      { value: "3+", label: "Hackathons & Tech Events" },
      { value: "CRUD & API", label: "Scalable Web Apps" },
    ],
  },

  about: {
    title: "Passionate MERN Stack Developer building clean, user-centric web apps.",
    workspaceImage:
      "https://images.unsplash.com/photo-1754039985001-ccafee437736?auto=format&fit=crop&w=1200&q=80",
    workspaceCaption: "Full-stack JavaScript engineering, clean UI, and continuous learning.",
    paragraphs: [
      "I am Mynadevi M, a dedicated MERN Stack Developer with a strong academic foundation in engineering (8.2 CGPA at Muthayammal Engineering College) and hands-on experience building full-stack web applications using MongoDB, Express.js, React, and Node.js.",
      "I enjoy turning ideas into responsive, scalable, and user-friendly digital products—from designing structured database schemas and RESTful CRUD APIs to crafting interactive frontend interfaces. Participating in hackathons like HackIndia and technical innovation challenges has strengthened my rapid problem-solving, teamwork, and real-world execution skills.",
    ],
    highlights: [
      {
        label: "Core Stack",
        value: "MERN Architecture",
        detail: "End-to-end apps with MongoDB, Express.js, React & Node.js",
      },
      {
        label: "Backend & Data",
        value: "REST APIs & CRUD",
        detail: "Structured schemas, validation, and seamless data flow",
      },
      {
        label: "Problem Solving",
        value: "Hackathon Builder",
        detail: "Rapid prototyping at HackIndia & college innovation events",
      },
      {
        label: "Mindset",
        value: "Continuous Learner",
        detail: "Always refining code quality, UI craft, and modern tooling",
      },
    ],
  },

  skills: [
    {
      category: "Frontend Development",
      accent: "emerald",
      description: "Building responsive, accessible, and interactive user interfaces for modern web apps.",
      items: [
        { name: "React.js", tier: "Core", pulse: 4 },
        { name: "JavaScript (ES6+)", tier: "Core", pulse: 4 },
        { name: "HTML5 & CSS3", tier: "Core", pulse: 4 },
        { name: "Responsive Web Design", tier: "Advanced", pulse: 4 },
        { name: "Tailwind CSS", tier: "Proficient", pulse: 3 },
      ],
    },
    {
      category: "Backend Development",
      accent: "gold",
      description: "Designing server-side logic, RESTful endpoints, and reliable CRUD workflows.",
      items: [
        { name: "Node.js", tier: "Core", pulse: 4 },
        { name: "Express.js", tier: "Core", pulse: 4 },
        { name: "RESTful API Design", tier: "Core", pulse: 4 },
        { name: "CRUD Operations & Validation", tier: "Core", pulse: 4 },
        { name: "JWT Authentication", tier: "Proficient", pulse: 3 },
      ],
    },
    {
      category: "Databases",
      accent: "teal",
      description: "Modeling NoSQL collections, queries, and efficient data persistence layers.",
      items: [
        { name: "MongoDB", tier: "Core", pulse: 4 },
        { name: "Mongoose ODM", tier: "Core", pulse: 4 },
        { name: "MongoDB Atlas", tier: "Advanced", pulse: 3 },
        { name: "SQL Fundamentals", tier: "Proficient", pulse: 3 },
      ],
    },
    {
      category: "Programming Languages",
      accent: "amber",
      description: "Strong fundamentals in web and general-purpose programming languages.",
      items: [
        { name: "JavaScript", tier: "Core", pulse: 4 },
        { name: "HTML / CSS", tier: "Core", pulse: 4 },
        { name: "JSON & Data Modeling", tier: "Advanced", pulse: 4 },
        { name: "Java / Python Basics", tier: "Proficient", pulse: 2 },
      ],
    },
    {
      category: "Development Tools",
      accent: "platinum",
      description: "Version control, API testing, and streamlined MERN development workflows.",
      items: [
        { name: "Git", tier: "Core", pulse: 4 },
        { name: "GitHub", tier: "Core", pulse: 4 },
        { name: "Postman (API Testing)", tier: "Advanced", pulse: 4 },
        { name: "VS Code & npm", tier: "Core", pulse: 4 },
      ],
    },
  ],

  projects: [
    {
      id: "student-management-system",
      title: "Student Management System",
      subtitle: "Full-Stack MERN CRUD Application",
      role: "MERN Stack Developer",
      description:
        "A complete student records management application built with the MERN stack. Supports full Create, Read, Update, and Delete (CRUD) operations, real-time search and filtering, form validation, and persistent MongoDB storage via Express and Node.js REST APIs.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
      liveUrl: "https://github.com/Myna-431",
      githubUrl: "https://github.com/Myna-431",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Student Management System dashboard and data interface",
      metrics: "Full CRUD Operations",
    },
    {
      id: "mern-api-workspace",
      title: "RESTful API & Auth Starter",
      subtitle: "Express, Node.js & MongoDB Backend",
      role: "Backend & API Developer",
      description:
        "Structured backend service featuring modular Express routing, Mongoose schema validation, centralized error handling, and clean API documentation tested with Postman.",
      technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Postman"],
      liveUrl: "https://github.com/Myna-431",
      githubUrl: "https://github.com/Myna-431",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Clean backend JavaScript code in dark editor",
      metrics: "Modular REST API",
    },
  ],

  achievements: [
    {
      role: "IC Solution in Digital Transformation",
      company: "KSR College",
      duration: "Achievement",
      location: "Digital Transformation",
      responsibilities: [
        "Presented an innovative digital transformation solution focused on modernizing workflows and improving user accessibility.",
        "Collaborated on system design, problem framing, and technical demonstration.",
      ],
    },
    {
      role: "Hackathon Participant & Builder",
      company: "Muthayammal Engineering College",
      duration: "Hackathon",
      location: "College Innovation Event",
      responsibilities: [
        "Designed and built a working software prototype under tight time constraints.",
        "Applied full-stack development and creative problem-solving with team members.",
      ],
    },
    {
      role: "HackIndia Hackathon",
      company: "KSR College",
      duration: "Hackathon",
      location: "HackIndia",
      responsibilities: [
        "Competed in HackIndia at KSR College, collaborating on real-world technical challenges.",
        "Gained hands-on experience in rapid ideation, architecture, and live pitching.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering / Technology",
      institution: "Muthayammal Engineering College",
      duration: "Undergraduate",
      grade: "CGPA: 8.2",
      highlights: [
        "Building strong foundations in software engineering, web technologies, database management, and data structures.",
        "Active participant in hackathons and digital transformation technical events.",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSLC — 12th)",
      institution: "GV Higher Secondary School, Masilapalayam, Mettur",
      duration: "Class 12",
      grade: "Score: 456",
      highlights: [
        "Completed higher secondary education with strong analytical and problem-solving performance.",
      ],
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC — 10th)",
      institution: "GV Higher Secondary School, Masilapalayam, Mettur",
      duration: "Class 10",
      grade: "Score: 421",
      highlights: [
        "Completed secondary schooling with a solid academic foundation.",
      ],
    },
  ],
};
