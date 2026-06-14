export const profile = {
  name: 'Arjun Murali',
  firstName: 'Arjun',
  lastName: 'Murali',
  role: 'Software Engineer',
  tagline: 'I build scalable, well-engineered systems.',
  email: 'arjunmurali2016@gmail.com',
  phone: '+91-9072336489',
  location: 'India',
  linkedin: 'https://www.linkedin.com/in/arjun-murali-833a0a1a2/',
  resumeUpdated: '14 June 2026',
  objective:
    'Software engineer with 2.5+ years of full-stack experience building scalable, reliable systems, with growing depth in system design and cloud-native development.',
}

export const stats = [
  { value: '2.5+', label: 'Years Experience' },
  { value: '4+', label: 'Shipped Projects' },
  { value: '10+', label: 'Technologies' },
  { value: '∞', label: 'Curiosity' },
]

export const experience = [
  {
    company: 'Barclays',
    role: 'Software Engineer (BA4)',
    period: 'Aug 2023 – Present',
    location: 'India',
    points: [
      '3 teams in 2.5+ years across customer dashboards, trading-report systems and an agent servicing platform (Java, Spring Boot, React, OpenShift).',
      'COSMON (Customer Digital & Data): built Spring Boot APIs that ingest Excel data, run validations to populate staging tables, and return processed results on demand.',
      'ICE (8 mo.): backend features for an EOD/SOD trade-reporting platform — added Catalogue caching and a Rerun-transaction feature to regenerate prior-day reports; ran UNIX batch jobs and drove cross-team releases.',
      'BCP Agent Desktop: stood up a new OpenShift dev environment and designed a new proxy layer (replacing legacy) for microservice routing, request aggregation, validation and security.',
      'Led the GitLab migration from Bitbucket Stash (70+ components) with pipeline scripts from scratch; shipped releases incl. Credit Balance Refund, KYC, Pay My Balance and Evergreening.',
    ],
  },
]

export const education = [
  {
    school: 'NIT Calicut',
    degree: 'B.Tech in Electronics & Communication Engineering',
    period: 'Grad. May 2023',
    location: 'Calicut, India',
    detail: 'Cum. GPA: 7.81 / 10.0',
  },
  {
    school: 'Nirmala Matha Central School',
    degree: 'AISSCE & AISSE',
    period: 'Grad. May 2018',
    location: 'Thrissur, India',
    detail: 'Class XII: 96.8% · Class X: 95%',
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Java', 'C++', 'Python', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Data',
    items: ['Spring Boot', 'React.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    title: 'DevOps & Tools',
    items: ['OpenShift', 'GitLab CI/CD', 'Jenkins', 'Docker', 'UNIX'],
  },
  {
    title: 'Foundations',
    items: ['Data Structures & Algorithms', 'System Design', 'Problem Solving'],
  },
]

// Flat list for the 3D skill cloud
export const skillCloud = [
  'Java', 'Spring Boot', 'React.js', 'C++', 'JavaScript', 'Python',
  'SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Oracle', 'Docker', 'OpenShift',
  'GitLab CI/CD', 'Jenkins', 'REST APIs', 'UNIX', 'System Design', 'DSA',
]

export const projects = [
  {
    title: 'GreenComparator',
    tag: 'Hackathon',
    stack: ['React', 'Spring Boot', 'Oracle'],
    description:
      'Global Barclays hackathon app that computes a carbon-footprint “green score” for choices and recommends concrete ways to improve it.',
    accent: '#3ddc84',
  },
  {
    title: 'Banking Application',
    tag: 'Backend',
    stack: ['Spring Boot', 'Spring Data JPA', 'MySQL'],
    description:
      'A REST-based banking application supporting core operations: account creation, fetching account details, deposits, withdrawals and account deletion. Built on Spring Boot with Hibernate (JPA) over MySQL, structured around Entity/Repository/Service/Controller layering.',
    accent: '#7c5cff',
  },
  {
    title: 'Uber-Mini for School Children',
    tag: 'Full-Stack',
    stack: ['Spring Boot', 'React', 'PostgreSQL'],
    description:
      'A security-first ride-booking application for school children, with authentication and login for parents to ensure safe travel for their kids to and from school. Secured with role-based access control.',
    accent: '#00e0ff',
  },
  {
    title: 'Tweet Emotion Recognition',
    tag: 'Machine Learning',
    stack: ['Python', 'TensorFlow', 'NLP'],
    description:
      'A deep-learning model that classifies the underlying emotion in a tweet. Built with TensorFlow and Python NLP libraries; covers data preprocessing, tokenization, model training, and evaluation on labeled tweet datasets.',
    accent: '#ff5c8a',
  },
]

export const interests = {
  college: [
    'Programme Committee Member — Ragam (NITC cultural fest)',
    'Member — NITC Mime Team',
  ],
  sports: ['Chess', 'Football', 'Badminton', 'Volleyball', 'Surfing'],
  languages: ['English', 'Hindi', 'Malayalam'],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
]
