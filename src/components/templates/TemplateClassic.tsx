import type { FC } from 'react';
import type { ResumeData } from '../../lib/types';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

interface TemplateProps {
  resume: ResumeData;
}

const TemplateClassic: FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills } = resume;

  return (
    <div className="bg-white w-full aspect-[210/297] overflow-auto font-sans text-gray-800">
      <div className="flex min-h-full">
        {/* Left Sidebar */}
        <aside className="w-1/3 bg-gray-100 p-8 flex flex-col items-center">
          {/* Photo Display */}
          {personalInfo.photo && (
            <div className="mb-6">
              <img src={personalInfo.photo} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md" />
            </div>
          )}

          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{personalInfo.name}</h1>
            <h2 className="text-lg font-semibold text-blue-600">{personalInfo.title}</h2>
          </header>

          <section className="mb-8 w-full">
            <h3 className="text-lg font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4 text-center">Contact</h3>
            <div className="text-sm space-y-3">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 hover:text-blue-600">
                <Mail size={16} className="text-blue-500 flex-shrink-0" />
                <span className="break-all">{personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-blue-500 flex-shrink-0" />
                <span>{personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-blue-500 flex-shrink-0" />
                <span>{personalInfo.address}</span>
              </div>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-600">
                <Linkedin size={16} className="text-blue-500 flex-shrink-0" />
                <span className="break-all">{personalInfo.linkedin}</span>
              </a>
            </div>
          </section>

          <section className="w-full">
            <h3 className="text-lg font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4 text-center">Skills</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {skills.map(skill => (
                <span key={skill.id} className="bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">{skill.name}</span>
              ))}
            </div>
          </section>
        </aside>

        {/* Main Content */}
        <main className="w-2/3 p-8">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-4">Summary</h2>
            <p className="text-sm leading-relaxed whitespace-pre-line">{personalInfo.summary}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-4">Experience</h2>
            {experience.map(exp => (
              <div key={exp.id} className="mb-6 relative pl-6">
                <div className="absolute left-0 h-full w-0.5 bg-gray-300">
                  <div className="absolute top-1 -left-[5px] w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
                <p className="text-xs font-medium text-gray-600 mb-1">{exp.startDate} - {exp.endDate}</p>
                <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                <p className="text-md font-semibold text-gray-700 mb-2">{exp.company}</p>
                <ul className="text-sm list-disc list-inside space-y-1 whitespace-pre-line">
                  {exp.description.split('\n').map((line, index) => line.trim() && <li key={index}>{line.replace('•','').trim()}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-4">Education</h2>
            {education.map(edu => (
              <div key={edu.id} className="mb-4">
                <p className="text-xs font-medium text-gray-600">{edu.startDate} - {edu.endDate}</p>
                <h3 className="text-lg font-bold text-gray-900">{edu.institution}</h3>
                <p className="text-md font-semibold text-gray-700">{edu.degree}</p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default TemplateClassic;