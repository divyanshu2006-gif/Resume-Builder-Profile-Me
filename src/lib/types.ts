// src/lib/types.ts

// Simple item with a name (used for skills, achievements, hobbies)
export interface SimpleItem {
  id: string;
  name: string;
}

// Education entry
export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

// Experience entry
export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

// Project entry
export interface Project {
  id: string;
  name: string;
  url: string;
  description: string;
}

// Certification entry - NEW
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

// Language entry - NEW
export interface Language {
  id: string;
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic';
}

// Reference entry - NEW
export interface Reference {
  id: string;
  name: string;
  contact: string;
}

// The main data structure for the entire resume
export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    phone: string;
    address: string;
    linkedin: string;
    github: string;
    summary: string;
    photo: string;
  };
  experience: Experience[];
  education: Education[];
  skills: SimpleItem[];
  projects: Project[];
  achievements: SimpleItem[];
  hobbies: SimpleItem[];
  certifications: Certification[]; // NEW
  languages: Language[];        // NEW
  references: Reference[];      // NEW
}