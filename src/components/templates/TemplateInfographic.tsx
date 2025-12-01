// src/components/templates/TemplateInfographic.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
import { Award, Briefcase, GraduationCap, Languages as LangIcon } from 'lucide-react';
interface TemplateProps { resume: ResumeData }

const TemplateInfographic: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, languages, certifications } = resume;
  return (
    <div className="w-full aspect-[210/297] bg-white flex">
      <aside className="w-1/3 bg-cyan-600 text-white p-6">
        {personalInfo.photo && <img src={personalInfo.photo} alt="Profile" className="w-32 h-32 rounded-full object-cover mx-auto mb-4" />}
        <h1 className="text-2xl font-bold text-center">{personalInfo.name}</h1>
        <p className="text-center text-sm">{personalInfo.title}</p>
        <div className="border-t border-cyan-500 my-4"></div>
        <p className="text-xs whitespace-pre-line">{personalInfo.summary}</p>
        <div className="border-t border-cyan-500 my-4"></div>
        <h2 className="font-bold mb-2">Skills</h2>
        <div className="flex flex-wrap gap-2 text-xs">{skills.map(s => <span key={s.id} className="bg-cyan-700 px-2 py-1 rounded-md">{s.name}</span>)}</div>
      </aside>
      <main className="w-2/3 p-8">
        <section className="mb-6"><h2 className="flex items-center gap-2 text-xl font-bold text-cyan-700 mb-2"><Briefcase />Experience</h2>{experience.map(e => <div key={e.id} className="mb-2 text-sm"><h3 className="font-bold">{e.role}</h3><p className="italic text-xs">{e.company} | {e.startDate} - {e.endDate}</p></div>)}</section>
        <section className="mb-6"><h2 className="flex items-center gap-2 text-xl font-bold text-cyan-700 mb-2"><GraduationCap />Education</h2>{education.map(e => <div key={e.id} className="mb-2 text-sm"><h3 className="font-bold">{e.institution}</h3><p>{e.degree}</p></div>)}</section>
        <section className="mb-6"><h2 className="flex items-center gap-2 text-xl font-bold text-cyan-700 mb-2"><Award />Certifications</h2>{certifications.map(c => <p key={c.id} className="text-sm">{c.name} - {c.issuer}</p>)}</section>
        <section><h2 className="flex items-center gap-2 text-xl font-bold text-cyan-700 mb-2"><LangIcon />Languages</h2>{languages.map(l => <p key={l.id} className="text-sm">{l.name} ({l.proficiency})</p>)}</section>
      </main>
    </div>
  );
};
export default TemplateInfographic;