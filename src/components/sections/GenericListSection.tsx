import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { ResumeData } from '../../lib/types';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

interface GenericListSectionProps {
  section: keyof ResumeData;
  title: string;
  placeholder: string;
}

const GenericListSection: FC<GenericListSectionProps> = ({ section, title, placeholder }) => {
  const { resume, dispatch } = useResume();
  const items = resume[section] as { id: string, name: string }[];

  const handleAddItem = () => {
    const newItem = { id: crypto.randomUUID(), name: '' };
    dispatch({ type: 'UPDATE_RESUME', payload: { [section]: [...items, newItem] } });
  };

  const handleRemoveItem = (id: string) => {
    const updatedItems = items.filter(item => item.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { [section]: updatedItems } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    const { value } = e.target;
    const updatedItems = items.map(item => item.id === id ? { ...item, name: value } : item);
    dispatch({ type: 'UPDATE_RESUME', payload: { [section]: updatedItems } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">{title}</h3>
        <button onClick={handleAddItem} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add
        </button>
      </div>
      {items.map(item => (
        <div key={item.id} className="flex items-center gap-2">
          <input
            type="text"
            value={item.name}
            onChange={(e) => handleChange(e, item.id)}
            placeholder={placeholder}
            className={inputStyles}
          />
          <button onClick={() => handleRemoveItem(item.id)} className="text-slate-500 hover:text-red-500 p-2">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default GenericListSection;