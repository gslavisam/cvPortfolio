/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  company: string;
  role: string;
  period: string;
  description: string;
  longDescription: string;
  techStack: string[];
  metrics: { label: string; value: string; icon: string }[];
  accentColor: string;
}

export interface ShowcaseProject {
  id: string;
  rank: number;
  tier: 'flagship' | 'featured' | 'more';
  title: string;
  subtitleSr: string;
  subtitleEn: string;
  descriptionSr: string;
  descriptionEn: string;
  tech: string[];
  language: string;
  githubUrl: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  accent: 'emerald' | 'cyan' | 'indigo' | 'amber' | 'rose' | 'purple';
  highlightsSr?: string[];
  highlightsEn?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  roleSr: string;
  roleEn: string;
  period: string;
  location?: string;
  pillar: 'integration' | 'leadership' | 'ai';
  bulletsSr: string[];
  bulletsEn: string[];
}

export interface TimelineStep {
  id: number;
  title: string;
  titleEn?: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  actionType: 'search' | 'click' | 'code' | 'render' | 'system';
  description: string;
  descriptionEn?: string;
  timestamp: string;
  outputLog: string[];
  outputLogEn?: string[];
  screenshotUrl?: string;
  codeFiles?: { name: string; language: string; content: string }[];
}

export interface SystemProfile {
  name: string;
  email: string;
  secondaryEmail: string;
  phone: string;
  location: string;
  locationEn: string;
  linkedinUrl: string;
  githubUrl: string;
  cvPdfUrl: string;
  title: string;
  titleSr: string;
  titleEn: string;
  bio: string;
  bioEn: string;
  fullBio: string;
  fullBioEn: string;
  skills: { category: string; categorySr: string; subtitleSr: string; subtitleEn: string; list: string[] }[];
}

export interface ContactMessage {
  id: string;
  sender: string;
  email: string;
  message: string;
  timestamp: string;
}
