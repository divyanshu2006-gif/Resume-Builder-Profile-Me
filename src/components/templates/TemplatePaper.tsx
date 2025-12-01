// src/components/templates/TemplatePaper.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplatePaper: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-[#FDFBF7] w-full aspect-[210/297] font-serif border-l-4 border-red-700">
      <header className="mb-6">
        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <p>{personalInfo.email} | {personalInfo.phone}</p>
      </header>
      <section className="mb-4"><h2 className="text-sm font-bold border-b border-gray-300 pb-1">SUMMARY</h2><p className="text-sm pt-1 whitespace-pre-line">{personalInfo.summary}</p></section>
      <section className="mb-4"><h2 className="text-sm font-bold border-b border-gray-300 pb-1">EXPERIENCE</h2>{experience.map(e => <div key={e.id} className="pt-1"><h3 className="text-sm font-bold">{e.role}, {e.company}</h3><p className="text-xs">{e.startDate} - {e.endDate}</p><p className="text-sm whitespace-pre-line">{e.description}</p></div>)}</section>
      <section className="mb-4"><h2 className="text-sm font-bold border-b border-gray-300 pb-1">EDUCATION</h2>{education.map(e => <div key={e.id} className="pt-1"><h3 className="text-sm font-bold">{e.institution}</h3><p className="text-xs">{e.degree}</p></div>)}</section>
      <section><h2 className="text-sm font-bold border-b border-gray-300 pb-1">SKILLS</h2><p className="text-sm pt-1">{skills.map(s => s.name).join(' · ')}</p></section>
    </div>
  );
};
export default TemplatePaper;