import type { Article, Experiment, Project, KnowledgeEntry } from '@/types';

const researchArticles: Article[] = [
  {
    title: 'Building Effective Agent Systems',
    description: 'A deep dive into architecture patterns for building reliable LLM-powered agent systems with tool-use capabilities, memory management, and error recovery.',
    date: '2026-06-15',
    tags: ['Agent', 'Architecture', 'LLM'],
    category: 'Agent Systems',
    readingTime: 15,
    published: true,
    slug: 'building-effective-agent-systems',
  },
  {
    title: 'Context Window Optimization Strategies',
    description: 'Techniques for maximizing utility within LLM context windows while minimizing token usage. Covering sliding windows, summarization, and structured contexts.',
    date: '2026-05-28',
    tags: ['LLM', 'Context Engineering', 'Optimization'],
    category: 'Context Engineering',
    readingTime: 12,
    published: true,
    slug: 'context-window-optimization',
  },
  {
    title: 'RAG Pipeline Design for Production',
    description: 'Lessons learned from building and scaling RAG pipelines in production environments. Covers chunking strategies, embedding selection, and retrieval optimization.',
    date: '2026-05-10',
    tags: ['RAG', 'Architecture', 'Production'],
    category: 'AI Engineering',
    readingTime: 18,
    published: true,
    slug: 'rag-pipeline-production',
  },
  {
    title: 'MCP Protocol: Connecting LLMs to External Tools',
    description: 'An in-depth exploration of the Model Context Protocol and how it enables LLMs to interact with external tools, APIs, and data sources securely.',
    date: '2026-04-22',
    tags: ['MCP', 'LLM', 'Integration'],
    category: 'AI Engineering',
    readingTime: 14,
    published: true,
    slug: 'mcp-protocol-connecting-llms',
  },
  {
    title: 'On-Device AI: Android ML Integration Patterns',
    description: 'Best practices for integrating machine learning models into Android applications with on-device inference, model compression, and battery optimization.',
    date: '2026-04-05',
    tags: ['Android', 'ML', 'Mobile'],
    category: 'Android + AI',
    readingTime: 16,
    published: true,
    slug: 'on-device-android-ml',
  },
  {
    title: 'Prompt Engineering for Code Generation',
    description: 'Systematic approaches to crafting prompts that produce reliable, maintainable code from LLMs. Includes patterns for few-shot, chain-of-thought, and structured outputs.',
    date: '2026-03-18',
    tags: ['Prompt Engineering', 'LLM', 'Code Gen'],
    category: 'Context Engineering',
    readingTime: 10,
    published: true,
    slug: 'prompt-engineering-code-generation',
  },
];

const experimentData: Experiment[] = [
  {
    title: 'Context Window Optimization',
    description: 'Exploring optimal context window sizes for code generation tasks across different LLM providers.',
    date: '2026-01-15',
    status: 'completed',
    tags: ['LLM', 'Context Engineering'],
    experimentNumber: 1,
    slug: 'exp-001',
  },
  {
    title: 'Agent Tool-Use Patterns',
    description: 'Comparing function calling vs tool-use paradigms in agent systems for reliability and performance.',
    date: '2026-03-01',
    status: 'running',
    tags: ['Agent', 'Tool Use'],
    experimentNumber: 2,
    slug: 'exp-002',
  },
  {
    title: 'RAG Chunking Strategies',
    description: 'Evaluating chunk size and overlap strategies for retrieval quality in RAG pipelines.',
    date: '2026-05-20',
    status: 'draft',
    tags: ['RAG', 'Retrieval'],
    experimentNumber: 3,
    slug: 'exp-003',
  },
];

