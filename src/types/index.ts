export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  projects: Project[];
}

export interface Project {
  id: string;
  name: string;
  domain: string;
  description: string;
  responsibilities: string[];
  tools: string[];
  achievements: string[];
  testingApproach: string[];
  githubUrl?: string;
}

export interface Achievement {
  metric: string;
  label: string;
  description: string;
  icon: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  fileUrl?: string;
}

export interface QAShowcaseItem {
  title: string;
  type: 'Test Case' | 'Bug Report' | 'Test Plan' | 'Test Strategy' | 'RTM' | 'Automation Report';
  description: string;
  tags: string[];
  preview: string[];
}

export interface NavItem {
  label: string;
  href: string;
}
