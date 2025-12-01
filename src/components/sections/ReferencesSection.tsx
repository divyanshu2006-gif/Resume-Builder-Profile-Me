// src/components/sections/ReferencesSection.tsx
import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Reference } from '../../lib/types';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const ReferencesSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { references } = resume;

  const handleAddItem = () => {
    const newItem: Reference = {
      id: crypto.randomUUID(),
      name: '',
      contact: '',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { references: [...references, newItem] } });
  };

  const handleRemoveItem = (id: string) => {
    dispatch({ type: 'UPDATE_RESUME', payload: { references: references.filter(item => item.id !== id) } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_RESUME', payload: { references: references.map(item => item.id === id ? { ...item, [name]: value } : item) } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">References</h3>
        <button onClick={handleAddItem} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Reference
        </button>
      </div>
      {references.length > 0 && <p className="text-xs text-slate-500">Provide references upon request or list them here.</p>}
      {references.map(ref => (
        <div key={ref.id} className="p-4 border border-slate-200 rounded-lg space-y-3 relative">
          <button onClick={() => handleRemoveItem(ref.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500"><Trash2 size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" value={ref.name} onChange={e => handleChange(e, ref.id)} placeholder="Reference Name & Title" className={inputStyles} />
            <input type="text" name="contact" value={ref.contact} onChange={e => handleChange(e, ref.id)} placeholder="Contact (Email or Phone)" className={inputStyles} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReferencesSection;