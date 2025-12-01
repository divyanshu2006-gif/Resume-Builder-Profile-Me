// src/components/templates/TemplateMonochrome.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateMonochrome: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, references } = resume;
  return (
    <div className="p-10 bg-white w-full aspect-[210/297] font-sans">
      <header className="mb-8">
        <h1 className="text-6xl font-black text-black">{personalInfo.name}</h1>
        <p className="text-md text-gray-600">{personalInfo.title}</p>
        <p className="text-xs text-gray-500 mt-2">{personalInfo.email} · {personalInfo.phone} · {personalInfo.linkedin}</p>
      </header>
      <div className="grid grid-cols-12 gap-8">
        <main className="col-span-8 space-y-6">
          <section><h2 className="text-xl font-bold border-b-2 border-black pb-1 mb-2">Professional Summary</h2><p className="text-sm whitespace-pre-line">{personalInfo.summary}</p></section>
          <section><h2 className="text-xl font-bold border-b-2 border-black pb-1 mb-2">Work Experience</h2>{experience.map(e => <div key={e.id} className="mb-3"><h3 className="text-md font-bold">{e.role}</h3><p className="text-sm italic">{e.company} ({e.startDate} - {e.endDate})</p><p className="text-xs mt-1 whitespace-pre-line">{e.description}</p></div>)}</section>
        </main>
        <aside className="col-span-4 space-y-6">
          <section><h2 className="text-lg font-bold">Skills</h2><p className="text-sm">{skills.map(s => s.name).join(', ')}</p></section>
          <section><h2 className="text-lg font-bold">Education</h2>{education.map(e => <div key={e.id}><h3 className="font-semibold">{e.institution}</h3><p className="text-sm">{e.degree}</p></div>)}</section>
          <section><h2 className="text-lg font-bold">References</h2>{references.map(r => <div key={r.id}><p className="text-sm">{r.name} - {r.contact}</p></div>)}</section>
        </aside>
      </div>
    </div>
  );
};
export default TemplateMonochrome;