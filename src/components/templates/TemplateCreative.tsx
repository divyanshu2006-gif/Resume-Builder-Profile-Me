// src/components/templates/TemplateCreative.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

interface TemplateProps { resume: ResumeData }

const TemplateCreative: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="w-full aspect-[210/297] bg-white flex">
      <aside className="w-1/3 bg-emerald-600 text-white p-6 flex flex-col items-center text-center">
        {personalInfo.photo && (
          <img src={personalInfo.photo} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-white mb-4" />
        )}
        <h1 className="text-3xl font-bold">{personalInfo.name}</h1>
        <div className="mt-8 space-y-3 text-sm text-left self-start">
          <h2 className="text-lg font-semibold border-b border-emerald-400 pb-1 mb-2">Contact</h2>
          <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2"><Mail size={14} />{personalInfo.email}</a>
          <span className="flex items-center gap-2"><Phone size={14} />{personalInfo.phone}</span>
          <span className="flex items-center gap-2"><MapPin size={14} />{personalInfo.address}</span>
          <a href={`https://${personalInfo.linkedin}`} className="flex items-center gap-2"><Linkedin size={14} />LinkedIn</a>
        </div>
        <div className="mt-8 space-y-2 text-sm text-left self-start w-full">
          <h2 className="text-lg font-semibold border-b border-emerald-400 pb-1 mb-2">Skills</h2>
          {skills.map(skill => <p key={skill.id} className="text-sm">{skill.name}</p>)}
        </div>
      </aside>
      <main className="w-2/3 p-8">
        <section className="mb-6"><h2 className="text-xl font-bold text-emerald-700 mb-2">Summary</h2><p className="text-sm text-gray-700 whitespace-pre-line">{personalInfo.summary}</p></section>
        <section className="mb-6"><h2 className="text-xl font-bold text-emerald-700 mb-2">Experience</h2>{experience.map(exp => <div key={exp.id} className="mb-4"><h3 className="font-bold text-md">{exp.role} | {exp.company}</h3><p className="text-xs text-gray-600">{exp.startDate} - {exp.endDate}</p><ul className="mt-1 text-xs list-disc list-inside whitespace-pre-line">{exp.description.split('\n').map((line, i) => line.trim() && <li key={i}>{line.replace('•','').trim()}</li>)}</ul></div>)}</section>
        <section><h2 className="text-xl font-bold text-emerald-700 mb-2">Education</h2>{education.map(edu => <div key={edu.id} className="mb-2"><h3 className="font-bold text-md">{edu.institution}</h3><p className="text-sm">{edu.degree}</p><p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p></div>)}</section>
      </main>
    </div>
  );
};
export default TemplateCreative;