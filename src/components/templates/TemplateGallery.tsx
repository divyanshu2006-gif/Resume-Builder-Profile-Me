// src/components/templates/TemplateGallery.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateGallery: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="w-full aspect-[210/297] bg-white flex">
      <aside className="w-[40%] bg-zinc-800 text-white p-6 flex flex-col justify-between">
        <div>
          {personalInfo.photo && (
            <img src={personalInfo.photo} alt="Profile" className="w-40 h-40 rounded-full object-cover mx-auto border-4 border-zinc-500" />
          )}
          <h1 className="text-3xl font-bold text-center mt-4">{personalInfo.name}</h1>
          <p className="text-center text-zinc-300">{personalInfo.title}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mt-6 border-b border-zinc-600 pb-1">Contact</h2>
          <p className="text-xs mt-2 break-all">{personalInfo.email}</p>
          <p className="text-xs mt-1">{personalInfo.phone}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mt-6 border-b border-zinc-600 pb-1">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-1">{skills.map(s => <span key={s.id} className="bg-zinc-700 text-xs px-2 py-1 rounded">{s.name}</span>)}</div>
        </div>
      </aside>
      <main className="w-[60%] p-8">
        <section className="mb-6"><h2 className="text-2xl font-bold text-zinc-800">Summary</h2><p className="text-sm mt-1 whitespace-pre-line">{personalInfo.summary}</p></section>
        <section className="mb-6"><h2 className="text-2xl font-bold text-zinc-800">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-3"><h3 className="font-semibold">{exp.role} - {exp.company}</h3><p className="text-xs text-zinc-600">{exp.startDate} to {exp.endDate}</p><p className="text-xs mt-1 whitespace-pre-line">{exp.description}</p></div>)}</section>
        <section className="mb-6"><h2 className="text-2xl font-bold text-zinc-800">Education</h2>{education.map(edu => <div key={edu.id}><h3 className="font-semibold">{edu.institution}</h3><p>{edu.degree}</p></div>)}</section>
        <section><h2 className="text-2xl font-bold text-zinc-800">Projects</h2>{projects.map(p => <div key={p.id}><h3 className="font-semibold">{p.name}</h3><p className="text-sm whitespace-pre-line">{p.description}</p></div>)}</section>
      </main>
    </div>
  );
};
export default TemplateGallery;