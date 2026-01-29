export type Project = {
  id: string
  title: string
  subtitle: string
  icon: string
  tags: string[]
  brief: string
  role: string
  tech: string
  impact: string
  link?: string | null
}

export const projects = {
  aiProducts: [
    {
      id: 'ascend-ai',
      title: 'Ascend AI',
      subtitle: 'Assignment Auto-Grader',
      icon: '🤖',
      tags: ['LLM', 'NLP', 'AI'],
      brief: 'LLM-based system for grading with personalized feedback',
      role: 'Co-developed product, feature definition',
      tech: 'LLMs, NLP, Real-time feedback systems',
      impact: 'Automated grading, personalized learning paths',
      link: null
    },
    {
      id: 'speak-ai',
      title: 'Speak AI',
      subtitle: 'AI English Speaking',
      icon: '🎤',
      tags: ['Voice AI', 'Conversation', 'EdTech'],
      brief: 'Voice-based conversation partner for students',
      role: 'Contributed to product build',
      tech: 'Voice recognition, Conversational AI',
      impact: 'Interactive English practice at scale',
      link: null
    }
  ] as Project[],

  workflow: [
    {
      id: 'supply-chain',
      title: 'Supply Chain System',
      subtitle: 'Workflow Automation',
      icon: '📦',
      tags: ['PRD', 'Automation', 'Operations'],
      brief: 'End-to-end PRD to automate distribution workflows',
      role: 'Product owner, authored PRD',
      tech: 'ERP integration, workflow automation',
      impact: '50% reduction in manual processes',
      link: 'Owned'
    },
    {
      id: 'classroom-app',
      title: 'Classroom App',
      subtitle: 'Product Ownership',
      icon: '🎓',
      tags: ['Cross-functional', 'Design', 'Engineering'],
      brief: 'Led team to develop and launch classroom app',
      role: 'Product owner, cross-functional lead',
      tech: 'Mobile app, cloud infrastructure',
      impact: '25% engagement increase',
      link: 'Link'
    }
  ] as Project[],

  dataGrowth: [
    {
      id: 'funnel-opt',
      title: 'Product Funnel Optimization',
      subtitle: 'Gopaisa',
      icon: '📈',
      tags: ['A/B Testing', 'Conversion', 'Growth'],
      brief: 'Analyzed drop-offs, ran tests, optimized funnels',
      role: 'Growth analyst',
      tech: 'Google Analytics, WebEngage',
      impact: '30% conversion increase, 10% acquisition growth',
      link: null
    },
    {
      id: 'user-activity',
      title: 'User Activity Optimization',
      subtitle: 'Uolo',
      icon: '👥',
      tags: ['Behavioral', 'Roadmap', 'Engagement'],
      brief: 'Behavioral analysis to improve engagement',
      role: 'Product intern',
      tech: 'Analytics, user segmentation',
      impact: '1.5x improvement in user activity',
      link: null
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Sales Analytics',
      subtitle: 'Amazon & Flipkart',
      icon: '🛒',
      tags: ['Analytics', 'Pricing', 'Inventory'],
      brief: 'Pricing, inventory, segmentation analysis',
      role: 'Data analyst',
      tech: 'Python, Power BI',
      impact: 'Identified trends, optimized pipeline',
      link: 'Link'
    },
    {
      id: 'kpi-analysis',
      title: 'KPI Analysis',
      subtitle: 'Adventure Works',
      icon: '📊',
      tags: ['Dashboard', 'KPI', 'Sales'],
      brief: 'Sales team dashboard for KPI tracking',
      role: 'Data analyst',
      tech: 'Power BI, SQL',
      impact: 'Real-time KPI visibility for stakeholders',
      link: 'Link'
    },
    {
      id: 'ibm-dashboard',
      title: 'IBM Dashboard',
      subtitle: 'Tech Trends',
      icon: '💡',
      tags: ['Visualization', 'Trends', 'Market'],
      brief: 'Technology trends and market patterns visualization',
      role: 'Data analyst',
      tech: 'Data visualization, analytics',
      impact: 'Uncovered emerging tech trends',
      link: 'Link'
    }
  ] as Project[],

  financeStrategy: [
    {
      id: 'wealthtech',
      title: 'B2B WealthTech Optimization',
      subtitle: 'Investor Platform',
      icon: '💼',
      tags: ['Funnel', 'UX', 'B2B'],
      brief: 'Dual-track system to reduce investor drop-off',
      role: 'Product designer',
      tech: 'UX design, behavioral nudges',
      impact: 'Reduced drop-off, simplified choice architecture',
      link: 'Link'
    },
    {
      id: 'gullak',
      title: 'Gullak',
      subtitle: 'Financial Inclusion',
      icon: '🏦',
      tags: ['PoC', 'PRD', 'Vernacular'],
      brief: 'Vernacular-first savings platform for rural women',
      role: 'Product strategy, user research',
      tech: 'Offline-first, voice UI',
      impact: 'Complete PoC with MVP roadmap',
      link: 'Link'
    },
    {
      id: 'ai-coach',
      title: 'AI Interview Coach',
      subtitle: 'Career Platform',
      icon: '🎯',
      tags: ['PRD', 'AI', 'Simulation'],
      brief: 'AI-powered interview prep with simulations',
      role: 'PRD author, product strategy',
      tech: 'AI simulations, feedback systems',
      impact: 'Full PRD with metrics framework',
      link: 'Link'
    },
    {
      id: 'lead-scoring',
      title: 'Product-Led Funnel',
      subtitle: 'Lead Scoring',
      icon: '🎲',
      tags: ['PLG', 'Intent', 'Automation'],
      brief: 'Intent-based lead scoring to reduce CAC',
      role: 'Growth strategist',
      tech: 'Behavioral tracking, scoring algorithms',
      impact: 'Automated qualification, prioritized hot leads',
      link: 'Link'
    }
  ] as Project[],

  academic: [
    {
      id: 'nbfc',
      title: 'Non-Banking Finance Companies',
      subtitle: '',
      icon: '🏢',
      tags: ['Finance', 'Research'],
      brief: 'Academic research on NBFC sector',
      role: 'Researcher',
      tech: 'Case study analysis',
      impact: 'Industry insights',
      link: null
    },
    {
      id: 'onboarding',
      title: 'Customer Onboarding & Retention',
      subtitle: '',
      icon: '🔄',
      tags: ['Strategy', 'UX'],
      brief: 'Retention strategy design',
      role: 'Product strategist',
      tech: 'Journey mapping',
      impact: 'Retention framework',
      link: null
    },
    {
      id: 'fraud',
      title: 'Credit Card Fraud Detection',
      subtitle: '',
      icon: '🔐',
      tags: ['ML', 'Security'],
      brief: 'Machine learning fraud detection model',
      role: 'Data scientist',
      tech: 'Python, ML algorithms',
      impact: 'Fraud prediction model',
      link: null
    },
    {
      id: 'ai-pm',
      title: 'AI & Data in Product Management',
      subtitle: '',
      icon: '🤖',
      tags: ['AI', 'PM'],
      brief: 'Research on AI tools for PMs',
      role: 'Researcher',
      tech: 'Market research',
      impact: 'Comprehensive PM toolkit guide',
      link: 'Link'
    }
  ] as Project[]
}
