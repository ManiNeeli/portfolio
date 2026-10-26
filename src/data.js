// All the words and numbers on the site live here. Edit this file to change content.

export const profile = {
  name: 'Neeli Maniraj', // full name (header, footer, page title)
  first: 'Neeli',          // small line above the big name
  display: 'Maniraj',      // the big name in the hero
  email: 'neelimaniraj2006@gmail.com',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/ManiNeeli',
  leetcode: 'https://leetcode.com/u/mani2207/',
  linkedin: 'https://www.linkedin.com/in/manirajneeli/',
  resume: '/ManiRaj_Resume.pdf',
};

export const nav = [
  ['projects', 'Projects'],
  ['learning', 'Learning'],
  ['stack', 'Stack'],
  ['dsa', 'DSA'],
  ['education', 'Education'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export const layers = [
  ['Client', ['React.js', 'Next.js', 'TypeScript', 'Radix UI']],
  ['API', ['Node.js', 'Express.js', 'REST', 'JWT', 'RBAC']],
  ['AI', ['Gemini API', 'Genkit', 'Zod schemas']],
  ['Data', ['MongoDB', 'MySQL', 'Oracle SQL', 'Firestore']],
];

export const stats = [
  ['Full-stack projects', 3],
  ['REST endpoints', 28],
  ['Gemini-powered functions and flows', 6],
  ['Reusable React components', 42],
  ['Mongoose data models', 10],
  ['Certifications', 4],
];

export const projects = [
  {
    id: 'yatrasaarthi',
    kicker: 'Frontend · AI',
    name: 'YatraSaarthi',
    sub: 'AI-powered voice-first travel assistant',
    idea: 'A travel booking app where you speak your request instead of filling in long forms. It also checks payment links to help you avoid scam links.',
    made: [
      'A voice-based travel booking app made with React, TypeScript and the Gemini AI API.',
      'You can speak in English, Hindi or Telugu. The app picks out the from-place, to-place, date, travel mode and class for you.',
      '4 reusable React components: booking form, voice input, passenger selector and calendar picker. They cover buses, trains, flights and shared cars.',
      'A link checker that uses AI to tell you if a booking link looks safe before you pay.',
    ],
    learned: 'How to ask an AI model for its answer in a fixed JSON format, so the app can use the answer directly to fill the booking.',
    flows: [
      { label: 'Booking path', nodes: [['Voice input', 'Web Speech API'], ['AI reads it', 'Gemini, JSON format'], ['Booking form', 'React components']] },
      { label: 'Safety path', nodes: [['Booking URL', 'Before payment'], ['Link check', 'Gemini AI'], ['Result', 'Safe or not']] },
    ],
    specs: [['Gemini functions', 3], ['Languages', 3], ['React components', 4]],
    stack: ['React.js', 'TypeScript', 'Gemini API'],
    repo: 'https://github.com/ManiNeeli/Yaatrasaarthi',
    demo: true,
  },
  {
    id: 'tourplz',
    kicker: 'Full-stack · AI',
    name: 'TourPlz',
    sub: 'AI-powered travel planning platform',
    idea: 'A trip planner. You enter a place, how many days you have and what you like, and it makes a day-by-day plan.',
    made: [
      'A travel planning website made with Next.js, React, TypeScript, Genkit and Gemini. It has 14 pages (routes).',
      '3 AI features: trip planning, destination info and cost estimates.',
      '38 reusable React and Radix UI components for destinations, flights, hotels, restaurants and transport, all in one dashboard.',
      "Login with Firebase Authentication, so each user's data is saved separately.",
    ],
    learned: 'How to use Zod to check AI answers, so places, activities and costs always come back in the same format.',
    flows: [
      { label: 'Request path', nodes: [['Routes', 'Next.js, 14 routes'], ['AI flows', 'Genkit + Gemini'], ['Check', 'Zod schemas'], ['Login + save', 'Firebase']] },
    ],
    specs: [['App routes', 14], ['Genkit AI flows', 3], ['UI components', 38]],
    stack: ['Next.js', 'TypeScript', 'Genkit', 'Firebase'],
    repo: 'https://github.com/ManiNeeli/TourPlz',
  },
  {
    id: 'payroll',
    kicker: 'Backend · MERN',
    name: 'Employee Management & Payroll System',
    sub: 'Full-stack MERN application',
    idea: 'A web app for a company to manage employees: attendance, leave and salary. Admin, HR and Employee users each see their own screens.',
    made: [
      'A full-stack app made with React, Node.js, Express.js and MongoDB. It has 28 API endpoints in 6 modules and 10 database models.',
      'Login with JWT and role-based access, so each role only sees its own 14 screens.',
      'Attendance and leave: employees check in and out, working hours are calculated, and HR approves leave.',
      'Salary calculation for PF, ESI, professional tax and TDS under the old and new Indian tax regimes, with downloadable PDF payslips (jsPDF) and an admin audit log.',
    ],
    learned: 'How login, roles and permissions work together in a full-stack app, and how to turn real rules like tax slabs into code.',
    flows: [
      { label: 'Request path', nodes: [['Screens', 'React, 14 role screens'], ['API', 'Express, 28 endpoints'], ['Auth', 'JWT + RBAC'], ['Data', 'MongoDB, 10 models']] },
      { label: 'Payroll path', nodes: [['Attendance', 'Check-in, leave, HR approval'], ['Payroll engine', 'PF, ESI, PT, TDS'], ['Payslip', 'PDF with jsPDF']] },
    ],
    specs: [['REST endpoints', 28], ['Modules', 6], ['Models', 10], ['Role screens', 14]],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    repo: 'https://github.com/ManiNeeli/Payroll_System',
  },
];

// Illustrative example for the YatraSaarthi demo. Not real user data.
export const extractDemo = {
  en: { label: 'English', said: '“Train ticket from Hyderabad to Vijayawada tomorrow, sleeper class.”' },
  hi: { label: 'Hindi', said: '“कल हैदराबाद से विजयवाड़ा की ट्रेन टिकट, स्लीपर क्लास।”' },
  te: { label: 'Telugu', said: '“రేపు హైదరాబాద్ నుండి విజయవాడకు ట్రైన్ టికెట్, స్లీపర్ క్లాస్.”' },
  fields: [
    ['source', 'Hyderabad'],
    ['destination', 'Vijayawada'],
    ['date', '2026-10-26'],
    ['mode', 'train'],
    ['class', 'Sleeper'],
  ],
};

export const learning = [
  ['Building REST APIs', 'Made 28 endpoints in 6 modules with Node.js, Express.js and MongoDB for the Payroll System.'],
  ['Login and permissions', 'JWT login and role-based access in the Payroll System. Firebase Authentication in TourPlz.'],
  ['Using AI in apps', 'Called the Gemini API from React and Next.js apps, and used Zod to check the answers.'],
  ['Building React screens', 'Made 42 reusable components across two projects (4 and 38), written in TypeScript.'],
  ['Databases', "Used MongoDB and Firebase in my projects. I've also studied MySQL and Oracle SQL, and finished a DBMS course on Udemy."],
  ['Problem solving', 'Practising data structures and algorithms in Java on LeetCode.'],
];

export const stackGroups = [
  ['Languages', ['C', 'C++', 'Core Java', 'JavaScript', 'TypeScript']],
  ['Web & full stack', ['React.js', 'Next.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'REST APIs', 'Firebase']],
  ['Databases', ['MongoDB', 'MySQL', 'Oracle SQL', 'Firebase Firestore']],
  ['Auth & security', ['JWT', 'bcryptjs', 'Role-based access control']],
  ['Developer tools', ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass', 'Vite']],
  ['AI-assisted dev', ['Claude', 'Cursor', 'Google Gemini API', 'Genkit']],
];

// Stack chips that are named differently from the project tags.
export const stackAlias = { 'Google Gemini API': 'Gemini API' };

export const dsaTopics = ['Arrays', 'Strings', 'Linked lists', 'Trees', 'Graphs', 'Recursion', 'Basic dynamic programming', 'Searching and sorting'];

export const education = [
  { title: 'B.Tech, Information Technology', when: 'Expected May 2028', note: 'Vardhaman College of Engineering, Hyderabad. CGPA 7.9 / 10.0' },
  { title: 'Class XII, Higher Secondary', when: '2024', note: 'NSR Impulse Junior College. 85%' },
];

export const certs = [
  { title: 'Database Management Systems (RDBMS) and Microsoft Fabric SQL', when: 'May 2026', note: 'Udemy, 25 hours' },
  { title: 'Programming using Java', when: 'June 2026', note: 'Infosys Springboard' },
  { title: 'Introduction to Data Science Job Simulation', when: 'July 2026', note: 'Commonwealth Bank, via Forage' },
  { title: 'Data Analytics Job Simulation', when: 'July 2026', note: 'Deloitte, via Forage' },
];

export const facts = [
  ['Based in', 'Hyderabad, Telangana, India'],
  ['Graduating', 'May 2028, B.Tech IT'],
  ['Learning', 'Full-stack web development, and data structures in Java'],
  ['Looking for', 'An entry-level SDE or full-stack developer job'],
];
