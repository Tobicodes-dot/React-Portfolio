import dotFitnessImg from '../assets/dot-fitness.jpg';

// All placeholder content lives here. Edit this file, not the components.
export const PROFILE = {
  name: 'TobiCodes',
  email: 'adurojamoyosoreoluwa@gmail.com',
  cv: '#',
  socials: [['GitHub', 'https://github.com/Tobicodes-dot'], ['LinkedIn', 'https://linkedin.com/in/moyosore-oluwa-aduroja-b86a75385'], ['X / Twitter', 'https://x.com/tobicodess'], ['CV (PDF)', 'https://drive.google.com/file/d/1QwWKkHYpTkdEjqesMvxhcKUfRdKPMHMU/view?usp=sharing']],
};

export const NAV_LINKS = [['Work', '#work'], ['Stack', '#skills'], ['Path', '#path']];

export const MARQUEE = ['Laravel', 'PHP', 'MySQL', 'React', 'Node.js', 'REST APIs', 'Tailwind', 'JavaScript', 'Git', 'Performance'];

export const STATS = [
  { n: 12, s: '+', label: 'Projects shipped' },
  { n: 3, s: '+', label: 'Years building for the web' },
  { n: 98, s: '', label: 'Lighthouse performance score' },
  { n: 24, s: 'h', label: 'Typical reply time' },
];

export const WHY = [
  ['I ship', 'Working features in the hands of users, not endless drafts. Small PRs, steady delivery, clear status.'],
  ['I own the stack', 'Database to API to interface. I can debug a slow query and polish a button hover in the same afternoon.'],
  ['I communicate', 'Plain-language updates, honest estimates, and questions asked early so nobody is surprised later.'],
];

export const PROJECTS = [
  { no: '01', title: '.Fitness', image: dotFitnessImg, desc: 'a fitness web app that helps you train consistently.', outcome: 'Outcome: Start a guided workout, track your sessions and streaks, work towards weekly goals', tags: ['React', 'PostgreSQL', 'Node'], demo: 'https://dot-fitness.vercel.app', code: 'https://github.com/Tobicodes-dot/DOT-fitness' },
  { no: '02', title: 'Project Two', desc: 'A finance tracker with a REST API, secure auth, and a fast, mobile-first interface.', outcome: 'Outcome: deployed and used daily (placeholder).', tags: ['Node.js', 'REST API', 'React'], demo: '#', code: '#' },
  { no: '03', title: 'Project Three', desc: 'A client marketing site rebuilt for speed, accessibility, and conversions.', outcome: 'Outcome: Lighthouse 55 → 98 (placeholder).', tags: ['PHP', 'JavaScript', 'SEO'], demo: '#', code: '#' },
];

export const STACK = [
  { title: 'BACKEND', items: [['Laravel', 'Daily'], ['PHP', 'Daily'], ['Node.js', 'Growing'], ['REST APIs', 'Daily']] },
  { title: 'FRONTEND', items: [['React', 'Growing'], ['JavaScript', 'Daily'], ['Tailwind', 'Daily'], ['Responsive CSS', 'Daily']] },
  { title: 'DATA & DELIVERY', items: [['MySQL', 'Daily'], ['Git & GitHub', 'Daily'], ['Railway deploys', 'Regular'], ['Performance', 'Regular']] },
];


export const PATH = [
  {
    time: '2024',
    title: 'AI Technologies Training Institute',
    text: 'Completed technical training and earned a diploma, building an early foundation in software development and technology.'
  },
  {
    time: '6 MONTHS',
    title: 'Internship — Cocobase',
    text: 'Completed a six-month internship at Cocobase, gaining practical exposure to professional software development.'
  },
  {
    time: 'ONGOING',
    title: 'Computer Science — Lincoln University',
    text: 'Pursuing a degree in Computer Science, developing knowledge of programming, databases, software engineering and computing systems.'
  },
  {
    time: 'CURRENT FOCUS',
    title: 'Mobile & Software Development',
    text: 'Developing with JavaScript and React Native, building practical software projects while strengthening my engineering fundamentals.'
  },
  {
    time: 'NEXT',
    title: 'Growing into DevOps',
    text: 'Working towards a career in DevOps, exploring Linux, infrastructure, automation and deployment while continuing to build software.',
    next: true
  },
];

