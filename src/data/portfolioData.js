export const PROFILE = {
  name: "Manoj Kumar",
  role: "MERN Stack Developer",
  tagline:
    "Building maintainable, user-focused full-stack web applications with React, Node.js, Express, and MongoDB.",
  summary:
    "BCA graduate and MERN Stack Trainee with hands-on project experience building responsive web applications using React, JavaScript, and Tailwind CSS. Developing full-stack skills with Node.js, Express.js, MongoDB, and Mongoose, with experience in API integration, CRUD workflows, and authentication concepts. Seeking an entry-level MERN Stack Developer role to build maintainable, user-focused applications.",
  location: "45, MGC 140301 Kharar, Mohali, Punjab",
  phone: "+91 8091468213",
  email: "manojjjj67@gmail.com",
  availability: "Open to Entry-Level MERN Stack Developer Roles",
  languages: ["English", "Hindi"],
  socials: {
    github: "https://github.com/manoj2161",
    linkedin: "https://www.linkedin.com/in/manoj2161/",
    portfolio: "#top",
  },
};

export const SKILLS_DATA = [
  {
    category: "Frontend",
    tag: "CLIENT LAYER",
    description:
      "Component-driven interfaces, client-side routing, and responsive layouts.",
    items: [
      { name: "React.js", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "HTML5 & CSS3", level: "Core" },
      { name: "React Router", level: "Routing" },
    ],
  },
  {
    category: "Backend & Database",
    tag: "SERVER LAYER",
    description:
      "RESTful API design, schema modeling, and full CRUD persistence.",
    items: [
      { name: "Node.js", level: "Runtime" },
      { name: "Express.js", level: "Framework" },
      { name: "MongoDB", level: "NoSQL DB" },
      { name: "Mongoose", level: "ODM" },
      { name: "REST APIs", level: "Architecture" },
      { name: "CRUD Operations", level: "Data Flow" },
    ],
  },
  {
    category: "Tools & Concepts",
    tag: "ENGINEERING WORKFLOW",
    description:
      "Authentication security, state management, and version control.",
    items: [
      { name: "JWT & bcrypt", level: "Auth" },
      { name: "React Hooks & Context API", level: "State" },
      { name: "Axios & API Integration", level: "Networking" },
      { name: "Form Validation", level: "UX / Safety" },
      { name: "Git & GitHub", level: "VCS" },
      { name: "Responsive Design", level: "Mobile-First" },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: "habitly",
    categoryLabel: "MERN Full-Stack",
    title: "Habitly MERN Stack Application",
    subtitle: "Full-Stack Habit Tracking & Consistency Engine",
    status: "In Active Development",
    summary:
      "A full-stack habit-tracking application engineered with secure user registration, password hashing, JWT session protection, habit lifecycle management, and daily progress analytics.",
    problem:
      "Users struggle to maintain daily routines without clear streak visibility and reliable cross-device persistence.",
    architecture: [
      "RESTful Express API with protected middleware verifying JWT tokens per user session.",
      "Password hashing pipeline using bcrypt before persisting user credentials in MongoDB.",
      "Mongoose schemas linking user accounts to habit definitions and completion logs.",
      "Responsive React & Tailwind CSS dashboard for instant habit creation, toggling, and streak tracking.",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
    ],
    githubUrl: "https://github.com",
    liveUrl: "#",
  },
  {
    id: "recipebox",
    categoryLabel: "API & State",
    title: "RecipeBox — Recipe Management",
    subtitle: "API-Driven Culinary Discovery & Smart Shopping List",
    status: "Completed",
    summary:
      "Interactive recipe discovery and personal kitchen organizer featuring real-time search via TheMealDB API, bookmarking workflows, and an automated ingredient shopping list.",
    problem:
      "Home cooks jump between fragmented recipe sites and manual grocery notes when planning meals.",
    architecture: [
      "Asynchronous data fetching with Axios integrated against TheMealDB external REST API.",
      "Multi-view navigation powered by React Router for seamless browsing and detail inspection.",
      "Persistent saved recipes and dynamic shopping-list state synchronized via Local Storage.",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "TheMealDB API",
      "Local Storage",
    ],
    githubUrl: "https://github.com",
    liveUrl: "#",
  },
  {
    id: "event-portal",
    categoryLabel: "Frontend Workflow",
    title: "College Event Registration Portal",
    subtitle: "Campus Event Discovery & Validated Registration Workflow",
    status: "Live Project",
    summary:
      "Centralized campus portal enabling students to browse upcoming college events, manage listings, and complete validated registrations with real-time UI feedback.",
    problem:
      "Manual paper forms and scattered announcements cause duplicate entries and poor visibility into campus events.",
    architecture: [
      "Structured event-listing management with dynamic state updates and category filtering.",
      "Client-side form validation preventing incomplete or malformed student registrations.",
      "Clean React Router flow separating event exploration, listing administration, and registration confirmation.",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "React Router"],
    githubUrl: "https://github.com",
    liveUrl: "#",
  },
  {
    id: "personal-portfolio",
    categoryLabel: "UI Architecture",
    title: "Personal Developer Portfolio",
    subtitle: "Modular Component Architecture & Interactive Showcase",
    status: "Live Project",
    summary:
      "Responsive React portfolio built with reusable, decoupled UI components, custom scroll animations, and dark/light blueprint modes to present engineering work clearly.",
    problem:
      "Standard resume PDFs lack interactive proof of frontend craftsmanship and component organization.",
    architecture: [
      "Decoupled component tree separating data models, scroll-reveal primitives, and interactive modals.",
      "Hardware-accelerated CSS transitions triggered via custom IntersectionObserver hooks.",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "IntersectionObserver",
    ],
    githubUrl: "https://github.com",
    liveUrl: "#top",
  },
];

export const EXPERIENCE_DATA = [
  {
    role: "MERN Stack Trainee",
    organization: "Apnitor Solutions",
    location: "Mohali, Punjab",
    period: "Jul 2026 — Present",
    type: "Industrial Training",
    highlights: [
      "Building practical full-stack application skills across React-based interfaces and Node.js / Express.js backend services.",
      "Developing and testing REST APIs, MongoDB data models, and Mongoose CRUD integrations.",
      "Implementing end-to-end authentication workflows (JWT, bcrypt) and frontend-backend connectivity.",
    ],
  },
];

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Career Point University",
    location: "Hamirpur, Himachal Pradesh",
    period: "2023 — 2026",
    detail:
      "Core foundation in programming, database management systems, web technologies, and software engineering.",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "HPBOSE Government Senior Secondary School",
    location: "Talai, Himachal Pradesh",
    period: "2020",
    detail:
      "Completed higher secondary education under Himachal Pradesh Board of School Education.",
  },
];
