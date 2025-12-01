// src/components/TemplateSelector.tsx
import { useRef, useState, type FC, type KeyboardEvent } from 'react';
import { useTemplate } from '../hooks/useTemplate';
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const templates = [
  // Original 10
  { id: 'classic', name: 'Classic' }, { id: 'modern', name: 'Modern' },
  { id: 'minimalist', name: 'Minimalist' }, { id: 'corporate', name: 'Corporate' },
  { id: 'creative', name: 'Creative' }, { id: 'executive', name: 'Executive' },
  { id: 'technical', name: 'Technical' }, { id: 'stylish', name: 'Stylish' },
  { id: 'compact', name: 'Compact' }, { id: 'horizontal', name: 'Horizontal' },
  // New 10
  { id: 'professional', name: 'Professional' }, { id: 'academic', name: 'Academic' },
  { id: 'monochrome', name: 'Monochrome' }, { id: 'grid', name: 'Grid' },
  { id: 'paper', name: 'Paper' }, { id: 'midnight', name: 'Midnight' },
  { id: 'sharp', name: 'Sharp (Photo)' }, { id: 'gallery', name: 'Gallery (Photo)' },
  { id: 'infographic', name: 'Infographic (Photo)' }, { id: 'timeline', name: 'Timeline' },
];

const TemplateVisual: FC<{ id: string }> = ({ id }) => {
  // Simple visual representations for each template
  switch (id) {
    // Original
    case 'classic': return <div className="w-full h-full bg-slate-100 flex flex-col p-2 gap-1"><div className="h-4 w-full bg-slate-300 rounded-sm"></div><div className="h-2 w-3/4 bg-slate-300 rounded-sm"></div><div className="h-8 w-full bg-slate-300 rounded-sm mt-auto"></div></div>;
    case 'modern': return <div className="w-full h-full bg-slate-100 flex p-2 gap-2"><div className="w-1/3 h-full bg-slate-300 rounded-sm"></div><div className="w-2/3 h-full flex flex-col gap-1"><div className="h-4 w-full bg-slate-300 rounded-sm"></div><div className="h-2 w-3/4 bg-slate-300 rounded-sm"></div></div></div>;
    case 'minimalist': return <div className="w-full h-full bg-slate-100 flex flex-col items-center p-2 gap-1"><div className="h-3 w-3/4 bg-slate-300 rounded-sm"></div><div className="h-2 w-1/2 bg-slate-300 rounded-sm"></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-2"></div><div className="h-2 w-full bg-slate-300 rounded-sm"></div></div>;
    case 'corporate': return <div className="w-full h-full bg-slate-100 flex flex-col"><div className="h-6 w-full bg-sky-300"></div><div className="p-2 flex-1 flex flex-col gap-1"><div className="h-2 w-full bg-slate-300 rounded-sm"></div><div className="h-2 w-3/4 bg-slate-300 rounded-sm"></div></div></div>;
    case 'creative': return <div className="w-full h-full bg-slate-100 flex"><div className="w-1/3 h-full bg-emerald-300"></div><div className="flex-1 p-2"><div className="h-2 w-full bg-slate-300 rounded-sm"></div></div></div>;
    case 'executive': return <div className="w-full h-full bg-slate-100 flex flex-col p-2 gap-1"><div className="flex items-center gap-2 border-b-2 border-slate-300 pb-1"><div className="w-6 h-6 bg-slate-300 rounded-sm"></div><div className="h-3 flex-1 bg-slate-300 rounded-sm"></div></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-1"></div></div>;
    case 'technical': return <div className="w-full h-full bg-slate-100 p-2"><div className="h-3 w-1/2 bg-slate-300 rounded-sm"></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-2"></div></div>;
    case 'stylish': return <div className="w-full h-full bg-slate-100 flex p-2 gap-2"><div className="w-2/3 h-full flex flex-col gap-1"><div className="h-4 w-full bg-slate-300 rounded-sm"></div></div><div className="w-1/3 h-full bg-slate-200 rounded-sm"></div></div>;
    case 'compact': return <div className="w-full h-full bg-slate-100 p-2 flex flex-col gap-1"><div className="h-3 w-1/2 bg-slate-300 rounded-sm mx-auto"></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-1"></div><div className="h-2 w-full bg-slate-300 rounded-sm"></div></div>;
    case 'horizontal': return <div className="w-full h-full bg-slate-100 p-2 flex flex-col gap-1"><div className="h-4 w-full bg-slate-300 rounded-sm"></div><div className="flex-1 border-t-2 border-slate-300 mt-1 flex gap-2 pt-1"><div className="w-1/2 h-full bg-slate-300 rounded-sm"></div><div className="w-1/2 h-full bg-slate-300 rounded-sm"></div></div></div>;
    // New
    case 'professional': return <div className="w-full h-full bg-slate-100 p-2"><div className="h-6 w-full border-b-2 border-slate-300"></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-2"></div></div>;
    case 'academic': return <div className="w-full h-full bg-slate-100 p-2"><div className="h-4 w-full border-b-2 border-slate-300"></div><div className="h-2 w-full bg-slate-300 rounded-sm mt-2"></div></div>;
    case 'monochrome': return <div className="w-full h-full bg-black p-2"><div className="h-4 w-3/4 bg-white rounded-sm"></div><div className="h-2 w-full bg-white rounded-sm mt-2"></div></div>;
    case 'grid': return <div className="w-full h-full bg-slate-100 p-2 flex gap-2"><div className="w-2/3 h-full bg-slate-300 rounded-sm"></div><div className="w-1/3 h-full bg-slate-300 rounded-sm"></div></div>;
    case 'paper': return <div className="w-full h-full bg-[#FDFBF7] p-2 flex gap-2"><div className="w-1 h-full bg-red-700"></div><div className="h-2 w-full bg-slate-300 rounded-sm"></div></div>;
    case 'midnight': return <div className="w-full h-full bg-gray-900 p-2"><div className="h-3 w-1/2 bg-teal-400 rounded-sm"></div><div className="h-2 w-full bg-gray-700 rounded-sm mt-2"></div></div>;
    case 'sharp': return <div className="w-full h-full bg-slate-100 p-2 flex gap-2"><div className="w-1/3 h-1/2 bg-slate-300"></div><div className="w-2/3 border-l-2 border-slate-300 pl-2"></div></div>;
    case 'gallery': return <div className="w-full h-full bg-slate-100 flex"><div className="w-1/3 h-full bg-zinc-800 p-1"><div className="w-6 h-6 rounded-full bg-zinc-500 mx-auto"></div></div><div className="flex-1"></div></div>;
    case 'infographic': return <div className="w-full h-full bg-slate-100 flex"><div className="w-1/3 h-full bg-cyan-600"></div><div className="flex-1 p-2 flex flex-col gap-2"><div className="h-3 w-full bg-slate-300 rounded-sm"></div></div></div>;
    case 'timeline': return <div className="w-full h-full bg-slate-100 p-2 relative"><div className="absolute left-1/2 h-full w-0.5 bg-slate-300"></div><div className="absolute top-4 left-[45%] w-2 h-2 rounded-full bg-blue-500"></div></div>;
    default: return null;
  }
};

