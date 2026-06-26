export type Locale = 'en' | 'zh';

const translations = {
  en: {
    // Site
    'site.name': 'Inject AI',
    'site.slogan': 'Inject Intelligence Into Software.',
    'site.description':
      'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
    'site.badge': 'AI Engineering Lab',

    // Navigation
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.knowledge': 'Knowledge',
    'nav.experiments': 'Experiments',
    'nav.projects': 'Projects',
    'nav.about': 'About',

    // Home - Hero
    'hero.subtitle': 'Inject Intelligence Into Software.',
    'hero.description':
      'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
    'hero.cta.research': 'Explore Research',
    'hero.cta.projects': 'View Projects',

    // Home - Research Areas
    'research-areas.title': 'Research Areas',
    'research-areas.subtitle': 'Exploring the frontiers of AI engineering',
    'research-areas.ai-engineering': 'AI Engineering',
    'research-areas.ai-engineering.desc': 'Building production-ready AI systems with robust engineering practices.',
    'research-areas.agent-systems': 'Agent Systems',
    'research-areas.agent-systems.desc': 'Designing intelligent autonomous agents for complex tasks.',
    'research-areas.android-ai': 'Android + AI',
    'research-areas.android-ai.desc': 'Bringing AI capabilities to mobile and edge devices.',
    'research-areas.context-engineering': 'Context Engineering',
    'research-areas.context-engineering.desc': 'Crafting optimal contexts for LLM interactions and reasoning.',
    'research-areas.architecture': 'Architecture',
    'research-areas.architecture.desc': 'Designing scalable AI system architectures and patterns.',
    'research-areas.open-source': 'Open Source',
    'research-areas.open-source.desc': 'Contributing to and building open source AI tools.',

    // Home - Knowledge Graph
    'knowledge-graph.title': 'Knowledge Graph',
    'knowledge-graph.subtitle': 'Explore connections across AI engineering concepts',
    'knowledge-graph.hint': 'Drag nodes to explore connections',

    // Home - Featured Research
    'featured-research.title': 'Featured Research',
    'featured-research.subtitle': 'Latest articles and deep dives',
    'featured-research.view-all': 'View all',

    // Home - Experiments
    'home-experiments.title': 'Experiments',
    'home-experiments.subtitle': 'Continuous research logs',

    // Home - Open Source
    'open-source.title': 'Open Source',
    'open-source.subtitle': 'Tools and frameworks built for the AI engineering community',

    // Status labels
    'status.draft': 'Draft',
    'status.running': 'Running',
    'status.completed': 'Completed',
    'status.active': 'Active',
    'status.archived': 'Archived',
    'status.planned': 'Planned',

    // Content pages
    'research.title': 'Research',
    'research.subtitle': 'Deep dives into AI engineering, agent systems, and emerging technologies.',
    'research.search': 'Search articles...',
    'research.no-results': 'No articles found.',
    'research.back': 'Back to Research',
    'research.min-read': 'min read',

    'knowledge.title': 'Knowledge Base',
    'knowledge.subtitle': 'A connected network of AI engineering concepts, techniques, and references.',
    'knowledge.search': 'Search knowledge base...',
    'knowledge.no-results': 'No entries found.',
    'knowledge.back': 'Back to Knowledge Base',

    'experiments.title': 'Experiments',
    'experiments.subtitle': 'Continuous research logs documenting hypotheses, procedures, results, and conclusions.',

    'projects.title': 'Projects',
    'projects.subtitle': 'Open source tools, frameworks, and systems built for the AI engineering community.',

    'about.title': 'About',
    'about.subtitle': 'Inject AI — AI注入工坊',
    'about.bio': 'Inject AI is an AI Engineering Lab — a personal research hub dedicated to exploring the frontiers of AI engineering, intelligent agent systems, and the intersection of mobile technology with artificial intelligence.',
    'about.bio2': 'This is not a blog. It is a workspace where engineering meets research — documenting experiments, sharing knowledge, and building open source tools for the AI community.',
    'about.skill-tree': 'Skill Tree',
    'about.growth-path': 'Growth Path',
    'about.connect': 'Connect',

    // Footer
    'footer.navigation': 'Navigation',
    'footer.content': 'Content',
    'footer.connect': 'Connect',
    'footer.copyright': 'All rights reserved.',

    // Error
    'error.title': 'Application Error',
    'error.description': 'An unexpected error occurred.',
    'error.retry': 'Try again',
    'error.boundary.title': 'Something went wrong',
    'error.boundary.retry': 'Try again',

    // 404
    '404.title': '404',
    '404.description': "This page doesn't exist in the knowledge base.",
    '404.back': 'Back to Home',

    // Language
    'language.switch': '语言',
  },

  zh: {
    // Site
    'site.name': 'Inject AI',
    'site.slogan': '将智能注入软件。',
    'site.description': '探索 AI 工程、智能代理、Android + AI 以及未来软件系统。',
    'site.badge': 'AI 工程实验室',

    // Navigation
    'nav.home': '首页',
    'nav.research': '研究',
    'nav.knowledge': '知识库',
    'nav.experiments': '实验',
    'nav.projects': '项目',
    'nav.about': '关于',

    // Home - Hero
    'hero.subtitle': '将智能注入软件。',
    'hero.description': '探索 AI 工程、智能代理、Android + AI 以及未来软件系统。',
    'hero.cta.research': '探索研究',
    'hero.cta.projects': '查看项目',

    // Home - Research Areas
    'research-areas.title': '研究领域',
    'research-areas.subtitle': '探索 AI 工程的前沿',
    'research-areas.ai-engineering': 'AI 工程',
    'research-areas.ai-engineering.desc': '以稳健的工程实践构建生产级 AI 系统。',
    'research-areas.agent-systems': '智能代理',
    'research-areas.agent-systems.desc': '为复杂任务设计智能自主代理。',
    'research-areas.android-ai': 'Android + AI',
    'research-areas.android-ai.desc': '将 AI 能力带到移动和边缘设备。',
    'research-areas.context-engineering': '上下文工程',
    'research-areas.context-engineering.desc': '为 LLM 交互和推理设计最优上下文。',
    'research-areas.architecture': '架构设计',
    'research-areas.architecture.desc': '设计可扩展的 AI 系统架构与模式。',
    'research-areas.open-source': '开源',
    'research-areas.open-source.desc': '贡献和构建开源 AI 工具。',

    // Home - Knowledge Graph
    'knowledge-graph.title': '知识图谱',
    'knowledge-graph.subtitle': '探索 AI 工程概念之间的关联',
    'knowledge-graph.hint': '拖拽节点探索关联',

    // Home - Featured Research
    'featured-research.title': '精选研究',
    'featured-research.subtitle': '最新文章与深度探索',
    'featured-research.view-all': '查看全部',

    // Home - Experiments
    'home-experiments.title': '实验',
    'home-experiments.subtitle': '持续研究日志',

    // Home - Open Source
    'open-source.title': '开源项目',
    'open-source.subtitle': '为 AI 工程社区打造的工具和框架',

    // Status labels
    'status.draft': '草稿',
    'status.running': '进行中',
    'status.completed': '已完成',
    'status.active': '活跃',
    'status.archived': '已归档',
    'status.planned': '计划中',

    // Content pages
    'research.title': '研究',
    'research.subtitle': '深入探索 AI 工程、智能代理系统和新兴技术。',
    'research.search': '搜索文章...',
    'research.no-results': '未找到文章。',
    'research.back': '返回研究',
    'research.min-read': '分钟阅读',

    'knowledge.title': '知识库',
    'knowledge.subtitle': 'AI 工程概念、技术和参考的连接网络。',
    'knowledge.search': '搜索知识库...',
    'knowledge.no-results': '未找到条目。',
    'knowledge.back': '返回知识库',

    'experiments.title': '实验',
    'experiments.subtitle': '记录假设、过程、结果和结论的持续研究日志。',

    'projects.title': '项目',
    'projects.subtitle': '为 AI 工程社区构建的开源工具、框架和系统。',

    'about.title': '关于',
    'about.subtitle': 'Inject AI — AI注入工坊',
    'about.bio': 'Inject AI 是一个 AI 工程实验室——致力于探索 AI 工程、智能代理系统以及移动技术与人工智能交叉领域的个人研究中心。',
    'about.bio2': '这不是博客。这是一个工程与研究相遇的工作空间——记录实验、分享知识、为 AI 社区构建开源工具。',
    'about.skill-tree': '技能树',
    'about.growth-path': '成长路线',
    'about.connect': '联系',

    // Footer
    'footer.navigation': '导航',
    'footer.content': '内容',
    'footer.connect': '联系',
    'footer.copyright': '保留所有权利。',

    // Error
    'error.title': '应用错误',
    'error.description': '发生了意外错误。',
    'error.retry': '重试',
    'error.boundary.title': '出了点问题',
    'error.boundary.retry': '重试',

    // 404
    '404.title': '404',
    '404.description': '该页面在知识库中不存在。',
    '404.back': '返回首页',

    // Language
    'language.switch': 'EN',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
export { translations };
