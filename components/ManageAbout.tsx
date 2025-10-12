
import React, { useState } from 'react';
import { AboutData } from '../types';

interface ManageAboutProps {
  aboutData: AboutData;
  setAboutData: React.Dispatch<React.SetStateAction<AboutData>>;
}

const ManageAbout: React.FC<ManageAboutProps> = ({ aboutData, setAboutData }) => {
  const [formData, setFormData] = useState<AboutData>(aboutData);
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSocialChange = (index: number, value: string) => {
    const newSocialLinks = [...formData.socialLinks];
    newSocialLinks[index].url = value;
    setFormData(prev => ({ ...prev, socialLinks: newSocialLinks }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAboutData(formData);
    setStatus('Informacje zapisane pomyślnie!');
    setTimeout(() => setStatus(''), 3000);
  };
  
  const InputField: React.FC<{name: keyof AboutData, label: string}> = ({name, label}) => (
     <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <input
          type="text"
          id={name}
          name={name}
          value={formData[name] as string}
          onChange={handleChange}
          className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Edytuj Informacje 'O Mnie'</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField name="name" label="Nazwa Twórcy" />
        <InputField name="headline" label="Nagłówek" />
        <InputField name="tagline" label="Slogan" />
        <div>
          <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Biografia</label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            value={formData.bio}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        <h3 className="text-lg font-medium pt-4 border-t border-gray-200 dark:border-gray-700">Linki do Mediów Społecznościowych</h3>
        <div className="space-y-4">
          {formData.socialLinks.map((link, index) => (
            <div key={link.id}>
              <label htmlFor={`social-${link.platform}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{link.platform} URL</label>
              <input
                type="url"
                id={`social-${link.platform}`}
                value={link.url}
                onChange={(e) => handleSocialChange(index, e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button
            type="submit"
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
          >
            Zapisz Zmiany
          </button>
          {status && <p className="text-sm text-green-600 dark:text-green-400">{status}</p>}
        </div>
      </form>
    </div>
  );
};

export default ManageAbout;
