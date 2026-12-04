/* =========================================================
   PORTFOLIO DATA: edit this file to update the site.
   ========================================================= */

/* Your profile links (used everywhere on the page). */
const LINKS = {
  github: 'https://github.com/Sai20045',
  linkedin: 'https://www.linkedin.com/in/sai-pradeep-00999a282',
  resume: 'assets/Sai%20Pradeep%20S_resume.pdf',
};

/* ---------------------------------------------------------
   SKILLS (from the résumé)
   icon: any name from ICONS at the bottom of this file
   --------------------------------------------------------- */
const SKILLS = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "terminal",
    items: [
      { name: "Python", icon: "terminal" },
      { name: "JavaScript ES6+", icon: "code" },
      { name: "TypeScript", icon: "fileCode" },
    ],
  },
  {
    id: "web",
    title: "Web Technologies",
    icon: "monitor",
    items: [
      { name: "HTML5", icon: "fileCode" },
      { name: "CSS3", icon: "palette" },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: "database",
    items: [
      { name: "SQL", icon: "database" },
      { name: "MySQL", icon: "database" },
      { name: "PostgreSQL", icon: "database" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    icon: "layers",
    items: [
      { name: "Django", icon: "layers" },
      { name: "React.js", icon: "atom" },
      { name: "Node.js", icon: "server" },
      { name: "Express.js", icon: "server" },
      { name: "Bootstrap", icon: "layout" },
      { name: "Tailwind CSS", icon: "wind" },
    ],
  },
  {
    id: "ai",
    title: "AI & Computer Vision",
    icon: "cpu",
    items: [
      { name: "OpenCV", icon: "eye" },
      { name: "YOLOv8", icon: "scan" },
      { name: "InsightFace / ArcFace", icon: "user" },
      { name: "DeepFace", icon: "smile" },
      { name: "Librosa", icon: "audio" },
      { name: "Flask", icon: "box" },
      { name: "MongoDB", icon: "layers" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "wrench",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Figma", icon: "palette" },
      { name: "Visual Studio", icon: "code" },
      { name: "Antigravity", icon: "sparkles" },
      { name: "Vercel", icon: "triangle" },
    ],
  },
  {
    id: "soft",
    title: "Soft Skills",
    icon: "user",
    wide: true, // spans the full row
    items: [
      { name: "Problem Solving", icon: "zap" },
      { name: "Team Collaboration", icon: "user" },
      { name: "Time Management", icon: "check" },
      { name: "Communication Skills", icon: "send" },
      { name: "Continuous Learning", icon: "sparkles" },
    ],
  },
];

/* ---------------------------------------------------------
   EXPERIENCE (newest first)
   modules:  optional tiles (name, text, icon)
   --------------------------------------------------------- */
const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    company: "Saveyoo Technologies Private Limited",
    period: "Sept 2026 – Dec 2026",
    mode: "Remote",
    summary: "Worked on the development of a **Human Resource Management System (HRMS)**, focusing on building full-stack application functionality, developing interactive user interfaces, implementing backend operations, and managing database interactions.",
    modules: [
      { name: "Employee Management", text: "Employee records and profile management.", icon: "user" },
      { name: "Attendance Management", text: "Employee attendance tracking and management.", icon: "check" },
      { name: "Department Management", text: "Creating and managing departments.", icon: "building" },
      { name: "Designation Management", text: "Managing employee roles and designations.", icon: "idCard" },
      { name: "Leave Management", text: "Leave applications and leave tracking.", icon: "calendar" },
      { name: "Holiday Management", text: "Managing company holidays.", icon: "sparkles" },
      { name: "Payroll Management", text: "Employee payroll management.", icon: "wallet" },
      { name: "Admin Dashboard", text: "Centralized administrative overview and management.", icon: "chart" },
      { name: "HR Dashboard", text: "HR activities and employee management overview.", icon: "chart" },
      { name: "Employee Dashboard", text: "Employee-specific information and activities.", icon: "layout" },
      { name: "Main Dashboard", text: "Overview of HRMS operations and key information.", icon: "monitor" },
    ],
    pointsTitle: "Key responsibilities",
    points: [
      "Developed frontend interfaces and backend functionalities for HRMS modules.",
      "Implemented REST API integration and application workflows.",
      "Worked on database operations and data management.",
      "Developed dashboard components for Admin, HR, and Employees.",
      "Ensured smooth communication between frontend, backend, and database.",
      "Tested application functionalities and resolved development issues.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "Express.js", "SQL / PostgreSQL", "RESTful APIs", "JavaScript"],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Virtusa Consulting Services Pvt. Ltd.",
    period: "Mar 2026 – May 2026",
    mode: "Remote",
    summary: "",
    modules: [],
    pointsTitle: "What I did",
    points: [
      "Developed responsive web applications using Python, JavaScript (ES6+), Django, SQL, HTML5, CSS3, Bootstrap, and React.js.",
      "Built and integrated RESTful APIs for seamless frontend and backend communication.",
      "Worked on database operations, data handling, and responsive UI enhancements.",
      "Assisted in debugging, testing, and improving application functionality and performance.",
      "Collaborated remotely with development teams using Git and Agile development practices.",
    ],
    stack: ["Python", "JavaScript (ES6+)", "Django", "React.js", "HTML5 & CSS3", "Bootstrap", "SQL", "RESTful APIs", "Git", "Agile"],
  },
];

/* ---------------------------------------------------------
   PROJECTS
   image:      screenshot path, e.g. "assets/projects/guardianai.jpg"
               (null shows the highlight tiles instead)
   highlights: shown in place of a screenshot
   caseStudy:  id of a <dialog> in index.html with the full write-up
   code/live:  links; leave "" to hide the button
   Add more projects by copying the object below.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    title: "GuardianAI",
    subtitle: "Unified AI Safety & Recovery System for Mass Gatherings",
    year: "2025",
    summary: "Developed a real-time AI surveillance system for threat detection using computer vision, face recognition, emotion analysis, and audio processing with a web dashboard.",
    points: [
      "Built a full-stack application using Python Flask APIs and React.js for live camera monitoring and alert visualization.",
      "Implemented face recognition using InsightFace and object detection using YOLOv8 for suspicious activity detection.",
      "Developed panic detection using DeepFace emotion analysis and Librosa audio processing.",
      "Designed a local edge-processing system for secure real-time AI inference and faster response.",
    ],
    stack: ["Python", "Flask", "React.js", "Tailwind CSS", "YOLOv8", "ArcFace", "DeepFace", "Librosa", "OpenCV", "MongoDB"],
    badge: "Finalist · Ujjain Mahakumbh Hackathon 2025",
    image: null,
    highlights: [
      { icon: "user", label: "Face recognition" },
      { icon: "scan", label: "Object detection" },
      { icon: "smile", label: "Emotion analysis" },
      { icon: "audio", label: "Audio analysis" },
    ],
    caseStudy: "case-guardian",
    code: LINKS.github,
    live: "",
  },
  {
    title: "Holiday Tour Booking Website",
    subtitle: "Personal Full Stack Development Project",
    year: "",
    badge: "",
    summary: "Designed and developed a responsive Holiday Tour Booking Website that allows users to explore holiday destinations, browse travel packages, and book their preferred tours through an intuitive user interface.\n\nThe project focuses on creating a smooth travel booking experience with organized destination listings, featured tour packages, search functionality, and user authentication pages.",
    features: [
      { name: "Home Page", text: "Attractive landing page with hero section, navigation, and featured destinations.", icon: "home" },
      { name: "Destination Listings", text: "Displayed popular destinations with images, ratings, duration, and pricing.", icon: "mapPin" },
      { name: "Tour Packages", text: "Showcased holiday packages with detailed information and pricing.", icon: "box" },
      { name: "Tour Search", text: "Added destination-based search and travel date selection.", icon: "search" },
      { name: "User Authentication", text: "Designed Login and Registration pages.", icon: "lock" },
      { name: "Booking Interface", text: "Created a booking flow for users to explore and select holiday packages.", icon: "calendar" },
      { name: "About & Contact Pages", text: "Provided website information and contact details.", icon: "mail" },
      { name: "Responsive Design", text: "Optimized layouts for desktop, tablet, and mobile screens.", icon: "monitor" },
    ],
    pointsTitle: "My responsibilities",
    points: [
      "Designed and developed the website UI from scratch.",
      "Structured reusable HTML sections and responsive layouts.",
      "Implemented styling and interactive frontend components.",
      "Organized project files and maintained clean code structure.",
      "Used Git and GitHub for version control and project management.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "Git & GitHub"],
    image: null,
    caseStudy: "",
    code: LINKS.github,
    live: "",
  },
];

/* ---------------------------------------------------------
   ICONS (24×24 stroke paths)
   --------------------------------------------------------- */
const ICONS = {
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  atom: '<circle cx="12" cy="12" r="1.2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  git: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6"/><path d="M18 11c0 4-6 3-9.5 6"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.5-.8 1.5-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a6 6 0 0 0 6-6C22 6 17.5 2 12 2z"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>',
  fileCode: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M10 13l-2 2 2 2M14 13l2 2-2 2"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="10" height="10" rx="1"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  audio: '<path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  triangle: '<path d="M12 3 22 20H2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  arrowRight: '<path d="M5 12h14M13 5l7 7-7 7"/>',
  external: '<path d="M7 17 17 7M8 7h9v9"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  idCard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.2"/><path d="M14 10h4M14 14h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 16v-4M13 16V8M18 16v-6"/>',
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
