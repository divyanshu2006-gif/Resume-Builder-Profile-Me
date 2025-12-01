// src/components/templates/TemplateExecutive.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateExecutive: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297] flex flex-col">
      <header className="flex items-center gap-8 border-b-4 border-slate-700 pb-4">
        {personalInfo.photo && (
          <img src={personalInfo.photo} alt="Profile" className="w-32 h-32 object-cover" />
        )}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-slate-800">{personalInfo.name}</h1>
          <p className="text-sm text-slate-600 mt-4">{personalInfo.email} | {personalInfo.phone} | {personalInfo.address} | {personalInfo.linkedin}</p>
        </div>
      </header>
      <main className="flex-1 mt-6">
        <section className="mb-6"><h2 className="text-lg font-bold text-slate-700 mb-2 uppercase tracking-wider">Summary</h2><p className="text-sm text-slate-700 whitespace-pre-line">{personalInfo.summary}</p></section>
        <section className="mb-6"><h2 className="text-lg font-bold text-slate-700 mb-2 uppercase tracking-wider">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-4"><div className="flex justify-between"><h3 className="font-bold">{exp.role}</h3><p className="text-sm">{exp.startDate} - {exp.endDate}</p></div><p className="italic text-sm">{exp.company}</p><ul className="mt-1 text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
        <div className="grid grid-cols-2 gap-8">
            <section><h2 className="text-lg font-bold text-slate-700 mb-2 uppercase tracking-wider">Education</h2>{education.map(edu => <div key={edu.id} className="mb-2"><h3 className="font-bold">{edu.institution}</h3><p className="text-sm">{edu.degree}</p><p className="text-xs">{edu.startDate} - {edu.endDate}</p></div>)}</section>
            <section><h2 className="text-lg font-bold text-slate-700 mb-2 uppercase tracking-wider">Skills</h2><div className="flex flex-wrap gap-2">{skills.map(skill => <span key={skill.id} className="bg-slate-200 text-slate-800 text-xs font-semibold px-3 py-1 rounded-full">{skill.name}</span>)}</div></section>
        </div>
      </main>
    </div>
  );
};
export default TemplateExecutive;