const projectData: Project[] = [
  {
    title: 'AgentKit',
    description: 'A modular framework for building LLM-powered agents with tool-use capabilities, memory persistence, and multi-agent orchestration.',
    date: '2026-02-01',
    techStack: ['TypeScript', 'Next.js', 'LangChain', 'PostgreSQL'],
    github: 'https://github.com/injectai/agentkit',
    status: 'active',
    slug: 'agentkit',
  },
  {
    title: 'ContextForge',
    description: 'Context engineering toolkit for optimizing LLM prompts and system messages. Features A/B testing, version control, and analytics.',
    date: '2026-03-15',
    techStack: ['Python', 'LlamaIndex', 'FastAPI', 'Redis'],
    github: 'https://github.com/injectai/contextforge',
    status: 'active',
    slug: 'contextforge',
  },
  {
    title: 'AndroidML',
    description: 'On-device machine learning inference engine for Android applications with support for TensorFlow Lite, ML Kit, and custom model formats.',
    date: '2026-04-01',
    techStack: ['Kotlin', 'TensorFlow Lite', 'ML Kit', 'Coroutines'],
    github: 'https://github.com/injectai/androidml',
    status: 'active',
    slug: 'androidml',
  },
];

const knowledgeData: KnowledgeEntry[] = [
  {
    title: 'Large Language Models',
    description: 'Foundation models trained on vast text corpora, capable of understanding and generating human-like text. Core technology behind modern AI applications.',
    tags: ['LLM', 'Foundation Models', 'NLP'],
    related: ['agent-systems', 'context-engineering'],
    slug: 'large-language-models',
  },
  {
    title: 'Retrieval-Augmented Generation',
    description: 'A technique that combines retrieval from external knowledge sources with language model generation to produce accurate, grounded responses.',
    tags: ['RAG', 'Retrieval', 'Generation'],
    related: ['large-language-models', 'context-engineering'],
    slug: 'retrieval-augmented-generation',
  },
  {
    title: 'Model Context Protocol',
    description: 'A standardized protocol for connecting LLMs to external tools, APIs, and data sources in a secure and structured manner.',
    tags: ['MCP', 'Integration', 'Protocol'],
    related: ['agent-systems', 'large-language-models'],
    slug: 'model-context-protocol',
  },
  {
    title: 'Agent Systems',
    description: 'Intelligent systems that use LLMs as reasoning engines to plan, execute, and adapt their actions to accomplish complex tasks.',
    tags: ['Agent', 'Autonomy', 'Planning'],
    related: ['large-language-models', 'model-context-protocol'],
    slug: 'agent-systems',
  },
  {
    title: 'Context Engineering',
    description: 'The practice of designing and optimizing the context provided to LLMs to improve output quality, consistency, and reliability.',
    tags: ['Context Engineering', 'Prompting', 'Optimization'],
    related: ['large-language-models', 'agent-systems'],
    slug: 'context-engineering',
  },
  {
    title: 'Memory Systems',
    description: 'Mechanisms for storing, retrieving, and managing information across AI agent interactions, enabling persistent and contextual behavior.',
    tags: ['Memory', 'Persistence', 'Agents'],
    related: ['agent-systems', 'large-language-models'],
    slug: 'memory-systems',
  },
];

// Research
export function getAllResearch(): Article[] {
  return researchArticles.filter((a) => a.published);
}

export function getResearchBySlug(slug: string): Article | undefined {
  return researchArticles.find((a) => a.slug === slug);
}

export function getResearchByCategory(category: string): Article[] {
  return researchArticles.filter((a) => a.published && a.category === category);
}

export function getResearchTags(): string[] {
  const tags = new Set<string>();
  researchArticles.forEach((a) => a.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getResearchCategories(): string[] {
  const cats = new Set<string>();
  researchArticles.forEach((a) => cats.add(a.category));
  return Array.from(cats).sort();
}

// Experiments
export function getAllExperiments(): Experiment[] {
  return experimentData.sort((a, b) => b.experimentNumber - a.experimentNumber);
}

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return experimentData.find((e) => e.slug === slug);
}

// Projects
export function getAllProjects(): Project[] {
  return projectData;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectData.find((p) => p.slug === slug);
}

// Knowledge
export function getAllKnowledge(): KnowledgeEntry[] {
  return knowledgeData;
}

export function getKnowledgeBySlug(slug: string): KnowledgeEntry | undefined {
  return knowledgeData.find((k) => k.slug === slug);
}

export function getKnowledgeByTag(tag: string): KnowledgeEntry[] {
  return knowledgeData.filter((k) =>
    k.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

export function getKnowledgeTags(): string[] {
  const tags = new Set<string>();
  knowledgeData.forEach((k) => k.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}
