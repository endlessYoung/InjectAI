export interface Article {
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  readingTime?: number;
  published: boolean;
  slug: string;
  content?: string;
}

export interface Experiment {
  title: string;
  description: string;
  date: string;
  status: 'draft' | 'running' | 'completed';
  tags: string[];
  experimentNumber: number;
  slug: string;
  content?: string;
}

export interface Project {
  title: string;
  description: string;
  date: string;
  techStack: string[];
  github?: string;
  status: 'active' | 'archived' | 'planned';
  slug: string;
  content?: string;
}

export interface KnowledgeEntry {
  title: string;
  description: string;
  tags: string[];
  related: string[];
  slug: string;
  content?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type ResearchArea = {
  title: string;
  description: string;
  icon: string;
  href: string;
};

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  category: string;
}

export interface KnowledgeGraphEdge {
  from: string;
  to: string;
}
