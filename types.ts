
export interface SocialLink {
  id: string;
  platform: 'Twitter' | 'LinkedIn' | 'GitHub' | 'Instagram' | string;
  url: string;
}

export interface AboutData {
  name: string;
  headline: string;
  tagline: string;
  bio: string;
  socialLinks: SocialLink[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveSiteUrl: string;
  sourceCodeUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  featuredImageUrl: string;
  publishDate: string;
  readTime: number; // in minutes
  excerpt: string;
  content: string; // Full markdown/html content
}
