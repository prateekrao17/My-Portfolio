export type MethodItem = {
  name: string
  description: string
}

export type MethodCategory = {
  title: string
  icon: string
  items: MethodItem[]
}

export const methods: Record<string, MethodCategory> = {
  prioritization: {
    title: 'Prioritization Methods',
    icon: '⚖️',
    items: [
      { name: 'MoSCoW', description: 'Must/Should/Could/Won\'t prioritization' },
      { name: 'RICE', description: 'Reach × Impact × Confidence / Effort' },
      { name: 'ICE Score', description: 'Impact × Confidence × Ease' },
      { name: 'Impact vs Effort', description: '2×2 matrix for quick wins' },
      { name: 'KANO Model', description: 'Feature satisfaction analysis' }
    ]
  },

  frameworks: {
    title: 'Strategic Frameworks',
    icon: '🧠',
    items: [
      { name: 'BCG Matrix', description: 'Portfolio analysis: Stars, Cash Cows, Dogs, Question Marks' },
      { name: 'MECE', description: 'Mutually Exclusive, Collectively Exhaustive problem-solving' },
      { name: 'Design Thinking', description: 'Empathize → Define → Ideate → Prototype → Test' },
      { name: 'Jobs-to-be-Done', description: 'Outcome-driven innovation framework' }
    ]
  },

  growthStrategy: {
    title: 'Growth & Strategy',
    icon: '📈',
    items: [
      { name: 'Marketing Strategy', description: 'GTM, positioning, messaging' },
      { name: 'Growth Frameworks', description: 'North Star Metric, growth loops' },
      { name: 'Strategic Planning', description: 'OKRs, roadmaps, vision' },
      { name: 'Planning', description: 'Resource allocation, sprint planning' }
    ]
  },

  domainExpertise: {
    title: 'Domain Expertise',
    icon: '💡',
    items: [
      { name: 'Supply Chain', description: 'Operations, logistics, distribution' },
      { name: 'Investment', description: 'Portfolio management, wealth products' },
      { name: 'Finance', description: 'Financial products, inclusion, FinTech' },
      { name: 'Wealth Management', description: 'Advisory, automation, B2B platforms' }
    ]
  },

  productSkills: {
    title: 'Product Skills',
    icon: '📋',
    items: [
      { name: 'PRD/BRD Writing', description: 'Product requirement docs' },
      { name: 'User Research', description: 'Interviews, surveys, personas' },
      { name: 'Roadmap Planning', description: 'Vision, strategy, execution' },
      { name: 'Agile/Scrum', description: 'Sprint planning, standups, retros' },
      { name: 'Journey Mapping', description: 'User flows, touchpoints' }
    ]
  },

  dataTech: {
    title: 'Data & Technology',
    icon: '💻',
    items: [
      { name: 'SQL & Python', description: 'Data extraction, analysis, scripting' },
      { name: 'Power BI & Excel', description: 'Dashboards, reporting, analytics' },
      { name: 'A/B Testing', description: 'Experimentation, hypothesis testing' },
      { name: 'Analytics', description: 'Google Analytics, Amplitude, Mixpanel' },
      { name: 'AI/ML Products', description: 'LLMs, NLP, conversational AI' }
    ]
  }
}

export const methodsArray = Object.values(methods)
