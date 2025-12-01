// src/components/templates/TemplateModern.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
import { Mail, Phone, MapPin, Linkedin, Star } from 'lucide-react';

interface TemplateProps {
  resume: ResumeData;
}

const TemplateModern: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;

  return (
    <div className="w-full aspect-[210/297] overflow-auto bg-white flex">
      {/* Left Sidebar */}
      <aside className="w-1/3 bg-gray-800 text-white p-6">
        <h1 className="text-3xl font-bold">{personalInfo.name}</h1>
        <div className="mt-8 space-y-4 text-sm">
          <h2 className="text-lg font-semibold border-b border-gray-500 pb-1">Contact</h2>
          <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2"><Mail size={14} />{personalInfo.email}</a>
          <span className="flex items-center gap-2"><Phone size={14} />{personalInfo.phone}</span>
          <span className="flex items-center gap-2"><MapPin size={14} />{personalInfo.address}</span>
          <a href={`https://${personalInfo.linkedin}`} className="flex items-center gap-2"><Linkedin size={14} />LinkedIn</a>
        </div>
        <div className="mt-8 space-y-2 text-sm">
          <h2 className="text-lg font-semibold border-b border-gray-500 pb-1">Skills</h2>
          {skills.map(skill => <span key={skill.id} className="flex items-center gap-2"><Star size={14} />{skill.name}</span>)}
        </div>
      </aside>

      {/* Main Content */}
      <main className="w-2/3 p-8">
        <section className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3">Summary</h2>
          <p className="text-sm text-gray-700 whitespace-pre-line">{personalInfo.summary}</p>
        </section>
        <section className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3">Experience</h2>
          {experience.map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-md text-gray-800">{exp.role}</h3>
                <p className="text-xs text-gray-600">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-md text-gray-700 italic">{exp.company}</p>
              <ul className="mt-1 text-xs text-gray-700 whitespace-pre-line">
                {exp.description.split('\n').map((line, index) => line.trim() && <li className="list-disc list-inside" key={index}>{line.replace('•','').trim()}</li>)}
              </ul>
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3">Education</h2>
          {education.map(edu => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-md text-gray-800">{edu.institution}</h3>
                <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
              </div>
              <p className="text-md text-gray-700">{edu.degree}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default TemplateModern;