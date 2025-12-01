// src/components/templates/TemplateHorizontal.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateHorizontal: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297]">
      <header className="mb-6 text-center"><h1 className="text-4xl font-bold">{personalInfo.name}</h1><p className="text-sm mt-1">{personalInfo.email} | {personalInfo.phone} | {personalInfo.address} | {personalInfo.linkedin}</p></header>
      <section className="mb-4"><p className="text-sm text-center whitespace-pre-line">{personalInfo.summary}</p></section>
      <div className="border-t-2 border-gray-300 my-4"></div>
      <div className="flex gap-8">
        <div className="w-1/2">
          <h2 className="text-lg font-bold mb-2">Experience</h2>
          {experience.map(exp => <div key={exp.id} className="mb-3"><h3 className="font-bold text-sm">{exp.role}</h3><p className="italic text-xs">{exp.company} | {exp.startDate} - {exp.endDate}</p><ul className="mt-1 text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((l, i) => l.trim() && <li key={i}>{l.replace('•','').trim()}</li>)}</ul></div>)}
        </div>
        <div className="w-1/2 border-l-2 border-gray-300 pl-8">
          <h2 className="text-lg font-bold mb-2">Education</h2>
          {education.map(edu => <div key={edu.id} className="mb-3"><h3 className="font-bold text-sm">{edu.institution}</h3><p className="text-xs">{edu.degree}</p><p className="text-xs">{edu.startDate} - {edu.endDate}</p></div>)}
          <h2 className="text-lg font-bold mb-2 mt-6">Skills</h2>
          <div className="flex flex-wrap gap-1">{skills.map(skill => <span key={skill.id} className="bg-gray-200 text-xs px-2 py-0.5 rounded">{skill.name}</span>)}</div>
        </div>
      </div>
    </div>
  );
};
export default TemplateHorizontal;