// src/components/ResumePreview.tsx
import type { FC } from 'react';
import { useResume } from '../hooks/useResume';
import { useTemplate } from '../hooks/useTemplate';

// Import ORIGINAL 10 templates
import TemplateClassic from './templates/TemplateClassic';
import TemplateModern from './templates/TemplateModern';
import TemplateMinimalist from './templates/TemplateMinimalist';
import TemplateCorporate from './templates/TemplateCorporate';
import TemplateCreative from './templates/TemplateCreative';
import TemplateExecutive from './templates/TemplateExecutive';
import TemplateTechnical from './templates/TemplateTechnical';
import TemplateStylish from './templates/TemplateStylish';
import TemplateCompact from './templates/TemplateCompact';
import TemplateHorizontal from './templates/TemplateHorizontal';

// Import NEW 10 templates
import TemplateAcademic from './templates/TemplateAcademic';
import TemplateGallery from './templates/TemplateGallery';
import TemplateGrid from './templates/TemplateGrid';
import TemplateInfographic from './templates/TemplateInfographic';
import TemplateMidnight from './templates/TemplateMidnight';
import TemplateMonochrome from './templates/TemplateMonochrome';
import TemplatePaper from './templates/TemplatePaper';
import TemplateProfessional from './templates/TemplateProfessional';
import TemplateSharp from './templates/TemplateSharp';
import TemplateTimeline from './templates/TemplateTimeline';


const ResumePreview: FC = () => {
  const { resume } = useResume();
  const { template } = useTemplate();

  const renderTemplate = () => {
    switch (template) {
      // Original
      case 'modern': return <TemplateModern resume={resume} />;
      case 'minimalist': return <TemplateMinimalist resume={resume} />;
      case 'corporate': return <TemplateCorporate resume={resume} />;
      case 'creative': return <TemplateCreative resume={resume} />;
      case 'executive': return <TemplateExecutive resume={resume} />;
      case 'technical': return <TemplateTechnical resume={resume} />;
      case 'stylish': return <TemplateStylish resume={resume} />;
      case 'compact': return <TemplateCompact resume={resume} />;
      case 'horizontal': return <TemplateHorizontal resume={resume} />;

      // New
      case 'academic': return <TemplateAcademic resume={resume} />;
      case 'gallery': return <TemplateGallery resume={resume} />;
      case 'grid': return <TemplateGrid resume={resume} />;
      case 'infographic': return <TemplateInfographic resume={resume} />;
      case 'midnight': return <TemplateMidnight resume={resume} />;
      case 'monochrome': return <TemplateMonochrome resume={resume} />;
      case 'paper': return <TemplatePaper resume={resume} />;
      case 'professional': return <TemplateProfessional resume={resume} />;
      case 'sharp': return <TemplateSharp resume={resume} />;
      case 'timeline': return <TemplateTimeline resume={resume} />;
      
      // Default
      case 'classic':
      default:
        return <TemplateClassic resume={resume} />;
    }
  };

  return <>{renderTemplate()}</>;
};

export default ResumePreview;