// src/components/sections/LanguagesSection.tsx
import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Language } from '../../lib/types';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";
const selectStyles = `${inputStyles} appearance-none`;

const LanguagesSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { languages } = resume;

  const handleAddItem = () => {
    const newItem: Language = {
      id: crypto.randomUUID(),
      name: '',
      proficiency: 'Professional',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { languages: [...languages, newItem] } });
  };

  const handleRemoveItem = (id: string) => {
    const updatedItems = languages.filter(item => item.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { languages: updatedItems } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>, id: string) => {
    const { name, value } = e.target;
    const updatedItems = languages.map(item => item.id === id ? { ...item, [name]: value } : item);
    dispatch({ type: 'UPDATE_RESUME', payload: { languages: updatedItems } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">Languages</h3>
        <button onClick={handleAddItem} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Language
        </button>
      </div>
      {languages.map(lang => (
        <div key={lang.id} className="p-4 border border-slate-200 rounded-lg relative">
          <button onClick={() => handleRemoveItem(lang.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500">
            <Trash2 size={16} />
          </button>
          <div className="flex items-center gap-4">
            <input type="text" name="name" value={lang.name} onChange={e => handleChange(e, lang.id)} placeholder="Language (e.g., Spanish)" className={inputStyles} />
            <select name="proficiency" value={lang.proficiency} onChange={e => handleChange(e, lang.id)} className={selectStyles}>
              <option>Native</option>
              <option>Fluent</option>
              <option>Professional</option>
              <option>Intermediate</option>
              <option>Basic</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LanguagesSection;