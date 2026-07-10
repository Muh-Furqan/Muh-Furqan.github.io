export interface ResearchProject {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: {
    version: string;
    description: string;
  }[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  tags: string[];
  abstract?: string;
  bibtex?: string;
  doi?: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  institution: string;
  description: string;
  iconType: 'education' | 'research' | 'teaching' | 'award';
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Familiar';
    description: string;
  }[];
}

export interface Message {
  id: string;
  name: string;
  email: string;
  affiliation: string;
  subject: string;
  content: string;
  timestamp: string;
}
