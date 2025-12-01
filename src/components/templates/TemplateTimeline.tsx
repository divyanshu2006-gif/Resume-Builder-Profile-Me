// src/components/templates/TemplateTimeline.tsx
import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
interface TemplateProps { resume: ResumeData }

const TemplateTimeline: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="p-8 bg-white w-full aspect-[210/297]">
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <p>{personalInfo.title}</p>
      </header>
      <main className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gray-300"></div>
        {experience.map((exp, index) => (
          <div key={exp.id} className={`flex ${index % 2 === 0 ? 'flex-row-reverse' : ''} items-start mb-6`}>
            <div className="w-1/2 px-4">
              <h3 className="font-bold">{exp.role}</h3>
              <p className="text-sm italic">{exp.company}</p>
              <p className="text-xs mt-1 whitespace-pre-line">{exp.description}</p>
            </div>
            <div className="w-12 flex-shrink-0 flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-blue-500 z-10"></div>
              <p className="text-xs mt-1">{exp.endDate}</p>
            </div>
            <div className="w-1/2 px-4"></div>
          </div>
        ))}
        {education.map((edu, index) => (
          <div key={edu.id} className={`flex ${experience.length % 2 === index % 2 ? 'flex-row-reverse' : ''} items-start mb-6`}>
            <div className="w-1/2 px-4">
              <h3 className="font-bold">{edu.institution}</h3>
              <p className="text-sm italic">{edu.degree}</p>
            </div>
            <div className="w-12 flex-shrink-0 flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-green-500 z-10"></div>
              <p className="text-xs mt-1">{edu.endDate}</p>
            </div>
            <div className="w-1/2 px-4"></div>
          </div>
        ))}
      </main>
      <footer className="text-center mt-6 pt-4 border-t-2 border-gray-200">
        <h2 className="font-bold">Skills</h2>
        <p className="text-sm">{skills.map(s => s.name).join(' • ')}</p>
      </footer>
    </div>
  );
};
export default TemplateTimeline;