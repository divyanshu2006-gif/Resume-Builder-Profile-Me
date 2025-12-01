// src/components/templates/TemplateCorporate.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

interface TemplateProps {
  resume: ResumeData;
}

const TemplateCorporate: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;

  return (
    <div className="w-full aspect-[210/297] overflow-auto bg-white flex flex-col">
      {/* Header */}
      <header className="bg-sky-700 text-white p-8">
        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 mt-4 text-sm">
          <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2"><Mail size={14} />{personalInfo.email}</a>
          <span className="flex items-center gap-2"><Phone size={14} />{personalInfo.phone}</span>
          <span className="flex items-center gap-2"><MapPin size={14} />{personalInfo.address}</span>
          <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Linkedin size={14} />LinkedIn</a>
        </div>
      </header>

      <main className="p-8 flex-1">
        {/* Summary */}
        <section className="mb-6">
          <h2 className="text-xl font-bold text-sky-800 border-b-2 border-sky-200 pb-1 mb-2">Summary</h2>
          <p className="text-gray-700 text-sm whitespace-pre-line">{personalInfo.summary}</p>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <h2 className="text-xl font-bold text-sky-800 border-b-2 border-sky-200 pb-1 mb-2">Experience</h2>
          {experience.map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-md text-gray-800">{exp.role}</h3>
                <p className="text-xs text-gray-600">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-sm text-gray-700 italic">{exp.company}</p>
              <ul className="mt-1 text-xs text-gray-700 whitespace-pre-line">
                {exp.description.split('\n').map((line, index) => line.trim() && <li className="list-disc list-inside" key={index}>{line.replace('•','').trim()}</li>)}
              </ul>
            </div>
          ))}
        </section>

        {/* Education & Skills Grid */}
        <div className="grid grid-cols-2 gap-8">
            <section>
              <h2 className="text-xl font-bold text-sky-800 border-b-2 border-sky-200 pb-1 mb-2">Education</h2>
              {education.map(edu => (
                <div key={edu.id} className="mb-2">
                  <h3 className="font-bold text-md text-gray-800">{edu.institution}</h3>
                  <div className="flex justify-between text-sm text-gray-600">
                    <p>{edu.degree}</p>
                    <p>{edu.startDate} - {edu.endDate}</p>
                  </div>
                </div>
              ))}
            </section>
            <section>
              <h2 className="text-xl font-bold text-sky-800 border-b-2 border-sky-200 pb-1 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="bg-sky-100 text-sky-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
        </div>
      </main>
    </div>
  );
};

export default TemplateCorporate;