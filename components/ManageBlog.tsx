
import React, { useState } from 'react';
import { BlogPost } from '../types';
import ImageUpload from './ImageUpload';

interface ManageBlogProps {
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
}

const emptyPost: Omit<BlogPost, 'id'> = {
  title: '',
  featuredImageUrl: '',
  publishDate: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD
  readTime: 0,
  excerpt: '',
  content: '',
};

const ManageBlog: React.FC<ManageBlogProps> = ({ blogPosts, setBlogPosts }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState<Omit<BlogPost, 'id'>>(emptyPost);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value, 10) : value }));
  };

  const handleImageChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData(post);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć ten wpis?')) {
      setBlogPosts(blogPosts.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      setBlogPosts(blogPosts.map(p => p.id === editingPost.id ? { ...formData, id: p.id } : p));
    } else {
      setBlogPosts([...blogPosts, { ...formData, id: new Date().toISOString() }]);
    }
    closeForm();
  };

  const openNewForm = () => {
    setEditingPost(null);
    setFormData(emptyPost);
    setIsFormOpen(true);
  };
  
  const closeForm = () => {
    setIsFormOpen(false);
    setEditingPost(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Zarządzaj Wpisami na Blogu</h2>
        <button onClick={openNewForm} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Dodaj Nowy Wpis</button>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-6">{editingPost ? 'Edytuj Wpis' : 'Dodaj Nowy Wpis'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <InputField name="title" label="Tytuł" value={formData.title} onChange={handleInputChange} />
              <ImageUpload name="featuredImageUrl" label="Obrazek Wyróżniający" value={formData.featuredImageUrl} onChange={handleImageChange} />
              <div className="grid grid-cols-2 gap-4">
                 <InputField name="publishDate" label="Data Publikacji" value={formData.publishDate} onChange={handleInputChange} type="date"/>
                 <InputField name="readTime" label="Czas Czytania (minuty)" value={String(formData.readTime)} onChange={handleInputChange} type="number"/>
              </div>
              <TextAreaField name="excerpt" label="Zajawka" value={formData.excerpt} onChange={handleInputChange} rows={3}/>
              <TextAreaField name="content" label="Treść (HTML dozwolony)" value={formData.content} onChange={handleInputChange} rows={10}/>
              <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={closeForm} className="bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200 px-4 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Anuluj</button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Zapisz Wpis</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {blogPosts.map(post => (
          <div key={post.id} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md flex justify-between items-center">
            <p className="font-semibold">{post.title}</p>
            <div className="space-x-2">
              <button onClick={() => handleEdit(post)} className="text-sm text-blue-500 hover:underline">Edytuj</button>
              <button onClick={() => handleDelete(post.id)} className="text-sm text-red-500 hover:underline">Usuń</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper components for the form
const InputField = ({ name, label, value, onChange, type = "text" }: { name: string, label: string, value: string, type?: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <input type={type} id={name} name={name} value={value} onChange={onChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
    </div>
  );
  
  const TextAreaField = ({ name, label, value, onChange, rows = 3 }: { name: string, label: string, value: string, rows?: number, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <textarea id={name} name={name} value={value} onChange={onChange} rows={rows} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
    </div>
  );

export default ManageBlog;
