import { ProfileInfo, SkillItem, EducationItem, ProjectItem } from '../types';

export const profileData: ProfileInfo = {
  name: "Vivek Paswan",
  title: "Full Stack Web Developer",
  tagline: "Building scalable, high-performance web applications with modern architectures.",
  bio: [
    "I am a Full-Stack Web Developer driven by a passion for crafting robust digital solutions. With expertise across both client-side and server-side architectures, I specialize in building responsive user interfaces, designing secure databases, and deploying scalable web services.",
    "Currently pursuing my Bachelor of Science in Computer Science at Ananda Mohan College, Kolkata, I combine strong theoretical computer science fundamentals (DSA, DBMS, OOP) with practical full-stack engineering across React, Node.js, TypeScript, and cloud technologies.",
    "I am continuously learning new frameworks and tools to write efficient, maintainable code that delivers real business value and frictionless user experiences."
  ],
  email: "vivekpaswan28975@gmail.com",
  phone: "+91 6207019660",
  location: "3, RCGL Minerva Theater, Kolkata, 700006",
  avatarUrl: "/image.png",
  availableForHire: true,
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/vivek-paswan620",
      icon: "github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vivek-paswan-212935350/",
      icon: "linkedin"
    },
    {
      name: "Twitter / X",
      url: "https://x.com/home",
      icon: "twitter"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/vivekpaswan_620/",
      icon: "instagram"
    },
    {
      name: "Facebook",
      url: "https://facebook.com/home",
      icon: "facebook"
    }
  ],
  stats: [
    { label: "Projects Completed", value: "8+" },
    { label: "Tech Stack Expertise", value: "12+" },
    { label: "BSc CS Student", value: "2024-28" },
    { label: "Code Quality & Uptime", value: "100%" }
  ]
};

export const skillsData: SkillItem[] = [
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    proficiency: 95,
    experience: "Advanced",
    description: "Semantic layouts, accessibility (a11y), responsive structures, SEO optimization."
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    proficiency: 90,
    experience: "Advanced",
    description: "Flexbox, CSS Grid, custom keyframe animations, media queries, mobile-first styling."
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    proficiency: 88,
    experience: "Proficient",
    description: "ES6+, closures, Promises, Async/Await, DOM manipulation, event-driven programming."
  },
  {
    id: "react",
    name: "React.js",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    proficiency: 90,
    experience: "Advanced",
    description: "Custom hooks, component lifecycle, Context API, state machines, Vite toolchains."
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    proficiency: 82,
    experience: "Proficient",
    description: "Static typing, generics, strict interface contracts, type-safe API consumption."
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    proficiency: 92,
    experience: "Advanced",
    description: "Utility-first design, custom themes, dark-mode toggling, micro-interactions."
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    proficiency: 82,
    experience: "Proficient",
    description: "Event-driven runtime, asynchronous I/O, REST endpoints, JWT auth middleware."
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    proficiency: 84,
    experience: "Proficient",
    description: "RESTful API architecture, routing, middleware pipelines, CORS and error handling."
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "database",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    proficiency: 78,
    experience: "Intermediate",
    description: "NoSQL document stores, Mongoose schemas, data aggregation, indexing pipelines."
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    proficiency: 76,
    experience: "Intermediate",
    description: "Relational modeling, ACID transactions, complex joins, indexing, query tuning."
  },
  {
    id: "git",
    name: "Git",
    category: "tools",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    proficiency: 88,
    experience: "Advanced",
    description: "Branching strategies, conflict resolution, rebase workflows, commit hygiene."
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    proficiency: 88,
    experience: "Advanced",
    description: "Repository management, Pull Requests, code reviews, GitHub Actions, Pages deployment."
  },
  {
    id: "python",
    name: "Python / Django",
    category: "backend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    proficiency: 74,
    experience: "Intermediate",
    description: "Object-oriented scripting, Django MVT pattern, ORM, clean backend architecture."
  }
];

