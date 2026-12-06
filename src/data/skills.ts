export type SkillIcon = 'product' | 'data' | 'strategy' | 'ai' | 'design';

export const skillGroups: { title: string; icon: SkillIcon; blurb: string; items: string[] }[] = [
  {
    title: 'Product Management',
    icon: 'product',
    blurb: 'Defining what to build and why.',
    items: ['PRD Writing', 'Product Roadmap', 'User Stories', 'Feature Prioritisation', 'Customer Insights', 'Gap Analysis', 'A/B Testing', 'Scrum', 'Agile', 'Jira', 'Confluence'],
  },
  {
    title: 'Data Analytics',
    icon: 'data',
    blurb: 'Querying, modelling and visualising data.',
    items: ['SQL', 'Python', 'Pandas', 'Scikit-learn', 'Power BI', 'DAX', 'Excel', 'Google Analytics'],
  },
  {
    title: 'Business Strategy',
    icon: 'strategy',
    blurb: 'Sizing markets and shaping go-to-market.',
    items: ['GTM Strategy', 'Market Research', 'Competitor Analysis', 'Customer Segmentation', 'TAM / SAM / SOM', 'ROI Framework'],
  },
  {
    title: 'AI & Technology',
    icon: 'ai',
    blurb: 'Understanding what AI can and cannot do in a product.',
    items: ['Generative AI', 'LLMs', 'Agentic AI', 'Prompt Engineering', 'Recommender Systems'],
  },
  {
    title: 'Design & Collaboration',
    icon: 'design',
    blurb: 'Making ideas visible and teams aligned.',
    items: ['Figma', 'Miro', 'Lucidchart', 'Notion', 'Jira'],
  },
];
