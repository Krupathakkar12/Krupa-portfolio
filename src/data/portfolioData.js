export const PROFILE = {
  brand: 'Krupa Thakkar',
  firstName: 'Krupa',
  fullName: 'Krupa Thakkar',
  eyebrow: "HI, I'M KRUPA",
  roleLine1: 'AI Engineer &',
  roleLine2: 'Full-Stack Developer',
  heroCaption:
    'Thoughtfully engineered AI systems and full-stack products — from vector search to the last pixel.',
  email: 'krupathakkar2006@gmail.com',
  phone: '+91 95-1226-2984',
  phoneClean: '919512262984',
  location: 'Udaipur, India',
  university: 'Sir Padampat Singhania University',
  degree: 'BCA — AI & ML Specialization',
  cgpa: '9.0',
  linkedin: 'https://linkedin.com/in/krupa-thakkar',
  github: 'https://github.com/Krupathakkar12',
  website: 'https://krupa-s.vercel.app',
  resumePath: './Asset/cv/Krupa_Thakkar_Resume.pdf',
  portraitCutout: './Asset/img/krupa-portrait-updated.png',
  bhuDrishtiPhoto: './Asset/img/bhu-drishti-prototype-clean.jpg',
};

export const HERO_STATS = [
  {
    id: 'cgpa',
    value: '9.0',
    suffix: '/10',
    label: 'CGPA IN BCA (AI & ML), SPSU UDAIPUR',
    position: 'top-left',
  },
  {
    id: 'experience',
    value: '2.5+',
    suffix: '',
    label: 'YEARS REMOTE EXPERIENCE AT TECH EXTENSOR',
    position: 'top-right',
  },
  {
    id: 'projects',
    value: '11+',
    suffix: '',
    label: 'AI, FULL-STACK & HARDWARE PROJECTS SHIPPED',
    position: 'bottom-left',
  },
  {
    id: 'microsoft',
    value: 'Top 100',
    suffix: '',
    label: 'STUDENTS ACROSS INDIA · MICROSOFT NOIDA VISIT',
    position: 'bottom-right',
  },
];

