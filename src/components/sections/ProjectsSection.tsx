import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const ProjectsSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { projects } = resume;

  const handleAddProject = () => {
    const newProject = {
      id: crypto.randomUUID(),
      name: 'New Project',
      url: '',
      description: '',
    };
    dispatch({ type: 'UPDATE_RESUME', payload: { projects: [...projects, newProject] } });
  };

  const handleRemoveProject = (id: string) => {
    dispatch({ type: 'UPDATE_RESUME', payload: { projects: projects.filter(p => p.id !== id) } });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, id: string) => {
    const { name, value } = e.target;
    const updatedProjects = projects.map(p => p.id === id ? { ...p, [name]: value } : p);
    dispatch({ type: 'UPDATE_RESUME', payload: { projects: updatedProjects } });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-emerald-600">Projects</h3>
        <button onClick={handleAddProject} className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          <Plus size={18} /> Add Project
        </button>
      </div>
      {projects.map(project => (
        <div key={project.id} className="p-4 border border-slate-200 rounded-lg space-y-3 relative">
          <button onClick={() => handleRemoveProject(project.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-500">
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" value={project.name} onChange={(e) => handleChange(e, project.id)} placeholder="Project Name" className={inputStyles} />
            <input type="text" name="url" value={project.url} onChange={(e) => handleChange(e, project.id)} placeholder="Project URL" className={inputStyles} />
          </div>
          <textarea name="description" value={project.description} onChange={(e) => handleChange(e, project.id)} placeholder="Description" rows={3} className={`${inputStyles} w-full`} />
        </div>
      ))}
    </div>
  );
};

export default ProjectsSection;