export const educationData: EducationItem[] = [
  {
    id: "bsc-cs",
    period: "2024 - 2028",
    degree: "Bachelor Of Science in Computer Science (BSc. CS)",
    institution: "Ananda Mohan College of Kolkata",
    description: "Foundational expertise in core computing, software development, and systems design. Proficient in object-oriented programming (C, C++, Java, Python) and relational databases (SQL, DBMS). Hands-on experience implementing complex Data Structures and Algorithms (DSA), digital logic, and operating systems. Skilled in collaborating on academic projects to solve, debug, and deliver technical solutions.",
    skillsAcquired: [
      "Data Structures & Algorithms",
      "DBMS & SQL",
      "Object-Oriented Programming (C/C++, Java, Python)",
      "Operating Systems & Computer Networks",
      "Software Engineering Principles"
    ]
  },
  {
    id: "isc",
    period: "2022 - 2024",
    degree: "Inter Of Science (I.Sc.)",
    institution: "Inter Science College of Ghaghra",
    description: "I built a strong analytical and quantitative foundation centered around advanced mathematics, physics, and foundational logic. The rigorous curriculum honed my critical thinking, systematic troubleshooting, and scientific inquiry skills, which directly sparked my interest in computing.",
    skillsAcquired: [
      "Advanced Mathematics & Calculus",
      "Physics & Logical Reasoning",
      "Analytical Problem Solving",
      "Scientific Inquiry"
    ]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "ecommerce-store",
    title: "E-Commerce Website",
    summary: "A fully responsive online shopping store built with modern UI design, dynamic product filtering, cart drawer, and interactive checkout simulation.",
    category: "frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "LocalStorage"],
    imageUrl: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    featured: true,
    features: [
      "Instant multi-category filtering and price range sliders",
      "Cart state management backed by client-side storage persistence",
      "Mobile responsive navigation drawer with touch gestures",
      "Interactive checkout modal with form validation"
    ],
    architecture: "Lightweight client-side vanilla JavaScript architecture utilizing modular component functions and LocalStorage sync."
  },
  {
    id: "blogging-platform",
    title: "Blogging Platform (CMS)",
    summary: "A full-featured content management system where users can create, edit, draft, categorize, and publish technical articles with rich markdown support.",
    category: "fullstack",
    tags: ["React.js", "Node.js", "Express", "MongoDB", "JWT Auth"],
    imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    featured: true,
    features: [
      "Secure user authentication using JWT and bcrypt password hashing",
      "Rich markdown preview editor with syntax highlighting",
      "CRUD operations for articles with image upload support",
      "Tags, search bar, and reader comment discussions"
    ],
    architecture: "MERN Stack (MongoDB, Express, React, Node.js) with RESTful API architecture and protected routes."
  },
  {
    id: "social-media-app",
    title: "Social Media Application",
    summary: "Dynamic networking platform featuring secure user authentication, instant feed updates, user connections, likes, comments, and profile customization.",
    category: "fullstack",
    tags: ["React", "Node.js", "PostgreSQL", "Firebase", "MongoDB"],
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    featured: true,
    features: [
      "Real-time feed streaming and notifications",
      "Interactive likes, reposts, and nested thread comments",
      "Profile editing with avatar updates and follow/unfollow graphs",
      "Cloud database synchronization with optimized queries"
    ],
    architecture: "Full-stack React client connected to Node.js backend with PostgreSQL relational data and Firebase storage."
  },
  {
    id: "map-navigator",
    title: "Map Navigator & Route Finder",
    summary: "An interactive geographic navigation tool that calculates the most efficient paths between coordinate locations with real-time waypoint rendering.",
    category: "frontend",
    tags: ["JavaScript", "Leaflet.js", "Google Maps API", "Geolocation"],
    imageUrl: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    features: [
      "Geolocation coordinate lookup and pin placement",
      "Turn-by-turn routing calculations with distance and ETA estimate",
      "Interactive zoom layers and custom map markers",
      "Fast response rendering without heavy page reloads"
    ],
    architecture: "Geospatial vector calculations using Leaflet.js engine integrated with Google Maps Platform APIs."
  },
  {
    id: "expense-tracker",
    title: "Personal Expense Tracker",
    summary: "Financial intelligence application for tracking cashflow, managing budget allocations, and visualizing spend trends through interactive graphs.",
    category: "fullstack",
    tags: ["React", "Python", "Flask", "Chart.js", "Tailwind CSS"],
    imageUrl: "https://images.squarespace-cdn.com/content/v1/62a11265062f0f31b32bd0b5/1668040555326-UWAIASHAC1TMVXHE9QUX/bookkeeping+light.png",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    featured: true,
    features: [
      "Real-time expense categorization and monthly balance calculation",
      "Visual financial breakdown with interactive doughnut and bar charts",
      "Custom monthly budget threshold alerts",
      "CSV report export for monthly bookkeeping"
    ],
    architecture: "React frontend paired with Python Flask API and SQLite/PostgreSQL storage."
  },
  {
    id: "food-delivery-app",
    title: "Food Delivery Application",
    summary: "On-demand food ordering platform providing restaurant catalogs, dynamic cart calculation, and live driver order tracking via GPS simulation.",
    category: "mobile",
    tags: ["React Native", "React.js", "Node.js", "MongoDB", "REST API"],
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    features: [
      "Categorized restaurant menus with search and filter",
      "Customizable meal items with extra add-ons and price recalculation",
      "Live order status tracker (Preparing, Out for Delivery, Delivered)",
      "Secure simulated payment gateway processing"
    ],
    architecture: "Cross-platform mobile-first UI with Node.js and MongoDB backend engine."
  },
  {
    id: "job-portal",
    title: "Job Portal Website",
    summary: "Dual-sided employment recruitment platform where companies post vacancies and job seekers search, filter, and track applications.",
    category: "fullstack",
    tags: ["Django", "Python", "MySQL", "PostgreSQL", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    features: [
      "Role-based access control (Recruiter vs Job Seeker accounts)",
      "Resume attachment upload and applicant pipeline review",
      "Search filters for job type (Full-time, Remote, Internship)",
      "Email notification alerts on application status update"
    ],
    architecture: "Django web framework with relational SQL databases and server-side session management."
  },
  {
    id: "healthcare-dashboard",
    title: "Healthcare Dashboard",
    summary: "Secure patient monitoring and telemedicine portal for logging vitals, scheduling consultations, and accessing digital health records.",
    category: "fullstack",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Data Analytics"],
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://github.com/vivek-paswan620",
    githubUrl: "https://github.com/vivek-paswan620",
    features: [
      "Patient health metrics tracker (Blood pressure, Heart rate, Glucose)",
      "Doctor appointment scheduling calendar with reminders",
      "Prescription history and telemedicine meeting launcher",
      "HIPAA-conscious data schema design with PostgreSQL"
    ],
    architecture: "Secure React admin dashboard powered by Node.js API with encrypted database storage."
  }
];
