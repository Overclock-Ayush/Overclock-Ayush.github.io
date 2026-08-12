// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH
// Every piece of personal / resume content on the site is pulled from here.
// Update your details by editing this file only — no need to touch any
// component or section markup.
// ---------------------------------------------------------------------------

export const personal = {
  name: 'Ayush Sahu',
  firstName: 'Ayush',
  headline: 'Software Engineer · Java · Full-Stack (MERN) · DSA',
  tagline: 'Building reliable, well-engineered software — from Apex triggers to full-stack apps.',
  location: '', // Not specified on resume
  email: 'ayush.works007@gmail.com',
  phone: '+91 73887 26270',
  resumeFile: '/resume/Ayush_Sahu_Resume.pdf',
  resumeFileName: 'Ayush_Sahu_Resume.pdf',
  photo: {
    jpg: '/profile/profile.jpg',
    webp: '/profile/profile.webp',
  },
  summary:
    'MCA graduate with hands-on experience in Java and full-stack development using React.js, Node.js, Express.js, MongoDB, SQL, and REST APIs. Strong foundation in DSA, OOP, DBMS, and software engineering — with a Top 0.5% global ranking in TCS CodeVita. Currently seeking Software Engineering and Full-Stack Development opportunities.',
  socials: {
    linkedin: 'https://linkedin.com/in/ayush-sahu-800260172',
    github: 'https://github.com/Overclock-Ayush',
    leetcode: 'https://leetcode.com/u/TOd9xg6Mq3/',
    email: 'mailto:ayush.works007@gmail.com',
  },
};

