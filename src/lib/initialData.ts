// src/lib/initialData.ts
import type { ResumeData } from './types';

export const initialData: ResumeData = {
  personalInfo: {
    name: 'Jane Doe',
    title: 'Full-Stack Developer',
    email: 'jane.doe@example.com',
    phone: '(123) 456-7890',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe',
    summary: 'Innovative and deadline-driven Software Engineer with 5+ years of experience designing and developing user-centered digital products from initial concept to final, polished deliverable.',
    photo: '',
  },
  experience: [
    {
      id: crypto.randomUUID(),
      company: 'Tech Solutions Inc.',
      role: 'Senior Software Engineer',
      startDate: '2021-08',
      endDate: 'Present',
      description: '• Lead the development of a new microservices-based architecture, improving scalability by 40%.\n• Mentor junior developers and conduct code reviews to maintain high-quality standards.\n• Collaborate with product managers to define feature requirements.',
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      institution: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2013-09',
      endDate: '2017-05',
    },
  ],
  skills: [
    { id: crypto.randomUUID(), name: 'React' },
    { id: crypto.randomUUID(), name: 'Node.js' },
    { id: crypto.randomUUID(), name: 'TypeScript' },
    { id: crypto.randomUUID(), name: 'GraphQL' },
    { id: crypto.randomUUID(), name: 'Docker' },
  ],
  projects: [],
  achievements: [],
  hobbies: [],
  // NEW SECTIONS
  certifications: [],
  languages: [],
  references: [],
};