import type { ReactNode } from 'react';

export interface Department {
  id: number;
  slug: 'agriculture' | 'aircraft' | 'financial-technology' | 'health' | 'marine' | 'transportation' | 'it';
  shortName: string;
  fullName: string;
  tagline: string;
  description: string;
  contact: { email: string; phone: string };
  heroAccent: 'ftcc-blue' | 'ftcc-cyan' | 'ftcc-sky';
  features: string[];
  icon: ReactNode;
}


