export type SectionId = 'home' | 'projects' | 'pipeline' | 'stack' | 'contact';

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  responsibility: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  architecture: ArchitectureLayer[];
}

export interface PipelinePhase {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  deliverables: string[];
  linkedProjectId: string;
}

export type StackCategory = 'all' | 'web-mobile' | 'data-backend' | 'ai-cloud';

export interface SkillGroup {
  id: string;
  title: string;
  category: Exclude<StackCategory, 'all'>;
  column: 'left' | 'right';
  items: string[];
}

export const SECTION_ANCHORS: {
  id: SectionId;
  label: string;
  targetProgress: number;
  range: [number, number];
}[] = [
  { id: 'home', label: 'Home', targetProgress: 0.0, range: [0.0, 0.21] },
  { id: 'projects', label: 'Projects', targetProgress: 0.31, range: [0.21, 0.47] },
  { id: 'pipeline', label: 'Pipeline', targetProgress: 0.58, range: [0.47, 0.7] },
  { id: 'stack', label: 'Stack', targetProgress: 0.77, range: [0.7, 0.86] },
  { id: 'contact', label: 'Contact', targetProgress: 0.96, range: [0.86, 1.01] },
];

export const PROFILE = {
  name: 'Priyadarsini Saravanane',
  role: 'Full-Stack & AI Engineer',
  location: 'Puducherry, India',
  email: 'priyadarsinisaravanane@gmail.com',
  githubUrl: 'https://github.com/PriyadarsiniSaravanane',
  linkedinUrl: 'https://linkedin.com/in/priyadarsini-saravanane',
  headlineLead: 'Engineering reliable',
  headlineItalic: 'full-stack & AI systems',
  headlineTail: 'from schema to production.',
  bio: 'Computer Science undergraduate building production-deployed web platforms, multi-service backends, and Python ML pipelines with disciplined code quality and agile execution.',
  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'Sri Manakula Vinayagar Engineering College (SMVEC)',
    period: 'Sep 2024 – May 2028',
    location: 'Puducherry, India',
    cgpa: '7.9 / 10',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Object-Oriented Programming (Java)',
      'Computer Networks',
      'Database Management Systems',
      'Systems Programming (C)',
    ],
  },
  experience: {
    role: 'AI/ML Intern',
    company: 'Twilight Solutions',
    period: 'Nov 2026',
    mode: 'Remote',
    certification: 'Anthropic AI Fluency Certified',
    summary:
      'Engineered an end-to-end Intelligent Athlete Market Value Prediction Engine using Python ML pipelines and sports performance datasets, delivering measurable valuation accuracy on held-out test sets.',
    bullets: [
      'Owned full lifecycle deliverables independently in an async agile team — from raw dataset preprocessing and feature engineering to model evaluation.',
      'Applied structured prompt engineering and AI workflow design to streamline model interaction and cut manual evaluation overhead during testing phases.',
      'Earned the Anthropic AI Fluency certification while shipping production-ready evaluation workflows.',
    ],
  },
  certifications: ['AWS Academy Certified', 'Anthropic AI Fluency'],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neuronnook',
    title: 'NeuronNook',
    subtitle: 'Unified Cloud Dashboard',
    year: 'Personal Project',
    role: 'Full-Stack Architecture & UI',
    repoUrl: 'https://github.com/bala-murugan29/NeuronNook',
    liveUrl: 'https://neuron-nook.vercel.app',
    summary:
      'Production web application unifying Google and Microsoft cloud services behind one responsive interface with multi-provider OAuth authentication.',
    stack: ['Next.js', 'React', 'TypeScript', 'Google & Microsoft OAuth', 'Vercel'],
    highlights: [
      'Built and deployed a live production platform allowing users to connect, authenticate, and manage Google and Microsoft cloud resources from one unified workspace.',
      'Implemented secure multi-provider OAuth token flows across external enterprise APIs.',
      'Architected a modular, component-driven Next.js App Router frontend strictly typed in TypeScript (97%+ of the codebase).',
    ],
    architecture: [
      {
        layer: 'Client & Design System',
        components: ['Next.js App Router', 'React', 'TypeScript'],
        responsibility: 'Responsive workspace views, state isolation, and accessible component primitives.',
      },
      {
        layer: 'Auth & Provider Gateway',
        components: ['OAuth 2.0', 'Google APIs', 'Microsoft Graph APIs'],
        responsibility: 'Multi-provider sign-in, scoped consent handling, and unified session state.',
      },
      {
        layer: 'Edge Deployment',
        components: ['Vercel Edge Network', 'Environment Secrets'],
        responsibility: 'Zero-downtime production builds and low-latency asset delivery.',
      },
    ],
  },
  {
    id: 'nexus-lab',
    title: 'Nexus-Lab',
    subtitle: 'Autonomous AI Cognitive Environment',
    year: 'Personal Project',
    role: 'Monorepo & Graph Systems',
    repoUrl: 'https://github.com/bala-murugan29/Nexus-Lab',
    summary:
      'Multi-package Turborepo cognitive platform pairing a Neo4j multimodal knowledge graph, PostgreSQL/Prisma persistence, and real-time Socket.io streaming.',
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Neo4j', 'Socket.io', 'Turborepo', 'Docker'],
    highlights: [
      'Designed a production-ready Turborepo monorepo (core, database, ai-engine, ui) with a Neo4j knowledge-graph engine structuring incoming multimodal data.',
      'Built the relational data layer with Prisma ORM over PostgreSQL, real-time Socket.io event channels, and secure OAuth user-profile handling.',
      'Containerized local services with Docker Compose and authored complete API, architecture, and setup docs with CI lint/type-check/test scripts.',
    ],
    architecture: [
      {
        layer: 'Monorepo Packages',
        components: ['Turborepo', 'ui (Next.js 14)', 'core', 'ai-engine'],
        responsibility: 'Shared TypeScript contracts, cognitive orchestration, and live reactive UI.',
      },
      {
        layer: 'Realtime & Auth Layer',
        components: ['Socket.io', 'OAuth', 'Node.js'],
        responsibility: 'Bi-directional streaming updates and dynamic user-profile session management.',
      },
      {
        layer: 'Dual Graph + Relational Store',
        components: ['Neo4j', 'PostgreSQL', 'Prisma ORM'],
        responsibility: 'Multimodal knowledge-graph traversal alongside ACID relational records.',
      },
      {
        layer: 'Container & CI Runtime',
        components: ['Docker Compose', 'Lint / Type-Check / Test Scripts'],
        responsibility: 'Reproducible local orchestration and automated verification across workspaces.',
      },
    ],
  },
  {
    id: 'rakshayatra',
    title: 'RakshaYatra',
    subtitle: 'AI Smart Logistics & Risk-Aware Routing',
    year: 'Personal Project',
    role: 'Geospatial ML & Mobile Systems',
    repoUrl: 'https://github.com/Bala-murugan29/RakshaYatra',
    summary:
      'Risk-aware logistics and route optimization system combining XGBoost hazard prediction, FastAPI geospatial services, PostGIS corridors, and a Flutter MapLibre client.',
    stack: ['Python', 'FastAPI', 'Flutter', 'XGBoost', 'PostgreSQL', 'PostGIS', 'MongoDB', 'MapLibre', 'Docker'],
    highlights: [
      'Built a low-latency Python FastAPI inference service powered by XGBoost models to score corridor risk and dynamically recompute safe logistics routes.',
      'Modeled road networks and spatial hazard polygons with PostgreSQL/PostGIS paired with MongoDB for flexible telemetry and incident logs.',
      'Shipped a cross-platform Flutter mobile interface rendering interactive MapLibre vector tiles with Dockerized service orchestration.',
    ],
    architecture: [
      {
        layer: 'Mobile Mapping Client',
        components: ['Flutter', 'MapLibre GL'],
        responsibility: 'Cross-platform driver and dispatcher routing interface with live risk overlays.',
      },
      {
        layer: 'Inference & Routing API',
        components: ['Python', 'FastAPI', 'XGBoost'],
        responsibility: 'Gradient-boosted risk scoring and risk-weighted route selection endpoints.',
      },
      {
        layer: 'Geospatial & Telemetry Data',
        components: ['PostgreSQL + PostGIS', 'MongoDB'],
        responsibility: 'Spatial corridor indexing alongside unstructured route telemetry streams.',
      },
      {
        layer: 'Service Packaging',
        components: ['Docker'],
        responsibility: 'Portable multi-container deployment for ML API and spatial databases.',
      },
    ],
  },
];

