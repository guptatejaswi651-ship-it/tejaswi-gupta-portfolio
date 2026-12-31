import clarivexShot from '../assets/clarivex-shot.png'
import veriscopeShot from '../assets/veriscope-shot.png'

export const PROFILE = {
  name: 'Tejaswi Gupta',
  initials: 'TG',
  headline: 'CSE Student | AI & ML Explorer | Building Things That Matter',
  shortIntro:
    'I am a first-year Computer Science student focused on Artificial Intelligence, Machine Learning, and practical web development. I enjoy learning by building real projects and testing ideas at hackathons.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'Mirai School of Technology',
    period: '2026–2030',
    year: 'First-year student',
  },
  aboutParagraphs: [
    'I am a Computer Science student interested in Artificial Intelligence, Machine Learning and web development. I enjoy experimenting with technology, participating in hackathons and building practical products that solve real problems.',
    'Right now, most of my growth happens outside the textbook — scoping projects under hackathon deadlines, turning rough ideas into working interfaces, and learning how to pair solid fundamentals with AI-assisted development.',
  ],
  socials: {
    github: 'https://github.com/guptatejaswi651-ship-it',
    githubHandle: 'guptatejaswi651-ship-it',
    linkedin: 'https://www.linkedin.com/in/tejaswi-gupta-4396233a6/',
    linkedinHandle: 'in/tejaswi-gupta-4396233a6',
    emailPlaceholder: 'tejaswi.gupta@example.com',
  },
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const SKILLS = [
  {
    name: 'C++',
    category: 'Core Logic',
    note: 'Building problem-solving and programming foundations',
  },
  {
    name: 'HTML',
    category: 'Web Structure',
    note: 'Semantic, accessible markup for web interfaces',
  },
  {
    name: 'CSS',
    category: 'Web Styling',
    note: 'Responsive layouts, typography, and visual hierarchy',
  },
  {
    name: 'JavaScript',
    category: 'Interactivity',
    note: 'DOM logic and interactive browser behaviour',
  },
  {
    name: 'Git and GitHub',
    category: 'Collaboration',
    note: 'Version control, repositories, and team workflows',
  },
  {
    name: 'AI-assisted development',
    category: 'Modern Workflow',
    note: 'Iterating, debugging, and prototyping thoughtfully with AI tools',
  },
  {
    name: 'Frontend development',
    category: 'Interface Craft',
    note: 'Designing and building responsive user-facing web screens',
  },
]

export const FEATURED_PROJECTS = [
  {
    id: 'clarivex',
    index: '01',
    title: 'CLARIVEX',
    tagline: 'Agentic AI pre-development investigation platform',
    description:
      'An Agentic AI-powered pre-development investigation platform that transforms vague client project requests into structured, evidence-backed and human-approved project briefs.',
    usp: 'Identifies what users forgot to ask for.',
    participationLabel: 'Team project',
    contribution: 'Frontend development as part of the project team.',
    achievement: 'Top 50 – CodeUnited India. Reached Round 3.',
    liveUrl: 'https://clarivex-murex.vercel.app/',
    githubUrl: 'https://github.com/Anshika1772/clarivex',
    image: clarivexShot,
    imageAlt: 'Screenshot of the CLARIVEX live landing page',
    previewDomain: 'clarivex-murex.vercel.app',
  },
  {
    id: 'veriscope-ai',
    index: '02',
    title: 'VeriScope AI',
    tagline: 'Evidence-first AI research & fact-checking platform',
    description:
      'An evidence-first AI research and fact-checking platform that helps users investigate complex questions, discover sources, verify claims and identify disagreements between evidence.',
    usp: null,
    participationLabel: 'Solo project',
    contribution: 'Independently developed as a solo participant.',
    achievement: 'Top 13 – JioCoder Hackathon.',
    liveUrl: 'https://veriscope-ai-1-c4z0.onrender.com/',
    githubUrl: 'https://github.com/guptatejaswi651-ship-it/veriscope-ai',
    image: veriscopeShot,
    imageAlt: 'Screenshot of the VeriScope AI live landing page',
    previewDomain: 'veriscope-ai-1-c4z0.onrender.com',
  },
  {
    id: 'teachmate',
    index: '03',
    title: 'TeachMate',
    tagline: 'Intelligent classroom management platform',
    description:
      'An intelligent classroom management platform that helps teachers manage student records, attendance, fees, homework and daily administrative tasks through a natural-language Quick Update workflow.',
    usp: null,
    participationLabel: 'VERSEHACK 1.0 · Round 1',
    contribution: 'Project development.',
    achievement: 'VERSEHACK 1.0 – Currently in Round 1.',
    liveUrl: null,
    githubUrl: 'https://github.com/guptatejaswi651-ship-it/TeachMate',
    image: null,
    imageAlt: null,
    previewDomain: null,
    workflowPreview: {
      prompt: 'Mark Rahul and Priya absent in Class 8 English.',
      steps: [
        'Teacher enters plain-language update',
        'Proposed actions generated (simulated demo)',
        'Review, edit, or remove actions',
        'Confirm & log to Update History',
      ],
    },
  },
]

