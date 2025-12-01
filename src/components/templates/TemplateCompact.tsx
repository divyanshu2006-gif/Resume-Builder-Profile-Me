// src/components/templates/TemplateCompact.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateCompact: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-6 bg-white w-full aspect-[210/297]">
      <header className="text-center mb-4"><h1 className="text-2xl font-bold">{personalInfo.name}</h1><p className="text-xs">{personalInfo.email} | {personalInfo.phone} | {personalInfo.address} | {personalInfo.linkedin}</p></header>
      <section className="mb-4"><h2 className="font-bold text-sm uppercase border-b mb-1">Summary</h2><p className="text-xs whitespace-pre-line">{personalInfo.summary}</p></section>
      <section className="mb-4"><h2 className="font-bold text-sm uppercase border-b mb-1">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-2"><h3 className="font-bold text-xs">{exp.role}, {exp.company} ({exp.startDate} - {exp.endDate})</h3><ul className="text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
      <section className="mb-4"><h2 className="font-bold text-sm uppercase border-b mb-1">Education</h2>{education.map(edu => <div key={edu.id} className="mb-1"><h3 className="font-bold text-xs">{edu.institution} ({edu.startDate} - {edu.endDate})</h3><p className="text-xs">{edu.degree}</p></div>)}</section>
      <section><h2 className="font-bold text-sm uppercase border-b mb-1">Skills</h2><p className="text-xs">{skills.map(skill => skill.name).join(', ')}</p></section>
    </div>
  );
};
export default TemplateCompact;