export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    id: 'modeling',
    index: '01',
    title: 'Problem & Data Modeling',
    domain: 'Data',
    summary:
      'Every system begins with clear domain boundaries—structuring relational entities in PostgreSQL/Prisma, spatial road corridors in PostGIS, and multimodal relationships in Neo4j.',
    deliverables: ['Relational & Graph Schemas', 'PostGIS Spatial Indexing', 'Clean Feature Datasets'],
    linkedProjectId: 'nexus-lab',
  },
  {
    id: 'ml-engines',
    index: '02',
    title: 'ML & Cognitive Engines',
    domain: 'AI / ML',
    summary:
      'Training and evaluating predictive pipelines with Python and XGBoost alongside structured prompt engineering and autonomous AI workflows tested on held-out benchmarks.',
    deliverables: ['Python ML Pipelines', 'XGBoost Risk & Valuation Models', 'Prompt & Agent Workflows'],
    linkedProjectId: 'rakshayatra',
  },
  {
    id: 'fullstack-apis',
    index: '03',
    title: 'Full-Stack APIs & Sync',
    domain: 'Systems',
    summary:
      'Connecting FastAPI, Node.js, and Socket.io services to strictly typed Next.js App Router and Flutter interfaces with multi-provider OAuth authentication.',
    deliverables: ['REST & Realtime Socket.io APIs', 'Google & Microsoft OAuth', 'Type-Safe Next.js & Flutter UI'],
    linkedProjectId: 'neuronnook',
  },
  {
    id: 'deployment',
    index: '04',
    title: 'Containerized Deployment',
    domain: 'Cloud',
    summary:
      'Packaging reproducible multi-service architectures with Docker Compose, monorepo CI checks, AWS/Azure foundations, and live Vercel production builds.',
    deliverables: ['Docker Compose Stacks', 'Monorepo Lint & Type Checks', 'Production Cloud Rollouts'],
    linkedProjectId: 'nexus-lab',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    category: 'web-mobile',
    column: 'left',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'Java', 'C'],
  },
  {
    id: 'web-apis',
    title: 'Web & APIs',
    category: 'web-mobile',
    column: 'left',
    items: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Vue.js', 'HTML5 / CSS3'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    category: 'web-mobile',
    column: 'left',
    items: ['Flutter', 'React Native', 'MapLibre'],
  },
  {
    id: 'data',
    title: 'Data & Persistence',
    category: 'data-backend',
    column: 'right',
    items: ['PostgreSQL', 'PostGIS', 'Prisma ORM', 'Neo4j', 'MongoDB', 'SQL'],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Tooling',
    category: 'ai-cloud',
    column: 'right',
    items: ['AWS (Academy Certified)', 'Microsoft Azure', 'Docker', 'Turborepo', 'Git / GitHub', 'CI/CD', 'Agile / Scrum'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    category: 'ai-cloud',
    column: 'right',
    items: ['ML Pipelines', 'XGBoost', 'AI Agents', 'LLM Integration', 'Prompt Engineering'],
  },
];