export const PROJECTS = [
  {
    id: 'clozzy',
    index: '01',
    title: 'CLOZZY',
    subtitle: 'Smart Wardrobe System',
    category: 'AI & Agents',
    badge: '1ST PLACE · SU HACKATHON 2026',
    year: '2026',
    featured: true,
    accent: '#6aaae8',
    mockupType: 'clozzy',
    image: './Asset/img/clozzy-project.png',
    github: 'https://github.com/Krupathakkar12/Smart-Wardrobe',
    summary:
      'AI-powered wardrobe management and outfit recommendation platform combining digital inventory, embeddings in Qdrant vector search, skin-tone matching, and a React + Express + Supabase stack.',
    problem:
      'Users struggle daily to pair clothing items they already own across occasions, weather, and personal color palettes — leading to decision fatigue and underused wardrobes.',
    solution:
      'Engineered an end-to-end wardrobe engine with Qdrant similarity search over clothing embeddings, Cloudinary media pipelines, rule-based + Gemini styling intelligence, and a responsive React + TypeScript interface backed by Node.js/Express and MongoDB/Supabase.',
    impact: [
      'Won 1st Place at SU National Level Hackathon 2026 competing against multiple university teams.',
      'Semantic similarity search via Qdrant vector embeddings delivers instant personalized outfit pairings.',
      'Clean OOP-structured ML recommendation pipeline paired with JWT auth, Cloudinary uploads, and 3D React UI experiments.',
    ],
    tags: ['Python', 'Qdrant', 'React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Cloudinary'],
  },
  {
    id: 'orions-ai',
    index: '02',
    title: 'Orions AI',
    subtitle: 'AI Incident-Diagnosis Ecosystem',
    category: 'AI & Agents',
    badge: 'PRODUCTION · TECH EXTENSOR',
    year: '2026',
    featured: true,
    accent: '#3b82f6',
    mockupType: 'orions',
    image: './Asset/img/orions-project.png',
    summary:
      'Multi-service AI incident-diagnosis ecosystem featuring a React/SSE live Root-Cause Analysis UI, MCP server (orions-mcp), knowledge graph pipelines, and human-in-the-loop solution pattern review.',
    problem:
      'Engineering teams investigating production incidents lose critical time correlating fragmented logs, historical tickets, and PR changes across disconnected internal tools.',
    solution:
      'Built across a modular ecosystem with a streaming React + TypeScript Web UI consuming live SSE diagnosis frames (issue frame, competing hypotheses, evidence steps, final RCA), paired with an MCP server, knowledge-base submodules, and a portable PR evaluation suite.',
    impact: [
      'Streams structured, evidence-backed Root Cause Analysis in real time over Server-Sent Events (SSE).',
      'Connects internal data surfaces safely through a dedicated Model Context Protocol (MCP) server.',
      'Includes Human-in-the-Loop Streamlit review workflow for validating generated solution patterns.',
    ],
    tags: ['React', 'TypeScript', 'SSE', 'MCP', 'Python', 'Knowledge Graph', 'Streamlit', 'Docker'],
  },
  {
    id: 'reality-prediction',
    index: '03',
    title: 'Reality Prediction Engine',
    subtitle: 'Multi-Agent Monte Carlo Simulator',
    category: 'AI & Agents',
    badge: 'SIMULATION · DEPLOYED',
    year: '2026',
    featured: true,
    accent: '#5ea4f0',
    mockupType: 'heatmap',
    image: './Asset/img/reality-prediction-project.png',
    summary:
      'Interactive multi-agent Monte Carlo and Bayesian simulation backend over a causal graph that models compounding scenario probabilities and surfaces cascading risk modules.',
    problem:
      'Static spreadsheets miss non-linear ripple effects when multiple real-world variables shift simultaneously inside complex interdependent systems.',
    solution:
      'Architected a FastAPI simulation engine powered by NetworkX causal graphs, NumPy/Pandas stochastic rollouts, and modular agent nodes exposing live probability distributions and risk heatmaps to a visual frontend.',
    impact: [
      'Runs multi-agent Monte Carlo simulations across directed causal dependencies.',
      'Surfaces cascading risk exposure visually via dynamic matrix heatmaps and probability scores.',
      'Includes automated simulation unit tests and clean REST API contract via FastAPI + Pydantic.',
    ],
    tags: ['FastAPI', 'Python', 'NetworkX', 'NumPy', 'Pandas', 'Monte Carlo', 'Bayesian'],
  },
  {
    id: 'eduquest',
    index: '04',
    title: 'EduQuest',
    subtitle: 'Gamified AI Learning Platform',
    category: 'Full-Stack',
    badge: 'AI STUDIO · FULL-STACK',
    year: '2026',
    featured: true,
    accent: '#7ab8ff',
    mockupType: 'eduquest',
    image: './Asset/img/eduquest-project.png',
    summary:
      'Immersive gamified learning platform featuring interactive quiz journeys, dynamic quest progression, server-side Gemini AI study generation, and built-in interactive product wireframes.',
    problem:
      'Passive study notes and generic quizzes fail to keep learners engaged or adapt smoothly to individual topic gaps.',
    solution:
      'Designed and built a full-stack React + TypeScript + Express app integrating server-side @google/genai study generation, progressive quest paths, and interactive wireframe/spec views bundled via Vite + esbuild.',
    impact: [
      'Transforms static subjects into structured, gamified quest journeys with dynamic AI quizzes.',
      'Secure server-side Gemini API integration keeps keys off the client.',
      'Single-command full-stack build bundling both React frontend and Node.js server.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Gemini AI', 'Vite', 'Express'],
  },
  {
    id: 'bhu-drishti',
    index: '05',
    title: 'Bhu-Drishti',
    subtitle: 'Mining Subsidence Safety Hardware',
    category: 'Hardware & DSA',
    badge: '2ND PLACE · TCS MP HACKATHON',
    year: '2026',
    featured: true,
    accent: '#ef6b6b',
    mockupType: 'bhudrishti',
    image: './Asset/img/bhu-drishti-prototype-clean.jpg',
    summary:
      'Working hardware prototype combining MPU6050 6-axis sensor nodes, Arduino Mega gateway, LoRa long-range telemetry, buzzer alarm system, and a live monitoring dashboard for underground mining safety.',
    problem:
      'Subsurface coal mining triggers sudden ground subsidence and structural vibrations that endanger surface homes, farms, and workers without early warning.',
    solution:
      'Built distributed Arduino + MPU6050 (3-axis accelerometer + 3-axis gyroscope) sensor nodes embedded across soil/coal layers communicating over low-power LoRa wireless links to a central Arduino Mega alarm gateway and Raspberry Pi monitoring dashboard.',
    impact: [
      'Won 2nd Place at MP Hackathon by TCS (2026).',
      'End-to-end physical prototype with dual sensor nodes, 12V-powered LoRa gateway, and audible warning alarm.',
      'Real-time vibration and orientation anomaly streaming to a monitoring dashboard.',
    ],
    tags: ['MPU6050', 'Arduino', 'LoRa', 'IoT Sensors', 'Raspberry Pi', 'Telemetry'],
  },
  {
    id: 'crewai-orchestrator',
    index: '06',
    title: 'Dual Orchestrator AI',
    subtitle: 'CrewAI Multi-Agent System',
    category: 'AI & Agents',
    badge: 'MULTI-AGENT · 6 AGENTS',
    year: '2025',
    featured: false,
    accent: '#6aaae8',
    mockupType: 'crewai',
    image: './Asset/img/dual-orchestrator-project.png',
    summary:
      'Dual-orchestrator multi-agent chat platform routing tasks intelligently between a Writing Crew (3 agents), an Analysis Crew (3 agents), or a sequential 6-agent full pipeline.',
    problem:
      'Single monolithic prompts struggle to balance creative rewriting, summarization, technical review, data analysis, research, and fact-checking reliably in one pass.',
    solution:
      'Implemented a master router dispatching user intents across Orchestrator A (Content Rewriter, Summarizer, Clinical Reviewer) and Orchestrator B (Data Analyst, Research Specialist, Fact Checker) inside a unified Streamlit interface.',
    impact: [
      'Modular separation of 6 specialized agents across 2 domain orchestrators.',
      'Supports selective crew routing or full sequential 6-agent execution pipeline.',
      'Clean chat history UI with transparent sidebar agent directory.',
    ],
    tags: ['Python', 'CrewAI', 'Streamlit', 'Multi-Agent', 'Master Router', 'LLMs'],
  },
  {
    id: 'rag-chatbot',
    index: '07',
    title: 'RAG PDF Chatbot',
    subtitle: 'Semantic Document Q&A',
    category: 'AI & Agents',
    badge: 'LANGCHAIN · FAISS',
    year: '2025',
    featured: false,
    accent: '#5a9ae6',
    mockupType: 'rag',
    image: './Asset/img/rag-chatbot-project.png',
    summary:
      'Retrieval-Augmented Generation chatbot enabling instant semantic Q&A over uploaded PDFs using LangChain, sentence-transformers embeddings, FAISS vector indexing, and OpenAI.',
    problem:
      'Standard LLM chats hallucinate or hit context limits when answering precise questions buried inside long technical or academic PDFs.',
    solution:
      'Built a clean ingestion-to-answer pipeline extracting PDF text with pypdf, chunking documents for retrieval recall, embedding into a FAISS vector store, and grounding LLM responses strictly in top-k relevant chunks.',
    impact: [
      'Fast local vector similarity search powered by FAISS CPU & sentence-transformers.',
      'Zero-hallucination context grounding directly from uploaded PDF files.',
      'Lightweight Streamlit web app for immediate drag-and-drop testing.',
    ],
    tags: ['Python', 'LangChain', 'FAISS', 'OpenAI', 'Sentence-Transformers', 'Streamlit'],
  },
  {
    id: 'ai-text-agent',
    index: '08',
    title: 'AI Text Agent',
    subtitle: 'Document Summarizer & Q&A',
    category: 'AI & Agents',
    badge: 'CHROMADB · LANGCHAIN',
    year: '2025',
    featured: false,
    accent: '#8cbbe8',
    mockupType: 'textagent',
    image: './Asset/img/ai-text-agent-project.png',
    summary:
      'AI document analysis agent that ingests TXT and PDF files, chunks and summarizes long text, interprets key takeaways, and indexes content into ChromaDB for interactive Q&A.',
    problem:
      'Reviewing dense PDFs and raw notes manually slows down research and misses nuanced insights across sections.',
    solution:
      'Combined modular file reading, LangChain recursive splitting, structured summarization & interpretation modules, and persistent ChromaDB vector retrieval inside a clean Streamlit app.',
    impact: [
      'Handles both TXT and PDF document workflows seamlessly.',
      'Pairs high-level document interpretation with pinpoint vector-search Q&A.',
      'Modular codebase separating reader, summarizer, and RAG retrieval layers.',
    ],
    tags: ['Python', 'ChromaDB', 'LangChain', 'OpenAI', 'pypdf', 'Streamlit'],
  },
  {
    id: 'gridguard-ai',
    index: '09',
    title: 'GridGuard AI',
    subtitle: 'B2B Outreach Automation',
    category: 'AI & Agents',
    badge: 'FLASK · GROQ LLM',
    year: '2025',
    featured: false,
    accent: '#7ab8ff',
    mockupType: 'gridguard',
    image: './Asset/img/gridguard-project.png',
    summary:
      'End-to-end Flask web application that analyzes product descriptions, discovers matching companies, enriches contacts via Hunter.io, drafts personalized outreach via Groq, and sends from Gmail.',
    problem:
      'Early-stage B2B outreach requires repetitive company research, email lookup, and manual personalization across dozens of prospects.',
    solution:
      'Built a full-stack Flask + SQLAlchemy + bcrypt-authenticated workflow supporting PDF/DOCX product briefs, automated search enrichment, Groq-powered personalized drafting, and direct Gmail dispatch.',
    impact: [
      'Automates discovery → contact enrichment → AI drafting → email send in one pipeline.',
      'Supports PDF and DOCX document ingestion via pdfplumber and python-docx.',
      'Secure multi-user auth with Flask-Login, bcrypt hashing, and relational DB storage.',
    ],
    tags: ['Flask', 'Python', 'Groq AI', 'SQLAlchemy', 'Hunter.io', 'MySQL'],
  },
  {
    id: 'logicquest',
    index: '10',
    title: 'LogicQuest',
    subtitle: 'Realtime Full-Stack Web App',
    category: 'Full-Stack',
    badge: 'REACT · WEBSOCKETS',
    year: '2025',
    featured: false,
    accent: '#6aaae8',
    mockupType: 'logicquest',
    image: './Asset/img/logicquest-project.png',
    summary:
      'React + TypeScript frontend paired with an Express 5 + WebSocket backend and Supabase Auth/Postgres persistence with SQL schema migrations.',
    problem:
      'Building interactive multi-user logic challenges demands low-latency state sync alongside durable relational authentication and persistence.',
    solution:
      'Architected a decoupled Vite React TypeScript client communicating with an Express + ws realtime backend backed by Supabase Auth and PostgreSQL row-level migrations.',
    impact: [
      'Real-time bi-directional updates via WebSockets (ws).',
      'Clean SQL migration schema with Supabase Auth & PostgreSQL persistence.',
      'Strict TypeScript client with React Router navigation.',
    ],
    tags: ['React', 'TypeScript', 'Express', 'WebSockets', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'lms-microservices',
    index: '11',
    title: 'Enterprise LMS',
    subtitle: 'Spring Boot Microservices',
    category: 'Full-Stack',
    badge: 'JAVA · DOCKER',
    year: '2025',
    featured: false,
    accent: '#94b8e8',
    mockupType: 'lms',
    image: './Asset/img/lms-project.png',
    summary:
      'Distributed Learning Management System architected with Java microservices (Common, Config Server, Discovery Server, API Gateway, IAM Service), Docker infra, and a dedicated web frontend.',
    problem:
      'Monolithic education platforms become difficult to scale independently across identity, routing, configuration, and student-facing UIs.',
    solution:
      'Structured a modular multi-service architecture separating centralized configuration, service discovery, API gateway routing, and IAM authentication alongside containerized Docker deployment infrastructure.',
    impact: [
      '5 decoupled Java backend modules (Common, Config, Discovery, Gateway, IAM).',
      'Container-ready Docker infrastructure for repeatable local and cloud deployments.',
      'Clean separation of backend microservices and lms-web frontend.',
    ],
    tags: ['Java', 'Spring Boot', 'Microservices', 'API Gateway', 'Docker', 'IAM'],
  },
  {
    id: 'edumarket',
    index: '12',
    title: 'EduMarket',
    subtitle: 'Educational Marketplace Platform',
    category: 'Full-Stack',
    badge: 'LIVE ON VERCEL · 2025',
    year: '2025',
    featured: false,
    accent: '#5a9ae6',
    mockupType: 'edumarket',
    image: './Asset/img/edumarket-project.png',
    github: 'https://github.com/Krupathakkar12/edumarket-students',
    summary:
      'Multi-user educational marketplace letting students browse curated learning resources with React/TypeScript UI, role-based Node.js/Express REST APIs, and PostgreSQL/Supabase.',
    problem:
      'Students often waste time hunting scattered study materials across unverified drives and fragmented links.',
    solution:
      'Designed distinct student-facing discovery and admin management modules with Supabase authentication, role-based access control, and production CI/CD deployment on Vercel.',
    impact: [
      'Live production deployment on Vercel with Git-backed CI/CD workflow.',
      'Role-based access control separating student browsing from platform administration.',
      'SQL-backed PostgreSQL data modeling via Supabase.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Vercel'],
  },
  {
    id: 'smart-parking',
    index: '13',
    title: 'Smart Parking System',
    subtitle: 'DSA & OOP System Design',
    category: 'Hardware & DSA',
    badge: 'PYTHON · ALGORITHMS',
    year: '2025',
    featured: false,
    accent: '#a3c8f5',
    mockupType: 'parking',
    image: './Asset/img/parking-project.png',
    github: 'https://github.com/Krupathakkar12/smart-parking-software',
    summary:
      'Real-time parking slot tracking and allocation system engineered in Python using core Data Structures, Algorithms, and OOP-based entry/exit architecture.',
    problem:
      'Unstructured parking allocation causes bottlenecks, poor space utilization, and slow vehicle turnover.',
    solution:
      'Modeled vehicle entry/exit flows and slot optimization with clean object-oriented abstractions and efficient lookup structures.',
    impact: [
      'Optimized real-time slot assignment and space utilization tracking.',
      'Strong demonstration of OOP design patterns and DSA fundamentals.',
    ],
    tags: ['Python', 'Data Structures', 'Algorithms', 'OOP', 'System Design'],
  },
];

export const SKILLS_BUBBLES = [
  // dark (Languages & Core)
  { label: 'Python', cat: 'ai', tone: 'dark', size: 88 },
  { label: 'TypeScript', cat: 'lang', tone: 'dark', size: 96 },
  { label: 'React.js', cat: 'web', tone: 'dark', size: 86 },
  { label: 'Qdrant', cat: 'data', tone: 'dark', size: 80 },
  { label: 'LangChain', cat: 'ai', tone: 'dark', size: 94 },
  { label: 'FastAPI', cat: 'web', tone: 'dark', size: 82 },
  { label: 'Node.js', cat: 'web', tone: 'dark', size: 82 },
  { label: 'PostgreSQL', cat: 'data', tone: 'dark', size: 98 },

  // blue (AI / Web)
  { label: 'JavaScript', cat: 'lang', tone: 'blue', size: 92 },
  { label: 'Supabase', cat: 'data', tone: 'blue', size: 88 },
  { label: 'Express.js', cat: 'web', tone: 'blue', size: 86 },
  { label: 'SQL', cat: 'lang', tone: 'blue', size: 68 },
  { label: 'CrewAI', cat: 'ai', tone: 'blue', size: 78 },
  { label: 'FAISS', cat: 'ai', tone: 'blue', size: 72 },
  { label: 'ChromaDB', cat: 'data', tone: 'blue', size: 88 },
  { label: 'Tailwind', cat: 'web', tone: 'blue', size: 78 },

  // pale (ML / Data)
  { label: 'Pandas', cat: 'ai', tone: 'pale', size: 76 },
  { label: 'NumPy', cat: 'ai', tone: 'pale', size: 74 },
  { label: 'scikit-learn', cat: 'ai', tone: 'pale', size: 96 },
  { label: 'Flask', cat: 'web', tone: 'pale', size: 70 },
  { label: 'REST APIs', cat: 'web', tone: 'pale', size: 84 },
  { label: 'Embeddings', cat: 'ai', tone: 'pale', size: 94 },
  { label: 'NetworkX', cat: 'ai', tone: 'pale', size: 84 },
  { label: 'OOP', cat: 'lang', tone: 'pale', size: 64 },

  // light outlined (Tools & CS)
  { label: 'Git & GitHub', cat: 'data', tone: 'light', size: 92 },
  { label: 'Vercel', cat: 'data', tone: 'light', size: 74 },
  { label: 'DSA', cat: 'lang', tone: 'light', size: 64 },
  { label: 'C / C++', cat: 'lang', tone: 'light', size: 76 },
  { label: 'MySQL', cat: 'data', tone: 'light', size: 74 },
  { label: 'Java', cat: 'lang', tone: 'light', size: 66 },
  { label: 'Docker', cat: 'data', tone: 'light', size: 74 },
  { label: 'Streamlit', cat: 'ai', tone: 'light', size: 84 },
];

export const SKILL_LEGEND = [
  { key: 'dark', label: 'Core & AI Stack', color: '#0f172a' },
  { key: 'blue', label: 'Full-Stack & Vector', color: '#5f9ee2' },
  { key: 'pale', label: 'ML & Data Science', color: '#b7d4f2' },
  { key: 'light', label: 'Tools & CS', color: '#ffffff', border: true },
];

export const JOURNEY_MILESTONES = [
  {
    id: 'hackathons-2026',
    year: '2026',
    displayYear: '2026',
    angle: 0,
    tag: 'RECOGNITION · 2026',
    title: '2× National Hackathon Winner',
    org: 'SU National Level Hackathon & MP Hackathon by TCS',
    period: '2026',
    summary:
      'Won 1st Place at SU National Level Hackathon 2026 for CLOZZY (AI Smart Wardrobe with Qdrant vector search) and 2nd Place at MP Hackathon by TCS 2026 for Bhu-Drishti (MPU6050 LoRa mining safety prototype).',
    highlights: [
      '1st Place — CLOZZY AI Wardrobe Recommendation System',
      '2nd Place — Bhu-Drishti Hardware Prototype',
      'Selected among Top 100 students nationwide to visit Microsoft Noida',
    ],
  },
  {
    id: 'ai-eng-2025',
    year: '2025',
    displayYear: '2025',
    angle: 60,
    tag: 'EXPERIENCE · REMOTE',
    title: 'AI Engineer',
    org: 'Tech Extensor (Remote)',
    period: 'Jan 2025 – Present',
    summary:
      'Contributing to live client applications and AI systems across React/TypeScript front-ends, Node.js/Python APIs, PostgreSQL data layers, and multi-service AI diagnosis tooling within an Agile sprint cycle.',
    highlights: [
      'Built streaming React/SSE RCA interfaces & modular AI workflows',
      'Collaborated on code reviews, debugging, Git workflow & SDLC docs',
      'Delivered end-to-end features across front-end, back-end & data layers',
    ],
  },
  {
    id: 'swe-2024',
    year: '2024',
    dialLabel: '2024 · SWE',
    displayYear: '2024',
    angle: 120,
    tag: 'EXPERIENCE · REMOTE',
    title: 'Software Engineer',
    org: 'Tech Extensor (Remote)',
    period: 'Jun 2024 – Dec 2024',
    summary:
      'Engineered responsive web interfaces with HTML, CSS, JavaScript, and React — translating design systems into cross-device layouts and integrating back-end REST APIs and SQL data sources.',
    highlights: [
      'Delivered responsive, accessible UI across desktop and mobile',
      'Integrated REST APIs and resolved UI/functional defects in Agile teams',
      'Progressed from front-end execution to full-stack feature ownership',
    ],
  },
  {
    id: 'bca-2024',
    year: '2024',
    dialLabel: '2024 · BCA',
    displayYear: '2024',
    angle: 180,
    tag: 'EDUCATION · UNDERGRAD',
    title: 'BCA — AI & ML Specialization',
    org: 'Sir Padampat Singhania University, Udaipur',
    period: 'Jun 2024 – Present',
    summary:
      'Maintaining a 9.0 / 10 CGPA across semesters (Sem 1: 8.9 · Sem 2: 9.0 · Sem 3: 9.3 · Sem 4: 9.0) while serving as Student Mentor in the Programming Club and Campus Ambassador.',
    highlights: [
      'Consistent academic excellence — 9.0/10 cumulative CGPA',
      'Student Mentor — Programming Club, SPSU',
      'Executive Member — Tourism Club & Event Organizer, SPSU',
    ],
  },
  {
    id: 'xii-2023',
    year: '2023',
    displayYear: '2023',
    angle: 240,
    tag: 'EDUCATION · HIGHER SECONDARY',
    title: 'Class XII — Commerce Stream',
    org: 'Anant School of Excellence, Ahmedabad',
    period: 'Apr 2023 – Apr 2024',
    summary:
      'Completed higher secondary education with 76.80% aggregate while building early foundations in programming, analytics, and problem solving.',
    highlights: [
      '76.80% aggregate in Commerce Stream',
      'Developed analytical and structured business-logic mindset',
    ],
  },
  {
    id: 'x-2021',
    year: '2021',
    displayYear: '2021',
    angle: 300,
    tag: 'EDUCATION · SECONDARY',
    title: 'Class X — Secondary School',
    org: 'Gyanjyot Public School, Ahmedabad',
    period: 'Apr 2021 – Apr 2022',
    summary:
      'Secured 82.83% aggregate, demonstrating strong fundamentals across mathematics, computer applications, and analytical reasoning.',
    highlights: [
      '82.83% aggregate score',
      'Active participation in school-level academic initiatives',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: '1st Place — SU National Level Hackathon 2026',
    detail: 'CLOZZY · AI Smart Wardrobe & Qdrant Search',
    year: '2026',
    kind: 'Award',
  },
  {
    title: '2nd Place — MP Hackathon by TCS',
    detail: 'Bhu-Drishti · MPU6050 LoRa Mining Hardware',
    year: '2026',
    kind: 'Award',
  },
  {
    title: 'Microsoft Office Visit (Noida, Delhi NCR)',
    detail: 'Selected among Top 100 students across India',
    year: '2025',
    kind: 'Honor',
  },
  {
    title: 'Microsoft Certified — Fundamentals of Generative AI',
    detail: 'Machine Learning & Fundamental AI Concepts',
    year: 'Microsoft',
    kind: 'Certification',
  },
  {
    title: 'Microsoft Certified — Copilot for Creative Design',
    detail: 'AI Productivity & Design Workflows',
    year: 'Microsoft',
    kind: 'Certification',
  },
  {
    title: 'Google Analytics Certified',
    detail: 'Digital Analytics & Measurement',
    year: 'Google',
    kind: 'Certification',
  },
  {
    title: 'SEBI Investor Awareness Certification',
    detail: 'National Institute of Securities Markets (NISM)',
    year: 'NISM',
    kind: 'Certification',
  },
  {
    title: 'Campus Ambassador & Programming Club Mentor',
    detail: 'Leadership, Mentoring & Event Organization · SPSU',
    year: 'SPSU',
    kind: 'Leadership',
  },
];
