import type { ChangeEvent, FC } from 'react';
import { useResume } from '../../hooks/useResume';
import { Upload, X } from 'lucide-react';

const inputStyles = "p-2 bg-slate-100 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition text-slate-800";

const PersonalInfoSection: FC = () => {
  const { resume, dispatch } = useResume();
  const { personalInfo } = resume;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    dispatch({ type: 'UPDATE_RESUME', payload: { personalInfo: { ...personalInfo, [name]: value } } });
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        dispatch({ type: 'UPDATE_RESUME', payload: { personalInfo: { ...personalInfo, photo: reader.result as string } } });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    dispatch({ type: 'UPDATE_RESUME', payload: { personalInfo: { ...personalInfo, photo: '' } } });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-emerald-600">Personal Information</h3>

      <div className="flex items-center gap-4">
        {personalInfo.photo ? (
          <div className="relative">
            <img src={personalInfo.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
            <button onClick={removePhoto} className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 hover:bg-red-600">
              <X size={14} />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-dashed border-slate-300 cursor-pointer hover:bg-slate-100">
            <Upload size={24} className="text-slate-500" />
            <span className="text-xs text-slate-500 mt-1">Upload</span>
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          </label>
        )}
        <p className="text-sm text-slate-500">Add a profile picture for supported templates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" name="name" value={personalInfo.name} onChange={handleChange} placeholder="Name" className={inputStyles} />
        <input type="text" name="title" value={personalInfo.title} onChange={handleChange} placeholder="Title (e.g. Software Engineer)" className={inputStyles} />
        <input type="email" name="email" value={personalInfo.email} onChange={handleChange} placeholder="Email" className={inputStyles} />
        <input type="tel" name="phone" value={personalInfo.phone} onChange={handleChange} placeholder="Phone" className={inputStyles} />
        <input type="text" name="address" value={personalInfo.address} onChange={handleChange} placeholder="Address" className={`${inputStyles} md:col-span-2`} />
        <input type="text" name="linkedin" value={personalInfo.linkedin} onChange={handleChange} placeholder="LinkedIn Profile URL" className={inputStyles} />
        <input type="text" name="github" value={personalInfo.github} onChange={handleChange} placeholder="GitHub Profile URL" className={inputStyles} />
        <textarea name="summary" value={personalInfo.summary} onChange={handleChange} placeholder="Professional Summary" rows={4} className={`${inputStyles} md:col-span-2`} />
      </div>
    </div>
  );
};

export default PersonalInfoSection;