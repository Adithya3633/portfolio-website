export const profile = {
  name: 'Adithya Vardhan Thota',
  email: 'av748346@gmail.com',
  phone: '9866351181',
  location: 'Bhimadole, Andhra Pradesh, India',
  githubUrl: 'https://github.com/Adithya3633',
  linkedinUrl: 'https://www.linkedin.com/in/adithya-vardhan-thota-126112310',
  leetcodeUrl: 'https://leetcode.com/u/adithya3633/',
  resumeUrl: 'https://drive.google.com/file/d/1_vekwYJ3ZL-6b3nsHa5800PKbgxFxG-i/view?usp=drive_link',
}

export const skills = [
  {
    title: 'Programming',
    icon: 'Code2',
    items: ['Python', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: 'Layers3',
    items: ['HTML5', 'CSS3', 'React.js', 'Responsive design'],
  },
  {
    title: 'Backend & APIs',
    icon: 'Database',
    items: ['Django', 'Django REST Framework', 'REST APIs', 'JWT authentication'],
  },
  {
    title: 'Data & tools',
    icon: 'BriefcaseBusiness',
    items: ['SQLite', 'MySQL', 'Git & GitHub', 'VS Code', 'Postman'],
  },
]

export const projects = [
  {
    name: 'CRM System',
    category: 'FULL-STACK CUSTOMER RELATIONSHIP MANAGEMENT',
    type: 'crm',
    description:
      'A full-stack CRM application for managing leads, customer relationships, sales activity, and team performance.',
    highlights: [
      'Built a React frontend backed by Django REST Framework APIs.',
      'Implemented JWT authentication, role-based access, lead and customer management, and a sales dashboard.',
    ],
    stack: ['React.js', 'Django', 'Django REST Framework', 'SQLite'],
    screenshot: '/assets/crm-preview.png',
    liveUrl: 'https://crmsystem-gray.vercel.app/',
    githubUrl: 'https://github.com/Adithya3633/CRM_SYSTEM',
  },
  {
    name: 'FinVault',
    category: 'PERSONAL FINANCE DASHBOARD',
    type: 'finvault',
    description:
      'A responsive personal finance dashboard for tracking income, expenses, budgets, and savings goals.',
    highlights: [
      'Visualizes spending trends, expense categories, and financial summaries.',
      'Includes transaction management, budgets, savings goals, and local data persistence.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'localStorage'],
    screenshot: '/assets/finvault-preview.png',
    liveUrl: 'https://fin-vault-flame.vercel.app/',
    githubUrl: 'https://github.com/Adithya3633/FinVault',
  },
  {
    name: 'Country, State & City Management',
    category: 'COUNTRY, STATE & CITY MANAGEMENT',
    type: 'geo-ledger',
    description:
      'A web application for organizing country, state, and city records in a clear, hierarchical view.',
    highlights: [
      'Manage country records and their nested states and cities.',
      'Includes focused controls for adding, editing, and removing location data.',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    screenshot: '/assets/geo-ledger-preview.png',
    liveUrl: 'https://country-state-city-management-appli-gamma.vercel.app/',
    githubUrl: 'https://github.com/Adithya3633/Country-State-City-Management-Application',
  },
  {
    name: 'ChurnIQ',
    category: 'TELECOM CHURN PREDICTION',
    type: 'churniq',
    description:
      'A machine-learning app that estimates telecom customer churn risk and supports retention prioritization.',
    highlights: [
      'Score individual customers or rank a batch of profiles uploaded as a CSV.',
      'Explore model signals and estimate campaign impact with adjustable assumptions.',
    ],
    stack: ['Python', 'scikit-learn', 'Flask', 'pandas'],
    liveUrl: 'https://churn-predictor-tp2e.onrender.com/',
    githubUrl: 'https://github.com/Adithya3633/churn-predictor',
  },
]

export const experience = [
  {
    role: 'Web Development Intern',
    organization: 'ApexPlanet Software',
    period: 'May — July 2025',
    description:
      'Built responsive web pages with HTML, CSS, and JavaScript; practiced DOM manipulation and Git-based collaboration.',
  },
  {
    role: 'AI Intern',
    organization: 'SkillDzire Technologies',
    period: 'May — July 2024',
    description:
      'Developed a Python machine-learning classification model using the Iris flower dataset.',
  },
]

export const education = [
  {
    degree: 'B.Tech · Computer Science and Engineering',
    school: 'Sir C. R. Reddy College of Engineering, Eluru',
    period: '2022 — 2026',
    result: 'CGPA 8.33 / 10',
  },
]

export const certifications = [
  {
    name: 'CCBP 4.0 Intensive',
    provider: 'NxtWave / Nasscom · Gold Grade (92%) · October 2026',
  },
  {
    name: 'Front-End Web Developer',
    provider: 'W3Cx · edX',
    url: 'https://drive.google.com/file/d/1lug2GOIN3FYzBFR2He_xu-TC2HsHC_V9/view',
  },
  {
    name: 'Python for Data Science',
    provider: 'IBM · edX',
    url: 'https://courses.edx.org/certificates/6cc29a8723da4843907e359b4e13275b',
  },
]
