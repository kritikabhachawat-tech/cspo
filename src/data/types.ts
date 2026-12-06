export type ProjectStatus = 'Completed' | 'In Progress' | 'Conceptual';

export interface Dataset {
  /** Dataset name */
  name: string;
  /** Who publishes it / where it comes from */
  source: string;
  /** Public or synthetic */
  type: 'Public' | 'Synthetic' | 'Secondary research';
  note?: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  tools: string[];
  focus: string[];
  overview: string;
  problem: string;
  objective: string;
  dataset: Dataset;
  methodology: string[];
  analysis: string[];
  /** Completed projects: actual findings. Otherwise: hypotheses to test. */
  findings: string[];
  recommendations: string[];
  /** Image paths relative to /public (e.g. 'projects/dashboard-1.png'). Leave empty until real screenshots exist. */
  screenshots: { src: string; alt: string }[];
  /** Completed projects: actual results. Otherwise: how success will be measured. */
  results: string[];
  learnings: string[];
  /** Only set when a real public repository exists. */
  repositoryUrl?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  label: string;
  summary: string;
  tags: string[];
  problem: string;
  research: string[];
  analysis: string[];
  solution: string[];
  measurement: string[];
  learning: string[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  months: number;
  func: string;
  summary: string;
  highlights: string[];
  tags: string[];
  note?: string;
}
