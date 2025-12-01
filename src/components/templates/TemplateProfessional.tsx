// src/components/templates/TemplateProfessional.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateProfessional: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="w-full aspect-[210/297] bg-white flex flex-col">
      <header className="p-8 border-b-2 border-gray-200">
        <h1 className="text-5xl font-bold text-gray-800">{personalInfo.name}</h1>
        <p className="text-lg text-blue-600 font-light">{personalInfo.title}</p>
        <div className="flex justify-between text-xs text-gray-600 mt-4">
          <span>{personalInfo.address}</span>
          <span>{personalInfo.phone}</span>
          <span>{personalInfo.email}</span>
          <span>{personalInfo.linkedin}</span>
        </div>
      </header>
      <main className="p-8 flex-1">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h2 className="text-sm font-bold uppercase text-gray-500 tracking-wider mb-3">Summary</h2>
            <p className="text-sm text-gray-700 mb-6 whitespace-pre-line">{personalInfo.summary}</p>
            <h2 className="text-sm font-bold uppercase text-gray-500 tracking-wider mb-3">Experience</h2>
            {experience.map(e => <div key={e.id} className="mb-4"><h3 className="font-semibold text-md">{e.role}, {e.company}</h3><p className="text-xs text-gray-500">{e.startDate} - {e.endDate}</p><p className="text-sm mt-1 whitespace-pre-line">{e.description}</p></div>)}
          </div>
          <div className="col-span-1">
            <h2 className="text-sm font-bold uppercase text-gray-500 tracking-wider mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2 mb-6">{skills.map(s => <span key={s.id} className="text-xs bg-gray-200 px-2 py-1 rounded">{s.name}</span>)}</div>
            <h2 className="text-sm font-bold uppercase text-gray-500 tracking-wider mb-3">Education</h2>
            {education.map(e => <div key={e.id} className="mb-4"><h3 className="font-semibold text-md">{e.institution}</h3><p className="text-sm">{e.degree}</p></div>)}
             <h2 className="text-sm font-bold uppercase text-gray-500 tracking-wider mb-3">Projects</h2>
            {projects.map(p => <div key={p.id} className="mb-4"><h3 className="font-semibold text-md">{p.name}</h3></div>)}
          </div>
        </div>
      </main>
    </div>
  );
};
export default TemplateProfessional;