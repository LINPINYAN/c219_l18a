// src/data.js
export const diplomas = [
  {
    id: 'dit',
    name: 'Diploma in Information Technology',
    description: 'Core IT skills with software development, systems, and UX.',
    modules: [
      { id: 'web-dev', name: 'Web Development', credits: 4, overview: 'HTML, CSS, JS, React fundamentals.' },
      { id: 'db-systems', name: 'Database Systems', credits: 4, overview: 'Relational design, SQL, normalization.' },
      { id: 'cloud-basics', name: 'Cloud Basics', credits: 3, overview: 'Cloud concepts, IaaS/PaaS, deployment.' },
    ],
  },
  {
    id: 'dsf',
    name: 'Diploma in Data Science & FinTech',
    description: 'Data analytics, machine learning, and financial applications.',
    modules: [
      { id: 'python-ds', name: 'Python for Data Science', credits: 4, overview: 'NumPy, pandas, visualization.' },
      { id: 'ml-intro', name: 'Intro to Machine Learning', credits: 4, overview: 'Supervised/unsupervised models.' },
      { id: 'fintech', name: 'FinTech Fundamentals', credits: 3, overview: 'Payments, blockchain, risk.' },
    ],
  },
  {
    id: 'cyber',
    name: 'Diploma in Cybersecurity',
    description: 'Security operations, network defense, and ethical hacking.',
    modules: [
      { id: 'net-sec', name: 'Network Security', credits: 4, overview: 'Firewalls, IDS/IPS, secure protocols.' },
      { id: 'sec-ops', name: 'Security Operations', credits: 4, overview: 'SIEM, incident response, forensics.' },
      { id: 'ethical-hacking', name: 'Ethical Hacking', credits: 3, overview: 'Recon, exploitation, reporting.' },
    ],
  },
];