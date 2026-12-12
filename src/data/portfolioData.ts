export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: 'Anomaly & Data Analytics' | 'AI & LLM Agents' | 'Full-Stack Web';
  techStack: string[];
  detailedBullets: string[];
  importantHighlight: string;
  description: string;
  architecturePoints: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  interactiveType: 'anomaly' | 'text2sql' | 'resume';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  focusArea: string;
  competencies: string[];
  credentialUrl: string;
}

export const PROFILE_DATA = {
  name: 'Prerna Pandey',
  brandLogo: 'Prerna.',
  roleHeadline: 'DATA ANALYST',
  introGreeting: 'Hi, my name is Prerna Pandey and I am a',
  locationTagline: 'based in Gwalior, India.',
  location: 'Gwalior, India',
  email: 'prernapandey2004@gmail.com',
  github: 'https://github.com/prernapandey20',
  linkedin: 'https://www.linkedin.com/in/prerna-pandey-839983330/',
  resumePdfUrl: '/assets/aistudio/PRERNA_PANDEY_RESUME_12f5b938.pdf',
  aboutMeSummary:
    'Electronics Engineering undergraduate with a strong foundation in Data Analytics, statistical modeling, and data visualization. Experienced in query optimization, complex SQL database manipulation, automated reporting, and building interactive dashboards to drive data-driven decision-making.',
  keyMetrics: [
    { value: '500+', label: 'LLM Outputs Evaluated', detail: 'Ethara AI Precision Benchmarks' },
    { value: '7.96', label: 'B.Tech CGPA', detail: 'MITS Gwalior (2023–2027)' },
    { value: '3', label: 'Featured Projects', detail: 'Anomaly AI, Text2SQL & Web' },
    { value: '4', label: 'Coursera Certifications', detail: 'Google Analytics, BI & PM' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cs-core',
    title: 'Computer Science Core',
    skills: ['DSA', 'DBMS', 'OOP'],
  },
  {
    id: 'languages-db',
    title: 'Languages & Databases',
    skills: ['C++', 'Python', 'SQL', 'PostgreSQL', 'TypeScript', 'JavaScript', 'HTML5/CSS3'],
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Advanced Excel',
      'Google Analytics',
      'Plotly',
    ],
  },
  {
    id: 'ml-ai',
    title: 'Machine Learning & AI',
    skills: [
      'Anomaly Detection',
      'Scikit-Learn',
      'OpenCV',
      'Prompt Engineering',
    ],
  },
  {
    id: 'tools-frameworks',
    title: 'Tools & Frameworks',
    skills: [
      'Power BI',
      'Streamlit',
      'DuckDB',
      'Git',
      'GitHub',
      'VS Code',
      'Google Colab',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'infesights-ai',
    index: '01',
    title: 'Infesights AI — Real-Time Anomaly Intelligence System',
    shortTitle: 'Infesights AI',
    category: 'Anomaly & Data Analytics',
    techStack: ['Python', 'Streamlit', 'Plotly', 'Pandas', 'NumPy', 'Statistical Baselining'],
    detailedBullets: [
      'Engineered a full-stack tabular data anomaly detection platform using Python, Streamlit, and interactive Plotly visualization modules.',
      'Integrated statistical detection models for dynamic baseline calibration, real-time feature drift tracking, and streaming telemetry analysis.',
      'Embedded an LLM reasoning agent to generate automated root-cause incident diagnostics, webhook alert notifications, and executive Word/Excel reports.',
    ],
    importantHighlight:
      'Full-stack tabular data anomaly detection platform with dynamic baseline calibration, feature drift monitoring, and automated diagnostics.',
    description:
      'Engineered to ingest high-frequency tabular datasets, automatically compute rolling statistical baselines (Z-score & IQR bounds), flag multi-variate distribution drift, and synthesize human-readable root-cause diagnostics.',
    architecturePoints: [
      'Dynamic Baseline Calibration: Rolling window Z-score and interquartile range (IQR) adaptive thresholding across time-series columns.',
      'Feature Drift Monitoring: Tracks Kolmogorov-Smirnov and mean-shift drift metrics across tabular batches in real time.',
      'Automated Diagnostics: Translates anomalous data slices into structured diagnostic summaries with actionable remediation steps.',
    ],
    metrics: [
      { label: 'Detection Latency', value: '< 120ms' },
      { label: 'Drift Sensitivity', value: 'Dynamic Z / IQR' },
      { label: 'Diagnostic Engine', value: 'Automated Root-Cause' },
    ],
    githubUrl: 'https://github.com/prernapandey20/Infesights-AI',
    liveUrl: 'https://infesights-ai-eca6appurow8u67wjqzci34.streamlit.app/',
    liveLabel: 'Live Demo',
    interactiveType: 'anomaly',
  },
  {
    id: 'streampulse-text2sql',
    index: '02',
    title: 'StreamPulse Text2SQL Agent',
    shortTitle: 'StreamPulse Text2SQL',
    category: 'AI & LLM Agents',
    techStack: ['Python', 'DuckDB', 'Groq LLM', 'LangChain', 'Streamlit', 'AST'],
    detailedBullets: [
      'Built an AI-powered Text-to-SQL engine using Groq LLM (Llama 3 / Mixtral) and DuckDB to execute natural language database queries.',
      'Designed an agentic self-healing loop that captures execution errors from the DuckDB engine and autonomously passes tracebacks to the LLM for real-time query repair.',
      'Integrated AST parsing to enforce strict read-only safety guardrails and deployed a Streamlit dashboard with automated executive data summaries.',
    ],
    importantHighlight:
      'AI-powered Text-to-SQL engine using Groq LLM and DuckDB with an agentic self-healing error repair loop and AST guardrails.',
    description:
      'Translates complex natural language analytical questions into optimized DuckDB SQL queries. Incorporates Abstract Syntax Tree (AST) validation guardrails to block destructive operations and a self-healing execution loop that automatically repairs schema or syntax errors.',
    architecturePoints: [
      'AST Parsing Guardrails: Pre-execution syntax tree verification ensuring read-only safety and valid column bindings before hitting DuckDB.',
      'Agentic Self-Healing Loop: Captures DuckDB binder/catalog exceptions and feeds schema context back to Groq LLM for autonomous query repair.',
      'In-Memory OLAP Speed: Executes analytical aggregations over CSV/Parquet streams with sub-second response times via DuckDB.',
    ],
    metrics: [
      { label: 'Inference Engine', value: 'Groq LPU + DuckDB' },
      { label: 'Safety Layer', value: 'AST Guardrails' },
      { label: 'Error Recovery', value: 'Self-Healing Loop' },
    ],
    githubUrl: 'https://github.com/SarthakShrivastava-code/streampulse-text2sql-agent',
    liveUrl: 'https://streampulse-text2sql-agent-gw5myfxgezv5zfxxgzwkek.streamlit.app/',
    liveLabel: 'Live Demo',
    interactiveType: 'text2sql',
  },
  {
    id: 'online-resume-builder',
    index: '03',
    title: 'Online Resume Builder',
    shortTitle: 'Online Resume Builder',
    category: 'Full-Stack Web',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    detailedBullets: [
      'Developed a customizable web application to create, edit, and manage professional resumes with real-time live previews.',
      'Implemented dynamic template selection, drag-and-drop section reordering, and multi-language export capabilities in PDF and JSON formats.',
      'Configured a responsive user interface with custom styling controls and structured state management.',
    ],
    importantHighlight:
      'Web application for creating, editing, and managing customizable professional resumes with real-time previews.',
    description:
      'A modular full-stack document authoring platform designed for engineers and analysts. Features reactive split-pane editing, customizable section ordering, ATS-friendly typographic templates, and persistent PostgreSQL profile storage.',
    architecturePoints: [
      'Real-Time Split Preview: Instantaneous DOM synchronization between structured form inputs and print-ready A4 typographic layout.',
      'Section Ordering: Reorderable curriculum sections (Experience, Projects, Skills, Education) with deterministic state persistence.',
      'PostgreSQL Schema Persistence: Relational storage for multi-version resume drafts and custom template configurations.',
    ],
    metrics: [
      { label: 'Preview Latency', value: '0ms Reactive' },
      { label: 'Architecture', value: 'React + TypeScript' },
      { label: 'Persistence', value: 'PostgreSQL' },
    ],
    githubUrl: 'https://github.com/prernapandey20/Online-resume-builder',
    interactiveType: 'resume',
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
}

export const EXPERIENCES_LIST: ExperienceItem[] = [
  {
    id: 'ethara-ai',
    role: 'LLM Model Trainee Intern',
    company: 'Ethara AI',
    duration: 'Dec 2025 – Jan 2026',
    location: 'Gwalior, India',
    bullets: [
      'Evaluated 500+ AI-generated outputs against defined benchmarks, enhancing model precision through structured prompt engineering.',
      'Provided iterative feedback loops to optimize model response accuracy, relevancy, and safety alignment.',
    ],
  },
  {
    id: 'mits-signal-processing',
    role: 'Signal Processing Intern',
    company: 'Madhav Institute of Technology & Science',
    duration: 'Dec 2024',
    location: 'Gwalior, MP',
    bullets: [
      'Designed and implemented an interactive MATLAB signal visualization system to process, generate, and analyze fundamental waveforms (Sine, Cosine, Square, Triangular).',
      'Streamlined real-time parameter tuning and waveform analysis for experimental laboratory datasets.',
    ],
  },
];

export const EXPERIENCE_DATA = {
  role: 'LLM Model Trainee Intern',
  company: 'Ethara AI',
  duration: 'Dec 2025 – Jan 2026',
  location: 'Gwalior, India',
  bullets: [
    'Evaluated 500+ AI-generated outputs against defined benchmarks, enhancing model precision through structured prompt engineering.',
    'Provided iterative feedback loops to optimize model response accuracy, relevancy, and safety alignment.',
  ],
  achievements: [
    {
      index: '01',
      title: 'Benchmark Evaluation & Precision Engineering',
      description:
        'Evaluated 500+ AI-generated outputs against defined benchmarks, enhancing model precision through structured prompt engineering.',
      metricTag: '500+ Outputs Evaluated',
    },
    {
      index: '02',
      title: 'Iterative Response Alignment & Safety Loops',
      description:
        'Provided iterative feedback loops to optimize model response accuracy, relevancy, and safety alignment.',
      metricTag: 'Accuracy & Safety Alignment',
    },
  ],
};

export const EDUCATION_DATA = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology in Electronics Engineering',
    institution: 'Madhav Institute of Technology & Science',
    period: 'Sep 2023 – June 2027',
    location: 'Gwalior, MP',
    scoreLabel: 'CGPA',
    scoreValue: '7.96',
    isPrimary: true,
    importantNote:
      'Madhav Institute of Technology & Science (Bachelor of Technology in Electronics Engineering, CGPA: 7.96 | Sep 2023 – June 2027 | Gwalior, MP)',
  },
  {
    id: 'class-12',
    degree: '12th Grade (Senior Secondary)',
    institution: 'ECS Bagless School',
    period: 'July 2022',
    location: 'Gwalior, MP',
    scoreLabel: 'Percentage',
    scoreValue: '72.8%',
    isPrimary: false,
    importantNote: 'ECS Bagless School (12th Grade: 72.8% | July 2022 | Gwalior, MP)',
  },
  {
    id: 'class-10',
    degree: '10th Grade (Secondary School)',
    institution: 'Carmel Convent Senior Secondary School',
    period: 'July 2020',
    location: 'Gwalior, MP',
    scoreLabel: 'Percentage',
    scoreValue: '82.4%',
    isPrimary: false,
    importantNote: 'Carmel Convent Senior Secondary School (10th Grade: 82.4% | July 2020 | Gwalior, MP)',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'google-analytics',
    title: 'Getting Started in Google Analytics',
    issuer: 'Coursera',
    year: 'Verified',
    focusArea: 'Web Telemetry · Funnel Conversion · Audience Cohort Analysis',
    competencies: [
      'Event-based traffic acquisition and user retention cohort tracking',
      'Conversion funnel diagnostics and behavioral drop-off analysis',
      'Custom KPI reporting dashboards for digital product optimization',
    ],
    credentialUrl: 'https://www.coursera.org',
  },
  {
    id: 'business-analysis',
    title: 'Business Analysis & Process Management',
    issuer: 'Coursera',
    year: 'Verified',
    focusArea: 'Process Mapping · Stakeholder Requirements · KPI Modeling',
    competencies: [
      'End-to-end business workflow modeling and bottleneck identification',
      'Translating operational business problems into structured data specifications',
      'Quantitative ROI assessment and process optimization frameworks',
    ],
    credentialUrl: 'https://www.coursera.org',
  },
  {
    id: 'clickup-pm',
    title: 'Introduction to Project Management with ClickUp',
    issuer: 'Coursera',
    year: 'Verified',
    focusArea: 'Agile Sprint Planning · Task Hierarchy · Delivery Tracking',
    competencies: [
      'Structuring engineering sprints, milestones, and dependency graphs',
      'Resource allocation tracking and cross-functional workflow automation',
      'Agile documentation and delivery velocity reporting',
    ],
    credentialUrl: 'https://www.coursera.org',
  },
  {
    id: 'google-sheets-bi',
    title: 'Create Charts and Dashboard using Google Sheets',
    issuer: 'Coursera',
    year: 'Verified',
    focusArea: 'Pivot Modelling · Dynamic Charts · Executive Dashboards',
    competencies: [
      'Multi-dimensional pivot tables, dynamic lookup formulas, and data cleaning',
      'Designing interactive KPI charts for rapid stakeholder decision-making',
      'Automated conditional formatting and statistical summary sheets',
    ],
    credentialUrl: 'https://www.coursera.org',
  },
];

export const LEADERSHIP_DATA = [
  {
    id: 'iste-head',
    role: 'Management Head',
    organization: 'ISTE Student Chapter',
    duration: 'July 2026 – Present',
    highlight:
      'Led event planning, cross-functional team management, logistics coordination, and execution of technical campus events.',
  },
  {
    id: 'obe-coordinator',
    role: 'Departmental OBE Coordinator & Newsletter Committee Member',
    organization: 'Department of Electronics Engineering, MITS',
    duration: 'Aug 2025 – Aug 2026',
    highlight:
      'Coordinated Outcome-Based Education (OBE) academic documentation and managed publication activities for departmental newsletters.',
  },
];
