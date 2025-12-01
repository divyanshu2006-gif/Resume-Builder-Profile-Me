// src/components/templates/TemplateMidnight.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateMidnight: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-gray-900 text-white w-full aspect-[210/297] font-sans">
      <header className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-5xl font-bold text-teal-400">{personalInfo.name}</h1>
          <p className="text-lg text-gray-300">{personalInfo.title}</p>
        </div>
        <div className="text-right text-xs text-gray-400">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.linkedin}</p>
        </div>
      </header>
      <div className="h-px bg-gray-700 mb-6"></div>
      <main className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-6">
          <section><h2 className="text-teal-400 font-bold tracking-wider">SUMMARY</h2><p className="text-sm text-gray-300 mt-1 whitespace-pre-line">{personalInfo.summary}</p></section>
          <section><h2 className="text-teal-400 font-bold tracking-wider">EXPERIENCE</h2>{experience.map(e => <div key={e.id} className="mt-2 text-sm"><h3 className="font-semibold">{e.role}</h3><p className="text-xs text-gray-400">{e.company} / {e.startDate} - {e.endDate}</p><ul className="list-disc list-inside text-xs mt-1 text-gray-300 whitespace-pre-line">{e.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}</section>
        </div>
        <div className="col-span-1 space-y-6">
          <section><h2 className="text-teal-400 font-bold tracking-wider">SKILLS</h2><div className="flex flex-wrap gap-2 mt-1">{skills.map(s => <span key={s.id} className="text-xs bg-gray-700 text-teal-300 px-2 py-1 rounded">{s.name}</span>)}</div></section>
          <section><h2 className="text-teal-400 font-bold tracking-wider">EDUCATION</h2>{education.map(e => <div key={e.id} className="mt-2 text-sm"><h3 className="font-semibold">{e.institution}</h3><p className="text-xs text-gray-400">{e.degree}</p></div>)}</section>
        </div>
      </main>
    </div>
  );
};
export default TemplateMidnight;