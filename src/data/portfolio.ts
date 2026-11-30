export const profile = {
  name: 'Sk Saruk Ali',
  title: 'Node.js Backend Developer | AI-Enabled Backend Developer',
  experience: '2+ years professional experience',
  location: 'Kolaghat, West Bengal, India',
  email: 'saruksoft2000@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/sk-saruk-ali-b6723a207',
  githubUrl: 'https://github.com/SKSARUK10',
  availability: 'Immediate Joiner',
  openToRelocate: [
    'Kolkata',
    'Bhubaneswar',
    'Bengaluru',
    'Hyderabad',
    'Gurugram',
    'Chennai',
    'Kochi',
    'Mumbai',
    'Delhi NCR',
  ],
  resumeUrl: '', // TODO: Replace with actual resume URL
  tagline: 'Building production REST APIs, scalable Node.js backend systems, and practical AI-powered solutions.',
  supportingText:
    '2+ years of professional experience with Node.js, Express.js, PostgreSQL, MongoDB, Redis, and Stripe - now building with Python, FastAPI, and LangChain.',
  heroTechChips: [
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Stripe',
    'Python',
    'FastAPI',
    'LangChain',
    'React',
    'Next.js',
  ],
};

export const aboutText = {
  primary:
    'Node.js Backend Developer with 2+ years of professional experience in backend engineering, REST API development, database architecture, authentication, RBAC, and scalable application development.',
  domains:
    'Worked on production applications across gaming, HR management, healthcare directories, civic-tech, and mobile platforms.',
  ai:
    'Also building practical experience with Python and AI/LLM application development, including OpenAI API integrations, AI agents, tool/function calling, RAG, MCP, LangChain, FastAPI, and CrewAI.',
  aiNote:
    'AI and LLM engineering, built on 2+ years of production backend experience.',
};

