import { Code2, Database, Layers3 } from 'lucide-react';

export const LINKEDIN = 'https://www.linkedin.com/in/parth-verma-337238200/';
export const GITHUB = 'https://github.com/parth1674';
export const EMAIL = 'parthvermavns2002@gmail.com';

const repo = (name) => `${GITHUB}/${name}`;
const code = (name, label = 'GitHub') => ({ label, href: repo(name) });
const live = (href) => ({ label: 'Live demo', href, live: true });

export const projects = [
  {
    id: 'fpa', name: 'FP&A Copilot', category: 'Data & AI', art: 'studio',
    strap: 'Financial planning with evidence at hand.',
    description: 'A financial planning and analysis copilot with a FastAPI service, PostgreSQL, Groq tool calling and BM25 policy retrieval. The synthetic demo supports variance analysis, anomaly review, what-if exploration and policy search.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Groq', 'Vercel'],
    visual: 'Financial planning', signal: 'Forecast workspace', accent: '#a9ec78', recent: true,
    links: [live('https://fp-a-copilot.vercel.app'), code('FP-A-Copilot')],
  },
  {
    id: 'stockroom', name: 'Stockroom — Retail Inventory & Order Management System', category: 'Product', art: 'studio',
    strap: 'Inventory and orders in one retail workspace.',
    description: 'A deployed portfolio reconstruction for retail inventory and order management. Store managers manage products, stock and orders, while customers can browse the catalogue and track their own orders. Demo records are fictional.',
    stack: ['Python', 'Django', 'React', 'MySQL', 'REST APIs'],
    visual: 'Retail operations', signal: 'Inventory workspace', accent: '#79daca', recent: true,
    links: [live('https://stockroom-retail.vercel.app/'), code('retail-inventory-order-management-system')],
  },
  {
    id: 'signalops', name: 'SignalOps AI', category: 'Systems', art: 'signalops',
    strap: 'Incident response, with the signal intact.',
    description: 'An agentic incident-response command center that brings telemetry, deployments and runbooks into one workspace. Read-only tools inspect evidence and proposed changes require human approval. The included incident data is synthetic.',
    stack: ['Next.js', 'React', 'TypeScript', 'OpenAI', 'Supabase'],
    metricValue: 'INC-2471', metric: 'LIVE INCIDENT', note: 'Human approval stays in the loop',
    links: [code('signalops-ai')],
  },
  {
    id: 'churn', name: 'ChurnIQ', category: 'Data & AI', art: 'churn',
    strap: 'See the customers at risk of leaving.',
    description: 'An interactive Streamlit retention demo using the Telco Customer Churn benchmark. Score individual customers or CSV batches, explore portfolio patterns and optionally draft an evidence-grounded retention brief.',
    stack: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas', 'OpenAI API'],
    metricValue: '85%', metric: 'MODEL ACCURACY', note: 'From data to deployment',
    links: [code('Churn-Prediction')],
  },
  {
    id: 'loan', name: 'Loan Management', category: 'Product', art: 'loan',
    strap: 'A full-stack lending workflow.',
    description: 'A lending application with separate frontend and backend repositories. Client and admin workflows cover loan requests, approvals, repayments and EMI tracking.',
    stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Supabase'],
    metricValue: 'LOANS', metric: 'CORE WORKFLOW', note: 'Application to repayment',
    links: [live('https://finance-qgp6.onrender.com/'), code('loan-app', 'Backend GitHub'), code('loan-frontend', 'Frontend GitHub')],
  },
  {
    id: 'itops', name: 'IT Ops Monitor', category: 'Systems', art: 'studio',
    strap: 'Monitoring and incident workflows in a home lab.',
    description: 'A Windows-focused IT operations lab toolkit that monitors services, websites and system resources, raises deduplicated ServiceNow incidents and supports patching workflows.',
    stack: ['Python', 'PowerShell', 'ServiceNow', 'Windows Server'], visual: 'IT operations', signal: 'Monitoring console', accent: '#8dbbff',
    links: [code('itops-monitor')],
  },
  {
    id: 'health', name: 'Healthcare Predictive Dashboard', category: 'Data & AI', art: 'health',
    strap: 'Explore patterns in heart disease data.',
    description: 'A Power BI and MySQL dashboard for exploring heart disease data through patient KPIs, visualizations and segmentation.',
    stack: ['Power BI', 'MySQL', 'Python'], metricValue: 'BI', metric: 'DASHBOARD', note: 'Heart disease analytics',
    links: [code('Healthcare-Predictive-Dashboard')],
  },
  {
    id: 'heart', name: 'Heart Health Predictor', category: 'Data & AI', art: 'studio',
    strap: 'A web interface for heart disease prediction.',
    description: 'A prediction demo combining a trained random forest model with a web interface for entering health indicators. Intended as a machine-learning project.',
    stack: ['Python', 'Flask', 'Scikit-learn', 'HTML & CSS'], visual: 'Prediction demo', signal: 'Model workspace', accent: '#ef9f9a',
    links: [code('Heart-Health-Predictor')],
  },
  {
    id: 'atrial', name: 'Atrial Fibrillation Classification', category: 'Data & AI', art: 'studio',
    strap: 'ECG signal classification with neural networks.',
    description: 'A notebook-based experiment for classifying ECG signals for atrial fibrillation, covering data preparation and model training.',
    stack: ['Python', 'Jupyter', 'Deep Learning'], visual: 'ECG classification', signal: 'Signal analysis', accent: '#bca3ff',
    links: [code('Atrial-Fibrillation')],
  },
  {
    id: 'compiler', name: 'Python Compiler', category: 'Web & tools', art: 'studio',
    strap: 'A tool for running Python code.',
    description: 'A Python code execution project for writing and running scripts.',
    stack: ['Python'], visual: 'Code execution', signal: 'Compiler workspace', accent: '#e9bd75',
    links: [code('Python-compiler')],
  },
  {
    id: 'voice', name: 'Voice Assistant', category: 'Web & tools', art: 'studio',
    strap: 'Voice-driven desktop interaction.',
    description: 'A Python voice assistant experiment for interacting with the computer through spoken commands.',
    stack: ['Python', 'Speech processing'], visual: 'Voice interface', signal: 'Assistant workspace', accent: '#9fb2f5',
    links: [code('Voice-Assistant')],
  },
].map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));

