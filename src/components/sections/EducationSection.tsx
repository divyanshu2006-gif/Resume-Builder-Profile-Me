import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const EducationSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { education } = resume;

  const handleAddEducation = () => {
    const newEdu = {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      startDate: '',
      endDate: '',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { education: [...education, newEdu] } });
  };

  const handleRemoveEducation = (id: string) => {
    const updatedEducation = education.filter(edu => edu.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { education: updatedEducation } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    const { name, value } = e.target;
    const updatedEducation = education.map(edu => edu.id === id ? { ...edu, [name]: value } : edu);
    dispatch({ type: 'UPDATE_RESUME', payload: { education: updatedEducation } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">Education</h3>
        <button onClick={handleAddEducation} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Education
        </button>
      </div>
      {education.map(edu => (
        <div key={edu.id} className="p-4 border border-slate-200 rounded-lg space-y-3 relative">
          <button onClick={() => handleRemoveEducation(edu.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500">
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="institution" value={edu.institution} onChange={e => handleChange(e, edu.id)} placeholder="Institution" className={inputStyles} />
            <input type="text" name="degree" value={edu.degree} onChange={e => handleChange(e, edu.id)} placeholder="Degree" className={inputStyles} />
            <input type="text" name="startDate" value={edu.startDate} onChange={e => handleChange(e, edu.id)} placeholder="Start Date" className={inputStyles} />
            <input type="text" name="endDate" value={edu.endDate} onChange={e => handleChange(e, edu.id)} placeholder="End Date" className={inputStyles} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default EducationSection;