export const experiences = [
  {
    company: 'Teamgrid Solutions Private Limited',
    role: 'Associate Application Developer',
    period: 'July 2024 - Present',
    location: 'Greater Kolkata Area, India',
    current: true,
    responsibilities: [
      'Developed production applications using Node.js, Express.js, React.js, Next.js, REST APIs, and databases, contributing across backend services and React-based frontend features.',
      'Designed and developed the backend for Bracketocracy, a gaming tournament ecosystem supporting 64-team tournaments, automated match progression, score updates, and round advancement from play-in through championship stages.',
      'Implemented dynamic zone-based pairing and tournament progression logic.',
      'Architected a multi-tenant HR Management System using MongoDB, including employee, role, and permission management.',
      'Implemented JWT authentication and Role-Based Access Control (RBAC) across multiple organizations.',
      'Developed backend services for HerPlan, a childcare platform containing 4,000+ provider listings, with search, filtering, and geolocation-based queries using PostgreSQL.',
      'Applied database indexing and query optimization for HerPlan, achieving sub-200ms API response times under load.',
      'Engineered Supabase-powered Bible mobile applications with offline-first synchronization, Row Level Security (RLS), and real-time subscriptions.',
      'Developed legislator scorecard systems for processing and exposing structured legislative voting data through REST APIs.',
      'Applied Redis and in-memory caching strategies, along with database query optimization, to improve API response times and system throughput.',
    ],
  },
  {
    company: 'OS4ED - Open Solutions for Education, Inc.',
    role: 'Full-Stack Developer (Trainee)',
    period: 'June 2023 - March 2024',
    location: 'Kolkata, West Bengal, India',
    current: false,
    responsibilities: [
      'Contributed to full-stack feature development for open-source education platforms using the MERN stack.',
      'Developed REST API endpoints using Node.js.',
      'Contributed to React-based user interface components.',
      'Integrated third-party APIs and authentication flows.',
      'Worked in an Agile development environment.',
      'Gained experience with production deployment and code review workflows.',
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  status?: 'Completed' | 'In Progress' | 'In Development';
  label?: string;
  description: string;
  contribution?: string;
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudy: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'bracketocracy',
    name: 'Gaming Tournament Platform',
    category: 'Gaming / Tournament Platform',
    description:
      'Bracketocracy backend for a gaming tournament ecosystem: 64-team brackets, automated match progression, score updates, and round-by-round advancement.',
    contribution: 'Designed and developed backend functionality and tournament progression logic.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    highlights: [
      'Tournament progression logic',
      'Dynamic zone-based pairing',
      'Match progression automation',
      'Score updates',
      'Automated round advancement',
      '64-team bracket support',
    ],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    caseStudy:
      'Bracketocracy required a backend capable of managing complex tournament state machines. The system handles 64-team brackets with play-in rounds, automated match progression, zone-based pairing, and championship advancement. The backend exposes REST APIs for tournament creation, match scoring, and real-time bracket updates. The core challenge was designing tournament progression logic that correctly handles edge cases like bye rounds, zone assignments, and concurrent match states.',
  },
  {
    id: 'hr-system',
    name: 'Multi-tenant HR Management System',
    category: 'HR / SaaS',
    description:
      'Multi-tenant HR management platform covering employee, role, organization, and permission management with complete data isolation per tenant.',
    contribution: 'Architected multi-tenant data isolation, JWT authentication, and RBAC across organizations.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'],
    highlights: [
      'Multi-tenant architecture',
      'JWT authentication',
      'Role-Based Access Control (RBAC)',
      'Organization-level data isolation',
      'Permission management',
      'Employee & role management',
    ],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    caseStudy:
      'The HR system was architected for multi-tenancy from the ground up, ensuring complete data isolation between organizations. MongoDB\'s document model allowed flexible schema design for employee records, roles, and permissions. JWT-based authentication combined with RBAC ensured users could only access resources within their organization and permission scope. The permission system supports granular role definitions, allowing administrators to configure access at module, action, and resource levels.',
  },
  {
    id: 'herplan',
    name: 'Childcare Directory Platform',
    category: 'Healthcare / Directory Platform',
    description:
      'HerPlan backend services for a childcare provider directory with 4,000+ listings, advanced search, filtering, and geolocation-based queries.',
    techStack: ['Node.js', 'PostgreSQL', 'REST APIs'],
    highlights: [
      '4,000+ provider listings',
      'Geolocation-based queries',
      'Advanced search & filtering',
      'Database indexing',
      'Query optimization',
      'Sub-200ms API response times under load',
    ],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    caseStudy:
      'HerPlan required efficient querying across 4,000+ provider listings with geolocation-based search. PostgreSQL was chosen for its robust geospatial query support. Database indexing on frequently queried columns (location, category, availability) combined with query optimization techniques brought API response times to sub-200ms under load. The backend supports complex filtering combinations including proximity, service type, and availability - all served through clean REST API endpoints.',
  },
  {
    id: 'bible-app',
    name: 'Bible Mobile App',
    category: 'Mobile / Offline-first',
    description:
      'Cross-device Bible mobile apps with offline-first synchronization, Row Level Security, realtime subscriptions, and SQLite persistence.',
    contribution: 'Built the offline-first sync layer with Supabase RLS, realtime subscriptions, and local SQLite storage.',
    techStack: ['React Native', 'Supabase', 'SQLite'],
    highlights: [
      'Offline-first synchronization',
      'Row Level Security (RLS)',
      'Real-time subscriptions',
      'Cross-device content access',
      'Local persistence with SQLite',
      'React Native + Supabase architecture',
    ],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    caseStudy:
      'The Bible mobile apps were built with an offline-first architecture, allowing users to access content without connectivity. Supabase provides the backend layer with Row Level Security ensuring users only see authorized content. Real-time subscriptions push updates when connectivity is restored. SQLite handles local persistence, with a sync layer reconciling local and remote state. The architecture ensures a seamless experience whether online or offline.',
  },
  {
    id: 'legislator-scorecard',
    name: 'Legislator Scorecard Platform',
    category: 'Civic Tech',
    description:
      'Backend APIs and an admin dashboard UI for a legislator scorecard platform, covering senators, representatives, votes, activities, and scorecard publishing.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT', 'React', 'Vite', 'Tailwind CSS'],
    highlights: [
      'Contributed API integration and UI features to the admin dashboard (React, Vite, Tailwind CSS)',
      'Senator & representative CRUD',
      'Votes & activities management',
      'Admin / Editor review-and-publish workflow',
      'JWT auth middleware & role permissions',
      'Quorum API integration',
      'File uploads & bulk operations',
    ],
    githubUrl: 'https://github.com/tgs-saruk/Scorecard_Backend',
    liveUrl: '',
    caseStudy:
      'The scorecard backend is a layered Node.js/Express service with config, controllers, models, routes, middlewares, validation, and helper modules over MongoDB (Mongoose). It supports a two-role workflow: editors draft changes to senators, representatives, votes, and activities, while admins review, approve, publish, or reject - only admins can delete records or publish live. Legislator, bill, and vote data is fetched from the Quorum API, with JWT-protected endpoints, file uploads, bulk update helpers, and cleanup scripts keeping the dataset consistent. I contributed API integration and UI features to the admin dashboard built with React, Vite, and Tailwind CSS, on top of these APIs.',
  },
  {
    id: 'documind-ai',
    name: 'DocuMind AI',
    category: 'AI / RAG',
    status: 'Completed',
    label: 'Personal Project',
    description:
      'AI document assistant that lets you upload PDF, CSV, XLS, and XLSX files and ask questions in plain language. Answers are grounded in the document and include source page or sheet references.',
    techStack: ['React', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB', 'FAISS'],
    highlights: [
      'Three-service architecture: React, Node.js/Express, FastAPI',
      'RAG pipeline: PDF -> chunks -> embeddings -> FAISS -> LLM',
      'Answers with source / page citations',
      'FastAPI AI service with health checks, config, CORS, and tests',
      'Multi-format upload: PDF, CSV, XLS, and XLSX',
      'Source page and sheet references on every answer',
    ],
    githubUrl: 'https://github.com/SKSARUK10/documind-ai',
    liveUrl: '',
    caseStudy:
      'DocuMind AI separates the system into three services: a React and Vite frontend, a Node.js and Express backend, and a Python FastAPI AI service. The AI service handles document processing, chunking, embeddings, FAISS retrieval, and LLM answers. Page and sheet references are kept through extraction and chunking, so each answer can cite its source. The project is complete and supports PDF, CSV, XLS, and XLSX uploads.',
  },
  {
    id: 'visa-application-backend',
    name: 'Visa Application Management Backend',
    category: 'Backend / Workflow',
    status: 'In Development',
    label: 'MVP',
    description:
      'Backend for a visa application management MVP. Handles payments, accounts, applicant forms, and staff approval, with Stripe Checkout and signature-verified webhooks.',
    techStack: ['Node.js', 'Express 5', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'BullMQ', 'Stripe'],
    highlights: [
      'Stripe Checkout with signature-verified, deduplicated webhooks and a capped-retry stale-event sweeper',
      'Record-first payment handling: late or amount-mismatched payments go to staff review',
      'Idempotent admin approval that creates exactly one order',
      'JWT authentication, single-use hashed activation links, and ownership checks',
      'Redis-backed rate limiting on login, activation, and staff routes',
      '88 automated integration tests',
    ],
    githubUrl: '',
    liveUrl: '',
    caseStudy:
      'The Visa Application Management Backend is an MVP in development. It handles payments, accounts, applicant forms, and staff approval. Payments use Stripe Checkout with signature-verified, deduplicated webhooks and a capped-retry stale-event sweeper. A record-first payment flow routes late or amount-mismatched payments to staff review. Admin approval is idempotent and creates exactly one order. Authentication uses JWT, single-use hashed activation links, and ownership checks, with Redis-backed rate limiting on login, activation, and staff routes. The project has 88 automated integration tests.',
  },
  {
    id: 'ai-meeting-summarizer',
    name: 'AI Meeting Summarizer Agent',
    category: 'AI / LLM',
    label: 'Personal Project',
    description:
      'A Python-based AI agent using the OpenAI API to process meeting transcripts and generate structured meeting summaries.',
    techStack: ['Python', 'OpenAI API', 'AI Agent'],
    highlights: [
      'Transcript processing',
      'Structured output generation',
      'AI agent workflow',
      'File-based output generation',
    ],
    githubUrl: '',
    liveUrl: '',
    caseStudy:
      'Built a Python-based AI agent that takes meeting transcripts as input, processes them through the OpenAI API, and generates structured meeting summaries including key decisions, action items, and discussion points. The agent produces file-based output for easy sharing and archival.',
  },
  {
    id: 'csv-query-agent',
    name: 'AI Data Query Agent',
    category: 'AI / LLM',
    label: 'Personal Project',
    description:
      'An AI agent capable of working with CSV and Excel datasets, answering natural-language questions about the data.',
    techStack: ['Python', 'OpenAI API', 'Tool / Function Calling'],
    highlights: [
      'Natural-language to data operations',
      'Filtering records',
      'Aggregating salary data',
      'Sorting by seniority',
      'Summary report generation',
    ],
    githubUrl: '',
    liveUrl: '',
    caseStudy:
      'Built an AI agent that accepts CSV and Excel datasets and answers natural-language questions. Using tool/function calling, the agent translates user queries into data operations - filtering records, aggregating salary data, sorting employees by seniority - and generates natural-language summary reports from the results.',
  },
  {
    id: 'database-agent',
    name: 'Database Agent',
    category: 'AI / LLM',
    label: 'Personal Project',
    description:
      'An AI-powered database agent that allows users to interact with database records through natural-language prompts.',
    techStack: ['Python', 'OpenAI / GenAI', 'Database'],
    highlights: [
      'Natural-language database interaction',
      'LLM reasoning',
      'Tool/function execution',
      'Adding records',
      'Displaying records',
      'AI-driven workflow',
    ],
    githubUrl: '',
    liveUrl: '',
    caseStudy:
      'Built an AI-powered database agent that enables natural-language interaction with database records. Users can add records, display records, and perform operations through conversational prompts. The agent uses LLM reasoning to interpret intent and executes tool/function calls to perform the corresponding database operations.',
  },
];

