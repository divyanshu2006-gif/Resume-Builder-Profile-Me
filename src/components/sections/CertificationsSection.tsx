// src/components/sections/CertificationsSection.tsx
import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';
import type { Certification } from '../../lib/types';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const CertificationsSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { certifications } = resume;

  const handleAddItem = () => {
    const newItem: Certification = {
      id: crypto.randomUUID(),
      name: '',
      issuer: '',
      date: '',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { certifications: [...certifications, newItem] } });
  };

  const handleRemoveItem = (id: string) => {
    const updatedItems = certifications.filter(item => item.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { certifications: updatedItems } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    const { name, value } = e.target;
    const updatedItems = certifications.map(item => item.id === id ? { ...item, [name]: value } : item);
    dispatch({ type: 'UPDATE_RESUME', payload: { certifications: updatedItems } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">Certifications</h3>
        <button onClick={handleAddItem} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Certification
        </button>
      </div>
      {certifications.map(cert => (
        <div key={cert.id} className="p-4 border border-slate-200 rounded-lg space-y-3 relative">
          <button onClick={() => handleRemoveItem(cert.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500">
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" value={cert.name} onChange={e => handleChange(e, cert.id)} placeholder="Certification Name" className={inputStyles} />
            <input type="text" name="issuer" value={cert.issuer} onChange={e => handleChange(e, cert.id)} placeholder="Issuer (e.g., Google)" className={inputStyles} />
            <input type="text" name="date" value={cert.date} onChange={e => handleChange(e, cert.id)} placeholder="Date (e.g., 2023-05)" className={`${inputStyles} md:col-span-2`} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CertificationsSection;