import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const ExperienceSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { experience } = resume;

  const handleAddExperience = () => {
    const newExp = {
      id: crypto.randomUUID(),
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { experience: [...experience, newExp] } });
  };

  const handleRemoveExperience = (id: string) => {
    const updatedExperience = experience.filter(exp => exp.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { experience: updatedExperience } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, id: string) => {
    const { name, value } = e.target;
    const updatedExperience = experience.map(exp => exp.id === id ? { ...exp, [name]: value } : exp);
    dispatch({ type: 'UPDATE_RESUME', payload: { experience: updatedExperience } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">Experience</h3>
        <button onClick={handleAddExperience} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Experience
        </button>
      </div>
      {experience.map(exp => (
        <div key={exp.id} className="p-4 border border-slate-200 rounded-lg space-y-3 relative">
          <button onClick={() => handleRemoveExperience(exp.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500">
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="role" value={exp.role} onChange={e => handleChange(e, exp.id)} placeholder="Role / Title" className={inputStyles} />
            <input type="text" name="company" value={exp.company} onChange={e => handleChange(e, exp.id)} placeholder="Company" className={inputStyles} />
            <input type="text" name="startDate" value={exp.startDate} onChange={e => handleChange(e, exp.id)} placeholder="Start Date (e.g., 2022-01)" className={inputStyles} />
            <input type="text" name="endDate" value={exp.endDate} onChange={e => handleChange(e, exp.id)} placeholder="End Date (e.g., Present)" className={inputStyles} />
          </div>
          <textarea name="description" value={exp.description} onChange={e => handleChange(e, exp.id)} placeholder="Description..." rows={3} className={`${inputStyles} w-full`} />
        </div>
      ))}
    </div>
  );
};

export default ExperienceSection;