export const aiProgression = [
  { stage: 'Node.js / Backend Engineering', status: 'Professional' },
  { stage: 'Python', status: 'Building' },
  { stage: 'OpenAI API', status: 'Building' },
  { stage: 'AI Agents', status: 'Building' },
  { stage: 'Tool / Function Calling', status: 'Building' },
  { stage: 'RAG / MCP', status: 'Learned' },
  { stage: 'FastAPI / CrewAI', status: 'Learned' },
];

export const aiTechnologies = [
  { name: 'OpenAI API', status: 'Building' },
  { name: 'Generative AI', status: 'Building' },
  { name: 'LLM-powered Applications', status: 'Building' },
  { name: 'Python AI Agents', status: 'Building' },
  { name: 'Tool / Function Calling', status: 'Building' },
  { name: 'Prompt Engineering', status: 'Building' },
  { name: 'RAG', status: 'Learned' },
  { name: 'FAISS', status: 'Learned' },
  { name: 'MCP', status: 'Learned' },
  { name: 'LangChain', status: 'Learned' },
  { name: 'FastAPI', status: 'Learned' },
  { name: 'CrewAI', status: 'Learned' },
];

export const skills = {
  programming: ['JavaScript ES6+', 'TypeScript', 'Python', 'SQL'],
  frontend: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'React Native'],
  backend: [
    'Node.js',
    'Express.js',
    'REST APIs',
    'API Integration',
    'GraphQL',
    'Microservices',
    'JWT Authentication',
    'OAuth2',
    'RBAC',
  ],
  databases: [
    'MongoDB',
    'PostgreSQL',
    'Supabase',
    'Redis',
    'Database Schema Design',
    'Query Optimization',
    'Supabase RLS',
    'Realtime Subscriptions',
  ],
  ai: [
    'OpenAI API',
    'Generative AI',
    'LLM Applications',
    'Python AI Agents',
    'Tool / Function Calling',
    'Natural-language Data Query Agents',
    'CSV/Excel Data Agents',
    'Database Agents',
    'Prompt Engineering',
    'RAG',
    'MCP',
    'LangChain',
    'FastAPI',
    'CrewAI',
  ],
  devops: ['Git', 'GitHub', 'Docker', 'CI/CD (Basic)', 'AWS (Basic)', 'Linux', 'PM2', 'Agile/Scrum'],
};