const TemplateSelector: FC = () => {
  const { template, setTemplate } = useTemplate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState('');

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleJumpToTemplate = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const num = parseInt(inputValue, 10);
      if (!isNaN(num) && num >= 1 && num <= templates.length) {
        const targetTemplate = templates[num - 1];
        setTemplate(targetTemplate.id);
        if (scrollContainerRef.current) {
          const itemWidth = scrollContainerRef.current.children[0]?.clientWidth || 0;
          const gap = 16;
          const scrollLeft = (num - 1) * (itemWidth + gap);
          scrollContainerRef.current.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
        setInputValue('');
      }
    }
  };

  const currentIndex = templates.findIndex(t => t.id === template);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-slate-800">Choose a Template</h2>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleJumpToTemplate}
            placeholder={`${currentIndex + 1}/${templates.length}`}
            className="w-16 text-center bg-slate-100 border border-slate-300 rounded-md py-1 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button onClick={() => scroll('left')} className="p-1 rounded-full bg-slate-200 hover:bg-slate-300 transition text-slate-600"><ChevronLeft size={20} /></button>
          <button onClick={() => scroll('right')} className="p-1 rounded-full bg-slate-200 hover:bg-slate-300 transition text-slate-600"><ChevronRight size={20} /></button>
        </div>
      </div>
      
      <p className="text-xs text-slate-500 mb-4">
        Enter a number (1-{templates.length}) and press Enter to jump.
      </p>

      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
      >
        {templates.map((t) => (
          <div key={t.id} className="snap-center flex-shrink-0">
            <button
              onClick={() => setTemplate(t.id)}
              className={`relative w-48 h-32 rounded-lg border-2 transition-all duration-300 overflow-hidden group ${
                template === t.id ? 'border-emerald-500' : 'border-slate-300 hover:border-emerald-500'
              }`}
            >
              <TemplateVisual id={t.id} />
              <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-bold drop-shadow-md">{t.name}</span>
              </div>
              {template === t.id && (
                <div className="absolute top-1 right-1 bg-emerald-500 text-white rounded-full">
                  <CheckCircle size={20} />
                </div>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;