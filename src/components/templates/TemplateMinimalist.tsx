// src/components/templates/TemplateMinimalist.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';

interface TemplateProps {
  resume: ResumeData;
}

const TemplateMinimalist: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;

  return (
    <div className="p-10 bg-white w-full aspect-[210/297] overflow-auto font-serif">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-widest text-gray-800 uppercase">{personalInfo.name}</h1>
        <p className="text-sm text-gray-600 mt-2">
          {personalInfo.email} | {personalInfo.phone} | {personalInfo.address} | {personalInfo.linkedin}
        </p>
      </header>

      {/* Summary */}
      <section className="mb-6">
        <p className="text-center text-gray-700 text-sm italic">{personalInfo.summary}</p>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="text-sm font-bold tracking-widest text-gray-700 uppercase mb-3 border-b border-gray-300 pb-1">Experience</h2>
        {experience.map(exp => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-md text-gray-800">{exp.company}</h3>
              <p className="text-xs text-gray-600">{exp.startDate} - {exp.endDate}</p>
            </div>
            <p className="text-sm text-gray-700 italic">{exp.role}</p>
            <ul className="mt-1 text-xs text-gray-700 whitespace-pre-line">
              {exp.description.split('\n').map((line, index) => line.trim() && <li className="list-disc list-inside" key={index}>{line.replace('•','').trim()}</li>)}
            </ul>
          </div>
        ))}
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-sm font-bold tracking-widest text-gray-700 uppercase mb-3 border-b border-gray-300 pb-1">Education</h2>
        {education.map(edu => (
          <div key={edu.id} className="mb-2">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-md text-gray-800">{edu.institution}</h3>
              <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
            </div>
            <p className="text-sm text-gray-700">{edu.degree}</p>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-sm font-bold tracking-widest text-gray-700 uppercase mb-3 border-b border-gray-300 pb-1">Skills</h2>
        <p className="text-sm text-gray-700">
          {skills.map(skill => skill.name).join(' • ')}
        </p>
      </section>
    </div>
  );
};

export default TemplateMinimalist;