export const HACKATHONS = [
  {
    id: 'codestorm',
    event: 'CodeStorm – Sunstone School of Technology',
    project: 'Meet Utsavika',
    badge: 'Special Mention · Best UI/UX',
    meta: [
      { label: 'Team', value: 'WECAN' },
      { label: 'Role', value: 'Team Leader' },
    ],
    description:
      'A smart event management and ticketing platform built using frontend technologies.',
    highlight: 'Special Mention for Best UI/UX.',
  },
  {
    id: 'promptwars',
    event: 'PromptWars X AgentX 2.0',
    project: 'VeriScope AI',
    badge: 'Solo participant',
    meta: [{ label: 'Participation', value: 'Solo participant' }],
    description:
      'Participated independently with VeriScope AI, an evidence-first AI research and fact-checking platform.',
    highlight: null,
  },
  {
    id: 'versehack',
    event: 'VERSEHACK 1.0',
    project: 'TeachMate',
    badge: 'Currently in Round 1',
    meta: [{ label: 'Status', value: 'Currently in Round 1' }],
    description:
      'Competing with TeachMate, a classroom management platform featuring a natural-language Quick Update workflow.',
    highlight: null,
  },
  {
    id: 'codeunited',
    event: 'CodeUnited India',
    project: 'CLARIVEX',
    badge: 'Top 50 · Round 3',
    meta: [
      { label: 'Status', value: 'Reached Round 3' },
      { label: 'Contribution', value: 'Frontend development' },
    ],
    description:
      'Worked on frontend development for CLARIVEX, an Agentic AI pre-development investigation platform.',
    highlight: 'Top 50 recognition.',
  },
  {
    id: 'hacktoberfest',
    event: 'Hacktoberfest – Hack Day',
    project: 'Revix AI',
    badge: 'Full-stack prototype',
    meta: [{ label: 'Format', value: 'Full-stack prototype' }],
    description:
      'An evidence-grounded repair intelligence platform for electronics repair technicians.',
    workflow: [
      'Symptom',
      'Test',
      'Observed result',
      'Suggested next check',
      'Confirmed fault',
      'Repair action',
      'Outcome',
    ],
    highlight: null,
  },
]

export const ACHIEVEMENTS = [
  {
    number: '01',
    award: 'Top 50',
    project: 'CLARIVEX',
    event: 'CodeUnited India',
    detail: 'Reached Round 3 as part of the project team.',
  },
  {
    number: '02',
    award: 'Top 13',
    project: 'VeriScope AI',
    event: 'JioCoder Hackathon',
    detail: 'Built and submitted independently as a solo participant.',
  },
  {
    number: '03',
    award: 'Special Mention for Best UI/UX',
    project: 'Meet Utsavika',
    event: 'CodeStorm, Sunstone School of Technology',
    detail: 'Team WECAN, leading frontend event management and ticketing.',
  },
]