export const skillGroups = [
  {
    id: 'languages',
    label: 'Programming Languages',
    comment: '// core languages',
    skills: ['Java', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'web',
    label: 'Web Development',
    comment: '// frontend + backend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'salesforce',
    label: 'Salesforce Platform',
    comment: '// enterprise platform dev',
    skills: ['Apex (Triggers & Classes)', 'SOQL', 'Lightning Web Components (LWC)', 'Flow', 'Process Builder'],
  },
  {
    id: 'databases',
    label: 'Databases',
    comment: '// data & persistence',
    skills: ['MongoDB', 'SQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    comment: '// ship & operate',
    skills: ['AWS (Certified)', 'Oracle Cloud Infrastructure', 'CI/CD Pipelines', 'Render', 'Linux', 'Git', 'GitHub', 'Agile', 'SDLC'],
  },
  {
    id: 'cs-core',
    label: 'Core Computer Science',
    comment: '// fundamentals',
    skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'],
  },
  {
    id: 'additional',
    label: 'Additional Skills',
    comment: '// day-to-day craft',
    skills: ['RESTful APIs', 'Version Control (Git/GitHub)', 'Debugging', 'Testing', 'Problem Solving'],
  },
];

export const experience = [
  {
    id: 'smartbridge',
    role: 'Salesforce Developer Intern',
    org: 'SmartBridge (Salesforce Partner Network)',
    duration: 'May 2025 — Jul 2025',
    featured: true,
    tech: ['Apex', 'SOQL', 'LWC', 'JavaScript', 'Salesforce Flow', 'Git'],
    points: [
      'Engineered backend application logic using Apex Triggers and Classes (OOP), automating core business workflows and reducing manual processing by ~30%; integrated REST API automation and data pipelines via Salesforce Flow across 2+ business units.',
      'Implemented authentication and authorization via Role-Based Access Control (RBAC) and permission sets, debugging 15+ backend defects to improve system reliability and data integrity.',
      'Built 5+ Lightning Web Components (LWC) with JavaScript and Apex controllers following Agile sprints, managing source code with Git to deliver production-quality UI enhancements.',
    ],
  },
  {
    id: 'satish-arora',
    role: 'Audit Assistant',
    org: 'Satish Arora & Co.',
    duration: 'Aug 2017 — Sep 2017',
    featured: false,
    tech: [],
    points: [
      'Audited 20+ financial statements and executed risk assessments for 10+ clients with strong analytical thinking and attention to detail.',
      'Streamlined documentation workflows as part of a collaborative team, cutting reporting turnaround by 15%.',
    ],
  },
];

export const projects = [
  {
    id: 'typechamp',
    name: 'TypeChamp',
    date: 'Mar 2026',
    tagline: 'Real-time keystroke processing engine with sub-100ms input latency.',
    description:
      'A real-time full-stack application built around an optimized React.js state pipeline and an event-driven Node.js backend, engineered for extremely low input latency.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    tags: ['Real-Time', 'Full Stack', 'Performance Optimization'],
    points: [
      'Engineered a real-time keystroke processing engine with under-100ms input latency using optimized React.js state management, debouncing, and an event-driven Node.js backend.',
      'Delivered the full application lifecycle following SDLC and Agile methodology in a 3-member team, enforcing Git/GitHub version control with feature branching and structured release management.',
    ],
    stack: { frontend: 'React.js', backend: 'Node.js + Express.js', database: 'MongoDB' },
    github: 'https://github.com/Overclock-Ayush',
    demo: null,
    featured: true,
  },
  {
    id: 'medbridge',
    name: 'MedBridge',
    date: 'Jun 2025',
    tagline: 'Full-stack medicine donation platform built backend-first in a 48-hour hackathon.',
    description:
      'A scalable full-stack platform connecting medicine donors and recipients, with a secure, well-indexed REST API layer built for speed and correctness under a hard hackathon deadline.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Git/GitHub'],
    tags: ['Full Stack', 'Backend Lead', '48-Hour Hackathon'],
    points: [
      'Architected a scalable full-stack medicine donation platform for 50+ users; built 10+ RESTful API endpoints achieving sub-200ms response times with JWT authentication and role-based access control.',
      'Optimized MongoDB database design through strategic indexing and query optimization, cutting query execution time by ~40%; applied SDLC and Agile practices in a 3-member team with structured Git/GitHub branching.',
    ],
    stack: { frontend: 'Server-rendered UI', backend: 'Node.js + Express.js (JWT auth)', database: 'MongoDB' },
    github: 'https://github.com/Overclock-Ayush',
    demo: null,
    featured: true,
  },
  {
    id: 'forex-converter',
    name: 'Forex Currency Converter',
    date: 'Dec 2025',
    tagline: 'Production-deployed currency converter spanning 150+ live currency pairs.',
    description:
      'A real-time full-stack currency conversion app integrating a live REST API, with a persistent MongoDB Atlas schema and a responsive, mobile-first UI shipped to production on Render.',
    tech: ['Node.js', 'Express.js', 'MongoDB Atlas', 'EJS'],
    tags: ['Production-Deployed', 'API Integration'],
    points: [
      'Engineered a real-time full-stack currency conversion app integrating the Frankfurter REST API across 150+ live currency pairs, with a MongoDB Atlas schema persisting 500+ records via Mongoose ORM.',
      'Deployed a production-ready build on Render with secure environment variable management and a responsive, mobile-first UI ensuring cross-device compatibility.',
    ],
    stack: { frontend: 'EJS templates', backend: 'Node.js + Express.js', database: 'MongoDB Atlas (Mongoose)' },
    github: 'https://github.com/Overclock-Ayush',
    demo: null,
    featured: false,
  },
];

export const education = [
  {
    id: 'ditu',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'DIT University',
    duration: '2024 — 2026',
    detail: 'CGPA: 8.80',
    current: true,
  },
  {
    id: 'lu',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Lucknow University',
    duration: '2017 — 2020',
    detail: '',
    current: false,
  },
  {
    id: 'cathedral',
    degree: 'CBSE Class XII',
    institution: 'Cathedral Sr. Sec. School',
    duration: '2017',
    detail: '',
    current: false,
  },
];

export const certifications = [
  {
    id: 'oracle-data',
    name: 'Oracle Data Platform Foundations Associate',
    issuer: 'Oracle University',
    date: 'Jul 2026',
  },
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Sep 2025',
  },
  {
    id: 'aws-genai',
    name: 'AWS Generative AI — Art of the Possible',
    issuer: 'Amazon Web Services',
    date: 'Sep 2025',
  },
  {
    id: 'udemy-dsa',
    name: 'Data Structures & Algorithms: Level-Up for Coding Interviews',
    issuer: 'Udemy',
    date: 'Jun 2025',
  },
  {
    id: 'ibm-ds',
    name: 'IBM Data Science Professional Certificate',
    issuer: 'Coursera',
    date: 'Apr 2021',
  },
];

export const achievements = [
  {
    id: 'tcs-codevita',
    label: 'TCS CodeVita — Season 13',
    date: 'May 2026',
    stat: 'Top 0.5%',
    statLabel: 'Global Rank 1,287 of 200,000+ participants',
    description:
      'Placed in the top 0.5% among 200,000+ participants globally, demonstrating elite algorithmic problem-solving and competitive programming proficiency.',
  },
];

export const leadership = [
  {
    id: 'gdsc',
    org: 'Google Developer Student Club (GDSC DITU)',
    role: 'Member',
    duration: 'Oct 2024 — Present',
    points: [
      'Collaborated with a 52-member team to drive technical innovation on campus, contributing to web development projects and workshops that strengthened peer technical skills.',
    ],
  },
];

export const codingProfiles = [
  {
    id: 'github',
    platform: 'GitHub',
    description: 'Source code for projects — feature branches, structured commits, and full build history.',
    url: personal.socials.github,
    cta: 'View GitHub',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    description: 'Ongoing DSA practice and algorithmic problem-solving, the same discipline behind the CodeVita result.',
    url: personal.socials.leetcode,
    cta: 'View LeetCode',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    description: 'Professional background, experience history, and a direct way to connect.',
    url: personal.socials.linkedin,
    cta: 'View LinkedIn',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
