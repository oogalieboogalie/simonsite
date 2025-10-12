
import React, { useState } from 'react';
import { Project } from '../types';
import ImageUpload from './ImageUpload';

interface ManageProjectsProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

const emptyProject: Omit<Project, 'id'> = {
  title: '',
  description: '',
  imageUrl: '',
  tags: [],
  liveSiteUrl: '',
  sourceCodeUrl: '',
};

const ManageProjects: React.FC<ManageProjectsProps> = ({ projects, setProjects }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState<Omit<Project, 'id' | 'tags'> & { tags: string }>(
    { ...emptyProject, tags: '' }
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({ ...project, tags: project.tags.join(', ') });
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć ten projekt?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const projectData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    };

    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...projectData, id: p.id } : p));
    } else {
      setProjects([...projects, { ...projectData, id: new Date().toISOString() }]);
    }
    closeForm();
  };
  
  const openNewForm = () => {
    setEditingProject(null);
    setFormData({ ...emptyProject, tags: '' });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Zarządzaj Projektami</h2>
        <button onClick={openNewForm} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Dodaj Nowy Projekt</button>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h3 className="text-xl font-bold mb-6">{editingProject ? 'Edytuj Projekt' : 'Dodaj Nowy Projekt'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField name="title" label="Tytuł" value={formData.title} onChange={handleInputChange} />
                    <TextAreaField name="description" label="Opis" value={formData.description} onChange={handleInputChange} />
                    <ImageUpload name="imageUrl" label="Obrazek Projektu" value={formData.imageUrl} onChange={handleImageChange} />
                    <InputField name="tags" label="Tagi (oddzielone przecinkami)" value={formData.tags} onChange={handleInputChange} />
                    <InputField name="liveSiteUrl" label="URL Strony Live" value={formData.liveSiteUrl} onChange={handleInputChange} />
                    <InputField name="sourceCodeUrl" label="URL Kodu Źródłowego" value={formData.sourceCodeUrl} onChange={handleInputChange} />
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={closeForm} className="bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200 px-4 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Anuluj</button>
                        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Zapisz Projekt</button>
                    </div>
                </form>
            </div>
        </div>
      )}

      <div className="space-y-4">
        {projects.map(project => (
          <div key={project.id} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md flex justify-between items-center">
            <p className="font-semibold">{project.title}</p>
            <div className="space-x-2">
              <button onClick={() => handleEdit(project)} className="text-sm text-blue-500 hover:underline">Edytuj</button>
              <button onClick={() => handleDelete(project.id)} className="text-sm text-red-500 hover:underline">Usuń</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper components for the form
const InputField = ({ name, label, value, onChange }: { name: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
    <input type="text" id={name} name={name} value={value} onChange={onChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
  </div>
);

const TextAreaField = ({ name, label, value, onChange }: { name: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
    <textarea id={name} name={name} value={value} onChange={onChange} rows={3} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
  </div>
);


export default ManageProjects;