export const highlights = [
  { value: '2+', label: 'Years Professional Experience' },
  { value: '64', label: 'Teams per Tournament Backend' },
  { value: '4,000+', label: 'Provider Listings' },
  { value: '<200ms', label: 'API Response Under Load' },
  { value: 'Multi-Tenant', label: 'HR Architecture' },
  { value: 'JWT + RBAC', label: 'Auth Implementation' },
  { value: 'Redis', label: 'Caching & Optimization' },
  { value: 'Offline-first', label: 'Mobile Applications' },
];

export const education = [
  {
    institution: 'Maulana Abul Kalam Azad University of Technology (MAKAUT), WB',
    degree: 'Bachelor of Technology',
    field: 'Electronics Communication & Engineering',
    period: '2021 - 2024',
  },
  {
    institution: 'WBSCT&VE&SD',
    degree: 'Diploma',
    field: 'Computer Science',
    period: '2017 - 2020',
  },
];

export const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Skills', href: 'skills' },
  { label: 'AI', href: 'ai' },
  { label: 'Contact', href: 'contact' },
];

export const architectureSteps = {
  web: [
    { label: 'Client', detail: 'Browser / Mobile App' },
    { label: 'React / React Native', detail: 'UI Layer' },
    { label: 'REST / GraphQL API', detail: 'API Gateway' },
    { label: 'Node.js / Express.js', detail: 'Application Server' },
    { label: 'Business Logic', detail: 'Services & Middleware' },
    { label: 'MongoDB / PostgreSQL', detail: 'Data Layer' },
    { label: 'Redis / External APIs', detail: 'Caching & Integration' },
  ],
  ai: [
    { label: 'User', detail: 'Natural Language Input' },
    { label: 'LLM', detail: 'Reasoning Engine' },
    { label: 'Tool / Function Calling', detail: 'Action Dispatch' },
    { label: 'Database / Files / APIs', detail: 'Data Sources' },
    { label: 'Structured Result', detail: 'Processed Output' },
    { label: 'Natural Language Response', detail: 'User-Facing Answer' },
  ],
};
