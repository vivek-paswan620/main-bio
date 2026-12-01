export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  iconUrl: string;
  proficiency: number; // 0 to 100
  experience: string;
  description: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  description: string;
  skillsAcquired: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  category: 'fullstack' | 'frontend' | 'backend' | 'mobile';
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  features: string[];
  architecture?: string;
  featured?: boolean;
}

export interface ProfileInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  email: string;
  phone: string;
  location: string;
  avatarUrl: string;
  availableForHire: boolean;
  socials: SocialLink[];
  stats: { label: string; value: string }[];
}
