// src/components/templates/TemplateGrid.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateGrid: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, projects, languages } = resume;
  return (
    <div className="p-6 bg-white w-full aspect-[210/297]">
      <header className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2">
          <h1 className="text-4xl font-extrabold">{personalInfo.name}</h1>
          <h2 className="text-lg font-medium text-emerald-600">{personalInfo.title}</h2>
          <p className="text-xs mt-2 whitespace-pre-line">{personalInfo.summary}</p>
        </div>
        <div className="text-right text-xs">
          <p>{personalInfo.address}</p>
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.linkedin}</p>
        </div>
      </header>
      <main className="grid grid-cols-3 gap-x-6">
        <div className="col-span-2 space-y-4">
          <section><h3 className="font-bold text-emerald-700 border-b-2 border-emerald-200 mb-1">Experience</h3>{experience.map(e => <div key={e.id} className="text-xs mb-2"><h4 className="font-bold">{e.role}, {e.company}</h4><p className="italic">{e.startDate} - {e.endDate}</p><p className="whitespace-pre-line">{e.description}</p></div>)}</section>
          <section><h3 className="font-bold text-emerald-700 border-b-2 border-emerald-200 mb-1">Projects</h3>{projects.map(p => <div key={p.id} className="text-xs mb-2"><h4 className="font-bold">{p.name}</h4><p className="whitespace-pre-line">{p.description}</p></div>)}</section>
        </div>
        <div className="col-span-1 space-y-4">
          <section><h3 className="font-bold text-emerald-700 border-b-2 border-emerald-200 mb-1">Education</h3>{education.map(e => <div key={e.id} className="text-xs mb-2"><h4 className="font-bold">{e.institution}</h4><p>{e.degree}</p></div>)}</section>
          <section><h3 className="font-bold text-emerald-700 border-b-2 border-emerald-200 mb-1">Skills</h3><p className="text-xs">{skills.map(s => s.name).join(' | ')}</p></section>
          <section><h3 className="font-bold text-emerald-700 border-b-2 border-emerald-200 mb-1">Languages</h3>{languages.map(l => <p key={l.id} className="text-xs">{l.name} ({l.proficiency})</p>)}</section>
        </div>
      </main>
    </div>
  );
};
export default TemplateGrid;