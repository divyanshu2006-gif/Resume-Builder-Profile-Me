// src/components/ResumeForm.tsx
import type { FC } from 'react';
import PersonalInfoSection from './sections/PersonalInfoSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import GenericListSection from './sections/GenericListSection';
// --- IMPORT NEW SECTIONS ---
import CertificationsSection from './sections/CertificationsSection';
import LanguagesSection from './sections/LanguagesSection';
import ReferencesSection from './sections/ReferencesSection';

const ResumeForm: FC = () => {
  return (
    <div className="space-y-8">
      <PersonalInfoSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      {/* --- ADD NEW SECTIONS TO THE FORM --- */}
      <CertificationsSection />
      <LanguagesSection />
      <GenericListSection
        section="achievements"
        title="Achievements"
        placeholder="e.g., Dean's List, Hackathon Winner"
      />
      <GenericListSection
        section="hobbies"
        title="Hobbies"
        placeholder="e.g., Hiking, Chess, Painting"
      />
      <ReferencesSection />
    </div>
  );
};

export default ResumeForm;