export const filters = ['All work', 'Product', 'Data & AI', 'Systems', 'Web & tools'];

// Self-assessed levels for presentation. Adjust these values to reflect your experience.
export const skillGroups = [
  { title: 'Development', icon: Code2, items: [['Python', 80], ['Django', 75], ['JavaScript', 70], ['React', 70], ['Next.js', 65], ['HTML & CSS', 80], ['Flask', 70]] },
  { title: 'Data & AI', icon: Database, items: [['SQL', 75], ['MySQL', 75], ['Pandas', 80], ['NumPy', 75], ['Power BI', 70], ['Machine Learning', 70], ['Streamlit', 75]] },
  { title: 'Engineering', icon: Layers3, items: [['Git', 80], ['REST APIs', 75], ['Debugging', 75], ['Testing', 65], ['PostgreSQL', 65], ['Agile / Scrum', 70]] },
];

export const credentials = [
  { title: 'Data Science Foundations – Level 1', issuer: 'IBM Skills Network', type: 'Badge', image: 'badges/ibm-data-science.png', href: 'https://www.credly.com/badges/9fdd1cdf-82d6-423a-8375-041464a3c949' },
  { title: 'CCNA: Introduction to Networks', issuer: 'Cisco', type: 'Badge', image: 'badges/cisco-networking.png', href: 'https://www.credly.com/badges/861896fd-ced2-4d91-af33-01a0aebce6cc' },
  { title: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', type: 'Certificate', href: 'https://drive.google.com/file/d/1KRje6NGYjcZADV0sGShYUt_rLSB5Aknq/view?usp=sharing' },
  { title: 'AWS Academy Data Analytics', issuer: 'AWS Academy', type: 'Certificate', href: 'https://drive.google.com/file/d/1JP4addKtvAvTeY42BMTaPCTw9MM1cQo4/view?usp=sharing' },
  { title: 'Google Analytics for Beginners', issuer: 'Google Analytics Academy', type: 'Certificate', note: 'Expired January 8, 2024', href: 'https://drive.google.com/file/d/1ox3ViTYNoAWxOpuqNSqksQrFvZqhduwb/view?usp=sharing' },
  { title: 'Python for Data Science', issuer: 'Course certificate', type: 'Certificate', href: 'https://drive.google.com/file/d/16YZBCp0zzQqPepQBq7WpqFVw0YCpmdkZ/view?usp=sharing' },
];
