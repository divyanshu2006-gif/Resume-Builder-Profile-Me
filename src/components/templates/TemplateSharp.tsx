// src/components/templates/TemplateSharp.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateSharp: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297] flex gap-8">
      <aside className="w-1/3 flex flex-col items-center text-center">
        {personalInfo.photo && (
          <img src={personalInfo.photo} alt="Profile" className="w-36 h-36 object-cover" />
        )}
        <h1 className="text-3xl font-bold mt-4">{personalInfo.name}</h1>
        <p className="mt-4 text-sm whitespace-pre-line">{personalInfo.summary}</p>
        <div className="mt-auto text-xs space-y-1">
          <p>{personalInfo.address}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.email}</p>
        </div>
      </aside>
      <main className="w-2/3 border-l-2 border-gray-200 pl-8">
        <section className="mb-6"><h2 className="text-xl font-bold">Experience</h2>{experience.map(e => <div key={e.id} className="mt-2"><h3 className="font-semibold">{e.role}</h3><p className="text-sm italic">{e.company} / {e.startDate} - {e.endDate}</p><p className="text-xs mt-1 whitespace-pre-line">{e.description}</p></div>)}</section>
        <section className="mb-6"><h2 className="text-xl font-bold">Education</h2>{education.map(e => <div key={e.id} className="mt-2"><h3 className="font-semibold">{e.institution}</h3><p className="text-sm">{e.degree}</p></div>)}</section>
        <section className="mb-6"><h2 className="text-xl font-bold">Projects</h2>{projects.map(p => <div key={p.id} className="mt-2"><h3 className="font-semibold">{p.name}</h3><p className="text-sm whitespace-pre-line">{p.description}</p></div>)}</section>
        <section><h2 className="text-xl font-bold">Skills</h2><p className="text-sm mt-2">{skills.map(s => s.name).join(' / ')}</p></section>
      </main>
    </div>
  );
};
export default TemplateSharp;