// src/components/templates/TemplateStylish.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateStylish: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="w-full aspect-[210/297] bg-white flex">
      <div className="w-2/3 p-8">
        <header className="mb-8"><h1 className="text-5xl font-bold text-slate-800">{personalInfo.name}</h1><p className="text-md text-slate-600 mt-1">{personalInfo.summary}</p></header>
        <section className="mb-6"><h2 className="text-xl font-semibold text-slate-700 mb-2">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-4"><h3 className="font-bold text-md">{exp.role}</h3><div className="flex justify-between text-sm italic"><p>{exp.company}</p><p>{exp.startDate} - {exp.endDate}</p></div><ul className="mt-1 text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
      </div>
      <aside className="w-1/3 bg-slate-100 p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-700 mb-2">Contact</h2>
          <div className="text-sm space-y-1"><p>{personalInfo.email}</p><p>{personalInfo.phone}</p><p>{personalInfo.address}</p><p>{personalInfo.linkedin}</p></div>
        </div>
        <div className="mb-6"><h2 className="text-xl font-semibold text-slate-700 mb-2">Education</h2>{education.map(edu => <div key={edu.id} className="mb-2"><h3 className="font-bold text-md">{edu.institution}</h3><p className="text-sm">{edu.degree}</p><p className="text-xs">{edu.startDate} - {edu.endDate}</p></div>)}</div>
        <div><h2 className="text-xl font-semibold text-slate-700 mb-2">Skills</h2><div className="flex flex-wrap gap-2">{skills.map(skill => <span key={skill.id} className="bg-slate-200 text-xs px-2 py-1 rounded">{skill.name}</span>)}</div></div>
      </aside>
    </div>
  );
};
export default TemplateStylish;