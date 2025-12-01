// src/components/templates/TemplateAcademic.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateAcademic: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, education, experience, skills, certifications, projects } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297] font-serif text-slate-800">
      <header className="text-center mb-6 border-b-2 border-slate-300 pb-4">
        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <p className="text-sm mt-2">{personalInfo.email} | {personalInfo.phone} | {personalInfo.linkedin}</p>
      </header>
      <section className="mb-5"><h2 className="text-lg font-bold uppercase tracking-wider text-slate-700 mb-2">Education</h2>{education.map(edu => <div key={edu.id} className="mb-2"><h3 className="text-md font-semibold">{edu.institution}</h3><p className="text-sm italic">{edu.degree}</p><p className="text-xs text-slate-600">{edu.startDate} - {edu.endDate}</p></div>)}</section>
      <section className="mb-5"><h2 className="text-lg font-bold uppercase tracking-wider text-slate-700 mb-2">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-3"><h3 className="text-md font-semibold">{exp.role} at {exp.company}</h3><p className="text-xs text-slate-600">{exp.startDate} - {exp.endDate}</p><ul className="mt-1 text-sm list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
      <section className="mb-5"><h2 className="text-lg font-bold uppercase tracking-wider text-slate-700 mb-2">Projects</h2>{projects.map(p => <div key={p.id}><h3 className="font-semibold">{p.name}</h3><p className="text-sm whitespace-pre-line">{p.description}</p></div>)}</section>
      <div className="grid grid-cols-2 gap-x-8">
        <section><h2 className="text-lg font-bold uppercase tracking-wider text-slate-700 mb-2">Skills</h2><p className="text-sm">{skills.map(s => s.name).join(', ')}</p></section>
        <section><h2 className="text-lg font-bold uppercase tracking-wider text-slate-700 mb-2">Certifications</h2>{certifications.map(c => <p key={c.id} className="text-sm">{c.name} ({c.issuer})</p>)}</section>
      </div>
    </div>
  );
};
export default TemplateAcademic;