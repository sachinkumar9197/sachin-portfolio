/**
 * Centralized portfolio data for Sachin Kumar.
 * Populated with verified details from Sachin Kumar's resume.
 */

export const PERSONAL_INFO = {
  name: 'Sachin Kumar',
  initials: 'SK',
  role: 'Aspiring Full Stack Developer | MERN Stack',
  degree: 'B.Tech – Computer Science & Information Technology',
  batch: '2023–2027',
  cgpa: '6.26',
  phone: '+91-8709991697',
  email: 'sachinkumar9113381925@gmail.com',
  about:
    'Computer Science and Information Technology undergraduate with knowledge of Full Stack Web Development and AI-based application development. Skilled in JavaScript, React.js, Node.js, Express.js, MongoDB, and REST APIs. Developed MERN stack projects integrating AI capabilities using Google Gemini API. Interested in software development opportunities to apply technical skills and solve real-world problems.',
  location: 'Bhopal, Madhya Pradesh',
  softSkills: ['Problem Solving', 'Communication', 'Teamwork', 'Quick Learning', 'Leadership'],
  languages: ['Hindi', 'English'],
};

export const CONTACT_LINKS = {
  email: {
    label: 'Email',
    displayValue: 'sachinkumar9113381925@gmail.com',
    href: 'mailto:sachinkumar9113381925@gmail.com',
    isPlaceholder: false,
    placeholderHint: null,
  },
  phone: {
    label: 'Phone',
    displayValue: '+91-8709991697',
    href: 'tel:+918709991697',
    isPlaceholder: false,
    placeholderHint: null,
  },
  linkedin: {
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/sachin-kumar-178212372',
    href: 'https://www.linkedin.com/in/sachin-kumar-178212372',
    isPlaceholder: false,
    placeholderHint: null,
  },
  github: {
    label: 'GitHub',
    displayValue: 'github.com/sachinkumar9197',
    href: 'https://github.com/sachinkumar9197',
    isPlaceholder: false,
    placeholderHint: null,
  },
};

export const RESUME_CONFIG = {
  fileName: 'Sachin_Kumar_Resume.pdf',
  filePath: '/Sachin_Kumar_Resume.pdf',
  hasPlaceholders: false,
  note: 'Complete one-page resume including verified contact details, B.Tech academics, certifications, skills, and MERN + AI projects.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages for problem solving, DSA, and full-stack application logic.',
    accent: 'cyan',
    skills: [
      { name: 'Java', tag: 'OOP & DSA' },
      { name: 'JavaScript', tag: 'ES6+ & Async' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building responsive, accessible interfaces with modern UI frameworks.',
    accent: 'cyan',
    skills: [
      { name: 'HTML5', tag: 'Semantic Markup' },
      { name: 'CSS3', tag: 'Responsive Layouts' },
      { name: 'React.js', tag: 'Components & Hooks' },
      { name: 'Bootstrap', tag: 'UI Grid & Components' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Designing structured server logic, JWT authentication, and RESTful APIs.',
    accent: 'indigo',
    skills: [
      { name: 'Node.js', tag: 'Server Runtime' },
      { name: 'Express.js', tag: 'Web Framework' },
      { name: 'REST APIs', tag: 'CRUD & Middleware' },
      { name: 'JWT', tag: 'Auth & Security' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    description: 'Modeling NoSQL collections and relational schemas cleanly.',
    accent: 'emerald',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL Document DB' },
      { name: 'MongoDB Atlas', tag: 'Cloud Database' },
      { name: 'MySQL', tag: 'Relational SQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, API testing, and everyday development workflow.',
    accent: 'purple',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Code Hosting' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'VS Code', tag: 'Code Editor' },
    ],
  },
  {
    id: 'ai',
    title: 'AI Technologies',
    description: 'Integrating generative AI workflows into MERN web applications.',
    accent: 'purple',
    skills: [{ name: 'Google Gemini API', tag: 'LLM Integration & Eval' }],
  },
];

export const PROJECTS = [
  {
    id: 'interviewmate-ai',
    title: 'InterviewMate AI',
    tagline: 'AI-Powered Interview Preparation Platform',
    description: 'AI-powered interview preparation platform built with the MERN stack.',
    extendedSummary:
      'Developed an AI-powered interview preparation platform using React.js, Node.js, Express.js, and MongoDB. Integrated Google Gemini API to generate interview questions and evaluate candidate responses with performance feedback.',
    features: [
      'User Authentication',
      'AI Interview Questions',
      'Answer Evaluation',
      'Ideal Answers',
      'Interview Reports',
      'Resume Analysis',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API'],
    accent: 'cyan',
    mockupType: 'interviewmate',
    /** Add direct repository / live deployment URLs when published */
    githubUrl: null,
    liveUrl: 'https://intervievmate-ai.vercel.app',
  },
  {
    id: 'smarthire-portal',
    title: 'SmartHire – AI Career & Job Portal',
    tagline: 'AI-Powered Career and Job Portal',
    description: 'MERN stack job portal connecting students and recruiters.',
    extendedSummary:
      'Built a MERN stack job portal connecting students and recruiters through a centralized platform. Implemented authentication, role-based access, job listings, resume upload functionality, and AI-based resume analysis with ATS scoring.',
    features: [
      'Student and Recruiter Authentication',
      'Role-Based Access Control',
      'Job Listings, Search & Filters',
      'Resume Upload',
      'AI Resume Analysis & ATS Scoring',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'purple',
    mockupType: 'smarthire',
    /** Add direct repository / live deployment URLs when published */
    githubUrl: null,
    liveUrl: 'https://smarthire-frontend-eta.vercel.app',
  },
];

export const EDUCATION_LIST = [
  {
    id: 'btech-csit',
    degree: 'Bachelor of Technology (B.Tech) – Computer Science & Information Technology',
    institution: null,
    period: '2023 – 2027',
    status: 'Pursuing',
    cgpa: '6.26',
    highlights: [
      'Current CGPA: 6.26',
      'Focused on Full Stack Web Development (MERN Stack) and AI-based application development',
      'Applying Data Structures, Algorithms, and REST API architecture in real projects',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'apna-college-mern',
    title: 'MERN Stack Development',
    issuer: 'Apna College',
    year: '2025',
  },
  {
    id: 'sheriyans-dsa',
    title: 'Data Structures and Algorithms',
    issuer: 'Sheriyans Coding School',
    year: null,
  },
];
