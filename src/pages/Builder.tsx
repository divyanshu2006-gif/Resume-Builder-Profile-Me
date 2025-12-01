// src/pages/Builder.tsx
import { useState, useRef, type FC, type CSSProperties } from 'react'; // Import CSSProperties
import Header from '../components/Header';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import TemplateSelector from '../components/TemplateSelector';
import { Printer, Scale, X } from 'lucide-react';

const Builder: FC = () => {
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [fitToOnePage, setFitToOnePage] = useState(false);
  
  const resumePreviewRef = useRef<HTMLDivElement>(null);

  const printStyles = `
    @page {
      size: A4;
      margin: 0;
    }
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  `;

  const handlePrint = (fitPage: boolean) => {
    setFitToOnePage(fitPage);
    setIsPrintModalOpen(false);

    setTimeout(() => {
      window.print();
    }, 50);
  };
  
  let scaleStyle: CSSProperties = {};
  if (fitToOnePage && resumePreviewRef.current) {
    const a4Ratio = 297 / 210;
    const targetHeight = resumePreviewRef.current.clientWidth * a4Ratio;
    const actualHeight = resumePreviewRef.current.scrollHeight;
    
    if (actualHeight > targetHeight) {
      const scale = targetHeight / actualHeight;
      scaleStyle = {
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      };
    }
  }

  // --- FIX: Pre-calculate the viewport style safely ---
  const viewportStyle: CSSProperties = {
    aspectRatio: '210 / 297',
  };

  // Only add the height and overflow properties if the ref is available
  if (fitToOnePage && resumePreviewRef.current) {
    viewportStyle.height = resumePreviewRef.current.clientWidth * (297/210);
    viewportStyle.overflow = 'hidden';
  }

  return (
    <>
      <style>{printStyles}</style>
      
      <Header onDownloadClick={() => setIsPrintModalOpen(true)} />
      
      <aside className="w-[450px] fixed top-20 left-0 h-[calc(100vh-80px)] overflow-y-auto p-6 border-r border-slate-200 print:hidden">
        <div className="space-y-8">
          <TemplateSelector />
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Edit Your Resume</h2>
            <ResumeForm />
          </div>
        </div>
      </aside>

      <main className="ml-[450px] pt-28 px-8 pb-8 print:m-0 print:p-0">
        <div className="w-full max-w-4xl mx-auto print:max-w-none">
          <div
            className="rounded-lg shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:rounded-none"
            // --- FIX: Apply the safely calculated style object ---
            style={viewportStyle}
          >
            <div ref={resumePreviewRef} style={scaleStyle}>
              <ResumePreview />
            </div>
          </div>
        </div>
      </main>

      {isPrintModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center print:hidden">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-slate-800">Print Options</h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="p-1 rounded-full hover:bg-slate-200">
                <X size={24} className="text-slate-600" />
              </button>
            </div>
            <p className="text-slate-600 mb-6">
              If your content is long, you can choose to let it flow onto multiple pages or scale it to fit a single page.
            </p>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handlePrint(false)}
                className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Printer size={20} />
                Print (Auto pages)
              </button>
              <button
                onClick={() => handlePrint(true)}
                className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <Scale size={20} />
                Fit to 1 Page & Print
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Builder;