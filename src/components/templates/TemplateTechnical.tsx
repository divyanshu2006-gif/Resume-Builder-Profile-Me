// src/components/templates/TemplateTechnical.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateTechnical: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297] font-mono">
      <header className="mb-6"><h1 className="text-3xl font-bold text-gray-800">{personalInfo.name}</h1><p className="text-xs text-gray-600 mt-1">{personalInfo.email} | {personalInfo.phone} | {personalInfo.linkedin}</p></header>
      <section className="mb-6"><h2 className="text-sm font-bold uppercase mb-1 text-gray-600">Summary</h2><p className="text-xs whitespace-pre-line">{personalInfo.summary}</p></section>
      <section className="mb-6"><h2 className="text-sm font-bold uppercase mb-1 text-gray-600">Skills</h2><p className="text-xs">{skills.map(skill => skill.name).join(', ')}</p></section>
      <section className="mb-6"><h2 className="text-sm font-bold uppercase mb-1 text-gray-600">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-3"><div className="flex justify-between"><h3 className="font-bold text-sm">{exp.role}</h3><p className="text-xs">{exp.startDate} - {exp.endDate}</p></div><p className="italic text-xs">{exp.company}</p><ul className="mt-1 text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
      <section><h2 className="text-sm font-bold uppercase mb-1 text-gray-600">Education</h2>{education.map(edu => <div key={edu.id} className="mb-2"><h3 className="font-bold text-sm">{edu.institution}</h3><p className="text-xs">{edu.degree}</p><p className="text-xs">{edu.startDate} - {edu.endDate}</p></div>)}</section>
    </div>
  );
};
export default TemplateTechnical;