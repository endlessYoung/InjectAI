export const SITE = {
  name: 'Inject AI',
  nameCN: 'AI注入工坊',
  slogan: 'Inject Intelligence Into Software.',
  description:
    'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
  url: 'https://injectai.dev',
  locale: 'en-US',
  author: 'Inject AI Team',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research' },
  { label: 'Knowledge', href: '/knowledge' },
  { label: 'Experiments', href: '/experiments' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
] as const;

export const RESEARCH_AREAS = [
  {
    title: 'AI Engineering',
    description: 'Building production-ready AI systems with robust engineering practices.',
    icon: 'Brain',
    href: '/research?category=AI+Engineering',
  },
  {
    title: 'Agent Systems',
    description: 'Designing intelligent autonomous agents for complex tasks.',
    icon: 'Bot',
    href: '/research?category=Agent+Systems',
  },
  {
    title: 'Android + AI',
    description: 'Bringing AI capabilities to mobile and edge devices.',
    icon: 'Smartphone',
    href: '/research?category=Android+AI',
  },
  {
    title: 'Context Engineering',
    description: 'Crafting optimal contexts for LLM interactions and reasoning.',
    icon: 'FileText',
    href: '/research?category=Context+Engineering',
  },
  {
    title: 'Architecture',
    description: 'Designing scalable AI system architectures and patterns.',
    icon: 'Box',
    href: '/research?category=Architecture',
  },
  {
    title: 'Open Source',
    description: 'Contributing to and building open source AI tools.',
    icon: 'GitFork',
    href: '/research?category=Open+Source',
  },
] as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/injectai',
};

export const KNOWLEDGE_GRAPH_NODES = [
  { id: 'ai', label: 'AI', category: 'core' },
  { id: 'llm', label: 'LLM', category: 'ai' },
  { id: 'agent', label: 'Agent', category: 'ai' },
  { id: 'mcp', label: 'MCP', category: 'ai' },
  { id: 'rag', label: 'RAG', category: 'ai' },
  { id: 'memory', label: 'Memory', category: 'ai' },
  { id: 'android', label: 'Android', category: 'platform' },
  { id: 'architecture', label: 'Architecture', category: 'core' },
] as const;

export const KNOWLEDGE_GRAPH_EDGES = [
  { from: 'ai', to: 'llm' },
  { from: 'ai', to: 'agent' },
  { from: 'ai', to: 'rag' },
  { from: 'llm', to: 'agent' },
  { from: 'llm', to: 'rag' },
  { from: 'llm', to: 'mcp' },
  { from: 'agent', to: 'mcp' },
  { from: 'agent', to: 'memory' },
  { from: 'rag', to: 'memory' },
  { from: 'android', to: 'ai' },
  { from: 'android', to: 'agent' },
  { from: 'architecture', to: 'ai' },
  { from: 'architecture', to: 'agent' },
] as const;

export const EXPERIMENTS = [
  {
    number: 1,
    title: 'Context Window Optimization',
    description: 'Exploring optimal context window sizes for code generation tasks.',
    status: 'completed' as const,
    date: '2026-01-15',
    tags: ['LLM', 'Context Engineering'],
  },
  {
    number: 2,
    title: 'Agent Tool-Use Patterns',
    description: 'Comparing function calling vs tool-use paradigms in agent systems.',
    status: 'running' as const,
    date: '2026-03-01',
    tags: ['Agent', 'Tool Use'],
  },
  {
    number: 3,
    title: 'RAG Chunking Strategies',
    description: 'Evaluating chunk size and overlap strategies for retrieval quality.',
    status: 'draft' as const,
    date: '2026-05-20',
    tags: ['RAG', 'Retrieval'],
  },
] as const;

export const OPEN_SOURCE_PROJECTS = [
  {
    name: 'AgentKit',
    description: 'A modular framework for building LLM-powered agents with tool-use capabilities.',
    techStack: ['TypeScript', 'Next.js', 'LangChain'],
    github: 'https://github.com/injectai/agentkit',
    status: 'active' as const,
  },
  {
    name: 'ContextForge',
    description: 'Context engineering toolkit for optimizing LLM prompts and system messages.',
    techStack: ['Python', 'LlamaIndex', 'FastAPI'],
    github: 'https://github.com/injectai/contextforge',
    status: 'active' as const,
  },
  {
    name: 'AndroidML',
    description: 'On-device machine learning inference engine for Android applications.',
    techStack: ['Kotlin', 'TensorFlow Lite', 'ML Kit'],
    github: 'https://github.com/injectai/androidml',
    status: 'active' as const,
  },
] as const;
