import type { ChangeEvent, FC, KeyboardEvent } from 'react';
import { useResume } from '../../hooks/useResume';
import { X } from 'lucide-react';
import { useState } from 'react';

const SkillsSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { skills } = resume;
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() === '' || skills.some(s => s.name.toLowerCase() === newSkill.trim().toLowerCase())) {
      setNewSkill('');
      return;
    }
    const skill = { id: crypto.randomUUID(), name: newSkill.trim() };
    dispatch({ type: 'UPDATE_RESUME', payload: { skills: [...skills, skill] } });
    setNewSkill('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (id: string) => {
    const updatedSkills = skills.filter(skill => skill.id !== id);
    dispatch({ type: 'UPDATE_RESUME', payload: { skills: updatedSkills } });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-emerald-600">Skills</h3>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a skill and press Enter"
          className="p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill.id} className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
            {skill.name}
            <button onClick={() => handleRemoveSkill(skill.id)} className="text-emerald-600 hover:text-emerald-800">
              <X size={14} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;